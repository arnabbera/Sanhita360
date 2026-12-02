import { Link } from "react-router-dom";
import { FaArrowLeft, FaExternalLinkAlt, FaGavel, FaNewspaper, FaShieldAlt } from "react-icons/fa";
import Header from "../../home/components/Header";
import Footer from "../../home/components/Footer";
import SEO from "../../../shared/seo/SEO";

const sources = [
  { name: "The Times of India — 1 December 2026", note: "Original report identifying the passenger, fare discrepancy and Commission's directions.", url: "https://timesofindia.indiatimes.com/city/bhubaneswar/odisha-passenger-pays-rs-100-for-auto-ride-showing-rs-77-18-on-app-aggregator-ignores-complaint-consumer-commission-holds-platform-liable-for-drivers-overcharge-orders-rs-20000-compensation-and-costs/amp_articleshow/136336938.cms" },
  { name: "The Times of India — 2 December 2026", note: "Follow-up report with additional details of the award and compliance period.", url: "https://timesofindia.indiatimes.com/city/bhubaneswar/rs-22-82-excess-auto-fare-costs-aggregator-rs-20000-in-compensation/amp_articleshow/136345883.cms" },
  { name: "The Indian Express — 1 December 2026", note: "Reports the Commission's reasoning, evidence, ex-parte proceedings and e-commerce rules.", url: "https://indianexpress.com/article/legal-news/paid-rs-28-extra-auto-ride-man-wins-rs-20000-cab-platform-10986220/lite/" },
  { name: "OdishaTV — 2 December 2026", note: "Regional report on the Kalahandi Commission's decision.", url: "https://odishatv.in/odisha/rs-2280-extra-auto-fare-from-jharpada-to-kalpana-square-in-bhubaneswar-costs-aggregator-rs-20000-12859290" },
  { name: "Law Trend — 1 December 2026", note: "Legal-news analysis of platform liability and the relief granted.", url: "https://lawtrend.in/even-a-small-overcharge-amounts-to-unfair-trade-practice-consumer-commission-awards-%E2%82%B920000-compensation-and-costs-over-%E2%82%B922-82-excess-auto-fare/" },
];

export default function OdishaAutoFareOverchargeCaseStudyPage() {
  return <>
    <>
    <SEO title="Odisha Auto Fare Overcharge: Consumer Commission Awards ₹20,000 | Sanhita360" description="Kalahandi Consumer Commission reportedly holds an app-based ride aggregator liable after an auto driver collected ₹22.82 above the displayed fare. Case study and news references." />
    <Header />
    <main className="oaf-case">
      <header className="oaf-hero"><div className="oaf-wrap">
        <Link className="oaf-back" to="/#case-studies"><FaArrowLeft /> Back to Case Studies</Link>
        <div className="oaf-kicker"><FaGavel /> Consumer Protection · Case Study</div>
        <h1>₹22.82 Extra Auto Fare Costs Aggregator ₹20,000: Kalahandi Consumer Commission Holds Platform Liable</h1>
        <p className="oaf-lead">Can a ride-hailing platform avoid responsibility when a driver collects more than the fare displayed in the app? A reported order of the District Consumer Disputes Redressal Commission, Kalahandi, Odisha, addresses platform responsibility, unfair trade practice and grievance redressal.</p>
        <div className="oaf-facts">
          <span><b>Forum:</b> District Consumer Disputes Redressal Commission, Kalahandi, Odisha</span>
          <span><b>Order date:</b> 26 November 2026 (as reported)</span>
          <span><b>Complainant:</b> Sasanka Sekha Negi</span>
          <span><b>Driver:</b> Sekh Azad (as reported)</span>
          <span><b>Relief:</b> ₹22.82 refund + ₹20,000 compensation and costs</span>
        </div>
      </div></header>

      <article className="oaf-wrap oaf-article">
        <div className="oaf-notice"><FaShieldAlt /><p><b>Important source limitation:</b> Sanhita360 has not independently obtained or verified the signed order dated 26 November 2026 in this particular complaint. The case narrative and directions below are based on the contemporaneous news reports listed at the end. The official complaint number, complete cause title, exact name of the aggregator and verbatim judicial reasoning have not been confirmed from the primary order. This is not a substitute for the certified or e-Jagriti order.</p></div>

        <section><label>Background</label><h2>The ride and the disputed fare</h2>
          <p>According to the reports, Sasanka Sekha Negi booked an auto-rickshaw through a ride-hailing application in Bhubaneswar on 1 June 2026. The journey was from Children's Joggers Park in Jharpada to Kalpana Square. The fare displayed in the application was ₹77.18.</p>
          <p>At the destination, the driver allegedly demanded and collected ₹100. The passenger paid through UPI because he was in a hurry. The difference between the displayed fare and the amount paid was ₹22.82. The passenger later raised a complaint with the platform but, according to the reports, did not receive a response. He approached the District Consumer Disputes Redressal Commission, Kalahandi, in August 2026.</p>
        </section>

        <section><label>Evidence</label><h2>Digital records supported the consumer's case</h2>
          <p>The complainant reportedly relied on screenshots of the ride receipt showing the fare of ₹77.18 and the UPI transaction showing payment of ₹100. The Commission found that the documents established the excess collection of ₹22.82.</p>
          <p>The reports state that notices were served on the aggregator and the driver, but neither appeared before the Commission nor filed a written response. The matter was therefore proceeded with ex parte. The complainant's documentary evidence remained uncontroverted.</p>
          <div className="oaf-callout"><b>Practical lesson:</b> Preserve the booking screen, final ride receipt, payment record, driver details, trip ID and every complaint or support-ticket reference. These records can be important evidence in a consumer dispute.</div>
        </section>

        <section><label>Legal reasoning reported</label><h2>Why the platform was not treated as a mere bystander</h2>
          <p>As reported by the press, the Commission considered the platform's role in the transaction. The application facilitated the booking, fare estimation and ride tracking. The Commission reportedly rejected the contention that the aggregator could avoid all responsibility merely because the driver directly collected the excess amount.</p>
          <h3>1. Consumer Protection Act, 2019</h3>
          <p>The dispute was brought before the District Commission as a consumer complaint. The reported findings concerned deficiency in service and unfair trade practice. The Commission treated the failure to address the consumer's overcharging grievance and the absence of an effective corrective mechanism as relevant to the deficiency alleged.</p>
          <h3>2. Consumer Protection (E-Commerce) Rules, 2020</h3>
          <p>The Indian Express report states that the Commission referred to Rules 5 and 6 in considering the responsibility of an e-commerce entity for service providers operating through its platform, and Rule 4(5) concerning grievance redressal within one month. The precise application of these provisions should be checked against the signed order and the platform's legal role in the particular transaction.</p>
          <h3>3. Joint and several liability</h3>
          <p>The reported operative direction holds the aggregator and driver jointly and severally liable for the refund and awarded sums. The platform was directed to make the payment and was given liberty to recover the amount from the driver afterwards. This is a fact-specific consumer commission decision; it should not be read as declaring that every platform is automatically liable for every independent driver's act.</p>
        </section>

        <section><label>Operative directions</label><h2>What the Commission reportedly ordered</h2>
          <div className="oaf-table-wrap"><table><thead><tr><th>Relief</th><th>Direction reported</th></tr></thead><tbody>
            <tr><td>Refund of excess fare</td><td>₹22.82 with interest at 9% per annum from the date of the ride</td></tr>
            <tr><td>Compensation</td><td>₹10,000 for mental agony and physical harassment</td></tr>
            <tr><td>Litigation expenses</td><td>₹10,000</td></tr>
            <tr><td>Payment period</td><td>Within 30 days</td></tr>
            <tr><td>Default consequence</td><td>Additional compensation of ₹200 per day until actual realisation, as reported</td></tr>
            <tr><td>Recovery from driver</td><td>Platform permitted to recover the amount from the driver after paying the consumer</td></tr>
          </tbody></table></div>
          <p>The reports state that the complaint was allowed in part. The complainant's larger compensation claim was not accepted in full. The total of ₹20,000 comprises ₹10,000 compensation and ₹10,000 litigation expenses, in addition to the refund and interest.</p>
        </section>

        <section><label>Legal significance</label><h2>Key takeaways for consumers and digital platforms</h2>
          <ol>
            <li><b>A small excess charge can still be actionable.</b> The value of the disputed amount does not, by itself, remove a consumer's right to seek redressal.</li>
            <li><b>Digital evidence matters.</b> A fare screenshot and corresponding payment record helped establish the difference in this reported case.</li>
            <li><b>Grievance redressal is part of service quality.</b> A platform should provide a functioning channel to investigate and correct complaints about transactions facilitated through its application.</li>
            <li><b>Platform responsibility depends on the facts and applicable rules.</b> The role of the aggregator in booking, pricing, tracking and facilitating the service may be relevant; the full order should be consulted before stating the precise legal test.</li>
            <li><b>Consumers should document the complaint before litigation.</b> Keep copies of support requests, acknowledgements and any response received.</li>
          </ol>
        </section>

        <section><label>Primary order and verification</label><h2>Has the signed Commission order been located?</h2>
          <p>At the time of preparing this case study, Sanhita360 could verify the reported date, forum, parties as named in press reports and relief through multiple news publications, but could not locate a publicly accessible copy of the signed 26 November 2026 order for Sasanka Sekha Negi's complaint. Accordingly, no complaint number, full cause title, paragraph numbering or verbatim quotation from that order is supplied here.</p>
          <p>A separate Kalahandi Commission matter, <em>Subhasmita Padhi v. The Manager, Ola Cab</em>, Consumer Complaint No. 188 of 2025, decided on 18 March 2026, is available online and also concerns alleged ride-fare overcharging. It is a different case involving a different complainant, trip and driver; it is <b>not</b> the 26 November 2026 order discussed in this article and must not be cited as its judgment.</p>
          <p><a href="https://www.casemine.com/judgement/in/69e2cda268f72a610e0bd44e/amp" target="_blank" rel="noopener noreferrer">Read the separate Subhasmita Padhi order on CaseMine <FaExternalLinkAlt /></a></p>
        </section>

        <section><label>News reports and references</label><h2>Coverage from different news organisations</h2>
          <p>These are secondary reports, not substitutes for the signed judicial order. They are provided so readers can compare the available coverage.</p>
          <div className="oaf-sources">{sources.map(s=><a key={s.url} href={s.url} target="_blank" rel="noopener noreferrer"><FaNewspaper /><span><b>{s.name}</b><small>{s.note}</small></span><FaExternalLinkAlt /></a>)}</div>
        </section>

        <section className="oaf-conclusion"><label>Conclusion</label><h2>Consumer accountability in app-based transport</h2>
          <p>The reported Kalahandi decision highlights that consumer protection obligations do not become irrelevant merely because a service is arranged through a digital platform. A consumer who is shown a fare in an application should be able to raise an overcharge complaint and receive a meaningful response. The platform's role, the evidence of payment and the applicable e-commerce rules can all matter when liability is assessed.</p>
        </section>
        <p className="oaf-disclaimer">This case study is prepared for legal education and public awareness from the cited reports. It is not legal advice. Verify the signed order and current law before relying on this summary in a legal proceeding.</p>
        <Link className="oaf-back-bottom" to="/#case-studies"><FaArrowLeft /> Back to all case studies</Link>
      </article>
    </main>
    <Footer />
    <style>{`
      .oaf-case{color:#172033;background:#fff;min-height:100vh}.oaf-wrap{width:min(100% - 36px,1080px);margin:0 auto}.oaf-hero{background:linear-gradient(135deg,#101d36,#17456c);color:#fff;padding:48px 0 56px}.oaf-back,.oaf-back-bottom{display:inline-flex;align-items:center;gap:8px;text-decoration:none;font-weight:700}.oaf-back{color:#dbeafe;margin-bottom:26px}.oaf-kicker{display:flex;gap:9px;align-items:center;color:#93c5fd;font-size:13px;font-weight:800;text-transform:uppercase;letter-spacing:.08em}.oaf-hero h1{font-size:clamp(30px,5vw,46px);line-height:1.15;max-width:940px;margin:18px 0}.oaf-lead{font-size:18px;line-height:1.7;color:#dbeafe;max-width:850px}.oaf-facts{display:flex;flex-wrap:wrap;gap:10px;margin-top:26px}.oaf-facts span{border:1px solid #55708f;border-radius:8px;padding:9px 12px;font-size:13px;color:#eff6ff}.oaf-article{padding:36px 0 70px;font-size:16px;line-height:1.8}.oaf-article section{margin:40px 0}.oaf-article label{color:#2563eb;text-transform:uppercase;font-size:12px;font-weight:900;letter-spacing:.09em}.oaf-article h2{font-size:clamp(25px,3vw,32px);line-height:1.25;color:#10243f;margin:8px 0 16px}.oaf-article h3{font-size:20px;color:#173e67;margin:24px 0 8px}.oaf-article p,.oaf-article li{color:#475569}.oaf-notice{display:flex;gap:14px;padding:18px;border:1px solid #fcd34d;background:#fffbeb;border-radius:12px;color:#92400e}.oaf-notice p{margin:0;color:#78350f}.oaf-notice svg{flex-shrink:0;margin-top:5px}.oaf-callout{padding:18px;border-left:4px solid #2563eb;background:#eff6ff;border-radius:0 10px 10px 0;color:#1e3a8a}.oaf-table-wrap{overflow-x:auto;margin:18px 0}.oaf-table-wrap table{width:100%;border-collapse:collapse;font-size:14px;line-height:1.55}.oaf-table-wrap th{background:#132b4b;color:#fff;text-align:left}.oaf-table-wrap th,.oaf-table-wrap td{padding:12px 14px;border:1px solid #dbe3ed;vertical-align:top}.oaf-table-wrap tbody tr:nth-child(even){background:#f8fafc}.oaf-sources{display:grid;gap:12px}.oaf-sources a{display:flex;align-items:center;gap:14px;padding:16px;border:1px solid #dbe3ed;border-radius:10px;text-decoration:none;color:#173e67}.oaf-sources a>svg:first-child{font-size:20px;color:#2563eb;flex-shrink:0}.oaf-sources a span{display:grid;gap:3px;flex:1}.oaf-sources small{color:#64748b;line-height:1.5}.oaf-sources a>svg:last-child{font-size:13px;color:#64748b}.oaf-conclusion{padding:24px;border-radius:14px;background:#f8fafc;border:1px solid #dbe3ed}.oaf-disclaimer{padding:16px;border-top:1px solid #e2e8f0;color:#64748b;font-size:13px}.oaf-back-bottom{margin-top:20px;color:#2563eb}@media(max-width:700px){.oaf-hero{padding:36px 0}.oaf-wrap{width:min(100% - 28px,1080px)}.oaf-article{font-size:15px}.oaf-facts{display:grid}.oaf-table-wrap table{font-size:12px}.oaf-table-wrap th,.oaf-table-wrap td{padding:9px}}
    `}</style>
    </>
  </>;
}
