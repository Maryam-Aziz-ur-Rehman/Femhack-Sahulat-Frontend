import React, { createContext, useContext, useState } from 'react';

export type Language = 'en' | 'ur';

interface Dictionary {
  brand: string;
  nav: {
    home: string;
    providers: string;
    boardDocs: string;
    faqs: string;
    track: string;
    becomePro: string;
    about: string;
    dashboard: string;
    login: string;
    signUp: string;
    logout: string;
  };
  hero: {
    badge: string;
    headlineLine1: string;
    headlineAccent: string;
    subtitle: string;
    servicePlaceholder: string;
    cityPlaceholder: string;
    searchBtn: string;
    trust1: string;
    trust2: string;
    trust3: string;
    trust4: string;
    verifiedSeal: string;
    stepsBoxTitle: string;
    stepBox1: string;
    stepBox2: string;
    stepBox3: string;
  };
  categories: {
    title: string;
    subtitle: string;
    viewAllBtn: string;
    cleaning: string;
    plumbing: string;
    electrical: string;
    ac: string;
    doctor: string;
    tutoring: string;
  };
  providers: {
    topTitle: string;
    topSubtitle: string;
    viewAll: string;
    bookNow: string;
    viewProfile: string;
    verified: string;
    pending: string;
    perVisit: string;
    jobsDone: string;
    yrsExp: string;
    filtersTitle: string;
    allCategories: string;
    allCities: string;
    maxPrice: string;
    minRating: string;
    resetFilters: string;
    noResults: string;
    noResultsDesc: string;
  };
  howItWorks: {
    title: string;
    subtitle: string;
    step1Title: string;
    step1Desc: string;
    step2Title: string;
    step2Desc: string;
    step3Title: string;
    step3Desc: string;
    step4Title: string;
    step4Desc: string;
  };
  boardSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
  };
  banner: {
    title: string;
    subtitle: string;
    cta: string;
    askFaq: string;
  };
  portals: {
    title: string;
    subtitle: string;
    customerTitle: string;
    customerDesc: string;
    providerTitle: string;
    providerDesc: string;
    adminTitle: string;
    adminDesc: string;
    explore: string;
  };
  reviews: {
    title: string;
    subtitle: string;
  };
  booking: {
    title: string;
    subtitle: string;
    selectDate: string;
    selectTime: string;
    areaLabel: string;
    addressLabel: string;
    notesLabel: string;
    summaryTitle: string;
    serviceCharge: string;
    visitFee: string;
    totalEstimate: string;
    confirmBtn: string;
    payNote: string;
    successTitle: string;
    successDesc: string;
    trackingLabel: string;
    trackOrderBtn: string;
    goDashboardBtn: string;
  };
  tracking: {
    title: string;
    subtitle: string;
    placeholder: string;
    searchBtn: string;
    privacyNotice: string;
    serviceLabel: string;
    providerLabel: string;
    statusLabel: string;
    scheduleLabel: string;
    qrTitle: string;
    qrDesc: string;
    notFoundTitle: string;
    notFoundDesc: string;
  };
  faqs: {
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    allTopics: string;
    askTitle: string;
    askSubtitle: string;
    nameLabel: string;
    contactLabel: string;
    topicLabel: string;
    questionLabel: string;
    submitBtn: string;
    submittedTitle: string;
    submittedDesc: string;
    recentTitle: string;
  };
  boardPage: {
    title: string;
    subtitle: string;
    resultTitle: string;
    resultSubtitle: string;
    boardLabel: string;
    classLabel: string;
    rollLabel: string;
    checkBtn: string;
    docsTitle: string;
    docsSubtitle: string;
    requestDocBtn: string;
    updatesTitle: string;
  };
  dashboards: {
    customerTitle: string;
    customerSub: string;
    providerTitle: string;
    providerSub: string;
    adminTitle: string;
    adminSub: string;
    cancelBooking: string;
    acceptJob: string;
    onTheWay: string;
    startWork: string;
    completeJob: string;
    approve: string;
    reject: string;
  };
  auth: {
    loginTitle: string;
    loginSub: string;
    registerTitle: string;
    registerSub: string;
    roleLabel: string;
    customerRole: string;
    providerRole: string;
    adminRole: string;
    fullName: string;
    email: string;
    phone: string;
    city: string;
    password: string;
    signInBtn: string;
    createAccBtn: string;
    quickDemo: string;
  };
  footer: {
    tagline: string;
    cities: string;
    servicesHeading: string;
    companyHeading: string;
    supportHeading: string;
    copyright: string;
  };
}

const EN_DICT: Dictionary = {
  brand: 'Sahulat',
  nav: {
    home: 'Home',
    providers: 'Services',
    boardDocs: 'Board & Docs',
    faqs: 'FAQs',
    track: 'Track Job',
    becomePro: 'Become a Pro',
    about: 'About',
    dashboard: 'Dashboard',
    login: 'Login',
    signUp: 'Sign Up',
    logout: 'Sign Out',
  },
  hero: {
    badge: 'Pakistan’s Trusted Services & Document Assistance Marketplace',
    headlineLine1: 'Your Home,',
    headlineAccent: 'Our Responsibility',
    subtitle:
      'Book CNIC-verified plumbers, electricians, AC specialists, home doctors, tutors, and official educational document assistance across Pakistan with effortless clarity.',
    servicePlaceholder: 'Select a Service',
    cityPlaceholder: 'All Cities',
    searchBtn: 'Find Pros',
    trust1: 'Verified Professionals',
    trust2: 'Transparent Pricing',
    trust3: 'On-time Service',
    trust4: '24/7 Support',
    verifiedSeal: 'VERIFIED',
    stepsBoxTitle: 'Book in 3 Easy Steps',
    stepBox1: 'Select Service',
    stepBox2: 'Choose a Pro',
    stepBox3: 'Confirm Booking',
  },
  categories: {
    title: 'Popular Services',
    subtitle: 'Choose a household category to browse CNIC-verified professionals near you.',
    viewAllBtn: 'View All Services',
    cleaning: 'Cleaning',
    plumbing: 'Plumbing',
    electrical: 'Electrical',
    ac: 'AC Repair',
    doctor: 'Home Doctor',
    tutoring: 'Tutoring',
  },
  providers: {
    topTitle: 'Top Professionals',
    topSubtitle: 'Highly rated, background-checked specialists trusted by households across Pakistan.',
    viewAll: 'View All Experts',
    bookNow: 'Book Now',
    viewProfile: 'Profile',
    verified: 'Verified',
    pending: 'Pending Review',
    perVisit: 'From PKR',
    jobsDone: 'jobs',
    yrsExp: 'yrs exp',
    filtersTitle: 'Refine Specialists',
    allCategories: 'All Categories',
    allCities: 'All Cities',
    maxPrice: 'Maximum Rate (PKR)',
    minRating: 'Minimum Rating',
    resetFilters: 'Reset Filters',
    noResults: 'No specialists match these filters',
    noResultsDesc: 'Try widening your price limit or switching to All Cities.',
  },
  howItWorks: {
    title: 'How Sahulat Works',
    subtitle: 'Four clear steps from finding an expert to verified completion at your doorstep.',
    step1Title: 'Search Service',
    step1Desc: 'Choose the service or document help you need',
    step2Title: 'Choose a Pro',
    step2Desc: 'Compare verified profiles, ratings, and PKR rates',
    step3Title: 'Schedule Slot',
    step3Desc: 'Pick your convenient date and doorstep time window',
    step4Title: 'Get It Done',
    step4Desc: 'Track arrival live and pay directly after completion',
  },
  boardSection: {
    eyebrow: 'Inspired by BoardSahulat',
    title: 'Educational Board Results, Marks & Doorstep Document Help',
    subtitle:
      'Need Karachi BSEK/BIEK or Lahore/Federal Board results, subject-wise practical marks, scrutiny guidance, or doorstep delivery of mark sheets and certificates?',
    ctaPrimary: 'Open Board & Document Hub',
    ctaSecondary: 'Ask a Document Query',
  },
  banner: {
    title: 'Ready to Book Your Service?',
    subtitle: 'Join thousands of satisfied households across Lahore, Karachi, Islamabad, and Rawalpindi.',
    cta: 'Book Now',
    askFaq: 'View FAQs & Ask Query',
  },
  portals: {
    title: 'Manage Everything in One Place',
    subtitle: 'Purpose-built dashboards for families, verified technicians, and operations admins.',
    customerTitle: 'Customer Dashboard',
    customerDesc: 'Track bookings, inspect timelines, and manage scheduled home visits.',
    providerTitle: 'Professional Dashboard',
    providerDesc: 'Accept jobs, update en-route arrival status, and monitor completed work.',
    adminTitle: 'Admin Dashboard',
    adminDesc: 'Verify CNIC documents, approve providers, and oversee nationwide bookings.',
    explore: 'Explore Dashboard',
  },
  reviews: {
    title: 'Trusted by Pakistani Households',
    subtitle: 'Verified feedback from families in DHA, Gulberg, Clifton, and Islamabad sectors.',
  },
  booking: {
    title: 'Schedule Your Service',
    subtitle: 'Confirm your date, time window, and home address. Pay the provider directly after work completion.',
    selectDate: 'Preferred Date',
    selectTime: 'Select Time Slot',
    areaLabel: 'Sector / Neighbourhood',
    addressLabel: 'Complete Home Address',
    notesLabel: 'Job Details & Notes',
    summaryTitle: 'Booking Summary',
    serviceCharge: 'Base Service Rate',
    visitFee: 'Inspection & Visit Fee',
    totalEstimate: 'Estimated Total',
    confirmBtn: 'Confirm Service Booking',
    payNote: 'No online checkout required — settle directly upon job completion.',
    successTitle: 'Booking Confirmed!',
    successDesc: 'Your Sahulat specialist has received your request. Save your tracking code below.',
    trackingLabel: 'Tracking Number',
    trackOrderBtn: 'Track Booking Status',
    goDashboardBtn: 'Open My Bookings',
  },
  tracking: {
    title: 'Track Your Sahulat Booking',
    subtitle: 'Enter your booking code (e.g. SH-2026-0001) to view live progress without exposing private address details.',
    placeholder: 'Enter SH-2026-0001',
    searchBtn: 'Track Status',
    privacyNotice: 'Public view hides customer phone numbers and exact street addresses for family privacy.',
    serviceLabel: 'Service',
    providerLabel: 'Assigned Specialist',
    statusLabel: 'Current Status',
    scheduleLabel: 'Scheduled Window',
    qrTitle: 'Scan Tracking QR',
    qrDesc: 'Share this QR with family members to check arrival progress.',
    notFoundTitle: 'Tracking Number Not Found',
    notFoundDesc: 'Please verify the code format (e.g., SH-2026-0001) and try again.',
  },
  faqs: {
    title: 'Help Center, FAQs & Support Queries',
    subtitle: 'Find instant answers about home services, booking safety, and educational board document processing — or submit your own query below.',
    searchPlaceholder: 'Search questions (e.g. CNIC, cancel, mark sheet, scrutiny)...',
    allTopics: 'All Topics',
    askTitle: 'Still Have a Question? Ask Us Directly',
    askSubtitle: 'Send your query about home repairs, board documents, or provider verification. Our support desk replies promptly.',
    nameLabel: 'Your Full Name',
    contactLabel: 'Phone or Email',
    topicLabel: 'Query Topic',
    questionLabel: 'Write Your Query',
    submitBtn: 'Submit Query',
    submittedTitle: 'Query Received',
    submittedDesc: 'Thank you! Your query has been logged with reference',
    recentTitle: 'Recently Submitted Queries',
  },
  boardPage: {
    title: 'Board & Educational Document Sahulat',
    subtitle: 'Search Pakistani Board results, inspect subject & practical marks, track scrutiny updates, and request doorstep document assistance.',
    resultTitle: 'Quick Board Result & Practical Marks Lookup',
    resultSubtitle: 'Select your educational board, class, and roll number to check result and subject marks.',
    boardLabel: 'Educational Board',
    classLabel: 'Class / Level',
    rollLabel: 'Roll Number',
    checkBtn: 'Check Result',
    docsTitle: 'Doorstep Educational Document Services',
    docsSubtitle: 'Fast, guided assistance for mark sheets, certificates, migration letters, and online scrutiny applications.',
    requestDocBtn: 'Request Assistance',
    updatesTitle: 'Latest Board Announcements & Distribution Schedules',
  },
  dashboards: {
    customerTitle: 'My Bookings',
    customerSub: 'Track upcoming doorstep visits and inspect every stage of progress.',
    providerTitle: 'My Assigned Jobs',
    providerSub: 'Update job progress step by step so customers stay informed.',
    adminTitle: 'Marketplace Operations',
    adminSub: 'Verify specialist credentials and monitor service bookings nationwide.',
    cancelBooking: 'Cancel Booking',
    acceptJob: 'Accept Job',
    onTheWay: 'Mark On the way',
    startWork: 'Start In Progress',
    completeJob: 'Mark Completed',
    approve: 'Approve',
    reject: 'Reject',
  },
  auth: {
    loginTitle: 'Welcome back to Sahulat',
    loginSub: 'Sign in as a Customer, Verified Provider, or Platform Admin.',
    registerTitle: 'Join Sahulat Pakistan',
    registerSub: 'Create an account to book household pros or offer your trade.',
    roleLabel: 'Select Your Role',
    customerRole: 'Customer',
    providerRole: 'Provider',
    adminRole: 'Admin',
    fullName: 'Full Name',
    email: 'Email Address',
    phone: 'Mobile Number (+92)',
    city: 'City',
    password: 'Password',
    signInBtn: 'Sign In to Sahulat',
    createAccBtn: 'Create Account',
    quickDemo: 'Instant Demo Access (One-Tap Switch)',
  },
  footer: {
    tagline: 'Pakistan’s trusted on-demand home services and educational document assistance marketplace.',
    cities: 'Lahore · Karachi · Islamabad · Rawalpindi · Multan',
    servicesHeading: 'Services',
    companyHeading: 'Platform',
    supportHeading: 'Support',
    copyright: '© 2026 Sahulat Platform Pakistan. All rights reserved.',
  },
};

const UR_DICT: Dictionary = {
  brand: 'سہولت',
  nav: {
    home: 'ہوم',
    providers: 'سروسز',
    boardDocs: 'بورڈ و دستاویزات',
    faqs: 'سوالات',
    track: 'ٹریک کریں',
    becomePro: 'ماہر بنیں',
    about: 'ہمارے بارے میں',
    dashboard: 'ڈیش بورڈ',
    login: 'لاگ ان',
    signUp: 'رجسٹر',
    logout: 'لاگ آؤٹ',
  },
  hero: {
    badge: 'پاکستان کا قابلِ اعتماد گھریلو سروسز اور دستاویزات پلیٹ فارم',
    headlineLine1: 'آپ کا گھر،',
    headlineAccent: 'ہماری ذمہ داری',
    subtitle:
      'لاہور، کراچی، اسلام آباد اور راولپنڈی میں تصدیق شدہ پلمبر، الیکٹریشن، اے سی ماہر، ڈاکٹر، ٹیوٹر اور تعلیمی بورڈ دستاویزات کی سہولت گھر بیٹھے حاصل کریں۔',
    servicePlaceholder: 'سروس منتخب کریں',
    cityPlaceholder: 'تمام شہر',
    searchBtn: 'ماہر تلاش کریں',
    trust1: 'تصدیق شدہ ماہرین',
    trust2: 'شفاف اور واضح ریٹ',
    trust3: 'وقت کی پابندی',
    trust4: '۲۴ گھنٹے معاونت',
    verifiedSeal: 'تصدیق شدہ',
    stepsBoxTitle: '۳ آسان مراحل میں بکنگ',
    stepBox1: 'سروس منتخب کریں',
    stepBox2: 'ماہر کا انتخاب کریں',
    stepBox3: 'بکنگ کنفرم کریں',
  },
  categories: {
    title: 'مقبول خدمات',
    subtitle: 'اپنے علاقے کے شناختی کارڈ سے تصدیق شدہ ماہرین دیکھنے کے لیے سروس منتخب کریں۔',
    viewAllBtn: 'تمام سروسز دیکھیں',
    cleaning: 'صفائی',
    plumbing: 'پلمبنگ',
    electrical: 'الیکٹریکل',
    ac: 'اے سی مرمت',
    doctor: 'گھر پر ڈاکٹر',
    tutoring: 'ٹیوشن',
  },
  providers: {
    topTitle: 'بہترین پروفیشنلز',
    topSubtitle: 'پاکستان بھر کے خاندانوں کی جانب سے سب سے زیادہ پسند کیے جانے والے ماہرین۔',
    viewAll: 'تمام ماہرین دیکھیں',
    bookNow: 'بُک کریں',
    viewProfile: 'پروفائل',
    verified: 'تصدیق شدہ',
    pending: 'تصدیق باقی',
    perVisit: 'آغاز از روپے',
    jobsDone: 'کام مکمل',
    yrsExp: 'سال تجربہ',
    filtersTitle: 'ماہرین فلٹر کریں',
    allCategories: 'تمام سروسز',
    allCities: 'تمام شہر',
    maxPrice: 'زیادہ سے زیادہ فیس (روپے)',
    minRating: 'کم از کم ریٹنگ',
    resetFilters: 'فلٹر صاف کریں',
    noResults: 'اس فلٹر کے مطابق کوئی ماہر نہیں ملا',
    noResultsDesc: 'براہ کرم فیس کی حد بڑھائیں یا تمام شہر منتخب کریں۔',
  },
  howItWorks: {
    title: 'سہولت کیسے کام کرتا ہے',
    subtitle: 'تلاش سے لے کر کام مکمل ہونے تک چار آسان اور شفاف مراحل۔',
    step1Title: 'سروس تلاش کریں',
    step1Desc: 'اپنی ضرورت کے مطابق سروس یا دستاویز منتخب کریں',
    step2Title: 'ماہر منتخب کریں',
    step2Desc: 'تصدیق شدہ پروفائل، ریٹنگ اور فیس کا موازنہ کریں',
    step3Title: 'وقت طے کریں',
    step3Desc: 'تاریخ اور گھر کا آسان ٹائم سلاٹ منتخب کریں',
    step4Title: 'کام مکمل کروائیں',
    step4Desc: 'لائیو اسٹیٹس ٹریک کریں اور کام کے بعد ادائیگی کریں',
  },
  boardSection: {
    eyebrow: 'بورڈ سہولت طرز کی خدمات',
    title: 'تعلیمی بورڈ رزلٹ، پریکٹیکل نمبر اور دستاویزات کی ہوم ڈیلیوری',
    subtitle:
      'کراچی میٹرک و انٹر بورڈ، لاہور یا فیڈرل بورڈ کے نتائج، مضمون وار نمبر، اسکروٹنی رہنمائی اور مارک شیٹ یا سرٹیفکیٹ گھر بیٹھے حاصل کریں۔',
    ctaPrimary: 'بورڈ و دستاویزات پورٹل کھولیں',
    ctaSecondary: 'دستاویز سے متعلق سوال پوچھیں',
  },
  banner: {
    title: 'کیا آپ اپنی سروس بُک کرنے کے لیے تیار ہیں؟',
    subtitle: 'لاہور، کراچی، اسلام آباد اور راولپنڈی کے ہزاروں مطمئن خاندانوں میں شامل ہوں۔',
    cta: 'ابھی بُک کریں',
    askFaq: 'سوالات و جوابات دیکھیں',
  },
  portals: {
    title: 'سب کچھ ایک جگہ پر منظم کریں',
    subtitle: 'صارفین، تصدیق شدہ ماہرین اور ایڈمن کے لیے الگ اور آسان ڈیش بورڈز۔',
    customerTitle: 'کسٹمر ڈیش بورڈ',
    customerDesc: 'اپنی بکنگز دیکھیں، لائیو ٹائم لائن چیک کریں اور وزٹ منظم کریں۔',
    providerTitle: 'پروفیشنل ڈیش بورڈ',
    providerDesc: 'نئے کام قبول کریں، آمد کا اسٹیٹس اپ ڈیٹ کریں اور کام مکمل کریں۔',
    adminTitle: 'ایڈمن ڈیش بورڈ',
    adminDesc: 'شناختی کارڈ کی تصدیق کریں، ماہرین منظور کریں اور تمام بکنگز دیکھیں۔',
    explore: 'ڈیش بورڈ کھولیں',
  },
  reviews: {
    title: 'پاکستانی خاندانوں کا اعتماد',
    subtitle: 'ڈی ایچ اے، گلبرگ، کلفٹن اور اسلام آباد کے صارفین کے حقیقی تاثرات۔',
  },
  booking: {
    title: 'سروس بُک کریں',
    subtitle: 'تاریخ، وقت اور پتہ درج کریں۔ ادائیگی کام مکمل ہونے کے بعد براہِ راست کریں۔',
    selectDate: 'تاریخ منتخب کریں',
    selectTime: 'وقت کا انتخاب',
    areaLabel: 'سیکٹر / محلہ',
    addressLabel: 'گھر کا مکمل پتہ',
    notesLabel: 'کام کی تفصیل',
    summaryTitle: 'بکنگ کا خلاصہ',
    serviceCharge: 'سروس چارجز',
    visitFee: 'وزٹ اور معائنہ فیس',
    totalEstimate: 'متوقع کُل رقم',
    confirmBtn: 'بکنگ کنفرم کریں',
    payNote: 'آن لائن ادائیگی کی ضرورت نہیں — کام کے بعد براہِ راست ادائیگی کریں۔',
    successTitle: 'بکنگ کنفرم ہو گئی!',
    successDesc: 'آپ کی درخواست ماہر تک پہنچ گئی ہے۔ اپنا ٹریکنگ نمبر محفوظ کر لیں۔',
    trackingLabel: 'ٹریکنگ نمبر',
    trackOrderBtn: 'اسٹیٹس ٹریک کریں',
    goDashboardBtn: 'میری بکنگز دیکھیں',
  },
  tracking: {
    title: 'اپنی سہولت بکنگ ٹریک کریں',
    subtitle: 'لائیو اسٹیٹس دیکھنے کے لیے ٹریکنگ کوڈ (مثلاً SH-2026-0001) درج کریں۔',
    placeholder: 'SH-2026-0001 درج کریں',
    searchBtn: 'اسٹیٹس دیکھیں',
    privacyNotice: 'خاندان کی پرائیویسی کے لیے عوامی صفحے پر فون نمبر اور گھر کا پتہ پوشیدہ رکھا جاتا ہے۔',
    serviceLabel: 'سروس',
    providerLabel: 'مقرر کردہ ماہر',
    statusLabel: 'موجودہ اسٹیٹس',
    scheduleLabel: 'مقررہ وقت',
    qrTitle: 'ٹریکنگ کیو آر کوڈ',
    qrDesc: 'گھر کے دیگر افراد کے ساتھ اسٹیٹس دیکھنے کے لیے اسکین کریں۔',
    notFoundTitle: 'ٹریکنگ نمبر نہیں ملا',
    notFoundDesc: 'براہ کرم کوڈ چیک کریں (مثلاً SH-2026-0001) اور دوبارہ کوشش کریں۔',
  },
  faqs: {
    title: 'ہیلپ سینٹر، سوالات اور سپورٹ',
    subtitle: 'گھریلو سروسز، بکنگ کی حفاظت اور تعلیمی بورڈ دستاویزات سے متعلق جوابات دیکھیں یا اپنا سوال بھیجیں۔',
    searchPlaceholder: 'سوال تلاش کریں (مثلاً شناختی کارڈ، منسوخی، مارک شیٹ)۔۔۔',
    allTopics: 'تمام موضوعات',
    askTitle: 'کوئی سوال پوچھنا ہے؟ براہِ راست پوچھیں',
    askSubtitle: 'گھریلو مرمت، بورڈ دستاویزات یا تصدیق سے متعلق اپنا سوال لکھیں۔ ہماری ٹیم جلد جواب دے گی۔',
    nameLabel: 'آپ کا مکمل نام',
    contactLabel: 'فون یا ای میل',
    topicLabel: 'سوال کا موضوع',
    questionLabel: 'اپنا سوال لکھیں',
    submitBtn: 'سوال بھیجیں',
    submittedTitle: 'آپ کا سوال موصول ہو گیا',
    submittedDesc: 'شکریہ! آپ کا سوال درج کر لیا گیا ہے، حوالہ نمبر:',
    recentTitle: 'حال ہی میں پوچھے گئے سوالات',
  },
  boardPage: {
    title: 'تعلیمی بورڈ رزلٹ اور دستاویزات سہولت',
    subtitle: 'پاکستانی تعلیمی بورڈز کے نتائج، مضمون اور پریکٹیکل نمبر چیک کریں اور گھر بیٹھے دستاویزات منگوائیں۔',
    resultTitle: 'فوری بورڈ رزلٹ اور پریکٹیکل مارکس چیک کریں',
    resultSubtitle: 'اپنا بورڈ، کلاس اور رول نمبر درج کر کے فوری نتیجہ اور مضمون وار نمبر دیکھیں۔',
    boardLabel: 'تعلیمی بورڈ',
    classLabel: 'کلاس / درجہ',
    rollLabel: 'رول نمبر',
    checkBtn: 'رزلٹ دیکھیں',
    docsTitle: 'گھر بیٹھے تعلیمی دستاویزات کی سہولت',
    docsSubtitle: 'مارک شیٹ، پکا سرٹیفکیٹ، کریکٹر سرٹیفکیٹ، مائیگریشن اور اسکروٹنی کی تیز رہنمائی۔',
    requestDocBtn: 'مدد حاصل کریں',
    updatesTitle: 'تازہ ترین بورڈ اعلانات اور شیڈول',
  },
  dashboards: {
    customerTitle: 'میری بکنگز',
    customerSub: 'اپنی بکنگز اور ہر مرحلے کی پیش رفت دیکھیں۔',
    providerTitle: 'میرے مقرر کردہ کام',
    providerSub: 'صارف کو باخبر رکھنے کے لیے کام کا اسٹیٹس اپ ڈیٹ کریں۔',
    adminTitle: 'پلیٹ فارم انتظامات',
    adminSub: 'ماہرین کی تصدیق اور ملک بھر کی بکنگز کی نگرانی کریں۔',
    cancelBooking: 'بکنگ منسوخ کریں',
    acceptJob: 'کام قبول کریں',
    onTheWay: 'راستے میں ہوں',
    startWork: 'کام شروع کریں',
    completeJob: 'کام مکمل ہو گیا',
    approve: 'منظور کریں',
    reject: 'مسترد کریں',
  },
  auth: {
    loginTitle: 'سہولت میں خوش آمدید',
    loginSub: 'کسٹمر، سروس پرووائیڈر یا ایڈمن کے طور پر سائن ان کریں۔',
    registerTitle: 'سہولت پاکستان میں شامل ہوں',
    registerSub: 'گھریلو سروسز بُک کرنے یا اپنی مہارت پیش کرنے کے لیے اکاؤنٹ بنائیں۔',
    roleLabel: 'اپنا کردار منتخب کریں',
    customerRole: 'کسٹمر',
    providerRole: 'پرووائیڈر',
    adminRole: 'ایڈمن',
    fullName: 'مکمل نام',
    email: 'ای میل ایڈریس',
    phone: 'موبائل نمبر (+92)',
    city: 'شہر',
    password: 'پاس ورڈ',
    signInBtn: 'سائن ان کریں',
    createAccBtn: 'اکاؤنٹ بنائیں',
    quickDemo: 'فوری ڈیمو لاگ ان',
  },
  footer: {
    tagline: 'پاکستان بھر میں تصدیق شدہ گھریلو سروسز اور تعلیمی دستاویزات کا قابلِ اعتماد پلیٹ فارم۔',
    cities: 'لاہور · کراچی · اسلام آباد · راولپنڈی · ملتان',
    servicesHeading: 'سروسز',
    companyHeading: 'پلیٹ فارم',
    supportHeading: 'معاونت',
    copyright: '© 2026 سہولت پلیٹ فارم پاکستان۔ جملہ حقوق محفوظ ہیں۔',
  },
};

interface LanguageContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
  t: Dictionary;
  isUrdu: boolean;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Language>(() => {
    const saved = localStorage.getItem('sahulat_lang');
    return saved === 'ur' ? 'ur' : 'en';
  });

  const setLang = (next: Language) => {
    setLangState(next);
    localStorage.setItem('sahulat_lang', next);
  };

  const toggleLang = () => setLang(lang === 'en' ? 'ur' : 'en');
  const t = lang === 'ur' ? UR_DICT : EN_DICT;

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang, t, isUrdu: lang === 'ur' }}>
      <div dir={lang === 'ur' ? 'rtl' : 'ltr'} className={lang === 'ur' ? 'font-urdu' : ''}>
        {children}
      </div>
    </LanguageContext.Provider>
  );
};

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
  return ctx;
}
