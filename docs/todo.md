# 残作業・確認待ち

終わったものは消す。コード内の仮の値には `TODO(仕様)` の印がある（`grep -rn "TODO(仕様)" src astro.config.mjs`）。

## クライアントからの情報待ち

- [ ] 事業内容（事業の数・名前・説明・支援領域）→ `SERVICES`
- [ ] 取り扱いサービス・商品の有無 → `PRODUCTS`
- [ ] 会社概要の各項目（設立・代表者・資本金・所在地・取引銀行など）→ `COMPANY`
- [ ] 社名の正式表記・英字表記 → `SITE.title` / `SITE.titleEn`
- [ ] キャッチコピー・ABOUT（ミッション・ビジョン・バリュー）の文章 → `index.astro` / `about.astro`
- [ ] ロゴ（SVG 推奨）→ `Logo.astro`・`favicon.svg`・OG 画像（`/images/og.png`）・構造化データの `/images/logo.png`
- [ ] 写真・イラスト → `ImagePlaceholder` を差し替え
- [ ] 本番ドメイン → `astro.config.mjs` の `site`
- [ ] お問い合わせの種別の選択肢と通知先メール、返信の運用、自動返信の要否 → `schema/contacts.json`
- [ ] プライバシーポリシーの文面確認と制定日
- [ ] 参考サイトの有無（あればレイアウトを寄せる）
- [ ] 公開希望日

## 準備（ユーザー・クライアントが行う）

- [ ] GitHub リポジトリの作成（クライアント）→ このフォルダを初回コミットとしてプッシュ
- [ ] microCMS のサービス・`contacts` API・API キー（POST のみ）・メール通知
- [ ] Cloudflare アカウント・Workers Builds の接続・Turnstile・実行時の変数
- [ ] GA4・Search Console

## 技術

- [ ] `npm audit` で開発用ツール（wrangler / miniflare の依存の `ws`）に脆弱性の警告が出ている。サイトの配信には含まれない。上流の更新を待って `npm update` する
- [ ] 公開前に `SITE.noindex` を `false` にする
