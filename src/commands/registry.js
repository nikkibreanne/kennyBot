// Command registry (IMPLEMENTATION §G): a new command is a new file, not a
// longer conditional. Each module default-exports { names, mod, cooldownMs,
// help, run }. Names are mapped to defs here; duplicates fail loudly at startup.
import create from './create.js';
import char from './char.js';
import bag from './bag.js';
import equip from './equip.js';
import unequip from './unequip.js';
import grab from './grab.js';
import raid from './raid.js';
import top from './top.js';
import fact from './fact.js';
import kennycommands from './kennycommands.js';
import points from './points.js';
import daily from './daily.js';
import bet from './bet.js';
import duel from './duel.js';
import trade from './trade.js';
import offer from './offer.js';
import clip from './clip.js';
import song from './song.js';
import weather from './weather.js';
import start from './start.js';
import chase from './chase.js';
import market from './mod/market.js';
import todo from './mod/todo.js';
import exp from './mod/exp.js';
import clipmode from './mod/clipmode.js';
import mute from './mod/mute.js';
import drop from './mod/drop.js';
import drops from './mod/drops.js';
import boss from './mod/boss.js';
import raidnight from './mod/raidnight.js';
import season from './mod/season.js';
import salvage from '../commands/salvage.js';
import respec from '../commands/respec.js';
import timer from './mod/timer.js';
import reminder from './mod/reminder.js';
import media from './mod/media.js';
import obs from './mod/obs.js';
import chasemon from './mod/chasemon.js';
import kcommand from './mod/kcommand.js';
import kfeature from './mod/kfeature.js';

const defs = [create, char, bag, equip, unequip, grab, raid, top, fact, kennycommands, points, daily, bet, duel, trade, offer, clip, song, weather, start, exp, clipmode, mute, drop, drops, boss, raidnight, season, salvage, respec, market, todo, timer, reminder, media, obs, chase, chasemon, kcommand, kfeature];

/** @type {Map<string, typeof defs[number]>} */
const byName = new Map();
for (const def of defs) {
  for (const name of def.names) {
    if (byName.has(name)) throw new Error(`duplicate command name registered: !${name}`);
    byName.set(name, def);
  }
}

/** Resolve a command def by (lowercased) trigger name, or undefined. */
export function getCommand(name) {
  return byName.get(name);
}

/** All command defs (deduped) — for help/introspection. */
export function listCommands() {
  return defs;
}
