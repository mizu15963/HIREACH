# 残作業・確認待ち

終わったものは消す。コード内の仮の値には `TODO(仕様)` の印がある（`grep -rn "TODO(仕様)" src astro.config.mjs`）。

## 本人確認待ち（仕様書 8章「公開前確認」）

- [ ] 正式住所（郵便番号・番地・建物名）→ `PROFILE.table` の所在地。推測で書かない・仮の文字のまま公開しない
- [ ] お問い合わせの受信先メールアドレス → microCMS の Webhook のメール通知に登録（コードには書かない）
- [ ] 屋号・ブランド表記の確認（仕様書は「HI reach」＝ reach 小文字だが、支給ロゴは「HI Reach」表記）
- [ ] 正式ロゴ（仕様書では HI reach のロゴは仮素材。届いたら `public/images/logo-header.webp`・`logo.png`・favicon を差し替え）
- [ ] ポイフォの公開状況 → 公開したら `BUSINESSES.point.released` を true にし、`url` と説明を更新
- [ ] デジタルギフトの実際の審査要件（個人事業者でよいか、プライバシーポリシーが要るか等）。不足があれば追加
- [ ] 本番ドメイン → `astro.config.mjs` の `site`

## 素材待ち

- [ ] キービジュアルの空・街並みの写真（今は `Diagonals` の中のグラデーションで仮置き）
- [ ] Webメディア事業のイメージ写真（今は `ImagePlaceholder`）
- [ ] ポイフォのサービス画像（今は `ImagePlaceholder`。特徴などの説明文は公開まで載せない）
- [ ] OG 画像 `/images/og.png`（ロゴが確定してから作る）

## 準備（ユーザー・本人が行う）

- [ ] microCMS のサービス・`contacts` API・API キー（POST のみ）・メール通知
- [ ] Cloudflare アカウント・Workers Builds の接続・Turnstile・実行時の変数
- [ ] （使うなら）GA4・Search Console。GA4 を入れるならプライバシーポリシーの追加も検討

## 公開前の確認（仕様書 8章）

- [ ] PC・スマホ表示、各リンク、フォームの正常系・異常系、実際のメール受信、HTTPS
- [ ] `SITE.noindex` を `false` にする

## 技術

- [ ] `npm audit` で開発用ツール（wrangler / miniflare の依存の `ws`）に脆弱性の警告が出ている。サイトの配信には含まれない。上流の更新を待って `npm update` する
