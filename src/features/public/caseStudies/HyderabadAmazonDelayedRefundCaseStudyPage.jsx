import { FaArrowLeft, FaExternalLinkAlt, FaGavel, FaNewspaper, FaShieldAlt } from "react-icons/fa";
import { Link } from "react-router-dom";
import Header from "../../home/components/Header";
import Footer from "../../home/components/Footer";
import SEO from "../../../shared/seo/SEO";

const sources = [
 {name:"The Times of India — 7 December 2026",url:"https://timesofindia.indiatimes.com/city/hyderabad/hyderabad-techie-cancels-delayed-amazon-order-but-rs-7499-refund-arrives-only-after-9-months-consumer-panel-calls-delay-an-unfair-trade-practice-and-awards-rs-5000-compensation/articleshow/136516046.cms",note:"Original detailed report by Shreedhar Rathi. Reports the facts, Amazon's defence, findings, award and order date."},
 {name:"Mirror Now — 7 December 2026",url:"https://www.mirrornow.in/hyderabad-news/hyderabad-consumer-commission-orders-amazon-to-pay-compensation-for-refund-delay-article-156626429",note:"Separate publication covering the complaint, marketplace defence, Commission's observations and compensation."},
 {name:"NYOOOZ Hyderabad — 7 December 2026",url:"https://www.nyoooz.com/hyderabad/ranga-reddy-consumer-commission-orders-amazon-to-pay-over-a-delayed-refund-2026-12-07",note:"Short report summarising the nine-month delay, amount and relief."},
 {name:"India News Live — 7 December 2026",url:"https://www.allpress.in/article/57daf6d4e411.html",note:"Republished Times of India story, explicitly attributed to TOI; not independent reporting."},
 {name:"NewsNation — 7 December 2026",url:"https://newsnation.aanest.com/hyderabad-techie-cancels-delayed-amazon-order-but-rs-7499-refund-arrives-only-after-9-months-consumer-panel-calls-delay-an-unfair-trade-practice-and-awards-rs-5000-compensation-hyderabad-news/",note:"Reproduced version of the TOI report; not independent confirmation."},
 {name:"The Mudda — 7 December 2026",url:"https://www.themudda.com/story/653def7e08a2",note:"Short summary that attributes the report to Times of India."}
];

export default function HyderabadAmazonDelayedRefundCaseStudyPage(){
 return <>
  <SEO title="Hyderabad Consumer Commission: Amazon Ordered to Pay for 9-Month Refund Delay | Sanhita360" description="A Ranga Reddy District Consumer Commission held Amazon Seller Services responsible for a nine-month delay in refunding ₹7,499 for a cancelled sofa-cum-bed order and awarded ₹3,000 compensation plus ₹2,000 litigation costs." image="/images/case-study/Amazon%20refund%20took%209%20months%20-%20consumer%20awards%205K.jpeg?v=20261218" />
  <Header/>
  <main className="pnb-case">
   <header className="pnb-hero"><div className="pnb-wrap">
    <Link className="pnb-back" to="/#case-studies"><FaArrowLeft/> Back to Case Studies</Link>
    <div className="pnb-kicker"><FaGavel/> Consumer Protection · E-Commerce · Delayed Refund</div>
    <h1>Amazon Refund Took Nine Months After Order Cancellation: Hyderabad Consumer Commission Awards ₹5,000</h1>
    <img className="pnb-case-thumbnail" src="/images/case-study/Amazon%20refund%20took%209%20months%20-%20consumer%20awards%205K.jpeg" alt="Amazon refund took nine months — Hyderabad consumer commission awards ₹5,000" loading="eager"/>
    <p className="pnb-lead">A Hyderabad consumer cancelled a delayed sofa-cum-bed order worth ₹7,499. Although Amazon confirmed the cancellation and promised a refund, the money was reportedly credited only nine months later. The Ranga Reddy District Consumer Commission held the delay to be an unfair trade practice and awarded compensation and litigation costs.</p>
    <div className="pnb-facts">
     <span><b>Forum:</b> District Consumer Disputes Redressal Commission, Ranga Reddy</span>
     <span><b>Order date:</b> 19 November 2026 (as reported)</span>
     <span><b>President:</b> Chitneni Latha Kumari</span>
     <span><b>Members:</b> D. Madhavi Latha and Kathyayani Khandavilli</span>
     <span><b>Complainant:</b> Opesh, Miyapur, Hyderabad</span>
     <span><b>Opposite party:</b> Amazon Seller Services</span>
    </div>
   </div></header>
   <article className="pnb-wrap pnb-article">
    <div className="pnb-notice"><FaShieldAlt/><p><b>Primary-source note:</b> The signed District Commission order and official case number were not located in the public sources reviewed. This article is based on the Times of India report and additional media coverage. It distinguishes the reported Commission findings from the complainant's allegations and Amazon's defence. The headline's ₹5,000 figure is the combined award: ₹3,000 compensation plus ₹2,000 litigation expenses.</p></div>
    <section><label>Background</label><h2>₹7,499 paid for a convertible sofa-cum-bed</h2>
     <p>According to the Times of India, Opesh, a 40-year-old IT professional residing in Miyapur, Hyderabad, placed an order through Amazon on 12 August 2022 for a convertible sofa-cum-bed. He paid ₹7,499 by card.</p>
     <p>After checking the expected delivery timeline and finding that delivery had been delayed beyond the usual period indicated at the time of purchase, he cancelled the order on 15 August 2022. Amazon confirmed cancellation by email dated 16 August 2022 and assured him that the full amount would be refunded.</p>
    </section>
    <section><label>Refund dispute</label><h2>Repeated follow-ups did not result in timely repayment</h2>
     <p>The complainant stated that the promised refund was not credited to his account. He contacted Amazon customer support repeatedly between August and November 2022. Although he reportedly received apologies and assurances that the refund had been initiated, the money remained outstanding.</p>
     <p>He approached the National Consumer Helpline on 6 October 2022 but said that this did not resolve the issue. He subsequently issued a legal notice dated 24 January 2023, which was delivered to Amazon on 31 January 2023.</p>
     <p>The news report states that the refund was ultimately issued on 18 May 2023, approximately nine months after cancellation.</p>
    </section>
    <section><label>Amazon's defence</label><h2>Marketplace platform argued that the seller was independent</h2>
     <p>Amazon argued before the Commission that it operated as an e-commerce marketplace and that the product had been purchased from an independent third-party seller who had not been joined as a party to the complaint.</p>
     <p>The company also stated that its customer-support team had initially been unable to contact the complainant to process the refund. It said that a later attempt was successful and that the refund was issued on 18 May 2023, before the consumer complaint was filed.</p>
    </section>
    <section><label>Commission's findings</label><h2>Amazon did not establish that the seller alone was responsible for the refund</h2>
     <p>As reported, the Commission noted that Amazon had not produced evidence establishing that the payment had been made directly to the independent seller or that the seller was responsible for initiating the refund.</p>
     <p>The Commission also questioned the explanation that Amazon had been unable to contact the customer, observing that the refund was eventually made in May 2023 without any further communication between the parties. It considered the repeated customer-care contacts, the National Consumer Helpline complaint and the legal notice, alongside the prolonged delay.</p>
     <p>The Commission held that failure to return the amount within the stipulated one-month period amounted to an unfair trade practice under Section 2(47) of the Consumer Protection Act, 2019.</p>
    </section>
    <section><label>Final order and compensation</label><h2>₹3,000 compensation plus ₹2,000 litigation expenses</h2>
     <p>The three-member Commission, presided over by Chitneni Latha Kumari, with D. Madhavi Latha and Kathyayani Khandavilli as members, pronounced its order on 19 November 2026.</p>
     <div className="pnb-table-wrap"><table><thead><tr><th>Relief</th><th>Amount</th></tr></thead><tbody>
      <tr><td>Compensation for mental agony, inconvenience and loss of time</td><td>₹3,000</td></tr>
      <tr><td>Litigation expenses</td><td>₹2,000</td></tr>
      <tr><th>Total monetary award</th><th>₹5,000</th></tr>
     </tbody></table></div>
     <p>The report states that Amazon was directed to comply within 45 days of receiving the order. The ₹7,499 principal refund had already been issued on 18 May 2023; the reported award of ₹5,000 was additional compensation and litigation costs, not a second refund of the purchase price.</p>
    </section>
    <section><label>Legal framework</label><h2>Unfair trade practice under Section 2(47), Consumer Protection Act, 2019</h2>
     <h3>Section 2(47): Unfair trade practice</h3>
     <p>Section 2(47) defines unfair trade practice in relation to the promotion of sale, use or supply of goods or services by adopting an unfair method or deceptive practice. The Commission, as reported, applied this provision to the prolonged failure to return the money after cancellation and the refund assurance.</p>
     <h3>Section 39: Orders of the District Commission</h3>
     <p>Section 39 empowers a District Commission to grant appropriate relief when a consumer complaint is proved, including compensation for loss or injury and costs. The news report describes the award in this matter as ₹3,000 compensation and ₹2,000 litigation expenses.</p>
     <p><b>Careful distinction:</b> The full signed order was not available for examination. Accordingly, this article does not attribute any additional statutory analysis, findings on e-commerce rules or directions to the Commission beyond what the published reports state.</p>
    </section>
    <section><label>Practical lessons</label><h2>What consumers should do when an online order is cancelled but the refund is delayed</h2>
     <ul>
      <li><b>Save the order record:</b> Keep the order ID, invoice, payment confirmation and delivery estimate shown at purchase.</li>
      <li><b>Keep cancellation proof:</b> Preserve the cancellation request and the platform's confirmation email or message.</li>
      <li><b>Ask for a dated refund reference:</b> Request a transaction/reference number and the expected credit date in writing.</li>
      <li><b>Preserve bank statements:</b> A statement showing that the amount was not credited can help document the delay.</li>
      <li><b>Use formal grievance channels:</b> Keep customer-care ticket numbers, emails, National Consumer Helpline references and legal notices.</li>
      <li><b>Identify the correct parties:</b> Check the invoice and order details to identify the marketplace, seller and payment recipient before filing a complaint.</li>
     </ul>
     <p><b>Scope of the decision:</b> This reported ruling does not mean that every refund delay automatically constitutes an unfair trade practice. The cancellation confirmation, refund assurance, length of delay, follow-up history and evidence available in the particular case are relevant.</p>
    </section>
    <section><label>Case particulars</label><h2>Ranga Reddy District Consumer Commission</h2>
     <p><b>Complainant:</b> Opesh, a 40-year-old IT professional from Miyapur, Hyderabad.</p>
     <p><b>Opposite party:</b> Amazon Seller Services.</p>
     <p><b>Forum:</b> District Consumer Disputes Redressal Commission, Ranga Reddy, Telangana.</p>
     <p><b>Bench:</b> President Chitneni Latha Kumari; Members D. Madhavi Latha and Kathyayani Khandavilli.</p>
     <p><b>Order date:</b> 19 November 2026, as reported by the Times of India.</p>
     <p><b>Case number:</b> Not independently verified from an official Commission record.</p>
    </section>
    <section className="pnb-sources"><label>News references</label><h2>Newspaper and media coverage</h2>
     <p>The Times of India and Mirror Now are separately published reports located for this matter. Several other websites reproduce or summarise the Times of India article and are identified as syndicated or derivative coverage rather than independent reporting.</p>
     <ul>{sources.map(s=><li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer">{s.name} <FaExternalLinkAlt/></a><p>{s.note}</p></li>)}</ul>
    </section>
    <div className="pnb-notice"><FaNewspaper/><p><b>Editorial note:</b> This case study is prepared for legal education and consumer awareness. It is based on published media reports because the signed Commission order was not located. It is not legal advice. Readers should obtain the certified order and retain their transaction records before relying on the case in a legal proceeding.</p></div>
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
