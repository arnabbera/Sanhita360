import { FaArrowLeft, FaExternalLinkAlt, FaGavel, FaNewspaper, FaShieldAlt } from "react-icons/fa";
import { Link } from "react-router-dom";
import Header from "../../home/components/Header";
import Footer from "../../home/components/Footer";
import SEO from "../../../shared/seo/SEO";

const sources = [
 {name:"The Times of India — 29 November 2026",url:"https://timesofindia.indiatimes.com/city/bhopal/mp-man-buys-rs-1499-256gb-memory-card-with-five-year-warranty-but-faces-problems-after-limited-use-as-company-rejects-replacement-claim-gwalior-consumer-commission-orders-consistent-infosystems-to-replace-the-defective-card-or-refund-the-full-amount-besides-paying-rs-2000-for-mental-agony-and-litigation-costs/articleshow/136261464.cms",note:"Original report supplied for this case study; details of purchase, warranty, alleged malfunction and relief."},
 {name:"The Times of India — 30 November 2026",url:"https://timesofindia.indiatimes.com/city/bhopal/gwalior-consumer-panel-orders-replacement-of-defective-memory-card-rs-2000-compensation/amp_articleshow/136274963.cms",note:"Separate follow-up report on the Gwalior Commission's replacement-or-refund direction and compensation."},
 {name:"Mint — 30 November 2026",url:"https://www.livemint.com/news/india/mp-man-s-1-499-memory-card-fails-despite-five-year-warranty-what-did-the-consumer-panel-order/amp-11796057907714.html",note:"Independent financial-news coverage, including the ex-parte proceedings and the Commission's reasoning as reported."},
 {name:"MapMyTimes — 1 December 2026",url:"https://mapmytimes.com/articles/gwalior-consumer-commission-consistent-infosystems-256gb-memory-card-refund-2026",note:"Additional report with further detail on the complaint and order; some details are not independently verified against the signed order."},
 {name:"Indian Opinion — 1 December 2026",url:"https://indianopinion.org/gwalior-panel-orders-memory-card-replacement-or-rs-1499-refund/",note:"Additional summary of the same reported decision; it is a secondary account, not an independent court record."},
 {name:"MENAFN — 30 November 2026 (Mint syndication)",url:"https://menafn.com/1112043331/MP-Mans-%E2%82%B91499-Memory-Card-Fails-Despite-Five-Year-Warranty-What-Did-The-Consumer-Panel-Order",note:"Syndicated copy of Mint's report; not counted as independent reporting."}
];

export default function GwaliorMemoryCardWarrantyCaseStudyPage(){
 return <>
  <SEO title="Gwalior Consumer Commission: Defective 256GB Memory Card Warranty Case | Sanhita360" description="Gwalior District Consumer Commission reportedly directs Consistent Infosystems to replace a defective 256GB memory card or refund ₹1,499, with ₹1,000 compensation and ₹1,000 litigation costs."/>
  <Header/>
  <main className="pnb-case">
   <header className="pnb-hero"><div className="pnb-wrap">
    <Link className="pnb-back" to="/#case-studies"><FaArrowLeft/> Back to Case Studies</Link>
    <div className="pnb-kicker"><FaGavel/> Consumer Protection · Defective Goods · Warranty</div>
    <h1>₹1,499 Memory Card Failed Despite Five-Year Warranty: Gwalior Consumer Commission Orders Replacement or Refund</h1>
    <img className="pnb-case-thumbnail" src="/images/case-study/%E2%82%B91499%20Memory%20Card%20Failed%20Despite%20Five-Year%20Warranty.png" alt="₹1,499 memory card failed despite five-year warranty — Gwalior consumer case study" loading="eager"/>
    <p className="pnb-lead">A Gwalior consumer alleged that a 256GB memory card stopped reading and deleting data properly after limited use. After the company rejected his warranty replacement request and did not appear before the Commission, the consumer forum directed replacement or refund, along with compensation and litigation costs.</p>
    <div className="pnb-facts">
     <span><b>Forum:</b> District Consumer Disputes Redressal Commission, Gwalior</span>
     <span><b>Order date:</b> 26 November 2026 (as reported)</span>
     <span><b>President:</b> Rajendra Prasad Sharma</span>
     <span><b>Member:</b> Revati Raman Mishra</span>
     <span><b>Complainant:</b> Ayush Jain</span>
     <span><b>Opposite party:</b> Consistent Infosystems Pvt. Ltd.</span>
    </div>
   </div></header>
   <article className="pnb-wrap pnb-article">
    <div className="pnb-notice"><FaShieldAlt/><p><b>Order verification note:</b> The signed original order and an official case-number record were not located in the publicly accessible sources reviewed. This case study is therefore based on the Times of India reports and corroborating secondary coverage. Do not treat the reported facts or any third-party case listing as a substitute for the certified Commission order.</p></div>
    <section><label>Background</label><h2>256GB memory card purchased for ₹1,499</h2>
     <p>According to the Times of India, Gwalior resident Ayush Jain purchased a 256GB SD memory card from Consistent Infosystems Pvt. Ltd. through the company's official website. The purchase price was ₹1,499 and the product carried a five-year warranty.</p>
     <p>The product was expected to remain covered by the applicable warranty terms during that period. The dispute arose when the purchaser said that the card began malfunctioning after limited use.</p>
    </section>
    <section><label>Consumer's complaint</label><h2>Card allegedly stopped reading and deleting data properly</h2>
     <p>Jain alleged that the memory card stopped reading and deleting stored data properly. He also stated that the warranty sticker attached to the card had started coming loose, which he relied upon as an indication of poor product quality.</p>
     <p>He sought replacement under the five-year warranty. The company reportedly rejected the replacement request. He also approached the company's service centre but alleged that he did not receive assistance. He thereafter filed a complaint before the Gwalior District Consumer Disputes Redressal Commission.</p>
    </section>
    <section><label>Proceedings before the Commission</label><h2>Company did not appear despite notice</h2>
     <p>The news reports state that Consistent Infosystems did not appear before the Commission despite receiving notice. The complaint was consequently heard ex parte. The Commission examined the complaint, affidavits and supporting documents placed by the complainant.</p>
     <p>As reported, the Commission noted that the company had not contested the allegations or established that the memory card had been damaged due to the consumer's fault. The Commission treated the failure to replace a defective product during the warranty period as deficiency in service.</p>
     <p><b>Important:</b> An ex-parte proceeding means the matter was heard in the absence of the non-appearing opposite party after notice. It does not mean that every allegation is automatically proved; the Commission must still assess the evidence before it.</p>
    </section>
    <section><label>Decision and relief</label><h2>Replacement of the same model or refund within 45 days</h2>
     <p>The Gwalior District Consumer Commission reportedly passed its order on 26 November 2026. It directed the company to collect the disputed memory card and provide a new card of the same model and capacity within 45 days of the order. Alternatively, the company was directed to refund the full purchase price of ₹1,499 within the same period.</p>
     <div className="pnb-table-wrap"><table><thead><tr><th>Direction</th><th>Amount / deadline</th></tr></thead><tbody>
      <tr><td>Replace defective memory card with same model and capacity, or refund purchase price</td><td>₹1,499 refund alternative; within 45 days</td></tr>
      <tr><td>Compensation for mental agony</td><td>₹1,000</td></tr>
      <tr><td>Litigation expenses</td><td>₹1,000</td></tr>
      <tr><th>Total additional monetary award</th><th>₹2,000</th></tr>
     </tbody></table></div>
     <p>The report describes the replacement and refund as alternative modes of compliance, not cumulative remedies. The ₹2,000 compensation and litigation-cost award is additional to the replacement or refund direction.</p>
    </section>
    <section><label>Legal principles</label><h2>Warranty obligations and consumer remedies</h2>
     <p>The Consumer Protection Act, 2019 recognises consumer remedies in relation to defective goods and deficiency in service. Depending on the facts and evidence, a consumer commission may order appropriate relief such as removal of defects, replacement of goods, refund of the price and compensation.</p>
     <h3>Defect in goods</h3>
     <p>Section 2(10) of the Consumer Protection Act, 2019 defines “defect” in relation to goods by reference to a fault, imperfection or shortcoming in quality, quantity, potency, purity or standard required by law or claimed by the trader in a manner relevant to the goods.</p>
     <h3>Deficiency in service</h3>
     <p>Section 2(11) defines “deficiency” in relation to a service. The news report states that the Commission treated the failure to honour the warranty replacement request as deficiency in service. Because the signed order was not available for review, this article does not attribute any additional statutory interpretation or findings to the Commission beyond what the reports expressly state.</p>
     <h3>Reliefs available</h3>
     <p>Section 39(1) of the Act empowers a District Commission, where the complaint is proved, to pass appropriate orders including removal of defects, replacement of goods, refund of price and compensation, subject to the facts and statutory requirements.</p>
    </section>
    <section><label>Practical lessons</label><h2>What consumers should preserve in a warranty dispute</h2>
     <ul>
      <li><b>Keep the invoice:</b> Preserve the purchase invoice, payment proof and order confirmation.</li>
      <li><b>Preserve warranty terms:</b> Save the warranty card, product page and written terms showing duration, exclusions and claim procedure.</li>
      <li><b>Document the fault:</b> Keep photographs, videos, error messages and a written record of the malfunction. For storage devices, avoid unnecessary repeated use if important data may be at risk.</li>
      <li><b>Make a written warranty claim:</b> Contact the seller/manufacturer through traceable email or ticket channels and preserve complaint numbers and replies.</li>
      <li><b>Record service-centre visits:</b> Obtain a job sheet or written acknowledgment if the product is submitted for inspection.</li>
      <li><b>Escalate with evidence:</b> If the warranty remedy is refused, a consumer complaint may be considered with the invoice, warranty, defect evidence and correspondence.</li>
     </ul>
     <p><b>Scope of this decision:</b> The reported order does not establish that every product failure during a warranty period automatically entitles a buyer to replacement. Warranty conditions, the nature of the fault, evidence, exclusions and the parties' conduct remain relevant in each case.</p>
    </section>
    <section><label>Case details</label><h2>Reported Gwalior District Consumer Commission order</h2>
     <p><b>Complainant:</b> Ayush Jain, Gwalior</p>
     <p><b>Opposite party:</b> Consistent Infosystems Pvt. Ltd.</p>
     <p><b>Forum:</b> District Consumer Disputes Redressal Commission, Gwalior, Madhya Pradesh</p>
     <p><b>Bench:</b> President Rajendra Prasad Sharma and Member Revati Raman Mishra</p>
     <p><b>Order date:</b> 26 November 2026 (as reported by the news sources)</p>
     <p><b>Case number:</b> Not independently verified from an official Commission record. A third-party company database lists a similarly named complaint filed on 4 May 2026, but this has not been treated as a verified case citation here.</p>
    </section>
    <section className="pnb-sources"><label>News references</label><h2>Newspaper and media coverage</h2>
     <p>The Times of India and Mint provide the two principal, independently published reports located. Other listed sites provide additional coverage or syndication; they should not all be counted as independent confirmation.</p>
     <ul>{sources.map(s=><li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer">{s.name} <FaExternalLinkAlt/></a><p>{s.note}</p></li>)}</ul>
    </section>
    <div className="pnb-notice"><FaNewspaper/><p><b>Editorial note:</b> This article is prepared for legal education and consumer awareness. It is based on media reports because the signed Commission order was not located. It is not legal advice. Refer to the certified order and the applicable warranty documents before relying on the decision in a dispute.</p></div>
   </article>
  </main>
  <Footer/>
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
