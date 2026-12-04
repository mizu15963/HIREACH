// サイト共通の定数（定数はこのファイルだけに置く。AGENTS.md の「定数の置き場所ルール」）
// 文言・掲載値の正はクライアントの仕様書（docs/spec/HI_reach_サイト実装仕様書.md）。
// 「TODO(仕様)」は本人確認待ちの値。決まったら差し替え、docs/todo.md からも消す

// サイト全体の設定
export const SITE = {
  // ブランド表記は「HI reach」（reach は小文字）。屋号は「エイチアイリーチ」
  name: "HI reach",
  nameKana: "エイチアイリーチ",
  // <title> とOGPのサイト名
  title: "HI reach（エイチアイリーチ）",
  description:
    "HI reach（エイチアイリーチ）は、人への深い理解を起点に、情報とサービスをつなぎ、課題解決と新たな価値の創出を目指します。",
  // true にすると全ページを noindex にする。正式住所などを本人確認して公開するまで true のまま（docs/todo.md）
  // プレビューのビルドと workers.dev は、これとは別に自動で noindex になる（docs/site.md）
  noindex: true,
  // テーマの色（navy と同じ値。CSS の変数が使えない theme-color 用）
  themeColor: "#10243D",
} as const;

// ヘッダー・フッターのナビ（仕様書 3章: ロゴ／事業内容／事業者概要／お問い合わせ）
export const NAV = [
  { href: "/business/", label: "事業内容" },
  { href: "/profile/", label: "事業者概要" },
  { href: "/contact/", label: "お問い合わせ" },
] as const;

// 事業内容（TOP のカードと /business/）。仕様書 4章・5章
export const BUSINESSES = {
  media: {
    id: "media",
    title: "Webメディア事業",
    summary:
      "暮らしやお金に関する情報をわかりやすく届けるWebメディアの企画・制作・運営を行います。",
  },
  point: {
    id: "point",
    title: "ポイントサービス事業",
    summary:
      "ポイントサイト「ポイフォ（POIFO）」の企画・開発を進め、サポート付きのポイ活体験の提供を目指します。",
    // ポイフォの公開状況。false のあいだは「サービス準備中」と表示し、サイトへのリンクは出さない（仕様書 5章）
    // TODO(仕様): 公開したら true にし、url と説明を更新する
    released: false,
    url: "",
    // 特徴の見出しは仕様書 5章のとおり。説明文は仮。TODO(仕様): 本人に確認する
    features: [
      { title: "サポート付きのポイ活", body: "はじめての方でも迷わないよう、ポイ活をサポートします。" },
      { title: "案件の利用でポイント獲得", body: "掲載サービスの利用や申し込みでポイントが貯まります。" },
      { title: "現金還元", body: "貯まったポイントは現金に交換できます。" },
    ],
  },
} as const;

// 事業者概要（/profile/ の表、TOP の抜粋）。仕様書 6章
// TODO(仕様): 所在地は本人の正式住所（郵便番号・番地・建物名）を受領してから反映する。推測で書かない・仮文字のまま公開しない
export const PROFILE = {
  table: [
    { label: "屋号", value: "エイチアイリーチ（HI reach）", excerpt: true },
    { label: "事業形態", value: "個人事業", excerpt: true },
    { label: "事業者名", value: "伊藤颯汰", excerpt: true },
    { label: "所在地", value: "〒000-0000\n（正式住所を確認のうえ掲載します）", excerpt: false },
    { label: "事業内容", value: "Webメディア事業\nポイントサービス事業", excerpt: true },
    { label: "お問い合わせ", value: "お問い合わせフォーム", href: "/contact/", excerpt: false },
  ],
} as const;

// お問い合わせ（項目名・選択肢は schema/contacts.json。docs/contact.md）
export const CONTACT = {
  // microCMS の API のエンドポイント
  endpoint: "contacts",
  // 文字数の上限（サーバー側と画面側で同じ値を使う）
  maxLength: {
    company: 100,
    name: 50,
    email: 254,
    message: 3000,
  },
  // メールアドレスの形式（サーバー側と画面側で同じ決まり）
  emailPattern: "^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$",
  // 送信が終わったら同じページにこのクエリを付けて戻し、完了の文を出す（仕様書 7章: 確認ページは独立させない）
  sentParam: "sent",
} as const;

// アクセス解析
export const ANALYTICS = {
  // GA4 の測定ID（G- で始まる公開値）。空のあいだは計測しない。
  // 入れる場合は Cookie の利用を説明するページ（プライバシーポリシー）の追加も検討する（docs/todo.md）
  ga4MeasurementId: "",
} as const;
