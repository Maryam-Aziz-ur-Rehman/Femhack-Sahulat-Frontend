import React from 'react';
import { Link } from 'react-router-dom';
import { Building2, MapPin, ShieldCheck, Users } from 'lucide-react';
import { Footer } from '../components/Footer';
import { Navbar } from '../components/Navbar';
import { useLanguage } from '../context/LanguageContext';

export const AboutPage: React.FC = () => {
  const { isUrdu } = useLanguage();

  return (
    <div className="min-h-screen bg-sahulat-pattern flex flex-col">
      <Navbar />

      <main className="flex-1 max-w-[1100px] w-full mx-auto px-4 sm:px-6 py-10 pb-24 md:pb-12 space-y-10">
        <section className="clay-card p-8 sm:p-12 space-y-4">
          <span className="text-xs font-bold text-[#F26422]">
            {isUrdu ? 'سہولت پاکستان' : 'About Sahulat Platform'}
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0D2B1D] tracking-tight">
            {isUrdu
              ? 'پاکستانی گھروں کے لیے قابلِ اعتماد، شفاف اور جدید خدمات'
              : 'Built for Pakistani Households Seeking Verified Local Trust'}
          </h1>
          <p className="text-base text-[#53685E] leading-relaxed max-w-3xl">
            {isUrdu
              ? 'سہولت کا مقصد روزمرہ گھریلو مسائل اور تعلیمی بورڈ کی دستاویزات کو ایک شفاف اور محفوظ پلیٹ فارم پر یکجا کرنا ہے تاکہ ہر خاندان اعتماد کے ساتھ ماہرین کی خدمات حاصل کر سکے۔'
              : 'Sahulat brings CNIC-verified tradespeople, home physicians, tutors, and educational board document assistance under one transparent platform with clear PKR rates and live step-by-step tracking.'}
          </p>
        </section>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              icon: ShieldCheck,
              title: isUrdu ? 'مکمل تصدیق' : 'CNIC & Credential Vetting',
              desc: isUrdu
                ? 'ہر سروس پرووائیڈر کا شناختی کارڈ اور تجربہ ایڈمن ٹیم کے ذریعے چیک کیا جاتا ہے۔'
                : 'Every technician and specialist undergoes admin CNIC review before receiving verified status.',
            },
            {
              icon: MapPin,
              title: isUrdu ? 'پاکستان کے بڑے شہر' : '5 Major Cities Covered',
              desc: isUrdu
                ? 'لاہور، کراچی، اسلام آباد، راولپنڈی اور ملتان کے تمام اہم سیکٹرز میں دستیاب۔'
                : 'Serving families across Lahore, Karachi, Islamabad, Rawalpindi, and Multan neighbourhoods.',
            },
            {
              icon: Users,
              title: isUrdu ? 'صارفین کی پرائیویسی' : 'Family Privacy First',
              desc: isUrdu
                ? 'عوامی ٹریکنگ لنک میں فون نمبر اور گھر کا پتہ پوشیدہ رکھا جاتا ہے۔'
                : 'Public booking tracking codes never expose private phone numbers or street addresses.',
            },
          ].map((card, idx) => {
            const Icon = card.icon;
            return (
              <div key={idx} className="clay-card p-6 space-y-3">
                <div className="w-11 h-11 rounded-2xl bg-[#0D3B28] text-[#F0B43A] flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </div>
                <h2 className="text-lg font-extrabold text-[#0D2B1D]">{card.title}</h2>
                <p className="text-sm text-[#53685E] leading-relaxed">{card.desc}</p>
              </div>
            );
          })}
        </div>

        <section className="clay-forest p-8 sm:p-10 text-[#FAF7F2] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <Building2 className="w-8 h-8 text-[#F0B43A] shrink-0 mt-1" />
            <div>
              <h2 className="text-xl font-extrabold text-white">
                {isUrdu ? 'کوئی سوال پوچھنا چاہتے ہیں؟' : 'Have a Question for Our Team?'}
              </h2>
              <p className="text-sm text-[#FAF7F2]/75 mt-1">
                {isUrdu
                  ? 'ہمارے سوالات و جوابات کے صفحے پر جائیں اور براہِ راست سوال جمع کرائیں۔'
                  : 'Visit our Help Center & FAQs page to browse common answers or submit a direct query.'}
              </p>
            </div>
          </div>
          <Link
            to="/faqs"
            className="btn-saffron px-6 py-3 rounded-full text-sm font-bold whitespace-nowrap shrink-0"
          >
            {isUrdu ? 'سوالات و جوابات دیکھیں' : 'Open FAQs & Queries'}
          </Link>
        </section>
      </main>

      <Footer />
    </div>
  );
};
