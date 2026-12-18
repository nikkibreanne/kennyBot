// !kfeature off|on <feature> · !kfeature list (mod) — switch a whole FEATURE off
// for this channel: its commands AND everything it says on its own (see
// src/features.js for why `!kcommand` alone is not enough for that).
//
// Switching off runs the feature's `retire` step once — for the raid game that
// drops the season in flight; for OKRAMARKET it voids open markets with refunds.
// Nothing is deleted, so `!kfeature on` brings it straight back.
import { isFeatureDisabled, listDisabledFeatures, setFeatureDisabled } from '../../db/configStore.js';
import { FEATURES, resolveFeature } from '../../features.js';

const names = Object.keys(FEATURES).join(' | ');

export default {
  names: ['kfeature', 'kfeat'],
  mod: true,
  alwaysOn: true,
  cooldownMs: 0,
  help: `!kfeature off|on <${names}> · !kfeature list — mod-only: switch a whole feature off for this channel`,
  async run({ args, reply, logger }) {
    const sub = (args[0] || 'list').toLowerCase();

    if (sub === 'list' || sub === 'status') {
      const off = listDisabledFeatures();
      const on = Object.keys(FEATURES).filter((k) => !off.includes(k));
      reply(`🧩 On: ${on.join(', ') || '—'} · Off: ${off.join(', ') || '—'}`);
      return;
    }
    if (sub !== 'off' && sub !== 'on') {
      reply(`Usage: !kfeature off <${names}> | on <${names}> | list`);
      return;
    }

    const key = resolveFeature(args[1]);
    if (!key) {
      reply(args[1] ? `No feature called "${args[1]}" — try ${names}.` : `Usage: !kfeature ${sub} <${names}>`);
      return;
    }
    const { label, retire } = FEATURES[key];
    const off = sub === 'off';
    if (isFeatureDisabled(key) === off) {
      reply(`The ${label} is already ${off ? 'off' : 'on'}.`);
      return;
    }

    // Flag FIRST: from this moment no loop of the feature acts, so the retire step
    // below cannot race a phase tick or a drop draw that is mid-flight.
    await setFeatureDisabled(key, off);
    if (!off) {
      const next = key === 'raidgame' ? ' Start a fresh season with !season next.' : '';
      reply(`✅ The ${label} is back on.${next}`);
      return;
    }
    let summary = '';
    try {
      summary = await retire();
    } catch (err) {
      // The feature IS off (flag written above); only the tidy-up failed. Say so
      // rather than pretend, so a mod knows to look.
      logger?.error?.('feature retire failed', { feature: key, err: String(err?.stack || err) });
      reply(`🚫 The ${label} is off, but tidying up what was in flight failed — check the logs.`);
      return;
    }
    reply(`🚫 The ${label} is off in this channel${summary ? ` — ${summary}` : ''}. Nothing was deleted; !kfeature on ${key} brings it back.`);
  },
};
