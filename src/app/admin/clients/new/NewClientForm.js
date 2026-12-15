"use client";

import WhatsAppIcon from "@/app/components/WhatsAppIcon";
import { useState, useTransition } from "react";
import { inviteClient } from "@/app/admin/actions";
import { SERVICE_OPTIONS } from "@/lib/service-templates";
import { openWhatsApp, welcomeMessage, DIAL_CODES } from "@/lib/whatsapp";


// WhatsApp-only onboarding: no email is asked for and none is ever sent to
// the client. After the account is created the admin gets a big green button
// that opens the client's WhatsApp chat with the approved welcome message —
// including a fresh one-time direct-login link — already typed. One tap on
// Send and the client is onboarded.
export default function NewClientForm() {
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState(null);
  const [result, setResult] = useState(null);
  const [waSent, setWaSent] = useState(false);
  const [clientName, setClientName] = useState("");
  const [serviceType, setServiceType] = useState("");

  function handleSubmit(formData) {
    setError(null);

    // Combine the dial-code select + local number into one full
    // international number (strip any leading zeros the admin typed).
    const dial = formData.get("dial")?.toString() || "";
    const local = (formData.get("phone_local")?.toString() || "").replace(/\D/g, "").replace(/^0+/, "");
    if (!local) {
      setError("اكتب رقم الواتساب");
      return;
    }
    formData.set("phone", `+${dial}${local}`);

    startTransition(async () => {
      try {
        const res = await inviteClient(formData);
        setResult(res);
      } catch (e) {
        setError(e.message || "حصل خطأ أثناء إضافة صاحب المشروع");
      }
    });
  }

  if (result) {
    const waText = welcomeMessage({ clientName: result.full_name, loginUrl: result.loginUrl });
    return (
      <div style={{ textAlign: "center", padding: "0.5rem 0" }}>
        <div style={{ fontSize: "40px", marginBottom: "10px" }}><svg className="ui-icon" width="1em" height="1em" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><use href="/icons/ui.svg#check"></use></svg></div>
        <h2 className="title" style={{ marginBottom: "8px" }}>
          تم إنشاء حساب {result.full_name} بنجاح
        </h2>
        {waSent ? (
          <p className="muted" style={{ marginBottom: "1.4rem", lineHeight: 1.9 }}>
            رسالة الترحيب جاهزة في تطبيق واتساب — راجعها ثم اضغط إرسال.
          </p>
        ) : (
          <>
            <p className="muted" style={{ marginBottom: "1.4rem", lineHeight: 1.9 }}>
              فاضل خطوة واحدة: ابعت له رسالة الترحيب على الواتساب — الرسالة جاهزة
              مكتوبة وفيها رابط الدخول المباشر، انت بس تضغط إرسال.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "10px" }}>
              {result.clientId && (
                <a
                  href={`/admin/preview/proposal?clientId=${encodeURIComponent(result.clientId)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    padding: "14px 22px",
                    borderRadius: "12px",
                    background: "#ffffff",
                    color: "#17213e",
                    border: "1px solid #d9cec0",
                    fontSize: "15px",
                    fontWeight: 700,
                    textDecoration: "none",
                  }}
                >
                  <svg className="ui-icon" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <use href="/icons/ui.svg#eye"></use>
                  </svg>
                  معاينة الباقة والعقد ومراحل التنفيذ قبل الإرسال
                </a>
              )}
              <a
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  openWhatsApp(result.phone, waText);
                  setWaSent(true);
                }}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "10px",
                  padding: "14px 34px",
                  borderRadius: "12px",
                  background: "#25d366",
                  color: "#ffffff",
                  fontSize: "16px",
                  fontWeight: 700,
                  textDecoration: "none",
                  boxShadow: "0 8px 20px rgba(37,211,102,.35)",
                }}
              >
                <WhatsAppIcon width="20" height="20" />
                إرسال الترحيب على الواتساب
              </a>
            </div>
          </>
        )}
        <div style={{ marginTop: "1.6rem" }}>
          <a href="/admin/clients" className="muted" style={{ fontSize: "13px" }}>
            الرجوع لقائمة العملاء <svg className="ui-icon" width="1em" height="1em" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><use href="/icons/ui.svg#arrow-left"></use></svg>
          </a>
        </div>
      </div>
    );
  }

  return (
    <form action={handleSubmit}>
      <div className="field">
        <label>اسم صاحب المشروع</label>
        <input
          type="text"
          name="full_name"
          required
          value={clientName}
          onChange={(e) => setClientName(e.target.value)}
        />
      </div>
      <div className="field">
        <label>رقم الواتساب</label>
        <div style={{ display: "flex", gap: "8px" }} dir="ltr">
          <select
            name="dial"
            defaultValue="966"
            style={{
              width: "150px",
              flexShrink: 0,
              padding: "10px 8px",
              borderRadius: "10px",
              border: "1px solid #e2d8cb",
              background: "#fff",
              fontFamily: "inherit",
              fontSize: "13px",
              direction: "rtl",
            }}
          >
            {DIAL_CODES.map((d) => (
              <option key={d.code} value={d.code}>
                {d.label}
              </option>
            ))}
          </select>
          <input
            type="tel"
            name="phone_local"
            required
            dir="ltr"
            placeholder="5xxxxxxxx"
            style={{ flex: 1 }}
          />
        </div>
        <small className="muted" style={{ display: "block", marginTop: "4px" }}>
          اختر الدولة واكتب الرقم بدون الصفر الأول — يدعم أي دولة.
        </small>
      </div>
      <div className="field">
        <label>نوع الخدمة</label>
        <select
          name="service_type"
          required
          value={serviceType}
          onChange={(e) => setServiceType(e.target.value)}
          style={{
            width: "100%",
            padding: "10px 8px",
            borderRadius: "10px",
            border: "1px solid #e2d8cb",
            background: "#fff",
            fontFamily: "inherit",
            fontSize: "13px",
          }}
        >
          <option value="" disabled>
            اختر نوع الخدمة
          </option>
          {SERVICE_OPTIONS.map((s) => (
            <option key={s.value} value={s.value}>
              {s.label}
            </option>
          ))}
        </select>
        <small className="muted" style={{ display: "block", marginTop: "4px" }}>
          اختر الخدمة لتجهيز باقاتها تلقائيًا. تُقسّم الدفعات بعد اختيار الباقة وتوقيع العقد.
        </small>
        {serviceType && (
          <a
            href={`/admin/preview/proposal?service=${encodeURIComponent(serviceType)}${
              clientName.trim() ? `&name=${encodeURIComponent(clientName.trim())}` : ""
            }`}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "8px",
              marginTop: "10px",
              padding: "10px 16px",
              borderRadius: "10px",
              background: "rgba(232,114,13,0.1)",
              border: "1px solid rgba(193,89,10,0.32)",
              color: "#a84405",
              fontSize: "13px",
              fontWeight: 700,
              textDecoration: "none",
              width: "100%",
              boxSizing: "border-box",
            }}
          >
            <svg className="ui-icon" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <use href="/icons/ui.svg#eye"></use>
            </svg>
            معاينة الباقة والعقد ومراحل التنفيذ قبل الإنشاء
          </a>
        )}
      </div>
      {error && (
        <div className="notice notice-error" style={{ marginBottom: "0.8rem" }}>
          {error}
        </div>
      )}
      <button type="submit" className="btn btn-primary" style={{ width: "100%" }} disabled={isPending}>
        {isPending ? "جارِ الإنشاء..." : "إنشاء الحساب وتجهيز رسالة الواتساب"}
      </button>
    </form>
  );
}
