import { TECHFIXER_TEMPLATE } from "@/lib/techfixer-offer";
import { ZAWYATI_TEMPLATE } from "@/lib/zawyati-offer";
import { ZAWYATI_GROWTH_TEMPLATE } from "@/lib/zawyati-growth-offer";
import { BLOG_REVIEW_TEMPLATE } from "@/lib/blog-review-offer";
import { HEALTH_FIRST_TEMPLATE } from "@/lib/health-first-offer";
import { publicProposalPackages } from "@/lib/public-offers";

// Stable service list used in "Add New Client" and the protected admin preview.
export const SERVICE_OPTIONS = [
  { value: "zawyati-growth", label: "تطوير مدونة زاويتي (30 مقال + يوتيوب + سوشيال)" },
  { value: "health-first", label: "مدونة صحتك أولًا" },
  { value: "blog-review", label: "تقديم مدونة للمراجعة" },
  { value: "zawyati", label: "مدونة زاويتي" },
  { value: "techfixer", label: "مدونة تيك فيكسر — TechFixer" },
  { value: "blogger", label: "إنشاء مدونة بلوجر ربحية" },
  { value: "platform", label: "إنشاء منصة رقمية" },
  { value: "platform-apps", label: "إنشاء منصة رقمية مع التطبيقات" },
  { value: "edu", label: "إنشاء منصة تعليمية" },
  { value: "store", label: "إنشاء متجر إلكتروني" },
  { value: "link", label: "منصة مُدرسي" },
  { value: "articles", label: "باقات كتابة ونشر المقالات" },
];

export const DEFAULT_PROPOSAL_TITLE = "مشروعك مع Kareem Pro";
export const DEFAULT_PACKAGES = publicProposalPackages("platforms");

export const SERVICE_TEMPLATES = {
  "zawyati-growth": ZAWYATI_GROWTH_TEMPLATE,
  "health-first": HEALTH_FIRST_TEMPLATE,
  "blog-review": BLOG_REVIEW_TEMPLATE,
  techfixer: TECHFIXER_TEMPLATE,
  zawyati: ZAWYATI_TEMPLATE,
  edu: { projectTitle: "إنشاء منصة تعليمية", packages: publicProposalPackages("edu") },
  store: { projectTitle: "إنشاء متجر إلكتروني", packages: publicProposalPackages("store") },

  blogger: {
    projectTitle: "إنشاء وإطلاق مدونة بلوجر ربحية",
    packages: publicProposalPackages("blog"),
  },
  articles: {
    projectTitle: "كتابة ونشر مقالات المدونة",
    packages: [
      {
        name: "باقة 30 مقال|كتابة ونشر مقالات احترافية لمدونتك",
        price: 650,
        original_price: 900,
        is_featured: false,
        features: [
          "**كتابة ونشر 30 مقال احترافي على مدونتك**",
          "بنفس مستوى وأسلوب المقالات التأسيسية التي سبق تسليمها",
          "صياغة مختصرة وقوية تناسب القارئ العربي ومحركات البحث",
          "تنويع بنية المقالات وزواياها ومواضيعها لمنع تكرار المحتوى",
          "نشر مقال واحد في اليوم فقط — إيقاع آمن يحمي تقييم المدونة",
          "خطة مواضيع وكلمات مفتاحية جاهزة قبل بدء النشر",
          "مدة التنفيذ: 30 يوم من تاريخ نشر أول مقال",
          "متابعة مجانية معك في خطوات التقديم لأدسنس",
          "طريقة السداد: دفعتان — 350 ريال مقدم، 300 ريال عند نشر المقال الخامس عشر.",
        ].join("\n"),
      },
      {
        name: "باقة 60 مقال|كتابة ونشر مقالات احترافية لمدونتك",
        price: 1100,
        original_price: 1600,
        is_featured: true,
        features: [
          "**كتابة ونشر 60 مقال احترافي على مدونتك**",
          "بنفس مستوى وأسلوب المقالات التأسيسية التي سبق تسليمها",
          "صياغة مختصرة وقوية تناسب القارئ العربي ومحركات البحث",
          "تنويع بنية المقالات وزواياها ومواضيعها لمنع تكرار المحتوى",
          "نشر مقال واحد في اليوم فقط — إيقاع آمن يحمي تقييم المدونة",
          "خطة مواضيع وكلمات مفتاحية جاهزة قبل بدء النشر",
          "مدة التنفيذ: 60 يوم من تاريخ نشر أول مقال",
          "متابعة مجانية معك في خطوات التقديم لأدسنس",
          "طريقة السداد: ثلاث دفعات — 400 ريال مقدم، 350 ريال عند المقال العشرين، 350 ريال عند المقال الأربعين.",
        ].join("\n"),
      },
      {
        name: "باقة 100 مقال|كتابة ونشر مقالات احترافية لمدونتك",
        price: 1750,
        original_price: 2500,
        is_featured: false,
        features: [
          "**كتابة ونشر 100 مقال احترافي على مدونتك**",
          "بنفس مستوى وأسلوب المقالات التأسيسية التي سبق تسليمها",
          "صياغة مختصرة وقوية تناسب القارئ العربي ومحركات البحث",
          "تنويع بنية المقالات وزواياها ومواضيعها لمنع تكرار المحتوى",
          "نشر مقال واحد في اليوم فقط — إيقاع آمن يحمي تقييم المدونة",
          "خطة مواضيع وكلمات مفتاحية جاهزة قبل بدء النشر",
          "مدة التنفيذ: 100 يوم من تاريخ نشر أول مقال",
          "متابعة مجانية معك في خطوات التقديم لأدسنس",
          "طريقة السداد: ثلاث دفعات — 650 ريال مقدم، 550 ريال عند المقال الخامس والثلاثين، 550 ريال عند المقال السبعين.",
        ].join("\n"),
      },
    ],
  },
  link: {
    projectTitle: "منصة مُدرسي",
    packages: [
      {
        name: "باقة مُدرسي المتكاملة|منصة ويب **مع تطبيق iPhone وتطبيق Android**",
        price: 9900,
        original_price: 15000,
        is_featured: false,
        features: [
          "منصة ويب متكاملة تربط المعلمين بالطلاب وأولياء الأمور",
          "**تطبيق iPhone وتطبيق Android أصليان (Native) على نفس الحسابات وقاعدة البيانات**",
          "تسجيل المعلمين والطلاب وأولياء الأمور وملفاتهم الشخصية",
          "رفع مؤهلات المعلمين، ونظام مراجعة واعتماد الحسابات",
          "بحث متقدم وفلاتر، وتحديد الموقع والأحياء عبر GPS",
          "المفضلة وطلبات التواصل والشات الفوري",
          "التقييمات والبلاغات ورفع الصور",
          "الاشتراكات والدفع الإلكتروني والإشعارات",
          "لوحة إدارة شاملة مع الأمان والصلاحيات",
          "نشر التطبيقين على App Store وGoogle Play",
          "مدة التنفيذ: حوالي شهرين — شهر لمنصة الويب وشهر للتطبيقين",
          "دعم فني لمدة شهر بعد التسليم",
          "طريقة السداد: يُخصم من قيمة الباقة 2,600 ريال تسوية لمستحقات سابقة، ليصبح الصافي 7,300 ريال على ثلاث دفعات: 2,500 عند توقيع العقد، 2,500 عند إطلاق منصة الويب، 2,300 عند نشر التطبيقين على المتاجر.",
        ].join("\n"),
      },
      {
        name: "باقة مُدرسي الذهبية|كل مميزات المتكاملة **+ دعم فني كامل لمدة سنة**",
        price: 14700,
        original_price: 20000,
        is_featured: false,
        features: [
          "كل مميزات باقة مُدرسي المتكاملة",
          "**دعم فني كامل لمدة سنة كاملة بعد التسليم**",
          "صيانة مستمرة وإصلاح أي مشكلة في المنصة والتطبيقين",
          "إضافة مميزات وتحسينات جديدة طوال السنة",
          "تحديث التطبيقين مع كل إصدار جديد من iOS وAndroid ومتطلبات المتاجر",
          "متابعة أداء المنصة وأمانها طوال السنة",
          "مدة التنفيذ: حوالي شهرين — شهر لمنصة الويب وشهر للتطبيقين",
          "طريقة السداد: يُخصم من قيمة الباقة 2,600 ريال تسوية لمستحقات سابقة، ليصبح الصافي 12,100 ريال على ثلاث دفعات: 4,100 عند توقيع العقد، 4,000 عند إطلاق منصة الويب، 4,000 عند نشر التطبيقين على المتاجر.",
        ].join("\n"),
      },
    ],
  },
  pharmacy: {
    projectTitle: "منصة Urs SaaS لإدارة الصيدليات",
    packages: [
      {
        name: "الباقة الاحترافية|إدارة ذكية متكاملة لصيدلياتك",
        price: 10000,
        original_price: 15000,
        is_featured: false,
        features: [
          "كاشير لإتمام عمليات البيع",
          "إدارة الأصناف والمخزون والفروع",
          "تنبيهات النفاد وقرب انتهاء الصلاحية",
          "فواتير إلكترونية QR",
          "إدارة مشتريات وموردين ومرتجعات",
          "صلاحيات المستخدمين المتعددة حسب الدور",
          "الجرد والدفعات وتواريخ الصلاحية",
          "لوحة إدارة شاملة ومحاسبة للمبيعات والمشتريات",
          "دعم فني لمدة شهر بعد التسليم",
          "طريقة السداد: خمس دفعات. كل دفعة 2,000 ريال.",
        ].join("\n"),
      },
      {
        name: "الباقة المميزة|كل صيدلياتك بلمسة واحدة",
        price: 15000,
        original_price: 20000,
        is_featured: false,
        features: [
          "كل مميزات الباقة الاحترافية",
          "تطبيق جوال للآيفون والأندرويد لمتابعة المبيعات والتقارير",
          "إشعارات فورية للمخزون والمبيعات",
          "دعم فني لمدة 3 أشهر بعد التسليم",
          "طريقة السداد: خمس دفعات. كل دفعة 3,000 ريال.",
        ].join("\n"),
      },
      {
        name: "الباقة الماسية|تجربة تشغيل بلا حدود",
        price: 20000,
        original_price: 25000,
        is_featured: false,
        features: [
          "كل مميزات الباقة المميزة",
          "تطبيق Mac وWindows للكاشير والإدارة والتقارير",
          "تطبيق iPad للاستخدام المرن داخل الصيدلية",
          "ربط كامل بين التطبيقات والبيانات",
          "دعم فني لمدة سنة كاملة بعد التسليم",
          "طريقة السداد: خمس دفعات. كل دفعة 4,000 ريال.",
        ].join("\n"),
      },
    ],
  },
};

export function isValidServiceOption(serviceType) {
  return SERVICE_OPTIONS.some((option) => option.value === serviceType);
}

export function serviceOptionLabel(serviceType) {
  return SERVICE_OPTIONS.find((option) => option.value === serviceType)?.label || "";
}

// Mirrors ensureDefaultProposal() in src/app/admin/actions.js so admin preview
// always reflects the exact packages and project title a real client receives.
export function buildPreviewProposal(serviceType) {
  const template = serviceType ? SERVICE_TEMPLATES[serviceType] : null;
  const projectTitle = template?.projectTitle || DEFAULT_PROPOSAL_TITLE;
  const packages = template?.packages || DEFAULT_PACKAGES;

  return {
    id: `preview-${serviceType || "default"}`,
    project_title: projectTitle,
    status: "pending",
    selected_package_id: null,
    proposal_packages: packages.map((pkg, i) => ({
      id: `preview-pkg-${i}`,
      proposal_id: `preview-${serviceType || "default"}`,
      name: pkg.name,
      price: pkg.price,
      original_price: pkg.original_price ?? null,
      features: pkg.features,
      is_featured: pkg.is_featured,
      sort_order: i,
    })),
  };
}
