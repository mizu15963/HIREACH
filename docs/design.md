# デザイン

## 方針

- 白ベース・文字は黒・アクセントは濃紺 1 色。グラデーション・影は使わない。
- 大きな英字見出し（Jost Light）＋読みやすい和文、大きな余白。
- 動きはスクロールでのフェードアップ（`data-reveal`）だけ。`prefers-reduced-motion` の人には動かさない。JavaScript が動かなくても表示される。
- スマホ 375px を基準に作る。

## 配色（`src/styles/global.css` の `@theme`）

| トークン | 値 | 使いどころ |
|---|---|---|
| `background` | #FFFFFF | 基本背景 |
| `foreground` | #111111 | 見出し・本文 |
| `muted` | #5B6470 | 補足テキスト |
| `primary` | #0B2341 | 英字大見出し・主要ボタン・フッター・CONTACT 帯 |
| `primary-hover` | #1E3A66 | ボタンのホバー |
| `on-primary` | #FFFFFF | 濃紺の上の文字 |
| `section` | #F4F6F9 | セクション背景・画像の仮置き |
| `line` | #D9DEE5 | 区切り線・枠線 |

- `brand-50`〜`brand-900` は primary を 700 に置いた濃紺の段階。必要なときだけ使う。
- `SITE.themeColor` も primary と同じ値にする。

## 書体

- 和文 Zen Kaku Gothic Antique（400/500/700）→ `font-sans`
- 欧文 Jost（300/400/600）→ `font-en`
- Google Fonts から `display=swap` で読み込む（`Layout.astro`）。

## サイズ（SP / PC）

| 要素 | サイズ |
|---|---|
| TOP のキャッチコピー | 30 / 52px |
| 英字大見出し（Jost 300・primary） | 40 / 88px |
| セクション見出し | 22 / 36px |
| 下層ページのタイトル | 28 / 48px |
| 本文 | 15 / 16px、行間 1.9 |
| ボタン | 14 / 15px |

## レイアウト

- コンテナ: `.container-site`（最大 1280px − 左右余白 = 内側 1200px、余白 SP20 / PC40）
- セクションの上下: `.section-y`（SP80 / PC160px）
- ヘッダー: SP60 / PC88px。PC はロゴの右に英字ナビ（CONTACT はボタン）、SP は濃紺の全画面メニュー
- フッター: 濃紺地
- 角丸: ボタン 2px（`rounded-button`）、箱・画像 4px（`rounded-box`）

## 部品（`src/components/`）

| 部品 | 役割 |
|---|---|
| `Logo` | ロゴ（今は文字の仮ロゴ。正式なロゴが届いたら中身だけ差し替える） |
| `Header` / `Footer` | ヘッダー・フッター |
| `SectionHeading` | 英字大見出し＋和文見出し |
| `PageHeader` | 下層ページのパンくず＋英字小見出し＋和文タイトル |
| `LinkButton` | ボタン（primary / outline / inverse） |
| `ContactBand` | CONTACT 帯（濃紺） |
| `ProductCard` | 取り扱いサービスのカード（外部リンク `target="_blank" rel="noopener"`） |
| `ImagePlaceholder` | 画像の仮置き |

## 画像（届いてから）

- PNG を WebP にし、幅 1600 / 800 の `srcset`、1 枚 200KB 以下を目安にする。
- alt は短く、飾りの画像は `alt=""`。
