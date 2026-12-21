import { FaArrowLeft, FaExternalLinkAlt, FaGavel, FaNewspaper, FaShieldAlt } from "react-icons/fa";
import { Link } from "react-router-dom";
import Header from "../../home/components/Header";
import Footer from "../../home/components/Footer";
import SEO from "../../../shared/seo/SEO";

const sources = [
 {name:"The Times of India — 4 December 2026",url:"https://timesofindia.indiatimes.com/city/hyderabad/hyderabad-man-orders-rs-79900-apple-iphone-15-on-amazon-finds-soap-bars-in-delivery-package-consumer-panel-rejects-otp-and-x-ray-scan-defence-directs-amazon-and-appario-to-refund-rs-79900-with-9-interest-and-rs-10000-compensation/amp_articleshow/136438679.cms",note:"Primary report supplied for this case study; detailed narrative of the complaint, defence and reported findings."},
 {name:"Siasat — 4 December 2026",url:"https://www.siasat.com/hyderabad-man-gets-soap-in-iphone-box-wins-refund-from-amazon-3593296/",note:"Independent local report with the complainant's name, order and delivery dates, OTP and X-ray defence, and award."},
 {name:"Moneycontrol — 4 December 2026",url:"https://www.moneycontrol.com/city/ordered-iphone-15-on-amazon-got-soap-bars-consumer-court-orders-rs-79-900-refund-with-9-interest-article-14095917.html/amp",note:"Additional report explaining why the Commission reportedly did not accept OTP verification and the X-ray scan as proof of correct contents."},
 {name:"Mirror Now — 4 December 2026",url:"https://www.mirrornow.in/hyderabad-news/hyderabad-consumer-court-orders-amazon-refund-iphone-15-soap-bars-case-article-156608905",note:"Further coverage of the findings on the delivery OTP, X-ray material and missing internal investigation report."},
 {name:"NewsNation — 4 December 2026",url:"https://newsnation.aanest.com/hyderabad-man-orders-rs-79900-apple-iphone-15-on-amazon-finds-soap-bars-in-delivery-package-consumer-panel-rejects-otp-and-x-ray-scan-defence-directs-amazon-and-appario-to-refund-rs-79900-with-9/",note:"Syndicated version of the Times of India report; not independent confirmation."},
 {name:"Hello Headlines (Siasat syndication)",url:"https://helloheadlines.com/story/59232",note:"Syndicated reproduction of Siasat coverage; not an independent court record."},
 {name:"The Nabadiganta — 4 December 2026",url:"https://english.nabadiganta.in/2026/12/04/hyderabad-man-orders-rs-79900-apple-iphone-15-on-amazon-finds-soap-bars-in-delivery-package-consumer-panel-rejects-otp-and-x-ray-scan-defence-directs-amazon-and-appario-to-refund-rs-79900-with-9/",note:"Additional publication carrying the same reported account."},
 {name:"News Minimalist — 4 December 2026",url:"https://www.newsminimalist.com/articles/indian-consumer-panel-orders-amazon-to-refund-iphone-buyer-who-got-soap-bars-4a6bf767",note:"Short summary attributed to the Times of India report; secondary coverage."},
];

export default function AmazonIphoneSoapDeliveryCaseStudyPage(){
 return <>
  <SEO title="Amazon iPhone 15 Delivery Dispute: ₹79,900 Refund Ordered | Sanhita360" description="Ranga Reddy District Consumer Commission reportedly directs Amazon India and Appario Retail to refund ₹79,900 with 9% interest after a buyer received soap bars instead of an iPhone 15." image="/images/case-study/hyderabad-man-orders-rs-79900-apple-iphone-15-on-amazon.jpeg?v=20261221" />
  <Header />
  <main className="ais-case">
   <header className="ais-hero"><div className="ais-wrap">
    <Link className="ais-back" to="/#case-studies"><FaArrowLeft/> Back to Case Studies</Link>
    <div className="ais-kicker"><FaGavel/> Consumer Protection · Case Study</div>
    <h1>Ordered an iPhone 15, Received Soap Bars: Consumer Commission Directs Amazon and Appario to Refund ₹79,900</h1>
    <img className="ais-case-thumbnail" src="/images/case-study/hyderabad-man-orders-rs-79900-apple-iphone-15-on-amazon.jpeg" alt="Hyderabad consumer receives soap bars instead of an iPhone 15 ordered on Amazon" loading="eager"/>
    <p className="ais-lead">A Hyderabad consumer alleged that an Amazon delivery contained soap bars instead of the Apple iPhone 15 he had purchased. The Ranga Reddy District Consumer Commission reportedly rejected reliance on the delivery OTP and an X-ray scan as conclusive proof that the correct product reached the buyer.</p>
    <div className="ais-facts">
     <span><b>Forum:</b> District Consumer Disputes Redressal Commission, Ranga Reddy</span>
     <span><b>Order date:</b> 19 November 2026 (as reported)</span>
     <span><b>Complainant:</b> Srikanth Reddy Mallidi</span>
     <span><b>Opposite parties:</b> Amazon India and Appario Retail</span>
     <span><b>Product value:</b> ₹79,900</span>
    </div>
   </div></header>
   <article className="ais-wrap ais-article">
    <div className="ais-notice"><FaShieldAlt/><p><b>Primary-order verification:</b> A signed copy of the 19 November 2026 order, the consumer complaint number and the complete cause title were not located in the publicly accessible material consulted. This case study is therefore based on the news reports linked below. It does not represent a media report as a certified or independently verified copy of the Commission's order.</p></div>
    <section><label>Background</label><h2>Purchase of a black iPhone 15 for ₹79,900</h2>
     <p>According to the reports, Srikanth Reddy Mallidi ordered an Apple iPhone 15 (128 GB), black, through Amazon on 15 September 2023. Appario Retail was identified as the seller. The scheduled delivery date was 25 September 2023, and the purchase price was ₹79,900.</p>
     <p>Mallidi reportedly recorded the unboxing of the parcel as a precaution. On opening it, he found soap bars instead of the mobile phone. He contacted Amazon's customer service immediately, but the company maintained that the correct product had been dispatched and delivered.</p>
    </section>
    <section><label>Consumer grievance</label><h2>EMI payments despite alleged non-delivery of the phone</h2>
     <p>The complainant stated that he had purchased the phone through monthly instalments, which were due to begin in November 2023, even though he had not received the handset. After his efforts to resolve the matter directly with Amazon failed, he approached the National Consumer Helpline.</p>
     <p>The reports state that he relied on the unboxing video, photographs of the package and correspondence with Amazon's customer-service representatives and the National Consumer Helpline.</p>
    </section>
    <section><label>Defence of the companies</label><h2>Amazon relied on the delivery OTP and an X-ray scan</h2>
     <p>Amazon denied the allegations and argued that it operated as an e-commerce marketplace intermediary, while Appario Retail was the actual seller. It contended that the parcel had been delivered in tamper-proof packaging after the customer provided the required one-time password (OTP).</p>
     <p>Amazon also relied on an X-ray image of the package, claiming that it showed the iPhone inside before dispatch. Appario reportedly adopted Amazon's written response but did not file its own evidence affidavit despite being given time to do so.</p>
    </section>
    <section><label>Issues</label><h2>What did the delivery evidence actually establish?</h2>
     <ol><li>Whether the seller supplied the iPhone 15 that the consumer had purchased.</li><li>Whether an OTP confirming receipt of a parcel proves that the correct product was inside it.</li><li>Whether the X-ray image sufficiently established that the phone was present in the parcel when it reached the consumer.</li><li>Whether Amazon could avoid responsibility by describing itself only as an intermediary, despite its role in facilitating the transaction, delivery and grievance redressal.</li><li>Whether the evidence supported a finding of deficiency in service against the seller and the marketplace.</li></ol>
    </section>
    <section><label>Reported findings</label><h2>OTP delivery did not prove the contents of the package</h2>
     <p>The Commission reportedly observed that OTP verification established delivery of a package, but did not by itself prove that the correct product was inside it. It also found that the X-ray image did not satisfactorily establish that the iPhone was present in the package when it reached the customer.</p>
     <p>The Commission reportedly took note of the consumer's prompt complaint, photographs and correspondence. It further observed that Amazon had not placed its actual internal investigation report on record or disclosed the parameters used to conclude that the correct product had been delivered.</p>
     <p>As the investigation material was reportedly within Amazon's exclusive possession, the Commission drew an adverse inference from its non-production. It also rejected the argument that Amazon's intermediary status absolved it of responsibility for the services it undertook in facilitating the transaction, delivery and grievance redressal.</p>
    </section>
    <section><label>Legal outcome</label><h2>Joint and several refund with interest and litigation costs</h2>
     <p>In its order dated 19 November 2026, as reported, the Ranga Reddy District Consumer Disputes Redressal Commission partly allowed the complaint and held Amazon India and Appario Retail jointly and severally liable for the reported deficiency in service.</p>
     <div className="ais-table-wrap"><table><thead><tr><th>Direction</th><th>Reported amount / terms</th></tr></thead><tbody>
      <tr><td>Refund of purchase price</td><td>₹79,900</td></tr>
      <tr><td>Interest on refund</td><td>9% per annum from 25 September 2023, the reported delivery date</td></tr>
      <tr><td>Litigation costs</td><td>₹10,000</td></tr>
      <tr><td>Compliance period</td><td>Within 45 days of receiving the order</td></tr>
      <tr><td>Interest in case of default</td><td>12% per annum from the date of default if the companies fail to comply within 45 days</td></tr>
     </tbody></table></div>
     <p><b>Important clarification:</b> The Times of India headline uses the expression “₹10,000 compensation”, while its article body describes the ₹10,000 direction as litigation costs. The other reports reviewed also describe it as litigation costs. This case study preserves the distinction and does not describe it as a separate award for mental agony.</p>
    </section>
    <section><label>Legal perspective</label><h2>Marketplace responsibility and proof of correct delivery</h2>
     <p>The reported reasoning highlights an important evidentiary distinction: proof that a parcel was handed over is not necessarily proof that the goods ordered were inside it. A delivery OTP may authenticate handover, but a dispute about the contents calls for examination of the surrounding evidence, including unboxing records, package photographs, complaint timelines, seller records and the platform's investigation material.</p>
     <p>The reported decision also indicates that a marketplace's role in facilitating a transaction and handling a consumer grievance may be relevant when assessing responsibility. The precise statutory provisions and the full legal reasoning cannot be confirmed without the signed order; accordingly, this article does not attribute a specific interpretation of the Consumer Protection Act, 2019 or the Consumer Protection (E-Commerce) Rules, 2020 beyond what the reports expressly state.</p>
    </section>
    <section><label>Practical lessons</label><h2>What consumers should preserve when an online parcel contains the wrong item</h2>
     <ol><li>Record the parcel opening continuously, showing the shipping label, seals and package contents where possible.</li><li>Photograph the outer packaging, labels, seals and the item actually received.</li><li>Report the discrepancy to the seller and platform immediately, preferably through a written channel that generates a complaint reference.</li><li>Preserve the invoice, order page, payment record, EMI or bank statements, delivery details and all customer-support correspondence.</li><li>Raise a grievance through the National Consumer Helpline if the platform does not resolve the complaint, and retain the docket or reference number.</li><li>In a consumer complaint, identify the exact relief sought and preserve evidence supporting each allegation.</li></ol>
    </section>
    <section><label>News and legal references</label><h2>Available reports on the dispute</h2>
     <p>The links below include direct reporting and secondary or syndicated coverage. Syndicated reproductions are identified as such and should not be treated as independent confirmation. No publicly accessible signed copy of the consumer commission's order was located in the material reviewed.</p>
     <div className="ais-sources">{sources.map(s=><a key={s.url} href={s.url} target="_blank" rel="noopener noreferrer"><FaNewspaper/><span><b>{s.name}</b><small>{s.note}</small></span><FaExternalLinkAlt/></a>)}</div>
     <p><b>Primary legal document:</b> The signed order and case number remain unverified. No case citation or statutory paragraph number is invented in this article.</p>
    </section>
    <section className="ais-conclusion"><label>Conclusion</label><h2>Delivery confirmation and correct delivery are not the same question</h2><p>The reported Ranga Reddy decision underscores the importance of examining the actual contents and handling of a parcel when a consumer alleges that an entirely different product was delivered. It also highlights the value of prompt complaints and contemporaneous evidence, and the potential significance of records held by an e-commerce platform.</p></section>
    <p className="ais-disclaimer">Prepared for legal education and public awareness from the media reports cited above. The signed original order has not been independently verified. This article is not legal advice and should not be cited as a substitute for the certified order.</p>
    <Link className="ais-back-bottom" to="/#case-studies"><FaArrowLeft/> Back to all case studies</Link>
   </article>
  </main>
  <Footer/>
  <style>{`
   .ais-case{color:#172033;background:#fff;min-height:100vh}.ais-wrap{width:min(100% - 36px,1080px);margin:0 auto}.ais-hero{background:linear-gradient(135deg,#10213b,#234b70);color:#fff;padding:48px 0 56px}.ais-back,.ais-back-bottom{display:inline-flex;align-items:center;gap:8px;text-decoration:none;font-weight:700}.ais-back{color:#dbeafe;margin-bottom:25px}.ais-kicker{display:flex;gap:9px;align-items:center;color:#bfdbfe;font-size:13px;font-weight:800;text-transform:uppercase;letter-spacing:.08em}.ais-hero h1{font-size:clamp(30px,5vw,46px);line-height:1.15;max-width:960px;margin:18px 0}.ais-case-thumbnail{display:block;width:100%;max-width:960px;height:auto;aspect-ratio:16/9;object-fit:cover;border-radius:14px;margin:22px 0 24px;border:1px solid #ffffff35;box-shadow:0 14px 36px #02061755}.ais-lead{font-size:18px;line-height:1.7;color:#dbeafe;max-width:880px}.ais-facts{display:flex;flex-wrap:wrap;gap:10px;margin-top:25px}.ais-facts span{border:1px solid #5b7898;border-radius:8px;padding:9px 12px;font-size:13px;color:#eff6ff}.ais-article{padding:36px 0 70px;font-size:16px;line-height:1.8}.ais-article section{margin:40px 0}.ais-article label{color:#2563eb;text-transform:uppercase;font-size:12px;font-weight:900;letter-spacing:.09em}.ais-article h2{font-size:clamp(25px,3vw,32px);line-height:1.25;color:#10243f;margin:8px 0 16px}.ais-article p,.ais-article li{color:#475569}.ais-notice{display:flex;gap:14px;padding:18px;border:1px solid #fcd34d;background:#fffbeb;border-radius:12px;color:#92400e}.ais-notice p{margin:0;color:#78350f}.ais-notice svg{flex-shrink:0;margin-top:5px}.ais-table-wrap{overflow-x:auto;margin:18px 0}.ais-table-wrap table{width:100%;border-collapse:collapse;font-size:14px;line-height:1.55}.ais-table-wrap th{background:#132b4b;color:#fff;text-align:left}.ais-table-wrap th,.ais-table-wrap td{padding:12px 14px;border:1px solid #dbe3ed;vertical-align:top}.ais-table-wrap tbody tr:nth-child(even){background:#f8fafc}.ais-sources{display:grid;gap:12px}.ais-sources a{display:flex;align-items:center;gap:14px;padding:15px;border:1px solid #dbe3ed;border-radius:10px;text-decoration:none;color:#173e67}.ais-sources a>svg:first-child{color:#2563eb;flex-shrink:0}.ais-sources a span{display:grid;gap:3px;flex:1}.ais-sources small{color:#64748b;line-height:1.5}.ais-sources a>svg:last-child{font-size:13px;color:#64748b}.ais-conclusion{padding:24px;border-radius:14px;background:#f8fafc;border:1px solid #dbe3ed}.ais-disclaimer{padding:16px;border-top:1px solid #e2e8f0;color:#64748b;font-size:13px}.ais-back-bottom{margin-top:20px;color:#2563eb}@media(max-width:700px){.ais-hero{padding:36px 0}.ais-wrap{width:min(100% - 28px,1080px)}.ais-article{font-size:15px}.ais-facts{display:grid}.ais-table-wrap table{font-size:12px}.ais-table-wrap th,.ais-table-wrap td{padding:9px}}
  `}</style>
 </>;
}
