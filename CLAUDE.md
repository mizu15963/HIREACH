# CLAUDE.md

このリポジトリの共通ルールは `AGENTS.md` にまとめている（下の行で読み込む）。ルールを変えるときは `AGENTS.md` を直す。

@AGENTS.md

## Claude Code 向けの補足

- 返答は必ず日本語で行う（`AGENTS.md` の「言語」）。
- 作業の前に `docs/todo.md` を見て、仮の値（`TODO(仕様)`）と未決事項を把握する。
- クラウドの作業環境では microCMS・`*.workers.dev`・Turnstile に接続できないことがある。本番の確認や書き込みは、ユーザーの PC で実行してもらう。
- 画面の確認は `npm run build` → `dist/client` を `python3 -m http.server` などで配り、Playwright で 375px と 1440px のスクリーンショットを撮る。
