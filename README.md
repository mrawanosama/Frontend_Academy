# أكاديمية الفرونت إند (Next.js)

## التشغيل
```bash
npm install
npm run dev     # http://localhost:3000
npm run build && npm start
```

## الهيكل
- `data/*.js`        ← محتوى الدروس (عدّل/أضف دروس هنا)
- `components/`      ← Playground (المحرر الحي), Quiz, Sidebar, CodeBlock...
- `app/`             ← الصفحات (App Router)
- `app/globals.css`  ← التصميم والألوان (متغيرات في أول الملف)

## إضافة درس
افتح `data/html.js` (مثلاً) وضيف object جديد في `lessons` بنفس شكل الدروس الموجودة.
لإضافة مسار جديد: اعمل ملف في `data/` وضيفه في `data/index.js`.

ملحوظة: محرر React داخل الدروس بيحمّل React من CDN فمحتاج إنترنت.
