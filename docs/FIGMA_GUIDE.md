# دليل تحويل الموقع إلى Figma
# Converting Rafeeq to Figma Design

---

## الطريقة 1: استخدام html.to.design (الأسهل)

### الخطوة 1: تثبيت الإضافة
1. افتح Figma
2. اذهب إلى **Community** → **Plugins**
3. ابحث عن **"html.to.design"**
4. اضغط **Install**

### الخطوة 2: تحويل الصفحات
1. افتح مشروع Figma جديد
2. اضغط على القائمة **Plugins** → **html.to.design**
3. أدخل رابط الصفحة المراد تحويلها:

**الصفحات الرئيسية:**
```
صفحة الهبوط: /
صفحة تسجيل الدخول: /login-rafeeq
صفحة التسجيل: /signup-rafeeq
لوحة تحكم ولي الأمر: /dashboard-rafeeq
قائمة التمارين: /exercises
الأخصائيين: /rafeeq-specialists
المواعيد: /schedule
الدردشة: /rafeeq-chat
التقارير: /rafeeq-reports
الملف الشخصي: /profile
```

**صفحات الأخصائي:**
```
لوحة تحكم الأخصائي: /specialist-dashboard
المرضى: /specialist-patients
جدول الأخصائي: /specialist-schedule
التقارير الطبية: /specialist-reports
دردشة الأخصائي: /specialist-chat
الإعدادات: /specialist-settings
```

4. اضغط **Import** وانتظر التحويل
5. كرر لكل صفحة

### الخطوة 3: تنظيم الملف
- أنشئ صفحات منفصلة لكل قسم
- رتب الإطارات حسب تدفق المستخدم
- أضف Components للعناصر المتكررة

---

## الطريقة 2: إعادة البناء اليدوي

إذا أردت بناء التصميم من الصفر في Figma:

### 1. إعداد ملف Figma

#### أنشئ Color Styles
```
Primary/Teal: #119698
Primary/Teal Light: #2EC4B6
Primary/Teal Dark: #0d7a7c

Neutral/White: #FFFFFF
Neutral/Gray 50: #F9FAFB
Neutral/Gray 100: #F3F4F6
Neutral/Gray 500: #6B7280
Neutral/Gray 900: #111827

Semantic/Success: #10B981
Semantic/Warning: #F59E0B
Semantic/Error: #EF4444
```

#### أنشئ Text Styles
```
Heading/H1: Tajawal ExtraBold, 48px
Heading/H2: Tajawal Bold, 36px
Heading/H3: Tajawal Bold, 24px
Heading/H4: Tajawal Bold, 20px

Body/Large: Tajawal Regular, 18px
Body/Regular: Tajawal Regular, 16px
Body/Small: Tajawal Regular, 14px

Label/Bold: Tajawal Bold, 14px
Label/Regular: Tajawal Medium, 12px
```

#### إعدادات الخط
- اذهب إلى **Assets** → **Team Library**
- أضف خط **Tajawal** من Google Fonts
- أو حمّل الخط وثبته على جهازك

### 2. إنشاء Components

#### Button Component
```
- Auto Layout: Horizontal, 12px gap
- Padding: 12px 24px
- Corner Radius: 12px
- Fill: #119698
- Text: Tajawal Bold, 16px, White

Variants:
- Primary / Secondary / Outline / Ghost
- Default / Hover / Active / Disabled
- Parent Theme / Specialist Theme
```

#### Input Component
```
- Height: 56px
- Corner Radius: 12px
- Border: 2px solid #F3F4F6
- Fill: #F9FAFB
- Padding: 16px 48px

States:
- Default / Focus / Error / Disabled
```

#### Card Component
```
- Auto Layout: Vertical, 16px gap
- Padding: 24px
- Corner Radius: 16px
- Fill: White
- Shadow: 0 1px 3px rgba(0,0,0,0.1)
```

### 3. بناء الصفحات

#### إطار الصفحة
```
Desktop: 1440 x 900 (minimum height)
Tablet: 768 x 1024
Mobile: 375 x 812
```

#### تخطيط RTL
- اتجاه النص: من اليمين لليسار
- المحاذاة: يمين
- الأيقونات: معكوسة أفقياً عند الحاجة

---

## الطريقة 3: استخدام Screenshot + Trace

### الخطوة 1: أخذ لقطات الشاشة
1. افتح كل صفحة في المتصفح
2. استخدم إضافة **Full Page Screen Capture**
3. احفظ بصيغة PNG بدقة عالية

### الخطوة 2: استيراد إلى Figma
1. اسحب الصور إلى Figma
2. ضعها كخلفية مرجعية
3. ارسم فوقها باستخدام أدوات Figma

### الخطوة 3: إنشاء العناصر
- استخدم Rectangle, Text, Frame
- طابق الألوان والأحجام من المواصفات
- حوّل العناصر المتكررة إلى Components

---

## قائمة الصفحات للتصميم

### صفحات عامة (5 صفحات)
- [ ] صفحة الهبوط Landing Page
- [ ] تسجيل الدخول Login
- [ ] إنشاء حساب Signup
- [ ] نسيت كلمة المرور Forgot Password
- [ ] صفحة 404

### بوابة ولي الأمر (10 صفحات)
- [ ] لوحة التحكم Dashboard
- [ ] قائمة التمارين Exercises List
- [ ] صفحة تمرين Exercise Detail
- [ ] قائمة الأخصائيين Specialists
- [ ] المواعيد Schedule
- [ ] إضافة موعد Add Appointment
- [ ] الدردشة Chat
- [ ] التقارير Reports
- [ ] المجتمع Community
- [ ] المكتبة Library
- [ ] المدفوعات Payments
- [ ] الملف الشخصي Profile
- [ ] الإعدادات Settings

### بوابة الأخصائي (7 صفحات)
- [ ] لوحة التحكم Dashboard
- [ ] قائمة المرضى Patients
- [ ] جدول المواعيد Schedule
- [ ] التقارير الطبية Reports
- [ ] الدردشة Chat
- [ ] الإعدادات Settings
- [ ] الملف الشخصي Profile

---

## نصائح إضافية

### للحصول على أفضل نتيجة:
1. **استخدم Auto Layout** لكل العناصر
2. **أنشئ Design Tokens** للألوان والخطوط
3. **استخدم Variants** للحالات المختلفة
4. **وثّق كل Component** بوصف واضح
5. **أنشئ Prototype** لربط الصفحات

### أدوات مساعدة:
- **Iconify** - للحصول على أيقونات Lucide في Figma
- **Content Reel** - لإضافة محتوى عربي وهمي
- **Unsplash** - لصور مجانية

### تصدير الأصول:
- الأيقونات: SVG
- الصور: PNG @2x
- الألوان: CSS Variables
