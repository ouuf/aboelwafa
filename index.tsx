import { useState } from "react";

const data = {
  wins: ["Discount cards upgraded to 50% (both plans)", "First payment postponed 1 month", "Gold+ vs Gold network clarified"],
  sections: [
    {
      title: "Coverage Limits",
      rows: [
        { label: "Annual Max Ceiling — Cat A", o1: "EGP 150,000", o2: "EGP 150,000", diff: "same" },
        { label: "Annual Max Ceiling — Cat B", o1: "EGP 100,000", o2: "EGP 100,000", diff: "same" },
        { label: "Pre-Existing / Critical / Chronic — Cat A", o1: "EGP 150,000", o2: "EGP 100,000", diff: "worse", note: "▼ lower in Offer 2" },
        { label: "Pre-Existing / Critical / Chronic — Cat B", o1: "EGP 100,000", o2: "EGP 75,000", diff: "worse", note: "▼ lower in Offer 2" },
      ]
    },
    {
      title: "Dental",
      rows: [
        { label: "Dental — Cat A", sub: "Consultation, X-ray, Extraction, Scaling, Crowns", o1: "EGP 3,000 + implants", o2: "EGP 5,000", diff: "better", note: "▲ higher in Offer 2" },
        { label: "Dental — Cat B", o1: "EGP 2,000 + implants", o2: "EGP 3,000", diff: "better", note: "▲ higher in Offer 2" },
        { label: "Implants covered?", o1: "Yes ✓", o2: "No ✗", diff: "worse", note: "removed in Offer 2" },
      ]
    },
    {
      title: "Maternity",
      rows: [
        { label: "Maternity — Cat A", sub: "Normal, C-Section, Antenatal & Postnatal", o1: "EGP 9,000", o2: "EGP 15,000", diff: "better", note: "▲ higher in Offer 2" },
        { label: "Maternity — Cat B", o1: "EGP 7,000", o2: "EGP 7,000", diff: "same" },
      ]
    },
    {
      title: "Optics",
      rows: [
        { label: "Optics — Cat A", sub: "Vision test, glasses, LASIK", o1: "EGP 2,500", o2: "EGP 1,500", diff: "worse", note: "▼ lower in Offer 2" },
        { label: "Optics — Cat B", o1: "EGP 1,500", o2: "EGP 1,500", diff: "same" },
      ]
    },
    {
      title: "Co-payments (identical across both offers)",
      rows: [
        { label: "Inpatient co-payment", o1: "Nil / Nil", o2: "Nil / Nil", diff: "same" },
        { label: "Outpatient co-pay — Cat A / Cat B", o1: "10% / 20%", o2: "10% / 20%", diff: "same" },
        { label: "Consultation co-pay — Cat A / Cat B", o1: "Nil / 20%", o2: "Nil / 20%", diff: "same" },
        { label: "Medications co-pay — both categories", o1: "20%", o2: "20%", diff: "same" },
      ]
    },
    {
      title: "Extra Benefits",
      rows: [
        { label: "Discount cards for uninsured family", sub: "Negotiated: upgraded from 20% → 50% of members, both offers", o1: "50% of members", o2: "50% of members", diff: "better", note: "was 20%", highlight: true },
        { label: "Free home visits — VIP members", o1: "Included", o2: "Included", diff: "same" },
        { label: "Inside Account Manager", o1: "Weekly", o2: "Weekly", diff: "same" },
        { label: "Teleconsultation / Chronic mgmt / Medication delivery", o1: "Included", o2: "Included", diff: "same" },
        { label: "VIP cards — no prior approval", o1: "Included", o2: "Included", diff: "same" },
      ]
    },
  ],
  network: {
    goldPlus: ["Cleopatra Hospital — Nasr El Din", "Andalusia Clinics", "El Watany Hospital", "Rofaida Hospital", "El Nada Hospital"],
    gold: ["Standard Gold network", "4,500+ providers nationwide", "All governorates of Egypt", "Outside Egypt (reimbursement basis)"],
  },
  pricing: {
    o1: { label: "Offer 1 · March 2026", total: "EGP 4,506,297", quarterly: "EGP 1,126,574", catA: "EGP 10,305", catB: "EGP 8,175" },
    o2: { label: "Offer 2 · April 2026 ✦", total: "EGP 4,315,695", quarterly: "EGP 1,078,924", catA: "EGP 9,870", catB: "EGP 7,829", savings: "Saves EGP 190,602 vs Offer 1" },
  }
};

const AW_TEAL = "#3ABCB1";
const AW_DARK = "#1B3A5C";
const AW_LIGHT = "#E8F7F6";
const AW_MID = "#2C8C99";
const BETTER = "#0F9E75";
const WORSE = "#D85A30";
const WARN = "#BA7517";

export default function App() {
  const [filter, setFilter] = useState("all");

  const diffColor = (d) => d === "better" ? BETTER : d === "worse" ? WORSE : "#888";
  const diffLabel = (row) => {
    if (row.diff === "same") return <span style={{ fontSize: 10, color: "#888", display: "block" }}>same</span>;
    if (row.note) return <span style={{ fontSize: 10, color: diffColor(row.diff), display: "block" }}>{row.note}</span>;
    return null;
  };

  const visibleSections = data.sections.map(s => ({
    ...s,
    rows: filter === "all" ? s.rows : s.rows.filter(r => r.diff === filter)
  })).filter(s => s.rows.length > 0);

  return (
    <div style={{ fontFamily: "system-ui, sans-serif", maxWidth: 860, margin: "0 auto", borderRadius: 12, overflow: "hidden", border: `0.5px solid rgba(58,188,177,0.35)`, boxShadow: "0 2px 20px rgba(0,0,0,0.08)" }}>

      {/* Header */}
      <div style={{ background: AW_DARK, color: "#fff", padding: "18px 22px 14px", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 10 }}>
        <div>
          <div style={{ fontSize: 16, fontWeight: 500 }}>Axon Group Benefit — Offer Comparison</div>
          <div style={{ fontSize: 11, opacity: 0.6, marginTop: 3 }}>Client: Abo El Wafa Contracting · 516 Beneficiaries (Cat A: 106 · Cat B: 410)</div>
        </div>
        <span style={{ background: AW_TEAL, color: "#fff", fontSize: 11, fontWeight: 600, padding: "4px 14px", borderRadius: 20 }}>AXON</span>
      </div>

      {/* Wins bar */}
      <div style={{ background: "rgba(15,158,117,0.1)", borderBottom: `2px solid ${BETTER}`, padding: "10px 22px", display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
        <span style={{ fontSize: 11, color: BETTER, fontWeight: 600 }}>Negotiated additions:</span>
        {data.wins.map((w, i) => (
          <span key={i} style={{ background: "rgba(15,158,117,0.15)", color: BETTER, fontSize: 11, fontWeight: 500, padding: "3px 11px", borderRadius: 20, border: `0.5px solid rgba(15,158,117,0.3)` }}>{w}</span>
        ))}
      </div>

      {/* Filter tabs */}
      <div style={{ display: "flex", gap: 8, padding: "10px 22px", borderBottom: `0.5px solid rgba(0,0,0,0.08)`, background: "#fafafa" }}>
        <span style={{ fontSize: 11, color: "#888", alignSelf: "center" }}>Show:</span>
        {["all", "better", "worse", "same"].map(f => (
          <button key={f} onClick={() => setFilter(f)} style={{ fontSize: 11, padding: "3px 12px", borderRadius: 20, border: `0.5px solid ${filter === f ? AW_TEAL : "rgba(0,0,0,0.15)"}`, background: filter === f ? AW_LIGHT : "transparent", color: filter === f ? AW_MID : "#666", cursor: "pointer", fontWeight: filter === f ? 600 : 400 }}>
            {f === "all" ? "All" : f === "better" ? "▲ Better in Offer 2" : f === "worse" ? "▼ Worse in Offer 2" : "= Same"}
          </button>
        ))}
      </div>

      {/* Col labels */}
      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr", background: AW_TEAL, padding: "9px 22px", gap: 8 }}>
        <span style={{ fontSize: 11, fontWeight: 500, color: "rgba(255,255,255,0.8)" }}>Benefit / Term</span>
        <span style={{ fontSize: 11, fontWeight: 500, color: "#fff", textAlign: "center" }}>Offer 1 · Mar 2026</span>
        <span style={{ fontSize: 11, fontWeight: 500, color: "#fff", textAlign: "center" }}>Offer 2 · Apr 2026 ✦</span>
      </div>

      {/* Sections */}
      {visibleSections.map((sec, si) => (
        <div key={si}>
          <div style={{ background: AW_LIGHT, padding: "7px 22px", fontSize: 10, fontWeight: 700, color: AW_DARK, letterSpacing: "0.07em", textTransform: "uppercase", borderBottom: "0.5px solid rgba(58,188,177,0.2)" }}>{sec.title}</div>
          {sec.rows.map((row, ri) => (
            <div key={ri} style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr", padding: "10px 22px", gap: 8, borderBottom: "0.5px solid rgba(0,0,0,0.07)", alignItems: "center", background: row.highlight ? "rgba(15,158,117,0.05)" : "#fff", borderLeft: row.highlight ? `3px solid ${BETTER}` : "none" }}>
              <div>
                <div style={{ fontSize: 12, color: "#1a1a1a" }}>
                  {row.label}
                  {row.highlight && <span style={{ display: "inline-block", background: "rgba(15,158,117,0.15)", color: BETTER, fontSize: 10, padding: "1px 7px", borderRadius: 10, marginLeft: 6, fontWeight: 600 }}>Negotiated</span>}
                </div>
                {row.sub && <div style={{ fontSize: 10, color: "#888", marginTop: 2 }}>{row.sub}</div>}
              </div>
              <div style={{ textAlign: "center", fontSize: 12, fontWeight: 500, color: "#1a1a1a" }}>{row.o1}</div>
              <div style={{ textAlign: "center", fontSize: 12, fontWeight: 500, color: "#1a1a1a" }}>
                {row.o2}
                {diffLabel(row)}
              </div>
            </div>
          ))}
        </div>
      ))}

      {/* Network */}
      {(filter === "all") && (
        <>
          <div style={{ background: AW_LIGHT, padding: "7px 22px", fontSize: 10, fontWeight: 700, color: AW_DARK, letterSpacing: "0.07em", textTransform: "uppercase", borderBottom: "0.5px solid rgba(58,188,177,0.2)" }}>Medical Network — Gold+ vs Gold</div>
          <div style={{ padding: "16px 22px", borderBottom: "0.5px solid rgba(0,0,0,0.08)", background: "#fff" }}>
            <div style={{ fontSize: 12, color: "#666", marginBottom: 12 }}>Cat A receives <strong>Gold+</strong> · Cat B receives <strong>Gold</strong> in both offers. Key exclusive providers in Gold+:</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              <div style={{ borderRadius: 8, padding: "13px 15px", border: `0.5px solid rgba(58,188,177,0.45)`, background: "rgba(58,188,177,0.04)" }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: AW_MID, marginBottom: 9 }}>Gold+ · Cat A exclusive</div>
                {data.network.goldPlus.map((h, i) => (
                  <div key={i} style={{ fontSize: 12, color: "#555", padding: "5px 0", borderBottom: i < data.network.goldPlus.length - 1 ? "0.5px solid rgba(0,0,0,0.07)" : "none", display: "flex", alignItems: "center", gap: 8 }}>
                    <span style={{ width: 7, height: 7, borderRadius: "50%", background: AW_TEAL, flexShrink: 0, display: "inline-block" }}></span>{h}
                  </div>
                ))}
                <div style={{ fontSize: 11, color: "#888", marginTop: 7 }}>+ all Gold network providers included</div>
              </div>
              <div style={{ borderRadius: 8, padding: "13px 15px", border: `0.5px solid rgba(27,58,92,0.2)`, background: "rgba(27,58,92,0.025)" }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: AW_DARK, marginBottom: 9 }}>Gold · Cat B</div>
                {data.network.gold.map((h, i) => (
                  <div key={i} style={{ fontSize: 12, color: "#555", padding: "5px 0", borderBottom: i < data.network.gold.length - 1 ? "0.5px solid rgba(0,0,0,0.07)" : "none", display: "flex", alignItems: "center", gap: 8 }}>
                    <span style={{ width: 7, height: 7, borderRadius: "50%", background: AW_DARK, opacity: 0.4, flexShrink: 0, display: "inline-block" }}></span>{h}
                  </div>
                ))}
                <div style={{ fontSize: 11, color: "#888", marginTop: 7 }}>Does not include Gold+ exclusive facilities</div>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Payment banner */}
      {(filter === "all") && (
        <div style={{ background: "rgba(186,117,23,0.07)", borderLeft: `4px solid ${WARN}`, padding: "13px 22px", display: "flex", alignItems: "center", gap: 14, borderBottom: "0.5px solid rgba(186,117,23,0.2)" }}>
          <div style={{ width: 36, height: 36, borderRadius: "50%", background: "rgba(186,117,23,0.15)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, flexShrink: 0 }}>📅</div>
          <div>
            <div style={{ fontSize: 13, fontWeight: 600, color: "#1a1a1a" }}>First payment postponed by 1 month</div>
            <div style={{ fontSize: 12, color: "#666", marginTop: 3 }}>Policy start: 01 June 2026 · First installment deferred to 01 July 2026 · Quarterly schedule maintained thereafter</div>
          </div>
        </div>
      )}

      {/* Pricing */}
      <div style={{ background: AW_DARK, padding: "18px 22px 22px" }}>
        <div style={{ fontSize: 10, fontWeight: 400, color: "rgba(255,255,255,0.45)", letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: 12 }}>Pricing Summary</div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          {[data.pricing.o1, data.pricing.o2].map((p, i) => (
            <div key={i} style={{ background: i === 1 ? "rgba(93,212,204,0.1)" : "rgba(255,255,255,0.06)", borderRadius: 9, padding: "14px 16px", border: i === 1 ? `0.5px solid #5DD4CC` : "0.5px solid rgba(255,255,255,0.12)" }}>
              <div style={{ fontSize: 11, color: "rgba(255,255,255,0.5)", marginBottom: 5 }}>{p.label}</div>
              <div style={{ fontSize: 18, fontWeight: 600, color: "#fff" }}>{p.total}</div>
              <div style={{ fontSize: 11, color: "rgba(255,255,255,0.4)", marginTop: 4, lineHeight: 1.6 }}>
                after VAT · quarterly: {p.quarterly}<br />
                Cat A: {p.catA}/member · Cat B: {p.catB}/member
              </div>
              {p.savings && <div style={{ display: "inline-block", background: "rgba(93,212,204,0.2)", color: "#5DD4CC", fontSize: 11, padding: "3px 10px", borderRadius: 20, marginTop: 8 }}>{p.savings}</div>}
              {i === 1 && <div style={{ marginTop: 8, background: "rgba(186,117,23,0.18)", borderRadius: 6, padding: "6px 11px", fontSize: 11, color: "#EF9F27" }}>First payment deferred to 01 July 2026</div>}
            </div>
          ))}
        </div>
      </div>

      <div style={{ background: AW_DARK, borderTop: "0.5px solid rgba(255,255,255,0.07)", padding: "10px 22px", textAlign: "center", fontSize: 11, color: "rgba(255,255,255,0.3)" }}>
        Generated for Abo El Wafa Contracting · aboelwafa.com · April 2026
      </div>
    </div>
  );
}
