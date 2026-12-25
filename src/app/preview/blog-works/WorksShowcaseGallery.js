"use client";

import { useState } from "react";
import "./works-preview.css";

const STYLES = [
  { id: 6, title: "إطار الجوال الحقيقي", note: "لقطات طولية حقيقية من الجوال داخل إطار آيفون أنيق" },
  { id: 1, title: "منصة العرض التفاعلية", note: "تبديل بضغطة إبهام بدون سكرول طويل" },
  { id: 2, title: "المعرض السينمائي", note: "صورة كبيرة بملء العرض + أسهم ونقاط 1/5" },
  { id: 3, title: "البطل + شبكة 2×2", note: "إبراز محفظة كريم + الـ 4 مدونات مرئية فورًا" },
  { id: 4, title: "القائمة القابلة للفتح", note: "أرقى وأنظف مساحة على الجوال (01–05)" },
  { id: 5, title: "بطاقات App Store + فلتر", note: "بطاقات أفقية مدمجة + تصفية سريعة" },
];

const WORKS = [
  {
    id: "kareemwallet",
    num: "01",
    title: "محفظة كريم",
    short: "محفظة كريم",
    host: "kareemwallet.com",
    url: "https://www.kareemwallet.com/",
    cat: "مالية",
    filter: "adsense",
    badge: "مقبولة وتعمل بأدسنس",
    liveGreen: true,
    desc: "دليل مالي وبنكي متكامل بقالب احترافي ومحتوى متصدر في نتائج البحث ومربوط بأدسنس فعليًا.",
    img: "/kareemwallet-full-row.jpg",
    mobileImg: "/mobile-kareemwallet.webp",
  },
  {
    id: "zawity",
    num: "02",
    title: "مدونة زاويتي",
    short: "زاويتي",
    host: "mycorner-sa.com",
    url: "https://www.mycorner-sa.com/",
    cat: "عامة ومتنوعة",
    filter: "general",
    badge: "تطوير شامل وهوية احترافية",
    liveGreen: false,
    desc: "مدونة عربية متعددة الأقسام بتصميم مريح وسريع على الجوال وهيكلة محتوى مهيّأة للظهور في جوجل.",
    img: "/zawity-full-row.jpg",
    mobileImg: "/mobile-zawity.webp",
  },
  {
    id: "techfixer",
    num: "03",
    title: "تيك فيكسر — TechFixer",
    short: "تيك فيكسر",
    host: "techfixer.blog",
    url: "https://www.techfixer.blog/",
    cat: "حلول تقنية",
    filter: "tech",
    badge: "حلول تقنية وتهيئة سيو",
    liveGreen: false,
    desc: "مدونة حلول تقنية منظّمة بقالب عصري وتهيئة سيو دقيقة وصفحات سياسات جاهزة لأدسنس.",
    img: "/techfixer-full-row.jpg",
    mobileImg: "/mobile-techfixer.webp",
  },
  {
    id: "aibander",
    num: "04",
    title: "مدونة الذكاء الاصطناعي",
    short: "الذكاء الاصطناعي",
    host: "ai-bander.com",
    url: "https://www.ai-bander.com/",
    cat: "ذكاء اصطناعي",
    filter: "tech",
    badge: "قالب احترافي + وضع ليلي",
    liveGreen: false,
    desc: "مدونة متخصصة في أدوات وأخبار الذكاء الاصطناعي بسرعة فائقة على الجوال وتنظيم احترافي.",
    img: "/bandar-full-row.jpg",
    mobileImg: "/mobile-aibander.webp",
  },
  {
    id: "ikareem",
    num: "05",
    title: "مدونة iKareem",
    short: "iKareem",
    host: "ikareempro.com",
    url: "https://www.ikareempro.com/",
    cat: "شروحات تقنية",
    filter: "tech",
    badge: "سيو + تصفح سريع",
    liveGreen: false,
    desc: "شروحات الذكاء الاصطناعي والماك والآيفون بهوية نظيفة وهيكلة مقالات جاهزة للأرشفة.",
    img: "/ikareem-full-row.jpg",
    mobileImg: "/mobile-ikareem.webp",
  },
];

function Icon({ name, size = 16 }) {
  return (
    <svg className="wp-ico" width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <use href={`/icons/ui.svg#${name}`} />
    </svg>
  );
}

function SectionHeading({ center = false }) {
  return (
    <div className={`wp-head${center ? " center" : ""}`}>
      <span className="wp-kicker">
        <Icon name="briefcase" size={14} />
        5 مدونات حيّة على أرض الواقع
      </span>
      <h2>
        افتحها على جوالك <span className="wp-gtext">واحكم بنفسك</span>
      </h2>
      <p>نماذج حقيقية من مدونات صممناها وطوّرناها — تصفّح السرعة والشكل وتنظيم المقالات قبل ما تقرر.</p>
    </div>
  );
}

/* ═════════ STYLE 1: منصة العرض التفاعلية ═════════ */
function Style1() {
  const [idx, setIdx] = useState(0);
  const w = WORKS[idx];
  return (
    <section className="wp-sec">
      <div className="wp-wrap">
        <SectionHeading />
        <div className="wp-s1-stage">
          <div className="wp-s1-grid">
            <div className="wp-s1-screen">
              <div className="wp-chrome">
                <span className="wp-dots"><i /><i /><i /></span>
                <span className="wp-host">{w.host}</span>
              </div>
              <div className="wp-s1-imgbox">
                <img src={w.img} alt={w.title} />
              </div>
            </div>
            <div className="wp-s1-info">
              <div>
                <span className={`wp-live-pill${w.liveGreen ? " green" : ""}`}>{w.badge}</span>
              </div>
              <h3>{w.title}</h3>
              <p>{w.desc}</p>
              <div className="wp-s1-meta">
                <span>التصنيف: {w.cat}</span>
                <span>•</span>
                <span dir="ltr">{w.host}</span>
              </div>
              <div style={{ marginTop: 4 }}>
                <a className="wp-cta-btn" href={w.url} target="_blank" rel="noopener noreferrer">
                  افتح المدونة الآن
                  <Icon name="arrow-up-right-from-square" size={15} />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="wp-s1-dock" role="tablist" aria-label="اختر مدونة للمعاينة">
          {WORKS.map((item, i) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={idx === i}
              className={`wp-s1-thumb${idx === i ? " on" : ""}`}
              onClick={() => setIdx(i)}
            >
              <img src={item.img} alt={item.title} />
              <span>{item.title}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═════════ STYLE 2: المعرض السينمائي ═════════ */
function Style2() {
  const [idx, setIdx] = useState(0);
  const w = WORKS[idx];
  const prev = () => setIdx((i) => (i - 1 + WORKS.length) % WORKS.length);
  const next = () => setIdx((i) => (i + 1) % WORKS.length);

  return (
    <section className="wp-sec">
      <div className="wp-wrap">
        <SectionHeading center />
        <div className="wp-s2-deck">
          <div className="wp-s2-card">
            <div className="wp-s2-media">
              <img src={w.img} alt={w.title} />
              <div className="wp-s2-scrim" />
              <div className="wp-s2-top">
                <span className={`wp-live-pill${w.liveGreen ? " green" : ""}`}>{w.badge}</span>
                <span className="wp-s2-counter">{idx + 1} / {WORKS.length}</span>
              </div>
            </div>
            <div className="wp-s2-overlay">
              <div>
                <h3>{w.title}</h3>
                <p>{w.desc}</p>
              </div>
              <a className="wp-cta-btn" href={w.url} target="_blank" rel="noopener noreferrer">
                معاينة حيّة
                <Icon name="arrow-up-right-from-square" size={15} />
              </a>
            </div>
          </div>

          <div className="wp-s2-controls">
            <div className="wp-s2-arrows">
              <button type="button" className="wp-s2-arrow" onClick={prev} aria-label="النموذج السابق">
                <Icon name="angle-small-right" size={20} />
              </button>
              <button type="button" className="wp-s2-arrow" onClick={next} aria-label="النموذج التالي">
                <Icon name="angle-small-left" size={20} />
              </button>
            </div>
            <div className="wp-s2-dots" role="tablist" aria-label="التنقل بين المدونات">
              {WORKS.map((item, i) => (
                <button
                  key={item.id}
                  type="button"
                  aria-label={item.title}
                  className={`wp-s2-dot${idx === i ? " on" : ""}`}
                  onClick={() => setIdx(i)}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═════════ STYLE 3: بطاقة البطل + شبكة 2×2 ═════════ */
function Style3() {
  const [hero, ...rest] = WORKS;
  return (
    <section className="wp-sec">
      <div className="wp-wrap">
        <SectionHeading />
        <a className="wp-s3-hero" href={hero.url} target="_blank" rel="noopener noreferrer">
          <div className="wp-s3-hero-img">
            <img src={hero.img} alt={hero.title} />
          </div>
          <div className="wp-s3-hero-body">
            <div>
              <span className="wp-live-pill green">{hero.badge}</span>
            </div>
            <h3>{hero.title}</h3>
            <p>{hero.desc}</p>
            <div>
              <span className="wp-cta-btn">
                افتح المدونة الآن
                <Icon name="arrow-up-right-from-square" size={15} />
              </span>
            </div>
          </div>
        </a>

        <div className="wp-s3-grid">
          {rest.map((w) => (
            <a className="wp-s3-mini" key={w.id} href={w.url} target="_blank" rel="noopener noreferrer">
              <div className="wp-s3-mini-img">
                <img src={w.img} alt={w.title} />
              </div>
              <div className="wp-s3-mini-body">
                <h3>{w.title}</h3>
                <small>{w.host} ↗</small>
                <p>{w.desc}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═════════ STYLE 4: القائمة التفاعلية القابلة للفتح ═════════ */
function Style4() {
  const [openIdx, setOpenIdx] = useState(0);
  return (
    <section className="wp-sec">
      <div className="wp-wrap">
        <SectionHeading center />
        <div className="wp-s4-list">
          {WORKS.map((w, i) => {
            const isOpen = openIdx === i;
            return (
              <div key={w.id} className={`wp-s4-item${isOpen ? " open" : ""}`}>
                <button
                  type="button"
                  className="wp-s4-trigger"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIdx(i)}
                >
                  <span className="wp-s4-num">{w.num}</span>
                  <div className="wp-s4-titles">
                    <b>{w.title}</b>
                    <span>{w.badge} · {w.host}</span>
                  </div>
                  <span className="wp-s4-chev">
                    <Icon name="angle-small-down" size={20} />
                  </span>
                </button>
                {isOpen && (
                  <div className="wp-s4-panel">
                    <div className="wp-s4-shot">
                      <img src={w.img} alt={w.title} />
                    </div>
                    <div className="wp-s4-desc">
                      <div>
                        <span className={`wp-live-pill${w.liveGreen ? " green" : ""}`}>{w.badge}</span>
                      </div>
                      <p>{w.desc}</p>
                      <div>
                        <a className="wp-cta-btn" href={w.url} target="_blank" rel="noopener noreferrer">
                          تصفّح {w.title}
                          <Icon name="arrow-up-right-from-square" size={15} />
                        </a>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ═════════ STYLE 5: بطاقات App Store المدمجة + فلتر ═════════ */
function Style5() {
  const [filter, setFilter] = useState("all");
  const list = filter === "all" ? WORKS : WORKS.filter((w) => w.filter === filter);

  return (
    <section className="wp-sec">
      <div className="wp-wrap">
        <SectionHeading />
        <div className="wp-s5-filters" role="tablist" aria-label="تصفية المدونات">
          {[
            { id: "all", label: "الكل (5)" },
            { id: "adsense", label: "مقبولة في أدسنس" },
            { id: "tech", label: "تقنية وذكاء اصطناعي" },
            { id: "general", label: "عامة ومتنوعة" },
          ].map((f) => (
            <button
              key={f.id}
              type="button"
              role="tab"
              aria-selected={filter === f.id}
              className={`wp-s5-fbtn${filter === f.id ? " on" : ""}`}
              onClick={() => setFilter(f.id)}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="wp-s5-grid">
          {list.map((w) => (
            <a key={w.id} className="wp-s5-row" href={w.url} target="_blank" rel="noopener noreferrer">
              <div className="wp-s5-thumb">
                <img src={w.img} alt={w.title} />
              </div>
              <div className="wp-s5-body">
                <div>
                  <span className={`wp-live-pill${w.liveGreen ? " green" : ""}`}>{w.badge}</span>
                </div>
                <h3>{w.title}</h3>
                <p>{w.desc}</p>
                <div className="wp-s5-foot">
                  <code>{w.host}</code>
                  <span>
                    افتح <Icon name="arrow-up-right-from-square" size={13} />
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═════════ STYLE 6: إطار الجوال الحقيقي (Real Mobile Frame) ═════════ */
function Style6() {
  const [idx, setIdx] = useState(0);
  const w = WORKS[idx];
  const prev = () => setIdx((i) => (i - 1 + WORKS.length) % WORKS.length);
  const next = () => setIdx((i) => (i + 1) % WORKS.length);

  return (
    <section className="wp-sec">
      <div className="wp-wrap">
        <SectionHeading center />

        <div className="wp-s6-pills" role="tablist" aria-label="اختر مدونة للمعاينة على الجوال">
          {WORKS.map((item, i) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={idx === i}
              className={`wp-s6-pill${item.liveGreen ? " green" : ""}${idx === i ? " on" : ""}`}
              onClick={() => setIdx(i)}
            >
              <i aria-hidden="true" />
              <span>{item.short}</span>
            </button>
          ))}
        </div>

        <div className="wp-s6-stage">
          <div className="wp-s6-info">
            <div>
              <span className={`wp-live-pill${w.liveGreen ? " green" : ""}`}>{w.badge}</span>
            </div>
            <h3 className="wp-s6-title">{w.title}</h3>
            <p className="wp-s6-desc">{w.desc}</p>
            <span className="wp-s6-host">{w.host}</span>

            <div className="wp-s6-actions">
              <a className="wp-cta-btn" href={w.url} target="_blank" rel="noopener noreferrer">
                افتح المدونة على جوالك الآن
                <Icon name="arrow-up-right-from-square" size={15} />
              </a>
            </div>

            <div className="wp-s6-desktop-list">
              {WORKS.map((item, i) => (
                <button
                  key={item.id}
                  type="button"
                  className={`wp-s6-drow${idx === i ? " on" : ""}`}
                  onClick={() => setIdx(i)}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <span className="wp-s6-dnum">{item.num}</span>
                    <div>
                      <b>{item.title}</b>
                      <small>{item.badge}</small>
                    </div>
                  </div>
                  <Icon name="angle-small-left" size={18} />
                </button>
              ))}
            </div>
          </div>

          <div className="wp-s6-phone-col">
            <div className="wp-s6-phone-wrap">
              <button type="button" className="wp-phone-nav" onClick={prev} aria-label="المدونة السابقة">
                <Icon name="angle-small-right" size={20} />
              </button>

              <a
                className="wp-phone"
                href={w.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`افتح ${w.title}`}
              >
                <div className="wp-phone-inner">
                  <span className="wp-phone-notch" aria-hidden="true" />
                  <img className="wp-phone-screen" src={w.mobileImg} alt={`معاينة جوال — ${w.title}`} />
                </div>
              </a>

              <button type="button" className="wp-phone-nav" onClick={next} aria-label="المدونة التالية">
                <Icon name="angle-small-left" size={20} />
              </button>
            </div>

            <div className="wp-s6-footbar">
              <span dir="ltr">{idx + 1} / {WORKS.length}</span>
              <div className="wp-s6-dots">
                {WORKS.map((item, i) => (
                  <button
                    key={item.id}
                    type="button"
                    aria-label={item.title}
                    className={`wp-s6-dot${idx === i ? " on" : ""}`}
                    onClick={() => setIdx(i)}
                  />
                ))}
              </div>
              <span>لقطة حقيقية من الجوال</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function WorksShowcaseGallery({ initialVariant = 6 }) {
  const [active, setActive] = useState(
    initialVariant >= 1 && initialVariant <= 6 ? initialVariant : 6
  );

  function selectStyle(id) {
    setActive(id);
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      url.searchParams.set("v", String(id));
      window.history.replaceState(null, "", url.toString());
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  const currentMeta = STYLES.find((s) => s.id === active) || STYLES[0];

  return (
    <div className="wp-root">
      <div className="wp-switcher">
        <div className="wp-switcher-in">
          <div className="wp-meta">
            <span className="wp-meta-pill">
              <Icon name="eye" size={14} />
              5 نماذج لعرض المدونات
            </span>
            <span>{currentMeta.note}</span>
          </div>
          <div className="wp-tabs" role="tablist" aria-label="اختر أسلوب العرض">
            {STYLES.map((s) => (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={active === s.id}
                className={`wp-tab${active === s.id ? " active" : ""}`}
                onClick={() => selectStyle(s.id)}
              >
                <b>{s.id}</b>
                <span>{s.title}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {active === 6 && <Style6 />}
      {active === 1 && <Style1 />}
      {active === 2 && <Style2 />}
      {active === 3 && <Style3 />}
      {active === 4 && <Style4 />}
      {active === 5 && <Style5 />}
    </div>
  );
}
