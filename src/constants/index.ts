// サイト共通の定数（定数はこのファイルだけに置く。AGENTS.md の「定数の置き場所ルール」）
// 文言・掲載値の正はクライアントの仕様書（docs/spec/HI_reach_サイト実装仕様書.md）。
// 「TODO(仕様)」は本人確認待ちの値。決まったら差し替え、docs/todo.md からも消す

// サイト全体の設定
export const SITE = {
  // ブランド表記は「HI Reach」（R は大文字。支給ロゴに合わせる。2026-12-05 決定）。商号は「合同会社エイチアイリーチ」
  name: "HI Reach",
  nameKana: "エイチアイリーチ",
  // <title> とOGPのサイト名
  title: "HI Reach（エイチアイリーチ）",
  description:
    "HI Reach（エイチアイリーチ）は、人への深い理解を起点に、情報とサービスをつなぎ、課題解決と新たな価値の創出を目指します。",
  // true にすると全ページを noindex にする（2026-12-05 公開のため false）
  // プレビューのビルドと workers.dev は、これとは別に自動で noindex になる（docs/site.md）
  noindex: false,
  // テーマの色（navy と同じ値。CSS の変数が使えない theme-color 用）
  themeColor: "#10243D",
} as const;

// ヘッダー・フッターのナビ（仕様書 3章: ロゴ／事業内容／会社概要／お問い合わせ）
export const NAV = [
  { href: "/business/", label: "事業内容" },
  { href: "/profile/", label: "会社概要" },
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
    // TODO(仕様): 公開したら true にし、url・説明・サービス画像を更新する
    released: false,
    url: "",
  },
} as const;

// 会社概要（/profile/ の表、TOP の抜粋）。仕様書 6章
// 資本金・法人番号は載せない（クライアントの希望）
export const PROFILE = {
  table: [
    { label: "商号", value: "合同会社エイチアイリーチ", excerpt: true },
    { label: "英文表記", value: "HI Reach LLC", excerpt: true },
    { label: "設立", value: "2018年9月20日", excerpt: false },
    { label: "代表社員", value: "伊藤 颯汰", excerpt: true },
    { label: "本店所在地", value: "〒482-0042\n愛知県岩倉市中本町西出口49番地4 casita岩倉D", excerpt: false },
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
