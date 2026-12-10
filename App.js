import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView, Platform, StatusBar as RNStatusBar } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { WebView } from 'react-native-webview';

const MOBILE_UA =
  'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Mobile Safari/537.36';
const DESKTOP_UA =
  'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36';

const HIDE_REELS = `
(function () {
  var css = 'a[href^="/reels"], a[href*="/reel/"], a[aria-label="Reels"], a[aria-label="Reel"] { display: none !important; }';
  var style = document.createElement('style');
  style.innerHTML = css;
  document.head.appendChild(style);

  function sweep() {
    if (location.pathname.indexOf('/reels') === 0) { location.replace('/'); return; }
    document.querySelectorAll('article, div[role="presentation"]').forEach(function (el) {
      if (el.querySelector('a[href*="/reel/"], a[href^="/reels"]')) el.style.display = 'none';
    });
  }
  new MutationObserver(sweep).observe(document.documentElement, { childList: true, subtree: true });
  sweep();
})();
true;
`;

const TABS = [
  { key: 'ig', label: 'Instagram', url: 'https://www.instagram.com/', ua: MOBILE_UA, js: HIDE_REELS, color: '#C13584' },
  { key: 'wa', label: 'WhatsApp', url: 'https://web.whatsapp.com/', ua: DESKTOP_UA, js: 'true;', color: '#25D366' },
];

export default function App() {
  const [active, setActive] = useState('ig');

  return (
    <SafeAreaView style={styles.root}>
      <StatusBar style="light" />
      <View style={styles.views}>
        {TABS.map((t) => (
          <View key={t.key} style={[styles.view, active !== t.key && styles.hidden]}>
            <WebView
              source={{ uri: t.url }}
              userAgent={t.ua}
              injectedJavaScript={t.js}
              domStorageEnabled
              javaScriptEnabled
              allowsInlineMediaPlayback
              mediaPlaybackRequiresUserAction={false}
              setSupportMultipleWindows={false}
              startInLoadingState
            />
          </View>
        ))}
      </View>
      <View style={styles.bar}>
        {TABS.map((t) => {
          const on = active === t.key;
          return (
            <TouchableOpacity key={t.key} style={styles.tab} onPress={() => setActive(t.key)}>
              <View style={[styles.dot, { backgroundColor: on ? t.color : '#3a3a3a' }]} />
              <Text style={[styles.label, on && { color: '#fff', fontWeight: '700' }]}>{t.label}</Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#121212', paddingTop: Platform.OS === 'android' ? RNStatusBar.currentHeight : 0 },
  views: { flex: 1 },
  view: { ...StyleSheet.absoluteFillObject },
  hidden: { display: 'none' },
  bar: { flexDirection: 'row', backgroundColor: '#1c1c1c', borderTopWidth: 1, borderTopColor: '#2a2a2a' },
  tab: { flex: 1, alignItems: 'center', paddingVertical: 12 },
  dot: { width: 28, height: 4, borderRadius: 2, marginBottom: 6 },
  label: { color: '#8a8a8a', fontSize: 14 },
});
