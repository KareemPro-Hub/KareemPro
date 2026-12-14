"use client";

import { useRouter } from "next/navigation";
import { SERVICE_OPTIONS } from "@/lib/service-templates";

export default function ServiceSwitcher({ currentService, clientName }) {
  const router = useRouter();

  function handleChange(e) {
    const nextService = e.target.value;
    if (!nextService) return;
    const qs = new URLSearchParams({ service: nextService });
    if (clientName && clientName !== "عميل تجريبي") {
      qs.set("name", clientName);
    }
    router.push(`/admin/preview/proposal?${qs.toString()}`);
  }

  return (
    <select
      aria-label="تبديل الخدمة للمعاينة"
      value={currentService || ""}
      onChange={handleChange}
      style={{
        padding: "8px 12px",
        borderRadius: "10px",
        border: "1px solid rgba(193,89,10,0.3)",
        background: "#ffffff",
        color: "#17213e",
        fontFamily: "inherit",
        fontSize: "13px",
        fontWeight: 700,
        maxWidth: "100%",
      }}
    >
      {!currentService && (
        <option value="" disabled>
          اختر الخدمة للمعاينة
        </option>
      )}
      {SERVICE_OPTIONS.map((opt) => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>
  );
}
