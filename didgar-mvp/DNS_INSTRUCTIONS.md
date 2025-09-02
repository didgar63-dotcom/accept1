# راهنمای DNS و ایمیل (Google Workspace + ارسال تراکنشی)

## رکوردهای پایه برای دامنه
- A/AAAA (اختیاری برای رندر استاتیک)، CNAME برای میزبانی Vercel پس از اتصال دامنه.
- **CNAME برای Subdomainهای Vercel**: طبق راهنمای Dashboard.

## Google Workspace
1. دامنه را در Admin Console تأیید کنید (TXT Verification).
2. MX Records گوگل را ست کنید (ASPMX.L.GOOGLE.COM و ...).
3. SPF: رکورد TXT مانند زیر:
   - `v=spf1 include:_spf.google.com include:sendgrid.net ~all`
4. DKIM: از Admin > Apps > Gmail > Authenticate Email کلید تولید و در DNS به‌صورت TXT منتشر کنید.
5. DMARC: رکورد TXT در `_dmarc` مثل:
   - `v=DMARC1; p=none; rua=mailto:dmarc@didgar.net; fo=1` (در فاز تست)
   سپس به `p=quarantine`/`reject` ارتقا دهید.

## ارسال تراکنشی (SendGrid/SES)
- برای SendGrid: احراز دامنه (Domain Authentication) را کامل کنید و کلید را در `SENDGRID_API_KEY` بگذارید.
- برای AWS SES: دامنه را Verify، رکوردهای TXT/CNAME لازم را اضافه، و از IP/region دلخواه استفاده کنید.

## نکات تحویل‌پذیری
- Warmup تدریجی، نرخ ارسال پایین در روزهای اول، مانیتور Bounce/Complaint.
- پاسخ‌ها را به‌صورت Inbound می‌توانید با Gmail API دریافت و در سیستم ذخیره کنید (فاز بعد).