import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
const root = new URL('../', import.meta.url);
const drawn = [];
const context = new Proxy({}, { get: (_, key) => key === 'fillText' ? text => drawn.push(text) : () => {}, set: () => true });
const sandbox = { localStorage: { getItem: () => null }, console,
  document: { addEventListener: () => {}, createElement: () => ({ getContext: () => context }) },
  fetch: () => { throw Error('Share card must never access network'); } };
vm.createContext(sandbox);
vm.runInContext(readFileSync(new URL('app.js', root), 'utf8'), sandbox);
const analyze = csv => sandbox.analyzeTrades(sandbox.normalizeTrades(sandbox.parseCsvRows(csv)));
const strings = value => typeof value === 'string' ? [value] : value && typeof value === 'object' ? Object.values(value).flatMap(strings) : [];
let passed = 0;
function test(name, fn) { fn(); passed++; console.log(`PASS ${name}`); }
function checkCurves(m) {
  for (const curve of [m.actualCurve, m.simCurve]) { assert.ok(curve.length); assert.ok(curve.every(Number.isFinite)); if(m.privacyMode) assert.equal(curve[0], 100); }
}
for (const file of ['us_stocks_sample.csv', 'crypto_trades_sample.csv']) {
  const a = analyze(readFileSync(new URL('sample-data/' + file, root), 'utf8'));
  for (const lang of ['zh', 'en']) {
    test(`${file} ${lang}: strict private model and rendered text`, () => {
      const m = sandbox.buildShareCardModel(a, { lang, privacyMode: true });
      const texts = strings(m);
      const rawAmounts = [1652, 5006, a.netPnl, a.simPnl, a.totalFees, a.revengePnl, a.tiltPnl, a.worstWdVal, ...a.actualCurve, ...a.simCurve].filter(v => Math.abs(v) >= 100);
      for (const s of texts) {
        assert.ok(!/[$＄]/.test(s), s);
        for (const amount of rawAmounts) {
          for (const raw of [Math.abs(amount).toFixed(2), Math.abs(amount).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }), Math.round(Math.abs(amount)).toLocaleString('en-US')]) assert.ok(!s.includes(raw), `${s} leaks ${raw}`);
        }
      }
      assert.ok(!texts.join(' ').includes('1,652')); assert.ok(!texts.join(' ').includes('5,006'));
      checkCurves(m);
      drawn.length = 0;
      const canvas = sandbox.renderShareCardCanvas(a, { lang, privacyMode: true });
      assert.equal(canvas.width, 1200); assert.equal(canvas.height, 1500);
      assert.ok(drawn.length > 20); assert.ok(drawn.every(s => !s.includes('$')));
      assert.ok(m.title.includes(lang === 'zh' ? '交易情绪' : 'Behavioral Audit'));
      assert.equal(sandbox.buildShareCardModel(a, { lang }).privacyMode, true);
    });
    test(`${file} ${lang}: public money formatting`, () => {
      const m = sandbox.buildShareCardModel(a, { lang, privacyMode: false });
      assert.equal(m.kpis[3].value, sandbox.fmtMoney(a.netPnl));
      assert.equal(m.whatIfValue, sandbox.fmtMoney(a.simPnl));
      assert.ok(m.whatIfValue.includes('$')); checkCurves(m);
      assert.deepEqual(Array.from(m.actualCurve), Array.from(a.actualCurve));
    });
  }
}
for (const [name, pnls] of [['one trade', [12]], ['all losses', [-10, -20, -30]], ['zero PnL', [0, 0]], ['empty', []]]) {
  test(`${name}: finite normalized curves`, () => {
    const a = analyze('symbol,entry_time,exit_time,quantity,pnl,fee\n' + pnls.map((p,i) => `A,2026-01-0${i+1} 12:00,2026-01-0${i+1} 13:00,1,${p},0`).join('\n'));
    for (const lang of ['en','zh']) {
      const m = sandbox.buildShareCardModel(a, { lang, privacyMode: true }); checkCurves(m);
      assert.ok(!strings(m).join(' ').match(/NaN|Infinity|\$/));
    }
  });
}
test('highest negative impact wins; caller data cannot inject private text', () => {
  const a = analyze('symbol,entry_time,quantity,pnl,fee\nA,2026-01-01,1,-10,0');
  Object.assign(a, { revengeCount: 2, revengePnl: -5006, tiltCount: 1, tiltPnl: -1652, datasetName: '$5,006', insight: '$1,652' });
  const m = sandbox.buildShareCardModel(a, { lang: 'en' });
  assert.equal(m.leak.title, 'Revenge Trading');
  assert.ok(!strings(m).join(' ').includes('$'));
});
console.log(`${passed}/${passed} tests passed (100%)`);
