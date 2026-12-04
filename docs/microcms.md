# microCMS

- このサイトで使う API は **`contacts`（お問い合わせの保存）だけ**。記事・カテゴリの API は作らない（ページの本文はページファイルに直接書く）。
- 項目定義の正は `schema/contacts.json`（「スキーマの書き出し」形式）。管理画面で変えたら書き出して上書きする。
- API キーの権限: `contacts` の POST のみ。
- 通知: `contacts` の Webhook で「メール通知」。デプロイフックは登録しない（問い合わせのたびに再ビルドされるため）。
- キーは `.env`・`.dev.vars`（コミットしない）と Cloudflare の実行時の変数にだけ入れる。
- 設定の手順は [contact.md](./contact.md)。
