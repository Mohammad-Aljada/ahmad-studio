# استديو أحمد — موقع شخصي (MVP)

صفحة واحدة لمصمم هويات بصرية. React + Vite + Tailwind، عربي RTL، وكل التواصل عبر واتساب.

## التشغيل

```bash
npm install
npm run dev      # تطوير
npm run build    # نسخة إنتاج في dist/
```

## المحتوى
كل النصوص والخدمات والأعمال والآراء والأرقام والشعارات بملف واحد: `src/data/content.ts`.

## الصور
- `public/works/*.jpg` موكأبات الأعمال، و`public/brands/*.svg` رموز شريط الشعارات، و`public/ahmad.jpg` الصورة الشخصية.
- كلها متولدة بـ `npm run gen:images` (السكربت `scripts/generate-mockups.mjs`، وبيحتاج Playwright وملفات الخط بـ `scripts/.fonts/`).
- لتبديل الصورة الشخصية بصورة حقيقية: استبدل `public/ahmad.jpg` (نسبة 4:5).
