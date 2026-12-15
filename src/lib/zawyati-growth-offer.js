export const ZAWYATI_GROWTH_TITLE = "إدارة محتوى زاويتي";
export const ZAWYATI_GROWTH_DURATION = "شهر واحد (30 يوم)";

const packageName =
  "إدارة محتوى زاويتي|40 مقال + 8 فيديوهات يوتيوب + نشر على وسائل التواصل";

const zawyatiGrowthFeatures = [
  "كتابة ونشر 40 مقال احترافي خلال الشهر على مدونة زاويتي (بمعدل مقال يومي)، متوافقة مع معايير السيو (SEO) وموزّعة على أقسام المدونة.",
  "إنتاج ونشر فيديوهين أسبوعي على قناة يوتيوب (8 فيديوهات خلال الشهر) متوافقة مع محتوى المدونة وهويتها، مع تجهيز العنوان والوصف والكلمات المفتاحية الأساسية لكل فيديو.",
  "النشر المنتظم على حسابات التواصل الاجتماعي.",
  "إعداد خطة محتوى وجدول نشر شهري منظم يضمن تنوّع الموضوعات والاستمرارية دون تكرار.",
  "تنسيق المقالات وتهيئتها للقارئ العربي ومحركات البحث، مع متابعة فهرسة المقالات الجديدة.",
];

export const ZAWYATI_GROWTH_CARD_TERM =
  "قيمة الباقة (500 ريال بدل 800 ريال) مقابل تنفيذ ونشر محتوى الشهر الموضّح أعلاه (40 مقال و8 فيديوهات يوتيوب والنشر على وسائل التواصل)، وتبقى ملكية المدونة والقناة والحسابات بالكامل لصاحب المشروع.";

export const ZAWYATI_GROWTH_CONTRACT_TERM =
  "يلتزم الطرف الأول بجودة التنفيذ والنشر وفق خطة الشهر الموضّحة (40 مقال و8 فيديوهات يوتيوب بواقع فيديوهين أسبوعي، والنشر المنتظم على حسابات التواصل الاجتماعي المتفق عليها). أما أرقام المشاهدات أو الزيارات أو ترتيب محركات البحث أو قرارات وأرباح منصات Google وYouTube ومنصات التواصل الاجتماعي فتخضع لخوارزميات وسياسات تلك المنصات، ولا تُعد شرطًا لإتمام التسليم أو استحقاق قيمة الباقة. أي مقالات أو فيديوهات إضافية أو تجديد لشهر جديد تخضع لاتفاق مستقل.";

export const ZAWYATI_GROWTH_TEMPLATE = {
  projectTitle: ZAWYATI_GROWTH_TITLE,
  packages: [
    {
      name: packageName,
      price: 500,
      original_price: 800,
      is_featured: false,
      features: zawyatiGrowthFeatures.join("\n"),
    },
  ],
};

export function isZawyatiGrowth(text) {
  return (
    text === packageName ||
    /إدارة محتوى زاويتي|باقة تطوير مدونة زاويتي|40 مقال \+ 8 فيديوهات يوتيوب|30 مقالًا \+ فيديوهان أسبوعيًا|zawyati-growth/i.test(
      text || ""
    )
  );
}

export function zawyatiGrowthStages(pkg) {
  const total = Math.round(Number(pkg?.price) * 100);
  if (!Number.isSafeInteger(total) || total < 2) return null;
  const deposit = total === 50000 ? 30000 : Math.round(total * 0.6);
  if (deposit <= 0 || deposit >= total) return null;
  return [
    {
      title: "الدفعة الأولى",
      amount: deposit / 100,
      description: "مقدم عند توقيع العقد وبدء العمل.",
    },
    {
      title: "الدفعة الثانية",
      amount: (total - deposit) / 100,
      description: "مع نشر آخر مقال واكتمال أعمال الشهر (بعد شهر).",
    },
  ];
}

export function zawyatiGrowthTimeline() {
  return [
    {
      key: "contract_payment",
      title: "العقد والدفعة الأولى",
      desc: "توقيع العقد وتأكيد استلام الدفعة الأولى (300 ريال).",
    },
    {
      key: "zawyati_growth_access",
      title: "استلام الصلاحيات وخطة الشهر",
      desc: "استلام صلاحيات المدونة وقناة يوتيوب وحسابات التواصل واعتماد خطة المحتوى.",
    },
    {
      key: "zawyati_growth_half",
      title: "الأسبوع الأول والثاني",
      desc: "كتابة ونشر أول 20 مقال و4 فيديوهات على يوتيوب مع النشر المنتظم على وسائل التواصل.",
    },
    {
      key: "zawyati_growth_full",
      title: "الأسبوع الثالث والرابع",
      desc: "استكمال النشر حتى 40 مقال و8 فيديوهات على يوتيوب ومشاركتها على وسائل التواصل.",
    },
    {
      key: "zawyati_growth_delivery",
      title: "اكتمال الشهر والتسليم النهائي",
      desc: "نشر آخر مقال في الشهر، تسليم ملخص الأعمال، واستكمال الدفعة الثانية (200 ريال).",
    },
  ];
}
