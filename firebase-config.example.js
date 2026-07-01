// مثال على إعدادات Firebase
// انسخ هذه البيانات من Firebase Console

export const firebaseConfig = {
  // يمكنك الحصول على هذه البيانات من:
  // Firebase Console > Project Settings > Your apps > Web app config

  apiKey: "AIzaSyD...", // من Firebase Console
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abc123def456"
};

// خطوات الحصول على البيانات:
// 1. اذهب إلى https://console.firebase.google.com
// 2. اختر مشروعك
// 3. انقر على ⚙️ > Project Settings
// 4. اسحب لأسفل إلى قسم "Your apps"
// 5. اختر التطبيق الويب (Web)
// 6. انسخ البيانات من كود firebaseConfig
