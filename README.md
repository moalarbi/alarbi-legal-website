# مكتب العربي للخدمات القانونية — Alarbi Legal Services

موقع إلكتروني متعدد الصفحات باللغة العربية (RTL) لمكتب محاماة في الرياض.

---

## المتطلبات

- Node.js 18+
- npm 9+

---

## التثبيت

```bash
# 1. استنساخ أو فك ضغط المشروع
cd alarbi-legal

# 2. تثبيت الحزم
npm install

# 3. إعداد المتغيرات البيئية
cp .env.local.example .env.local
# ثم عدّل NEXT_PUBLIC_FORMSPREE_URL بقيمة حقيقية من formspree.io
```

---

## التشغيل المحلي

```bash
npm run dev
# افتح http://localhost:3000
```

---

## البناء والتصدير الستاتيكي

```bash
npm run build
# سيُنشئ مجلد /out جاهزاً للرفع
```

---

## النشر على GitHub Pages

```bash
# 1. أنشئ مستودعاً على GitHub
# 2. ارفع الكود
git init
git add .
git commit -m "initial commit"
git remote add origin https://github.com/USERNAME/REPO.git
git push -u origin main

# 3. إعداد GitHub Actions:
# أنشئ الملف: .github/workflows/deploy.yml
```

محتوى ملف deploy.yml:

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [main]

permissions:
  contents: read
  pages: write
  id-token: write

jobs:
  deploy:
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: npm
      - run: npm ci
      - run: npm run build
        env:
          NEXT_PUBLIC_FORMSPREE_URL: ${{ secrets.NEXT_PUBLIC_FORMSPREE_URL }}
      - uses: actions/configure-pages@v4
      - uses: actions/upload-pages-artifact@v3
        with:
          path: out
      - uses: actions/deploy-pages@v4
        id: deployment
```

```bash
# 4. في إعدادات GitHub Pages → Source → GitHub Actions
# 5. أضف NEXT_PUBLIC_FORMSPREE_URL في Secrets → Actions
```

---

## هيكل المشروع

```
alarbi-legal/
├── app/                   # Next.js App Router
│   ├── layout.tsx         # Root layout (RTL + fonts + schema)
│   ├── page.tsx           # الصفحة الرئيسية
│   ├── services/
│   │   ├── page.tsx       # قائمة الخدمات
│   │   └── [slug]/page.tsx # تفاصيل الخدمة
│   ├── booking/page.tsx   # صفحة الحجز (الأهم)
│   ├── about/page.tsx
│   ├── faq/page.tsx
│   ├── contact/page.tsx
│   ├── privacy/page.tsx
│   ├── terms/page.tsx
│   └── disclaimer/page.tsx
├── components/
│   ├── layout/            # Navbar, Footer, MobileBottomBar
│   ├── sections/          # Hero, WhyUs, Services, Stats...
│   └── ui/                # ServiceIcon, RevealSection
├── data/
│   └── services.ts        # بيانات الخدمات الـ 12
├── lib/
│   ├── useReveal.ts       # IntersectionObserver للـ reveal
│   ├── useCounter.ts      # عداد الأرقام المتحرك
│   ├── parseQuery.ts      # استخراج قيم URL
│   └── seo.ts             # ثوابت SEO و Schema
└── public/assets/         # Logo + placeholder assets
```

---

## إعداد Formspree

1. سجّل دخولاً على [formspree.io](https://formspree.io)
2. أنشئ نموذجاً جديداً
3. انسخ الرابط: `https://formspree.io/f/XXXXXXXX`
4. ضعه في `.env.local`:
   ```
   NEXT_PUBLIC_FORMSPREE_URL=https://formspree.io/f/XXXXXXXX
   ```

---

## إضافة خريطة Google Maps حقيقية

في `app/booking/page.tsx` و `app/contact/page.tsx`، استبدل src الـ iframe بإحداثيات دقيقة من Google Maps:

```
https://www.google.com/maps/embed?pb=!1m18!...
```

---

## تخصيص الإحصاءات

في `components/sections/StatsSection.tsx`، عدّل القيم:
```ts
const stats = [
  { value: 10, suffix: "+", label: "سنوات خبرة" },
  { value: 500, suffix: "+", label: "استشارة" },
  ...
];
```

---

## الألوان والتصميم

```js
// tailwind.config.js
navy: "#0B1220"       // اللون الأساسي
gold: "#C9A227"       // اللون الذهبي
bg.light: "#F6F7F9"  // الخلفية الفاتحة
```

---

## الدعم

للتواصل: +966537311886
