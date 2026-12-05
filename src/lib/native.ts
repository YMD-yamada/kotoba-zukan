/**
 * スマホアプリ版（native/ の Expo アプリ）の中で動いているときの橋渡し。
 * アプリは画面を WebView でネットなしに開き、読み上げ・共有・外部リンクを端末の機能で行う。
 */
type NativeBridge = { postMessage: (message: string) => void }

function bridge(): NativeBridge | null {
  if (typeof window === 'undefined') return null
  const b = (window as unknown as { ReactNativeWebView?: NativeBridge }).ReactNativeWebView
  return b && typeof b.postMessage === 'function' ? b : null
}

export function isNativeApp(): boolean {
  return bridge() !== null
}

export type NativeMessage =
  | { type: 'speak'; text: string; lang: 'ja-JP' | 'en-US'; rate: number; pitch: number }
  | { type: 'stop' }
  | { type: 'share'; text: string }

/** アプリ版なら送って true、ウェブ版なら何もしないで false */
export function postToNative(message: NativeMessage): boolean {
  const b = bridge()
  if (!b) return false
  b.postMessage(JSON.stringify(message))
  return true
}
