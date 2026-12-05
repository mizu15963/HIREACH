# Cloudflare

## Workers Builds の接続（Workers & Pages → 作成 → リポジトリをインポート）

| 項目 | 値 |
|---|---|
| Worker 名 | `package.json` の `name`（今は `hireach`。違うとデプロイが失敗する） |
| 本番ブランチ | `main` |
| ビルドコマンド | `npm run build` |
| デプロイコマンド | `npx wrangler deploy` |
| 本番以外のブランチのビルド | 任意（オンにするならデプロイコマンド `npx wrangler versions upload`） |

- **ビルド用の変数**（設定 → ビルド → 変数とシークレット）: `NODE_VERSION`（`.node-version` と同じ版）。このサイトはビルドに microCMS のキーを使わない。
- **実行時の変数**（設定 → 変数とシークレット）: お問い合わせ用の 4 つをシークレットで入れる（[contact.md](./contact.md)）。
- 動作確認は `https://<worker>.<account>.workers.dev/`（自動で noindex）。

## 公開（本番ドメイン `hireach.jp`）

ドメインはさくらインターネットで取得済み（DNS もさくら）。メールは Google Workspace で受けている。サイトもこのドメインで出すため、DNS を Cloudflare に移す。

1. Cloudflare に `hireach.jp` を追加（Free プラン）。読み込まれたレコードを、さくらのコントロールパネルの「ゾーン編集」のレコード一覧と 1 件ずつ見比べ、足りないものを足す。2026-12-05 時点のさくらのレコードは、`@` の MX（`smtp.google.com`）・SPF の TXT・Google のサイト確認の TXT、`google._domainkey` の TXT（DKIM）、`_dmarc` の TXT の 5 つ（NS を除く）。値はさくらの画面からそのまま写す。A・CNAME はない。
2. さくらの会員メニューで、ネームサーバーを Cloudflare が指定する 2 つに変える。反映は数時間〜1 日。反映後にメールの送受信を確かめる。
3. `astro.config.mjs` の `site` は `https://www.hireach.jp/`、`SITE.noindex` は `false`（済み）。
4. Worker の「ドメインとルート → カスタムドメイン」に `www.hireach.jp` を追加。`www` のレコードは今はないので、そのまま追加できる。
5. apex（www なし）は www へ 301 のリダイレクトルール、「常に HTTPS を使用」をオン。
   - apex には A レコードがないので、リダイレクト用にプロキシ付きのダミーの A レコード（`192.0.2.1`、橙の雲）を足す。メールは MX で Google に向くので影響しない。
6. AI Crawl Control の設定を確認し、方針をユーザーに決めてもらう。
7. GA4 の測定 ID を `ANALYTICS.ga4MeasurementId` に入れる。Search Console はドメインプロパティを DNS の TXT で確認し、サイトマップを送信。
