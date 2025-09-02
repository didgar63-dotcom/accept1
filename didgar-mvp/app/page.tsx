'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

export default function Page() {
  return (
    <div className="space-y-10">
      <section className="card p-8">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-3xl font-bold"
        >
          دیدگر — پذیرش تحصیلی در چند کلیک
        </motion.h1>
        <p className="mt-3 text-slate-300">
          از ثبت‌نام تا ارسال درخواست؛ همه‌چیز خودکار، مستند و قابل‌اتکا.
        </p>
        <div className="mt-6 flex gap-3">
          <Link href="/matches" className="btn">پیشنهاد دانشگاه</Link>
          <Link href="/sop" className="btn">تولید SOP</Link>
        </div>
      </section>

      <section className="grid md:grid-cols-3 gap-4">
        {[
          {title:'Matching هوشمند',desc:'پیشنهاد برنامه‌های مناسب با توجه به رزومه و اهداف شما.'},
          {title:'SOP Generator',desc:'نگارش پیش‌نویس فارسی و نسخه انگلیسی آکادمیک با RAG.'},
          {title:'اتوماسیون درخواست',desc:'مدیریت ایمیل سازمانی، ارسال و پایش پاسخ‌ها.'},
        ].map((f, i) => (
          <div key={i} className="card p-6">
            <h3 className="font-semibold">{f.title}</h3>
            <p className="mt-2 text-sm text-slate-400">{f.desc}</p>
          </div>
        ))}
      </section>
    </div>
  );
}