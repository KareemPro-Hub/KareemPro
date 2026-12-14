import { requireAdmin } from "@/lib/admin";
import { withModarresiBranding } from "@/lib/modarresi-branding";
import {
  buildPreviewProposal,
  isValidServiceOption,
  serviceOptionLabel,
} from "@/lib/service-templates";
import OnboardingFunnel from "@/app/portal/OnboardingFunnel";
import ServiceSwitcher from "./ServiceSwitcher";
import "@/app/portal/portal-dashboard.css";

export const metadata = {
  title: "معاينة العرض الفني والمالي — Kareem Pro",
  robots: { index: false, follow: false },
};

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

const PROPOSAL_STATUS_LABEL = {
  pending: "قيد المراجعة",
  accepted: "تم التوقيع",
  rejected: "مرفوض",
};

export default async function AdminProposalPreviewPage({ searchParams }) {
  const { supabase } = await requireAdmin();
  const params = await searchParams;

  const rawClientId = typeof params?.clientId === "string" ? params.clientId.trim() : "";
  const rawService = typeof params?.service === "string" ? params.service.trim() : "";
  const rawName = typeof params?.name === "string" ? params.name.trim().slice(0, 80) : "";

  const [{ data: about }, { data: portfolio }, { data: testimonials }] =
    await withModarresiBranding(
      Promise.all([
        supabase.from("site_content").select("*").eq("key", "about_us").maybeSingle(),
        supabase.from("portfolio_items").select("*").order("sort_order", { ascending: true }),
        supabase.from("testimonials").select("*").order("sort_order", { ascending: true }),
      ])
    );

  let mode = "empty";
  let clientName = rawName || "عميل تجريبي";
  let proposal = null;
  let contextLabel = "";
  let backHref = "/admin/clients/new";
  let backLabel = "رجوع لإضافة عميل";
  let statusBadge = null;
  let errorMessage = null;

  if (rawClientId) {
    mode = "client";
    backHref = `/admin/proposal/${rawClientId}`;
    backLabel = "رجوع لصفحة العرض";

    if (!UUID_RE.test(rawClientId)) {
      errorMessage = "معرّف العميل غير صالح.";
    } else {
      const [{ data: client }, { data: savedProposal }] = await withModarresiBranding(
        Promise.all([
          supabase.from("clients").select("id, full_name").eq("id", rawClientId).maybeSingle(),
          supabase
            .from("proposals")
            .select("*, proposal_packages!proposal_packages_proposal_id_fkey(*)")
            .eq("client_id", rawClientId)
            .order("created_at", { ascending: false })
            .limit(1)
            .maybeSingle(),
        ])
      );

      if (!client) {
        errorMessage = "العميل غير موجود.";
      } else if (!savedProposal) {
        clientName = client.full_name || clientName;
        errorMessage = "لا يوجد عرض فني ومالي محفوظ لهذا العميل حتى الآن.";
      } else {
        clientName = client.full_name || clientName;
        proposal = savedProposal;
        contextLabel = `عرض العميل: ${clientName}`;
        statusBadge = PROPOSAL_STATUS_LABEL[savedProposal.status] || savedProposal.status;
      }
    }
  } else if (rawService) {
    mode = "service";
    if (!isValidServiceOption(rawService)) {
      errorMessage = "نوع الخدمة المطلوب غير معروف.";
    } else {
      proposal = buildPreviewProposal(rawService);
      contextLabel = `خدمة: ${serviceOptionLabel(rawService)}`;
    }
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f4f1eb",
        color: "#17213e",
        direction: "rtl",
      }}
    >
      <div
        style={{
          position: "sticky",
          top: 0,
          zIndex: 50,
          background: "#fff8ec",
          borderBottom: "1px solid rgba(193,89,10,0.22)",
          padding: "12px 16px",
        }}
      >
        <div
          style={{
            maxWidth: "1120px",
            margin: "0 auto",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "10px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: "8px" }}>
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                padding: "5px 11px",
                borderRadius: "999px",
                background: "rgba(232,114,13,0.14)",
                color: "#a84405",
                fontSize: "12px",
                fontWeight: 700,
              }}
            >
              <svg
                className="ui-icon"
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <use href="/icons/ui.svg#eye"></use>
              </svg>
              وضع المعاينة فقط
            </span>
            {contextLabel && (
              <strong style={{ fontSize: "13px", color: "#17213e" }}>{contextLabel}</strong>
            )}
            {statusBadge && (
              <span
                style={{
                  fontSize: "12px",
                  padding: "3px 9px",
                  borderRadius: "999px",
                  background: "rgba(23,33,62,0.08)",
                  color: "#33415c",
                  fontWeight: 700,
                }}
              >
                {statusBadge}
              </span>
            )}
          </div>

          <div style={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: "8px" }}>
            {mode !== "client" && (
              <ServiceSwitcher
                currentService={isValidServiceOption(rawService) ? rawService : ""}
                clientName={clientName}
              />
            )}
            <a
              href={backHref}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                padding: "8px 13px",
                borderRadius: "10px",
                background: "#17213e",
                color: "#ffffff",
                fontSize: "13px",
                fontWeight: 700,
                textDecoration: "none",
              }}
            >
              <svg
                className="ui-icon"
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <use href="/icons/ui.svg#arrow-right"></use>
              </svg>
              {backLabel}
            </a>
          </div>
        </div>
      </div>

      <main
        style={{
          maxWidth: "1120px",
          margin: "0 auto",
          padding: "20px 16px 48px",
          boxSizing: "border-box",
        }}
      >
        <div
          style={{
            marginBottom: "18px",
            padding: "12px 14px",
            borderRadius: "14px",
            background: "#ffffff",
            border: "1px solid #e7dfd2",
            fontSize: "13px",
            color: "#4a5368",
            lineHeight: 1.7,
          }}
        >
          هذه المعاينة تعرض الباقات والعقد بنفس الشكل الذي يظهر للعميل بالظبط — اضغط على أي باقة
          لمراجعة بنود العقد والدفعات. لن يتم إنشاء حساب أو حفظ توقيع من هذه الشاشة.
        </div>

        {errorMessage ? (
          <div
            style={{
              padding: "24px",
              borderRadius: "16px",
              background: "#ffffff",
              border: "1px solid #e7dfd2",
              textAlign: "center",
            }}
          >
            <p style={{ margin: 0, fontWeight: 700, color: "#9b2c2c" }}>{errorMessage}</p>
          </div>
        ) : !proposal ? (
          <div
            style={{
              padding: "28px 20px",
              borderRadius: "16px",
              background: "#ffffff",
              border: "1px solid #e7dfd2",
              textAlign: "center",
            }}
          >
            <p style={{ margin: "0 0 12px", fontWeight: 700, fontSize: "15px" }}>
              اختر الخدمة من القائمة بالأعلى لمعاينة الباقة والعقد.
            </p>
          </div>
        ) : (
          <OnboardingFunnel
            key={proposal.id}
            clientName={clientName}
            about={about}
            portfolio={portfolio}
            testimonials={testimonials}
            proposal={proposal}
            previewOnly
          />
        )}
      </main>
    </div>
  );
}
