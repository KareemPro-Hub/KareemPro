import { withModarresiBranding } from "@/lib/modarresi-branding";
import WhatsAppIcon from "@/app/components/WhatsAppIcon";
import { createClient } from "@/lib/supabase/server";
import InterfaceSymbol from "@/app/components/InterfaceSymbol";
import { redirect } from "next/navigation";
import RiyalIcon from "@/app/components/RiyalIcon";
import CheckIcon from "@/app/components/CheckIcon";
import OnboardingFunnel from "./OnboardingFunnel";
import StagesAccordion from "./StagesAccordion";
import NotificationBell from "./NotificationBell";
import ClientNav from "./ClientNav";
import ClientProjectsList from "./ClientProjectsList";
import ClientFiles from "./ClientFiles";
import ClientNotes from "./ClientNotes";
import { getClientTimeline, adminKeyToClientKey } from "@/lib/timeline";
import { isHealthFirst, HEALTH_FIRST_TITLE } from "@/lib/health-first-offer";
import { PAY_STATUS_STYLE, PAY_STATUS_LABEL } from "@/lib/paymentStatus";
import "./portal-dashboard.css";

// Short "بدأ منذ ..." text for a project card, based on real created_at.
function timeSinceStart(dateStr) {
  const days = Math.floor((Date.now() - new Date(dateStr).getTime()) / 86400000);
  if (days < 1) return "بدأ اليوم";
  if (days < 7) return `بدأ منذ ${days} يوم`;
  const weeks = Math.floor(days / 7);
  if (weeks < 5) return `بدأ منذ ${weeks === 1 ? "أسبوع" : `${weeks} أسابيع`}`;
  const months = Math.floor(days / 30);
  return `بدأ منذ ${months === 1 ? "شهر" : `${months} أشهر`}`;
}

export default async function PortalPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const [{ data: projects }, { data: client }, { data: notifications }, { data: files }, { data: notes }] =
    await withModarresiBranding(Promise.all([
      supabase
        .from("projects")
        .select("*, stages(*)")
        .eq("client_id", user.id)
        .order("created_at", { ascending: false }),
      supabase.from("clients").select("full_name").eq("id", user.id).maybeSingle(),
      supabase
        .from("notifications")
        .select("*")
        .eq("client_id", user.id)
        .eq("for_admin", false)
        .order("created_at", { ascending: false })
        .limit(30),
      supabase
        .from("project_files")
        .select("*")
        .eq("client_id", user.id)
        .order("created_at", { ascending: false }),
      supabase
        .from("client_notes")
        .select("*, projects(title)")
        .eq("client_id", user.id)
        .order("created_at", { ascending: false }),
    ]));

  // Signed in but not a client: a team member who lands on /portal (e.g. via
  // an old link) belongs on their own tasks page, not the client onboarding.
  if (!client) {
    const { data: teamMember } = await withModarresiBranding(supabase
      .from("team_members")
      .select("id")
      .eq("id", user.id)
      .maybeSingle());
    if (teamMember) redirect("/team");
  }

  const noteProjectOptions = (projects || []).map((p) => ({ id: p.id, label: p.title }));

  const clientName = client?.full_name || user.email;
  let activeProposalTitle = null;

  let onboardingContent = null;
  let pendingProposalContent = null;
  if (!projects || projects.length === 0) {
    const [{ data: about }, { data: portfolio }, { data: testimonials }, { data: proposal }] =
      await withModarresiBranding(Promise.all([
        supabase.from("site_content").select("*").eq("key", "about_us").maybeSingle(),
        supabase.from("portfolio_items").select("*").order("sort_order", { ascending: true }),
        supabase.from("testimonials").select("*").order("sort_order", { ascending: true }),
        supabase
          .from("proposals")
          .select("*, proposal_packages!proposal_packages_proposal_id_fkey(*)")
          .eq("client_id", user.id)
          .order("created_at", { ascending: false })
          .limit(1)
          .maybeSingle(),
      ]));

    activeProposalTitle = proposal?.project_title || null;

    if (!proposal) {
      onboardingContent = (
        <div className="card">
          <p className="muted">
            جاري تجهيز عرضك الفني والمالي، هنبلغك على واتساب أول ما يكون جاهز. لو محتاج
            حاجة دلوقتي، تواصل معنا مباشرة.
          </p>
        </div>
      );
    } else if (proposal.status === "pending") {
      onboardingContent = (
        <OnboardingFunnel
          clientName={clientName}
          about={about}
          portfolio={portfolio}
          testimonials={testimonials}
          proposal={proposal}
        />
      );
    } else if (proposal.status === "accepted") {
      const chosen = (proposal.proposal_packages || []).find(
        (p) => p.id === proposal.selected_package_id
      );
      const chosenName = chosen ? chosen.name.split("|")[0].trim() : null;
      onboardingContent = (
        <div className="card">
          <span className="signed-badge-lg"><svg className="ui-icon" width="1em" height="1em" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><use href="/icons/ui.svg#check"></use></svg> تم توقيع العقد</span>
          <h2 className="title" style={{ marginTop: "1rem" }}>
            بانتظار بدء العمل على مشروعك
          </h2>
          <div className="accepted-meta">
            <div className="meta-item">
              <span className="meta-label">المشروع</span>
              <span className="meta-value">{isHealthFirst(proposal.project_title) ? HEALTH_FIRST_TITLE : proposal.project_title}</span>
            </div>
            {chosenName && (
              <div className="meta-item">
                <span className="meta-label">الباقة المختارة</span>
                <span className="meta-value g-text">{chosenName}</span>
              </div>
            )}
            <div className="meta-item">
              <span className="meta-label">الحالة</span>
              <span className="meta-value">جاري التجهيز للبدء <svg className="ui-icon" width="1em" height="1em" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><use href="/icons/ui.svg#rocket"></use></svg></span>
            </div>
          </div>
          <p className="muted" style={{ marginTop: "1.2rem" }}>
            تقدر تتابع بداية أول مرحلة من مشروعك من لوحة التحكم.
          </p>
        </div>
      );
    } else if (proposal.status === "rejected") {
      onboardingContent = (
        <div className="card">
          <p className="muted">
            تم استلام ردك بخصوص العرض، وشكرًا لوقتك. لو حابب نراجع العرض تاني أو نناقش نقطة
            معينة، تواصل معنا في أي وقت.
          </p>
        </div>
      );
    }
  } else {
    // Returning clients who already have previous/completed projects can still
    // receive a new pending proposal (e.g. a follow-on monthly content offer).
    // Show it right at the top of the portal so they land directly on the new
    // package and contract instead of only seeing their older project.
    const { data: pendingProposal } = await withModarresiBranding(
      supabase
        .from("proposals")
        .select("*, proposal_packages!proposal_packages_proposal_id_fkey(*)")
        .eq("client_id", user.id)
        .eq("status", "pending")
        .order("created_at", { ascending: false })
        .limit(1)
        .maybeSingle()
    );

    if (pendingProposal) {
      activeProposalTitle = pendingProposal.project_title || null;
      const [{ data: about }, { data: portfolio }, { data: testimonials }] =
        await withModarresiBranding(
          Promise.all([
            supabase.from("site_content").select("*").eq("key", "about_us").maybeSingle(),
            supabase.from("portfolio_items").select("*").order("sort_order", { ascending: true }),
            supabase.from("testimonials").select("*").order("sort_order", { ascending: true }),
          ])
        );

      pendingProposalContent = (
        <section id="new-proposal" style={{ marginBottom: "2.2rem" }}>
          <OnboardingFunnel
            clientName={clientName}
            about={about}
            portfolio={portfolio}
            testimonials={testimonials}
            proposal={pendingProposal}
          />
        </section>
      );
    }
  }

  // Lightweight summary used by the "My Projects" list/filter view — same
  // underlying fields as the detailed section below, just condensed into
  // plain data for the client component.
  const projectCards = (projects || []).map((project) => {
    const stages = (project.stages || []).sort((a, b) => a.stage_number - b.stage_number);
    const isCompleted = project.status === "completed";
    const isOnHold = project.status === "on_hold" || project.status === "cancelled";
    const clientTimeline = getClientTimeline(project.package_name, project.package_price);
    const clientCurrentKey = adminKeyToClientKey(
      project.package_name,
      project.timeline_step || clientTimeline[0]?.key
    );
    const clientCurrentIdx = clientTimeline.findIndex((r) => r.key === clientCurrentKey);
    // Same rule as the detailed view below: only an explicitly completed
    // project reaches 100%.
    const isProjectCompleted = isCompleted;
    const progressPercent = isProjectCompleted
      ? 100
      : clientTimeline.length > 0
      ? Math.round((Math.max(clientCurrentIdx, 0) / clientTimeline.length) * 100)
      : 0;
    const [pkgName] = (project.package_name || "").split("|").map((s) => s.trim());
    const meta = isCompleted
      ? "تم التسليم"
      : isOnHold
      ? project.status === "cancelled"
        ? "تم إلغاء المشروع"
        : "المشروع متوقف مؤقتًا"
      : progressPercent === 0
      ? "بانتظار بدء التنفيذ"
      : timeSinceStart(project.created_at);

    return {
      id: project.id,
      title: project.title,
      packageName: pkgName,
      statusKey: isCompleted ? "completed" : isOnHold ? "on_hold" : "active",
      percent: progressPercent,
      currentStage: clientTimeline[clientCurrentIdx]?.title || clientTimeline[0]?.title || "",
      meta,
    };
  });

  const rawProjectTitle = activeProposalTitle || projects?.[0]?.title || "";
  const displayName = (isHealthFirst(rawProjectTitle || projects?.[0]?.package_name) ? HEALTH_FIRST_TITLE : rawProjectTitle) || clientName;

  return (
    <div className="client-dashboard">
      <aside className="client-sidebar">
        <a href="/" className="client-dashboard-brand">
          <span className="client-logo"><img src="/admin-ui/icons/kareem-pro-logo.png" alt="Kareem Pro" /></span>
          <span><b>Kareem</b> <i>Pro</i><small>بوابة الدخول</small></span>
        </a>
        <ClientNav />
        {/* No logout button on purpose — clients stay permanently signed in
            on their device (the session auto-renews forever). The only time
            they ever see a login screen is on a brand-new device, where the
            one-time email link signs them back in. */}
        <div className="client-account">
          <span className="client-account-avatar">{(displayName || "م").trim().charAt(0)}</span>
          <div><b>{displayName}</b><small>صاحب مشروع</small></div>
        </div>
      </aside>

      <main className="client-dashboard-main">
        <header className="client-dashboard-header" id="overview">
          <div>
            <h1>أهلًا بك، طموحك الرقمي يولد عملاقًا.</h1>
            <p>هنا تتابع مسار مشروعك، الميزانية، والقرارات لحظةً بلحظة.</p>
          </div>
          <div className="client-head-right">
            <NotificationBell notifications={notifications || []} />
            <span className="client-head-avatar">{(displayName || "م").trim().charAt(0)}</span>
          </div>
        </header>

      {!projects || projects.length === 0 ? (
        onboardingContent
      ) : pendingProposalContent ? (
        pendingProposalContent
      ) : (
        <>
        <section id="projects">
          <ClientProjectsList projects={projectCards} />
          <ClientNotes notes={notes || []} projectOptions={noteProjectOptions} />
        </section>
        <div id="detail-view">
        {projects.map((project, projectIdx) => {
          const stages = (project.stages || []).sort(
            (a, b) => a.stage_number - b.stage_number
          );
          const paidAmount = stages
            .filter((s) => ["paid", "in_progress", "completed"].includes(s.status))
            .reduce((sum, s) => sum + Number(s.amount || 0), 0);
          const paidPercent = project.package_price
            ? Math.round((paidAmount / Number(project.package_price)) * 100)
            : 0;
          const isCompleted = project.status === "completed";
          const isOnHold = project.status === "on_hold" || project.status === "cancelled";
          const clientTimeline = getClientTimeline(project.package_name, project.package_price);
          const clientCurrentKey = adminKeyToClientKey(
            project.package_name,
            project.timeline_step || clientTimeline[0]?.key
          );
          const clientCurrentIdx = clientTimeline.findIndex((r) => r.key === clientCurrentKey);
          // Completion is the admin's explicit act (projects.status), not the
          // mere fact of standing on the last step — that step is still in
          // progress. So the ring reaches 100% only when the project is really
          // closed; before that it counts the steps ACTUALLY finished
          // (index / total), which reads 90% on the last step of ten.
          const isProjectCompleted = isCompleted;
          const progressPercent = isProjectCompleted
            ? 100
            : clientTimeline.length > 0
            ? Math.round((Math.max(clientCurrentIdx, 0) / clientTimeline.length) * 100)
            : 0;
          const isNotStarted = !isCompleted && !isOnHold && progressPercent === 0;
          const statusDot = isCompleted
            ? { label: "مكتمل", color: "#2f8a4e", gradient: "linear-gradient(135deg,#3fae66,#2f8a4e)" }
            : isOnHold
            ? { label: "متوقف", color: "#b93a2e", gradient: "linear-gradient(135deg,#d1483a,#b93a2e)" }
            : isNotStarted
            ? { label: "في الانتظار", color: "#2a6fb0", gradient: "linear-gradient(135deg,#4a92d6,#2a6fb0)" }
            : { label: "العمل مستمر", color: "#2f8a4e", gradient: "linear-gradient(135deg,#3fae66,#2f8a4e)" };
          const [pkgName, pkgTagline] = (project.package_name || "").split("|").map((s) => s.trim());

          return (
            <div className="client-project-wrap" id={`project-detail-${project.id}`} key={project.id}>
              <div className="project-luxe-top">
                <div className="project-luxe-status" style={{ "--dot-color": statusDot.color, "--dot-gradient": statusDot.gradient }}>
                  <span className="project-luxe-dot"><i /><i /></span>
                  <span>{statusDot.label}</span>
                </div>
                <div className="project-luxe-badge">
                  <div className="project-luxe-badge-col">
                    <div className="project-luxe-badge-name"><span className="project-luxe-badge-dot" /><span className="project-luxe-badge-name-text">{pkgName}</span></div>
                    <div className="project-luxe-badge-price">
                      <span dir="ltr">{Number(project.package_price).toLocaleString("en-US")}</span>
                      <RiyalIcon size="0.6em" />
                    </div>
                    <div className="project-luxe-paid-wrap">
                      <div className="project-luxe-paid-track"><i style={{ width: `${Math.min(Math.max(paidPercent, 0), 100)}%` }} /></div>
                      <small>تم سداد {paidPercent}% من إجمالي المبلغ</small>
                    </div>
                  </div>
                  {stages.length > 0 && (
                    <>
                      <div className="project-luxe-badge-divider" />
                      <div className="project-luxe-payments-col">
                        {stages.map((stage) => {
                          const st = PAY_STATUS_STYLE[stage.status] || PAY_STATUS_STYLE.upcoming;
                          const pct = project.package_price
                            ? Math.round((Number(stage.amount || 0) / Number(project.package_price)) * 100)
                            : 0;
                          return (
                            <div className="project-luxe-payment-row" key={stage.id}>
                              <div className="project-luxe-payment-left">
                                <span className="project-luxe-payment-node" style={{ background: st.ring }}>
                                  <InterfaceSymbol value={st.icon} />
                                </span>
                                <div>
                                  <div className="project-luxe-payment-title">الدفعة {stage.stage_number}</div>
                                  <div className="project-luxe-payment-pct">{pct}% من الإجمالي</div>
                                </div>
                              </div>
                              <div className="project-luxe-payment-right">
                                <div className="project-luxe-payment-amount">
                                  <span dir="ltr">{Number(stage.amount || 0).toLocaleString("en-US")}</span>
                                  <RiyalIcon size="0.55em" />
                                </div>
                                <span className="project-luxe-payment-status" style={{ color: st.color, background: st.bg }}>
                                  {PAY_STATUS_LABEL[stage.status] || stage.status}
                                </span>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </>
                  )}
                </div>
              </div>
              <section className="client-progress-hero">
                <div className="hero-meta-col">
                  <div><span>حالة المشروع</span><b>{project.status === "completed" ? "تم التسليم" : "العمل مستمر"}</b></div>
                </div>
                <div className="hero-divider" />
                <div className="hero-copy-col">
                  <span>المرحلة الحالية</span>
                  <h2>{clientTimeline[clientCurrentIdx]?.title || clientTimeline[0]?.title}</h2>
                  <p>{clientTimeline[clientCurrentIdx]?.desc || "بدأنا تجهيز مشروعك."}</p>
                  <div className="hero-progress-track"><i style={{ width: `${progressPercent}%` }} /></div>
                  <small>المرحلة {Math.max(clientCurrentIdx + 1, 1)} من {clientTimeline.length}</small>
                </div>
                <div className="hero-ring-col">
                  <div className="hero-ring" style={{ "--progress": `${progressPercent}%` }}>
                    <div className="hero-ring-inner"><strong>{progressPercent}%</strong></div>
                  </div>
                  <span>نسبة الإنجاز</span>
                </div>
              </section>
              <div className="card client-project-card" id={projectIdx === 0 ? "payments" : `payments-${project.id}`}>
              {isProjectCompleted && (
                <div className="project-completed-banner">
                  <span className="project-completed-icon">
                    <CheckIcon size="1.5em" color="#fff" />
                  </span>
                  <h3>مبروك! تم تسليم مشروعك بنجاح</h3>
                  <p>
                    وصل مشروعك لمرحلة التسليم والدعم الفني. شكرًا لثقتك في Kareem
                    Pro.
                  </p>
                </div>
              )}

              <StagesAccordion
                clientTimeline={clientTimeline}
                clientCurrentIdx={clientCurrentIdx}
                isProjectCompleted={isProjectCompleted}
                stages={stages}
              />
              </div>
            </div>
          );
        })}
        </div>
        </>
      )}

      <section id="workflow">
        <ClientFiles files={files || []} />
      </section>

      <section id="support">
        <div className="client-support-wrap">
          <div className="client-support-head">
            <div className="client-support-head-badge">الدعم الفني</div>
            <div className="client-support-head-sub">فريقنا جاهز لمساعدتك في أي وقت</div>
          </div>

          <div className="client-support-grid">
            <div className="client-support-card whatsapp">
              <div className="client-support-icon"><WhatsAppIcon width="1em" /></div>
              <div className="client-support-title">تواصل عبر واتساب</div>
              <div className="client-support-desc">أسرع طريقة للرد على استفساراتك ومتابعة طلبك أول بأول.</div>
              <div className="client-support-value" dir="ltr">+966 50 706 9605</div>
              <a
                className="client-support-btn"
                href="https://wa.me/966507069605"
                target="_blank"
                rel="noopener noreferrer"
              >
                فتح واتساب
              </a>
            </div>

            <div className="client-support-card email">
              <div className="client-support-icon"><svg className="ui-icon" width="1em" height="1em" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><use href="/icons/ui.svg#comment"></use></svg></div>
              <div className="client-support-title">تواصل عبر البريد الإلكتروني</div>
              <div className="client-support-desc">لإرسال الملفات والمستندات، أو الاستفسارات التفصيلية.</div>
              <div className="client-support-value" dir="ltr">Egy.Kareem.Pro@gmail.com</div>
              <a className="client-support-btn" href="mailto:Egy.Kareem.Pro@gmail.com">
                إرسال إيميل
              </a>
            </div>
          </div>

          <div className="client-support-note">
            <div className="client-support-note-head">
              <span className="client-support-note-dot" />
              <span className="client-support-note-title">سرعة الاستجابة لطلبات الدعم</span>
            </div>
            <p className="client-support-note-text">نحرص على الرد خلال لحظات في أوقات العمل الرسمية.</p>
          </div>
        </div>
      </section>
      </main>
    </div>
  );
}
