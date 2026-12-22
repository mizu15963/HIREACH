# 残作業・確認待ち

終わったものは消す。コード内の仮の値には `TODO(仕様)` の印がある（`grep -rn "TODO(仕様)" src astro.config.mjs`）。

## 本人確認待ち（仕様書 8章「公開前確認」）

- [ ] お問い合わせの受信先メールアドレス → microCMS の Webhook のメール通知に登録（コードには書かない）
- [ ] 正式ロゴ（仕様書では HI Reach のロゴは仮素材。届いたら `public/images/logo-header.webp`・`logo.png`・favicon を差し替え）
- [ ] ポイフォの公開状況 → 公開したら `BUSINESSES.point.released` を true にし、`url` と説明を更新
- [ ] 会社の設立日 → 決まったら `PROFILE.table` に「設立」の行を足し、`docs/site.md` の「未掲載」も直す
- [ ] デジタルギフトの実際の審査要件（プライバシーポリシーが要るか等）。不足があれば追加

## 準備（ユーザー・本人が行う）

- [ ] microCMS のサービス・`contacts` API・API キー（POST のみ）・メール通知
- [ ] Cloudflare アカウント・Workers Builds の接続・Turnstile・実行時の変数
- [ ] （使うなら）GA4・Search Console。GA4 を入れるならプライバシーポリシーの追加も検討

## 公開前の確認（仕様書 8章）

- [ ] PC・スマホ表示、各リンク、フォームの正常系・異常系、実際のメール受信、HTTPS

## 技術

- [ ] `npm audit` で開発用ツール（wrangler / miniflare の依存の `ws`）に脆弱性の警告が出ている。サイトの配信には含まれない。上流の更新を待って `npm update` する
