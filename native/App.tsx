import { useCallback, useEffect, useRef } from 'react'
import { BackHandler, Linking, Platform, Share, StyleSheet, View } from 'react-native'
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context'
import { StatusBar } from 'expo-status-bar'
import * as Speech from 'expo-speech'
import { WebView, type WebViewMessageEvent } from 'react-native-webview'
import appHtml from './src/appHtml.generated'

// 画面（ことばずかんのウェブ版と同じもの）はアプリの中に入っていて、ネットなしで開く。
// この住所は保存場所（おきにいり・進み具合）の名前に使うだけで、ネットには取りに行かない。
const BASE_URL = 'https://app.kotoba-zukan.local/'

type FromWeb =
  | { type: 'speak'; text: string; lang: string; rate: number; pitch: number }
  | { type: 'stop' }
  | { type: 'share'; text: string }

function isInside(url: string): boolean {
  return url.startsWith(BASE_URL) || url === 'about:blank' || url.startsWith('data:') || url.startsWith('blob:')
}

export default function App() {
  const webRef = useRef<WebView>(null)

  // Android の戻るボタン: 読み上げを止めるだけにして、子どもが押してもアプリを閉じにくくする
  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      void Speech.stop()
      return true
    })
    return () => sub.remove()
  }, [])

  const onMessage = useCallback((e: WebViewMessageEvent) => {
    let msg: FromWeb
    try {
      msg = JSON.parse(e.nativeEvent.data) as FromWeb
    } catch {
      return
    }
    if (msg.type === 'speak' && typeof msg.text === 'string' && msg.text.length < 500) {
      void Speech.stop()
      Speech.speak(msg.text, {
        language: msg.lang === 'en-US' ? 'en-US' : 'ja-JP',
        rate: Math.min(Math.max(Number(msg.rate) || 1, 0.5), 1.5),
        pitch: Math.min(Math.max(Number(msg.pitch) || 1, 0.5), 2),
      })
    } else if (msg.type === 'stop') {
      void Speech.stop()
    } else if (msg.type === 'share' && typeof msg.text === 'string') {
      void Share.share({ message: msg.text }).catch(() => undefined)
    }
  }, [])

  // 外のサイト（本の紹介・応援・規約）は、アプリの中ではなく端末のブラウザで開く
  const onShouldStart = useCallback((req: { url: string }) => {
    if (isInside(req.url)) return true
    if (/^https:\/\//.test(req.url)) void Linking.openURL(req.url).catch(() => undefined)
    return false
  }, [])

  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      <SafeAreaView style={styles.root} edges={['top', 'bottom', 'left', 'right']}>
        <View style={styles.root}>
          <WebView
            ref={webRef}
            originWhitelist={['*']}
            source={{ html: appHtml, baseUrl: BASE_URL }}
            onMessage={onMessage}
            onShouldStartLoadWithRequest={onShouldStart}
            setSupportMultipleWindows={false}
            javaScriptEnabled
            domStorageEnabled
            allowsBackForwardNavigationGestures={false}
            bounces={false}
            overScrollMode="never"
            textZoom={100}
            mediaPlaybackRequiresUserAction={false}
            allowsInlineMediaPlayback
            style={styles.web}
            {...(Platform.OS === 'android' ? { androidLayerType: 'hardware' as const } : {})}
          />
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  )
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#9ad7f5' },
  web: { flex: 1, backgroundColor: '#9ad7f5' },
})
