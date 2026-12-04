// スマホアプリ版（native/）に入れる画面を作る。
// 1) vite を mode=native で動かし、JS と CSS を全部入れた 1 ファイルの HTML を作る
// 2) ネットに取りに行くもの（Google Fonts・計測・PWA）を外し、文字を絞ったフォントを中に入れる
// 3) native/src/appHtml.generated.ts に書き出す（アプリはこれをネットなしで開く）
import { execSync } from 'node:child_process'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
execSync('npx vite build --mode native', { cwd: root, stdio: 'inherit' })

let html = readFileSync(join(root, 'dist-native', 'index.html'), 'utf8')

const drop = [
  /<link rel="icon"[^>]*>\s*/g,
  /<link rel="apple-touch-icon"[^>]*>\s*/g,
  /<link rel="canonical"[^>]*>\s*/g,
  /<link rel="preconnect"[^>]*>\s*/g,
  /<link\s+href="https:\/\/fonts\.googleapis\.com[^>]*>\s*/g,
  /<meta property="og:[^>]*>\s*/g,
  /<meta\s+property="og:description"[\s\S]*?\/>\s*/g,
  /<meta name="twitter:[^>]*>\s*/g,
  /<meta\s+name="twitter:description"[\s\S]*?\/>\s*/g,
  /<!-- PWA[^>]*-->\s*/g,
  /<meta\s+http-equiv="Content-Security-Policy"[\s\S]*?\/>\s*/g,
]
for (const re of drop) html = html.replace(re, '')
if (/fonts\.googleapis|Content-Security-Policy/.test(html)) {
  throw new Error('ネットに取りに行く設定が HTML に残っています')
}

const fontDir = join(root, 'native', 'fonts')
const face = (family, file, weight) => {
  const b64 = readFileSync(join(fontDir, file)).toString('base64')
  return `@font-face{font-family:'${family}';font-style:normal;font-weight:${weight};font-display:block;src:url(data:font/woff2;base64,${b64}) format('woff2')}`
}
const fonts = [
  face('Zen Maru Gothic', 'zen-maru-500.woff2', '500'),
  face('Zen Maru Gothic', 'zen-maru-700.woff2', '700'),
  face('Zen Maru Gothic', 'zen-maru-900.woff2', '900'),
  face('Mochiy Pop One', 'mochiy-pop-one.woff2', '400'),
  face('Nunito', 'nunito.woff2', '200 1000'),
].join('')

// 中身はすべてこの HTML の中。外へ出るのは本の表紙画像だけ（ネットがあるときのみ表示）
const csp =
  "default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; font-src data:; " +
  "img-src data: blob: https://images-na.ssl-images-amazon.com https://m.media-amazon.com; media-src data: blob:; connect-src 'none'; base-uri 'none'; form-action 'none'"

html = html.replace(
  '<head>',
  `<head>\n    <meta http-equiv="Content-Security-Policy" content="${csp}" />\n    <style>${fonts}</style>`,
)

const out = join(root, 'native', 'src', 'appHtml.generated.ts')
mkdirSync(dirname(out), { recursive: true })
writeFileSync(
  out,
  `// 自動生成（npm run native:web）。手で直さない。\nconst appHtml: string = ${JSON.stringify(html)}\nexport default appHtml\n`,
)
const kb = Math.round(Buffer.byteLength(html) / 1024)
console.log(`native/src/appHtml.generated.ts を書き出しました（${kb} KB）`)

