"use client";

import { useState } from "react";
import "./blog-preview.css";

const WA_LINK =
  "https://wa.me/966507069605?text=%D8%A7%D9%84%D8%B3%D9%84%D8%A7%D9%85%20%D8%B9%D9%84%D9%8A%D9%83%D9%85%D8%8C%20%D8%B4%D9%81%D8%AA%20%D8%B5%D9%81%D8%AD%D8%A9%20%D8%A7%D9%84%D9%85%D8%AF%D9%88%D9%86%D8%A9%20%D8%A7%D9%84%D8%B1%D8%A8%D8%AD%D9%8A%D8%A9%20%D9%88%D8%A3%D8%B1%D9%8A%D8%AF%20%D8%AA%D8%AC%D9%87%D9%8A%D8%B2%20%D9%85%D8%AF%D9%88%D9%86%D8%A9%20%D9%84%D9%84%D9%82%D8%A8%D9%88%D9%84%20%D9%81%D9%8A%20%D8%A3%D8%AF%D8%B3%D9%86%D8%B3";

const VARIANTS = [
  { id: 1, title: "الفخامة الليلية", note: "داكن فخم + رادار جاهزية أدسنس" },
  { id: 2, title: "الإشراقة الفاخرة", note: "عاجي مريح للعين + كحلي ملكي" },
  { id: 3, title: "أسلوب التطبيق", note: "موبايل-أولًا + تبديل باقات بضغطة" },
  { id: 4, title: "السعر والقرار فورًا", note: "مثالي لرسائل حراج وواتساب" },
  { id: 5, title: "الجرأة الإبداعية", note: "شبكة مخملية + عدّاد جاهزية 100%" },
];

const PACKAGES = [
  {
    id: "basic",
    name: "الباقة الأساسية",
    sub: "بداية سريعة بهوية احترافية",
    price: 250,
    before: null,
    featured: false,
    delivery: "التسليم خلال 5 أيام",
    features: [
      "قالب احترافي سريع ومتجاوب مع الجوال والكمبيوتر.",
      "ربط الدومين وتنظيم الأقسام وصفحات سياسات أدسنس.",
      "تهيئة كاملة للسيو وربط Search Console.",
      "ملكية وصلاحيات كاملة + 3 مقالات هدية.",
    ],
  },
  {
    id: "featured",
    name: "الباقة المتميزة",
    sub: "الاختيار الأذكى للانطلاق نحو أدسنس",
    price: 450,
    before: 900,
    featured: true,
    delivery: "التسليم خلال 10 أيام",
    features: [
      "كل مميزات الباقة الأساسية بالكامل.",
      "كتابة ونشر 20 مقال احترافي مهيّأ للسيو.",
      "دعم فني لمدة أسبوعين بعد التسليم.",
    ],
  },
  {
    id: "professional",
    name: "الباقة الاحترافية",
    sub: "انطلاقة قوية بمحتوى ضخم وجاهز",
    price: 750,
    before: 1300,
    featured: false,
    delivery: "التسليم خلال شهر",
    features: [
      "كل مميزات الباقة المتميزة بالكامل.",
      "كتابة ونشر 60 مقال احترافي متوافق مع أدسنس.",
      "دعم فني كامل لمدة شهر بعد التسليم.",
    ],
  },
];

const WORKS = [
  {
    title: "محفظة كريم",
    host: "kareemwallet.com",
    url: "https://www.kareemwallet.com/",
    badge: "مقبولة وتعمل بأدسنس",
    desc: "مدونة مالية متكاملة بقالب مخصص ومحتوى متصدر في نتائج البحث.",
    img: "/kareemwallet-preview.webp",
  },
  {
    title: "مدونة الذكاء الاصطناعي",
    host: "ai-bander.com",
    url: "https://www.ai-bander.com/",
    badge: "قالب مخصص + وضع ليلي",
    desc: "تجربة تصفح فائقة السرعة على الجوال وتنظيم أقسام احترافي.",
    img: "/bandar-blog-shot.webp",
  },
  {
    title: "مدونة iKareem",
    host: "ikareempro.com",
    url: "https://www.ikareempro.com/",
    badge: "سيو + تصفح سريع",
    desc: "مدونة تقنية بهوية نظيفة وهيكلة مقالات جاهزة للأرشفة.",
    img: "/ikareem-blog-shot.webp",
  },
];

const ADSENSE_PILLARS = [
  { num: "01", icon: "smartphone", title: "تصميم سريع يبهر الجوال", desc: "قالب خفيف ومنظم يخلي الزائر وجوجل يحبون تصفح مدونتك من أول ثانية." },
  { num: "02", icon: "shield-check", title: "صفحات وسياسات أدسنس كاملة", desc: "من نحن، اتصل بنا، الخصوصية، شروط الاستخدام، وإخلاء المسؤولية جاهزة ومضبوطة." },
  { num: "03", icon: "search", title: "سيو وأرشفة سليمة من اليوم الأول", desc: "ربط الدومين وSearch Console وضبط خرائط الموقع والوسوم لسرعة الظهور." },
  { num: "04", icon: "document", title: "محتوى أصلي يفتح باب القبول", desc: "مقالات حصرية مرتّبة ترفع قيمة المدونة وتجهّزها فعليًا لمراجعة Google." },
];

const FAQS = [
  {
    q: "هل المدونة تكون جاهزة ومؤهلة للقبول في قوقل أدسنس ؟",
    a: "نجهّز لك كل شرط معلن قبل التقديم: قالب سريع متجاوب، صفحات السياسات، تهيئة السيو، ومحتوى أصلي قيّم. قرار القبول ومدته يخضعان لمراجعة Google وحدها دون ضمان لأحد، لكننا نضع مدونتك على أقوى بداية صحيحة.",
  },
  {
    q: "كم تستغرق مدة التنفيذ والتسليم ؟",
    a: "5 أيام للباقة الأساسية، 10 أيام للمتميزة، وشهر للاحترافية (بسبب النشر التدريجي الآمن للمقالات) بعد استلام البيانات والمقدّم.",
  },
  {
    q: "هل المدونة ملكي بالكامل وبدون اشتراك شهري ؟",
    a: "نعم 100% — المدونة على Blogger باسمك وحسابك ودومينك الخاص، بدون أي اشتراك شهري لنا. تتحمل فقط رسوم شراء وتجديد دومينك السنوي.",
  },
  {
    q: "كيف أطلب وأتابع الشغل والدفعات ؟",
    a: "تراسِلنا على واتساب، ونفتح لك بوابة عملاء خاصة تعرض العقد والباقة ومراحل التنفيذ والدفعات خطوة بخطوة حتى التسليم.",
  },
];

function Icon({ name, size = 18 }) {
  return (
    <svg className="bp-ico" width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <use href={`/icons/ui.svg#${name}`} />
    </svg>
  );
}

function WaIcon({ size = 18 }) {
  return (
    <svg className="bp-ico" width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5.1-1.3A10 10 0 1 0 12 2Zm5.5 14.1c-.2.6-1.2 1.2-1.7 1.2-.4 0-1 .1-3.3-.9-2.8-1.2-4.5-4-4.6-4.2-.1-.2-1.1-1.4-1.1-2.7s.7-1.9.9-2.2c.2-.2.5-.3.6-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.3.5-.3.3c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6 0l.9-1c.2-.2.3-.2.5-.1l2 .9c.2.1.4.2.4.3 0 .2 0 .8-.2 1.3Z" />
    </svg>
  );
}

function MiniHeader({ light = false }) {
  return (
    <header className="bp-nav">
      <a className="bp-brand" href="/">
        <img src="/logo-transparent.png" alt="Kareem Pro" width="30" height="30" />
        <span dir="ltr" style={{ color: light ? "#141b3a" : "#ffffff" }}>
          KAREEM <span className="bp-gtext">PRO</span>
        </span>
      </a>
      <a className="bp-nav-wa" href={WA_LINK} target="_blank" rel="noopener noreferrer">
        <WaIcon size={16} />
        ابدأ مدونتك
      </a>
    </header>
  );
}

function PricingCard({ pkg }) {
  return (
    <article className={`bp-pcard${pkg.featured ? " featured" : ""}`}>
      {pkg.featured && <span className="bp-pcard-badge">الأكثر طلبًا لأدسنس</span>}
      <h3>{pkg.name}</h3>
      <p className="bp-pcard-sub">{pkg.sub}</p>
      <div className="bp-pcard-prices">
        {pkg.before && (
          <span className="bp-pcard-before">
            <del dir="ltr">{pkg.before.toLocaleString("en-US")}</del>
            <span className="bp-riyal" aria-label="ريال سعودي" />
          </span>
        )}
        <span className="bp-pcard-now">
          <span dir="ltr">{pkg.price.toLocaleString("en-US")}</span>
          <span className="bp-riyal" aria-label="ريال سعودي" />
        </span>
      </div>
      <span className="bp-pcard-love">❤️ سعر خاص جدًا لأول تعاون</span>
      <div className="bp-pcard-time">{pkg.delivery}</div>
      <ul className="bp-pcard-list">
        {pkg.features.map((f) => (
          <li key={f}>
            <Icon name="check" size={16} />
            <span>{f}</span>
          </li>
        ))}
      </ul>
      <a className="bp-pcard-cta" href={`/checkout?service=blog&tier=${pkg.id}`}>
        اطلب {pkg.name}
        <Icon name="arrow-left" size={16} />
      </a>
    </article>
  );
}

function WorkCard({ w }) {
  return (
    <a className="bp-wcard" href={w.url} target="_blank" rel="noopener noreferrer">
      <div className="bp-wimg">
        <img src={w.img} alt={w.title} loading="lazy" />
        <span className="bp-wtag">{w.badge}</span>
      </div>
      <div className="bp-wbody">
        <h3>{w.title}</h3>
        <p>{w.desc}</p>
        <div className="bp-wfoot">
          <span dir="ltr">{w.host}</span>
          <span>
            تصفّحها الآن <Icon name="arrow-up-right-from-square" size={14} />
          </span>
        </div>
      </div>
    </a>
  );
}

function FaqList() {
  return (
    <div className="bp-faq">
      {FAQS.map((item, i) => (
        <details key={item.q} open={i === 0}>
          <summary>
            <span>{item.q}</span>
            <Icon name="angle-small-down" size={18} />
          </summary>
          <p>{item.a}</p>
        </details>
      ))}
    </div>
  );
}

/* ═══════════════ DESIGN 1: الفخامة الليلية ═══════════════ */
function Design1() {
  return (
    <div className="bp-v1">
      <div className="bp-wrap">
        <MiniHeader />

        <section className="bp-v1-hero">
          <div>
            <span className="bp-kicker">
              <Icon name="shield-check" size={15} />
              مدونتك الربحية جاهزة للتقديم في أدسنس
            </span>
            <h1 className="bp-h1">
              حوّل فكرتك إلى <span className="bp-gtext">مدونة تدخل لك ربح</span>
            </h1>
            <p className="bp-lead">
              لا تضيع وقتك في الأكواد ورفض أدسنس المتكرر .. نسلّمك مدونة احترافية سريعة على الجوال، بصفحاتها وسياساتها ومقالاتها، تبدأ من 250 ريال فقط.
            </p>
            <div className="bp-btn-row">
              <a className="bp-btn bp-btn-grad" href="#v1-pricing">
                شوف الباقات والأسعار
                <Icon name="arrow-down-left" size={17} />
              </a>
              <a className="bp-btn bp-btn-ghost-dark" href={WA_LINK} target="_blank" rel="noopener noreferrer">
                <WaIcon size={18} />
                تواصل واتساب فورًا
              </a>
            </div>
            <div className="bp-v1-trust">
              <span><Icon name="check" size={15} /> ملكية كاملة 100%</span>
              <span><Icon name="check" size={15} /> بدون اشتراك شهري</span>
              <span><Icon name="check" size={15} /> تسليم خلال 5 أيام</span>
            </div>
          </div>

          <div className="bp-v1-radar">
            <div className="bp-v1-radar-top">
              <strong>قائمة جاهزية مدونتك لأدسنس</strong>
              <span>مجهّزة بالكامل</span>
            </div>
            <div className="bp-v1-checkgrid">
              {ADSENSE_PILLARS.map((p) => (
                <div className="bp-v1-checkrow" key={p.num}>
                  <span className="bp-v1-checkico"><Icon name={p.icon} size={18} /></span>
                  <div>
                    <b>{p.title}</b>
                    <small>{p.desc}</small>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bp-sec" id="v1-pricing">
          <div className="bp-head center">
            <span className="bp-kicker">باقات واضحة بلا تعقيد</span>
            <h2 className="bp-h2">اختر بدايتك .. <span className="bp-gtext">وانطلق اليوم</span></h2>
            <p className="bp-lead">أسعار خاصة لأول تعاون — وتشمل التنفيذ الكامل والتسليم بعقد إلكتروني واضح.</p>
          </div>
          <div className="bp-pgrid">
            {PACKAGES.map((pkg) => <PricingCard key={pkg.id} pkg={pkg} />)}
          </div>
        </section>

        <section className="bp-sec">
          <div className="bp-head">
            <span className="bp-kicker">نماذج حقيقية على أرض الواقع</span>
            <h2 className="bp-h2">افتحها على جوالك <span className="bp-gtext">واحكم بنفسك</span></h2>
            <p className="bp-lead">اسحب لمشاهدة مدونات فعلية صممناها وأطلقناها بأعلى سرعة وأناقة.</p>
          </div>
          <div className="bp-works swipe">
            {WORKS.map((w) => <WorkCard key={w.host} w={w} />)}
          </div>
        </section>

        <section className="bp-sec">
          <div className="bp-head center">
            <h2 className="bp-h2">إجابات سريعة <span className="bp-gtext">قبل ما تبدأ</span></h2>
          </div>
          <FaqList />
        </section>

        <section className="bp-sec" style={{ paddingTop: 10 }}>
          <div className="bp-v1-cta">
            <h2 className="bp-h2">جاهز تطلق مدونتك الربحية ؟</h2>
            <p className="bp-lead" style={{ marginInline: "auto", marginBottom: 18 }}>
              ابعت لنا فكرتك على واتساب، ونرتّب معك أنسب باقة ونبدأ التنفيذ فورًا.
            </p>
            <a className="bp-btn bp-btn-wa" href={WA_LINK} target="_blank" rel="noopener noreferrer">
              <WaIcon size={19} />
              ابدأ مدونتك عبر واتساب
            </a>
          </div>
        </section>

        <footer className="bp-foot">Kareem Pro — معاينة النموذج 1 (الفخامة الليلية)</footer>
      </div>
    </div>
  );
}

/* ═══════════════ DESIGN 2: الإشراقة الفاخرة ═══════════════ */
function Design2() {
  return (
    <div className="bp-v2">
      <div className="bp-wrap">
        <MiniHeader light />

        <section className="bp-v2-hero">
          <span className="bp-kicker">
            <Icon name="crown" size={15} />
            تصميم مدونات بلوجر بمعايير قوقل أدسنس
          </span>
          <h1 className="bp-h1">
            مدونة احترافية باسمك .. <span className="bp-gtext">مجهّزة للربح من أول يوم</span>
          </h1>
          <p className="bp-lead">
            قالب مخصص فائق السرعة على الجوال، صفحات السياسات، تهيئة السيو، ومقالات جاهزة — بدون أي تعقيد تقني منك.
          </p>
          <div className="bp-btn-row">
            <a className="bp-btn bp-btn-grad" href="#v2-pricing">
              استعرض الباقات (تبدأ من 250 ريال)
            </a>
            <a className="bp-btn bp-btn-ghost-light" href="#v2-work">
              <Icon name="eye" size={17} />
              شاهد نماذج شغّالة
            </a>
          </div>

          <div className="bp-v2-strip">
            <div className="bp-v2-stat"><Icon name="clock" size={17} /> تسليم يبدأ من 5 أيام</div>
            <div className="bp-v2-stat"><Icon name="shield-check" size={17} /> ملكية كاملة بلا اشتراك</div>
            <div className="bp-v2-stat"><Icon name="document-signed" size={17} /> عقد واضح وبوابة متابعة</div>
          </div>
        </section>

        <section className="bp-sec" id="v2-pricing">
          <div className="bp-head center">
            <span className="bp-kicker">الاستثمار الأذكى لبدايتك</span>
            <h2 className="bp-h2">3 باقات واضحة .. اختَر الأنسب لك</h2>
          </div>
          <div className="bp-pgrid">
            {PACKAGES.map((pkg) => <PricingCard key={pkg.id} pkg={pkg} />)}
          </div>
        </section>
      </div>

      <section className="bp-sec bp-v2-band" id="v2-work">
        <div className="bp-wrap">
          <div className="bp-head">
            <span className="bp-kicker">أعمال حيّة تفتحها بنفسك</span>
            <h2 className="bp-h2">شوف جودة الشغل قبل ما تقرر</h2>
          </div>
          <div className="bp-works swipe">
            {WORKS.map((w) => <WorkCard key={w.host} w={w} />)}
          </div>
        </div>
      </section>

      <div className="bp-wrap">
        <section className="bp-sec">
          <div className="bp-head center">
            <h2 className="bp-h2">ليه مدوناتنا بتدخل مراجعة أدسنس بثقة ؟</h2>
          </div>
          <div className="bp-v2-steps">
            {ADSENSE_PILLARS.map((p) => (
              <div className="bp-v2-step" key={p.num}>
                <span className="bp-v2-step-n">{p.num}</span>
                <div>
                  <h3>{p.title}</h3>
                  <p>{p.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="bp-sec" style={{ paddingTop: 10 }}>
          <div className="bp-head center">
            <h2 className="bp-h2">الأسئلة الأكثر تكرارًا</h2>
          </div>
          <FaqList />
        </section>

        <section className="bp-sec" style={{ paddingTop: 10 }}>
          <div className="bp-v2-cta">
            <h2 className="bp-h2">خطوتك الأولى لمدونة ناجحة تبدأ برسالة</h2>
            <p>استشارة مجانية وسريعة على واتساب لتحديد مجال مدونتك والباقة الأنسب لك.</p>
            <div className="bp-btn-row" style={{ justifyContent: "center" }}>
              <a className="bp-btn bp-btn-wa" href={WA_LINK} target="_blank" rel="noopener noreferrer">
                <WaIcon size={19} />
                تواصل معنا على واتساب
              </a>
            </div>
          </div>
        </section>

        <footer className="bp-foot">Kareem Pro — معاينة النموذج 2 (الإشراقة الفاخرة)</footer>
      </div>
    </div>
  );
}

/* ═══════════════ DESIGN 3: أسلوب التطبيق (Mobile Segmented) ═══════════════ */
function Design3() {
  const [tierIdx, setTierIdx] = useState(1);
  const currentPkg = PACKAGES[tierIdx];

  return (
    <div className="bp-v3">
      <div className="bp-wrap bp-v3-shell">
        <MiniHeader />

        <section className="bp-v3-card">
          <span className="bp-kicker" style={{ background: "rgba(255,168,38,.14)", color: "#ffd08a" }}>
            <Icon name="rocket" size={14} />
            انطلاقة سريعة ومجهّزة لأدسنس
          </span>
          <h1 className="bp-h1">
            مدونتك الربحية .. <span className="bp-gtext">في يدك خلال أيام</span>
          </h1>
          <p className="bp-lead" style={{ color: "#cbbad3" }}>
            تصميم يخطف العين على الجوال + صفحات السياسات + تهيئة السيو + مقالات جاهزة. أنت تعطينا الفكرة، ونحن نجهّز كل شيء.
          </p>
          <div className="bp-v3-kpis">
            <div className="bp-v3-kpi">
              <b>250 ريال</b>
              <span>بداية الأسعار</span>
            </div>
            <div className="bp-v3-kpi">
              <b>5 أيام</b>
              <span>أسرع تسليم</span>
            </div>
            <div className="bp-v3-kpi">
              <b>100%</b>
              <span>ملكية كاملة لك</span>
            </div>
          </div>
        </section>

        <section className="bp-sec" id="v3-pricing" style={{ paddingBottom: 16 }}>
          <div className="bp-head center" style={{ marginBottom: 16 }}>
            <h2 className="bp-h2">اختَر باقتك بضغطة واحدة</h2>
          </div>

          <div className="bp-v3-mobile-only">
            <div className="bp-v3-seg" role="tablist" aria-label="اختر الباقة">
              {PACKAGES.map((p, idx) => (
                <button
                  key={p.id}
                  type="button"
                  role="tab"
                  aria-selected={tierIdx === idx}
                  className={`bp-v3-segbtn${tierIdx === idx ? " on" : ""}`}
                  onClick={() => setTierIdx(idx)}
                >
                  <span>{p.name.replace("الباقة ", "")}</span>
                  <small>{p.price} ريال</small>
                </button>
              ))}
            </div>
            <PricingCard pkg={currentPkg} />
          </div>

          <div className="bp-pgrid bp-v3-desktop-only">
            {PACKAGES.map((pkg) => <PricingCard key={pkg.id} pkg={pkg} />)}
          </div>
        </section>

        <section className="bp-sec" style={{ paddingBottom: 16 }}>
          <div className="bp-head" style={{ marginBottom: 14 }}>
            <h2 className="bp-h2">شوفها على الطبيعة</h2>
          </div>
          <div className="bp-works swipe">
            {WORKS.map((w) => <WorkCard key={w.host} w={w} />)}
          </div>
        </section>

        <section className="bp-sec" style={{ paddingBottom: 16 }}>
          <div className="bp-head center" style={{ marginBottom: 14 }}>
            <h2 className="bp-h2">أسئلة مهمة باختصار</h2>
          </div>
          <FaqList />
        </section>

        <footer className="bp-foot">Kareem Pro — معاينة النموذج 3 (أسلوب التطبيق)</footer>
      </div>

      <div className="bp-v3-dock">
        <div className="bp-v3-dock-txt">
          <b>جاهز نبدأ مدونتك ؟</b>
          <small>الباقات تبدأ من 250 ريال فقط</small>
        </div>
        <a href={WA_LINK} target="_blank" rel="noopener noreferrer">
          <WaIcon size={17} />
          واتساب
        </a>
      </div>
    </div>
  );
}

/* ═══════════════ DESIGN 4: حراج & واتساب — السعر والقرار فورًا ═══════════════ */
function Design4() {
  return (
    <div className="bp-v4">
      <div className="bp-wrap">
        <MiniHeader />

        <section className="bp-v4-top">
          <span className="bp-kicker">
            <Icon name="check" size={14} />
            تجهيز كامل للقبول في قوقل أدسنس — بدون اشتراك شهري
          </span>
          <h1 className="bp-h1">
            مدونة ربحية احترافية <span className="bp-gtext">تبدأ من 250 ريال</span>
          </h1>
          <p className="bp-lead">
            قالب مخصص وسريع للجوال + صفحات السياسات + تهيئة السيو + خيار المقالات الجاهزة. اختر باقتك وابدأ اليوم.
          </p>
        </section>

        <section className="bp-sec" style={{ paddingTop: 18 }}>
          <div className="bp-pgrid">
            {PACKAGES.map((pkg) => <PricingCard key={pkg.id} pkg={pkg} />)}
          </div>
        </section>

        <section className="bp-sec" style={{ paddingTop: 6 }}>
          <div className="bp-v4-pills">
            {ADSENSE_PILLARS.map((p) => (
              <div className="bp-v4-pill" key={p.num}>
                <Icon name={p.icon} size={22} />
                <b>{p.title}</b>
                <small>{p.desc}</small>
              </div>
            ))}
          </div>
        </section>

        <section className="bp-sec" style={{ paddingTop: 8 }}>
          <div className="bp-head">
            <h2 className="bp-h2">مدونات حقيقية <span className="bp-gtext">بنيناها لعملائنا</span></h2>
          </div>
          <div className="bp-works swipe">
            {WORKS.map((w) => <WorkCard key={w.host} w={w} />)}
          </div>
        </section>

        <section className="bp-sec" style={{ paddingTop: 8 }}>
          <div className="bp-head center">
            <h2 className="bp-h2">قبل ما تطلب .. إجابات صريحة</h2>
          </div>
          <FaqList />
        </section>

        <section className="bp-sec" style={{ paddingTop: 6 }}>
          <div className="bp-v4-cta">
            <div>
              <h2 className="bp-h2" style={{ fontSize: "clamp(20px,5vw,26px)" }}>عندك سؤال أو حابب تبدأ فورًا ؟</h2>
              <p style={{ color: "#c2b6cf", fontSize: 13.5, marginTop: 4 }}>راسلنا الآن ونجهّز لك عرضك وعقدك خلال دقائق.</p>
            </div>
            <a className="bp-btn bp-btn-wa" href={WA_LINK} target="_blank" rel="noopener noreferrer">
              <WaIcon size={19} />
              راسلنا على واتساب
            </a>
          </div>
        </section>

        <footer className="bp-foot">Kareem Pro — معاينة النموذج 4 (السعر والقرار فورًا)</footer>
      </div>
    </div>
  );
}

/* ═══════════════ DESIGN 5: الجرأة الإبداعية ═══════════════ */
function Design5() {
  return (
    <div className="bp-v5">
      <div className="bp-wrap">
        <MiniHeader />

        <section className="bp-sec" style={{ paddingTop: 18, paddingBottom: 22 }}>
          <span className="bp-kicker">
            <Icon name="bolt" size={14} />
            تصميم استثنائي + تهيئة شاملة لأدسنس
          </span>
          <h1 className="bp-h1">
            لا تكتفِ بمدونة عادية .. <br />
            <span className="bp-gtext">امتلك أصلًا رقميًا يدرّ لك دخلًا</span>
          </h1>
          <p className="bp-lead">
            نبني لك مدونة تفتح بسرعة البرق على الجوال، مصممة خصيصًا لتقنع الزائر وتلبي شروط قوقل أدسنس بكل احترافية.
          </p>
          <div className="bp-btn-row">
            <a className="bp-btn bp-btn-grad" href="#v5-pricing">
              اختر باقتك الآن
              <Icon name="arrow-down-left" size={17} />
            </a>
            <a className="bp-btn bp-btn-wa" href={WA_LINK} target="_blank" rel="noopener noreferrer">
              <WaIcon size={18} />
              استشارة مجانية واتساب
            </a>
          </div>

          <div className="bp-v5-meter">
            <div className="bp-v5-meter-head">
              <b>مؤشر تجهيز مدونتك قبل التقديم لأدسنس</b>
              <span>4 / 4 مكتمل</span>
            </div>
            <div className="bp-v5-bar"><i /></div>
            <div className="bp-v5-meter-tags">
              <div className="bp-v5-mtag"><Icon name="smartphone" size={15} /> قالب سريع للجوال</div>
              <div className="bp-v5-mtag"><Icon name="shield-check" size={15} /> صفحات السياسات</div>
              <div className="bp-v5-mtag"><Icon name="search" size={15} /> سيو وأرشفة جوجل</div>
              <div className="bp-v5-mtag"><Icon name="document" size={15} /> محتوى أصلي جاهز</div>
            </div>
          </div>
        </section>

        <section className="bp-sec" id="v5-pricing">
          <div className="bp-head center">
            <span className="bp-kicker">عروض خاصة لأول تعاون</span>
            <h2 className="bp-h2">استثمر مرة واحدة .. <span className="bp-gtext">واملكها للأبد</span></h2>
          </div>
          <div className="bp-pgrid">
            {PACKAGES.map((pkg) => <PricingCard key={pkg.id} pkg={pkg} />)}
          </div>
        </section>

        <section className="bp-sec">
          <div className="bp-head">
            <span className="bp-kicker">الدليل الحي</span>
            <h2 className="bp-h2">مدونات <span className="bp-gtext">شغّالة وتجلب زيارات</span></h2>
          </div>
          <div className="bp-v5-work-grid">
            <WorkCard w={WORKS[0]} />
            <div className="bp-v5-work-stack">
              <WorkCard w={WORKS[1]} />
              <WorkCard w={WORKS[2]} />
            </div>
          </div>
        </section>

        <section className="bp-sec">
          <div className="bp-head center">
            <h2 className="bp-h2">كل ما تحتاج معرفته <span className="bp-gtext">في دقيقة</span></h2>
          </div>
          <FaqList />
        </section>

        <section className="bp-sec" style={{ paddingTop: 10 }}>
          <div className="bp-v5-cta">
            <h2 className="bp-h2">فكرتك تستاهل انطلاقة <span className="bp-gtext">احترافية حقيقية</span></h2>
            <p className="bp-lead" style={{ marginInline: "auto", marginBottom: 18 }}>
              كلمنا على واتساب الآن وخلي فريقنا يجهّز لك مدونتك من الصفر حتى التسليم.
            </p>
            <a className="bp-btn bp-btn-wa" href={WA_LINK} target="_blank" rel="noopener noreferrer">
              <WaIcon size={19} />
              ابدأ مشروع مدونتك الآن
            </a>
          </div>
        </section>

        <footer className="bp-foot">Kareem Pro — معاينة النموذج 5 (الجرأة الإبداعية)</footer>
      </div>
    </div>
  );
}

export default function BlogDesignGallery({ initialVariant = 1 }) {
  const [active, setActive] = useState(
    initialVariant >= 1 && initialVariant <= 5 ? initialVariant : 1
  );

  function selectVariant(id) {
    setActive(id);
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      url.searchParams.set("v", String(id));
      window.history.replaceState(null, "", url.toString());
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  const currentMeta = VARIANTS.find((v) => v.id === active) || VARIANTS[0];

  return (
    <div className="bp-root">
      <div className="bp-switcher">
        <div className="bp-switcher-in">
          <div className="bp-switcher-meta">
            <span className="bp-switcher-pill">
              <Icon name="eye" size={14} />
              معاينة 5 نماذج لصفحة /blog
            </span>
            <span>{currentMeta.note}</span>
          </div>
          <div className="bp-tabs" role="tablist" aria-label="اختر نموذج التصميم">
            {VARIANTS.map((v) => (
              <button
                key={v.id}
                type="button"
                role="tab"
                aria-selected={active === v.id}
                className={`bp-tab${active === v.id ? " active" : ""}`}
                onClick={() => selectVariant(v.id)}
              >
                <b>{v.id}</b>
                <span>{v.title}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {active === 1 && <Design1 />}
      {active === 2 && <Design2 />}
      {active === 3 && <Design3 />}
      {active === 4 && <Design4 />}
      {active === 5 && <Design5 />}
    </div>
  );
}
