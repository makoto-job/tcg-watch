/**
 * プレミアムバンダイの終了済み抽選を出さないこと。
 * 2026-12-27 に、受付終了から最大11日たった抽選4件を公開していた。
 * カタログ側の「発売日：」は販売開始の時期で、受付は約7日しかない。
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { fetchOfficialItems } from '../src/sources/official.js';

const cfg = JSON.parse(await readFile(new URL('../config/official-sites.json', import.meta.url), 'utf8'));
const site = (id) => cfg.sites.find((s) => s.id === id);
const article = (date, title) =>
  `<!--article--><div class="article"><a href="/item/item-1000000001/">【${date}】｢${title}｣が抽選販売開始!</a></div><!--/article-->`;

const run = async (now) => {
  const html = article('2026年12月15日', '【抽選販売】ONE PIECEカードゲーム エクストラブースター EAST BLUE 【EB-06】');
  const original = globalThis.fetch;
  globalThis.fetch = async () => new Response(html, { status: 200, headers: { 'content-type': 'text/html; charset=utf-8' } });
  try {
    return await fetchOfficialItems(
      { ...cfg, sites: [{ ...site('p-bandai-carddas-news'), charset: 'utf-8' }] },
      { now: new Date(now), maxAgeHours: 168, concurrency: 1 },
    );
  } finally {
    globalThis.fetch = original;
  }
};

test('カタログ側は抽選販売を拾わない', () => {
  assert.match('【抽選販売】ONE PIECEカードゲーム', new RegExp(site('p-bandai-carddas').titleExclude));
});

test('開始から7日以内の抽選は、受付状況 未確認として載る', async () => {
  const items = await run('2026-12-18T03:00:00Z');
  assert.equal(items.length, 1);
  assert.equal(items[0].publishedAtKnown, true);
  assert.equal(items[0].applyStatusUnknown, true);
});

test('開始から7日を過ぎた抽選は載らない', async () => {
  assert.equal((await run('2026-12-23T03:00:00Z')).length, 0);
});
