import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const root = new URL('../', import.meta.url);
const base = 'https://mirakalada-sketch.github.io/trade-pulse-ai/';
const files = [
  'ibkr-trade-analyzer.html', 'binance-revenge-trading-checker.html',
  'mt4-mt5-trade-analyzer.html', 'okx-bybit-trade-journal.html',
  'revenge-trading-calculator.html', 'futu-tiger-trade-review.html',
];
let passed = 0;
function test(name, fn) { fn(); passed++; console.log(`PASS ${name}`); }
function read(name) {
  const text = readFileSync(new URL(name, root), 'utf8');
  assert.ok(text.trim(), `${name} must be non-empty`);
  return text;
}
// Attribute parsing accepts attribute order, single/double quotes and whitespace.
function attrs(tag) {
  return Object.fromEntries([...tag.matchAll(/([\w:-]+)\s*=\s*(["'])(.*?)\2/gs)]
    .map(([, name, , value]) => [name.toLowerCase(), value]));
}
const titles = new Set();
const descriptions = new Set();
for (const file of files) {
  test(`${file}: metadata, FAQ, local CTA and crawl links`, () => {
    const html = read(file);
    const title = html.match(/<title\b[^>]*>(.*?)<\/title>/is)?.[1]?.trim();
    assert.ok(title); assert.ok(!titles.has(title), 'unique title'); titles.add(title);
    const metas = [...html.matchAll(/<meta\b[^>]*>/gi)].map(([tag]) => attrs(tag));
    const description = metas.find(m => m.name === 'description')?.content;
    assert.ok(description?.trim()); assert.ok(!descriptions.has(description), 'unique description');
    descriptions.add(description);
    const links = [...html.matchAll(/<link\b[^>]*>/gi)].map(([tag]) => attrs(tag));
    assert.equal(links.find(l => l.rel === 'canonical')?.href, base + file);
    assert.ok(links.some(l => l.rel === 'stylesheet' && l.href === './styles.css'));
    for (const [property, content] of Object.entries({
      'og:title': title, 'og:description': description, 'og:url': base + file, 'og:type': 'website',
    })) assert.equal(metas.find(m => m.property === property)?.content, content);
    const scripts = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi)];
    const ld = scripts.filter(([, tag]) => attrs(tag).type === 'application/ld+json');
    assert.equal(ld.length, 1);
    const faq = JSON.parse(ld[0][2]);
    assert.equal(faq['@context'], 'https://schema.org');
    assert.equal(faq['@type'], 'FAQPage'); assert.equal(faq.mainEntity.length, 3);
    for (const q of faq.mainEntity) {
      assert.equal(q['@type'], 'Question'); assert.ok(q.name.trim());
      assert.equal(q.acceptedAnswer['@type'], 'Answer'); assert.ok(q.acceptedAnswer.text.trim());
      // Structured answers must also be visible to readers.
      const escape = s => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&#x27;');
      assert.ok(html.includes(`<summary>${escape(q.name)}</summary>`));
      assert.ok(html.includes(`<p>${escape(q.acceptedAnswer.text)}</p>`));
    }
    const anchors = [...html.matchAll(/<a\b[^>]*>/gi)].map(([tag]) => attrs(tag));
    assert.ok(anchors.some(a => a.href === './index.html' && /\bbtn-primary\b/.test(a.class)), 'prominent homepage CTA');
    for (const guide of files) assert.ok(anchors.some(a => a.href === './' + guide), guide);
    assert.match(html, /For educational and personal trade-analytics purposes only; not financial advice|仅供教育与个人历史交易数据分析，不构成投资建议/);
    assert.ok(!/<script\b[^>]*\bsrc\s*=\s*["']?(?:https?:)?\/\//i.test(html));
    assert.ok(!scripts.some(([, tag]) => attrs(tag).src), 'guides need no executable scripts');
    assert.ok(!links.some(l => /^(?:https?:)?\/\//.test(l.href) && l.rel === 'stylesheet'), 'no CDN styles');
    assert.match(html, /<ol\b/); assert.match(html, /name="viewport"/);
    for (const leak of ['Revenge Trading', 'Disposition Effect', 'Tilt Sizing', 'Overtrading', 'Toxic Windows', 'Fee Drag']) assert.ok(html.includes(leak));
  });
}
test('sitemap: all seven canonical URLs and valid date entries', () => {
  const xml = read('sitemap.xml');
  assert.match(xml, /^<\?xml version="1.0" encoding="UTF-8"\?>/);
  assert.match(xml, /<urlset xmlns="http:\/\/www.sitemaps.org\/schemas\/sitemap\/0.9">/);
  assert.match(xml, /<\/urlset>\s*$/);
  const entries = [...xml.matchAll(/<url>\s*<loc>([^<]+)<\/loc>\s*<lastmod>([^<]+)<\/lastmod>\s*<\/url>/g)];
  assert.equal(entries.length, 7);
  assert.deepEqual(entries.map(e => e[1]).sort(), ['', ...files].map(f => base + f).sort());
  for (const [, , date] of entries) {
    assert.match(date, /^\d{4}-\d{2}-\d{2}$/);
    assert.equal(new Date(date).toISOString().slice(0, 10), date);
    assert.ok(date <= new Date().toISOString().slice(0, 10), 'lastmod must not be in the future');
  }
});
test('robots: allows crawling and references sitemap', () => {
  const robots = read('robots.txt');
  assert.match(robots, /^User-agent: \*$/m); assert.match(robots, /^Allow: \/$/m);
  assert.ok(robots.includes(`Sitemap: ${base}sitemap.xml`));
  assert.ok(!/^Disallow:\s*\S/m.test(robots));
});
test('homepage footer links to every guide', () => {
  const footer = read('index.html').match(/<footer\b[^>]*>([\s\S]*?)<\/footer>/i)?.[1];
  assert.ok(footer);
  for (const file of files) assert.ok(footer.includes(`href="./${file}"`), file);
});
console.log(`${passed}/${passed} tests passed (100%)`);
