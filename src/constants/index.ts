// サイト共通の定数（定数はこのファイルだけに置く。AGENTS.md の「定数の置き場所ルール」）
// 「TODO(仕様)」はクライアントからの情報待ちの仮の値。決まったら差し替え、docs/todo.md からも消す

// サイト全体の設定
export const SITE = {
  // TODO(仕様): 正式な表記（「株式会社エイチアイリーチ」で確定か、英字表記の有無）
  title: "株式会社エイチアイリーチ",
  titleEn: "HI-REACH Inc.",
  // TODO(仕様): 事業内容が届いたら差し替える
  description:
    "株式会社エイチアイリーチは、営業代行・営業支援を通じて企業の成長に伴走する会社です。（仮の説明文）",
  // true にすると全ページを noindex にする（公開前の確認用）。本番ドメインに切り替える前に false にする
  // プレビューのビルドと workers.dev は、これとは別に自動で noindex になる（docs/site.md）
  noindex: true,
  // テーマの色（primary と同じ値。CSS の変数が使えない theme-color 用）
  themeColor: "#0B2341",
} as const;

// ヘッダー・フッターのナビ（英字＋和文）
export const NAV = [
  { href: "/about/", en: "ABOUT", ja: "私たちについて" },
  { href: "/service/", en: "SERVICE", ja: "事業内容" },
  { href: "/company/", en: "COMPANY", ja: "会社概要" },
  { href: "/contact/", en: "CONTACT", ja: "お問い合わせ" },
] as const;

// 会社概要（COMPANY ページの表とフッター・構造化データに使う）
// TODO(仕様): すべて仮の値。クライアントから届いたら差し替える
export const COMPANY = {
  name: "株式会社エイチアイリーチ",
  nameEn: "HI-REACH Inc.",
  postalCode: "000-0000",
  address: "東京都〇〇区〇〇 0-0-0 〇〇ビル 0F",
  table: [
    { label: "会社名", value: "株式会社エイチアイリーチ" },
    { label: "設立", value: "20XX年X月" },
    { label: "代表者", value: "代表取締役 〇〇 〇〇" },
    { label: "資本金", value: "〇〇〇万円" },
    { label: "所在地", value: "〒000-0000\n東京都〇〇区〇〇 0-0-0 〇〇ビル 0F" },
    { label: "事業内容", value: "営業代行事業\n営業コンサルティング事業\n（仮の内容）" },
    { label: "取引銀行", value: "〇〇銀行" },
  ],
} as const;

// 事業内容（SERVICE ページの番号付きブロックと TOP のカード）
// TODO(仕様): 事業の数・名前・説明・支援領域はすべて仮。届いたら差し替える（配列の増減でページも増減する）
export const SERVICES = [
  {
    id: "sales-outsourcing",
    en: "SALES OUTSOURCING",
    title: "営業代行",
    summary:
      "新規開拓からアポイント獲得、商談まで、貴社の営業活動を専任チームが代行します。（仮の説明文）",
    areas: ["テレアポ・アポイント獲得", "インサイドセールス", "フィールドセールス（商談代行）", "リスト作成・ターゲット選定"],
  },
  {
    id: "sales-consulting",
    en: "SALES CONSULTING",
    title: "営業コンサルティング",
    summary:
      "営業戦略の立案から仕組みづくり、人材育成まで、成果が続く営業組織づくりを支援します。（仮の説明文）",
    areas: ["営業戦略・KPI設計", "トークスクリプト・資料作成", "営業研修・人材育成", "SFA/CRM 導入・運用支援"],
  },
] as const;

// 取り扱い商品・サービス（SERVICE ページの ProductCard。外部サイトへのリンク）
// TODO(仕様): 紹介する商品があれば追加する。空のあいだは欄ごと表示しない
export const PRODUCTS: readonly {
  name: string;
  description: string;
  url: string;
}[] = [];

// お問い合わせ（項目名・選択肢は schema/contacts.json。docs/contact.md）
export const CONTACT = {
  // microCMS の API のエンドポイント
  endpoint: "contacts",
  // 文字数の上限（サーバー側と画面側で同じ値を使う）
  maxLength: {
    company: 100,
    name: 50,
    email: 254,
    tel: 20,
    message: 3000,
  },
  // メールアドレスの形式（サーバー側と画面側で同じ決まり）
  emailPattern: "^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$",
  // 電話番号（任意）の形式。数字・ハイフン・プラス・かっこ・空白だけ
  telPattern: "^[0-9+\\-() ]*$",
} as const;

// アクセス解析
export const ANALYTICS = {
  // GA4 の測定ID（G- で始まる公開値）。空のあいだは計測しない。TODO(仕様): GA4 を作ったら入れる
  ga4MeasurementId: "",
} as const;
