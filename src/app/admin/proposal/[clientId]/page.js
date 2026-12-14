import { withModarresiBranding } from "@/lib/modarresi-branding";
import { requireAdmin } from "@/lib/admin";
import NewProposalForm from "./NewProposalForm";
import DeleteProposalButton from "./DeleteProposalButton";
import { contactLine } from "@/lib/whatsapp";

const STATUS_LABEL = {
  pending: "بانتظار قرار صاحب المشروع",
  accepted: "تمت الموافقة",
  rejected: "مرفوض",
};

export default async function ClientProposalPage({ params }) {
  const { clientId } = await params;
  const { supabase } = await requireAdmin();

  const { data: client } = await withModarresiBranding(supabase
    .from("clients")
    .select("*")
    .eq("id", clientId)
    .single());

  if (!client) {
    return (
      <section className="view active">
        <p className="muted">صاحب المشروع غير موجود.</p>
      </section>
    );
  }

  const { data: proposal } = await withModarresiBranding(supabase
    .from("proposals")
    .select("*, proposal_packages!proposal_packages_proposal_id_fkey(*)")
    .eq("client_id", clientId)
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle());

  return (
    <section className="view active">
      <a href="/admin/clients" className="muted" style={{ textDecoration: "none" }}>
        <svg className="ui-icon" width="1em" height="1em" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><use href="/icons/ui.svg#arrow-left"></use></svg> رجوع للعملاء
      </a>

      <h1 className="title" style={{ marginTop: "1rem" }}>
        العرض الفني والمالي — {client.full_name}
      </h1>
      <p className="muted" style={{ marginBottom: "1.6rem" }} dir="ltr">
        {contactLine(client)}
      </p>

      {proposal ? (
        <div className="card">
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "10px" }}>
            <span className="tag">{STATUS_LABEL[proposal.status] || proposal.status}</span>
            <a
              href={`/admin/preview/proposal?clientId=${encodeURIComponent(client.id)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline btn-sm"
              style={{ display: "inline-flex", alignItems: "center", gap: "6px", textDecoration: "none" }}
            >
              <svg className="ui-icon" width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <use href="/icons/ui.svg#eye"></use>
              </svg>
              معاينة كما يراه العميل
            </a>
          </div>
          <h2 className="title" style={{ marginTop: "0.7rem", fontSize: "1.15rem" }}>
            {proposal.project_title}
          </h2>

          {(proposal.proposal_packages || [])
            .sort((a, b) => a.sort_order - b.sort_order)
            .map((pkg) => (
              <div
                key={pkg.id}
                className="card"
                style={{
                  marginTop: "1rem",
                  border:
                    proposal.selected_package_id === pkg.id
                      ? "1px solid rgba(37,211,102,0.5)"
                      : undefined,
                }}
              >
                <div className="stage-head">
                  <span className="stage-title">
                    {pkg.is_featured && <svg className="ui-icon" width="1em" height="1em" aria-hidden="true"><use href="/icons/ui.svg#star" /></svg>}
                    {pkg.name}
                  </span>
                  {proposal.selected_package_id === pkg.id && (
                    <span className="stage-status completed">الباقة المختارة</span>
                  )}
                </div>
                <p className="stage-amount" dir="ltr">
                  {Number(pkg.price).toLocaleString("en-US")}
                </p>
                {pkg.features && (
                  <p className="stage-desc" style={{ whiteSpace: "pre-line" }}>
                    {pkg.features}
                  </p>
                )}
              </div>
            ))}

          <div
            className="notice"
            style={{
              marginTop: "1.2rem",
              background: "var(--dark4)",
              border: "1px solid var(--border)",
              color: "var(--muted)",
              fontSize: "0.82rem",
            }}
          >
            <strong style={{ color: "var(--text)" }}>ملاحظة تظهر للعميل:</strong> الأسعار لا
            تشمل VAT ولا التكاليف التشغيلية المتكررة (استضافة/قاعدة بيانات، حماية الفيديوهات
            لو محتوى مرئي محمي، رسوم بوابة الدفع، تجديد الدومين، حسابات مطوري Apple/Google).
          </div>

          {proposal.status === "rejected" && proposal.rejection_reason && (
            <div className="notice notice-error" style={{ marginTop: "1.2rem" }}>
              سبب الرفض: {proposal.rejection_reason}
            </div>
          )}

          {proposal.status === "accepted" && (
            <div className="notice notice-ok" style={{ marginTop: "1.2rem" }}>
              وقّع باسم: {proposal.signer_name} —{" "}
              {new Date(proposal.signed_at).toLocaleString("en-US")}
            </div>
          )}

          <div style={{ marginTop: "1.2rem" }}>
            <DeleteProposalButton proposalId={proposal.id} />
          </div>
        </div>
      ) : (
        <NewProposalForm clientId={clientId} />
      )}
    </section>
  );
}
