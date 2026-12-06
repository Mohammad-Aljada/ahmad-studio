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
- `public/works/*.jpg` موكأبات الأعمال، و`public/brands/*.svg` رموز شريط الشعارات، و`public/ahmad.webp` الصورة الشخصية (صورة حقيقية بخلفية شفافة).
- الموكأبات ورموز الشعارات متولدة بـ `npm run gen:images` (السكربت `scripts/generate-mockups.mjs`، وبيحتاج Playwright وملفات الخط بـ `scripts/.fonts/`).
- لتبديل الصورة الشخصية: استبدل `public/ahmad.webp` (نسبة 4:5، ويفضّل بخلفية شفافة).

## مستشار مشروعك (المساعد الذكي)

الشات بيبعت الأسئلة لدالة `api/chat.ts` على Vercel، والدالة بترد باستخدام Claude
من بيانات الموقع بس (`src/data/content.ts`)، فأي تعديل على المحتوى بيوصل للمستشار تلقائياً.

عشان يشتغل لازم تضيف مفتاح Claude API على Vercel:
Project → Settings → Environment Variables → `ANTHROPIC_API_KEY`، وبعدين اعمل Redeploy.

- `npm run dev` ما بيشغّل الدالة؛ لتجربتها محلياً استخدم `vercel dev`.
- بدون المفتاح، الشات بيعرض رسالة إنه صار في مشكلة وبيوجّه الزائر للواتس.
