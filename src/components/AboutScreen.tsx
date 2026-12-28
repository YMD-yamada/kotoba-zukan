import { useState } from 'react'
import { AMAZON_ASSOCIATE_DISCLOSURE } from '../lib/affiliate'
import { TOTAL_WORDS } from '../data'
import { VoicePanel } from './VoicePanel'
import { isNativeApp, postToNative } from '../lib/native'

const SHARE_URL = 'https://kotoba-zukan-ymd.pages.dev/'
const FEEDBACK_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSdj0JGplGE4e5N6ROmAaeojQZ1PVVADmL-7L0voqV3DED5pWA/viewform'
const SHARE_TEXT =
  'ちいさなことばずかん — タッチでよめる・あそべる子ども向けことば図鑑（無料・アカウント不要）'

export function AboutScreen({ onOpenBooks }: { onOpenBooks: () => void }) {
  const [shareNote, setShareNote] = useState('')
  const native = isNativeApp()

  async function shareApp() {
    if (postToNative({ type: 'share', text: `${SHARE_TEXT}\n${SHARE_URL}` })) {
      setShareNote('共有メニューを開きました')
      return
    }
    try {
      if (navigator.share) {
        await navigator.share({ title: 'ちいさなことばずかん', text: SHARE_TEXT, url: SHARE_URL })
        setShareNote('共有メニューを開きました')
        return
      }
      await navigator.clipboard.writeText(`${SHARE_TEXT}\n${SHARE_URL}`)
      setShareNote('リンクをコピーしました')
    } catch {
      setShareNote('共有をキャンセルしました')
    }
  }

  return (
    <section className="about">
      <h1>おとなの方へ</h1>
      <p className="about__books">
        <button type="button" className="btn btn--primary btn--wide" onClick={onOpenBooks}>
          📚 おすすめの紙の図鑑
        </button>
      </p>
      <VoicePanel />
      <div className="about__block">
        <h2>安心して渡せるように</h2>
        <ul>
          <li>無料・広告なし・登録なし。名前や場所は集めません</li>
          <li>おきにいりや進み具合は、この端末にだけ保存します</li>
          <li>本の紹介と設定は、この画面（計算で開く）にだけ置いています</li>
        </ul>
        <p>
          応援は{' '}
          <a href="https://ko-fi.com/ymdapps" target="_blank" rel="noopener noreferrer">
            Ko-fi
          </a>
          {' '}から。{TOTAL_WORDS} 語、これからも増やします。
        </p>
      </div>
      <div className="about__block">
        <h2>友だちに教える</h2>
        <button type="button" className="btn btn--secondary" onClick={() => void shareApp()}>
          リンクを共有する
        </button>
        {shareNote ? (
          <p className="about__share-note" role="status">
            {shareNote}
          </p>
        ) : null}
      </div>
      <div className="about__block">
        <h2>ご意見・ご要望</h2>
        <p>「このことばを入れてほしい」「ここが使いにくい」など、ひとことでも届くとうれしいです（ログイン不要）。</p>
        <a className="btn btn--secondary" href={FEEDBACK_URL} target="_blank" rel="noopener noreferrer">
          ご意見フォームを開く
        </a>
      </div>
      <details className="about__block about__more">
        <summary>くわしく（権利・プライバシー）</summary>
        <ul>
          <li>市販の図鑑の写真・文章・音声は使っていません。絵は端末の絵文字です</li>
          <li>本のリンクは紹介です。{AMAZON_ASSOCIATE_DISCLOSURE}出版社の公式アプリではありません</li>
        </ul>
        <ul>
          {native ? (
            <>
              <li>ネットなしで全部使えます。計測は入れていません</li>
              <li>本の表紙の画像は、ネットにつながっているときだけ出ます</li>
            </>
          ) : (
            <>
          <li>開かれた回数だけを数えています（Vercel Web Analytics、Cookie なし・個人は特定しません）</li>
          <li>文字の形（Google Fonts）を読み込みます。追跡には使いません</li>
            </>
          )}
          <li>読み上げは端末の機能を使います。外のサイトへ移ると、そのサイトの方針になります</li>
        </ul>
        <p className="app-foot__legal">
          <a
            className="btn btn--ghost btn--legal"
            href="https://ymd-portfolio-site.pages.dev/legal/privacy"
            rel="noopener noreferrer"
          >
            プライバシー
          </a>
          <a
            className="btn btn--secondary btn--legal"
            href="https://ymd-portfolio-site.pages.dev/legal/terms"
            rel="noopener noreferrer"
          >
            やくそく
          </a>
          <a
            className="btn btn--ghost btn--legal"
            href="https://ymd-portfolio-site.pages.dev/legal/support"
            rel="noopener noreferrer"
          >
            サポート
          </a>
        </p>
      </details>
    </section>
  )
}
