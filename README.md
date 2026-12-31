<div align="center">

# ❄️ Habit Tracker

### متتبع العادات اليومية — صفحة واحدة بتصميم ثلجي تفاعلي

![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-6-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Responsive](https://img.shields.io/badge/Responsive-Mobile%20%26%20Desktop-22C55E?style=for-the-badge)
![PWA](https://img.shields.io/badge/PWA-Installable-38BDF8?style=for-the-badge)

![معاينة موقع Habit Tracker](docs/preview.svg)

</div>

## عن المشروع

**Habit Tracker** موقع عربي من صفحة واحدة لتتبّع ثلاث مهام أساسية شهراً بشهر: **رياضة، قراءة القرآن صفحتان يومياً، أذكار الصباح والمساء**، مبني بـ **React** و`useState`. تضغط مربع اليوم فتُسجَّل العادة وتُحفظ فوراً في جهازك، وتبقى موجودة عند رجوعك في أي وقت، ولا تزول إلا إذا أزلتها بنفسك.

## المميزات

- 📅 **جدول شهري كامل** بأيام الشهر وأسماء الأيام، واليوم الحالي مميّز بالأخضر المتوهج.
- ✅ **حفظ فوري ودائم** لكل مربع في `localStorage`، مع شارة «تم الحفظ» ونسخة احتياطية واستعادة بصيغة JSON.
- 📊 **إحصائيات حية:** إجمالي العادات، مكتملة اليوم، أفضل سلسلة 🔥، معدل الإنجاز، ونسبة وسلسلة لكل عادة.
- ➕ **إدارة كاملة:** إضافة مهمة بأيقونة، تعديل مهمة، حذف مهمة، تنقّل بين الشهور، وإعادة تعيين العلامات — والبداية بثلاث مهام أساسية.
- 💬 **رسائل احترافية داخل الموقع** للتأكيد والتنبيه والنجاح، بلا تنبيهات متصفح.
- **تصميم ثلجي أسطوري وأيقونات SVG احترافية:** ثلج متساقط يستجيب للماوس واللمس، توهج قطبي، وزجاج متجمد.
- 📱 **متجاوب وقابل للتثبيت** كتطبيق PWA على الجوال واللابتوب.

## الرابط المباشر

**https://omarAhmed511.github.io/react-usestate-final-project/** — يفتح من الجوال واللابتوب، ويمكن تثبيته كتطبيق من المتصفح.

## التشغيل

### الأسرع — على أي جهاز وبدون تثبيت

بعد تنزيل المشروع من GitHub، افتح ملف `standalone/index.html` بنقرتين. سيعمل مباشرة حتى بدون إنترنت، لأن React والتنسيق مدمجان داخله.

### للمطوّر — React وVite

```bash
npm install
npm run dev
```

ثم افتح الرابط الذي يظهر في الطرفية، غالباً `http://localhost:5173`.

## البناء

```bash
npm run build       # نسخة النشر في dist
npm run standalone  # تحديث ملف standalone/index.html الواحد
```

## بنية المشروع

```text
src/
├── App.jsx           # الصفحة الواحدة
├── HabitTracker.jsx  # جدول العادات والإحصائيات والحفظ والتنبيهات
├── Snowfall.jsx      # الثلج المتساقط التفاعلي
└── styles.css        # التصميم الثلجي المتجاوب
standalone/
└── index.html        # نسخة جاهزة تعمل بنقرتين على أي جهاز
```

## التقنيات

React 19 · Vite 6 · CSS · Canvas · localStorage · PWA

---

<div align="center">

صُنع بـ ❄️ وReact useState

</div>
