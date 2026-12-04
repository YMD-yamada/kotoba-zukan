import { useState } from 'react'
import { TOTAL_WORDS } from '../data'
import { VoicePanel } from './VoicePanel'
import { isNativeApp, postToNative } from '../lib/native'

const SHARE_URL = 'https://kotoba-zukan.vercel.app/'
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
          📚 紙の図鑑もいっしょに（おすすめの本）
        </button>
      </p>
      <VoicePanel />
      <div className="about__block">
        <h2>友だちに教える</h2>
        <p>保護者の方どうしで共有できます。{native ? 'ブラウザで開くウェブ版もあります。' : 'インストール不要で、ブラウザからすぐ遊べます。'}</p>
        <p className="about__url">
          <a href={SHARE_URL} target="_blank" rel="noreferrer">
            {SHARE_URL}
          </a>
        </p>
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
        <h2>できること</h2>
        <ul>
          <li>オリジナル語彙（現在 {TOTAL_WORDS} 語）をカテゴリーで見る</li>
          <li>タッチで日本語・英語を読み上げ（端末の音声機能）</li>
          <li>あそびコーナー（もじれんしゅう・クイズ・おとあて・スープ・おきがえ・えんそう）</li>
          <li>おすすめの類似市販本への紹介リンク</li>
          <li>お子さんが買い物ページや外部サイトへ進まないよう、本の紹介と設定は「おとなの方へ」（かんたんな計算で開く）にまとめています</li>
        </ul>
      </div>
      <div className="about__block">
        <h2>対象・保護者の方へ</h2>
        <p>
          幼児〜低学年向けの学習補助です。アカウント登録は不要で、お子さんの氏名・年齢・位置情報などは取得しません。
        </p>
        <p>
          このアプリは無料で、広告もありません。続けて作るための応援は{' '}
          <a href="https://ko-fi.com/ymdapps" target="_blank" rel="noopener noreferrer">
            Ko-fi（開発を応援する）
          </a>
          {' '}から受け付けています。
        </p>
      </div>
      <div className="about__block">
        <h2>法律・権利について</h2>
        <ul>
          <li>市販図鑑の写真・文章・音声・レイアウトは使用していません</li>
          <li>「はじめてずかん」等の商標をアプリ名にしていません</li>
          <li>絵文字は端末標準の表示であり、書籍のイラストの代替ではありません</li>
          <li>おすすめ本のリンクは紹介目的です。小学館・当該書籍の公式アプリではありません</li>
          <li>Amazon リンクはアフィリエイト（紹介報酬）の場合があります。詳細は「おすすめの本」画面に表示します</li>
        </ul>
      </div>
      <div className="about__block">
        <h2>プライバシー</h2>
        <ul>
          {native ? (
            <>
              <li>おきにいり・進捗・声の設定はこの端末の中にだけ保存され、外に送りません</li>
              <li>ネットにつながなくても全部の機能が使えます。計測・広告・ログインは入れていません</li>
              <li>音声は端末の読み上げ機能だけを使います</li>
              <li>本の表紙の画像は、ネットにつながっているときだけ表示します</li>
            </>
          ) : (
            <>
          <li>おきにいり・進捗・声の設定はブラウザの localStorage にだけ保存され、この端末から外に送りません</li>
          <li>ページが何回開かれたかだけを数える計測（Vercel Web Analytics。Cookie を使わず、個人は特定しません）を使っています。広告 SDK・行動トラッキング・ソーシャルログインは組み込んでいません</li>
          <li>音声は端末内の Web Speech API（読み上げ）のみ使用します</li>
          <li>
            見出しフォント取得のため Google Fonts へ接続します。フォント配信以外の目的で利用者を追跡する仕組みは入れていません
          </li>
            </>
          )}
          <li>外部サイト（Amazon・出版社）へ移動すると、各サイトのプライバシーポリシーが適用されます</li>
        </ul>
        <p>
          公開ページの共通方針:
        </p>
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
      </div>
    </section>
  )
}
