import './globals.css';
import { ReactNode } from 'react';
import Link from 'next/link';

export const metadata = {
  title: 'دیدگر — Didgar',
  description: 'اَبَرپلتفرم پذیرش تحصیلی، فاند، مدیریت مدارک و اتوماسیون درخواست‌ها',
  manifest: '/manifest.json',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fa" dir="rtl">
      <body>
        <header className="container py-6">
          <nav className="flex items-center justify-between">
            <Link href="/" className="text-xl font-bold">دیدگر</Link>
            <div className="flex gap-3">
              <Link className="btn" href="/sop">تولید SOP</Link>
              <Link className="btn" href="/matches">پیشنهاد دانشگاه</Link>
              <Link className="btn" href="/admin">ادمین</Link>
            </div>
          </nav>
        </header>
        <main className="container pb-24">{children}</main>
        <footer className="container text-center text-sm text-slate-400 py-8">
          © {new Date().getFullYear()} Didgar
        </footer>
      </body>
    </html>
  );
}