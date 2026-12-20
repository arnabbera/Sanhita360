import { Link } from "react-router-dom";
import { FaArrowRight, FaCalendarAlt } from "react-icons/fa";
import SEO from "../../../../shared/seo/SEO";
import { legalRemediesUpdates } from "../../../home/components/LatestUpdates";

export default function LegalRemediesIndexPage() {
  return (
    <>
      <SEO
        title="Legal Remedies | Sanhita360"
        description="Browse Sanhita360 legal remedies articles on criminal procedure, banking, property, consumer protection and other legal topics."
        canonical="https://www.sanhita360.com/legal-remedies"
      />
      <main style={{ maxWidth: 1200, margin: "0 auto", padding: "70px 20px" }}>
        <h1 style={{ color: "#0f172a", fontSize: 42, marginBottom: 10 }}>Legal Remedies</h1>
        <p style={{ color: "#64748b", fontSize: 18, marginBottom: 36 }}>
          Browse all articles published in the Sanhita360 Legal Remedies section.
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(290px,1fr))", gap: 24 }}>
          {legalRemediesUpdates.map((item) => (
            <article key={item.id} style={{ background: "#f8fafc", borderRadius: 16, overflow: "hidden", boxShadow: "0 8px 22px rgba(0,0,0,.06)" }}>
              <div style={{ height: 180, background: item.image ? `url("${item.image}") center/cover no-repeat` : "linear-gradient(135deg,#1d4ed8,#0f172a)" }} />
              <div style={{ padding: 24 }}>
                <span style={{ display: "inline-block", background: "#dbeafe", color: "#2563eb", borderRadius: 24, padding: "6px 12px", fontSize: 13, fontWeight: 600 }}>{item.category}</span>
                <h2 style={{ fontSize: 21, lineHeight: 1.45, color: "#0f172a", marginTop: 16 }}>{item.title}</h2>
                <div style={{ display: "flex", alignItems: "center", gap: 8, color: "#64748b", fontSize: 14, margin: "14px 0" }}><FaCalendarAlt />{item.date}</div>
                <p style={{ color: "#64748b", lineHeight: 1.7 }}>{item.description}</p>
                <Link to={item.link || "/posts"} style={{ display: "inline-flex", alignItems: "center", gap: 8, color: "#2563eb", textDecoration: "none", fontWeight: 600, marginTop: 12 }}>Read Article <FaArrowRight /></Link>
              </div>
            </article>
          ))}
        </div>
      </main>
    </>
  );
}
