# انتشار در GitHub Pages

این نسخه رابط عمومی را به فایل‌های استاتیک تبدیل می‌کند. سرور، پایگاه داده و
عملیات نیازمند سرور در GitHub Pages اجرا نمی‌شوند. نسخهٔ سروری اصلی حفظ شده است.

## انتشار خودکار

۱. فایل‌های این پروژه، از جمله پوشهٔ `.github` را در مخزن قرار دهید.
۲. در Settings → Pages، بخش Build and deployment، گزینهٔ GitHub Actions را انتخاب کنید.
۳. در Actions، گردش کار Publish public site to GitHub Pages را اجرا کنید. پس از هر
   تغییر در شاخهٔ main نیز انتشار خودکار انجام می‌شود.

مسیر پایه از تنظیمات Pages دریافت می‌شود. برای مخزن فعلی آدرس معمول
`https://adibi1378.github.io/harcat.ir/` است.

## ساخت محلی

با Node.js 24 و npm دستورهای زیر را از ریشهٔ پروژه اجرا کنید.

```sh
npm ci
npx vite build --config vite.pages.config.mjs
node scripts/pages-fallback.mjs
```

خروجی در `dist-pages` قرار می‌گیرد. مسیر پایهٔ پیش‌فرض `/harcat.ir/` است.
برای دامنهٔ اختصاصی در صورت نیاز متغیر `PAGES_BASE` را پیش از ساخت برابر
مسیر پایهٔ واقعی، مثلاً `/`، قرار دهید.

آزمون مرورگر محلی با Chrome نصب‌شده و دستور `node scripts/test-pages.mjs`
اجرا می‌شود. این آزمون به خروجی ساخته‌شده نیاز دارد.
