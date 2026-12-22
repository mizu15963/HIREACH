# AGENTS.md

AI エージェント（Claude Code・Codex・Cursor など）がこのリポジトリで作業するときのルール。
人の開発者もこのルールに従う。Claude Code 向けの補足は `CLAUDE.md` にある。

## 言語（最優先ルール）

- ユーザーとの受け答えは **必ず日本語** で行う。説明・報告・質問・作業中のコメント・最終回答のすべてが対象。
- コード、コマンド、ファイル名、エラーメッセージの引用などは原文のままでよい。
- 専門用語はなるべく避け、手順は「どの画面の、どのボタン」まで書く。

## このサイトの前提

- 合同会社エイチアイリーチ（英文表記 HI Reach LLC、ブランド表記 **HI Reach**。仕様書は「HI reach」だが、支給ロゴに合わせて R を大文字にする。2026-12-05 決定）の公式サイト。新規構築で、旧サイトからの移行はない。
- 文言・掲載値・ページ構成の正は、クライアントの「HI reach 事業者サイト実装仕様書」（2026-12-04 版。リポジトリには入れず、プロジェクトの共有フォルダに保管）。要点は `docs/site.md`。参考の一枚画像はレイアウトの参考で、文言・事業の状態・ナビは仕様書を優先する。
- 運営元が個人事業から法人（合同会社）に変わったため、商号・設立日・代表社員・本店所在地などは仕様書ではなく `PROFILE`（`src/constants/index.ts`）の値を正とする。資本金と法人番号は載せない（クライアントの希望）。
- 構成は Astro ＋ `@astrojs/cloudflare` ＋ Tailwind CSS 4。Cloudflare **Workers Builds** でビルド・配信する（Pages・GitHub Actions は使わない）。`main` にプッシュすると本番にデプロイされる。
- ページの本文はページファイルに直接書く。microCMS は **お問い合わせの保存（`contacts`）だけ** に使う。記事・カテゴリの API は作らない。
- ページは **4 ページだけ**: トップ `/`・事業内容 `/business/`・会社概要 `/profile/`・お問い合わせ `/contact/`（＋404）。理念・プライバシーポリシー・採用・お知らせなどの独立ページは初期範囲外なので、勝手に足さない。
- お問い合わせ（`/contact/`）だけアクセス時に作り、ほかはすべてビルド時に作る。送信完了は同じページ（`/contact/?sent=1`）で表示し、完了ページは作らない。URL の末尾には `/` を付ける。
- 本人確認待ちの値（ポイフォの公開状況など）は **`TODO(仕様)` の印を付けた仮の値**。決まったら差し替え、`docs/todo.md` からも消す。住所などを推測で書かない。仮の文字のまま公開しない（`SITE.noindex` を true のままにしておく）。
- **このリポジトリは public。** 秘密の値・クライアントの内部資料（仕様書など）・未公開の個人情報をコミットしない。

## コマンド

| やること | コマンド |
|---|---|
| 依存のインストール | `npm ci` |
| 手元で表示 | `npm run dev`（http://localhost:4321/） |
| ビルド | `npm run build`（出力は `dist/`。キーがなくてもビルドできる） |
| お問い合わせを Worker で試す | `.dev.vars.example` を `.dev.vars` にコピー → `npm run build` → `npx wrangler dev -c dist/server/wrangler.json` |

## 定数の置き場所ルール

- 定数ファイルは `src/constants/index.ts` の1つだけ。新しい定数ファイルを作らない。
- 定数は機能ごとのオブジェクト（`SITE`・`NAV`・`BUSINESSES`・`PROFILE`・`CONTACT`・`ANALYTICS`）にまとめ、`@constants/index.ts` から import する。

| 値の種類 | 置き場所 |
|---|---|
| 秘密ではなく、環境で変わらない値（商号・会社概要・事業内容など） | `src/constants/index.ts` |
| 秘密の値・環境ごとに変わる値（API キー・Turnstile キー） | `.env`・`.dev.vars`（コミットしない）と Cloudflare の変数。`astro:env` で読む |
| お問い合わせの内容 | microCMS の `contacts` |
| ページの本文 | 各ページファイル |
| 1つのコンポーネント内だけの値 | そのコンポーネント |

- API キーやデプロイフックの URL をリポジトリ・チャット・ドキュメントに書かない。

## ブランチの運用

- `main` = 本番。作業は `<種類>/<範囲>-<内容>` のブランチで行い、PR を作る（例 `feature/contact-form`、`fix/layout-header-menu`）。
  - 種類: feature・fix・hotfix・refactor・docs・chore・release
  - 範囲: top・business・profile・contact・layout・design・seo・infra など
- `main` へのマージ・プッシュは **毎回ユーザーに確認してから**。DNS の変更・Cloudflare や microCMS のアカウント操作・キーの入力はユーザーが行う。

## 色・形・書体のルール（詳細は `docs/design.md`）

- 方針: 白基調・ティールブルー・ネイビー・斜めのグラフィック・空の写真・広い余白（仕様書 2章）。
- 色は `src/styles/global.css` の `@theme` で一括管理する。ページでは役割の色（`text-navy`・`text-teal`・`bg-teal-strong`・`bg-tint`・`text-muted`・`border-line`・`text-danger`）を使い、`cyan-600` などを直接書かない。
- 白文字を載せる面と小さいティールの文字は `teal-strong`（コントラスト確保）。`teal`（#00A6AE）は大きな見出しの強調・アイコン・飾りに使う。
- 角丸はカードが `rounded-box`、ボタンが `rounded-button`（丸いボタン）、バッジは `rounded-full`。
- 書体は Noto Sans JP（`font-sans`）。
- 斜めの飾りは `Diagonals.astro`（CSS で描く）。参考画像の文字を画像に焼き込まず HTML で書く。
- ロゴは `public/images/` の書き出し済み画像（HI Reach は `logo-header.webp`、ポイフォは `poifo-logo.webp`）を使い、描き直さない。ポイフォのキャラクター（ポイフォックス）は使わない（2026-12-04 yamadaさん）。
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

- 本番は `https://www.hireach.jp/`（2026-12-05 公開）。`SITE.noindex` は `false`。公開を止めたいときだけ `true` にする（全ページ noindex）。
- workers.dev とプレビューのビルドは、`SITE.noindex` とは別に自動で noindex になる（`docs/site.md` の「プレビュー」）。
