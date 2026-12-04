# お問い合わせフォーム

## 流れ

1. `/contact/` のフォーム（このページだけアクセス時に作る）から同じページへ POST。
2. サーバー側で入力をチェック（エラーなら入力を残して 400）。
3. 人には見えない入力欄 `website` に値があれば、保存せず完了ページへ（自動送信よけ）。
4. Cloudflare Turnstile のトークンを確認。
5. microCMS の `contacts` に **下書き** で保存 → `/contact/thanks/` へ。
6. 失敗したら「送信に失敗しました」と出し、Workers のログに `[contact]` で残す。

- 4 つの変数（`MICROCMS_SERVICE_DOMAIN`・`MICROCMS_API_KEY`・`TURNSTILE_SITE_KEY`・`TURNSTILE_SECRET_KEY`）がそろうまでは、フォームの代わりに「準備中」と表示し、保存しない。
- 送信ボタンは必須項目・メール形式・同意・Turnstile がそろうまで押せない。押すと「送信中…」になり二重送信を防ぐ（不正対策はサーバー側で行う）。
- 360px 未満の画面では Turnstile を compact 表示にする。
- 文字数の上限・メールと電話の形式は `CONTACT` 定数（サーバーと画面で同じ値）。

## 項目（`schema/contacts.json`）

| fieldId | 表示名 | 必須 | 種類 |
|---|---|---|---|
| company | 会社名 | 任意 | テキスト |
| name | お名前 | 必須 | テキスト |
| email | メールアドレス | 必須 | テキスト |
| tel | 電話番号 | 任意 | テキスト |
| category | お問い合わせ種別 | 必須 | セレクト（営業代行のご相談 / 営業コンサルティングのご相談 / お見積りのご依頼 / その他。**仮**） |
| message | お問い合わせ内容 | 必須 | テキストエリア |

- 項目名・選択肢は `schema/contacts.json` から読み込むので、選択肢を変えてもコードは直さなくてよい（必須かどうかは `src/libs/contact.ts`）。

## 設定の手順（ユーザーが行う）

画面の表記は変わることがあります。

1. microCMS で `contacts` API（リスト形式）を作り、`schema/contacts.json` をインポートする（入らなかった項目は手で作る）。
2. API キーの権限を `contacts` の **POST のみ** にする（GET は付けない。キーが漏れても問い合わせを読めないように）。
3. `contacts` の「API 設定 → Webhook」で **メール通知** を設定し、通知先メールを登録する（デプロイフックは登録しない）。
4. Cloudflare の Turnstile でウィジェットを作る（ホスト名に本番ドメインと `<worker>.<account>.workers.dev`、モードは「管理」）。
5. Worker の「設定 → 変数とシークレット」（実行時の変数）に 4 つをシークレットで入れる。
6. テスト送信し、microCMS に下書きが入ること・通知メールが届くことを確かめる。

## 手元で試す

`.dev.vars.example` を `.dev.vars` にコピーし（Turnstile はテスト用キー）、`npm run build` → `npx wrangler dev -c dist/server/wrangler.json`。
