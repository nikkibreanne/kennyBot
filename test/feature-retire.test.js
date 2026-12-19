// `!kfeature off` — what switching a feature off does to work IN FLIGHT. Run via
// `npm run test:emulator` (skipped without the emulator host).
//   raid game:  the season is dropped (no lock, no battle, no payout), the raid
//               pointer removed so the phase machine has nothing to resume, and
//               open/queued drops cleared — but players and history are kept.
//   OKRAMARKET: open markets are voided and every stake refunded.
import { test, before, after, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { initFirebase, database, closeFirebase, PATHS } from '../src/db/firebase.js';
import { primeConfigForTest, isFeatureDisabled } from '../src/db/configStore.js';
import { advanceRaidPhases } from '../src/db/raid.js';
import { ensureWallet, getBalance } from '../src/db/wallet.js';
import { openMarket, placeBet, listOpenMarkets } from '../src/db/market.js';
import kfeature from '../src/commands/mod/kfeature.js';

const host = process.env.FIREBASE_DATABASE_EMULATOR_HOST;
const runOrSkip = host ? test : test.skip;
const ROOTS = ['config', 'drops', 'players', 'raids', 'wallets', 'markets', 'counters'];

async function wipe() {
  await Promise.all(ROOTS.map((p) => database().ref(p).remove().catch(() => {})));
  primeConfigForTest({ disabledFeatures: {}, season: null, raid: null });
}
async function run(args) {
  const out = [];
  await kfeature.run({ args, reply: (t) => out.push(t), logger: { error() {} } });
  return out.join('\n');
}

before(async () => { if (host) initFirebase(); });
after(async () => { if (host) { await wipe(); await closeFirebase(); } });
beforeEach(async () => { if (host) await wipe(); });

runOrSkip('raid game off: drops the season in flight and keeps every player', async () => {
  const season = { id: 't2', name: 'The Sweltering Patch', tier: 2, weekId: 'w3' };
  const raid = { seasonId: 't2', weekId: 'w3', phase: 'signup', locksAt: Date.now() - 1, startsAt: Date.now() - 1 };
  await database().ref().update({
    [PATHS.seasonCurrent()]: season,
    [PATHS.configRaid()]: raid,
    [PATHS.dropActive()]: { itemId: 'x', closesAt: Date.now() + 1000 },
    [PATHS.dropQueue()]: { a: { itemId: 'y' } },
    [PATHS.player('p1')]: { level: 7, role: 'tank', class: 'Warden' },
    [PATHS.signup('t2', 'w3', 'p1')]: { level: 7 },
  });
  primeConfigForTest({ season, raid });

  const reply = await run(['off', 'game']);
  assert.match(reply, /raid game is off/);
  assert.match(reply, /season The Sweltering Patch dropped \(no payout\)/);
  assert.equal(isFeatureDisabled('raidgame'), true);

  const db = (p) => database().ref(p).get().then((s) => s.val());
  assert.equal(await db(PATHS.configDisabledFeatures() + '/raidgame'), true, 'persisted');
  assert.equal(await db(PATHS.configRaid()), null, 'no raid pointer left to advance');
  assert.equal(await db(PATHS.dropActive()), null);
  assert.equal(await db(PATHS.dropQueue()), null);
  const kept = await db(PATHS.seasonCurrent());
  assert.equal(kept.id, 't2', 'season record kept so !season next rolls forward');
  assert.equal(kept.dropped, true);
  assert.equal((await db(PATHS.player('p1'))).level, 7, 'players untouched');
  assert.ok(await db(PATHS.signup('t2', 'w3', 'p1')), 'history untouched');

  // Even with an overdue lock, the phase machine has nothing to run.
  primeConfigForTest({ raid: null });
  assert.equal(await advanceRaidPhases(), null);

  // Back on: no resurrection of the dropped week.
  assert.match(await run(['on', 'game']), /back on.*!season next/);
  assert.equal(await db(PATHS.configDisabledFeatures() + '/raidgame'), null, 'key removed, not stored false');
  assert.equal(await db(PATHS.configRaid()), null);
});

runOrSkip('raid game off with no season running is a clean no-op tidy-up', async () => {
  const reply = await run(['off', 'raidgame']);
  assert.match(reply, /^🚫 The raid game is off in this channel\. Nothing was deleted/);
});

runOrSkip('OKRAMARKET off: voids open markets and refunds every stake', async () => {
  await ensureWallet({ userId: 'u1', login: 'a', displayName: 'A' });
  await ensureWallet({ userId: 'u2', login: 'b', displayName: 'B' });
  const before1 = await getBalance('u1');
  const before2 = await getBalance('u2');
  const { market } = await openMarket({ question: 'Will the okra survive?' });
  assert.equal((await placeBet({ userId: 'u1', login: 'a', displayName: 'A', marketId: market.id, optionKey: 'yes', amount: 50 })).ok, true);
  assert.equal((await placeBet({ userId: 'u2', login: 'b', displayName: 'B', marketId: market.id, optionKey: 'no', amount: 30 })).ok, true);

  const reply = await run(['off', 'market']);
  assert.match(reply, /OKRAMARKET is off.*1 open market voided, 80 credits refunded/);
  assert.deepEqual(await listOpenMarkets(), []);
  assert.equal(await getBalance('u1'), before1);
  assert.equal(await getBalance('u2'), before2);
  assert.equal(await run(['off', 'okramarket']), 'The OKRAMARKET is already off.');
});
