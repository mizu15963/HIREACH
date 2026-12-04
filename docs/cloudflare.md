# Cloudflare

## Workers Builds の接続（Workers & Pages → 作成 → リポジトリをインポート）

| 項目 | 値 |
|---|---|
| Worker 名 | `package.json` の `name`（今は `hireach-site`。違うとデプロイが失敗する） |
| 本番ブランチ | `main` |
| ビルドコマンド | `npm run build` |
| デプロイコマンド | `npx wrangler deploy` |
| 本番以外のブランチのビルド | 任意（オンにするならデプロイコマンド `npx wrangler versions upload`） |

- **ビルド用の変数**（設定 → ビルド → 変数とシークレット）: `NODE_VERSION`（`.node-version` と同じ版）。このサイトはビルドに microCMS のキーを使わない。
- **実行時の変数**（設定 → 変数とシークレット）: お問い合わせ用の 4 つをシークレットで入れる（[contact.md](./contact.md)）。
- 動作確認は `https://<worker>.<account>.workers.dev/`（自動で noindex）。

## 公開（ドメインが決まってから）

1. ドメインを Cloudflare に追加し、レジストラでネームサーバーを Cloudflare に変える（メールなど既存のレコードは先に写す）。
2. `astro.config.mjs` の `site` を本番ドメインに、`SITE.noindex` を `false` にする。
3. Worker の「ドメインとルート → カスタムドメイン」に `www.<domain>` を追加。
4. apex（www なし）は www へ 301 のリダイレクトルール、「常に HTTPS を使用」をオン。
5. AI Crawl Control の設定を確認し、方針をユーザーに決めてもらう。
6. GA4 の測定 ID を `ANALYTICS.ga4MeasurementId` に入れる。Search Console はドメインプロパティを DNS の TXT で確認し、サイトマップを送信。
