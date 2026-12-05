# デザイン

参考: クライアントの一枚画像「全ページビジュアル（個人事業主版）」（共有フォルダに保管）。画像はレイアウトの参考で、文言・事業の状態・ナビは仕様書を優先する。

## 方針（仕様書 2章）

- 白基調・ティールブルー・ネイビー・斜めのグラフィック・空の写真・広い余白。
- 参考画像の文字は画像に焼き込まず HTML で書く。飾りの画像と本文を分ける。
- 動きはスクロールでのフェードアップ（`data-reveal`）と、ペンキで線を描くような太いライン（`PaintStroke.astro`）。`prefers-reduced-motion` の人には動かさない。JavaScript が動かなくても表示される。
- ライン: 端の丸い線1本（太さは viewBox 上で 150、見出し帯は 80）を、白から淡いティールのグラデーションで、ペンキで塗るように引く（`PaintStroke.astro`）。トップのキービジュアル（`hero`）は読み込み後に前半ゆっくり・後半一気に、事業内容（`business`）は画面に入ると輪を描きながら、下層ページの見出し帯（`page`）は右側に短く引く（768px 未満は出さない）。一度引いたらそのまま。線は文字の下に置き、トップでは支給画像の下にして画像を隠さない。ティールの小さい英字ラベル（`teal-strong`）の下には線を通さない。色は `@theme` の `teal` を白に混ぜて作り、濃いところでも 30% まで（`muted` の文字とのコントラスト比 4.5 以上）。お問い合わせ帯には付けない。
- スマホ 375px を基準に、PC は最大幅 1200px。スマホは 1 列、横スクロールなし。

## 配色（`src/styles/global.css` の `@theme`）

| トークン | 値 | 使いどころ |
|---|---|---|
| `background` | #FFFFFF | 基本背景 |
| `foreground` / `navy` | #10243D | 見出し・本文 |
| `teal` | #00A6AE | 大きな見出しの強調（「理解」）・アイコン・斜めの飾り・グラデーション |
| `teal-strong` | #00777D | 白文字を載せるボタン、小さいティールの文字（英字ラベル・バッジ）。コントラスト比 4.5 以上を確保するため #00A6AE より濃くしている |
| `teal-hover` | #005F64 | ボタンのホバー |
| `tint` | #EFF9FA | 淡い背景（ページ見出し・事業内容のセクション・表の項目名） |
| `muted` | #52606D | 補足テキスト |
| `line` | #D7E4E7 | 区切り線・枠線 |
| `danger` | #C0392B | 必須バッジ・エラー文 |

- 仕様書の目安値（白 #FFFFFF・ネイビー #10243D・ティール #00A6AE・淡い背景 #EFF9FA）を使っている。
- `SITE.themeColor` はネイビーと同じ値。

## 書体

- Noto Sans JP（400/500/700）→ `font-sans`。Google Fonts から `display=swap` で読み込む（`Layout.astro`）。
- 本文 16px・行間 1.9、見出しは太字。

## サイズ（SP / PC）

| 要素 | サイズ |
|---|---|
| トップのキャッチコピー | 34 / 56px |
| セクション見出し・下層ページのタイトル（和文） | 24 / 32px ＋ 英字ラベル 12 / 13px |
| カードの見出し | 20 / 22px |
| 本文 | 16px |
| ボタン | 15px |

## レイアウト・形

- コンテナ: `.container-site`（内側の最大 1200px、左右の余白 SP20 / PC40）
- セクションの上下: `.section-y`（SP64 / PC112px）
- ヘッダー: SP64 / PC80px。白地、ロゴの右にナビ、お問い合わせはティールの丸いボタン。SP は全画面メニュー
- フッター: 白地に上の区切り線
- 角丸: カード 12px（`rounded-box`）、ボタンは丸（`rounded-button`）、バッジは `rounded-full`
- 影は使わない。ホバーは枠線や文字の色の変化で表す

## 部品（`src/components/`）

| 部品 | 役割 |
|---|---|
| `Logo` | HI Reach のロゴ（`public/images/logo-header.webp`。支給画像の余白を切り、背景を透過して書き出したもの） |
| `Header` / `Footer` | 共通ヘッダー・フッター |
| `SectionHeading` | 中央揃えの「和文見出し＋英字ラベル」 |
| `PageHeader` | 下層ページの淡いティールの見出し帯 |
| `Diagonals` | 斜めのグラフィック（見出し・帯の背景の薄い飾り）。CSS で描く |
| `PaintStroke` | ペンキで描くような太いライン（`hero` / `business` / `page`） |
| `ProfileTable` | 事業者概要の表（`excerpt` でトップ用の抜粋） |
| `LinkButton` | ボタン（primary / outline / white） |
| `ContactBand` | お問い合わせ帯（ティールのグラデーション） |
| `ImagePlaceholder` | 写真の仮置き（今は未使用。画像が届く前の仮置きに使う） |
| `MailIcon` / `LaptopIcon` | アイコン |

## 画像

| ファイル | 中身 | 出どころ |
|---|---|---|
| `public/images/logo-header.webp`・`logo.png` | HI Reach のロゴ | クライアント支給「HI Reach_正式採用ロゴ.png」を加工 |
| `public/favicon.png`・`apple-touch-icon.png` | ロゴの H マーク | 同上から切り出し |
| `public/images/poifo-logo.webp` | ポイフォのロゴ | ポイフォのリポジトリの書き出し済み `poifo-logo-header.png` |
| `public/images/hero-sky-{1600,800}.webp` | トップのキービジュアル（空と街並み＋斜めの帯） | クライアント支給（2026-12-05）。1280px 以上は背景、未満は文字の下に右寄りで切り抜き |
| `public/images/poifo-phone-{1600,800}.webp` | ポイフォのスマホ紹介グラフィック | クライアント支給（2026-12-05）。事業内容ページのポイフォ欄 |
| `public/images/web-media-laptop-{1600,800}.webp` | Webメディアの画面を表示したノートPCのグラフィック | クライアント支給（2026-12-05）。事業内容ページのWebメディア欄。PCが入るよう右寄りで切り抜き |
| `public/images/og.png` | SNS で共有したときの画像（1200×630） | ロゴ（`logo.png`）とキービジュアル（`hero-sky-1600.webp`）から作成 |

- 写真が届いたら WebP にし、幅 1600 / 800 の `srcset`、1 枚 200KB 以下を目安にする。alt は短く、飾りの画像は `alt=""`。
