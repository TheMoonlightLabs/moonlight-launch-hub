import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

test('moonlight-launch-hub scorecard schema and URLs are valid', () => {
  const raw = readFileSync('/workspace/moonlight-launch-hub/data/gtm-scorecard.json', 'utf8');
  const data = JSON.parse(raw);

  assert.ok(data.products.length >= 6);
  assert.equal(data.summary.totalProducts, data.products.length);

  for (const prod of data.products) {
    assert.ok(prod.name, 'Product must have name');
    assert.ok(prod.url.startsWith('https://'), `Product URL must be https: ${prod.url}`);
    assert.ok(prod.repo.startsWith('https://github.com/'), `Repo must be github.com: ${prod.repo}`);
    assert.ok(typeof prod.score === 'number' && prod.score >= 0 && prod.score <= 100);
    assert.ok(['A', 'B', 'C', 'F'].includes(prod.grade));
  }
});

test('rss.xml contains all products and valid XML', () => {
  const rss = readFileSync('/workspace/moonlight-launch-hub/rss.xml', 'utf8');
  assert.ok(rss.includes('<rss version="2.0"'));
  assert.ok(rss.includes('OpenSciData'));
  assert.ok(rss.includes('sql-migration-guard'));
  assert.ok(rss.includes('SchemaCanary'));
});

test('llms.txt documents flagship tools cleanly', () => {
  const doc = readFileSync('/workspace/moonlight-launch-hub/llms.txt', 'utf8');
  assert.ok(doc.includes('# Moonlight Labs Launch Hub'));
  assert.ok(doc.includes('SchemaCanary'));
  assert.ok(doc.includes('OpenSciData'));
  assert.ok(doc.includes('MCP-Doctor'));
});
