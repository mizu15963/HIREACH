# サイトの仕様

## ページ

| URL | ページ | ファイル | 作り方 |
|---|---|---|---|
| `/` | TOP（メインビジュアル → ABOUT US → OUR BUSINESS → CONTACT 帯） | `src/pages/index.astro` | ビルド時 |
| `/about/` | 私たちについて（英字小見出し＋和文タイトル → 横長画像 → 見出し＋本文） | `src/pages/about.astro` | ビルド時 |
| `/service/` | 事業内容（番号付き大ブロック・支援領域リスト・取り扱いサービス） | `src/pages/service.astro` | ビルド時 |
| `/company/` | 会社概要（2列表。SP は縦積み） | `src/pages/company.astro` | ビルド時 |
| `/contact/` | お問い合わせフォーム | `src/pages/contact/index.astro` | **アクセス時** |
| `/contact/thanks/` | 送信完了（noindex・サイトマップ外） | `src/pages/contact/thanks.astro` | ビルド時 |
| `/privacy-policy/` | プライバシーポリシー | `src/pages/privacy-policy.astro` | ビルド時 |
| 404 | ページが見つかりません | `src/pages/404.astro` | ビルド時 |

- URL の末尾は `/`（`trailingSlash: "always"`）。
- 事業の数・内容は `SERVICES`、取り扱いサービスは `PRODUCTS`、会社概要の表は `COMPANY.table`（すべて `src/constants/index.ts`）。配列を増減するとページも増減する。`PRODUCTS` が空のあいだは欄を出さない。

## head・SEO

- `<title>`: TOP はサイト名だけ、下層は「ページ名 | サイト名」。
- canonical・OGP は常に本番ドメイン（`astro.config.mjs` の `site`）を指す。OG 画像は `/images/og.png`（未作成。`docs/todo.md`）。
- 構造化データ: TOP に WebSite と Organization、下層に BreadcrumbList（`src/libs/structuredData.ts`）。

## プレビュー（検索に載せない仕組み）

1. `WORKERS_CI_BRANCH`（Cloudflare がビルド時に入れる）が `main` 以外なら、全ページ `noindex, nofollow`（`src/libs/env.ts`）。
2. 同じ条件で `robots.txt` を `Disallow: /`。本番では `Sitemap:` を書く。
3. `public/_headers` で workers.dev に `X-Robots-Tag: noindex`。お問い合わせページはアクセス時に作るので、ページの中で同じヘッダーを付ける。
- `SITE.noindex` は全ページ noindex のスイッチ。**今は true**。本番ドメインに切り替える前に false にする。

## サイトマップ

- `/sitemap.xml`（`src/pages/sitemap.xml.ts`）。ページを足したら `PAGES` にも足す。送信完了ページと 404 は載せない。

## アクセス解析

- GA4 の測定 ID を `ANALYTICS.ga4MeasurementId` に入れると計測が始まる。本番のホストで開いたときだけ計測する（手元・workers.dev・プレビューは計測しない）。
