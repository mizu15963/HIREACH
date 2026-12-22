# サイトの仕様

文言・掲載値・ページ構成の正は、クライアントの「HI reach 事業者サイト実装仕様書」（2026-12-04 版。リポジトリが public のため、仕様書と参考画像はリポジトリに入れずプロジェクトの共有フォルダに保管）。このファイルは実装に関わる要点のまとめ。

## 前提（仕様書 1章）

- 商号: 合同会社エイチアイリーチ（英文表記 HI Reach LLC）。ブランド表記: **HI Reach**（仕様書は「HI reach」だが、支給ロゴに合わせて R を大文字にする。2026-12-05 決定）。
- 法人（合同会社）の公式サイト。仕様書は個人事業主の時点のものなので、会社情報は `PROFILE` の値を正とする。資本金・法人番号は載せない（クライアントの希望）。設立日は確認中のため未掲載。
- デジタルギフトの審査・取引先からの問い合わせに対応するための最小構成。
- ポイフォ（POIFO）は開発状況に合わせて紹介する（公開までは「サービス準備中」、未公開の URL にリンクしない）。

## ページ（仕様書 3章。4 ページだけ）

| URL | ページ | ファイル | 中身 | 作り方 |
|---|---|---|---|---|
| `/` | トップ | `src/pages/index.astro` | キービジュアル（ブランドメッセージ）→ 事業内容カード2枚 → 会社概要の抜粋 → お問い合わせ帯 | ビルド時 |
| `/business/` | 事業内容 | `src/pages/business.astro` | ページ見出し → Webメディア事業 → ポイントサービス事業（ポイフォ）→ お問い合わせ帯 | ビルド時 |
| `/profile/` | 会社概要 | `src/pages/profile.astro` | ページ見出し → 表 → お問い合わせ帯 | ビルド時 |
| `/contact/` | お問い合わせ | `src/pages/contact/index.astro` | 見出し → 説明 → フォーム。送信完了も同じページ（`?sent=1`） | **アクセス時** |
| 404 | ページが見つかりません | `src/pages/404.astro` | | ビルド時 |

- 共通ヘッダー: ロゴ（トップへ）／事業内容／会社概要／お問い合わせ（強調ボタン）。スマホはメニューに収納。
- 共通フッター: 同じリンク（＋トップ）と「© HI Reach. All Rights Reserved.」。
- 理念の独立ページ・プライバシーポリシー・採用・IR・お知らせ・会員機能は初期範囲外。
- トップのキービジュアルには「企業理念」のラベルを使わない（小さく「私たちについて」）。
- 事業内容は `BUSINESSES`、会社概要の表は `PROFILE.table`（`excerpt: true` の行がトップの抜粋）。どちらも `src/constants/index.ts`。
- ポイフォの公開状況は `BUSINESSES.point.released`。false のあいだは「サービス準備中」を表示し、リンクを出さない。特徴などの説明文は公開まで載せず、画像は仮置き（2026-12-04 yamadaさん）。

## head・SEO

- `<title>`: トップは「HI Reach（エイチアイリーチ）」だけ、下層は「ページ名 | HI Reach（エイチアイリーチ）」。
- canonical・OGP は常に本番ドメイン（`astro.config.mjs` の `site`。`https://www.hireach.jp/`）。OG 画像は `/images/og.png`（1200×630。ロゴとキービジュアルを組み合わせたもの）。
- 構造化データ: トップに WebSite と Organization（住所は入れない）、下層に BreadcrumbList（`src/libs/structuredData.ts`）。

## プレビュー（検索に載せない仕組み）

1. `WORKERS_CI_BRANCH`（Cloudflare がビルド時に入れる）が `main` 以外なら、全ページ `noindex, nofollow`（`src/libs/env.ts`）。
2. 同じ条件で `robots.txt` を `Disallow: /`。本番では `Sitemap:` を書く。
3. `public/_headers` で workers.dev に `X-Robots-Tag: noindex`。お問い合わせページはアクセス時に作るので、ページの中で同じヘッダーを付ける。
- `SITE.noindex` は全ページ noindex のスイッチ。2026-12-05 の公開で `false` にした。

## サイトマップ

- `/sitemap.xml`（`src/pages/sitemap.xml.ts`）。ページを足したら `PAGES` にも足す。

## アクセス解析

- GA4 の測定 ID を `ANALYTICS.ga4MeasurementId` に入れると計測が始まる（本番のホストだけ）。今は空。Cookie を使うので、入れるときはプライバシーポリシーの追加も検討する。
