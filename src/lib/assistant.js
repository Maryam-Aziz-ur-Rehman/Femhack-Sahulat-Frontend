import { sahulatApi } from "../services/api";

// Keyless "Sahulat AI": a rule-based assistant (no LLM, no API key).
// It understands English, Roman Urdu and Urdu keywords and answers from LIVE Sahulat data.
const CATS = {
  plumbing: { en: "plumbers", ur: "پلمبرز", kw: ["plumb", "nalka", "nalkay", "pipe", "leak", "geyser", "tap", "washroom", "پلمبر", "نلکا", "پائپ", "لیکیج", "گیزر"] },
  electrical: { en: "electricians", ur: "الیکٹریشنز", kw: ["electric", "bijli", "wiring", "switch", "ups", "fan", "short circuit", "الیکٹر", "بجلی", "وائرنگ"] },
  ac: { en: "AC technicians", ur: "اے سی ٹیکنیشنز", kw: [" ac", "ac ", "a/c", "air con", "cooling", "gas", "اے سی"] },
  cleaning: { en: "cleaning teams", ur: "صفائی ٹیمیں", kw: ["clean", "safai", "maid", "sofa", "صفائی"] },
  doctor: { en: "doctors", ur: "ڈاکٹرز", kw: ["doctor", "dr.", "medical", "bimar", "fever", "checkup", "ڈاکٹر", "بخار", "طبیب"] },
  tutoring: { en: "tutors", ur: "ٹیوٹرز", kw: ["tutor", "teacher", "tuition", "padhai", "parhai", "ٹیوٹر", "ٹیوشن", "پڑھائی"] },
};
const has = (s, words) => words.some((w) => s.includes(w));
const L = (ur, en, uz) => (ur ? uz : en);

let cache = null;
const providers = async () => (cache ||= await sahulatApi.getProviders());

export const SUGGESTIONS = {
  en: ["Find a plumber", "How do I book?", "Track my booking", "How are providers verified?"],
  ur: ["پلمبر چاہیے", "بکنگ کیسے کریں؟", "بکنگ ٹریک کریں", "ویریفیکیشن کیسے ہوتی ہے؟"],
};

export const greeting = (ur) => ({
  text: L(ur, "Assalam-o-Alaikum! I'm Sahulat AI. I can find verified providers, show prices, explain booking and track a job. What do you need?", "السلام علیکم! میں سہولت اے آئی ہوں۔ میں تصدیق شدہ ماہرین ڈھونڈ سکتا ہوں، قیمتیں بتا سکتا ہوں، بکنگ سمجھا سکتا ہوں اور ٹریکنگ دیکھ سکتا ہوں۔ آپ کو کیا چاہیے؟"),
  chips: SUGGESTIONS[ur ? "ur" : "en"],
});

export async function answer(raw, langIsUrdu) {
  const text = raw.trim();
  const low = ` ${text.toLowerCase()} `;
  const ur = /[\u0600-\u06FF]/.test(text) || langIsUrdu;
  const chips = SUGGESTIONS[ur ? "ur" : "en"];

  // 1) tracking number
  const tn = text.match(/SH-\d{4}-\d{3,5}/i);
  if (tn) {
    try {
      const b = await sahulatApi.trackBookingPublic(tn[0]);
      if (!b) return { text: L(ur, `I couldn't find ${tn[0].toUpperCase()}. Please check the number.`, `${tn[0].toUpperCase()} نہیں ملا۔ براہِ کرم نمبر دوبارہ چیک کریں۔`), chips };
      return { text: L(ur, `${b.trackingNumber}: ${b.serviceTitle} with ${b.providerName}. Current status: ${b.status}.`, `${b.trackingNumber}: ${b.providerName} کے ساتھ ${b.serviceTitle}۔ موجودہ حالت: ${b.status}۔`), links: [{ label: L(ur, "Open live tracker", "ٹریکر کھولیں"), to: `/track/${b.trackingNumber}` }], chips };
    } catch {
      return { text: L(ur, "I can't reach the server right now. Please try again in a moment.", "سرور سے رابطہ نہیں ہو رہا۔ کچھ دیر بعد کوشش کریں۔"), chips };
    }
  }

  // 2) greetings / thanks
  if (has(low, [" hi ", " hello", " hey", "salam", "assalam", "سلام", "ہیلو"])) return greeting(ur);
  if (has(low, ["thank", "shukria", "shukriya", "جزاک", "شکریہ"])) return { text: L(ur, "You're welcome! Anything else I can help with?", "خوش آمدید! کیا اور کوئی مدد چاہیے؟"), chips };

  // 3) provider search by category
  const catKey = Object.keys(CATS).find((k) => has(low, CATS[k].kw));
  const wantsPrice = has(low, ["price", "cost", "rate", "charge", "fee", "kitna", "kitne", "قیمت", "ریٹ", "کتنا", "فیس"]);
  if (catKey) {
    try {
      const all = (await providers()).filter((p) => p.category === catKey && p.verified !== false);
      const top = [...all].sort((a, b) => b.rating - a.rating).slice(0, 3);
      if (!top.length) return { text: L(ur, `No verified ${CATS[catKey].en} are listed yet. New providers are added after admin verification.`, `ابھی کوئی تصدیق شدہ ${CATS[catKey].ur} دستیاب نہیں۔`), links: [{ label: L(ur, "Browse all providers", "تمام ماہرین"), to: "/providers" }], chips };
      const lines = top.map((p) => `• ${ur && p.nameUr ? p.nameUr : p.name} - ${p.rating.toFixed(1)}★, PKR ${p.pricePkr.toLocaleString()} ${L(ur, "per visit", "فی وزٹ")} (${p.city})`).join("\n");
      return {
        text: L(ur, `Top verified ${CATS[catKey].en}${wantsPrice ? " and their prices" : ""}:\n${lines}`, `سب سے بہتر تصدیق شدہ ${CATS[catKey].ur}:\n${lines}`),
        links: [...top.map((p) => ({ label: `${L(ur, "Book", "بک کریں")} ${p.name.split(" ")[0]}`, to: `/book/${p.id}` })), { label: L(ur, "See all", "سب دیکھیں"), to: `/providers?category=${catKey}` }],
        chips,
      };
    } catch {
      return { text: L(ur, "I couldn't load providers right now. Please try again shortly.", "ماہرین لوڈ نہیں ہو سکے۔ کچھ دیر بعد کوشش کریں۔"), chips };
    }
  }

  // 4) topics
  if (wantsPrice) return { text: L(ur, "Each provider card shows the service price per visit, and the booking page adds a small visit fee. You pay the provider after the service - there is no online payment on Sahulat.", "ہر پرووائیڈر کارڈ پر فی وزٹ قیمت لکھی ہوتی ہے اور بکنگ پیج پر وزٹ فیس شامل ہوتی ہے۔ ادائیگی سروس کے بعد پرووائیڈر کو کی جاتی ہے۔"), links: [{ label: L(ur, "Compare prices", "قیمتیں دیکھیں"), to: "/providers" }], chips };
  if (has(low, ["book", "hire", "order", "appointment", "بک", "بکنگ"]) && !has(low, ["cancel", "منسوخ"])) return { text: L(ur, "Booking takes 3 steps:\n1. Pick a verified provider.\n2. Choose date, time slot (9AM / 11AM / 2PM / 5PM) and enter your address.\n3. Confirm - you get a tracking number like SH-2026-0001.\nYou need a customer account to book.", "بکنگ کے 3 مراحل:\n۱۔ تصدیق شدہ پرووائیڈر چنیں۔\n۲۔ تاریخ، وقت (9AM / 11AM / 2PM / 5PM) اور پتہ لکھیں۔\n۳۔ کنفرم کریں - آپ کو SH-2026-0001 جیسا ٹریکنگ نمبر ملے گا۔\nبکنگ کے لیے کسٹمر اکاؤنٹ چاہیے۔"), links: [{ label: L(ur, "Choose a provider", "پرووائیڈر چنیں"), to: "/providers" }, { label: L(ur, "Create account", "اکاؤنٹ بنائیں"), to: "/register" }], chips };
  if (has(low, ["cancel", "منسوخ"])) return { text: L(ur, "You can cancel from your customer dashboard while a booking is Requested or Accepted. Once the provider is on the way, cancelling is no longer possible.", "بکنگ Requested یا Accepted ہو تو کسٹمر ڈیش بورڈ سے منسوخ کر سکتے ہیں۔ پرووائیڈر راستے میں ہو تو منسوخی ممکن نہیں۔"), links: [{ label: L(ur, "My bookings", "میری بکنگز"), to: "/dashboard/customer" }], chips };
  if (has(low, ["track", "status", "where is", "ٹریک", "کہاں"])) return { text: L(ur, "Send me your tracking number (like SH-2026-0001) and I'll check the status, or open the tracker page.", "اپنا ٹریکنگ نمبر (مثلاً SH-2026-0001) بھیجیں، میں حالت بتا دوں گا۔"), links: [{ label: L(ur, "Open tracker", "ٹریکر کھولیں"), to: "/track" }], chips };
  if (has(low, ["verif", "cnic", "trust", "safe", "legit", "تصدیق", "شناختی", "محفوظ"])) return { text: L(ur, "Every provider submits CNIC and trade credentials. The Sahulat team approves a profile before the Verified badge appears, and only approved providers are listed.", "ہر پرووائیڈر شناختی کارڈ اور مہارت کے ثبوت جمع کراتا ہے۔ سہولت ٹیم منظوری دے تو ہی ویریفائیڈ بیج لگتا ہے اور صرف منظور شدہ ماہرین نظر آتے ہیں۔"), links: [{ label: L(ur, "FAQs", "سوالات"), to: "/faqs" }], chips };
  if (has(low, ["rating", "review", "feedback", "ریٹنگ", "ریویو"])) return { text: L(ur, "After a job is Completed, open your customer dashboard and rate the provider from 1 to 5 stars with an optional comment.", "کام Completed ہونے کے بعد کسٹمر ڈیش بورڈ میں 1 سے 5 اسٹار ریٹنگ اور رائے دیں۔"), links: [{ label: L(ur, "My bookings", "میری بکنگز"), to: "/dashboard/customer" }], chips };
  if (has(low, ["become", "join", "work with", "earn", "provider account", "جوائن", "کام کرنا", "پرووائیڈر بن"])) return { text: L(ur, "To work on Sahulat, register as a Provider, choose your service role, then wait for verification. You can accept or reject requests from your dashboard.", "سہولت پر کام کرنے کے لیے پرووائیڈر کے طور پر رجسٹر کریں، اپنی سروس منتخب کریں اور ویریفیکیشن کا انتظار کریں۔ ڈیش بورڈ سے درخواستیں قبول یا مسترد کر سکتے ہیں۔"), links: [{ label: L(ur, "Become a pro", "پرو بنیں"), to: "/become-a-pro" }, { label: L(ur, "Register", "رجسٹر"), to: "/register" }], chips };
  if (has(low, ["login", "sign in", "register", "sign up", "account", "password", "لاگ", "رجسٹر", "اکاؤنٹ", "پاس ورڈ"])) return { text: L(ur, "You can sign in or create an account (Customer or Provider) from the login page.", "لاگ اِن پیج سے سائن اِن یا نیا اکاؤنٹ (کسٹمر یا پرووائیڈر) بنا سکتے ہیں۔"), links: [{ label: L(ur, "Login", "لاگ اِن"), to: "/login" }, { label: L(ur, "Register", "رجسٹر"), to: "/register" }], chips };
  if (has(low, ["city", "cities", "area", "lahore", "karachi", "islamabad", "rawalpindi", "multan", "شہر", "لاہور", "کراچی", "اسلام آباد"])) return { text: L(ur, "Sahulat serves Lahore, Karachi, Islamabad, Rawalpindi and Multan. Filter providers by city on the providers page.", "سہولت لاہور، کراچی، اسلام آباد، راولپنڈی اور ملتان میں دستیاب ہے۔"), links: [{ label: L(ur, "Browse providers", "ماہرین دیکھیں"), to: "/providers" }], chips };
  if (has(low, ["help", "support", "contact", "مدد", "رابطہ"])) return { text: L(ur, "I can help with finding providers, prices, booking, cancelling, rating and tracking. For anything else, see the FAQs.", "میں ماہرین ڈھونڈنے، قیمتوں، بکنگ، منسوخی، ریٹنگ اور ٹریکنگ میں مدد کر سکتا ہوں۔ باقی کے لیے سوالات کا صفحہ دیکھیں۔"), links: [{ label: L(ur, "FAQs", "سوالات"), to: "/faqs" }], chips };

  return { text: L(ur, "I'm not sure I understood. Try asking about a service (plumber, electrician, AC, cleaning, doctor, tutor), prices, booking, or send a tracking number.", "میں سمجھ نہیں سکا۔ کسی سروس (پلمبر، الیکٹریشن، اے سی، صفائی، ڈاکٹر، ٹیوٹر)، قیمت، بکنگ کے بارے میں پوچھیں یا ٹریکنگ نمبر بھیجیں۔"), chips };
}
