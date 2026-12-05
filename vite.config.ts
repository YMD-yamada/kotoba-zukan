import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'
import { viteSingleFile } from 'vite-plugin-singlefile'

// mode=native: スマホアプリ（native/）に入れる1ファイルの HTML を作る。ネットなしで動かすため PWA は使わない
export default defineConfig(({ mode }) => ({
  // Electron file:// 読み込み用。Web デプロイでは Vercel が相対パスで問題なし
  base: './',
  build: mode === 'native' ? { outDir: 'dist-native', assetsInlineLimit: 100_000_000 } : undefined,
  plugins: mode === 'native' ? [react(), viteSingleFile()] : [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg', 'og.png', 'icon-192.png', 'icon-512.png'],
      manifest: {
        name: 'ちいさなことばずかん',
        short_name: 'ことばずかん',
        description:
          'こども向けオリジナルことば図鑑。タッチで読み上げ、もじ練習、クイズ。オフラインでも使えます。',
        theme_color: '#5bb8e8',
        background_color: '#9ad7f5',
        display: 'standalone',
        lang: 'ja',
        start_url: './',
        icons: [
          { src: 'icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icon-512.png', sizes: '512x512', type: 'image/png' },
          {
            src: 'favicon.svg',
            sizes: 'any',
            type: 'image/svg+xml',
            purpose: 'any maskable',
          },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,ico,png,woff2}'],
        navigateFallback: 'index.html',
      },
    }),
  ],
}))
