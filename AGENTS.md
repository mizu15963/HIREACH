# AGENTS.md

AI エージェント（Claude Code・Codex・Cursor など）がこのリポジトリで作業するときのルール。
人の開発者もこのルールに従う。Claude Code 向けの補足は `CLAUDE.md` にある。

## 言語（最優先ルール）

- ユーザーとの受け答えは **必ず日本語** で行う。説明・報告・質問・作業中のコメント・最終回答のすべてが対象。
- コード、コマンド、ファイル名、エラーメッセージの引用などは原文のままでよい。
- 専門用語はなるべく避け、手順は「どの画面の、どのボタン」まで書く。

## このサイトの前提

- 株式会社エイチアイリーチ（営業代行・営業支援を想定）のコーポレートサイト。新規構築で、旧サイトからの移行はない。
- 構成は Astro ＋ `@astrojs/cloudflare` ＋ Tailwind CSS 4。Cloudflare **Workers Builds** でビルド・配信する（Pages・GitHub Actions は使わない）。`main` にプッシュすると本番にデプロイされる。
- ページの本文はページファイルに直接書く。microCMS は **お問い合わせの保存（`contacts`）だけ** に使う。記事・カテゴリの API は作らない。
- ページは TOP / ABOUT / SERVICE / COMPANY / CONTACT / プライバシーポリシー / 404。お問い合わせ（`/contact/`）だけアクセス時に作り、ほかはすべてビルド時に作る。URL の末尾には `/` を付ける。
- 事業内容・会社概要・文章の多くはクライアントからの情報待ちで、**`TODO(仕様)` の印を付けた仮の値** になっている。決まったら差し替え、`docs/todo.md` からも消す。仮の値を勝手に「それらしい本物」に書き換えない。

## コマンド

| やること | コマンド |
|---|---|
| 依存のインストール | `npm ci` |
| 手元で表示 | `npm run dev`（http://localhost:4321/） |
| ビルド | `npm run build`（出力は `dist/`。キーがなくてもビルドできる） |
| お問い合わせを Worker で試す | `.dev.vars.example` を `.dev.vars` にコピー → `npm run build` → `npx wrangler dev -c dist/server/wrangler.json` |

## 定数の置き場所ルール

- 定数ファイルは `src/constants/index.ts` の1つだけ。新しい定数ファイルを作らない。
- 定数は機能ごとのオブジェクト（`SITE`・`NAV`・`COMPANY`・`SERVICES`・`PRODUCTS`・`CONTACT`・`ANALYTICS`）にまとめ、`@constants/index.ts` から import する。

| 値の種類 | 置き場所 |
|---|---|
| 秘密ではなく、環境で変わらない値（社名・会社概要・事業一覧など） | `src/constants/index.ts` |
| 秘密の値・環境ごとに変わる値（API キー・Turnstile キー） | `.env`・`.dev.vars`（コミットしない）と Cloudflare の変数。`astro:env` で読む |
| お問い合わせの内容 | microCMS の `contacts` |
| ページの本文 | 各ページファイル |
| 1つのコンポーネント内だけの値 | そのコンポーネント |

- API キーやデプロイフックの URL をリポジトリ・チャット・ドキュメントに書かない。

## ブランチの運用

- `main` = 本番。作業は `<種類>/<範囲>-<内容>` のブランチで行い、PR を作る（例 `feature/contact-form`、`fix/layout-header-menu`）。
  - 種類: feature・fix・hotfix・refactor・docs・chore・release
  - 範囲: top・about・service・company・contact・layout・design・seo・infra など
- `main` へのマージ・プッシュは **毎回ユーザーに確認してから**。DNS の変更・Cloudflare や microCMS のアカウント操作・キーの入力はユーザーが行う。

## 色・形・書体のルール（詳細は `docs/design.md`）

- 方針: 白ベース・文字は黒・アクセントは濃紺 1 色。グラデーションと影は使わない。
- 色は `src/styles/global.css` の `@theme` で一括管理する。ページでは役割の色（`bg-primary`・`text-foreground`・`text-muted`・`bg-section`・`border-line`・`text-on-primary`）を使い、`blue-900` などを直接書かない。
- 角丸は箱が `rounded-box`（4px）、ボタンが `rounded-button`（2px）。
- 書体は和文 `font-sans`（Zen Kaku Gothic Antique）、英字見出し・ナビは `font-en`（Jost）。
- 見た目を変えたら、同じコミットで `docs/design.md` も更新する。

## スマホ表示を優先する

- スマホ幅（375px）を基準に作り、PC 幅は広げる形で対応する。
- 画面を変えたら、375px で横スクロール・はみ出し・折り返し崩れがないことをスクリーンショットで確かめてから PR を出す。

## 仕様書と残作業

- 仕様は `docs/` の md にまとめる（目次は `docs/README.md`）。機能を変えたら、コードと同じコミットで仕様書も更新する。
- 残作業と未決事項は `docs/todo.md`（終わったら消す）。README に作業リストを書かない。

## API の項目定義（schema/）

- microCMS の項目定義は `schema/contacts.json`（microCMS の「スキーマの書き出し」形式）を正とする。フォームの項目名・選択肢はここから読み込む。
- microCMS 側で項目を変えたら書き出して上書きし、`src/libs/contact.ts` と `docs/contact.md` も合わせる。

## 検索エンジン対策の注意

- `SITE.noindex` は公開前の今は `true`（全ページ noindex）。**本番ドメインに切り替える前に `false` にする**。
- workers.dev とプレビューのビルドは、`SITE.noindex` とは別に自動で noindex になる（`docs/site.md` の「プレビュー」）。
