// Per-channel FEATURE switch (`!kfeature`). Offline: a disabled feature's commands
// return before any database work, and so does the passive EXP tick, so nothing
// here needs the emulator. The retire step (season drop, market refunds) touches
// RTDB and is covered by test/feature-retire.test.js under the emulator.
import { test, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import { createMessageHandler } from '../../src/events/chat.js';
import { primeConfigForTest, isFeatureDisabled, listDisabledFeatures } from '../../src/db/configStore.js';
import { getCommand, listCommands } from '../../src/commands/registry.js';
import { FEATURES, resolveFeature } from '../../src/features.js';

const logger = { info() {}, warn() {}, error() {}, debug() {} };
const sent = [];
const sender = { say: async (t) => { sent.push(t); }, action: async (t) => { sent.push(t); } };
const handler = createMessageHandler({ sender, channel: '#test', botUserId: 'bot', logger, onActivity() {} });

let seq = 0;
const say = (text, { mod = false } = {}) => {
  seq += 1;
  return handler('#test', `u${seq}`, text, {
    userInfo: { userId: `u${seq}`, userName: `u${seq}`, displayName: `U${seq}`, isMod: mod, isBroadcaster: false, isSubscriber: true },
  });
};

afterEach(() => { sent.length = 0; primeConfigForTest({ disabledFeatures: {}, disabledCommands: {} }); });

const GAME = ['create', 'char', 'bag', 'equip', 'unequip', 'grab', 'muster', 'top', 'trade', 'offer', 'salvage', 'respec', 'exp', 'drop', 'drops', 'boss', 'raidnight', 'season'];
const MARKET = ['credits', 'daily', 'bet', 'duel', 'market'];

test('every game and market command is tagged with its feature', () => {
  for (const n of GAME) assert.equal(getCommand(n)?.feature, 'raidgame', `!${n}`);
  for (const n of MARKET) assert.equal(getCommand(n)?.feature, 'okramarket', `!${n}`);
});

test('every tagged feature exists, and the helper commands belong to none', () => {
  for (const d of listCommands()) if (d.feature) assert.ok(FEATURES[d.feature], `!${d.names[0]} → ${d.feature}`);
  for (const n of ['clip', 'song', 'weather', 'fact', 'timer', 'reminder', 'chase', 'kcommand', 'kfeature', 'mute']) {
    assert.equal(getCommand(n)?.feature, undefined, `!${n} must not switch off with a game feature`);
  }
});

test('features are on by default', () => {
  assert.deepEqual(listDisabledFeatures(), []);
  assert.equal(isFeatureDisabled('raidgame'), false);
});

test('a disabled feature silences all its commands, under every alias, for mods too', async () => {
  primeConfigForTest({ disabledFeatures: { raidgame: true, okramarket: true } });
  for (const n of [...GAME, 'inv', 'loot', 'melt', ...MARKET, 'points', 'bal', 'wager']) {
    await say(`!${n}`, { mod: true });
  }
  assert.deepEqual(sent, []);
});

test('the passive EXP tick stops while the game is off (no DB is touched)', async () => {
  // With expMode 'on' the tick would otherwise call into RTDB, which is not
  // initialised offline and would log an error — the gate must return first.
  const errors = [];
  const h = createMessageHandler({ sender, channel: '#test', botUserId: 'bot', logger: { ...logger, error: (m) => errors.push(m) } });
  primeConfigForTest({ disabledFeatures: { raidgame: true }, expMode: 'on', live: true });
  await h('#test', 'x', 'hello chat', { userInfo: { userId: 'x1', userName: 'x', displayName: 'X', isSubscriber: true } });
  assert.deepEqual(errors, []);
  assert.deepEqual(sent, []);
  primeConfigForTest({ expMode: 'auto', live: false });
});

test('switching one feature off leaves the other and the helpers alone', async () => {
  primeConfigForTest({ disabledFeatures: { okramarket: true } });
  await say('!kennycommands');
  assert.equal(sent.length, 1);
});

test('!kfeature answers even with everything switched off, and is always-on', async () => {
  primeConfigForTest({ disabledFeatures: { raidgame: true, okramarket: true }, disabledCommands: { kfeature: true } });
  await say('!kfeature list', { mod: true });
  assert.equal(sent.length, 1);
  assert.match(sent[0], /Off: okramarket, raidgame/);
  assert.equal(getCommand('kfeature').alwaysOn, true);
  assert.equal(getCommand('kfeat'), getCommand('kfeature'));
});

test('!kfeature is mod-only', async () => {
  await say('!kfeature list');
  assert.deepEqual(sent, []);
});

test('feature names resolve from the words a mod would type', () => {
  assert.equal(resolveFeature('game'), 'raidgame');
  assert.equal(resolveFeature('RaidGame'), 'raidgame');
  assert.equal(resolveFeature('market'), 'okramarket');
  assert.equal(resolveFeature('raid'), undefined, '"raid" is ambiguous with a Twitch raid — not accepted');
  assert.equal(resolveFeature(''), undefined);
});

test('unknown feature and already-on are answered without writing', async () => {
  await say('!kfeature off nonsense', { mod: true });
  await say('!kfeature on game', { mod: true });
  assert.match(sent[0], /No feature called/);
  assert.match(sent[1], /already on/);
});

test('!boss will not schedule into a season dropped by the switch', async () => {
  primeConfigForTest({ season: { id: 't2', dropped: true } });
  await say('!boss next', { mod: true });
  await say('!boss set Okrazilla', { mod: true });
  assert.equal(sent.length, 2);
  for (const line of sent) assert.match(line, /dropped.*!season next/);
  primeConfigForTest({ season: null });
});
