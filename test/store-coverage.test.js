/** 利用者が挙げた店を、行き止まりなく正しい場所へ案内できること */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { manualItems } from '../src/sources/manual.js';
import { extractSchedule, enrichItems } from '../src/enrich.js';
import { buildFeedJson } from '../src/feed.js';
import { cleanTitle } from '../src/sources/official.js';
import { normalizeShopList } from '../app/profile.js';
import { SHOPS_CONFIG } from '../app/config.js';

const json = async (p) => JSON.parse(await readFile(new URL(`../${p}`, import.meta.url), 'utf8'));
const NOW = new Date('2026-12-27T04:00:00Z');

test('挙がった店すべてに、抽選の入口と行き先の名前がある', async () => {
  const domains = ['aeon.com', 'biccamera.com', 'yodobashi.com', 'iyec.itoyokado.co.jp', 'tsutaya.tsite.jp',
    'geo-online.co.jp', 'shopping.bookoff.co.jp', 'pokemoncenter-online.com', 'p-bandai.jp',
    'jumpshop-benelic.com', 'mugiwara-store.com', 'livepocket.jp'];
  for (const list of [await json('config/shops.json'), SHOPS_CONFIG]) {
    const shops = normalizeShopList(list);
    for (const d of domains) {
      const s = shops.find((x) => x.domains.includes(d));
      assert.ok(s && s.entryUrl && s.entryLabel, `${d} の入口が無い`);
    }
  }
});

test('終了した場所・別商品の場所へ案内しない', async () => {
  const text = JSON.stringify((await json('config/shops.json')).shops) + JSON.stringify(SHOPS_CONFIG);
  assert.doesNotMatch(text, /shop\.tsutaya\.co\.jp/, 'TSUTAYAの通販は2025年10月に終了');
  assert.doesNotMatch(text, /p-bandai\.jp\/hobby\/lotterysales/, 'ガンプラの抽選一覧でカードは無い');
});

test('当選後の販売時間を応募期間と取り違えない（ポケモンセンター店舗の告知）', () => {
  const r = extractSchedule(
    '受付期間：11月19日 14時〜11月23日まで。販売日時：11月28日 11:00〜19:00',
    { now: new Date('2026-11-19T05:00:00Z') },
  );
  assert.equal(r.startsAt, '2026-11-19T05:00:00.000Z');
  assert.match(r.deadline, /^2026-11-23T14:59/);
});

test('題名のゼロ幅文字を取り除く', () => {
  assert.equal(cleanTitle('11\u200b月27\u200b日'), '11月27日');
});

test('LivePocket は規約に従い、本文を取りに行かない', async () => {
  const hit = [];
  const item = (url) => ({ title: '抽選販売', url, destUrl: url, ips: ['onepiece', 'lottery'], publishedAt: NOW.toISOString() });
  await enrichItems([item('https://livepocket.jp/e/abc'), item('https://t.livepocket.jp/e/abc'), item('https://example.com/a')], {
    now: NOW,
    shopsConfig: { shops: [] },
    fetchImpl: async (u) => { hit.push(String(u)); return new Response('<html></html>', { status: 200 }); },
  }).catch(() => {});
  assert.ok(!hit.some((u) => /livepocket/.test(u)), `取得した: ${hit}`);
});

test('手動分: 期限が過ぎたら消え、根拠や期限の無いものは載らない', () => {
  const ok = { title: 'A', url: 'https://example.com/a', deadline: '2026-12-28T00:00:00+09:00', checkedAt: '2026-12-27T00:00:00+09:00' };
  assert.equal(manualItems({ items: [ok] }, { now: NOW }).length, 1);
  assert.equal(manualItems({ items: [ok] }, { now: new Date('2026-12-28T00:00:00Z') }).length, 0);
  assert.equal(manualItems({ items: [{ ...ok, deadline: undefined }] }, { now: NOW }).length, 0);
  assert.equal(manualItems({ items: [{ ...ok, checkedAt: undefined }] }, { now: NOW }).length, 0);
  assert.equal(manualItems(null, { now: NOW }).length, 0);
});

test('手動分の設定ファイルが、必須項目を満たしている', async () => {
  const cfg = await json('config/manual-items.json');
  assert.equal(manualItems(cfg, { now: new Date('2026-12-27T04:00:00Z') }).length, cfg.items.length);
});

test('もうすぐ始まる先着販売が、新着に押し出されて消えない', () => {
  const news = Array.from({ length: 80 }, (_, i) => ({
    id: `n${i}`, title: `ニュース${i}`, url: `https://example.com/n${i}`, sourceName: 'X', ips: ['pokemon'],
    publishedAt: new Date(NOW.getTime() - i * 1000).toISOString(),
  }));
  const soon = { id: 'soon', title: '先着販売', url: 'https://example.com/s', destUrl: 'https://example.com/s', sourceName: 'Y',
    ips: ['pokemon'], startsAt: '2027-01-01T10:00:00+09:00', publishedAt: '2026-12-20T00:00:00Z' };
  const feed = buildFeedJson({ ranked: [...news, soon], now: NOW });
  assert.ok(feed.items.some((i) => i.id === 'soon'));
});
