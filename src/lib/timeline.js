
import { isTechfixer, techfixerTimeline, techfixerHasContent } from "./techfixer-offer";
import { isZawyati, zawyatiTimeline, zawyatiHasContent } from "./zawyati-offer";
import { isZawyatiGrowth, zawyatiGrowthTimeline, ZAWYATI_GROWTH_DURATION } from "./zawyati-growth-offer";
import { isBlogReview, blogReviewTimeline, blogReviewDuration } from "./blog-review-offer";
import { isHealthFirst, healthFirstTimeline, HEALTH_FIRST_DURATION } from "./health-first-offer";
import { currentBloggerCountFromName } from "./public-offers";
import { isModarresi } from "./modarresi-branding";

// ══════════════════ Project process timeline ══════════════════
// Single source of truth for both the admin's and the client's timeline view
// — the client now sees the exact same steps as the admin, 1:1, so a step
// marked done on the admin side shows as done on the client's dashboard too.
// `projects.timeline_step` stores a step KEY (text), not a number — packages
// with a mobile app have extra steps that packages without one don't, so a
// fixed step count doesn't fit every tier.

function packageTier(packageName) {
  const full = (packageName || "").trim();
  if (isTechfixer(full)) return "techfixer";
  // Blogger is checked against the WHOLE stored name (title + "|" + tagline):
  // the two Blogger tiers are titled "الباقة الأساسية" / "الباقة الاحترافية"
  // like the generic ladder, and only their tagline carries the word
  // "Blogger". Matching the title alone would file them under the wrong
  // tier and hand them the platform timeline instead of the blog one.
  if (/بلوجر|blogger/i.test(full)) return "blogger";
  // LINK: matched by name, not price — the settlement applied at signing
  // lowers package_price from 9,900 to 7,300, so price can't identify it.
  if (isModarresi(full)) return "link";
  // Article packages ("باقة 30 مقالًا" …) are a content service sold to a
  // client whose blog already exists — a different production process from
  // building one, so they get their own step list below. Checked AFTER
  // blogger on purpose: a blogger package name never contains "مقال", but
  // if one ever does, the blog build must still win.
  if (/مقال/.test(full)) return "articles";
  // Editing course: "حصة"/"حصص" appear in every course package name and in
  // no other service's. Keep in sync with detectServiceType() in the funnel.
  if (/حصة|حصص/.test(full)) return "course";
  const name = full.split("|")[0].trim();
  if (name.includes("الاحترافية")) return "professional";
  if (name.includes("المتميزة")) return "premium";
  return "economic"; // no mobile app in this tier
}

// Pharmacy (Urs) packages share the word "الاحترافية" with the generic
// top-tier package name above (7500 SAR) — name text alone can't tell them
// apart, since both are literally "الباقة الاحترافية". Price does: pharmacy
// packages are always 10000/15000/20000, a set that never overlaps with any
// generic package price. Keep in sync with PHARMACY_STAGE_PRICES in
// packageStages.js — same three prices, same reasoning.
function pharmacyTier(packagePrice) {
  const price = Number(packagePrice);
  if (price === 10000) return "pharmacy_professional";
  if (price === 15000) return "pharmacy_premium";
  if (price === 20000) return "pharmacy_diamond";
  return null;
}

// Every possible step, in order (10-step process; economic tier skips the
// two app-only steps below since it has no mobile app).
// `tiers` restricts a step to specific package tiers (omit = all tiers).
const STEPS = [
  {
    key: "contract_payment",
    title: "العقد والدفعة الأولى",
    desc: "توقيع العقد وتأكيد استلام الدفعة الأولى.",
  },
  {
    key: "data_collection",
    title: "جمع بيانات المشروع",
    desc: "إرسال نموذج البيانات المطلوبة، واستلام البيانات اللازمة من صاحب المشروع.",
  },
  {
    key: "requirements_review",
    title: "مراجعة المتطلبات",
    desc: "مراجعة البيانات وتحديد نطاق التنفيذ حسب الباقة المختارة.",
  },
  {
    key: "identity_structure",
    title: "تجهيز الهوية والهيكل",
    desc: "إعداد الشكل العام، الصفحات الأساسية، وهيكل المنصة.",
  },
  {
    key: "platform_execution",
    title: "تنفيذ المنصة",
    desc: "بناء المنصة وتنفيذ الخصائص الأساسية المتفق عليها.",
  },
  {
    key: "integrations_setup",
    title: "الربط والإعدادات",
    desc: "ربط الدومين، بوابة الدفع، الإيميلات، والخدمات اللازمة.",
  },
  {
    key: "initial_preview_approval",
    title: "المعاينة الأولية والاعتماد",
    desc: "تجهيز نسخة أولية من المنصة واعتماد الشكل العام قبل النشر.",
  },
  // ── App-only steps (packages with a mobile app only) ──
  {
    key: "app_prep",
    tiers: ["premium", "professional"],
    title: "تجهيز التطبيق",
    desc: "تجهيز تطبيق الجوال حسب نوع الباقة: WebView أو Native.",
  },
  {
    key: "app_testing_stores",
    tiers: ["premium", "professional"],
    title: "الاختبار ومراجعة المتاجر",
    desc: "اختبار التطبيق، وتجهيزه للمراجعة على Google Play وApp Store.",
  },
  {
    key: "delivery_support",
    title: "التسليم والدعم الفني",
    desc: "تسليم المشروع وتفعيل فترة الدعم الفني.",
  },
];

// Blogger is a completely different production process from the platform
// packages above (no app, no data collection form, but a real content
// requirement before AdSense will even consider the blog) — so it gets its
// own step list entirely rather than reusing/filtering STEPS. Kept in the
// same shape ({ key, title, desc }) so getAdminTimeline/getClientTimeline
// and the admin's step-navigation logic don't need to know the difference.
const BLOGGER_STEPS = [
  {
    // Same key as the generic STEPS' first step ("contract_payment") on
    // purpose — it's the DB default for projects.timeline_step, so a newly
    // created blogger project lands on a step that actually exists in this
    // list instead of falling off it (indexOf === -1, which made the admin
    // view show the project as already completed). Same reasoning as
    // PHARMACY_STEPS below.
    key: "contract_payment",
    title: "العقد والدفعة الأولى",
    desc: "توقيع العقد وتأكيد استلام الدفعة الأولى.",
  },
  {
    key: "blog_data_collection",
    title: "جمع بيانات المدونة",
    desc: "استلام اسم المدونة، المجال، والمحتوى المبدئي من صاحب المشروع.",
  },
  {
    key: "blog_creation_domain",
    title: "إنشاء المدونة وربط الدومين",
    desc: "إنشاء المدونة على Blogger وربط الدومين الخاص بها.",
  },
  {
    key: "blog_template_structure",
    title: "تصميم القالب وهيكلة الأقسام",
    desc: "تخصيص قالب احترافي متجاوب، وترتيب التصنيفات والأقسام.",
  },
  {
    key: "blog_mandatory_pages_seo",
    title: "إعداد الصفحات الإلزامية والسيو",
    desc: "صفحات من نحن وسياسة الخصوصية واتصل بنا، مع تحسين السيو الأساسي.",
  },
  // From here on, Kareem's own obligation is already fully discharged (see
  // blog_delivery_articles below) — the remaining two steps are the client's
  // own work plus optional free follow-up, tracked here purely for
  // visibility and explicitly NOT tied to any remaining payment.
  {
    key: "blog_delivery_articles",
    title: "تسليم المدونة والمقالات التأسيسية",
    desc: "تسليم المدونة كاملة جاهزة + نشر 5 مقالات من فريقنا، خلال 5 أيام عمل. هنا يُستحق باقي قيمة الباقة، ويُعتبر تنفيذنا مكتمل.",
  },
  {
    key: "blog_remaining_content",
    title: "نشر باقي المحتوى (45 مقالًا)",
    desc: "مسؤولية صاحب المشروع بالكامل، بالتدريج وليس دفعة واحدة.",
  },
  {
    key: "blog_adsense_submission",
    title: "التقديم لجوجل أدسنس",
    desc: "بعد اكتمال نشر الـ50 مقالًا، متابعة اختيارية من فريقنا مجانًا.",
  },
];

// Pharmacy (Urs) production process — the client's own 8-phase breakdown,
// with "العقد والدفعة الأولى" prepended (same key as the generic STEPS'
// first step, "contract_payment", so a project sitting on that step keeps
// working with zero data migration) and the mobile-app step tier-gated:
// professional (10000) ships no app, premium (15000) ships a phone app,
// diamond (20000) additionally ships Mac/Windows/iPad apps.
const PHARMACY_STEPS = [
  {
    key: "contract_payment",
    title: "العقد والدفعة الأولى",
    desc: "توقيع العقد وتأكيد استلام الدفعة الأولى.",
  },
  {
    key: "pharmacy_analysis_design",
    title: "التحليل والتصميم",
    desc: "تصميم قاعدة البيانات وهيكلة النظام وواجهات الاستخدام الأساسية.",
  },
  {
    key: "pharmacy_roles_permissions",
    title: "صلاحيات المستخدمين والأدوار",
    desc: "بناء نظام صلاحيات المستخدمين المتعددة حسب الدور.",
  },
  {
    key: "pharmacy_pos",
    title: "نظام الكاشير",
    desc: "بناء الكاشير لإتمام عمليات البيع.",
  },
  {
    key: "pharmacy_inventory_branches",
    title: "إدارة الأصناف والمخزون والفروع",
    desc: "إدارة الأصناف والمخزون والفروع، شامل الجرد وتواريخ الصلاحية.",
  },
  {
    key: "pharmacy_stock_alerts",
    title: "تنبيهات النفاد وقرب انتهاء الصلاحية",
    desc: "تنبيهات تلقائية عند نفاد الأصناف أو قرب انتهاء صلاحيتها.",
  },
  {
    key: "pharmacy_qr_invoicing",
    title: "الفواتير الإلكترونية QR",
    desc: "بناء نظام الفواتير الإلكترونية QR.",
  },
  {
    key: "pharmacy_purchasing_suppliers",
    title: "إدارة المشتريات والموردين",
    desc: "إدارة المشتريات والموردين والمرتجعات.",
  },
  {
    key: "pharmacy_app_prep",
    tiers: ["pharmacy_premium", "pharmacy_diamond"],
    title: "تجهيز التطبيق",
    desc: "تجهيز تطبيق الجوال للباقة المميزة، أو تطبيقات Mac وWindows وiPad للباقة الماسية.",
  },
  {
    key: "pharmacy_dashboard_testing_delivery",
    title: "لوحة الإدارة والاختبار والتسليم",
    desc: "لوحة الإدارة الشاملة والمحاسبة، الاختبار الشامل، وتسليم المشروع مع تفعيل فترة الدعم الفني.",
  },
];

// LINK (منصة LINK السعودية) — the client's own 8-phase plan: month one
// builds the web platform (phases 1–4), month two the native iPhone and
// Android apps (phases 5–8). First key is "contract_payment", the DB default
// for projects.timeline_step — same reasoning as PHARMACY_STEPS above.
const LINK_STEPS = [
  {
    key: "contract_payment",
    title: "العقد والدفعة الأولى",
    desc: "توقيع العقد وتأكيد استلام الدفعة الأولى.",
  },
  {
    key: "link_analysis_design",
    title: "التحليل والتصميم والتأسيس",
    desc: "اعتماد المتطلبات، تصميم تجربة المستخدم والواجهات، تجهيز قاعدة البيانات والهيكل التقني، والحسابات والصلاحيات.",
  },
  {
    key: "link_core_system",
    title: "بناء النظام الأساسي",
    desc: "تسجيل المعلمين والطلاب وأولياء الأمور، ملفات المستخدمين، رفع بيانات ومؤهلات المعلمين، ونظام مراجعة واعتماد الحسابات.",
  },
  {
    key: "link_main_features",
    title: "وظائف المنصة الرئيسية",
    desc: "البحث المتقدم والفلاتر، الموقع والأحياء، المفضلة، طلبات التواصل، الشات، التقييمات والبلاغات.",
  },
  {
    key: "link_admin_payments_launch",
    title: "الإدارة والدفع وإطلاق منصة الويب",
    desc: "لوحة الإدارة، الاشتراكات والدفع، الإشعارات، الأمان والصلاحيات، الاختبارات النهائية، إصلاح الأخطاء ونشر المنصة.",
  },
  {
    key: "link_apps_foundation",
    title: "تأسيس التطبيقات وربطها بالمنصة",
    desc: "إنشاء تطبيقي iPhone وAndroid وربطهما بنفس الحسابات وقاعدة البيانات والخدمات الخاصة بمنصة مُدرسي.",
  },
  {
    key: "link_apps_ux",
    title: "تجربة المستخدم على الهاتف",
    desc: "التسجيل والدخول، الملفات الشخصية، البحث والفلاتر، الموقع عبر GPS، المفضلة وطلبات التواصل.",
  },
  {
    key: "link_apps_advanced",
    title: "استكمال الوظائف المتقدمة",
    desc: "الشات الفوري، رفع الصور، الإشعارات، التقييمات والبلاغات، الاشتراكات والدفع.",
  },
  {
    key: "link_apps_testing_release",
    title: "الاختبار والنشر",
    desc: "اختبار التطبيقين على iPhone وAndroid، تحسين الأداء، إصلاح الأخطاء، ونشر النسخ النهائية على App Store وGoogle Play.",
  },
];

// Article packages (كتابة ونشر المقالات) — publishing-only process on a blog
// that already exists: no build, no data collection, no handover. The two
// payment checkpoints are real steps here (rather than bookkeeping alongside
// the timeline) because on a pure content retainer they ARE the milestones
// the client tracks. First key is "contract_payment", the DB default for
// projects.timeline_step — same reasoning as BLOGGER_STEPS and
// PHARMACY_STEPS above.
const ARTICLES_STEPS = [
  {
    key: "contract_payment",
    title: "العقد والدفعة الأولى",
    desc: "توقيع العقد وتأكيد استلام الدفعة الأولى (المقدم).",
  },
  {
    key: "articles_plan",
    title: "إعداد خطة المواضيع والكلمات المفتاحية",
    desc: "تحديد مواضيع المقالات وزواياها وكلماتها المفتاحية، بما يمنع تكرار المحتوى ويستوفي معايير Google.",
  },
  {
    key: "articles_publishing",
    title: "بدء النشر (مقال يوميًا)",
    desc: "نشر مقال واحد يوميًا على المدونة — إيقاع مقصود لحماية تقييم المدونة لدى محركات البحث.",
  },
  {
    key: "articles_second_payment",
    title: "الدفعة الثانية ومواصلة النشر",
    desc: "استحقاق الدفعة الثانية عند بلوغ عدد المقالات المتفق عليه، ومواصلة النشر بنفس الإيقاع.",
  },
  {
    key: "articles_third_payment",
    title: "الدفعة الثالثة ومواصلة النشر",
    desc: "استحقاق الدفعة الثالثة عند بلوغ عدد المقالات المتفق عليه، ومواصلة النشر حتى اكتمال الباقة.",
  },
  {
    key: "articles_completed",
    title: "اكتمال نشر مقالات الباقة",
    desc: "اكتمال نشر كامل عدد مقالات الباقة على المدونة، ويُعتبر تنفيذنا مكتملًا.",
  },
];

// The 650 package is paid over TWO instalments, not three — so it simply
// doesn't have a third-payment step. Keep this price in sync with
// PACKAGE_STAGE_AMOUNTS in lib/packageStages.js.
const ARTICLES_TWO_PAYMENT_PRICES = new Set([650]);

// Editing course (كورس مونتاج احترافي) — teaching, not building. Both tiers
// pay in three instalments, so both share these six steps; the 15-session
// tier only re-words the last two (see COURSE_MASTERY_STEPS below), same
// key-preserving trick as BLOGGER_FULL_CONTENT_STEPS. First key is
// "contract_payment", the DB default for projects.timeline_step.
const COURSE_STEPS = [
  {
    key: "contract_payment",
    title: "العقد والدفعة الأولى",
    desc: "توقيع العقد وتأكيد استلام الدفعة الأولى (المقدم).",
  },
  {
    key: "course_plan",
    title: "تحديد المستوى وجدولة الحصص",
    desc: "تقييم مستوى المتدرب الحالي والاتفاق على مواعيد الحصص بما يناسب الطرفين.",
  },
  {
    key: "course_foundation",
    title: "بدء حصص التأسيس",
    desc: "حصص مباشرة فردية على Adobe Premiere Pro، مدة كل حصة ساعة كاملة، مع خامات للتطبيق وتسجيل يبقى مع المتدرب.",
  },
  {
    key: "course_second_payment",
    title: "الدفعة الثانية ومواصلة التدريب",
    desc: "استحقاق الدفعة الثانية عند بلوغ عدد الحصص المتفق عليه، ومواصلة التدريب.",
  },
  {
    key: "course_third_payment",
    title: "الدفعة الثالثة واستكمال الحصص",
    desc: "استحقاق الدفعة الثالثة عند بلوغ عدد الحصص المتفق عليه، واستكمال باقي حصص الباقة.",
  },
  {
    key: "course_completed",
    title: "إنهاء الكورس وتسليم الشهادة",
    desc: "اجتياز كامل حصص الباقة وتسليم شهادة الإتمام من Kareem Pro.",
  },
];

// The 900 tier adds five advanced sessions and a graduation project, so its
// last two steps mean something different. Same KEYS, different wording.
const COURSE_MASTERY_PRICES = new Set([900]);
const COURSE_MASTERY_STEPS = {
  course_third_payment: {
    title: "الدفعة الثالثة وحصص الإتقان",
    desc: "استحقاق الدفعة الثالثة عند الحصة العاشرة، وبدء حصص الإتقان المتقدم في أفترإفكت وبريمير.",
  },
  course_completed: {
    title: "المشروع النهائي وتسليم الشهادة",
    desc: "إنجاز مشروع التخرج بإشراف مباشر، ومراجعة وتقييم الأعمال، وتسليم شهادة الإتمام من Kareem Pro.",
  },
};

// ── Blogger "full content" tier ──
// The 1,300 package includes all 50 articles written and published by us, so
// the two content steps below mean something different than they do on the
// 750 package (where we write 5 and the client publishes the other 45). Same
// step KEYS on purpose — only the wording changes — so a project can never
// land on a step that doesn't exist in its own list. Keep this price in sync
// with BLOGGER_FULL_CONTENT_PRICES in portal/OnboardingFunnel.js and
// lib/packageStages.js.
const BLOGGER_FULL_CONTENT_PRICES = new Set([1300]);
const BLOGGER_FULL_CONTENT_STEPS = {
  blog_delivery_articles: {
    title: "تسليم المدونة وبدء نشر المقالات",
    desc: "تسليم المدونة كاملة جاهزة خلال 5 أيام عمل، ويبدأ فريقنا في كتابة ونشر المقالات.",
  },
  blog_remaining_content: {
    title: "نشر المحتوى الكامل (50 مقالًا)",
    desc: "كتابة ونشر الـ50 مقالًا من فريقنا خلال 30 يوم عمل، بشكل تدريجي ومتباعد زمنيًا لضمان أعلى فرص القبول من Google. باكتمالها يُستحق باقي قيمة الباقة ويُعتبر تنفيذنا مكتمل.",
  },
};

// Full breakdown for the admin, adapted to the project's package.
export function getAdminTimeline(packageName, packagePrice) {
  if (isZawyatiGrowth(packageName)) return zawyatiGrowthTimeline();
  if (isHealthFirst(packageName)) return healthFirstTimeline();
  if (isBlogReview(packageName)) return blogReviewTimeline(packageName);
  if (isZawyati(packageName)) return zawyatiTimeline(packageName);
  if (isTechfixer(packageName)) return techfixerTimeline(packageName);
  const pTier = pharmacyTier(packagePrice);
  if (pTier) return PHARMACY_STEPS.filter((s) => !s.tiers || s.tiers.includes(pTier));
  const tier = packageTier(packageName);
  if (tier === "link") return LINK_STEPS;
  if (tier === "course") {
    if (!COURSE_MASTERY_PRICES.has(Number(packagePrice))) return COURSE_STEPS;
    return COURSE_STEPS.map((s) =>
      COURSE_MASTERY_STEPS[s.key] ? { ...s, ...COURSE_MASTERY_STEPS[s.key] } : s
    );
  }
  if (tier === "articles") {
    if (ARTICLES_TWO_PAYMENT_PRICES.has(Number(packagePrice)))
      return ARTICLES_STEPS.filter((s) => s.key !== "articles_third_payment");
    return ARTICLES_STEPS;
  }
  if (tier === "blogger") {
    const count = currentBloggerCountFromName(packageName);
    if (count) return BLOGGER_STEPS.filter(s => !['blog_remaining_content', 'blog_adsense_submission'].includes(s.key)).map(s =>
      s.key === 'blog_delivery_articles' ? { ...s, title: `نشر محتوى الباقة (${count} ${count <= 10 ? 'مقالات' : 'مقال'})`, desc: `كتابة ونشر ${count} ${count <= 10 ? 'مقالات' : 'مقال'} حسب الباقة المختارة.` } : s);

    if (!BLOGGER_FULL_CONTENT_PRICES.has(Number(packagePrice))) return BLOGGER_STEPS;
    return BLOGGER_STEPS.map((s) => (BLOGGER_FULL_CONTENT_STEPS[s.key] ? { ...s, ...BLOGGER_FULL_CONTENT_STEPS[s.key] } : s));
  }
  return STEPS.filter((s) => !s.tiers || s.tiers.includes(tier));
}

// The client sees the exact same steps as the admin — no grouping or
// simplification — so progress marked on one side matches the other 1:1.
export function getClientTimeline(packageName, packagePrice) {
  return getAdminTimeline(packageName, packagePrice).map((s) => ({ ...s, memberKeys: [s.key] }));
}

// Since admin and client steps are now identical, the current admin key IS
// the client key — kept as a function so callers don't need to change.
export function adminKeyToClientKey(packageName, adminKey) {
  return adminKey;
}

// Estimated delivery time shown under the timeline — the professional tier
// moves faster than its step count alone would suggest, so it gets its own
// (shorter) estimate instead of the general range.
const DURATION_BY_TIER = {
  economic: "من 3 إلى 4 أسابيع عمل",
  premium: "من 4 إلى 10 أسابيع عمل",
  professional: "من 6 إلى 8 أسابيع عمل",
  // This is our own delivery commitment only (platform + our 5 articles) —
  // the client's remaining 45 articles and the eventual AdSense submission
  // are a separate, unbounded phase after delivery, not part of what we're
  // committing a timeframe to here.
  blogger: "5 أيام عمل",
  link: "حوالي شهرين — شهر لمنصة الويب وشهر للتطبيقين",
};

export function getEstimatedDuration(packageName) {
  if (isZawyatiGrowth(packageName)) return ZAWYATI_GROWTH_DURATION;
  if (isHealthFirst(packageName)) return HEALTH_FIRST_DURATION;
  if (isBlogReview(packageName)) return blogReviewDuration(packageName);
  if (isZawyati(packageName)) return zawyatiHasContent(packageName) ? "شهر تقريبًا" : "5 أيام تقريبًا";
  if (isTechfixer(packageName)) return techfixerHasContent(packageName) ? "شهر واحد" : "5 أيام تقريبًا";
  const tier = packageTier(packageName);
  return DURATION_BY_TIER[tier] || DURATION_BY_TIER.economic;
}
