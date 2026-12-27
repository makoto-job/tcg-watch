/**
 * app/offers.js
 *
 * 同じ商品を複数の店が扱うとき、「いま応募できる店」を代表にする。
 *
 * feed.json は代表1店＋ほかの店（otherShops）の形で届く。代表の締切が過ぎると
 * 商品ごと一覧から消え、まだ応募できる店まで見えなくなっていた。
 * 配信は数時間おきなので、切り替えは端末側で、描画のたびに行う。
 */

const time = (iso) => {
  const t = Date.parse(iso);
  return Number.isFinite(t) ? t : null;
};

const isPast = (offer, nowMs) => {
  const t = time(offer && offer.deadline);
  return t !== null && t < nowMs;
};

/**
 * 代表が期限切れなら、期限内でいちばん締切が近い店へ切り替えた項目を返す。
 * 期限の分からない店は、期限内の店が無いときだけ選ぶ。元の項目は書き換えない。
 * @param {object} item FeedItem
 * @param {Date|number} [now]
 */
export function currentOffer(item, now = Date.now()) {
  if (!item || typeof item !== 'object') return item;
  const nowMs = now instanceof Date ? now.getTime() : Number(now);
  const others = Array.isArray(item.otherShops) ? item.otherShops : [];
  if (!others.length) return item;

  const open = others.filter((o) => o && o.url && !isPast(o, nowMs));
  if (!isPast(item, nowMs)) {
    return open.length === others.length ? item : { ...item, otherShops: open };
  }
  if (!open.length) return item;

  const next = open.slice().sort((a, b) => (time(a.deadline) ?? Infinity) - (time(b.deadline) ?? Infinity))[0];
  return {
    ...item,
    // 記事リンクが代表の応募ページそのものだった場合は、一緒に切り替える
    url: item.url === item.destUrl ? next.url : item.url,
    destUrl: next.url,
    destLabel: next.label,
    destIsEntry: false,
    startsAt: next.startsAt || null,
    deadline: next.deadline || null,
    applyVerified: next.applyVerified === true,
    applyStatusUnknown: next.applyStatusUnknown === true,
    prefecture: next.prefecture || '',
    deliveryType: next.deliveryType || '',
    otherShops: open.filter((o) => o !== next),
  };
}
