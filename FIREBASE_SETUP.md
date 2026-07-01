# إعداد Firebase لتطبيق متابعة المهام 🚀

## الخطوات اللازمة:

### 1️⃣ إنشاء مشروع Firebase
1. اذهب إلى [Firebase Console](https://console.firebase.google.com/)
2. انقر على "إنشاء مشروع جديد" (Create a new project)
3. ادخل اسم المشروع (مثلاً: `task-tracker`)
4. قبول الشروط وإكمال الخطوات

### 2️⃣ تفعيل Firestore Database
1. في لوحة التحكم، انقر على "Firestore Database"
2. انقر على "إنشاء قاعدة بيانات" (Create database)
3. اختر الموقع الأقرب لك
4. اختر "وضع الاختبار" (Test mode) للبداية
5. انقر على "إنشاء"

### 3️⃣ تفعيل Authentication (المصادقة)
1. انقر على "Authentication" في القائمة الجانبية
2. انقر على "Get started"
3. فعّل خيار "Anonymous" (المصادقة المجهولة)

### 4️⃣ الحصول على بيانات المشروع
1. انقر على رمز الإعدادات ⚙️ في أعلى اليسار
2. اختر "Project Settings"
3. انسخ البيانات التالية:

```
apiKey: YOUR_API_KEY
authDomain: YOUR_PROJECT_ID.firebaseapp.com
projectId: YOUR_PROJECT_ID
storageBucket: YOUR_PROJECT_ID.appspot.com
messagingSenderId: YOUR_MESSAGING_SENDER_ID
appId: YOUR_APP_ID
```

### 5️⃣ تحديث ملف HTML
ابحث في الملف `تطبيق-المهام.html` عن هذا الجزء:

```javascript
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};
```

استبدل القيم بـ بيانات مشروعك الحقيقية.

## 📊 هيكل قاعدة البيانات (Firestore)

التطبيق سيستخدم 3 collections:

### 1. `tasks` - المهام
```
{
  userId: "user-id",
  title: "اسم المهمة",
  prio: "high" | "mid" | "low",
  due: "2024-07-01",
  cat: "عمل" | "تعليم" | "رياضة" | "عادات يومية",
  done: true | false,
  createdAt: timestamp
}
```

### 2. `habits` - العادات اليومية
```
{
  userId: "user-id",
  name: "اسم العادة",
  icon: "📖",
  pts: 10,
  log: ["2024-07-01", "2024-07-02"],
  createdAt: timestamp
}
```

### 3. `scores` - النقاط اليومية
```
{
  userId: "user-id",
  "2024-07-01": 25,
  "2024-07-02": 30,
  ...
}
```

## 🔒 قوانين الأمان (Security Rules)

استخدم قوانين Firestore التالية:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // السماح للمستخدمين برؤية وتعديل بيانتهم فقط
    match /{document=**} {
      allow read, write: if request.auth != null && request.auth.uid == resource.data.userId;
      allow create: if request.auth != null && request.auth.uid == request.resource.data.userId;
    }
  }
}
```

## ✨ المميزات

✅ **مزامنة فورية** - البيانات تتحدث فوراً على جميع الأجهزة
✅ **تخزين آمن** - البيانات محفوظة على خوادم Google
✅ **مصادقة مجهولة** - يعمل بدون حساب مستخدم
✅ **نسخة احتياطية محلية** - يستخدم localStorage كاحتياطي

## 🐛 استكشاف الأخطاء

إذا واجهت مشاكل:

1. افتح **Console** في المتصفح (F12)
2. تحقق من الأخطاء الحمراء
3. تأكد من تحديث بيانات Firebase بشكل صحيح
4. تحقق من قوانين الأمان في Firestore

## 📝 ملاحظات مهمة

⚠️ **وضع الاختبار (Test Mode)**: مناسب للتطوير فقط، لكن قاعدة البيانات مفتوحة للجميع
- انتقل إلى "Production Mode" قبل النشر الفعلي واستخدم قوانين الأمان الصحيحة

💡 **النسخ الاحتياطية**: جميع البيانات محفوظة تلقائياً من قبل Firebase

## 🚀 الخطوة التالية

بعد تحديث البيانات، اختبر التطبيق:
1. افتح الملف في المتصفح
2. أضف مهام وعادات
3. افتح الملف في جهاز آخر
4. يجب أن ترى البيانات تتحدث تلقائياً!

---

للمساعدة الإضافية: https://firebase.google.com/docs
