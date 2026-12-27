/** 代表の店が締切を過ぎても、まだ応募できる店を見失わないこと */
import test from 'node:test';
import assert from 'node:assert/strict';
import { currentOffer } from '../app/offers.js';
import { mergeSameProduct, toFeedItem } from '../src/feed.js';
import { extractSchedule } from '../src/enrich.js';

const DEC27 = '2026-12-27T14:59:00.000Z';
const DEC29 = '2026-12-29T14:59:00.000Z';
const JAN3 = '2027-01-03T14:59:00.000Z';
const NOW = new Date('2026-12-27T04:00:00Z');
const AFTER = new Date('2026-12-28T00:00:00Z');
const shop = (id, deadline) => ({
  id, title: '30th CELEBRATION BOX', url: `https://example.com/${id}`, destUrl: `https://example.com/${id}`,
  destLabel: `${id}店`, deadline, publishedAt: '2026-12-27T02:00:00Z', prefecture: 'tokyo',
});
const product = () => toFeedItem(mergeSameProduct([shop('a', DEC27), shop('b', JAN3), shop('c', DEC29)], NOW)[0]);

test('代表の締切前は、代表をそのまま使う', () => {
  assert.equal(currentOffer(product(), NOW).destLabel, 'a店');
});

test('代表の締切後は、次に締切が近い店へ切り替わる', () => {
  const it = currentOffer(product(), AFTER);
  assert.equal(it.destLabel, 'c店');
  assert.equal(it.deadline, DEC29);
  assert.equal(it.url, 'https://example.com/c');
  assert.equal(it.prefecture, '東京都');
  assert.deepEqual(it.otherShops.map((o) => o.label), ['b店']);
});

test('全店が締切後なら、期限切れのまま変えない', () => {
  assert.equal(currentOffer(product(), new Date('2027-02-01T00:00:00Z')).deadline, DEC27);
});

test('配信時点で期限切れの店は代表にしない', () => {
  assert.equal(mergeSameProduct([shop('a', DEC27), shop('b', JAN3)], AFTER)[0].destLabel, 'b店');
});

test('途中で切れた商品名は、同じ文字列でもまとめない', () => {
  const cut = (id) => ({ ...shop(id, null), title: 'デジモンカードゲーム ブースタ...' });
  assert.equal(mergeSameProduct([cut('a'), cut('b')], NOW).length, 2);
});

test('過ぎた日付を1年先の締切にしない。年またぎは翌年と読む', () => {
  assert.equal(extractSchedule('予約は12月12日まで受付', { now: NOW }).deadline, null);
  assert.match(extractSchedule('予約は1月9日まで受付', { now: NOW }).deadline, /^2027-01-09/);
});
