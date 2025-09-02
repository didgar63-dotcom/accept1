# دیدگر — MVP

این مخزن یک MVP آماده‌ی دیپلوی روی Vercel برای «دیدگر» است: Next.js + Tailwind + API Routeها.
بدون تنظیمات اضافی بالا می‌آید و صفحات زیر را دارد:

- `/` لندینگ
- `/matches` پیشنهاد برنامه‌ها (نمونه)
- `/sop` تولید SOP (اتصال اختیاری به OpenAI)
- `/admin` ادمین: وارد کردن CSV (نمونه)

## دیپلوی سریع روی Vercel

1. این مخزن را روی GitHub آپلود کنید.
2. در Vercel یک پروژه جدید بسازید و این ریپو را انتخاب کنید.
3. نیازی به تنظیم `vercel.json` نیست. Vercel به‌طور خودکار Next.js را تشخیص می‌دهد.
4. نسخه Node در Vercel به‌صورت پیش‌فرض **22.x** است (LTS). اگر می‌خواهید اجباری باشد، در `package.json` فیلد `engines.node` روی `22.x` تنظیم شده است.
5. اگر می‌خواهید اتصال به OpenAI یا SendGrid را فعال کنید، مقادیر زیر را در **Project → Settings → Environment Variables** تعریف کنید:
   - `OPENAI_API_KEY` و (اختیاری) `OPENAI_MODEL` (مثلاً `gpt-4o-mini`)
   - `EMAIL_PROVIDER=sendgrid` و `SENDGRID_API_KEY`
   - (اختیاری) `NEXT_PUBLIC_SUPABASE_URL` و `NEXT_PUBLIC_SUPABASE_ANON_KEY` برای اتصال کلاینتی
6. Build Command به‌صورت پیش‌فرض `npm run build` و Output هم خودکار است.

> نکته: متغیرهای محیطی در Next.js اگر برای مرورگر لازم‌اند باید با `NEXT_PUBLIC_` شروع شوند. بقیه را فقط در سرور استفاده کنید.

## اجرای محلی

```bash
npm i
npm run dev
```

سپس به `http://localhost:3000` بروید.

## Endpointها (MVP)

- `POST /api/generate-sop` — اگر `OPENAI_API_KEY` ست شده باشد، به OpenAI وصل می‌شود؛ در غیر این‌صورت متن نمونه برمی‌گرداند.
- `POST /api/matches` — خروجی نمونه با ضریب اطمینان بر اساس GPA.
- `POST /api/admin/programs` — ورودی CSV را parse می‌کند و echo می‌دهد.
- `POST /api/auth/register|login` و `GET /api/auth/me` — نمونه‌ی ساده مبتنی بر کوکی (برای دمو؛ امن نیست).
- `POST /api/email/send` — اگر SendGrid پیکربندی شده باشد ایمیل می‌فرستد.

## اسکیمای پایگاه داده (Supabase/Postgres)

فایل SQL در `supabase/migrations/001_init.sql` قرار دارد و شامل جداول خواسته‌شده است.
می‌توانید در Supabase → SQL Editor اجرا کنید.

## اسکریپت‌ها

- `scripts/ingest_programs_from_csv.js` — با ورودی CSV، خروجی INSERT SQL می‌سازد.
- `backend/provision_workspace_user.js` — اسکریپت Provision کاربر گوگل ورک‌اسپیس (خارج از مسیر Build؛ نیاز به `googleapis` هنگام اجرا).

## امنیت و سازگاری با Vercel

- تمام Routeها در Runtime پیش‌فرض Node.js اجرا می‌شوند.
- از Edge استفاده نشده تا سازگاری پکیج‌ها حفظ شود.
- وابستگی‌های سنگین در محیط Build فراخوانی نمی‌شوند و تنها در صورت وجود کلیدها فعال می‌شوند.
- برای تولید، حتماً دامنه را با SPF/DKIM/DMARC تنظیم کنید (راهنما در `DNS_INSTRUCTIONS.md`).

## نکات معماری در این MVP

- Frontend: Next.js (App Router) + Tailwind + Framer Motion.
- Backend: همان Next.js Route Handlerها (API-first). در فاز بعدی قابل جداسازی به NestJS/FastAPI است.
- RAG: در این MVP تنها placeholder؛ به‌محض اتصال به پایگاه منابع و بردارها قابل‌افزایش است.
- PWA: `manifest.json` + آیکون‌ها اضافه شده‌اند (نسخه ساده).

## لایسنس

MIT — استفاده آزاد با ذکر منبع.