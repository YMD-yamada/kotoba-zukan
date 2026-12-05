# ちいさなことばずかん

## 目的
1〜3歳の子に親がスマホを渡して、ことばを「見て・聞いて」覚える図鑑。刺さる相手は「子に安心して渡せるものを探している親」。

## 決めたルール
- 子どもが触る画面に、買い物リンク・外部サイト・設定を置かない。本の紹介・設定・規約は「おとなの方へ」（足し算で開く）にまとめる（2026-11-13）。
- 絵（絵文字）が単語と合わないことばは入れない。幼児向けなので表記はひらがな・カタカナ（漢字にしない）。
- 無料・登録なし・広告なし。応援は Ko-fi、紙の図鑑はアフィリエイト紹介（おとなの方へ の中だけ）。
- ネットなしで全部使えること（2026-12-04 ymd）。スマホアプリ版は `native/`（Expo）。画面はウェブ版と同じものを1ファイルにして中に入れ、外から取りに行かない（フォントも中に入れる）。

## 構成
Vite + React + TypeScript（PWA）。語彙は `src/data/words.ts`、画面は `src/components/`。
- `native/` スマホアプリ（Expo SDK 57、iOS/Android）。`npm run native:web` で画面を `native/src/appHtml.generated.ts` に書き出し、WebView でネットなしに開く。読み上げ・共有・外部リンクは `src/lib/native.ts` の橋渡しで端末の機能を使う（Android の WebView はブラウザの読み上げが使えないため）。
- `native/fonts/` アプリで使う文字だけに絞ったフォント。ことばを足して新しい漢字が増えたら `python scripts/native-fonts.py <TTFのフォルダ>` で作り直す。
- Android の APK は GitHub Actions「スマホアプリ（Android）を作る」が作り、リリース「android-preview」に置く（スマホで押すだけでダウンロード）。

## 進め方
`npm ci && npm run build`。作業記録は `docs/作業記録.md`。ユーザーのTodoは `docs/TODO.md`。
