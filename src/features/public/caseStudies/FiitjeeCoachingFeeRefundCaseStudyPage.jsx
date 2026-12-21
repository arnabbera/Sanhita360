import { FaArrowLeft, FaExternalLinkAlt, FaGavel, FaNewspaper, FaShieldAlt } from "react-icons/fa";
import { Link } from "react-router-dom";
import Header from "../../home/components/Header";
import Footer from "../../home/components/Footer";
import SEO from "../../../shared/seo/SEO";

const sources = [
 {name:"The Times of India — 4 December 2026",url:"https://timesofindia.indiatimes.com/city/hyderabad/hyderabad-man-pays-rs-3-25-lakh-to-fiitjee-for-sons-classes-11-and-12-coaching-cancels-admission-after-assured-faculty-leave-to-start-rival-institute-consumer-panel-orders-rs-3-25-lakh-refund-with-12-interest-and-rs-35000-compensation/articleshow/136438356.cms",note:"Primary report supplied for this case study; contains the award breakdown and factual narrative."},
 {name:"Siasat — 4 December 2026",url:"https://www.siasat.com/fiitjee-told-to-refund-rs-3l-advance-payment-to-hyderabad-father-3593149/",note:"Local coverage with the complainant's name, cheque details, faculty names, ex-parte status and compliance period."},
 {name:"Mirror Now — 4 December 2026",url:"https://www.mirrornow.in/hyderabad-news/hyderabad-consumer-court-orders-fiitjee-refund-coaching-fees-article-156608897",note:"Additional coverage of the refund, interest and compensation directions."},
 {name:"The Indian Express — 4 December 2026",url:"https://indianexpress.com/article/legal-news/son-iit-jee-coaching-faculty-exit-institute-pay-rs-3-60-lakh-10990066/",note:"Related coverage of a Telangana coaching-fee dispute with similar facts and the same 19 November order date; figures and forum description differ, so it is flagged as potentially distinct and not treated as the same complaint."},
 {name:"NewsNation syndication",url:"https://newsnation.aanest.com/hyderabad-man-pays-rs-3-25-lakh-to-fiitjee-for-sons-classes-11-and-12-coaching-cancels-admission-after-assured-faculty-leave-to-start-rival-institute-consumer-panel-orders-rs-3-25-lakh-refund-with/",note:"Syndicated version of the Times of India report; not an independent court source."},
 {name:"Hello Headlines (Siasat syndication)",url:"https://www.helloheadlines.com/story/59040",note:"Syndicated reproduction of Siasat coverage."},
 {name:"Asthram Daily — Telugu report",url:"https://www.asthramdaily.com/hyderabad/miyapur-fiitjee-fee-refund-consumer-commission-teerpu-619",note:"Telugu-language report on the Ranga Reddy Commission decision."},
];

export default function FiitjeeCoachingFeeRefundCaseStudyPage(){
 return <>
  <SEO title="FIITJEE Ordered to Refund ₹3.25 Lakh: Faculty Exit and Unavailed Coaching | Sanhita360" description="Ranga Reddy District Consumer Commission reportedly directs FIITJEE to refund ₹3,25,057 with 12% interest, ₹25,000 compensation and ₹10,000 litigation costs after unavailed Classes 11–12 coaching." image="/images/case-study/hyderabad-man-pays-rs-3-25-lakh-to-fiitjee.jpeg?v=20261221" />
  <Header />
  <main className="fcr-case">
   <header className="fcr-hero"><div className="fcr-wrap">
    <Link className="fcr-back" to="/#case-studies"><FaArrowLeft/> Back to Case Studies</Link>
    <div className="fcr-kicker"><FaGavel/> Consumer Protection · Case Study</div>
    <h1>FIITJEE Ordered to Refund ₹3.25 Lakh After Promised Faculty Leave: Consumer Commission Awards Interest and Compensation</h1>
    <img className="fcr-thumbnail" src="/images/case-study/hyderabad-man-pays-rs-3-25-lakh-to-fiitjee.jpeg" alt="Hyderabad FIITJEE coaching fee refund consumer case study" loading="eager"/>
    <p className="fcr-lead">A Hyderabad parent paid advance fees for his son's Classes 11 and 12 integrated coaching. After the faculty members whose continued presence had allegedly been assured left the institute, the parent cancelled the admission. The Ranga Reddy consumer commission reportedly held that fees for coaching never delivered could not be retained without justification.</p>
    <div className="fcr-facts">
     <span><b>Forum:</b> District Consumer Disputes Redressal Commission, Ranga Reddy</span>
     <span><b>Order date:</b> 19 November 2026 (as reported)</span>
     <span><b>Complainant:</b> Mukesh Surana</span>
     <span><b>Institute:</b> FIITJEE</span>
     <span><b>Advance fee:</b> ₹3,25,057</span>
    </div>
   </div></header>
   <article className="fcr-wrap fcr-article">
    <div className="fcr-notice"><FaShieldAlt/><p><b>Primary-order verification:</b> We could not locate a publicly accessible signed copy of the 19 November 2026 order in Mukesh Surana's complaint. The case number, complete cause title, exact operative wording and full reasoning therefore remain unverified. This case study is based on the media reports linked below and does not present a news report as a certified judicial order.</p></div>
    <section><label>Background</label><h2>Admission to the Diamond-24 programme</h2>
     <p>According to the Times of India and Siasat reports, Mukesh Surana enrolled his son, Atishay Surana, in FIITJEE's Class 10 Diamond-24 programme at its Miyapur branch in January 2024. The father stated that he proceeded on the basis of assurances that the integrated coaching programme for Classes 11 and 12 would be conducted at the Madhapur campus under experienced faculty members, including Nehru Babu, Manikantha Kumar and Nitin Kumar.</p>
     <p>He alleged that he was assured these teachers would continue throughout the programme. The faculty arrangement was therefore a material consideration in the decision to commit to the longer coaching programme.</p>
    </section>
    <section><label>Payment and dispute</label><h2>Four post-dated cheques totalling ₹3,25,057 were encashed</h2>
     <p>The reports state that the father issued 11 post-dated cheques towards the coaching programme. The first five cheques, totalling ₹59,200, were encashed towards Class 10 coaching. The remaining four cheques, totalling ₹3,25,057, were encashed on 16 September 2024 towards the proposed Classes 11 and 12 coaching.</p>
     <p>Surana later learnt that the faculty members whose continued presence had allegedly been assured had left FIITJEE's Madhapur campus and established a new institute, Modulus. He also cited concerns arising from reports of financial difficulties, closure of centres and faculty resignations. He cancelled the admission, maintaining that his son had not availed the Classes 11 and 12 coaching services, and sought a refund.</p>
    </section>
    <section><label>Demand and proceedings</label><h2>Refund notice dated 29 January 2025</h2>
     <p>After repeated requests allegedly failed, the father issued a legal demand notice dated 29 January 2025. He sought refund of the advance amount with 24% annual interest and compensation for the disruption said to have affected his son's education.</p>
     <p>FIITJEE reportedly did not appear before the Commission or file its written response despite service of notice. The matter proceeded ex parte. The Commission examined documentary evidence, including the father's bank statements showing encashment of the four cheques.</p>
    </section>
    <section><label>Issues</label><h2>Could the institute retain advance fees for coaching not provided?</h2>
     <ol><li>Whether the institute had provided the Classes 11 and 12 coaching for which the advance fee was collected.</li><li>Whether the institute had any reasonable basis to retain the advance payment after the student withdrew before availing those services.</li><li>Whether the parent's documentary evidence established the payment and entitlement to refund, interest and compensation.</li><li>Whether the evidence justified the much larger claim for loss of two academic years.</li></ol>
    </section>
    <section><label>Commission's reported findings</label><h2>Unavailed coaching fee and deficiency in service</h2>
     <p>The Commission reportedly found that FIITJEE had not established that the Classes 11 and 12 coaching services had been provided. Nor had it offered a reasonable justification for retaining the advance payment. The retention of fees for services never rendered was treated as deficiency in service and unfair trade practice.</p>
     <p>The Commission also reportedly referred to earlier consumer commission decisions involving FIITJEE, including a Chandigarh State Consumer Commission decision in a dispute involving Manju Dahiya, concerning refund of advance coaching fees for an unavailed period. The accessible reporting does not provide the full citation or text of that precedent, so no case number or detailed ratio is attributed to it here.</p>
    </section>
    <section><label>Compensation assessment</label><h2>Why the full ₹25 lakh claim was not granted</h2>
     <p>The father reportedly sought ₹25 lakh as compensation, alleging disruption to his son's education and loss of academic time. The Commission considered that the available evidence did not establish an actual loss of two academic years or financial loss on that scale. It therefore awarded a substantially lower amount for mental agony and academic anxiety, together with litigation expenses.</p>
    </section>
    <section><label>Reported final directions</label><h2>Refund, 12% interest and ₹35,000 in compensation and costs</h2>
     <div className="fcr-table-wrap"><table><thead><tr><th>Head</th><th>Amount / direction</th></tr></thead><tbody>
      <tr><td>Refund of advance coaching fee</td><td>₹3,25,057 (reported as approximately ₹3.25 lakh)</td></tr>
      <tr><td>Interest</td><td>12% per annum from 29 January 2025, the date of refund demand notice</td></tr>
      <tr><td>Compensation for mental agony and academic anxiety</td><td>₹25,000</td></tr>
      <tr><td>Litigation costs</td><td>₹10,000</td></tr>
      <tr><td><b>Compensation and costs total</b></td><td><b>₹35,000</b></td></tr>
      <tr><td>Compliance period</td><td>45 days from receipt of the order</td></tr>
     </tbody></table></div>
     <p><b>Clarification on the headline:</b> The Times of India headline describes ₹35,000 as compensation. Its article body breaks this down into ₹25,000 compensation and ₹10,000 litigation costs. This case study preserves that distinction.</p>
    </section>
    <section><label>Legal perspective</label><h2>Consumer rights in coaching and educational services</h2>
     <p>The reported decision illustrates that a coaching provider's obligations are not limited to collecting fees and granting admission. Representations about the programme, campus, faculty and continuity may be relevant to the service contracted for. If advance fees are collected for a future course that is never delivered, the provider may be required to justify retaining the money.</p>
     <p>It is important not to overstate the decision. The available reports do not reproduce the complete order or identify every statutory provision applied. The reported finding is specific to the evidence in this complaint, including the advance payment, the absence of coaching for Classes 11 and 12 and the institute's failure to contest the proceedings.</p>
    </section>
    <section><label>Practical lessons</label><h2>What parents should document before paying coaching fees</h2>
     <ol><li>Keep brochures, advertisements, emails and messages containing promises about faculty, campus, batch size and course duration.</li><li>Ask for important faculty-continuity assurances and refund conditions in writing.</li><li>Preserve fee receipts, cheque details, bank statements and payment acknowledgements.</li><li>If the programme changes materially, communicate objections and withdrawal in writing and retain delivery proof.</li><li>Send a clear refund demand identifying the unavailed service, amount and date, and preserve the response or lack of response.</li><li>Keep evidence of any specific academic or financial loss claimed; a large compensation claim requires proof of the loss alleged.</li></ol>
    </section>
    <section><label>News and legal references</label><h2>Available coverage of the dispute</h2>
     <p>The following links include direct coverage and syndicated versions. Syndications are identified as such and should not be counted as independent confirmation. The Indian Express report published on the same date concerns a closely similar coaching-faculty dispute and a similar 19 November order, but reports a different total award and a different description of the forum; it is listed for comparison only, not treated as the same complaint.</p>
     <div className="fcr-sources">{sources.map(s=><a key={s.url} href={s.url} target="_blank" rel="noopener noreferrer"><FaNewspaper/><span><b>{s.name}</b><small>{s.note}</small></span><FaExternalLinkAlt/></a>)}</div>
     <p><b>Original order:</b> No signed copy of the Mukesh Surana order was found in the accessible public material consulted for this article. The links above are reports, not primary judicial documents.</p>
    </section>
    <section className="fcr-conclusion"><label>Conclusion</label><h2>Advance fees should correspond to services actually delivered</h2><p>The reported Ranga Reddy decision is a reminder to coaching providers that advance collections for future academic services must be handled fairly when those services are not delivered. For parents, written records of promises, payments, withdrawal and refund demands can be central to proving a consumer claim.</p></section>
    <p className="fcr-disclaimer">Prepared for legal education and public awareness from the media reports cited above. The signed original order has not been independently verified. This article is not legal advice and should not be cited as a substitute for the certified order.</p>
    <Link className="fcr-back-bottom" to="/#case-studies"><FaArrowLeft/> Back to all case studies</Link>
   </article>
  </main>
  <Footer/>
  <style>{`
   .fcr-case{color:#172033;background:#fff;min-height:100vh}.fcr-wrap{width:min(100% - 36px,1080px);margin:0 auto}.fcr-hero{background:linear-gradient(135deg,#10213b,#234b70);color:#fff;padding:48px 0 56px}.fcr-back,.fcr-back-bottom{display:inline-flex;align-items:center;gap:8px;text-decoration:none;font-weight:700}.fcr-back{color:#dbeafe;margin-bottom:25px}.fcr-kicker{display:flex;gap:9px;align-items:center;color:#bfdbfe;font-size:13px;font-weight:800;text-transform:uppercase;letter-spacing:.08em}.fcr-hero h1{font-size:clamp(30px,5vw,46px);line-height:1.15;max-width:960px;margin:18px 0}.fcr-thumbnail{display:block;width:100%;max-width:1000px;height:auto;aspect-ratio:16/9;object-fit:cover;border-radius:16px;margin:22px 0 24px;box-shadow:0 12px 32px rgba(0,0,0,.22)}.fcr-lead{font-size:18px;line-height:1.7;color:#dbeafe;max-width:880px}.fcr-facts{display:flex;flex-wrap:wrap;gap:10px;margin-top:25px}.fcr-facts span{border:1px solid #5b7898;border-radius:8px;padding:9px 12px;font-size:13px;color:#eff6ff}.fcr-article{padding:36px 0 70px;font-size:16px;line-height:1.8}.fcr-article section{margin:40px 0}.fcr-article label{color:#2563eb;text-transform:uppercase;font-size:12px;font-weight:900;letter-spacing:.09em}.fcr-article h2{font-size:clamp(25px,3vw,32px);line-height:1.25;color:#10243f;margin:8px 0 16px}.fcr-article p,.fcr-article li{color:#475569}.fcr-notice{display:flex;gap:14px;padding:18px;border:1px solid #fcd34d;background:#fffbeb;border-radius:12px;color:#92400e}.fcr-notice p{margin:0;color:#78350f}.fcr-notice svg{flex-shrink:0;margin-top:5px}.fcr-table-wrap{overflow-x:auto;margin:18px 0}.fcr-table-wrap table{width:100%;border-collapse:collapse;font-size:14px;line-height:1.55}.fcr-table-wrap th{background:#132b4b;color:#fff;text-align:left}.fcr-table-wrap th,.fcr-table-wrap td{padding:12px 14px;border:1px solid #dbe3ed;vertical-align:top}.fcr-table-wrap tbody tr:nth-child(even){background:#f8fafc}.fcr-sources{display:grid;gap:12px}.fcr-sources a{display:flex;align-items:center;gap:14px;padding:15px;border:1px solid #dbe3ed;border-radius:10px;text-decoration:none;color:#173e67}.fcr-sources a>svg:first-child{color:#2563eb;flex-shrink:0}.fcr-sources a span{display:grid;gap:3px;flex:1}.fcr-sources small{color:#64748b;line-height:1.5}.fcr-sources a>svg:last-child{font-size:13px;color:#64748b}.fcr-conclusion{padding:24px;border-radius:14px;background:#f8fafc;border:1px solid #dbe3ed}.fcr-disclaimer{padding:16px;border-top:1px solid #e2e8f0;color:#64748b;font-size:13px}.fcr-back-bottom{margin-top:20px;color:#2563eb}@media(max-width:700px){.fcr-hero{padding:36px 0}.fcr-wrap{width:min(100% - 28px,1080px)}.fcr-article{font-size:15px}.fcr-facts{display:grid}.fcr-table-wrap table{font-size:12px}.fcr-table-wrap th,.fcr-table-wrap td{padding:9px}}
  `}</style>
 </>;
}
