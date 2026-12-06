import React, { useMemo, useState } from 'react';
import { CheckCircle2, ChevronDown, HelpCircle, MessageSquarePlus, Search } from 'lucide-react';
import { Footer } from '../components/Footer';
import { Navbar } from '../components/Navbar';
import { useLanguage } from '../context/LanguageContext';

interface FAQItem {
  id: string;
  topic: 'services' | 'booking' | 'board' | 'safety';
  qEn: string;
  aEn: string;
  qUr: string;
  aUr: string;
}

interface SubmittedQuery {
  id: string;
  name: string;
  contact: string;
  topic: string;
  question: string;
  createdAt: string;
}

const FAQ_DATA: FAQItem[] = [
  {
    id: 'faq-1',
    topic: 'safety',
    qEn: 'How does Sahulat verify plumbers, electricians, and home doctors?',
    aEn: 'Every specialist submits their valid CNIC, phone verification, and trade credentials or PMDC license (for doctors). Our operations admin reviews and approves each profile before the Verified badge is granted.',
    qUr: 'سہولت پلمبر، الیکٹریشن اور ہوم ڈاکٹرز کی تصدیق کیسے کرتا ہے؟',
    aUr: 'ہر ماہر اپنا اصل شناختی کارڈ، فون نمبر اور پیشہ ورانہ سند یا پی ایم ڈی سی لائسنس جمع کراتا ہے۔ ایڈمن کی جانچ پڑتال کے بعد ہی تصدیق شدہ بیج دیا جاتا ہے۔',
  },
  {
    id: 'faq-2',
    topic: 'booking',
    qEn: 'Can I cancel or reschedule my service booking?',
    aEn: 'Yes. From your Customer Dashboard, you can cancel any booking directly while its status is Requested or Accepted. Once the specialist is On the way, please contact support for assistance.',
    qUr: 'کیا میں اپنی بکنگ منسوخ یا تبدیل کر سکتا ہوں؟',
    aUr: 'جی ہاں۔ جب تک بکنگ کا اسٹیٹس Requested یا Accepted ہو، آپ کسٹمر ڈیش بورڈ سے براہِ راست بکنگ منسوخ کر سکتے ہیں۔',
  },
  {
    id: 'faq-3',
    topic: 'services',
    qEn: 'Do I need to pay online before the technician arrives?',
    aEn: 'No online checkout or card payment is required. You review the transparent PKR base rate and visit fee upfront and settle directly with the specialist after the job is completed.',
    qUr: 'کیا ماہر کے آنے سے پہلے آن لائن ادائیگی ضروری ہے؟',
    aUr: 'نہیں، کسی آن لائن چیک آؤٹ یا کارڈ کی ضرورت نہیں ہے۔ کام مکمل ہونے کے بعد آپ طے شدہ رقم براہِ راست ماہر کو ادا کر سکتے ہیں۔',
  },
  {
    id: 'faq-4',
    topic: 'board',
    qEn: 'How can I check Karachi (BSEK/BIEK) or Lahore Board results & practical marks?',
    aEn: 'Visit our Board & Docs page, select your Educational Board and Class, enter your Roll Number, and view both your theory and practical marks breakdown immediately.',
    qUr: 'کراچی یا لاہور بورڈ کا رزلٹ اور پریکٹیکل نمبر کیسے چیک کریں؟',
    aUr: 'ہمارے بورڈ و دستاویزات صفحے پر جائیں، اپنا تعلیمی بورڈ اور کلاس منتخب کریں، اور رول نمبر درج کر کے فوری نتیجہ اور پریکٹیکل نمبر دیکھیں۔',
  },
  {
    id: 'faq-5',
    topic: 'board',
    qEn: 'Can Sahulat deliver duplicate mark sheets, certificates, or assist with scrutiny?',
    aEn: 'Yes. Our Board & Document Assistance hub handles guided requests for duplicate or original mark sheets, character certificates, migration certificates, and online paper scrutiny.',
    qUr: 'کیا سہولت مارک شیٹ، سرٹیفکیٹ کی ڈلیوری یا اسکروٹنی میں مدد فراہم کرتا ہے؟',
    aUr: 'جی ہاں۔ بورڈ و دستاویزات پورٹل کے ذریعے آپ مارک شیٹ، کریکٹر سرٹیفکیٹ، مائیگریشن اور اسکروٹنی کے لیے رہنمائی اور درخواست جمع کرا سکتے ہیں۔',
  },
  {
    id: 'faq-6',
    topic: 'booking',
    qEn: 'What does the public Tracking Number show when shared with family?',
    aEn: 'Tracking links like /track/SH-2026-0001 show only the service title, assigned specialist name, city, scheduled slot, and step-by-step timeline. Phone numbers and street addresses stay hidden.',
    qUr: 'عوامی ٹریکنگ لنک شیئر کرنے پر کون سی معلومات نظر آتی ہیں؟',
    aUr: 'ٹریکنگ لنک پر صرف سروس، ماہر کا نام، شہر، وقت اور لائیو ٹائم لائن نظر آتی ہے۔ صارف کا فون نمبر اور گھر کا پتہ مکمل طور پر پوشیدہ رہتا ہے۔',
  },
];

const QUERIES_STORAGE_KEY = 'sahulat_submitted_queries_v1';

export const FAQsPage: React.FC = () => {
  const { t, isUrdu } = useLanguage();

  const [search, setSearch] = useState('');
  const [topic, setTopic] = useState<'all' | FAQItem['topic']>('all');
  const [openId, setOpenId] = useState<string>('faq-1');

  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [queryTopic, setQueryTopic] = useState('Home Service');
  const [question, setQuestion] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const [queries, setQueries] = useState<SubmittedQuery[]>(() => {
    try {
      const raw = localStorage.getItem(QUERIES_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as SubmittedQuery[]) : [];
    } catch {
      return [];
    }
  });

  const filteredFaqs = useMemo(() => {
    return FAQ_DATA.filter((item) => {
      if (topic !== 'all' && item.topic !== topic) return false;
      if (search.trim()) {
        const q = search.trim().toLowerCase();
        const hay = `${item.qEn} ${item.aEn} ${item.qUr} ${item.aUr}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [search, topic]);

  const handleAskSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !contact.trim() || question.trim().length < 8) {
      setFormError(
        isUrdu
          ? 'براہ کرم نام، فون یا ای میل اور کم از کم ۸ حروف کا سوال درج کریں۔'
          : 'Please enter your name, phone/email, and a clear question.'
      );
      return;
    }

    setFormError(null);
    const refId = `QRY-2026-${String(queries.length + 101)}`;
    const nextItem: SubmittedQuery = {
      id: refId,
      name: name.trim(),
      contact: contact.trim(),
      topic: queryTopic,
      question: question.trim(),
      createdAt: new Date().toLocaleDateString(),
    };
    const updated = [nextItem, ...queries];
    setQueries(updated);
    localStorage.setItem(QUERIES_STORAGE_KEY, JSON.stringify(updated));
    setSubmittedRef(refId);
    setName('');
    setContact('');
    setQuestion('');
  };

  const topics: Array<{ key: 'all' | FAQItem['topic']; label: string }> = [
    { key: 'all', label: t.faqs.allTopics },
    { key: 'services', label: isUrdu ? 'گھریلو سروسز' : 'Home Services' },
    { key: 'booking', label: isUrdu ? 'بکنگ اور ٹریکنگ' : 'Booking & Tracking' },
    { key: 'board', label: isUrdu ? 'بورڈ اور دستاویزات' : 'Board & Documents' },
    { key: 'safety', label: isUrdu ? 'تصدیق اور تحفظ' : 'Verification & Safety' },
  ];

  return (
    <div className="min-h-screen bg-sahulat-pattern flex flex-col">
      <Navbar />

      <main className="flex-1 max-w-[1140px] w-full mx-auto px-4 sm:px-6 py-10 pb-24 md:pb-12 space-y-12">
        {/* Header */}
        <section className="text-center max-w-2xl mx-auto space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-[#0D3B28] text-[#F0B43A] flex items-center justify-center mx-auto">
            <HelpCircle className="w-6 h-6" />
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0D2B1D] tracking-tight">
            {t.faqs.title}
          </h1>
          <p className="text-sm sm:text-base text-[#53685E] leading-relaxed">{t.faqs.subtitle}</p>
        </section>

        {/* Search & Topic Filter */}
        <section className="space-y-5">
          <div className="clay-card p-2.5 rounded-full flex items-center gap-3 max-w-2xl mx-auto">
            <Search className="w-5 h-5 text-[#F26422] ms-3 shrink-0" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t.faqs.searchPlaceholder}
              className="flex-1 bg-transparent py-2 pe-4 text-sm text-[#0D2B1D] focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2">
            {topics.map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() => setTopic(item.key)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                  topic === item.key
                    ? 'bg-[#0D3B28] text-[#F0B43A]'
                    : 'bg-white text-[#53685E] border border-[#0D3B28]/10 hover:border-[#F26422]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Accordion List */}
          <div className="max-w-3xl mx-auto space-y-3">
            {filteredFaqs.map((faq) => {
              const isOpen = openId === faq.id;
              return (
                <div key={faq.id} className="clay-card overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? '' : faq.id)}
                    className="w-full p-5 sm:p-6 flex items-center justify-between gap-4 text-start cursor-pointer"
                  >
                    <span className="text-sm sm:text-base font-bold text-[#0D2B1D]">
                      {isUrdu ? faq.qUr : faq.qEn}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#F26422] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 sm:px-6 pb-6 pt-1 text-sm text-[#53685E] leading-relaxed border-t border-[#0D3B28]/6">
                      {isUrdu ? faq.aUr : faq.aEn}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Ask a Query Form */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 clay-card p-6 sm:p-8 space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-[#F26422]/12 text-[#F26422] flex items-center justify-center shrink-0">
                <MessageSquarePlus className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-xl font-extrabold text-[#0D2B1D]">{t.faqs.askTitle}</h2>
                <p className="text-xs text-[#53685E] mt-0.5">{t.faqs.askSubtitle}</p>
              </div>
            </div>

            {submittedRef && (
              <div className="p-4 rounded-2xl bg-[#0D3B28] text-[#FAF7F2] flex items-center gap-3 text-xs">
                <CheckCircle2 className="w-5 h-5 text-[#F0B43A] shrink-0" />
                <div>
                  <p className="font-bold">{t.faqs.submittedTitle}</p>
                  <p className="opacity-85 mt-0.5">
                    {t.faqs.submittedDesc} <span className="font-mono font-bold text-[#F0B43A]">{submittedRef}</span>
                  </p>
                </div>
              </div>
            )}

            {formError && (
              <div className="p-3.5 rounded-2xl bg-red-50 border border-red-200 text-xs font-semibold text-red-700">
                {formError}
              </div>
            )}

            <form onSubmit={handleAskSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#0D2B1D] mb-1.5">
                    {t.faqs.nameLabel}
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={isUrdu ? 'حمزہ احمد' : 'Bilal Ahmed'}
                    className="neu-input w-full rounded-2xl px-4 py-3 text-sm text-[#0D2B1D]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#0D2B1D] mb-1.5">
                    {t.faqs.contactLabel}
                  </label>
                  <input
                    type="text"
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder="+92 300 1234567"
                    className="neu-input w-full rounded-2xl px-4 py-3 text-sm text-[#0D2B1D]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#0D2B1D] mb-1.5">
                  {t.faqs.topicLabel}
                </label>
                <select
                  value={queryTopic}
                  onChange={(e) => setQueryTopic(e.target.value)}
                  className="neu-input w-full rounded-2xl px-4 py-3 text-sm text-[#0D2B1D]"
                >
                  <option value="Home Service">{isUrdu ? 'گھریلو سروس' : 'Home Service'}</option>
                  <option value="Board & Documents">
                    {isUrdu ? 'بورڈ رزلٹ اور دستاویزات' : 'Board Result & Documents'}
                  </option>
                  <option value="Booking Support">
                    {isUrdu ? 'بکنگ سپورٹ' : 'Booking Support'}
                  </option>
                  <option value="Provider Verification">
                    {isUrdu ? 'ماہر کی تصدیق' : 'Provider Verification'}
                  </option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#0D2B1D] mb-1.5">
                  {t.faqs.questionLabel}
                </label>
                <textarea
                  rows={4}
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                  placeholder={
                    isUrdu
                      ? 'اپنا سوال تفصیل سے لکھیں۔۔۔'
                      : 'Write your question about a service booking, document delivery, or board scrutiny...'
                  }
                  className="neu-input w-full rounded-2xl px-4 py-3 text-sm text-[#0D2B1D]"
                />
              </div>

              <button type="submit" className="btn-saffron px-7 py-3.5 rounded-full text-sm font-bold cursor-pointer">
                {t.faqs.submitBtn}
              </button>
            </form>
          </div>

          {/* Submitted Queries Feed */}
          <aside className="lg:col-span-5 clay-forest p-6 sm:p-8 text-[#FAF7F2] space-y-4">
            <h3 className="text-lg font-extrabold text-[#F0B43A]">{t.faqs.recentTitle}</h3>
            {queries.length === 0 ? (
              <p className="text-sm text-[#FAF7F2]/75 leading-relaxed">
                {isUrdu
                  ? 'جب آپ اپنا سوال جمع کرائیں گے تو اس کا حوالہ نمبر یہاں محفوظ ہو جائے گا۔'
                  : 'Submitted queries appear here with a reference ID so you can track support follow-ups.'}
              </p>
            ) : (
              <div className="space-y-3">
                {queries.slice(0, 4).map((q) => (
                  <div key={q.id} className="p-4 rounded-2xl bg-white/8 border border-white/10 space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-mono font-bold text-[#F0B43A]">{q.id}</span>
                      <span className="text-[#FAF7F2]/65">{q.topic}</span>
                    </div>
                    <p className="text-sm font-medium text-white line-clamp-2">{q.question}</p>
                    <p className="text-[11px] text-[#FAF7F2]/60">
                      {q.name} · {q.createdAt}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </aside>
        </section>
      </main>

      <Footer />
    </div>
  );
};
