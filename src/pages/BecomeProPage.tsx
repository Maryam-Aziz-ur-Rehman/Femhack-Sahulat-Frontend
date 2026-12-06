import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { BadgeCheck, Calendar, ShieldCheck, Wallet } from 'lucide-react';
import { Footer } from '../components/Footer';
import { Navbar } from '../components/Navbar';
import { useLanguage } from '../context/LanguageContext';

export const BecomeProPage: React.FC = () => {
  const { isUrdu } = useLanguage();
  const [jobsPerWeek, setJobsPerWeek] = useState(14);
  const monthlyEstimate = jobsPerWeek * 4 * 1800;

  return (
    <div className="min-h-screen bg-sahulat-pattern flex flex-col">
      <Navbar />

      <main className="flex-1 max-w-[1140px] w-full mx-auto px-4 sm:px-6 py-10 pb-24 md:pb-12 space-y-12">
        <section className="clay-forest p-8 sm:p-12 text-[#FAF7F2] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <span className="text-xs font-bold text-[#F0B43A]">
              {isUrdu ? 'سہولت پروفیشنل نیٹ ورک' : 'Sahulat Professional Network'}
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              {isUrdu
                ? 'اپنی مہارت سے باعزت اور مستقل روزگار کمائیں'
                : 'Grow Your Trade with Verified Household Bookings'}
            </h1>
            <p className="text-sm sm:text-base text-[#FAF7F2]/80 leading-relaxed">
              {isUrdu
                ? 'پلمبرز، الیکٹریشنز، اے سی ٹیکنیشنز، ڈاکٹرز اور ٹیوٹرز کے لیے پاکستان کا قابلِ اعتماد پلیٹ فارم۔'
                : 'Join verified technicians, physicians, cleaners, and tutors receiving direct neighbourhood bookings across Lahore, Karachi, Islamabad, and Rawalpindi.'}
            </p>
            <div className="pt-2">
              <Link
                to="/register"
                className="btn-saffron inline-flex px-7 py-3.5 rounded-full text-sm font-bold"
              >
                {isUrdu ? 'بطور ماہر رجسٹر ہوں' : 'Apply as a Sahulat Pro'}
              </Link>
            </div>
          </div>

          {/* Interactive Weekly Earnings Estimator */}
          <div className="lg:col-span-5 p-6 rounded-[24px] bg-white/10 border border-white/15 space-y-4">
            <p className="text-xs font-bold text-[#F0B43A]">
              {isUrdu ? 'ماہانہ آمدنی کا اندازہ' : 'Monthly Earnings Estimator'}
            </p>
            <p className="text-3xl font-extrabold text-white tabular-nums">
              PKR {monthlyEstimate.toLocaleString()}
            </p>
            <div>
              <div className="flex justify-between text-xs text-[#FAF7F2]/80 mb-2">
                <span>{isUrdu ? 'ہفتہ وار کام' : 'Jobs per week'}</span>
                <span className="font-mono font-bold text-[#F0B43A]">{jobsPerWeek}</span>
              </div>
              <input
                type="range"
                min={5}
                max={30}
                value={jobsPerWeek}
                onChange={(e) => setJobsPerWeek(Number(e.target.value))}
                className="w-full accent-[#F26422] cursor-pointer"
              />
            </div>
            <p className="text-[11px] text-[#FAF7F2]/70">
              {isUrdu
                ? 'اوسط ۱,۸۰۰ روپے فی سروس کے حساب سے تخمینہ۔'
                : 'Estimated at an average PKR 1,800 per completed visit.'}
            </p>
          </div>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              icon: BadgeCheck,
              title: isUrdu ? 'شناختی کارڈ تصدیق شدہ بیج' : 'Gold Verified Trust Seal',
              desc: isUrdu
                ? 'تصدیق کے بعد صارفین کا اعتماد بڑھتا ہے اور زیادہ آرڈرز ملتے ہیں۔'
                : 'CNIC-verified specialists appear first in neighbourhood searches and win more repeat family bookings.',
            },
            {
              icon: Calendar,
              title: isUrdu ? 'اپنی مرضی کا شیڈول' : 'Flexible Time Windows',
              desc: isUrdu
                ? 'صبح ۹ سے شام ۵ بجے تک اپنے دستیاب اوقات کے مطابق کام قبول کریں۔'
                : 'Accept jobs in 9 AM, 11 AM, 2 PM, or 5 PM slots directly from your Provider Dashboard.',
            },
            {
              icon: Wallet,
              title: isUrdu ? 'براہِ راست ادائیگی' : 'Direct Customer Settlement',
              desc: isUrdu
                ? 'کام مکمل ہونے پر صارف سے براہِ راست ادائیگی وصول کریں۔'
                : 'No waiting weeks for payouts — settle transparently with customers right after job completion.',
            },
          ].map((item, idx) => {
            const Icon = item.icon;
            return (
              <div key={idx} className="clay-card p-6 space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-[#FAF7F2] border border-[#0D3B28]/10 text-[#F26422] flex items-center justify-center">
                  <Icon className="w-6 h-6" />
                </div>
                <h2 className="text-lg font-extrabold text-[#0D2B1D]">{item.title}</h2>
                <p className="text-sm text-[#53685E] leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </section>

        <section className="clay-card p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <ShieldCheck className="w-8 h-8 text-[#0D3B28] shrink-0 mt-1" />
            <div>
              <h3 className="text-lg font-extrabold text-[#0D2B1D]">
                {isUrdu ? 'تصدیق کے لیے درکار معلومات' : 'Verification Requirements'}
              </h3>
              <p className="text-sm text-[#53685E] mt-1">
                {isUrdu
                  ? 'اصل شناختی کارڈ، فعال موبائل نمبر، اور متعلقہ شعبے کا کم از کم ۲ سال کا تجربہ۔'
                  : 'Valid Pakistani CNIC, active +92 mobile number, and verifiable trade skill or PMDC/HEC credential.'}
              </p>
            </div>
          </div>
          <Link
            to="/register"
            className="btn-saffron px-6 py-3 rounded-full text-sm font-bold whitespace-nowrap shrink-0"
          >
            {isUrdu ? 'ابھی شروع کریں' : 'Get Started'}
          </Link>
        </section>
      </main>

      <Footer />
    </div>
  );
};
