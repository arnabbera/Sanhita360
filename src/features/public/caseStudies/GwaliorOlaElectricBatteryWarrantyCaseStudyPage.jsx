import { FaArrowLeft, FaExternalLinkAlt, FaGavel, FaShieldAlt } from "react-icons/fa";
import { Link } from "react-router-dom";
import Header from "../../home/components/Header";
import Footer from "../../home/components/Footer";
import SEO from "../../../shared/seo/SEO";

const sources = [
  { name: "The Times of India — Gwalior scooter battery failure and consumer order", url: "https://timesofindia.indiatimes.com/city/bhopal/gwalior-man-buys-ola-electric-scooter-for-rs-1-lakh-battery-fails-within-16-months-and-vehicle-stays-at-service-centre-for-6-months-consumer-commission-orders-company-to-replace-battery-within-45-days-and-pay-rs-5500-compensation/articleshow/136609390.cms", note: "Primary news report supplied for this case study; details the complaint, warranty, service-centre delay and reported directions." },
  { name: "Dainik Jagran / Naidunia — Gwalior: Ola ordered to install new battery", url: "https://www.naidunia.com/madhya-pradesh/gwalior-electric-scooter-only-travel-50-km-on-single-charge-ola-ordered-to-install-new-battery-8482531", note: "Hindi report by Vikram Singh Tomar, published 10 December 2026; gives additional details and identifies the Commission President and Member." },
  { name: "Mint — ₹1 lakh Ola scooter develops issue within 16 months; no repair despite warranty", url: "https://www.livemint.com/money/1-lakh-worth-ola-scooter-develops-issue-within-16-months-no-repair-despite-warranty-commission-holds-company-guilty-11796997351992.html", note: "Further report on the purchase, battery range deterioration, Ola's defence and the Commission's reasoning." },
  { name: "MapMyTimes — Gwalior Consumer Panel Orders Ola to Replace Vendor's EV Battery", url: "https://mapmytimes.com/articles/gwalior-consumer-commission-orders-ola-electric-replace-battery-pay-5500-2026", note: "Additional report; states the reported order date and identifies the Gwalior Commission bench." },
  { name: "Fact News India — Gwalior vegetable seller's Ola scooter battery case", url: "https://factnewsindia.com/india/gwalior-vegetable-seller-buys-ola-electric-scooter-for-rs-1-lakh-battery-fails-within-16-months-and-vehicle-stays-at-service-centre-for-6-months-consumer-commission-orders-company-to-replace-battery/", note: "Further publication of the report, with substantially similar facts and relief." },
  { name: "Times of India — Bhopal news listing", url: "https://timesofindia.indiatimes.com/city/bhopal", note: "TOI city-news index also lists the Gwalior Ola battery consumer decision." },
  { name: "Times of India — Madhya Pradesh news listing", url: "https://timesofindia.indiatimes.com/india/madhya-pradesh", note: "Regional news index listing the same reported decision; not an independent case report." }
];

export default function GwaliorOlaElectricBatteryWarrantyCaseStudyPage() {
  const thumbnail = "https://static.toiimg.com/thumb/msid-136609518%2Cimgsize-233538%2Cwidth-400%2Cheight-225%2Cresizemode-75/ai-image-a-district-consumer-commission-in-gwalior-issued-an-order-against-an-electric-scooter-manufacturer-regarding-a-faulty-battery.jpg";
  return <>
    <SEO title="Ola Electric Battery Failure: Gwalior Consumer Commission Orders Replacement Within 45 Days | Sanhita360" description="Gwalior District Consumer Commission reportedly directs Ola to replace a faulty scooter battery within 45 days and pay ₹5,500 after a six-month service-centre delay." canonical="/case-studies/gwalior-ola-electric-scooter-battery-warranty" image={thumbnail} />
    <Header />
    <main className="pnb-case">
      <header className="pnb-hero"><div className="pnb-wrap">
        <Link className="pnb-back" to="/#case-studies"><FaArrowLeft /> Back to Case Studies</Link>
        <div className="pnb-kicker"><FaGavel /> Consumer Protection · Electric Vehicle · Warranty &amp; Deficiency in Service</div>
        <h1>Ola Electric Scooter Battery Fails Within 16 Months: Gwalior Consumer Commission Orders Replacement Within 45 Days</h1>
        <img className="pnb-case-thumbnail" src={thumbnail} alt="Ola electric scooter battery warranty dispute — Gwalior consumer commission case study" loading="eager" />
        <p className="pnb-lead">A vegetable vendor in Gwalior reportedly purchased an Ola electric scooter for ₹1,00,588. When the battery's riding range deteriorated within 16 months and the vehicle remained at a service centre for around six months without a repair, the District Consumer Commission directed the company to replace the battery and return the scooter in working condition within 45 days. It also awarded ₹5,500 towards compensation and litigation expenses.</p>
        <div className="pnb-facts">
          <span><b>Forum:</b> District Consumer Disputes Redressal Commission, Gwalior</span>
          <span><b>Order date:</b> 7 December 2026 (as reported)</span>
          <span><b>Complainant:</b> Brajesh Sharma, vegetable vendor</span>
          <span><b>Opposite party:</b> Ola Technologies (as described in Naidunia)</span>
          <span><b>Purchase date:</b> 20 March 2024</span>
          <span><b>Purchase price:</b> ₹1,00,588</span>\n          <span><b>Reported bench:</b> President Rajendra Prasad Sharma and Member Revati Raman Mishra (Naidunia)</span>
        </div>
      </div></header>
      <article className="pnb-wrap pnb-article">
        <div className="pnb-notice"><FaShieldAlt /><p><b>Source and verification note:</b> The signed Commission order, case number and complete cause title were not located in the public sources reviewed. This case study is based on published news reports. The company is referred to as Ola/Ola Electric in the reports; the exact legal entity arrayed as the opposite party should be checked from the signed order before citing this matter in proceedings.</p></div>

        <section><label>Background</label><h2>₹1 lakh electric scooter purchased for daily livelihood</h2>
          <p>According to the reports, Brajesh Sharma, a vegetable vendor from Gwalior, purchased an Ola electric scooter on 20 March 2024 for ₹1,00,588. He used the scooter in connection with his livelihood, including taking vegetables to customers.</p>
          <p>The reports state that the vehicle and charger carried a three-year warranty, while the battery was covered by an eight-year or 80,000-kilometre warranty, whichever came first. The precise warranty terms and exclusions should be verified from the original warranty document.</p>
        </section>

        <section><label>Battery problem</label><h2>Riding range reportedly fell to 40–50 km</h2>
          <p>Sharma's complaint, as summarised by the media, was that battery performance began deteriorating in July 2025, approximately 16 months after purchase. The scooter's range reportedly reduced to around 40–50 kilometres on a full charge.</p>
          <p>After repeated complaints, he took the scooter to the company's service centre on 5 November 2025. Technicians reportedly identified a battery fault and the vehicle was retained for repair/replacement. Despite assurances, the issue allegedly remained unresolved for approximately six months.</p>
        </section>

        <section><label>Impact on consumer</label><h2>Vehicle downtime affected the vendor's work</h2>
          <p>Sharma reportedly told the Commission that he depended on the scooter to sell vegetables door-to-door. With the vehicle unavailable, he claimed a loss of approximately ₹500 per day and said that the prolonged delay affected his daily livelihood.</p>
          <p>The reported daily loss is the complainant's assertion. The media reports do not provide a detailed calculation or independent assessment of the claimed business loss. The reported final award separately specifies ₹4,000 for mental harassment and ₹1,500 towards litigation expenses.</p>
        </section>

        <section><label>Company's response</label><h2>Ola denied deficiency in service</h2>
          <p>Mint reports that Ola denied the allegation of deficiency in service and stated that it had provided the necessary assistance. The Commission reportedly found that the company had not effectively rebutted the complainant's evidence and had not produced proof showing that the battery had been replaced or the scooter returned in working condition.</p>
          <p>As the signed order was not available for independent review, the precise pleadings, evidence and findings are summarised here as reported by the news organisations.</p>
        </section>

        <section><label>Commission's decision</label><h2>Battery replacement ordered within 45 days</h2>
          <p>The Gwalior District Consumer Commission reportedly held that keeping the scooter at the service centre for months without resolving the battery fault amounted to deficiency in service. It directed the company to install a new battery and return the scooter in working condition within 45 days of the order.</p>
          <p>The order is reported to have been passed on 7 December 2026. Naidunia identifies the bench as President Rajendra Prasad Sharma and Member Revati Raman Mishra. The exact operative wording should still be confirmed from the certified or signed order, which was not found in the publicly accessible reports reviewed.</p>
          <div className="pnb-table-wrap"><table><thead><tr><th>Relief reported</th><th>Amount / direction</th></tr></thead><tbody>
            <tr><td>Battery replacement</td><td>Install a new battery and return the scooter in working condition within 45 days</td></tr>
            <tr><td>Compensation for mental harassment</td><td>₹4,000</td></tr>
            <tr><td>Litigation expenses</td><td>₹1,500</td></tr>
            <tr><th>Total monetary award</th><th>₹5,500</th></tr>
          </tbody></table></div>
          <p>The published reports do not identify any additional interest component in this award. This article therefore does not add one.</p>
        </section>

        <section><label>Legal framework</label><h2>Consumer remedies for defective goods and deficient after-sales service</h2>
          <h3>Section 2(11) — Deficiency</h3>
          <p>Section 2(11) of the Consumer Protection Act, 2019 defines “deficiency” in relation to a service and includes a fault, imperfection, shortcoming or inadequacy in the quality, nature or manner of performance required by law or undertaken pursuant to a contract or otherwise. Whether an unreasonable delay in warranty service amounts to deficiency depends on the warranty terms, service commitment, evidence and circumstances.</p>
          <h3>Section 2(10) — Defect</h3>
          <p>Section 2(10) defines “defect” in relation to goods. A battery that fails to perform as warranted may raise a defect issue, depending on the evidence, usage, warranty conditions and technical assessment.</p>
          <h3>Section 39 — Orders of District Commission</h3>
          <p>Section 39 sets out the orders a District Commission may pass when a consumer complaint is proved. Depending on the case, relief can include removal of defects, replacement of goods, refund and compensation. The reported direction in this matter was replacement of the battery and return of the scooter in working condition, along with monetary relief.</p>
          <p><b>Precedential caution:</b> This is a reported District Consumer Commission decision. It should not be described as a High Court or Supreme Court precedent. The exact case number, cause title and signed order have not been independently verified.</p>
        </section>

        <section><label>Practical lessons</label><h2>What EV buyers should do when a battery fails under warranty</h2>
          <ul>
            <li><b>Preserve the warranty:</b> Save the invoice, warranty booklet, battery coverage terms, service schedule and any extended-warranty documents.</li>
            <li><b>Record the performance issue:</b> Maintain dated records of battery percentage, range, charging cycles, error messages and dashboard alerts. Avoid altering or tampering with the battery.</li>
            <li><b>Raise a written complaint:</b> Use the company's official app, email or service channel and retain every ticket/reference number.</li>
            <li><b>Obtain a job sheet:</b> When depositing the vehicle, insist on a dated job card recording the complaint, odometer reading, vehicle details and condition.</li>
            <li><b>Ask for a written diagnosis:</b> Request the service centre's battery-health report, fault code, inspection findings and expected repair timeline.</li>
            <li><b>Document delay and follow-ups:</b> Keep messages, emails, call logs and written assurances about replacement or repair.</li>
            <li><b>Give a reasonable written opportunity:</b> Send a clear escalation to the manufacturer/grievance officer and specify the remedy sought.</li>
            <li><b>Assess the appropriate consumer remedy:</b> Depending on the evidence, a consumer may seek repair, replacement, refund or compensation through the appropriate channel.</li>
          </ul>
          <p>A battery-range reduction does not automatically prove a manufacturing defect. Usage conditions, battery diagnostics, warranty exclusions and technical evidence may matter. Consumers should obtain a proper inspection record and preserve the vehicle's service history.</p>
        </section>

        <section className="pnb-sources"><label>News references</label><h2>Available media coverage</h2>
          <p>The following reports were located during research. Some are summaries or derivative coverage; they should not all be treated as independent confirmation of the Commission's order.</p>
          <ul>{sources.map((source) => <li key={source.url}><a href={source.url} target="_blank" rel="noopener noreferrer">{source.name} <FaExternalLinkAlt /></a><p>{source.note}</p></li>)}</ul>
        </section>
        <div className="pnb-notice"><FaShieldAlt /><p><b>Editorial note:</b> This case study is for legal education and consumer awareness. It is based on news reporting because the signed Commission order was not located. Verify the certified order, case number, warranty documents and current statutory text before relying on this report in legal proceedings. This is not legal advice.</p></div>
      </article>
    </main>
    <Footer />
    <style>{`
      .pnb-case{background:#f8fafc;color:#172033;min-height:60vh}.pnb-wrap{width:min(1100px,calc(100% - 36px));margin:0 auto}
      .pnb-hero{padding:42px 0 48px;background:linear-gradient(135deg,#101f43,#163d69);color:#fff}
      .pnb-back{display:inline-flex;gap:9px;align-items:center;color:#dbeafe;text-decoration:none;font-weight:700;margin-bottom:25px}
      .pnb-kicker{display:flex;gap:9px;align-items:center;color:#facc15;font-weight:800;text-transform:uppercase;letter-spacing:.07em;font-size:13px}
      .pnb-hero h1{font-size:clamp(30px,4.5vw,48px);line-height:1.13;max-width:950px;margin:18px 0}
      .pnb-lead{font-size:18px;line-height:1.7;color:#e2e8f0;max-width:900px}
      .pnb-case-thumbnail{display:block;width:100%;max-width:960px;height:auto;aspect-ratio:16/9;object-fit:cover;border-radius:14px;margin:22px 0 24px;border:1px solid #ffffff35;box-shadow:0 14px 36px #02061755}
      .pnb-facts{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin-top:28px}
      .pnb-facts span{padding:12px 15px;background:#ffffff14;border:1px solid #ffffff30;border-radius:9px}
      .pnb-article{padding:36px 0 70px}.pnb-article section{background:#fff;border:1px solid #e2e8f0;border-radius:14px;padding:26px 30px;margin:22px 0;box-shadow:0 6px 20px #0f172a08}
      .pnb-article section label{font-size:12px;font-weight:900;letter-spacing:.09em;text-transform:uppercase;color:#2563eb}
      .pnb-article h2{font-size:clamp(23px,3vw,30px);line-height:1.25;color:#10264a;margin:9px 0 18px}
      .pnb-article h3{font-size:19px;color:#183b68;margin:22px 0 8px}
      .pnb-article p,.pnb-article li{font-size:16px;line-height:1.8;color:#334155}.pnb-article ul{padding-left:23px}
      .pnb-notice{display:flex;gap:15px;align-items:flex-start;background:#eff6ff;border:1px solid #bfdbfe;border-radius:12px;padding:17px 20px;margin:20px 0;color:#1e40af}
      .pnb-notice>svg{flex-shrink:0;margin-top:5px}.pnb-notice p{margin:0;color:#1e3a8a}
      .pnb-table-wrap{overflow-x:auto;margin:20px 0}.pnb-table-wrap table{width:100%;border-collapse:collapse;min-width:500px}
      .pnb-table-wrap th,.pnb-table-wrap td{padding:13px 15px;border:1px solid #dbe3ee;text-align:left;vertical-align:top;line-height:1.6}
      .pnb-table-wrap th{background:#eff6ff;color:#163b69}.pnb-sources ul{list-style:none;padding:0}
      .pnb-sources li{padding:14px 0;border-bottom:1px solid #e2e8f0}.pnb-sources li a{display:inline-flex;align-items:center;gap:8px;color:#1d4ed8;font-weight:800;text-decoration:none}
      .pnb-sources li p{margin:5px 0 0;font-size:14px;color:#64748b}
      @media(max-width:650px){.pnb-facts{grid-template-columns:1fr}.pnb-article section{padding:21px 18px}.pnb-hero{padding:30px 0}.pnb-lead{font-size:16px}}
    `}</style>
  </>;
}
