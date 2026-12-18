import { FaArrowLeft, FaExternalLinkAlt, FaGavel, FaNewspaper, FaShieldAlt } from "react-icons/fa";
import { Link } from "react-router-dom";
import Header from "../../home/components/Header";
import Footer from "../../home/components/Footer";
import SEO from "../../../shared/seo/SEO";

const thumbnail = "https://static.toiimg.com/thumb/msid-136613153%2Cimgsize-1602519%2Cwidth-400%2Cheight-225%2Cresizemode-75/haryana-mans-10kg-laddus-reach-canada-after-28-days-courier-firm-ordered-to-pay-rs-58400-ai-image.jpg";

const sources = [
  { name: "The Times of India — 10 December 2026", url: "https://timesofindia.indiatimes.com/city/gurgaon/haryana-mans-10kg-desi-ghee-laddus-reach-canada-after-28-days-instead-of-promised-10-12-consumer-commission-orders-courier-firm-to-pay-rs-58400-with-9-interest/articleshow/136613025.cms", note: "Detailed report by Bagish Jha covering the shipment, evidence, ex parte proceedings, Commission's observations and monetary directions." },
  { name: "The Indian Express — 18 November 2026", url: "https://indianexpress.com/article/legal-news/10-kg-desi-ghee-laddus-canada-late-man-rs-58400-from-courier-firm-10966977/", note: "Earlier detailed legal report. It identifies the Rohtak Commission bench and reports the order dated 5 November 2026." },
  { name: "The Indian Express — Lite version", url: "https://indianexpress.com/article/legal-news/10-kg-desi-ghee-laddus-canada-late-man-rs-58400-from-courier-firm-10966977/lite/", note: "Mobile/light version of the Indian Express report; same underlying reporting, not a separate independent report." },
  { name: "Mint — 10 December 2026", url: "https://www.livemint.com/money/haryana-man-s-10kg-desi-ghee-laddus-reach-canada-late-why-courier-firm-must-pay-rs-58-400-with-9-interest-after-delay-amp-11796912469309.html", note: "Further report explaining the facts, the ex parte proceeding and the breakdown of the award." },
  { name: "Financial Express — 19 November 2026", url: "https://www.financialexpress.com/legal/rohtak-resident-wins-rs-58400-after-10-kg-desi-ghee-laddus-reached-canada-16-days-late/4388361/", note: "Legal-news coverage of the delayed shipment, deficiency in service finding and compensation." },
  { name: "Mirror Now — 10 December 2026", url: "https://www.mirrornow.in/gurugram-news/rohtak-courier-firm-ordered-to-pay-compensation-for-delayed-canada-shipment-article-156647003", note: "Additional report on the courier delay, evidence and compensation directions." },
  { name: "News Minimalist — 18 November 2026", url: "https://www.newsminimalist.com/articles/haryana-courier-firm-ordered-to-pay-rs-58400-for-delayed-canada-shipment-18728feb", note: "Short summary attributed to Times of India; derivative coverage rather than independent confirmation." }
];

export default function RohtakCourierDelayedCanadaShipmentCaseStudyPage() {
  return <>
    <SEO title="Rohtak Consumer Commission: Courier Firm Ordered to Pay ₹58,400 for Delayed Canada Delivery | Sanhita360" description="A Rohtak District Consumer Commission reportedly ordered Brand House to pay ₹58,400 after a 21 kg parcel containing 10 kg of desi ghee laddus and clothes reached Canada in 28 days instead of the promised 10–12 days." canonical="/case-studies/rohtak-courier-delayed-canada-shipment-58400" image={thumbnail} />
    <Header />
    <main className="pnb-case">
      <header className="pnb-hero"><div className="pnb-wrap">
        <Link className="pnb-back" to="/#case-studies"><FaArrowLeft /> Back to Case Studies</Link>
        <div className="pnb-kicker"><FaGavel /> Consumer Protection · Courier Services · Deficiency in Service</div>
        <h1>10 Kg Desi Ghee Laddus Reach Canada After 28 Days: Rohtak Consumer Commission Orders Courier Firm to Pay ₹58,400</h1>
        <img className="pnb-case-thumbnail" src={thumbnail} alt="Illustrative image of desi ghee laddus sent to Canada in a delayed courier shipment; image credited to Times of India" loading="eager" />
        <p className="pnb-lead">A 21 kg parcel containing 10 kg of desi ghee laddus and winter clothes was delivered in Canada 28 days after dispatch, despite an assurance of delivery within 10–12 days. The District Consumer Disputes Redressal Commission, Rohtak, reportedly held the courier company liable for deficiency in service and directed payment of ₹58,400, with 9% annual interest on ₹48,400.</p>
        <div className="pnb-facts">
          <span><b>Forum:</b> District Consumer Disputes Redressal Commission, Rohtak, Haryana</span>
          <span><b>Order date:</b> 5 November 2026 (as reported)</span>
          <span><b>President:</b> Nagender Singh Kadian</span>
          <span><b>Members:</b> Dr Tripti Pannu and Dr Vijender Singh</span>
          <span><b>Complainant:</b> Surender Dhokal, Titoli village, Rohtak</span>
          <span><b>Opposite party:</b> Brand House, courier firm based in Jind</span>
        </div>
      </div></header>
      <article className="pnb-wrap pnb-article">
        <div className="pnb-notice"><FaShieldAlt /><p><b>Primary-source note:</b> The signed Commission order and official case number were not located in the publicly accessible sources reviewed. This case study is based on published news reports. It distinguishes the complainant's account from the Commission's reported observations. The ₹58,400 figure is the total of ₹30,000 stated value of edible items, ₹18,400 courier charges, ₹5,000 compensation and ₹5,000 litigation expenses. The reported 9% interest applies to ₹48,400, not the full ₹58,400.</p></div>

        <section><label>Background</label><h2>A 21 kg parcel booked for delivery to Canada</h2>
          <p>According to the media reports, Surender Dhokal, an advocate from Titoli village in Rohtak, booked Brand House's courier service on 29 January 2025 to send clothes and edible items to Canada. The consignment was handed over to the courier firm's representative on 30 January 2025.</p>
          <p>The parcel weighed 21 kg. It contained winter clothes and 10 kg of desi ghee laddus, which the complainant valued at approximately ₹30,000 because of the pure ghee and dry fruits used in their preparation. He paid ₹18,400 as courier charges.</p>
        </section>

        <section><label>Dispute</label><h2>Delivery took 28 days instead of the promised 10–12 days</h2>
          <p>The complainant's case was that the courier firm had assured delivery within approximately 10–12 days. The Times of India report refers to the WhatsApp exchanges as evidence of that assurance; the Indian Express report also describes the promised delivery window as 10–12 days.</p>
          <p>The parcel was reportedly delivered in Canada on 28 February 2025, 28 days after it was handed over. The delay mattered because the sweets were perishable and the winter clothes were intended for use during a particular season. The complainant said that repeated enquiries did not produce a satisfactory explanation about the shipment's whereabouts or delay.</p>
          <p>The reports state that a legal notice was sent on 27 February 2025. The complaint was filed before the Rohtak District Consumer Commission on 27 March 2025.</p>
        </section>

        <section><label>Proceedings</label><h2>Courier firm proceeded against ex parte</h2>
          <p>According to the reports, Brand House did not appear before the Commission despite service of notice. The Commission proceeded ex parte against the courier firm on 22 May 2025. The complainant relied on payment records, shipment documents, the delivery receipt and WhatsApp conversations to establish the booking, promised delivery period and actual delivery date.</p>
          <p>The Times of India report states that the Commission considered this material and noted that the WhatsApp exchanges showed an assurance of delivery within 10–12 days. As the courier company did not contest the complaint, the complainant's evidence remained unrebutted, as described in the news coverage.</p>
        </section>

        <section><label>Commission's observations</label><h2>Delay defeated the purpose for which the goods were sent</h2>
          <p>The Commission reportedly found that the consignment arrived after 28 days, well beyond the assured delivery window. It observed that the delay could have caused the perishable food items to become stale, inedible or otherwise unusable.</p>
          <p>It also noted that the winter clothes could not serve the consignee's intended purpose if they arrived after the relevant period. The Commission reportedly treated the failure to deliver within the represented timeframe as deficiency in service and considered the resulting loss, inconvenience and harassment.</p>
          <p><b>Important distinction:</b> The reports describe the sweets as potentially stale or unusable; they do not establish through a laboratory or expert finding that every item was actually spoiled. The legal significance reported was that the delay risked defeating the purpose of sending perishable and season-specific goods.</p>
        </section>

        <section><label>Final order</label><h2>₹58,400 payable, with 9% interest on ₹48,400</h2>
          <p>The Rohtak District Consumer Disputes Redressal Commission, presided over by Nagender Singh Kadian with members Dr Tripti Pannu and Dr Vijender Singh, reportedly passed the order on 5 November 2026.</p>
          <div className="pnb-table-wrap"><table><thead><tr><th>Component of relief</th><th>Amount</th></tr></thead><tbody>
            <tr><td>Value claimed for edible items, including 10 kg of laddus</td><td>₹30,000</td></tr>
            <tr><td>Refund of courier charges</td><td>₹18,400</td></tr>
            <tr><td>Compensation for mental agony and harassment</td><td>₹5,000</td></tr>
            <tr><td>Litigation expenses</td><td>₹5,000</td></tr>
            <tr><th>Total amount directed</th><th>₹58,400</th></tr>
          </tbody></table></div>
          <p>The reports state that 9% annual interest is payable on ₹48,400 (the ₹30,000 value of the edible items plus ₹18,400 courier charges) from 27 March 2025, the date of filing the complaint, until realisation. The reported interest component does not apply to the additional ₹10,000 awarded as compensation and litigation expenses.</p>
        </section>

        <section><label>Legal significance</label><h2>Promised delivery timelines can matter in a consumer dispute</h2>
          <h3>Deficiency in service — Section 2(11), Consumer Protection Act, 2019</h3>
          <p>Section 2(11) defines “deficiency” in relation to a service and includes a fault, imperfection, shortcoming or inadequacy in the quality, nature or manner of performance that is required to be maintained by or under law, or that has been undertaken pursuant to a contract or otherwise. Whether a delay amounts to deficiency depends on the service commitment, facts, evidence and circumstances of the particular dispute.</p>
          <p>In this reported matter, the significant factors were the stated delivery commitment, the WhatsApp communications, the actual delivery record, the nature and intended use of the parcel's contents and the courier firm's failure to contest the complaint.</p>
          <h3>Relief under Section 39</h3>
          <p>Section 39 sets out the orders that a District Commission may pass when a consumer complaint is proved. Depending on the case and evidence, these can include appropriate directions and compensation. The relief actually granted here should be understood from the signed order; the amounts set out above are those reported by the cited news organisations.</p>
          <p><b>Precedential caution:</b> This is a reported District Commission decision, not a verified appellate or Supreme Court ruling. The signed order was not available for independent examination, and the case number has not been independently verified.</p>
        </section>

        <section><label>Practical lessons</label><h2>What consumers should preserve when a courier shipment is delayed</h2>
          <ul>
            <li><b>Written delivery commitment:</b> Save the booking form, quotation, service category and messages that record the promised delivery window.</li>
            <li><b>Shipment identification:</b> Retain the consignment note, tracking number, declared weight, contents declaration and booking receipt.</li>
            <li><b>Proof of value:</b> Keep purchase bills, preparation costs, photographs or other reliable records supporting the value of the goods.</li>
            <li><b>Proof of condition and packing:</b> Photograph the items and packaging before dispatch; where relevant, preserve evidence of the condition on delivery.</li>
            <li><b>Follow-up trail:</b> Keep emails, WhatsApp messages, customer-care tickets and written explanations for the delay.</li>
            <li><b>Delivery proof:</b> Preserve the final delivery receipt and date, including any record of damage, deterioration or late arrival.</li>
            <li><b>Loss and purpose:</b> Explain why timing mattered—for example, perishable food, medicines, event-related items or seasonal clothing—and support the explanation with evidence.</li>
          </ul>
          <p>A consumer should also check the courier's terms and conditions, declared-value requirements, exclusions, packaging rules and any claim-notification deadline. A delayed delivery does not automatically guarantee a refund or compensation; the outcome depends on the contract, applicable law and proof of loss or deficiency.</p>
        </section>

        <section><label>Case particulars</label><h2>Rohtak District Consumer Commission</h2>
          <p><b>Complainant:</b> Surender Dhokal, advocate from Titoli village, Rohtak, as identified in the reports.</p>
          <p><b>Opposite party:</b> Brand House, a courier firm based in Jind.</p>
          <p><b>Forum:</b> District Consumer Disputes Redressal Commission, Rohtak, Haryana.</p>
          <p><b>Bench:</b> President Nagender Singh Kadian; Members Dr Tripti Pannu and Dr Vijender Singh.</p>
          <p><b>Order date:</b> 5 November 2026, as reported by The Indian Express and subsequent coverage.</p>
          <p><b>Complaint date:</b> 27 March 2025, as reported by Times of India and Mint.</p>
          <p><b>Case number:</b> Not independently verified from an official Commission record.</p>
        </section>

        <section className="pnb-sources"><label>News references</label><h2>Available newspaper and media coverage</h2>
          <p>The reports below provide the publicly available coverage located for this case. The Times of India, Indian Express, Mint, Financial Express and Mirror Now are separately published reports. The Indian Express Lite page is the same report in a lighter format; News Minimalist is derivative coverage attributed to Times of India.</p>
          <ul>{sources.map((source) => <li key={source.url}><a href={source.url} target="_blank" rel="noopener noreferrer">{source.name} <FaExternalLinkAlt /></a><p>{source.note}</p></li>)}</ul>
        </section>
        <div className="pnb-notice"><FaNewspaper /><p><b>Editorial note:</b> This case study is prepared for legal education and consumer awareness. It is based on published media reports because the signed Commission order was not located in the sources reviewed. It is not legal advice. Obtain the certified order and verify the applicable statutory provisions before relying on this report in legal proceedings.</p></div>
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
