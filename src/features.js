// Channel FEATURES — switch a whole feature off without a deploy (`!kfeature`).
//
// `!kcommand off` already silences one command, but a feature like the raid game
// is not just commands. It also talks on its own: the phase tick announces locks
// and results, the enlistment reminder @-mentions lapsed heroes, the schedule
// backstop nags mods, chat EXP announces level-ups, drops pop on a timer and on
// raids-in/cheers, and parked reward notices fire when their owner speaks.
// Switching the commands off one at a time left all of that running. A feature
// flag covers both halves: commands tagged `feature: '<key>'` are ignored, and
// every background loop of the feature checks the same flag.
//
// Nothing is deleted. Players, bags, wallets, history — all of it stays, so
// switching a feature back on is one command. What `retire` does is stop work
// that is IN FLIGHT and would otherwise resolve itself later against stale state.
//
// Stored per database (config/disabledFeatures), so it is per-channel by
// construction, exactly like config/disabledCommands. Absent = on.
import { database, PATHS } from './db/firebase.js';
import { getSeason, getRaidPointer } from './db/configStore.js';
import { listOpenMarkets, cancelMarket } from './db/market.js';

/**
 * Drop the season in flight: no lock, no battle, no payout. The raid pointer is
 * removed so the phase machine has nothing to advance (if it stayed, switching
 * the game back on would let resolve-on-boot catch up every overdue phase at
 * once and run a battle against a roster nobody has looked at for weeks). The
 * season record is KEPT and stamped `dropped`, so `!season next` after the game
 * comes back rolls forward to a fresh tier rather than reopening this one.
 * Open and queued chat drops are cleared too — a drop drawn after the game
 * returns would award loot for a !grab typed while it was off.
 */
async function retireRaidGame() {
  const season = getSeason();
  const pointer = getRaidPointer();
  const updates = {
    [PATHS.configRaid()]: null,
    [PATHS.dropActive()]: null,
    [PATHS.dropQueue()]: null,
  };
  if (season?.id && !season.dropped) {
    updates[`${PATHS.seasonCurrent()}/dropped`] = true;
    updates[`${PATHS.seasonCurrent()}/droppedAt`] = Date.now();
  }
  await database().ref().update(updates);
  const parts = [];
  if (season?.id && !season.dropped) parts.push(`season ${season.name || season.id} dropped (no payout)`);
  if (pointer?.weekId) parts.push(`${pointer.weekId} ${pointer.phase || ''} raid cancelled`.replace(/\s+/g, ' '));
  return parts.join(' · ');
}

/**
 * Void every open market and refund its bets. Credits stay in wallets; nothing
 * else is touched. A market left open would hold stakes nobody can get back
 * while `!market` is off.
 */
async function retireMarket() {
  const open = await listOpenMarkets();
  let refunded = 0;
  let voided = 0;
  for (const m of open) {
    const r = await cancelMarket(m.id);
    if (r.ok) { voided += 1; refunded += r.refunded; }
  }
  return voided ? `${voided} open market${voided === 1 ? '' : 's'} voided, ${refunded} credits refunded` : '';
}

/**
 * The switchable features. `aliases` are what a mod may type; `retire` runs once
 * on the on→off edge and returns a short summary for the confirmation reply.
 */
export const FEATURES = Object.freeze({
  raidgame: {
    label: 'raid game',
    aliases: ['raidgame', 'game', 'rpg'],
    retire: retireRaidGame,
  },
  okramarket: {
    label: 'OKRAMARKET',
    aliases: ['okramarket', 'market', 'credits'],
    retire: retireMarket,
  },
});

/** Resolve whatever a mod typed to a feature key, or undefined. */
export function resolveFeature(typed) {
  const t = String(typed || '').toLowerCase().replace(/^!/, '');
  return Object.keys(FEATURES).find((k) => FEATURES[k].aliases.includes(t));
}
