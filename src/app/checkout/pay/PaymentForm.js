'use client';
import Script from 'next/script';
import { useEffect, useRef, useState } from 'react';

export default function PaymentForm({ publicKey, clientSecret, sessionId, amountEgpMinor, filterCard, back, result }) {
  const container = useRef(null);
  const checkout = useRef(null);
  const paymentComplete = useRef(false);
  const confirmable = useRef(false);
  const submitting = useRef(false);
  const [scriptReady, setScriptReady] = useState(false);
  const [ready, setReady] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  useEffect(() => {
    if (!scriptReady) return;
    let cancelled = false;
    let element;
    let elements;
    let loadTimer;
    const matches = session => session.id === sessionId && session.currency === 'EGP' && Number(session.amountTotal) === amountEgpMinor;
    function update(session) {
      if (cancelled) return;
      if (!matches(session)) {
        checkout.current = null;
        confirmable.current = false;
        setReady(false);
        setError('تغيّرت بيانات الدفع. ارجع لملخص الطلب قبل المحاولة مجددًا.');
        return;
      }
      if (session.status.type === 'expired') { window.location.replace(back); return; }
      if (session.status.type === 'complete') { window.location.replace(result); return; }
      confirmable.current = session.canConfirm;
      setReady(paymentComplete.current && session.canConfirm);
    }
    async function start() {
      try {
        const xpay = window.XPay(publicKey);
        const appearance = { colorMode: 'light', borderStyle: 'rounded', colors: { primary: '#a83e13', background: '#ffffff', foreground: '#17213e' } };
        if (filterCard) {
          // Some existing Xpay sessions still advertise the merchant defaults.
          // Filter the field while confirming against the same authorized session.
          elements = xpay.elements({ mode: 'payment', amount: amountEgpMinor, currency: 'EGP', paymentMethodTypes: ['card'], locale: 'ar', appearance });
          checkout.current = { confirm: details => xpay.confirmPayment({ ...details, elements, clientSecret, paymentMethod: 'card' }) };
          confirmable.current = true;
        } else {
          const instance = await xpay.initCheckout({ clientSecret, locale: 'ar', appearance });
          elements = instance.getElements();
          if (cancelled) { elements.destroy(); return; }
          if (!matches(instance)) throw Error('Invalid payment snapshot');
          checkout.current = instance;
          update(instance);
          if (instance.status.type !== 'open') return;
          instance.on('change', update);
          instance.on('error', () => { if (!cancelled) { setReady(false); setError('تعذر تجهيز السداد. ارجع لملخص الطلب وأعد المحاولة.'); } });
        }
        element = elements.create('payment', { layout: 'tabs' });
        element.on('ready', () => { if (!cancelled) { clearTimeout(loadTimer); setLoaded(true); setError(''); } });
        element.on('change', event => {
          if (cancelled) return;
          paymentComplete.current = event.complete;
          if (filterCard) setReady(event.complete && confirmable.current);
          else update(event.session);
        });
        element.on('loaderror', () => { if (!cancelled) { setReady(false); setError('تعذر تحميل وسائل الدفع. أعد تحميل الصفحة للمحاولة مجددًا.'); } });
        elements.on('loaderror', () => { if (!cancelled) { clearTimeout(loadTimer); setReady(false); setError('تعذر تحميل وسائل الدفع. أعد تحميل الصفحة للمحاولة مجددًا.'); } });
        element.mount(container.current);
        loadTimer = setTimeout(() => { if (!cancelled) { setReady(false); setError('تأخر تحميل وسائل الدفع. أعد تحميل الصفحة أو جرّب متصفحًا آخر.'); } }, 30000);
      } catch {
        if (!cancelled) { setReady(false); setError('تعذر تحميل وسائل الدفع. أعد تحميل الصفحة للمحاولة مجددًا.'); }
      }
    }
    start();
    return () => { cancelled = true; clearTimeout(loadTimer); checkout.current = null; paymentComplete.current = false; confirmable.current = false; elements?.destroy(); };
  }, [scriptReady, publicKey, clientSecret, sessionId, amountEgpMinor, filterCard, back, result]);

  async function pay(event) {
    event.preventDefault();
    if (!ready || !confirmable.current || !checkout.current || submitting.current) return;
    submitting.current = true;
    setBusy(true);
    setError('');
    const form = new FormData(event.currentTarget);
    try {
      const response = await checkout.current.confirm({ customerDetails: { name: form.get('name').trim(), email: form.get('email').trim(), phone: form.get('phone').trim() }, redirect: 'always' });
      if (response.type === 'success') { window.location.assign(result); return; }
      setError('لم تكتمل عملية الدفع. راجع بيانات بطاقتك وحاول مجددًا.');
    } catch {
      setError('تعذر الاتصال. تحقّق من حالة السداد قبل المحاولة مجددًا.');
    } finally {
      submitting.current = false;
      setBusy(false);
    }
  }
  return <section className="payment-final-form" aria-labelledby="payment-form-title">
    <h2 id="payment-form-title">إتمام الدفع</h2>
    <Script src="https://checkout.xpay.app/v1/sdk.js" strategy="afterInteractive" onReady={() => setScriptReady(true)} onError={() => setError('تعذر تحميل وسائل الدفع. أعد تحميل الصفحة للمحاولة مجددًا.')} />
    <form onSubmit={pay}>
      <label htmlFor="payer-name">الاسم الكامل</label><input id="payer-name" name="name" autoComplete="name" required maxLength={150} />
      <label htmlFor="payer-email">البريد الإلكتروني</label><input id="payer-email" name="email" type="email" dir="ltr" autoComplete="email" required maxLength={254} />
      <label htmlFor="payer-phone">رقم الجوال مع رمز الدولة</label><input id="payer-phone" name="phone" type="tel" dir="ltr" autoComplete="tel" placeholder="+966 5xxxxxxxx" required maxLength={30} />
      <img src="/payments/visa.png" alt="Visa" width="48" height="24" style={{ objectFit: 'contain' }} />
      <div ref={container} className="payment-element" aria-label="وسائل الدفع" />
      {!loaded && !error && <p role="status">جاري تجهيز وسائل الدفع…</p>}
      <p className="payment-final-error" role="alert">{error}</p>
      <button className="checkout-pay-button" type="submit" disabled={!ready || busy}>{busy ? 'جاري إتمام الدفع…' : 'دفع آمن'}</button>
      <p className="payment-final-links"><a href={back}>العودة لملخص الطلب</a><a href={result}>التحقق من حالة السداد</a></p>
    </form>
  </section>;
}
