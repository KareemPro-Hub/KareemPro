"use client";

import { useState } from "react";
import OnboardingFunnel from "@/app/portal/OnboardingFunnel";
import RiyalIcon from "@/app/components/RiyalIcon";

export default function PreviewTabs({
  clientName,
  about,
  portfolio,
  testimonials,
  proposal,
  executionPreviews,
  initialPackageId,
}) {
  const [activeTab, setActiveTab] = useState("proposal");
  const [selectedPkgId, setSelectedPkgId] = useState(
    () => initialPackageId || executionPreviews?.[0]?.id || ""
  );

  const currentExec =
    (executionPreviews || []).find((item) => item.id === selectedPkgId) ||
    executionPreviews?.[0] ||
    null;

  return (
    <div>
      <div
        role="tablist"
        aria-label="أقسام المعاينة"
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "10px",
          marginBottom: "18px",
        }}
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "proposal"}
          onClick={() => setActiveTab("proposal")}
          style={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "8px",
            flex: "1 1 200px",
            padding: "12px 18px",
            borderRadius: "14px",
            border:
              activeTab === "proposal"
                ? "1px solid #d96412"
                : "1px solid #e2d8cb",
            background:
              activeTab === "proposal"
                ? "linear-gradient(135deg,#ff7b27,#ffad38)"
                : "#ffffff",
            color: activeTab === "proposal" ? "#ffffff" : "#17213e",
            fontFamily: "inherit",
            fontSize: "14px",
            fontWeight: 800,
            cursor: "pointer",
            boxShadow:
              activeTab === "proposal"
                ? "0 10px 24px -10px rgba(232,114,13,.5)"
                : "none",
          }}
        >
          <svg
            className="ui-icon"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <use href="/icons/ui.svg#document"></use>
          </svg>
          الباقة والعقد
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "stages"}
          onClick={() => setActiveTab("stages")}
          style={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "8px",
            flex: "1 1 200px",
            padding: "12px 18px",
            borderRadius: "14px",
            border:
              activeTab === "stages"
                ? "1px solid #d96412"
                : "1px solid #e2d8cb",
            background:
              activeTab === "stages"
                ? "linear-gradient(135deg,#ff7b27,#ffad38)"
                : "#ffffff",
            color: activeTab === "stages" ? "#ffffff" : "#17213e",
            fontFamily: "inherit",
            fontSize: "14px",
            fontWeight: 800,
            cursor: "pointer",
            boxShadow:
              activeTab === "stages"
                ? "0 10px 24px -10px rgba(232,114,13,.5)"
                : "none",
          }}
        >
          <svg
            className="ui-icon"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <use href="/icons/ui.svg#list-check"></use>
          </svg>
          مراحل تنفيذ المشروع
        </button>
      </div>

      {activeTab === "proposal" ? (
        <OnboardingFunnel
          key={proposal.id}
          clientName={clientName}
          about={about}
          portfolio={portfolio}
          testimonials={testimonials}
          proposal={proposal}
          previewOnly
        />
      ) : !currentExec ? (
        <div
          style={{
            padding: "24px",
            borderRadius: "16px",
            background: "#ffffff",
            border: "1px solid #e7dfd2",
            textAlign: "center",
          }}
        >
          <p style={{ margin: 0, color: "#4a5368", fontWeight: 700 }}>
            لا توجد باقات محفوظة لعرض مراحل التنفيذ.
          </p>
        </div>
      ) : (
        <div>
          {executionPreviews.length > 1 && (
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "8px",
                marginBottom: "16px",
              }}
            >
              {executionPreviews.map((item) => {
                const active = item.id === currentExec.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedPkgId(item.id)}
                    style={{
                      padding: "9px 14px",
                      borderRadius: "999px",
                      border: active
                        ? "1px solid #c1590a"
                        : "1px solid #e2d8cb",
                      background: active ? "#fff3e4" : "#ffffff",
                      color: active ? "#a84405" : "#33415c",
                      fontFamily: "inherit",
                      fontSize: "13px",
                      fontWeight: 700,
                      cursor: "pointer",
                    }}
                  >
                    {item.shortName}
                  </button>
                );
              })}
            </div>
          )}

          <div
            style={{
              padding: "18px 20px",
              borderRadius: "20px",
              background: "#ffffff",
              border: "1px solid #e7dfd2",
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "14px",
              boxShadow: "0 12px 28px -18px rgba(61,39,26,.18)",
            }}
          >
            <div>
              <div style={{ fontSize: "12px", fontWeight: 700, color: "#9a6a3a" }}>
                {proposal.project_title}
              </div>
              <h2
                style={{
                  margin: "4px 0 0",
                  fontSize: "18px",
                  fontWeight: 900,
                  color: "#17213e",
                }}
              >
                {currentExec.shortName}
              </h2>
            </div>

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                gap: "12px",
              }}
            >
              <div
                style={{
                  padding: "8px 14px",
                  borderRadius: "12px",
                  background: "#fdf8f3",
                  border: "1px solid #ece2d8",
                  fontSize: "13px",
                  fontWeight: 800,
                  color: "#17213e",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "6px",
                }}
              >
                <span style={{ color: "#8a6a4a", fontWeight: 700 }}>القيمة:</span>
                <span dir="ltr">
                  {Number(currentExec.price || 0).toLocaleString("en-US")}
                </span>
                <RiyalIcon size="0.8em" tone="dark" />
              </div>

              <div
                style={{
                  padding: "8px 14px",
                  borderRadius: "12px",
                  background: "#fdf8f3",
                  border: "1px solid #ece2d8",
                  fontSize: "13px",
                  fontWeight: 800,
                  color: "#17213e",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "6px",
                }}
              >
                <svg
                  className="ui-icon"
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                  style={{ color: "#c1590a" }}
                >
                  <use href="/icons/ui.svg#calendar"></use>
                </svg>
                <span style={{ color: "#8a6a4a", fontWeight: 700 }}>المدة:</span>
                <span>{currentExec.duration}</span>
              </div>
            </div>
          </div>

          <div className="stages-accordion-grid">
            <div className="stages-accordion-col">
              <div className="stages-accordion-heading-wrap">
                <div className="stages-accordion-heading">
                  <span className="stages-accordion-heading-icon">
                    <svg
                      className="ui-icon"
                      width="1em"
                      height="1em"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <use href="/icons/ui.svg#settings"></use>
                    </svg>
                  </span>
                  مراحل الإنتاج ({currentExec.timeline.length})
                </div>
                <div className="stages-accordion-subheading">
                  خطوات التنفيذ الفعلية التي تظهر للعميل بعد توقيع العقد
                </div>
              </div>

              <div className="stages-accordion-card">
                {currentExec.timeline.map((step, idx) => {
                  const isFirst = idx === 0;
                  const isLast = idx === currentExec.timeline.length - 1;
                  return (
                    <div
                      key={step.key}
                      className={`stages-accordion-row${isLast ? " last" : ""}`}
                      style={{ cursor: "default" }}
                    >
                      <span
                        className="stages-accordion-node"
                        style={{
                          background: isFirst
                            ? "linear-gradient(135deg,#ff7b27,#ffad38)"
                            : "linear-gradient(135deg,#e7c9a3,#d8b184)",
                        }}
                      >
                        {idx + 1}
                      </span>
                      <div className="stages-accordion-row-body">
                        <div className="stages-accordion-row-title-line">
                          <span className="stages-accordion-row-title">
                            {step.title}
                          </span>
                          {isFirst && (
                            <span
                              className="stages-accordion-badge"
                              style={{
                                color: "#c1590a",
                                background: "rgba(255,173,56,.2)",
                              }}
                            >
                              البداية
                            </span>
                          )}
                        </div>
                        {step.desc && (
                          <p className="stages-accordion-row-desc">{step.desc}</p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="stages-accordion-col">
              <div className="stages-accordion-heading-wrap">
                <div className="stages-accordion-heading">
                  <span className="stages-accordion-heading-icon">
                    <svg
                      className="ui-icon"
                      width="1em"
                      height="1em"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <use href="/icons/ui.svg#wallet"></use>
                    </svg>
                  </span>
                  مراحل السداد ({currentExec.stages.length})
                </div>
                <div className="stages-accordion-subheading">
                  الدفعات التلقائية التي تُنشأ عند توقيع العقد (للمعاينة فقط)
                </div>
              </div>

              <div className="stages-accordion-card">
                {currentExec.stages.length === 0 ? (
                  <p
                    className="stages-accordion-row-desc"
                    style={{ padding: "14px 4px", margin: 0 }}
                  >
                    لا توجد دفعات تلقائية محددة لهذه الباقة؛ تُضبط الدفعات يدويًا عند إنشاء المشروع.
                  </p>
                ) : (
                  currentExec.stages.map((stage, idx) => {
                    const isLast = idx === currentExec.stages.length - 1;
                    const isDepositActive = stage.opensAtSigning;
                    const pct = currentExec.price
                      ? Math.round(
                          (Number(stage.amount || 0) / Number(currentExec.price)) * 100
                        )
                      : 0;
                    return (
                      <div
                        key={`${stage.title}-${idx}`}
                        className={`stages-accordion-row${isLast ? " last" : ""}`}
                        style={{ cursor: "default" }}
                      >
                        <span
                          className="stages-accordion-node"
                          style={{
                            background: isDepositActive
                              ? "linear-gradient(135deg,#ff7b27,#ffad38)"
                              : "linear-gradient(135deg,#e7c9a3,#d8b184)",
                          }}
                        >
                          {idx + 1}
                        </span>
                        <div className="stages-accordion-row-body">
                          <div className="stages-accordion-row-title-line">
                            <span className="stages-accordion-row-title">
                              {stage.title}
                            </span>
                            <span
                              className="stages-accordion-badge"
                              style={
                                isDepositActive
                                  ? {
                                      color: "#c1590a",
                                      background: "rgba(255,173,56,.2)",
                                    }
                                  : {
                                      color: "#6b5a4e",
                                      background: "rgba(120,70,30,.1)",
                                    }
                              }
                            >
                              {isDepositActive ? "تُتاح فور التوقيع" : "تُتاح عند مرحلتها"}
                            </span>
                          </div>
                          {stage.description && (
                            <p className="stages-accordion-row-desc">
                              {stage.description}
                            </p>
                          )}
                          <p className="stages-accordion-row-amount">
                            قيمة المرحلة:{" "}
                            <span dir="ltr">
                              {Number(stage.amount || 0).toLocaleString("en-US")}
                            </span>{" "}
                            <RiyalIcon size="0.8em" tone="dark" />
                            {pct > 0 && (
                              <span
                                style={{
                                  marginInlineStart: "8px",
                                  fontSize: "12px",
                                  color: "#8a6a4a",
                                  fontWeight: 600,
                                }}
                              >
                                ({pct}%)
                              </span>
                            )}
                          </p>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
