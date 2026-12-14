# -*- coding: utf-8 -*-
"""يولّد صفحات الخدمات الستاتيك في public/ من scripts/services_data.py
تشغيل:  python3 scripts/build_services.py
"""
import os, re, sys, json, html as H
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from services_data import *

SEO = json.load(open(os.path.join(os.path.dirname(__file__), 'seo-pages.json'), encoding='utf-8'))
for service in SERVICES.values():
    spec = SEO['pages'].get(service['url'])
    if spec:
        service['title'], service['desc'] = spec['title'], spec['description']
regional_faq = [SEO['regionalFaq']['question'], SEO['regionalFaq']['answer']]
if not any(q == regional_faq[0] for q, _ in FAQS):
    FAQS.append(regional_faq)

ROOT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'public')
BASE_CSS = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'base.css'), encoding='utf-8').read()
SITE = "https://kareempro.com"

FONTS = """<style>
@font-face{font-family:'FrutigerArabic';src:url('/FrutigerLTArabic45Light.woff2') format('woff2'),url('/FrutigerLTArabic45Light.ttf') format('truetype');font-weight:300;font-display:swap}
@font-face{font-family:'FrutigerArabic';src:url('/FrutigerLTArabic55Roman.woff2') format('woff2'),url('/FrutigerLTArabic55Roman.ttf') format('truetype');font-weight:400;font-display:swap}
@font-face{font-family:'FrutigerArabic';src:url('/FrutigerLTArabic65Bold.woff2') format('woff2'),url('/FrutigerLTArabic65Bold.ttf') format('truetype');font-weight:700;font-display:swap}
@font-face{font-family:'FrutigerArabic';src:url('/frutigerltarabic75black.woff2') format('woff2'),url('/frutigerltarabic75black.ttf') format('truetype');font-weight:900;font-display:swap}
</style>"""

WA_SVG = ('<svg class="i-wa ui-icon brand-icon brand-icon--whatsapp" aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5.1-1.3A10 10 0 1 0 12 2Zm5.5 14.1c-.2.6-1.2 1.2-1.7 1.2-.4 0-1 .1-3.3-.9-2.8-1.2-4.5-4-4.6-4.2-.1-.2-1.1-1.4-1.1-2.7s.7-1.9.9-2.2c.2-.2.5-.3.6-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.3.5-.3.3c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6 0l.9-1c.2-.2.3-.2.5-.1l2 .9c.2.1.4.2.4.3 0 .2 0 .8-.2 1.3Z"/></svg>')
DOWN_SVG = '<svg class="i-ln ui-icon" aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><use href="/icons/ui.svg#eye"></use></svg>'
CHK = '<svg class="ui-icon" width="24" height="24" aria-hidden="true" viewBox="0 0 24 24" fill="currentColor"><use href="/icons/ui.svg#check"></use></svg>'
XX  = '<svg class="ui-icon" width="24" height="24" aria-hidden="true" viewBox="0 0 24 24" fill="currentColor"><use href="/icons/ui.svg#minus"></use></svg>'
SHIELD = '<svg class="ui-icon" width="24" height="24" aria-hidden="true" viewBox="0 0 24 24" fill="currentColor"><use href="/icons/ui.svg#shield-check"></use></svg>'
MIC = '<svg class="ui-icon" width="24" height="24" aria-hidden="true" viewBox="0 0 24 24" fill="currentColor"><use href="/icons/ui.svg#microphone"></use></svg>'
GO = '<span class="shot-go">%s<svg class="ui-icon" width="24" height="24" aria-hidden="true" viewBox="0 0 24 24" fill="currentColor"><use href="/icons/ui.svg#arrow-up-right-from-square"></use></svg></span>'

def wa(msg):
    from urllib.parse import quote
    return "https://wa.me/%s?text=%s" % (WA_PHONE, quote(msg, safe=''))

def tabbar(cur):
    out = []
    for k in ORDER:
        s = SERVICES[k]
        cls = 'tab on' if k == cur else 'tab'
        out.append('<a class="%s" href="%s"><svg viewBox="0 0 24 24">%s</svg>%s</a>' % (cls, s['url'], ICO[k], s['tab']))
    return '<div class="tabbar"><nav class="tabs">%s</nav></div>' % ''.join(out)

def timeline(tl):
    cols = []
    for i, (t, d) in enumerate(tl):
        cols.append('<div class="tlx-col"><span class="tlx-num">0%d</span><span class="tlx-mark"><i></i></span>'
                    '<h2 class="tlx-t">%s</h2><p class="tlx-d">%s</p></div>' % (i+1, t, d))
    return '<div class="tlx"><div class="tlx-grid">%s</div></div>' % ''.join(cols)

def pains(items):
    out = []
    for bad, txt, good in items:
        out.append('<div class="pain"><span class="pain-x">%s%s</span>'
                   '<p style="color:#cbbccb;font-weight:300;font-size:.92rem;line-height:1.9;margin-bottom:.9rem">%s</p>'
                   '<div class="pain-v">%s<span>%s</span></div></div>' % (XX, bad, txt, CHK, good))
    return '<div class="pain-grid">%s</div>' % ''.join(out)

def proof(s):
    out = ''
    if s.get('shots'):
        cards = []
        for sh in s['shots']:
            img, url, name, sub, href, btn = sh
            cards.append('<a class="shot" href="%s" target="_blank" rel="noopener noreferrer">'
                '<div class="shot-bar"><span class="dot"></span><span class="dot"></span><span class="dot"></span>'
                '<span class="shot-url">%s</span></div>'
                '<img src="/%s" alt="%s — %s" width="1200" height="750" loading="lazy" />'
                '<div class="shot-cap"><div><b>%s</b><span>%s</span></div>%s</div></a>'
                % (href, url, img, name, sub, name, sub, GO % 'عرض النموذج'))
        out += '<div class="showcase">%s</div>' % ''.join(cards)
    if s.get('sites'):
        cards = []
        for name, dom, desc, href, theme in s['sites']:
            mini = ''.join('<div class="m-card"><div class="m-img"></div><div class="m-l"></div><div class="m-l s"></div></div>' for _ in range(3))
            cards.append('<a class="sitecard" href="%s" target="_blank" rel="noopener noreferrer">'
                '<div class="mock"><div class="mock-bar"><i></i><i></i><i></i><span>%s</span></div>'
                '<div class="mock-screen" style="%s">'
                '<div class="m-top"><span class="m-logo"></span><span class="m-nav"><i></i><i></i><i></i></span><span class="m-cta"></span></div>'
                '<div class="m-h1"></div><div class="m-h2"></div>'
                '<div class="m-strip"><i></i><i></i><i></i><i></i></div>'
                '<div class="m-grid">%s</div></div></div>'
                '<div class="site-body"><b>%s</b><code>%s</code><p>%s</p>%s</div></a>'
                % (href, dom, theme, mini, name, dom, desc, GO % 'عرض النموذج'))
        out += '<div class="sitegrid">%s</div>' % ''.join(cards)
    if s.get('chips'):
        chips = ''.join('<div class="pchip"><img src="/clients/%s.webp" alt="" width="200" height="110" loading="lazy" /></div>' % c for c in s['chips'])
        out += '<div class="proofchips">%s</div>' % chips
        if s.get('chipNote'):
            out += '<p class="proofnote">%s</p>' % s['chipNote']
    return out

def voice_block():
    return ('<div class="voice"><div class="voice-badge">%s</div><div>'
      '<span class="sec-tag">شهادة صوتية من صاحب المنصة</span>'
      '<div class="player"><button class="play-btn" id="playBtn" aria-label="تشغيل الشهادة الصوتية">'
      '<svg class="ui-icon" width="24" height="24" aria-hidden="true" viewBox="0 0 24 24" fill="currentColor"><use href="/icons/ui.svg#play"></use></svg></button>'
      '<div class="bars" id="bars"></div><span class="p-time" id="pTime">0:00</span>'
      '<audio id="au" preload="none" src="/testimonials/qudrat-owner.mp3"></audio></div>'
      '<p class="quote">«كنت محتاج منصة تكون باسمي أنا، مش مجرد قناة أو مجموعة. كريم فهم الفكرة من أول جلسة، '
      'وسلّمني منصة وتطبيق بلوحة تحكم أقدر أضيف فيها الدروس بنفسي. النتيجة إن الطلاب بقوا يشتركوا مباشرة.»</p>'
      '<div class="voice-who"><b>أ. المغربي</b> — مؤسس منصة قدرات المغربي</div></div></div>' % MIC)

def logos_band():
    imgs = ''.join('<img src="/clients/%s.webp" alt="%s" width="200" height="110" loading="lazy" />' % (c, a) for c, a in LOGOS)
    return ('<section class="rv" style="padding-top:1rem"><div class="wrap center">'
      '<span class="sec-tag">من وثقوا بنا</span>'
      '<h2 class="sec-title">جهات <span class="g-text">حكومية وتعليمية وتجارية</span> اشتغلنا معها</h2>'
      '<p class="sec-sub">أكثر من 50 جهة داخل المملكة وخارجها على مدار 11 عامًا.</p></div>'
      '<div class="wrap"><div class="lg-band"><div class="lg-wall">%s</div></div></div></section>' % imgs)

def compare():
    a = ''.join('<li>%s<span>%s</span></li>' % (XX, x) for x in CMP_A)
    b = ''.join('<li>%s<span>%s</span></li>' % (CHK, x) for x in CMP_B)
    return ('<section class="rv"><div class="wrap center">'
      '<span class="sec-tag">لماذا نظام خاص بك</span>'
      '<h2 class="sec-title">نظامك الخاص <span class="g-text">مقابل</span> الحلول الجاهزة</h2>'
      '<p class="sec-sub">هذه هي الفروق التي تظهر بعد أول سنة من التشغيل.</p>'
      '<div class="cmp"><div class="cmp-col cmp-a"><div class="cmp-h">حل جاهز باشتراك شهري</div><ul>%s</ul></div>'
      '<div class="cmp-col cmp-b"><div class="cmp-h">نظامك مع <span class="g-text">Kareem Pro</span></div><ul>%s</ul></div>'
      '</div></div></section>' % (a, b))

def steps():
    out = ''.join('<div class="step"><div class="step-n">%d</div><h3>%s</h3><p>%s</p></div>' % (i+1, t, d)
                  for i, (t, d) in enumerate(STEPS))
    return ('<section class="rv"><div class="wrap center"><span class="sec-tag">كيف نعمل</span>'
      '<h2 class="sec-title">من الفكرة إلى <span class="g-text">الإطلاق</span> في 4 خطوات</h2>'
      '<div class="steps">%s</div></div></section>' % out)

def service_packages(svc_tab):
    catalog = json.load(open(os.path.join(ROOT, 'pricing-catalog.json'), encoding='utf-8'))
    url = next((s['url'] for s in SERVICES.values() if s['tab'] == svc_tab), '/platforms')
    packages = next(s['packages'] for s in catalog if s['url'] == url)
    return [(p['name'].split('|')[0], p['name'].split('|')[1].replace('**', ''),
             format(p['price'], ','), p['is_featured'], p['features'].replace('**', '').split('\n')) for p in packages]

def pricing(svc_tab):
    cards = []
    catalog = json.load(open(os.path.join(ROOT, 'pricing-catalog.json'), encoding='utf-8'))
    url = next((s['url'] for s in SERVICES.values() if s['tab'] == svc_tab), '/platforms')
    service_id = next(s['id'] for s in catalog if s['url'] == url)
    display = json.load(open(os.path.join(ROOT, 'pricing-display.json'), encoding='utf-8'))
    for tier, (name, sub, price, best, feats) in enumerate(service_packages(svc_tab)):
        references = display.get('beforePrices', {}).get(service_id, [])
        additions = display.get('beforeIncrease', {}).get(service_id, display['defaultBeforeIncrease'])
        before = references[tier] if tier < len(references) else None
        lis = ''.join('<li>%s<span>%s</span></li>' % (CHK, f) for f in feats)
        current = next(s['packages'][tier] for s in catalog if s['id'] == service_id)
        delivery = '<p class="price-delivery">المدة التقديرية: %s</p>' % H.escape(current['deliveryLabel'])
        tag = '<span class="pk-tag">الأكثر طلبًا</span>' if best else ''
        before_html = ('<div class="price-before"><span>قبل</span><del dir="ltr">%s</del><span class="riyal-symbol" role="img" aria-label="ريال سعودي"></span></div>' % format(before, ',')) if before else ''
        href = '/checkout?service=%s&tier=%s' % (service_id, ['basic', 'featured', 'professional'][tier])
        cards.append('<div class="pk%s">%s<span class="pk-name">%s</span><span class="pk-sub">%s</span>'
          '<p class="pricing-launch-badge"><span aria-hidden="true">❤️</span> أسعار خاصة لأول تعاون</p>%s'
          '<div class="pk-price"><span class="pk-from">%s</span><span class="pk-val">%s</span>'
          '<span class="pk-cur riyal-symbol" role="img" aria-label="ريال سعودي"></span></div>'
          '%s<ul class="pk-list">%s</ul>'
          '<a class="pk-cta" href="%s" target="_blank" rel="noopener">اطلب هذه الباقة</a></div>'
          % (' pk-best' if best else '', tag, name, sub, before_html, 'بعد' if before else '', price, delivery, lis, href))
    return ('<section id="pricing" class="rv"><div class="wrap center"><span class="sec-tag">الباقات والأسعار</span>'
      '<h2 class="sec-title">أسعار <span class="g-text">واضحة</span> .. بدون مفاجآت</h2>'
      '<div class="pk-grid">%s</div>'
      '<p class="pk-note">الأسعار <span class="riyal-symbol" role="img" aria-label="ريال سعودي"></span> وتشمل التنفيذ الكامل والتسليم .. ولا تشمل الرسوم الخارجية '
      '(الدومين، الاستضافة، حساب Apple Developer وGoogle Play). الفاتورة الرسمية متاحة عند الطلب.</p>'
      '</div></section>' % ''.join(cards))

def guarantees():
    out = ''.join('<div>%s%s</div>' % (SHIELD, g) for g in GRS)
    return '<section class="rv" style="padding-top:0"><div class="wrap center"><div class="gr">%s</div></div></section>' % out

def faq_block(extra, blogger=False):
    items = FAQS + list(extra)
    if blogger:
        packages = next(s['packages'] for s in json.load(open(os.path.join(ROOT, 'pricing-catalog.json'), encoding='utf-8')) if s['id'] == 'blog')
        labels = [p['deliveryLabel'] for p in packages]
        answer = 'المدة التقديرية %s للأساسية، و%s للمتميزة، و%s للاحترافية، بعد استلام البيانات والمقدّم. ويُحدد الجدول النهائي حسب نطاق المشروع.' % tuple(labels)
        items = [(q, answer if q == 'كم تستغرق مدة التنفيذ ؟' else a) for q, a in items]
    out = ''.join('<details class="q"><summary>%s</summary><p>%s</p></details>' % (q, a) for q, a in items)
    return ('<section class="rv"><div class="wrap center"><span class="sec-tag">أسئلة شائعة</span>'
      '<h2 class="sec-title">قبل أن تبدأ</h2><div class="faq">%s</div></div></section>' % out), items

def final(s):
    return ('<section class="rv"><div class="wrap"><div class="final">'
      '<h2>%s</h2>'
      '<p><span class="final-big">ابدأ باستشارة مجانية</span>'
      '<span class="final-sub">نفهم فكرتك ونعطيك تصورًا واضحًا بالمدة والتكلفة، بدون أي التزام.</span></p>'
      '<a class="btn btn-wa" href="%s" target="_blank" rel="noopener">%s%s</a>'
      '<small>الرد خلال لحظات · فاتورة رسمية متاحة · تعاقد واضح قبل البدء</small>'
      '</div></div></section>' % (s['final'], wa(waMsg(s)), WA_SVG, s['cta']))

def waMsg(s):
    return 'السلام عليكم، دخلت من صفحة %s في موقع Kareem Pro، و%s 🙏' % (s['tab'], s['cta'])

FOOT = """<footer>
  <div class="ft-top"><nav class="ft-links">
    <a href="/">الموقع الرئيسي</a>
    <a href="/#services">كل الخدمات</a>
    <a href="#pricing">الباقات والأسعار</a>
    <a href="/refund-policy.html">سياسة الاسترداد</a>
  </nav></div>
  <div class="ft-copy">Kareem Pro <span data-current-year>2026</span> — جميع الحقوق محفوظة</div>
</footer>"""

FOOT = FOOT.replace('<div class="ft-copy">', open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'payment-methods.html'), encoding='utf-8').read() + '<div class="ft-copy">')

SCRIPT = """<script>
(function(){
  var p=document.getElementById('prog');
  window.addEventListener('scroll',function(){var h=document.documentElement;
    p.style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight)*100)+'%';},{passive:true});
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{threshold:.12});
  document.querySelectorAll('.rv').forEach(function(el){io.observe(el);});
  var cio=new IntersectionObserver(function(es){es.forEach(function(en){
    if(!en.isIntersecting)return; cio.unobserve(en.target);
    var el=en.target,end=+el.dataset.count,sfx=el.dataset.suffix||'',pfx=el.dataset.prefix||'',t0=null;
    function step(ts){if(!t0)t0=ts;var q=Math.min((ts-t0)/1100,1);
      el.textContent=pfx+Math.round(end*(1-Math.pow(1-q,3)))+sfx;if(q<1)requestAnimationFrame(step);}
    requestAnimationFrame(step);});},{threshold:.6});
  document.querySelectorAll('[data-count]').forEach(function(el){cio.observe(el);});
  var bars=document.getElementById('bars');
  if(bars){
    var Hh=[7,13,20,11,26,17,30,22,14,27,19,33,24,12,29,16,23,31,18,10,25,15,28,21,9,26,17,32,13,20,11,24,30,16,22,12,27,19,8,14];
    Hh.forEach(function(x){var i=document.createElement('i');i.style.height=x+'px';bars.appendChild(i);});
    var au=document.getElementById('au'),btn=document.getElementById('playBtn'),t=document.getElementById('pTime'),all=bars.querySelectorAll('i');
    function fmt(s){s=Math.floor(s||0);return Math.floor(s/60)+':'+('0'+(s%60)).slice(-2);}
    btn.addEventListener('click',function(){
      if(au.paused){au.play().then(function(){btn.innerHTML='<svg class="ui-icon" width="24" height="24" aria-hidden="true" viewBox="0 0 24 24" fill="currentColor"><use href="/icons/ui.svg#pause"></use></svg>';})
        .catch(function(){t.textContent='قريبًا';});}
      else{au.pause();btn.innerHTML='<svg class="ui-icon" width="24" height="24" aria-hidden="true" viewBox="0 0 24 24" fill="currentColor"><use href="/icons/ui.svg#play"></use></svg>';}});
    au.addEventListener('timeupdate',function(){var q=au.duration?au.currentTime/au.duration:0;t.textContent=fmt(au.currentTime);
      all.forEach(function(el,i){el.classList.toggle('on',i/all.length<=q);});});
    au.addEventListener('error',function(){t.textContent='قريبًا';});
  }
})();
</script>"""

def jsonld(s, faq_items):
    svc = {"@context":"https://schema.org","@type":"Service","name":s['tab'],
     "serviceType":s['tab'],"areaServed":SEO['areaServed'],
     "provider":{"@type":"Organization","name":"Kareem Pro","url":SITE,"logo":SITE+"/logo-transparent.png"},
     "url":SITE+s['url'],
     "offers":[{"@type":"Offer","name":n,"price":p.replace(',',''),"priceCurrency":"SAR"} for n,_,p,_,_ in service_packages(s['tab'])]}
    faq = {"@context":"https://schema.org","@type":"FAQPage","mainEntity":[
      {"@type":"Question","name":q,"acceptedAnswer":{"@type":"Answer","text":a}} for q,a in faq_items]}
    bc = {"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[
      {"@type":"ListItem","position":1,"name":"الرئيسية","item":SITE+"/"},
      {"@type":"ListItem","position":2,"name":"الخدمات","item":SITE+"/platforms"},
      {"@type":"ListItem","position":3,"name":s['tab'],"item":SITE+s['url']}]}
    return '\n'.join('<script type="application/ld+json">%s</script>' % json.dumps(x, ensure_ascii=False, separators=(',',':')) for x in (svc, faq, bc))

def page(k):
    s = SERVICES[k]
    faq_html, faq_items = faq_block(s.get('faqExtra', []), s['url'] == '/blog')
    body_proof = proof(s)
    out = """<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<meta name="theme-color" content="#0a0e26" />
<title>{title}</title>
<link rel="stylesheet" href="/pricing.css" />
<link rel="stylesheet" href="/work-preview.css" />
<script type="module" src="/pricing.js"></script>
<meta name="description" content="{desc}" />
<meta name="keywords" content="{kw}" />
<meta name="robots" content="index, follow, max-image-preview:large" />
<meta name="author" content="Kareem Pro" />
<meta name="geo.region" content="SA" />
<link rel="canonical" href="{site}{url}" />
<link rel="icon" type="image/svg+xml" sizes="any" href="/favicon-v3.svg" />
<link rel="apple-touch-icon" href="/apple-touch-icon-v3.png" />
<link rel="preload" as="font" type="font/woff2" href="/FrutigerLTArabic55Roman.woff2" crossorigin />
<link rel="preload" as="font" type="font/woff2" href="/frutigerltarabic75black.woff2" crossorigin />
<meta property="og:title" content="{title}" />
<meta property="og:description" content="{desc}" />
<meta property="og:type" content="website" />
<meta property="og:locale" content="ar_SA" />
<meta property="og:site_name" content="Kareem Pro" />
<meta property="og:url" content="{site}{url}" />
<meta property="og:image" content="{site}/og-banner-v2.jpg" />
<meta property="og:image:type" content="image/jpeg" />
<meta property="og:image:width" content="1200" />
<meta property="og:image:height" content="630" />
<meta property="og:image:alt" content="Kareem Pro — تصميم وبرمجة منصات ومواقع وتطبيقات" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="{title}" />
<meta name="twitter:description" content="{desc}" />
<meta name="twitter:image" content="{site}/og-banner-v2.jpg" />
<meta name="twitter:image:alt" content="Kareem Pro — تصميم وبرمجة منصات ومواقع وتطبيقات" />
{ld}
{fonts}
<style>{css}</style>
<link rel="stylesheet" href="/site-tools.css" />
<script src="/site-tools.js" defer></script>
</head>
<body>
<div id="prog"></div>

<nav>
  <a class="nav-logo" href="/">
    <div><b>KAREEM<span class="g-text"> PRO</span></b><span>منصات · متاجر · تطبيقات</span></div>
    <img src="/logo-transparent.png" alt="Kareem Pro" width="36" height="36" />
  </a>
  <a class="nav-cta" href="{waurl}" target="_blank" rel="noopener">{wasvg}اطلب الآن</a>
</nav>

{tabs}

<header class="hero" id="top">
  <div class="wrap">
    <span class="eyebrow"><span class="e-ico"><svg viewBox="0 0 24 24">{ico}</svg></span>{eyebrow}</span>
    <h1>{h1}</h1>
    <p class="lead">{lead}</p>
    {timeline}
    <div class="btns">
      <a class="btn btn-wa" href="{waurl}" target="_blank" rel="noopener">{wasvg}{cta}</a>
      <a class="btn btn-ghost" href="#proof">{down}شاهد نماذج حقيقية</a>
    </div>
    <div class="trust">
      <div><b data-count="11" data-prefix="+">+11</b>سنة خبرة</div>
      <div><b data-count="50" data-prefix="+">+50</b>جهة وثقت بنا</div>
      <div><b data-count="2000" data-prefix="+">+2000</b>عميل خدمناه</div>
      <div><b data-count="100" data-suffix="%">100%</b>ملكية كاملة لك</div>
    </div>
  </div>
</header>

<section class="rv">
  <div class="wrap center">
    <span class="sec-tag">نتكلم بصراحة</span>
    <h2 class="sec-title">لو دي مشاكلك .. <span class="g-text">فأنت في المكان الصح</span></h2>
    <p class="sec-sub">{painSub}</p>
    {pains}
  </div>
</section>

<section id="proof" class="rv">
  <div class="wrap center">
    <span class="sec-tag">نماذج على أرض الواقع</span>
    <h2 class="sec-title">{proofTitle}</h2>
    <p class="sec-sub">{proofSub}</p>
    {proof}
  </div>
</section>

{logos}
{compare}
{steps}
{pricing}
{guarantees}
{faq}
{final}
{footer}
<a class="float" href="{waurl}" target="_blank" rel="noopener">{wasvg}{cta}</a>
{script}
</body>
</html>
""".format(title=s['title'], desc=s['desc'], kw=s['kw'], site=SITE, url=s['url'],
           ld=jsonld(s, faq_items), fonts=FONTS, css=BASE_CSS,
           waurl=wa(waMsg(s)), wasvg=WA_SVG, down=DOWN_SVG,
           tabs=tabbar(k), ico=ICO[k], eyebrow=s['eyebrow'], h1=s['h1'], lead=s['lead'],
           timeline=timeline(s['tl']), cta=s['cta'], painSub=s['painSub'], pains=pains(s['pains']),
           proofTitle=s['proofTitle'], proofSub=s['proofSub'], proof=body_proof,
           logos='', compare=compare(), steps=steps(), pricing=pricing(s['tab']),
           guarantees=guarantees(), faq=faq_html, final=final(s), footer=FOOT, script=SCRIPT)
    if s.get('hideProof'):  # صفحة بلا نماذج حيّة: نشيل قسم النماذج وزرار «شاهد نماذج حقيقية»
        out = re.sub(r'\n<section id="proof".*?</section>\n', '\n', out, count=1, flags=re.S)
        out = re.sub(r'\n\s*<a class="btn btn-ghost" href="#proof">.*?</a>', '', out, count=1, flags=re.S)
    return out

if __name__ == '__main__':
    for k in ORDER:
        out = os.path.join(ROOT, SERVICES[k]['file'])
        open(out, 'w', encoding='utf-8').write(page(k))
        print('✓', SERVICES[k]['file'], '%.0f KB' % (os.path.getsize(out)/1024))

# ── صفحة التجميع /platforms ──────────────────────────────────────────────
HUB_CSS = """
.svc-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:1.2rem;margin-top:3rem;text-align:start}
.svc{display:flex;flex-direction:column;gap:.7rem;text-decoration:none;border:1px solid var(--border);border-radius:22px;
  padding:1.9rem 1.7rem;background:linear-gradient(165deg,rgba(24,30,74,.62),rgba(15,20,52,.3));
  transition:transform .35s,border-color .35s,box-shadow .35s}
.svc:hover{transform:translateY(-8px);border-color:rgba(217,24,122,.5);box-shadow:0 26px 58px rgba(0,0,0,.45)}
.svc-ico{width:56px;height:56px;border-radius:16px;background:var(--grad);display:flex;align-items:center;justify-content:center;
  box-shadow:0 8px 24px rgba(217,24,122,.4)}
.svc-ico svg{width:29px;height:29px;fill:none;stroke:#fff;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.svc b{font-weight:900;font-size:1.2rem;color:#fbf3fb;line-height:1.5}
.svc p{color:#ddd0dd;font-weight:400;font-size:.92rem;line-height:1.85;flex:1;margin-bottom:.4rem}
.svc .shot-go{align-self:flex-start}
"""

def hub():
    cards = []
    for k in ORDER:
        s = SERVICES[k]
        cards.append('<a class="svc" href="%s"><span class="svc-ico"><svg viewBox="0 0 24 24">%s</svg></span>'
          '<b>%s</b><p>%s</p>%s</a>' % (s['url'], ICO[k], s['tab'], s['lead'], GO % 'اعرف التفاصيل'))
    faq_html, faq_items = faq_block([])
    title = SEO['pages']['/platforms']['title']
    desc = SEO['pages']['/platforms']['description']
    ld = [{"@context":"https://schema.org","@type":"ItemList","name":"خدمات Kareem Pro","itemListElement":[
            {"@type":"ListItem","position":i+1,"name":SERVICES[k]['tab'],"url":SITE+SERVICES[k]['url']}
            for i,k in enumerate(ORDER)]},
          {"@context":"https://schema.org","@type":"FAQPage","mainEntity":[
            {"@type":"Question","name":q,"acceptedAnswer":{"@type":"Answer","text":a}} for q,a in faq_items]}]
    ldhtml = '\n'.join('<script type="application/ld+json">%s</script>' % json.dumps(x, ensure_ascii=False, separators=(',',':')) for x in ld)
    msg = 'السلام عليكم، دخلت من صفحة الخدمات في موقع Kareem Pro وأريد الاستفسار 🙏'
    return """<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<meta name="theme-color" content="#0a0e26" />
<title>{title}</title>
<meta name="description" content="{desc}" />
<meta name="keywords" content="تصميم مواقع, إنشاء متجر إلكتروني, إنشاء منصة تعليمية, نظام حجز مواعيد, بوابة عملاء, منصة جمعية خيرية, إنشاء مدونة ربحية, برمجة تطبيقات" />
<meta name="robots" content="index, follow, max-image-preview:large" />
<meta name="geo.region" content="SA" />
<link rel="canonical" href="{site}/platforms" />
<link rel="icon" type="image/svg+xml" sizes="any" href="/favicon-v3.svg" />
<link rel="preload" as="font" type="font/woff2" href="/FrutigerLTArabic55Roman.woff2" crossorigin />
<link rel="preload" as="font" type="font/woff2" href="/frutigerltarabic75black.woff2" crossorigin />
<meta property="og:title" content="{title}" />
<meta property="og:description" content="{desc}" />
<meta property="og:type" content="website" />
<meta property="og:locale" content="ar_SA" />
<meta property="og:site_name" content="Kareem Pro" />
<meta property="og:url" content="{site}/platforms" />
<meta property="og:image" content="{site}/og-banner-v2.jpg" />
<meta property="og:image:type" content="image/jpeg" />
<meta property="og:image:width" content="1200" />
<meta property="og:image:height" content="630" />
<meta property="og:image:alt" content="Kareem Pro — تصميم وبرمجة منصات ومواقع وتطبيقات" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="{title}" />
<meta name="twitter:description" content="{desc}" />
<meta name="twitter:image" content="{site}/og-banner-v2.jpg" />
<meta name="twitter:image:alt" content="Kareem Pro — تصميم وبرمجة منصات ومواقع وتطبيقات" />
{ld}
{fonts}
<style>{css}{hubcss}</style>
<link rel="stylesheet" href="/site-tools.css" />
<script src="/site-tools.js" defer></script>
</head>
<body>
<div id="prog"></div>
<nav>
  <a class="nav-logo" href="/">
    <div><b>KAREEM<span class="g-text"> PRO</span></b><span>منصات · متاجر · تطبيقات</span></div>
    <img src="/logo-transparent.png" alt="Kareem Pro" width="36" height="36" />
  </a>
  <a class="nav-cta" href="{waurl}" target="_blank" rel="noopener">{wasvg}اطلب الآن</a>
</nav>

<header class="hero" id="top" style="padding-top:7rem">
  <div class="wrap">
    <span class="eyebrow"><span class="e-ico"><svg viewBox="0 0 24 24">{ico}</svg></span>خدماتنا الرقمية</span>
    <h1>نبني لك <span class="g-text">النظام الذي يشغّل عملك</span> .. باسمك وملكيتك</h1>
    <p class="lead">متجر إلكتروني · منصة تعليمية · نظام حجز مواعيد · بوابة عملاء · منصة جمعية · مدونة ربحية — اختر الأقرب لنشاطك.</p>
    <div class="svc-grid">{cards}</div>
    <div class="trust">
      <div><b data-count="11" data-prefix="+">+11</b>سنة خبرة</div>
      <div><b data-count="50" data-prefix="+">+50</b>جهة وثقت بنا</div>
      <div><b data-count="2000" data-prefix="+">+2000</b>عميل خدمناه</div>
      <div><b data-count="100" data-suffix="%">100%</b>ملكية كاملة لك</div>
    </div>
  </div>
</header>

{logos}
{compare}
{steps}
{pricing}
{guarantees}
{faq}
<section class="rv"><div class="wrap"><div class="final">
  <h2>جاهز تبدأ <span class="g-text">مشروعك</span> ؟</h2>
  <p><span class="final-big">ابدأ باستشارة مجانية</span>
     <span class="final-sub">نفهم فكرتك ونعطيك تصورًا واضحًا بالمدة والتكلفة، بدون أي التزام.</span></p>
  <a class="btn btn-wa" href="{waurl}" target="_blank" rel="noopener">{wasvg}تواصل معنا الآن</a>
  <small>الرد خلال لحظات · فاتورة رسمية متاحة · تعاقد واضح قبل البدء</small>
</div></div></section>
{footer}
<a class="float" href="{waurl}" target="_blank" rel="noopener">{wasvg}تواصل معنا</a>
{script}
</body>
</html>
""".format(title=title, desc=desc, site=SITE, ld=ldhtml, fonts=FONTS, css=BASE_CSS, hubcss=HUB_CSS,
           waurl=wa(msg), wasvg=WA_SVG, ico=ICO['portal'], cards=''.join(cards),
           logos='', compare=compare(), steps=steps(), pricing=pricing('الخدمات'),
           guarantees=guarantees(), faq=faq_html, footer=FOOT, script=SCRIPT)

if __name__ == '__main__':
    out = os.path.join(ROOT, 'platforms.html')
    if os.path.exists(out) and 'data-platforms-layout=' in open(out, encoding='utf-8').read():
        print('Preserved dedicated platforms page; do not restore the legacy services hub.')
    else:
        open(out, 'w', encoding='utf-8').write(hub())
        print('platforms.html (hub) %.0f KB' % (os.path.getsize(out)/1024))
