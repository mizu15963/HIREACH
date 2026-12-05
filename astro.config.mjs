// @ts-check
import { defineConfig, envField, sessionDrivers } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import cloudflare from "@astrojs/cloudflare";

// https://astro.build/config
export default defineConfig({
  // 本番の URL（canonical・OGP・サイトマップに使う）。さくらで取得済みのドメインの www を使い、www なしは Cloudflare で www へ転送する
  site: "https://www.hireach.jp/",
  trailingSlash: "always",
  build: { format: "directory" },
  // セッション機能は使っていない。指定しないと Cloudflare アダプターが KV（SESSION）のバインディングを足し、デプロイが失敗する
  session: { driver: sessionDrivers.lruCache() },
  // astro:assets の画像変換は使わない（Cloudflare Images の IMAGES バインディングを作らせない）
  adapter: cloudflare({
    prerenderEnvironment: "node",
    imageService: "passthrough",
  }),
  env: {
    schema: {
      // お問い合わせの保存（microCMS の contacts API）と Turnstile に使う。実行時に読む（docs/contact.md）
      // ビルドには不要なので optional。4つそろうまでフォームは「準備中」と表示する
      MICROCMS_SERVICE_DOMAIN: envField.string({ context: "server", access: "secret", optional: true }),
      MICROCMS_API_KEY: envField.string({ context: "server", access: "secret", optional: true }),
      TURNSTILE_SITE_KEY: envField.string({ context: "server", access: "secret", optional: true }),
      TURNSTILE_SECRET_KEY: envField.string({ context: "server", access: "secret", optional: true }),
      // Cloudflare Workers Builds がビルド時に入れるブランチ名。main 以外（プレビュー）は全ページ noindex（docs/site.md）
      WORKERS_CI_BRANCH: envField.string({ context: "server", access: "public", optional: true }),
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
