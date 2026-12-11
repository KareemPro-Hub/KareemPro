export const HEALTH_FIRST_TITLE = "إنشاء مدونة Health First – صحتك أولًا";
export const HEALTH_FIRST_DURATION = "5 أيام";

const packageName = "الباقة الأساسية|مدونة Health First – صحتك أولًا";

const healthFirstFeatures = [
  "إنشاء مدونة طبية وصحية احترافية متكاملة باسم Health First – صحتك أولًا.",
  "اسم المدونة باللغة الإنجليزية، والواجهة باللغة العربية، والمقالات باللغة الإنجليزية.",
  "تصميم شعار وهوية بصرية طبية عصرية بألوان صحية مريحة تعكس الثقة والمصداقية.",
  "تصميم سريع ومتجاوب مع الجوال والكمبيوتر، مع تجربة استخدام ممتازة.",
  "ربط دومين خاص باسم المدونة (شراء وتجديد الدومين على صاحب المدونة).",
  "إنشاء الأقسام والتصنيفات الطبية: الأمراض وعلاجها، التغذية، الصحة العامة، الفيتامينات والمعادن، اللياقة البدنية، الصحة النفسية، والوقاية من الأمراض.",
  "**5 مقالات طبية احترافية هدية لأول تعاون معنا — باللغة الإنجليزية وفق معايير SEO وGoogle E-E-A-T.**",
  "تهيئة المدونة لمحركات البحث SEO ومراعاة معايير Google E-E-A-T للخبرة والمصداقية والموثوقية.",
  "الربط بأدوات جوجل للإحصائيات والأرشفة (Google Analytics وGoogle Search Console).",
  "إنشاء الصفحات الأساسية المطلوبة لدى أدسنس: من نحن، اتصل بنا، سياسة الخصوصية، شروط الاستخدام، وإخلاء المسؤولية الطبية.",
  "تجهيز المدونة لتحقيق متطلبات القبول في Google AdSense وللتوسع مستقبلًا وإضافة مصادر ربح متعددة.",
  "ملكية المدونة بالكامل لصاحب المشروع.",
  "دعم فني مجاني لمدة 15 يومًا بعد التسليم.",
];

export const HEALTH_FIRST_CARD_TERM =
  "قيمة العرض (350 ريال بدلًا من 600 ريال) سعر خاص لأول تعاون معنا. السعر لا يشمل شراء الدومين أو كتابة مقالات طبية إضافية بعد الـ 5 مقالات الهدية، والقبول في Google AdSense يخضع لمراجعة Google.";

export const HEALTH_FIRST_CONTRACT_TERM =
  "قيمة الباقة مقابل إنشاء وتجهيز المدونة والبنود المتفق عليها (بما فيها الـ 5 مقالات الهدية)، ولا تشمل شراء الدومين أو كتابة مقالات طبية إضافية. قرار القبول في برنامج Google AdSense ومدته يخضع لمراجعة Google وحدها وفق سياساتها، ويتم التسليم وسداد الدفعة الثانية عند إتمام الأعمال المتفق عليها دون انتظار نتيجة المراجعة.";

export const HEALTH_FIRST_TEMPLATE = {
  projectTitle: HEALTH_FIRST_TITLE,
  packages: [
    {
      name: packageName,
      price: 350,
      original_price: 600,
      is_featured: false,
      features: healthFirstFeatures.join("\n"),
    },
  ],
};

export function isHealthFirst(text) {
  return /Health First|صحتك أولًا|صحتك أولا/i.test(text || "");
}

export function healthFirstPendingPackage(pkg) {
  if (!isHealthFirst(pkg?.name)) return pkg;
  return { ...pkg, name: packageName };
}

export function healthFirstStages(pkg) {
  const total = Math.round(Number(pkg?.price) * 100);
  if (!Number.isSafeInteger(total) || total < 2) return null;
  const deposit = Math.floor(total / 2);
  return [
    {
      title: "الدفعة الأولى",
      amount: deposit / 100,
      description: "عند توقيع العقد وبدء العمل (50%).",
    },
    {
      title: "الدفعة الثانية",
      amount: (total - deposit) / 100,
      description: "عند تسليم المدونة كاملة (50%).",
    },
  ];
}

export function healthFirstTimeline() {
  return [
    {
      key: "contract_payment",
      title: "العقد والدفعة الأولى",
      desc: "توقيع العقد وتأكيد استلام الدفعة الأولى (50%).",
    },
    {
      key: "health_first_setup",
      title: "الهوية البصرية وإنشاء المدونة",
      desc: "تصميم الشعار والهوية الطبية، وإنشاء المدونة وربط الدومين الخاص بها.",
    },
    {
      key: "health_first_structure",
      title: "التصميم والأقسام والصفحات الأساسية",
      desc: "تجهيز التصميم المتجاوب بالواجهة العربية، الأقسام الطبية السبعة، وصفحات أدسنس الأساسية.",
    },
    {
      key: "health_first_seo_content",
      title: "السيو والربط والمقالات الهدية",
      desc: "تهيئة SEO ومعايير E-E-A-T، الربط بأدوات جوجل، ونشر 5 مقالات طبية إنجليزية هدية.",
    },
    {
      key: "health_first_delivery",
      title: "المراجعة والتسليم والدعم الفني",
      desc: "تسليم المدونة بملكية كاملة، استكمال الدفعة الثانية، وتفعيل الدعم الفني المجاني لمدة 15 يومًا.",
    },
  ];
}
