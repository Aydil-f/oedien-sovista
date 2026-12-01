// Membungkus web app menjadi APK Android. Lihat README.md bagian "Membuat APK".
// CAP_LOCAL=1 hanya untuk uji coba lewat jaringan Wi-Fi (http). Build rilis JANGAN pakai CAP_LOCAL.
const local = process.env.CAP_LOCAL === '1';
const config = {
  appId: 'com.oediensovista.app',
  appName: 'Oedien Sovista',
  webDir: 'dist',
  server: { androidScheme: local ? 'http' : 'https', cleartext: local },
};
export default config;
