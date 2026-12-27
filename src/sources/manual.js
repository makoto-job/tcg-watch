/**
 * src/sources/manual.js
 *
 * 機械取得できない店の抽選を、人が公式ページで確認して載せるための枠（config/manual-items.json）。
 *
 * 手で足した情報は放っておくと必ず古くなる。そこで、
 *   ・公式の根拠URL（url）と確認日（checkedAt）が無いものは載せない
 *   ・until を必須にし、過ぎたら自動で消える
 */

const HTTPS = /^https:\/\//i;
const time = (v) => {
  const t = typeof v === 'string' ? Date.parse(v) : NaN;
  return Number.isFinite(t) ? t : null;
};

/**
 * @param {{items?:Array<object>}|null} config
 * @param {{now?:Date}} [opts]
 * @returns {Array<object>} RawItem[]
 */
export function manualItems(config, { now = new Date() } = {}) {
  const nowMs = now instanceof Date ? now.getTime() : new Date(now).getTime();
  const out = [];
  for (const it of (config && Array.isArray(config.items) ? config.items : [])) {
    const until = time(it.until || it.deadline);
    const checked = time(it.checkedAt);
    if (!it.title || !HTTPS.test(it.url || '') || until === null || checked === null) {
      console.warn(`[manual] 必須項目が足りないので載せません: ${it.title || it.url || '(名前なし)'}`);
      continue;
    }
    if (until < nowMs) continue;
    out.push({
      title: it.title,
      url: it.url,
      sourceName: it.sourceName || '公式ページで確認',
      sourceId: 'manual',
      sourceWeight: 1.4,
      summary: it.summary || '',
      publishedAt: new Date(checked).toISOString(),
      publishedAtKnown: true,
      ips: Array.isArray(it.ips) ? it.ips.slice() : [],
      feedUrl: it.url,
      kind: 'official',
      tier: 'shop',
      destUrl: it.url,
      destLabel: it.destLabel || '',
      startsAt: it.startsAt || null,
      deadline: it.deadline || null,
      applyVerified: it.applyVerified === true,
      applyStatusUnknown: it.applyStatusUnknown === true,
      prefecture: it.prefecture || '',
      deliveryType: it.deliveryType || '',
    });
  }
  return out;
}
