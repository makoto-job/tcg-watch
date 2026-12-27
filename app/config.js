// 公開後、この1行を GitHub Pages などの feed.json のURLに書き換えてください
export const FEED_URL = './feed.json';

/**
 * 上から順に試し、最初に読めたものを使う。
 *
 * 2番目がある理由:
 *   収集プログラムが書き出すのは public/feed.json 1か所だけ。
 *   本番では Pages が index.html の隣に置き直すので ./feed.json で読める。
 *   手元で確認するときは置き直しが無いので、収集した本物をそのまま読ませる。
 *   （以前は app/feed.json に手でコピーする運用だったため、コピーを忘れると
 *     「更新を押しても古いまま」になっていた。写しを持たない形にして直した）
 *
 * 3番目は、一度も収集していない状態でも画面が出るようにするための見本データ。
 */
export const FEED_URLS = ['./feed.json', '../public/feed.json', '../public/feed.sample.json'];

// 後方互換（既存の参照用）
export const FALLBACK_FEED_URL = '../public/feed.sample.json';
export const APP_NAME = 'TCGウォッチ';
export const REFRESH_INTERVAL_MS = 10 * 60 * 1000;

// --- 以下は変更不要 ---
export const APP_VERSION = '1.0.0';
export const STORAGE_KEY_FEED = 'tcgwatch:feed:v1';
export const STORAGE_KEY_FILTERS = 'tcgwatch:filters:v1';
export const STORAGE_KEY_A2HS = 'tcgwatch:a2hs-dismissed:v1';
// マイ情報・ショップ登録チェックのキーは app/profile.js 側で定義している

/** CONTRACT.md の対象IPキー（固定・変更禁止） */
export const IP_LABELS = {
  pokemon: 'ポケカ',
  onepiece: 'ワンピ',
  dragonball: 'ドラゴンボール',
  gundam: 'ガンダム',
  hololive: 'ホロライブ',
  yugioh: '遊戯王',
  duelmasters: 'デュエマ',
  mtg: 'MTG',
  newtcg: '新作',
  digimon: 'デジモン',
  battlespirits: 'バトスピ',
  aikatsu: 'アイカツ',
  carddass: 'カードダス',
  vanguard: 'ヴァンガード',
  weiss: 'ヴァイス',
  unionarena: 'ユニアリ',
  lottery: '抽選',
};

/** フィルタチップの表示順 */
export const IP_ORDER = [
  'pokemon',
  'onepiece',
  'dragonball',
  'gundam',
  'hololive',
  'yugioh',
  'duelmasters',
  'mtg',
  'newtcg',
  'digimon',
  'battlespirits',
  'aikatsu',
  'carddass',
  'vanguard',
  'weiss',
  'unionarena',
  'lottery',
];

/** 「抽選・予約のみ」トグルの対象タグ */
export const LOTTERY_TAGS = ['抽選', '予約', '受付', '再販'];

/** 1回に表示する件数 */
export const PAGE_SIZE = 10;

/* --------------------------------------------------------------------------
   情報の鮮度

   店の商品ページは中身が変わる（購入制限 6BOX → 4BOX のような変更が実際にあった）。
   取得してから時間が経ったものは「いつ時点の情報か」を画面に出し、
   古いものは注意を促す。ニュース記事は「書かれた日」がそのまま意味を持つので対象外。
   -------------------------------------------------------------------------- */

/** これを過ぎたら取得時刻を明示する（時間） */
export const FRESH_HOURS = 6;

/** これを過ぎたら「変わっているかも」と警告する（時間） */
export const STALE_HOURS = 24;

/**
 * 取得からの経過時間を3段階に分ける。
 *   fresh … 取れたて。時刻は添えるが警告はしない
 *   aging … 少し前の情報。取得時刻を明示する
 *   stale … 古い。押す前に注意を促す
 * 時計ズレで負の値になっても fresh 扱いにする（未来の警告は意味がない）。
 * @param {number} hours 取得からの経過時間
 * @returns {'fresh'|'aging'|'stale'}
 */
export function freshnessLevel(hours) {
  const h = Number.isFinite(hours) ? hours : 0;
  if (h >= STALE_HOURS) return 'stale';
  if (h >= FRESH_HOURS) return 'aging';
  return 'fresh';
}

/* ==========================================================================
   ショップ登録チェックリストの店一覧

   店の一覧は config/shops.json が正。ここはその写しで、次の2つの役割がある。
     ・単一ファイル版（tools/build-single.mjs）では config/ を読みに行けないので、
       ビルド時にこのファイルごと埋め込まれる分が唯一の一覧になる
     ・通常配信でも、config/ が同梱されていない置き方に耐えるための保険

   親が config/shops.json に店を足したとき、アプリは SHOPS_URL から読み直して
   自動で反映する。読めなかったときだけ下の写しに落ちる。
   写しを更新するときは config/shops.json の
   label / domain / category / priority / aliases / entry* だけをそのまま写すこと。
   ========================================================================== */

/** config/shops.json の場所（app/ から見た相対パス）。読めなければ下の写しを使う。 */
export const SHOPS_URL = '../config/shops.json';

export const SHOPS_CONFIG = {
  _categories: {
    "maker": "メーカー直販・公式ストア",
    "cardshop": "カードショップ（TCGの主戦場）",
    "toy": "おもちゃ・ホビー専門店",
    "ec": "総合EC・モール",
    "kaden": "家電量販店",
    "cvs": "コンビニ・チケット系",
    "anime": "アニメ・キャラクターグッズ系",
    "book": "書店",
    "reuse": "中古・リユース",
    "super": "スーパー・ディスカウント",
    "event": "入場券・電子チケット"
  },
  shops: [
    {"domain":"p-bandai.jp","label":"プレミアムバンダイ","category":"maker","priority":10,"aliases":["プレバン","プレミアムバンダイ","プレミアム バンダイ"],"entryUrl":"https://p-bandai.jp/carddas/","entryLabel":"カードの販売・抽選","entryNote":"抽選の受付は約7日間"},
    {"domain":"pokemoncenter-online.com","label":"ポケモンセンターオンライン","category":"maker","priority":10,"aliases":["ポケセン","ポケモンセンターオンライン","ポケモンセンター"],"entryUrl":"https://www.pokemoncenter-online.com/lottery/apply.html","entryLabel":"抽選の応募ページ","entryNote":"抽選が無い期間もあります"},
    {"domain":"pokemon-card.com","label":"ポケモンカード公式","category":"maker","priority":10},
    {"domain":"takaratomymall.jp","label":"タカラトミーモール","category":"maker","priority":10,"aliases":["タカトミモール","タカラトミーモール"],"entryUrl":"https://takaratomymall.jp/","entryLabel":"タカラトミーモール"},
    {"domain":"carddass.com","label":"カードダス","category":"maker","priority":10,"aliases":["カードダス"]},
    {"domain":"mtg-jp.com","label":"MTG日本公式","category":"maker","priority":10},
    {"domain":"dm.takaratomy.co.jp","label":"デュエル・マスターズ公式","category":"maker","priority":10},
    {"domain":"onepiece-cardgame.com","label":"ONE PIECEカードゲーム公式","category":"maker","priority":10},
    {"domain":"yugioh-card.com","label":"遊戯王公式","category":"maker","priority":10},
    {"domain":"shop.hololivepro.com","label":"ホロライブ公式ショップ","category":"maker","priority":10,"aliases":["ホロライブ公式ショップ","ホロライブプロダクション公式"]},
    {"domain":"asobistore.jp","label":"アソビストア","category":"maker","priority":9,"aliases":["アソビストア"]},
    {"domain":"hareruyamtg.com","label":"晴れる屋","category":"cardshop","priority":8,"aliases":["晴れる屋"],"entryUrl":"https://www.hareruyamtg.com/","entryLabel":"晴れる屋公式"},
    {"domain":"hareruya2.com","label":"晴れる屋2","category":"cardshop","priority":8,"aliases":["晴れる屋2"],"entryUrl":"https://www.hareruya2.com/","entryLabel":"晴れる屋2公式"},
    {"domain":"c-labo-online.jp","label":"カードラボ","category":"cardshop","priority":8,"aliases":["カードラボ","C-labo"],"entryUrl":"https://www.c-labo-online.jp/","entryLabel":"カードラボ公式"},
    {"domain":"yuyu-tei.jp","label":"遊々亭","category":"cardshop","priority":8,"aliases":["遊々亭"],"entryUrl":"https://yuyu-tei.jp/","entryLabel":"遊々亭公式"},
    {"domain":"hobby-station.com","label":"ホビーステーション","category":"cardshop","priority":8,"aliases":["ホビステ","ホビーステーション"]},
    {"domain":"cardkingdom.jp","label":"カードキングダム","category":"cardshop","priority":8,"aliases":["カードキングダム"]},
    {"domain":"dorasuta.jp","label":"ドラゴンスター","category":"cardshop","priority":8,"aliases":["ドラゴンスター"]},
    {"domain":"cardrush.jp","label":"カードラッシュ","category":"cardshop","priority":8,"aliases":["カードラッシュ"]},
    {"domain":"cardrush-pokemon.jp","label":"カードラッシュポケモン","category":"cardshop","priority":8,"aliases":["カードラッシュ"]},
    {"domain":"toretoku.jp","label":"トレトク","category":"cardshop","priority":8,"aliases":["トレトク"]},
    {"domain":"torecolo.jp","label":"トレコロ","category":"cardshop","priority":8,"aliases":["トレコロ"]},
    {"domain":"toysrus.co.jp","label":"トイザらス","category":"toy","priority":8,"aliases":["トイザらス","トイザラス"],"entryUrl":"https://www.toysrus.co.jp/","entryLabel":"トイザらス公式"},
    {"domain":"amiami.jp","label":"あみあみ","category":"toy","priority":8,"aliases":["あみあみ"],"entryUrl":"https://www.amiami.jp/","entryLabel":"あみあみ公式"},
    {"domain":"1999.co.jp","label":"ホビーサーチ","category":"toy","priority":8,"aliases":["ホビーサーチ"]},
    {"domain":"yamashiroya.co.jp","label":"ヤマシロヤ","category":"toy","priority":8,"aliases":["ヤマシロヤ"],"entryUrl":"https://e-yamashiroya.com/","entryLabel":"ヤマシロヤ通販（抽選販売はこちら）"},
    {"domain":"volks.co.jp","label":"ボークス","category":"toy","priority":8,"aliases":["ボークス"]},
    {"domain":"kiddyland.co.jp","label":"キデイランド","category":"toy","priority":8,"aliases":["キデイランド","キディランド"]},
    {"domain":"amazon.co.jp","label":"Amazon","category":"ec","priority":7,"aliases":["Amazon","アマゾン","amazon"]},
    {"domain":"amzn.to","label":"Amazon","category":"ec","priority":7,"aliases":["Amazon","アマゾン"]},
    {"domain":"amzn.asia","label":"Amazon","category":"ec","priority":7,"aliases":["Amazon","アマゾン"]},
    {"domain":"books.rakuten.co.jp","label":"楽天ブックス","category":"ec","priority":7,"aliases":["楽天ブックス"],"entryUrl":"https://books.rakuten.co.jp/event/game/card/entry/","entryLabel":"カード抽選エントリー"},
    {"domain":"rakuten.co.jp","label":"楽天","category":"ec","priority":7,"aliases":["楽天","楽天市場"]},
    {"domain":"shopping.yahoo.co.jp","label":"Yahoo!ショッピング","category":"ec","priority":7,"aliases":["Yahoo!ショッピング","ヤフーショッピング","Yahoo！ショッピング"]},
    {"domain":"paypaymall.yahoo.co.jp","label":"PayPayモール","category":"ec","priority":7,"aliases":["PayPayモール"]},
    {"domain":"qoo10.jp","label":"Qoo10","category":"ec","priority":7,"aliases":["Qoo10"]},
    {"domain":"wowma.jp","label":"au PAY マーケット","category":"ec","priority":7,"aliases":["au PAY マーケット","auPAYマーケット"]},
    {"domain":"yodobashi.com","label":"ヨドバシ.com","category":"kaden","priority":7,"aliases":["ヨドバシ"],"entryUrl":"https://limited.yodobashi.com/entry/shared/","entryLabel":"抽選販売の受付","entryNote":"受付は約24時間と短め。会員登録と購入履歴が必要とされています"},
    {"domain":"biccamera.com","label":"ビックカメラ","category":"kaden","priority":7,"aliases":["ビックカメラ","ビック"],"entryUrl":"https://nyuka-now.com/archives/2459","entryLabel":"店頭抽選の告知まとめ（入荷Now）","entryNote":"カードの抽選は店頭レジのみ。通販サイトからは応募できません"},
    {"domain":"joshinweb.jp","label":"ジョーシン","category":"kaden","priority":7,"aliases":["ジョーシン","Joshin","joshin"]},
    {"domain":"edion.com","label":"エディオン","category":"kaden","priority":7,"aliases":["エディオン"],"entryUrl":"https://www.edion.com/category002.html?c_cd=001039031","entryLabel":"トレーディングカード売り場"},
    {"domain":"ksdenki.com","label":"ケーズデンキ","category":"kaden","priority":7,"aliases":["ケーズデンキ"]},
    {"domain":"yamada-denkiweb.com","label":"ヤマダウェブコム","category":"kaden","priority":7,"aliases":["ヤマダ電機","ヤマダウェブコム","ヤマダデンキ"],"entryUrl":"https://www.yamada-denkiweb.com/","entryLabel":"ヤマダウェブコム"},
    {"domain":"nojima.co.jp","label":"ノジマ","category":"kaden","priority":7,"aliases":["ノジマ"]},
    {"domain":"sofmap.com","label":"ソフマップ","category":"kaden","priority":7,"aliases":["ソフマップ"]},
    {"domain":"kojima.net","label":"コジマ","category":"kaden","priority":7,"aliases":["コジマ"],"entryUrl":"https://www.kojima.net/shop/app/kojima_appli.html","entryLabel":"アプリの案内","entryNote":"抽選の応募はコジマアプリの中です"},
    {"domain":"7net.omni7.jp","label":"セブンネットショッピング","category":"cvs","priority":6,"aliases":["セブンネット","セブン-イレブン","セブンイレブン"],"entryUrl":"https://7net.omni7.jp/","entryLabel":"セブンネット"},
    {"domain":"hmv.co.jp","label":"HMV&BOOKS online","category":"cvs","priority":6,"aliases":["HMV","ローソン"]},
    {"domain":"l-tike.com","label":"ローソンチケット","category":"cvs","priority":6,"aliases":["ローソンチケット","ローチケ"]},
    {"domain":"famima.com","label":"ファミマオンライン","category":"cvs","priority":6,"aliases":["ファミマ","ファミリーマート"],"entryUrl":"https://famima-online.family.co.jp/search?category=hobby","entryLabel":"ファミマオンライン ホビー（抽選商品）"},
    {"domain":"animate-onlineshop.jp","label":"アニメイト","category":"anime","priority":6,"aliases":["アニメイト"]},
    {"domain":"gamers.co.jp","label":"ゲーマーズ","category":"anime","priority":6,"aliases":["ゲーマーズ"]},
    {"domain":"ec.toranoana.jp","label":"とらのあな","category":"anime","priority":6,"aliases":["とらのあな"]},
    {"domain":"vvstore.jp","label":"ヴィレッジヴァンガード","category":"anime","priority":6,"aliases":["ヴィレッジヴァンガード","ヴィレヴァン"]},
    {"domain":"booth.pm","label":"BOOTH","category":"anime","priority":6,"aliases":["BOOTH"]},
    {"domain":"kinokuniya.co.jp","label":"紀伊國屋書店","category":"book","priority":6,"aliases":["紀伊國屋","紀伊国屋"]},
    {"domain":"honto.jp","label":"honto","category":"book","priority":6,"aliases":["honto"]},
    {"domain":"books-sanseido.co.jp","label":"三省堂書店","category":"book","priority":6,"aliases":["三省堂"]},
    {"domain":"yurindo.co.jp","label":"有隣堂","category":"book","priority":6,"aliases":["有隣堂"]},
    {"domain":"tsutaya.tsite.jp","label":"TSUTAYA","category":"book","priority":6,"aliases":["TSUTAYA","蔦屋"],"entryUrl":"https://pokeca-navi.jp/lotteries/","entryLabel":"各店の抽選まとめ（ポケカ抽選図鑑）","entryNote":"抽選は店舗ごと。通販サイトは2025年10月に終了しました"},
    {"domain":"miraiyashoten.co.jp","label":"未来屋書店","category":"book","priority":6,"aliases":["未来屋書店"]},
    {"domain":"e-hon.ne.jp","label":"e-hon","category":"book","priority":6,"aliases":["e-hon"]},
    {"domain":"suruga-ya.jp","label":"駿河屋","category":"reuse","priority":5,"aliases":["駿河屋"],"entryUrl":"https://www.suruga-ya.jp/","entryLabel":"駿河屋公式"},
    {"domain":"shopping.bookoff.co.jp","label":"ブックオフオンライン","category":"reuse","priority":5,"aliases":["ブックオフ","BOOKOFF"],"entryUrl":"https://pokeca-navi.jp/lotteries/","entryLabel":"各店の抽選まとめ（ポケカ抽選図鑑）","entryNote":"抽選は店舗ごと。通販サイトでは行っていません"},
    {"domain":"mandarake.co.jp","label":"まんだらけ","category":"reuse","priority":5,"aliases":["まんだらけ"]},
    {"domain":"geo-online.co.jp","label":"ゲオオンライン","category":"reuse","priority":5,"aliases":["ゲオ","GEO"],"entryUrl":"https://draw.geo-online.co.jp/lottery/","entryLabel":"抽選販売の専用サイト","entryNote":"2026年12月21日から会員サービスが緊急メンテナンス中。応募できない場合があります"},
    {"domain":"aeon.com","label":"イオン","category":"super","priority":5,"aliases":["イオン"],"entryUrl":"https://www.aeon.com/aeonapp/","entryLabel":"iAEONアプリの案内","entryNote":"地域によって応募方法が違います。北海道・九州などはアプリから"},
    {"domain":"donki.com","label":"ドン・キホーテ","category":"super","priority":5,"aliases":["ドンキ","ドン・キホーテ"]},
    {"domain":"seiyu.co.jp","label":"西友","category":"super","priority":5,"aliases":["西友"]},
    {"domain":"famima-online.family.co.jp","label":"ファミマオンライン","category":"cvs","priority":6,"aliases":["ファミマオンライン","ファミマ","ファミリーマート"],"entryUrl":"https://famima-online.family.co.jp/search?category=hobby","entryLabel":"ホビー（抽選商品はここに並ぶ）"},
    {"domain":"e-yamashiroya.com","label":"ヤマシロヤ","category":"toy","priority":8,"aliases":["ヤマシロヤ","e-ヤマシロヤ"],"entryUrl":"https://e-yamashiroya.com/","entryLabel":"ヤマシロヤ通販（抽選販売の告知はここ）"},
    {"domain":"iyec.itoyokado.co.jp","label":"イトーヨーカドーネット通販","category":"super","priority":5,"aliases":["イトーヨーカドー","ヨーカドー","イトーヨーカドーネット通販"],"entryUrl":"https://iyec.itoyokado.co.jp/shop/e/eE4reslot/","entryLabel":"開催中の予約・抽選","entryNote":"店頭の抽選は別で、店内のQRコードから応募します"},
    {"domain":"aeonretail.com","label":"イオンスタイルオンライン","category":"super","priority":5,"aliases":["イオンスタイルオンライン","イオン"],"entryUrl":"https://aeonretail.com/","entryLabel":"イオンスタイルオンライン","entryNote":"抽選ページは毎回変わるため、トップから探してください"},
    {"domain":"mugiwara-store.com","label":"麦わらストア","category":"anime","priority":8,"aliases":["麦わらストア"],"entryUrl":"https://www.mugiwara-store.com/news/","entryLabel":"抽選のお知らせ","entryNote":"応募は店舗ごとにLivePocketから。会員登録を先に"},
    {"domain":"jumpshop-benelic.com","label":"ジャンプショップ","category":"anime","priority":6,"aliases":["ジャンプショップ","JUMP SHOP"],"entryUrl":"https://jumpshop-benelic.com/","entryLabel":"公式サイト","entryNote":"抽選は店舗ごと。いま開催中かは確認できていません"},
    {"domain":"jumpcs.shueisha.co.jp","label":"ジャンプキャラクターズストア","category":"anime","priority":6,"aliases":["ジャンプキャラクターズストア"],"entryUrl":"https://jumpcs.shueisha.co.jp/shop/c/c10074/?filtercode13=1","entryLabel":"カードゲーム売り場","entryNote":"抽選ではなく受注販売が中心です"},
    {"domain":"shop.pokemon.co.jp","label":"ポケモンセンター（店舗）","category":"maker","priority":9,"aliases":["ポケモンセンタートウキョー","ポケモンセンター店舗"],"entryUrl":"https://shop.pokemon.co.jp/ja/","entryLabel":"店舗一覧とお知らせ","entryNote":"カードの抽選は店ごとにLINEから応募します"},
    {"domain":"iaeon.aeon-kyushu.info","label":"イオン九州","category":"super","priority":6,"aliases":["イオン九州"],"entryUrl":"https://iaeon.aeon-kyushu.info/","entryLabel":"抽選のお知らせ","entryNote":"応募はiAEONアプリから"},
    {"domain":"ec.aeontohoku.net","label":"イオン東北オンライン","category":"super","priority":6,"aliases":["イオン東北"],"entryUrl":"https://ec.aeontohoku.net/marugoto/","entryLabel":"イオン東北オンライン","entryNote":"先着販売もあります。東北の店頭受取です"},
    {"domain":"livepocket.jp","label":"LivePocket","category":"event","priority":4,"aliases":["LivePocket","ライヴポケット","ライブポケット"],"entryUrl":"https://livepocket.jp/","entryLabel":"会員登録・応募","entryNote":"麦わらストアなど多くの店が抽選に使っています。先に会員登録を"},
    {"domain":"pokepark-kanto.co.jp","label":"ポケパーク カントー","category":"event","priority":4,"aliases":["ポケパーク"],"entryUrl":"https://www.pokepark-kanto.co.jp/ppark/ticketInfo/type/index","entryLabel":"チケット情報","entryNote":"入場券の抽選は毎月1〜12日に3か月先の分とされています"},
    {"domain":"shibuyatsutaya.tsite.jp","label":"ポケモンカードラウンジ","category":"event","priority":4,"aliases":["ポケモンカードラウンジ","ポケカラウンジ"],"entryUrl":"https://shibuyatsutaya.tsite.jp/article/2235.html","entryLabel":"席の予約案内","entryNote":"席は予約制です"}
  ],
};
