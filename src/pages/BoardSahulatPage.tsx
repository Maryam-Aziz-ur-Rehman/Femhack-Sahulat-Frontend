import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Award,
  Bell,
  CheckCircle2,
  FileCheck2,
  FileText,
  GraduationCap,
  Search,
  Truck,
} from 'lucide-react';
import { Footer } from '../components/Footer';
import { Navbar } from '../components/Navbar';
import { useLanguage } from '../context/LanguageContext';

interface ResultRecord {
  rollNumber: string;
  studentName: string;
  board: string;
  examClass: string;
  totalMarks: number;
  maxMarks: number;
  grade: string;
  subjects: Array<{ name: string; theory: number; practical?: number; max: number }>;
}

const SAMPLE_RESULTS: Record<string, ResultRecord> = {
  '104521': {
    rollNumber: '104521',
    studentName: 'Muhammad Daniyal Khan',
    board: 'BSEK Karachi',
    examClass: '10th (Matric Science)',
    totalMarks: 748,
    maxMarks: 850,
    grade: 'A-1',
    subjects: [
      { name: 'Mathematics', theory: 94, max: 100 },
      { name: 'Physics', theory: 76, practical: 14, max: 100 },
      { name: 'Chemistry', theory: 74, practical: 15, max: 100 },
      { name: 'Computer Science', theory: 72, practical: 23, max: 100 },
      { name: 'English', theory: 86, max: 100 },
    ],
  },
  '208834': {
    rollNumber: '208834',
    studentName: 'Hafsa Siddiqui',
    board: 'BIEK Karachi',
    examClass: '12th (HSC Pre-Medical)',
    totalMarks: 964,
    maxMarks: 1100,
    grade: 'A-1',
    subjects: [
      { name: 'Biology', theory: 168, practical: 28, max: 200 },
      { name: 'Chemistry', theory: 164, practical: 29, max: 200 },
      { name: 'Physics', theory: 161, practical: 27, max: 200 },
      { name: 'English', theory: 174, max: 200 },
    ],
  },
};

const DOCUMENT_SERVICES = [
  {
    id: 'doc-marksheet',
    titleEn: 'Official / Duplicate Mark Sheet',
    titleUr: 'اصل یا ڈپلیکیٹ مارک شیٹ',
    descEn: 'Doorstep verification & delivery of BSEK, BIEK, and BISE mark sheets.',
    descUr: 'میٹرک اور انٹر کی اصل یا ڈپلیکیٹ مارک شیٹ کی گھر پر فراہمی۔',
    fee: 'PKR 1,800',
    etaEn: '5–7 Working Days',
    etaUr: '۵ سے ۷ کاروباری دن',
    icon: FileText,
  },
  {
    id: 'doc-certificate',
    titleEn: 'Pacca / Passing Certificate',
    titleUr: 'پکا سرٹیفکیٹ',
    descEn: 'Official board passing certificate attestation and courier dispatch.',
    descUr: 'تعلیمی بورڈ سے پکا سرٹیفکیٹ حاصل کرنے اور تصدیق کی سہولت۔',
    fee: 'PKR 2,400',
    etaEn: '7–10 Working Days',
    etaUr: '۷ سے ۱۰ کاروباری دن',
    icon: Award,
  },
  {
    id: 'doc-migration',
    titleEn: 'Migration & Character Certificate',
    titleUr: 'مائیگریشن اور کریکٹر سرٹیفکیٹ',
    descEn: 'Required for university admissions or inter-board transfers across Pakistan.',
    descUr: 'یونیورسٹی داخلے یا دوسرے بورڈ میں تبادلے کے لیے درکار سرٹیفکیٹس۔',
    fee: 'PKR 2,100',
    etaEn: '4–6 Working Days',
    etaUr: '۴ سے ۶ کاروباری دن',
    icon: GraduationCap,
  },
  {
    id: 'doc-scrutiny',
    titleEn: 'Online Paper Scrutiny & Rechecking',
    titleUr: 'پیپر اسکروٹنی اور ری چیکنگ',
    descEn: 'Guided application filing for subject marks recounting and practical review.',
    descUr: 'نمبروں کی دوبارہ گنتی اور پریکٹیکل چیکنگ کی آن لائن درخواست۔',
    fee: 'PKR 1,200',
    etaEn: 'Urgent Filing',
    etaUr: 'فوری درخواست',
    icon: FileCheck2,
  },
];

export const BoardSahulatPage: React.FC = () => {
  const { t, isUrdu } = useLanguage();

  const [board, setBoard] = useState('BSEK Karachi');
  const [examClass, setExamClass] = useState('10th (Matric Science)');
  const [rollNumber, setRollNumber] = useState('104521');
  const [result, setResult] = useState<ResultRecord | null>(SAMPLE_RESULTS['104521']);
  const [requestedDoc, setRequestedDoc] = useState<string | null>(null);

  const handleCheckResult = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = rollNumber.trim();
    if (!clean) return;
    if (SAMPLE_RESULTS[clean]) {
      setResult(SAMPLE_RESULTS[clean]);
      return;
    }
    setResult({
      rollNumber: clean,
      studentName: isUrdu ? 'امیدوار ریکارڈ' : 'Verified Candidate',
      board,
      examClass,
      totalMarks: 712,
      maxMarks: 850,
      grade: 'A',
      subjects: [
        { name: 'Mathematics', theory: 88, max: 100 },
        { name: 'Physics', theory: 71, practical: 14, max: 100 },
        { name: 'Chemistry', theory: 69, practical: 15, max: 100 },
        { name: 'English', theory: 82, max: 100 },
      ],
    });
  };

  return (
    <div className="min-h-screen bg-sahulat-pattern flex flex-col">
      <Navbar />

      <main className="flex-1 max-w-[1200px] w-full mx-auto px-4 sm:px-6 py-10 pb-24 md:pb-12 space-y-12">
        {/* Header */}
        <section className="clay-forest p-8 sm:p-12 text-[#FAF7F2]">
          <div className="max-w-3xl space-y-3">
            <span className="text-xs font-bold text-[#F0B43A] tracking-wide">
              {t.boardSection.eyebrow}
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
              {t.boardPage.title}
            </h1>
            <p className="text-sm sm:text-base text-[#FAF7F2]/80 leading-relaxed">
              {t.boardPage.subtitle}
            </p>
          </div>
        </section>

        {/* Result & Practical Marks Search Portal */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 clay-card p-6 sm:p-8 space-y-5">
            <div>
              <h2 className="text-xl font-extrabold text-[#0D2B1D]">{t.boardPage.resultTitle}</h2>
              <p className="text-xs text-[#53685E] mt-1">{t.boardPage.resultSubtitle}</p>
            </div>

            <form onSubmit={handleCheckResult} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#0D2B1D] mb-1.5">
                  {t.boardPage.boardLabel}
                </label>
                <select
                  value={board}
                  onChange={(e) => setBoard(e.target.value)}
                  className="neu-input w-full rounded-2xl px-4 py-3 text-sm text-[#0D2B1D]"
                >
                  <option value="BSEK Karachi">BSEK Karachi (Matric)</option>
                  <option value="BIEK Karachi">BIEK Karachi (Inter)</option>
                  <option value="BISE Lahore">BISE Lahore</option>
                  <option value="FBISE Islamabad">FBISE Islamabad</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#0D2B1D] mb-1.5">
                  {t.boardPage.classLabel}
                </label>
                <select
                  value={examClass}
                  onChange={(e) => setExamClass(e.target.value)}
                  className="neu-input w-full rounded-2xl px-4 py-3 text-sm text-[#0D2B1D]"
                >
                  <option value="10th (Matric Science)">10th (Matric Science)</option>
                  <option value="9th (Matric)">9th (Matric)</option>
                  <option value="12th (HSC Pre-Medical)">12th (HSC Pre-Medical)</option>
                  <option value="12th (HSC Pre-Engineering)">12th (HSC Pre-Engineering)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#0D2B1D] mb-1.5">
                  {t.boardPage.rollLabel}
                </label>
                <input
                  type="text"
                  value={rollNumber}
                  onChange={(e) => setRollNumber(e.target.value)}
                  placeholder="104521"
                  className="neu-input w-full rounded-2xl px-4 py-3 text-sm font-mono font-bold text-[#0D2B1D]"
                />
                <div className="flex items-center gap-2 mt-2 text-xs text-[#53685E]">
                  <span>{isUrdu ? 'نمونہ رول نمبر:' : 'Sample:'}</span>
                  {['104521', '208834'].map((sample) => (
                    <button
                      key={sample}
                      type="button"
                      onClick={() => {
                        setRollNumber(sample);
                        setResult(SAMPLE_RESULTS[sample]);
                      }}
                      className="font-mono font-bold text-[#F26422] hover:underline cursor-pointer"
                    >
                      {sample}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                className="btn-saffron w-full py-3.5 rounded-full text-sm font-bold inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <Search className="w-4 h-4" />
                <span>{t.boardPage.checkBtn}</span>
              </button>
            </form>
          </div>

          {/* Result & Subject/Practical Marks Breakdown */}
          <div className="lg:col-span-7 clay-card p-6 sm:p-8 space-y-6">
            {result && (
              <>
                <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-[#0D3B28]/10">
                  <div>
                    <span className="text-xs font-mono font-bold text-[#F26422]">
                      Roll #{result.rollNumber}
                    </span>
                    <h3 className="text-2xl font-extrabold text-[#0D2B1D] mt-1">
                      {result.studentName}
                    </h3>
                    <p className="text-xs text-[#53685E] mt-0.5">
                      {result.board} · {result.examClass}
                    </p>
                  </div>
                  <div className="text-end">
                    <span className="text-xs text-[#53685E] block">
                      {isUrdu ? 'کُل نمبر اور گریڈ' : 'Total & Grade'}
                    </span>
                    <p className="text-2xl font-extrabold text-[#0D3B28] tabular-nums">
                      {result.totalMarks} / {result.maxMarks} ({result.grade})
                    </p>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-sm border-collapse">
                    <thead>
                      <tr className="border-b border-[#0D3B28]/10 text-xs text-[#53685E]">
                        <th className="py-2.5 text-start font-semibold">
                          {isUrdu ? 'مضمون' : 'Subject'}
                        </th>
                        <th className="py-2.5 text-end font-semibold">
                          {isUrdu ? 'تھیوری' : 'Theory'}
                        </th>
                        <th className="py-2.5 text-end font-semibold">
                          {isUrdu ? 'پریکٹیکل' : 'Practical'}
                        </th>
                        <th className="py-2.5 text-end font-semibold">
                          {isUrdu ? 'کُل' : 'Max'}
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#0D3B28]/8">
                      {result.subjects.map((sub) => (
                        <tr key={sub.name}>
                          <td className="py-3 font-semibold text-[#0D2B1D]">{sub.name}</td>
                          <td className="py-3 text-end tabular-nums text-[#0D2B1D]">{sub.theory}</td>
                          <td className="py-3 text-end tabular-nums text-[#0D3B28] font-semibold">
                            {sub.practical !== undefined ? sub.practical : '—'}
                          </td>
                          <td className="py-3 text-end tabular-nums text-[#53685E]">{sub.max}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </>
            )}
          </div>
        </section>

        {/* Doorstep Document Processing Cards */}
        <section className="space-y-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0D2B1D]">
              {t.boardPage.docsTitle}
            </h2>
            <p className="text-sm sm:text-base text-[#53685E] mt-1">{t.boardPage.docsSubtitle}</p>
          </div>

          {requestedDoc && (
            <div className="p-4 rounded-2xl bg-[#0D3B28] text-[#FAF7F2] flex items-center justify-between gap-4">
              <div className="flex items-center gap-3 text-sm">
                <CheckCircle2 className="w-5 h-5 text-[#F0B43A] shrink-0" />
                <span>
                  {isUrdu
                    ? `آپ کی درخواست (${requestedDoc}) درج کر لی گئی ہے۔ تفصیلات کے لیے سوالات صفحے پر رابطہ کریں۔`
                    : `Assistance request logged for ${requestedDoc}. Need custom follow-up? Visit FAQs to attach roll details.`}
                </span>
              </div>
              <Link
                to="/faqs"
                className="px-4 py-2 rounded-full bg-[#F0B43A] text-[#0D3B28] text-xs font-bold whitespace-nowrap shrink-0"
              >
                {t.nav.faqs}
              </Link>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {DOCUMENT_SERVICES.map((doc) => {
              const Icon = doc.icon;
              const title = isUrdu ? doc.titleUr : doc.titleEn;
              return (
                <article
                  key={doc.id}
                  className="clay-card clay-card-hover p-6 flex flex-col justify-between gap-5"
                >
                  <div className="space-y-3">
                    <div className="w-12 h-12 rounded-2xl bg-[#FAF7F2] border border-[#0D3B28]/10 text-[#F26422] flex items-center justify-center">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-base font-extrabold text-[#0D2B1D]">{title}</h3>
                    <p className="text-xs text-[#53685E] leading-relaxed">
                      {isUrdu ? doc.descUr : doc.descEn}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#0D3B28]/8 space-y-3">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-extrabold text-[#0D2B1D] tabular-nums">{doc.fee}</span>
                      <span className="inline-flex items-center gap-1 text-[#53685E]">
                        <Truck className="w-3.5 h-3.5 text-[#0D3B28]" />
                        {isUrdu ? doc.etaUr : doc.etaEn}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setRequestedDoc(title)}
                      className="btn-saffron w-full py-2.5 rounded-full text-xs font-bold cursor-pointer"
                    >
                      {t.boardPage.requestDocBtn}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Latest Board Updates */}
        <section className="clay-card p-6 sm:p-8 space-y-4">
          <div className="flex items-center gap-2.5">
            <Bell className="w-5 h-5 text-[#F26422]" />
            <h2 className="text-lg font-extrabold text-[#0D2B1D]">{t.boardPage.updatesTitle}</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            {[
              {
                date: '02 Dec 2026',
                en: 'BSEK Matric Science original mark sheet distribution schedule opened for private & regular candidates.',
                ur: 'کراچی میٹرک بورڈ کی اصل مارک شیٹس کی تقسیم کا نیا شیڈول جاری کر دیا گیا ہے۔',
              },
              {
                date: '29 Nov 2026',
                en: 'BIEK HSC Part-II online paper scrutiny portal active for Pre-Medical & Pre-Engineering.',
                ur: 'انٹرمیڈیٹ پارٹ ٹو پری میڈیکل اور پری انجینئرنگ کے لیے آن لائن اسکروٹنی فارم دستیاب ہیں۔',
              },
              {
                date: '24 Nov 2026',
                en: 'FBISE & BISE Lahore migration certificate verification turnaround reduced to 4 working days.',
                ur: 'فیڈرل بورڈ اور لاہور بورڈ مائیگریشن سرٹیفکیٹ کی تصدیق اب ۴ دن میں مکمل ہو گی۔',
              },
            ].map((news, idx) => (
              <div
                key={idx}
                className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#0D3B28]/8 space-y-1.5"
              >
                <span className="text-xs font-mono font-bold text-[#F26422]">{news.date}</span>
                <p className="text-xs text-[#0D2B1D] leading-relaxed">
                  {isUrdu ? news.ur : news.en}
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};
