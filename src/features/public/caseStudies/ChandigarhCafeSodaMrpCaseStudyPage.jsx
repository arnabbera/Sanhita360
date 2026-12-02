import { FaArrowLeft, FaExternalLinkAlt, FaGavel, FaNewspaper, FaShieldAlt } from "react-icons/fa";
import { Link } from "react-router-dom";
import Header from "../../home/components/Header";
import Footer from "../../home/components/Footer";
import SEO from "../../../shared/seo/SEO";

const sources = [
  { name: "The Times of India — Legal report, 1 December 2026", note: "Detailed report naming the complainant, cafe, forum, findings and relief.", url: "https://timesofindia.indiatimes.com/legal/news/man-out-for-dinner-with-friends-charged-rs-49-for-rs-20-soda-at-chandigarh-cafe-denied-refund-consumer-forum-orders-rs-20000-for-harassment-and-legal-costs-besides-refund-with-interest/amp_articleshow/136315381.cms" },
  { name: "The Times of India — Chandigarh report, 1 December 2026", note: "Further coverage of the rule on separately billed sealed beverages.", url: "https://timesofindia.indiatimes.com/city/chandigarh/restaurants-cannot-charge-above-mrp-on-sealed-separately-billed-bottles-just-because-you-drink-them-at-the-table-chandigarh-consumer-commission-rules-ordering-a-cafe-to-pay-rs-20000-over-rs-49-sodas/articleshow/136329573.cms" },
  { name: "The Times of India — follow-up, 2 December 2026", note: "Follow-up report on the Commission's direction.", url: "https://timesofindia.indiatimes.com/city/chandigarh/cafe-told-to-pay-rs-20000-for-charging-rs-49-for-rs-20-soda-bottles/articleshow/136346470.cms" },
  { name: "The Indian Express — 30 November 2026", note: "Reports the November 23 order and reproduces key observations.", url: "https://indianexpress.com/article/legal-news/charged-rs-49-rs-20-soda-bottle-man-wins-rs-20000-from-cafe-10984939/" },
  { name: "The Indian Express — 1 December 2026", note: "Additional coverage of the case and consumer remedy.", url: "https://indianexpress.com/article/legal-news/charged-rs-49-rs-20-soda-bottle-man-wins-rs-20000-from-cafe-10984939/lite/" },
  { name: "ThePrint — PTI report, 1 December 2026", note: "PTI report reproducing substantial portions of the Commission's order.", url: "https://theprint.in/india/charged-excess-for-2-soda-bottles-consumer-forum-orders-rs-20000-for-harassment-litigation-cost/3114667/" },
  { name: "India Today — 1 December 2026", note: "News report on the ₹58 refund, interest and ₹20,000 award.", url: "https://www.indiatoday.in/amp/cities/chandigarh/story/chandigarh-cafe-soda-mrp-overcharge-consumer-panel-orders-rs-20000-payment-ptag-3051504-2026-12-01" },
  { name: "Financial Express — 1 December 2026", note: "Legal news coverage of the order and MRP dispute.", url: "https://www.financialexpress.com/legal/rs-20-soda-sold-for-rs-49-at-cafe-consumer-commission-orders-rs-20000-payout/4398835/" },
  { name: "The Samaja — PTI report", note: "Additional publication of the PTI account of the Commission's order.", url: "https://www.thesamaja.com/en/accident/charged-excess-for-2-soda-bottles-consumer-forum-orders-rs-20000-for-harassment-litigation-cost" },
  { name: "LiveLaw — Ishita Khanna v. Ghazal Restaurant", note: "Legal report on the Chandigarh State Commission precedent relied on in the soda case.", url: "https://www.livelaw.in/amp/consumer-cases/restaurants-cannot-charge-above-mrp-for-packaged-water-chandigarh-state-commission-514306" },
];

export default function ChandigarhCafeSodaMrpCaseStudyPage() {
  return <>
    <SEO title="Chandigarh Cafe Charged ₹49 for ₹20 Soda: Consumer Commission Orders ₹20,000 | Sanhita360" description="Case study of Vikas Sangar v. BOHO Cafe & BYOB: Chandigarh District Consumer Commission orders refund with 9% interest and ₹20,000 compensation and costs for overcharging sealed soda bottles above MRP." />
    <Header />
    <main className="ccs-case">
      <header className="ccs-hero"><div className="ccs-wrap">
        <Link className="ccs-back" to="/#case-studies"><FaArrowLeft /> Back to Case Studies</Link>
        <div className="ccs-kicker"><FaGavel /> Consumer Protection · Case Study</div>
        <h1>₹49 Charged for a ₹20 Soda: Chandigarh Consumer Commission Orders Cafe to Pay ₹20,000</h1>
        <p className="ccs-lead">A consumer dispute over two sealed soda bottles raises an important question: can a cafe charge above the printed MRP for a separately billed, pre-packaged beverage simply because the customer consumes it inside the premises?</p>
        <div className="ccs-facts">
          <span><b>Forum:</b> District Consumer Disputes Redressal Commission, Chandigarh</span>
          <span><b>Order date:</b> 23 November 2026 (as reported)</span>
          <span><b>Complainant:</b> Vikas Sangar, Kurali, Punjab</span>
          <span><b>Opposite party:</b> BOHO Cafe &amp; BYOB, Sector 26, Chandigarh</span>
          <span><b>Bench:</b> Amrinder Singh Sidhu, President; Brij Mohan Sharma, Member</span>
        </div>
      </div></header>

      <article className="ccs-wrap ccs-article">
        <div className="ccs-notice"><FaShieldAlt /><p><b>Primary-order verification:</b> The signed 23 November 2026 order in Vikas Sangar's complaint was not located in a publicly accessible official repository during preparation. The case number and full cause title therefore cannot responsibly be supplied here. The factual narrative and operative directions below are based on the reports listed at the end, particularly the PTI report published by ThePrint, which reproduces substantial extracts from the order. The full signed order should be obtained from the District Commission, Chandigarh, before relying on it in litigation.</p></div>

        <section><label>Facts of the case</label><h2>Two soda bottles, a ₹58 excess charge</h2>
          <p>According to the reports, Vikas Sangar, a resident of Kurali in Punjab, visited BOHO Cafe &amp; BYOB in Sector 26, Chandigarh, with friends on 5 June 2026. The cafe served food and beverages and issued a tax invoice for ₹1,443.</p>
          <p>On checking the bill and the bottles, Sangar noticed that the cafe had charged ₹49 for each of two soda bottles although the printed maximum retail price (MRP) on each bottle was ₹20. The two bottles therefore cost ₹98 against their combined printed MRP of ₹40, producing an excess charge of ₹58.</p>
          <p>The complainant reportedly objected and sought a refund. The cafe refused, stating that the beverages had been consumed inside its premises. Sangar then approached the District Consumer Disputes Redressal Commission, alleging deficiency in service and unfair trade practice.</p>
        </section>

        <section><label>Proceedings and evidence</label><h2>The invoice and bottle photographs</h2>
          <p>The Commission reportedly found that the complainant supported his case with the tax invoice dated 5 June 2026 and photographs of the soda bottles showing their printed MRP. These documents showed the price charged and the price printed on the packaged products.</p>
          <p>The cafe initially appeared after notice and sought time to file its written version. It subsequently stopped appearing and did not file a reply. The Commission proceeded ex parte by an order dated 24 September 2026. As reported, the invoice and photographs remained unrebutted and unchallenged.</p>
        </section>

        <section><label>Question before the Commission</label><h2>Can a restaurant charge above MRP for a separately billed, sealed and pre-packaged beverage?</h2>
          <p>The Commission considered whether a restaurant could charge more than the printed MRP for a separately billed, sealed and pre-packaged commodity supplied to a consumer. The cafe's reported explanation was that the beverages were consumed within the cafe premises.</p>
          <p>The Commission rejected that explanation on the facts reported. It observed that merely consuming the packaged beverage inside the cafe did not establish the legal permissibility of charging more than the printed MRP. The cafe had not placed material before the Commission to justify the additional charge.</p>
          <blockquote>“The justification offered by the OP ... that higher prices were charged because the beverages were consumed within the cafe premises, does not, by itself, establish the legality of the excess charges.”</blockquote>
          <p><small>Extract reproduced in the press reports; it has not been checked against the signed original order.</small></p>
        </section>

        <section><label>Legal basis</label><h2>Unfair trade practice and deficiency in service</h2>
          <h3>Section 2(47), Consumer Protection Act, 2019</h3>
          <p>The Commission reportedly referred to Section 2(47), which defines “unfair trade practice”. It held that the cafe's conduct, together with its refusal to refund the excess amount after the consumer objected, amounted to an unfair trade practice and deficiency in service, causing financial loss and inconvenience.</p>
          <h3>Separately billed packaged goods versus restaurant services</h3>
          <p>The important distinction is between food or beverages prepared by the restaurant and a separately billed, sealed, pre-packaged commodity bearing a printed MRP. This case concerns the latter category. It should not be overstated as a ruling that every menu item or every service supplied by a restaurant is subject to the MRP printed on a packaged product.</p>
          <h3>Earlier Chandigarh State Commission precedent: Ishita Khanna v. Ghazal Restaurant</h3>
          <p>The District Commission reportedly relied on the Chandigarh State Consumer Disputes Redressal Commission's decision dated 14 August 2025 in <em>Ishita Khanna v. Ghazal Restaurant</em>, Appeal No. A/142/2025. The State Commission treated a restaurant supplying a separately billed pre-packaged commodity as acting in the capacity of a retailer and held that it could not charge above the printed MRP merely by relying on ambience, comfort or other services.</p>
          <p>In that appeal, the State Commission set aside the District Commission's earlier dismissal and directed refund of ₹25 charged above the MRP, with ₹3,000 compensation. This is a separate case and should not be confused with Vikas Sangar's soda dispute.</p>
          <p><a href="https://24law.in/pdf/1766504226_scdrc-ishita-khanna-v-ghazal-restaurant-642533.pdf" target="_blank" rel="noopener noreferrer">Read the available copy of the State Commission order in Ishita Khanna v. Ghazal Restaurant (PDF) <FaExternalLinkAlt /></a></p>
        </section>

        <section><label>Final order</label><h2>Refund, interest, compensation and costs</h2>
          <div className="ccs-table-wrap"><table><thead><tr><th>Relief</th><th>Direction reported</th></tr></thead><tbody>
            <tr><td>Refund of excess amount</td><td>₹58</td></tr>
            <tr><td>Interest on refund</td><td>9% per annum from 5 June 2026 until actual realisation</td></tr>
            <tr><td>Compensation for harassment</td><td>₹10,000</td></tr>
            <tr><td>Litigation expenses</td><td>₹10,000</td></tr>
            <tr><td>Compliance period</td><td>Within 45 days of receipt of the certified copy of the order</td></tr>
          </tbody></table></div>
          <p>The complaint was partly allowed. The monetary relief reported is ₹20,058 in total before calculating interest: ₹58 refund plus ₹10,000 compensation and ₹10,000 litigation expenses.</p>
        </section>

        <section><label>What this case teaches</label><h2>Practical lessons for consumers and restaurants</h2>
          <ol>
            <li><b>Check the printed MRP.</b> Compare the MRP on the sealed package with the separately billed amount.</li>
            <li><b>Keep documentary proof.</b> Preserve the itemised invoice and clear photographs of the product label showing MRP, product identity and packaging.</li>
            <li><b>Record the objection.</b> If a refund is refused, keep the written complaint, email, message or platform ticket and any response.</li>
            <li><b>Understand the category of sale.</b> This reported ruling concerns a separately billed sealed pre-packaged product, not every food item prepared and served by a restaurant.</li>
            <li><b>Non-appearance has consequences.</b> A consumer's documentary evidence may remain unchallenged if the opposite party, despite notice and opportunity, does not contest the complaint.</li>
          </ol>
        </section>

        <section><label>Order and news references</label><h2>Primary legal material and media coverage</h2>
          <p><b>Order in Vikas Sangar's case:</b> We have not located a publicly accessible signed copy of the 23 November 2026 District Commission order. The PTI/ThePrint report reproduces passages and operative directions, but it remains a news report, not the certified order itself.</p>
          <p><b>Related judgment available:</b> The linked PDF is the Chandigarh State Commission's order in <em>Ishita Khanna v. Ghazal Restaurant</em>, Appeal No. A/142/2025, dated 14 August 2025. It is a separate precedent relied upon in the present reported case.</p>
          <div className="ccs-sources">{sources.map(s=><a key={s.url} href={s.url} target="_blank" rel="noopener noreferrer"><FaNewspaper /><span><b>{s.name}</b><small>{s.note}</small></span><FaExternalLinkAlt /></a>)}</div>
        </section>

        <section className="ccs-conclusion"><label>Conclusion</label><h2>MRP protection for separately billed packaged goods</h2>
          <p>The reported decision reinforces the consumer's ability to challenge an unexplained charge above the printed MRP for a separately billed, sealed and pre-packaged beverage. The Commission's approach, as reported, was grounded in the evidence of the invoice and bottle photographs, the cafe's failure to rebut that evidence, and the earlier Chandigarh State Commission precedent in <em>Ishita Khanna v. Ghazal Restaurant</em>.</p>
        </section>
        <p className="ccs-disclaimer">This case study is for legal education and public awareness. It is based on the news reports cited above and not on an independently verified certified copy of the 23 November 2026 order. It is not legal advice. Verify the original order and applicable law before relying on it in any proceeding.</p>
        <Link className="ccs-back-bottom" to="/#case-studies"><FaArrowLeft /> Back to all case studies</Link>
      </article>
    </main>
    <Footer />
    <style>{`
      .ccs-case{color:#172033;background:#fff;min-height:100vh}.ccs-wrap{width:min(100% - 36px,1080px);margin:0 auto}.ccs-hero{background:linear-gradient(135deg,#101d36,#17456c);color:#fff;padding:48px 0 56px}.ccs-back,.ccs-back-bottom{display:inline-flex;align-items:center;gap:8px;text-decoration:none;font-weight:700}.ccs-back{color:#dbeafe;margin-bottom:26px}.ccs-kicker{display:flex;gap:9px;align-items:center;color:#93c5fd;font-size:13px;font-weight:800;text-transform:uppercase;letter-spacing:.08em}.ccs-hero h1{font-size:clamp(30px,5vw,46px);line-height:1.15;max-width:940px;margin:18px 0}.ccs-lead{font-size:18px;line-height:1.7;color:#dbeafe;max-width:850px}.ccs-facts{display:flex;flex-wrap:wrap;gap:10px;margin-top:26px}.ccs-facts span{border:1px solid #55708f;border-radius:8px;padding:9px 12px;font-size:13px;color:#eff6ff}.ccs-article{padding:36px 0 70px;font-size:16px;line-height:1.8}.ccs-article section{margin:40px 0}.ccs-article label{color:#2563eb;text-transform:uppercase;font-size:12px;font-weight:900;letter-spacing:.09em}.ccs-article h2{font-size:clamp(25px,3vw,32px);line-height:1.25;color:#10243f;margin:8px 0 16px}.ccs-article h3{font-size:20px;color:#173e67;margin:24px 0 8px}.ccs-article p,.ccs-article li{color:#475569}.ccs-article blockquote{margin:18px 0;padding:18px 22px;border-left:4px solid #2563eb;background:#eff6ff;color:#1e3a8a;font-size:17px}.ccs-article small{color:#64748b}.ccs-notice{display:flex;gap:14px;padding:18px;border:1px solid #fcd34d;background:#fffbeb;border-radius:12px;color:#92400e}.ccs-notice p{margin:0;color:#78350f}.ccs-notice svg{flex-shrink:0;margin-top:5px}.ccs-table-wrap{overflow-x:auto;margin:18px 0}.ccs-table-wrap table{width:100%;border-collapse:collapse;font-size:14px;line-height:1.55}.ccs-table-wrap th{background:#132b4b;color:#fff;text-align:left}.ccs-table-wrap th,.ccs-table-wrap td{padding:12px 14px;border:1px solid #dbe3ed;vertical-align:top}.ccs-table-wrap tbody tr:nth-child(even){background:#f8fafc}.ccs-sources{display:grid;gap:12px}.ccs-sources a{display:flex;align-items:center;gap:14px;padding:16px;border:1px solid #dbe3ed;border-radius:10px;text-decoration:none;color:#173e67}.ccs-sources a>svg:first-child{font-size:20px;color:#2563eb;flex-shrink:0}.ccs-sources a span{display:grid;gap:3px;flex:1}.ccs-sources small{color:#64748b;line-height:1.5}.ccs-sources a>svg:last-child{font-size:13px;color:#64748b}.ccs-conclusion{padding:24px;border-radius:14px;background:#f8fafc;border:1px solid #dbe3ed}.ccs-disclaimer{padding:16px;border-top:1px solid #e2e8f0;color:#64748b;font-size:13px}.ccs-back-bottom{margin-top:20px;color:#2563eb}@media(max-width:700px){.ccs-hero{padding:36px 0}.ccs-wrap{width:min(100% - 28px,1080px)}.ccs-article{font-size:15px}.ccs-facts{display:grid}.ccs-table-wrap table{font-size:12px}.ccs-table-wrap th,.ccs-table-wrap td{padding:9px}}
    `}</style>
  </>;
}
