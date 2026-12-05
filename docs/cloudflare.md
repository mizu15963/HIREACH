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

ドメインはさくらインターネットで取得済みで、さくらのメールにも使っている。サイトもこのドメインで出すため、DNS を Cloudflare に移す。

1. Cloudflare に `hireach.jp` を追加（Free プラン）。読み込まれたレコードを、さくらのコントロールパネルの「ゾーン編集」のレコード一覧と 1 件ずつ見比べ、足りないものを足す。特にメール用（MX・SPF の TXT・DKIM・DMARC・`mail` などのホスト）。メール用のレコードはプロキシをオフ（灰色の雲）にする。
2. さくらの会員メニューで、ネームサーバーを Cloudflare が指定する 2 つに変える。反映は数時間〜1 日。反映後にメールの送受信を確かめる。
3. `astro.config.mjs` の `site` は `https://www.hireach.jp/`、`SITE.noindex` は `false`（済み）。
4. Worker の「ドメインとルート → カスタムドメイン」に `www.hireach.jp` を追加。さくらの Web サイト用の `www` の A レコードがあれば先に消す。
5. apex（www なし）は www へ 301 のリダイレクトルール、「常に HTTPS を使用」をオン。
   - 注意: さくらのメールは MX の行き先が `hireach.jp` そのもの（apex の A レコード）になっていることがある。その場合 apex の A レコードをプロキシ（橙の雲）にするとメールが届かなくなる。先に MX の行き先を、さくらのサーバー名（`<アカウント>.sakura.ne.jp` など。さくらの「サーバ情報」に載っている）に変え、メールが届くのを確かめてから apex をプロキシにする。
6. AI Crawl Control の設定を確認し、方針をユーザーに決めてもらう。
7. GA4 の測定 ID を `ANALYTICS.ga4MeasurementId` に入れる。Search Console はドメインプロパティを DNS の TXT で確認し、サイトマップを送信。
