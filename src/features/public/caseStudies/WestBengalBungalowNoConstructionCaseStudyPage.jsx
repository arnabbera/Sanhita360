import { FaArrowLeft, FaExternalLinkAlt, FaGavel, FaShieldAlt } from "react-icons/fa";
import { Link } from "react-router-dom";
import Header from "../../home/components/Header";
import Footer from "../../home/components/Footer";
import SEO from "../../../shared/seo/SEO";

const sources = [
  {
    name: "The Times of India — Kolkata, 18 December 2026",
    url: "https://timesofindia.indiatimes.com/city/kolkata/a-west-bengal-couple-pays-rs-5-2-lakh-advance-for-a-rs-26-lakh-bungalow-in-2018-but-finds-no-construction-even-after-four-years-developer-ignores-refund-requests-and-legal-notice-consumer-panel-orders-repayment-with-9-interest-rs-50000-compensation/amp_articleshow/136837257.cms",
    note: "Primary report covering the bungalow booking, advance payment, construction failure, ignored refund requests and relief ordered."
  },
  {
    name: "The Indian Express — Legal News, 17 December 2026",
    url: "https://indianexpress.com/article/legal-news/no-bungalow-after-4-years-couple-wins-lakh-from-builder-11010105/",
    note: "Independent report with additional details about the Commission's observations, the proceedings and the relief."
  },
  {
    name: "Mint — 19 December 2026",
    url: "https://www.livemint.com/money/couple-pays-5-2-lakh-for-a-26-lakh-bungalow-in-2018-finds-no-construction-after-4-years-wins-refund-with-interest-11797618706535.html",
    note: "Additional coverage summarising the booking, the developer's non-response and the refund with interest."
  },
  {
    name: "India Code — Consumer Protection Act, 2019 (official text)",
    url: "https://www.indiacode.nic.in/bitstream/123456789/15256/1/a2019-35.pdf",
    note: "Official statutory text, including the definition of deficiency in Section 2(11) and the District Commission's powers under Section 39."
  },
  {
    name: "India Code — Real Estate (Regulation and Development) Act, 2016",
    url: "https://upload.indiacode.nic.in/showfile?actid=AC_CEN_17_19_00033_201616_1517807328405&filename=a2016-16.pdf&type=actfile",
    note: "Official statutory text. Section 18 concerns promoter liability for failure to complete or deliver possession, subject to applicability and facts."
  }
];

export default function WestBengalBungalowNoConstructionCaseStudyPage() {
  return <>
    <SEO
      title="No Bungalow After Four Years: Bengal Consumer Commission Orders ₹5.2 Lakh Refund with 9% Interest | Sanhita360"
      description="A West Bengal couple paid ₹5.20 lakh towards a ₹26 lakh bungalow in 2018. After no construction and unanswered refund requests, the consumer commission ordered refund with 9% interest, ₹50,000 compensation and ₹10,000 costs."
      canonical="/case-studies/west-bengal-bungalow-no-construction-refund"
      keywords={["West Bengal bungalow booking refund case", "builder failed to start construction", "consumer commission 9 percent interest refund", "homebuyer advance refund India", "Consumer Protection Act 2019 real estate", "builder ignored legal notice"]}
    />
    <Header />
    <main className="pnb-case">
      <header className="pnb-hero">
        <div className="pnb-wrap">
          <Link className="pnb-back" to="/#case-studies"><FaArrowLeft /> Back to Case Studies</Link>
          <div className="pnb-kicker"><FaGavel /> Consumer Protection · Real Estate · Non-Construction</div>
          <img className="pnb-case-thumbnail" src="/images/case-study/kolkata-bungalow-consumer-case.jpeg" alt="West Bengal bungalow consumer case study — builder failed to commence construction" />
          <h1>No Bungalow After Four Years: Bengal Consumer Commission Orders ₹5.20 Lakh Refund with 9% Interest</h1>
          <p className="pnb-lead">A West Bengal couple agreed to buy a self-contained bungalow for ₹26 lakh in 2018 and paid ₹5.20 lakh in advance. The agreed 36-month completion period passed, but construction had not even begun when they visited the site. After the developer ignored refund requests and a legal notice, the consumer commission directed repayment with interest, compensation and litigation costs.</p>
          <div className="pnb-facts">
            <span><b>Property price:</b> ₹26,00,000</span>
            <span><b>Advance paid:</b> ₹5,20,000</span>
            <span><b>Agreement date:</b> 9 July 2018</span>
            <span><b>Contractual completion:</b> Within 36 months</span>
            <span><b>Reported order date:</b> 9 December 2026</span>
            <span><b>Interest directed:</b> 9% per annum from 9 July 2018</span>
          </div>
        </div>
      </header>

      <article className="pnb-wrap pnb-article">
        <div className="pnb-notice"><FaShieldAlt /><p><b>Source and accuracy note:</b> This case study is based on published reports by The Times of India, The Indian Express and Mint. The signed Commission order and case number were not available in the reports reviewed. The developer and complainants are therefore not named here, and the media reports are not presented as a substitute for the certified order.</p></div>

        <section>
          <label>Background</label>
          <h2>A ₹26 lakh bungalow booked in 2018</h2>
          <p>According to the reports, the couple was searching for a residential property for their family when they came across a housing project proposed on a 49.5-decimal plot of land in West Bengal. After discussions with the real-estate company's director and inspection of property-related documents, they agreed to purchase a self-contained bungalow for ₹26 lakh.</p>
          <p>The developer issued a provisional allotment letter on 4 July 2018. An agreement for sale followed on 9 July 2018, and the couple paid ₹5.20 lakh towards the purchase price. The agreement required the bungalow to be completed and possession handed over within 36 months.</p>
        </section>

        <section>
          <label>Failure to commence construction</label>
          <h2>Four years passed, but work had not started</h2>
          <p>When the couple visited the project site after several years, they found that construction had not commenced. They approached the developer's office seeking an explanation. Dissatisfied with the response, they decided not to make further payments and sought return of the ₹5.20 lakh already paid.</p>
          <p>Their refund requests did not receive a response. On 22 August 2023, they sent a legal notice through an advocate demanding repayment. The developer did not respond to that notice either.</p>
        </section>

        <section>
          <label>Proceedings before the Commission</label>
          <h2>The developer did not file a written version</h2>
          <p>The couple approached the consumer commission after the developer failed to return the advance. The company also did not file its written version before the Commission. The proceedings therefore continued ex parte against the company.</p>
          <p>As reported by The Times of India and The Indian Express, the Commission noted that the developer had neither issued a payment-demand notice to the buyers nor responded to their requests for a refund. The Commission viewed this conduct as showing reluctance to fulfil the contractual obligations.</p>
          <p><b>Procedural clarification:</b> An ex parte proceeding means the matter is heard in the absence of a party that has not appeared or filed its response in the manner required. It does not remove the complainants' obligation to establish their case with evidence.</p>
        </section>

        <section>
          <label>Final order</label>
          <h2>Refund with 9% annual interest, compensation and costs</h2>
          <p>In its order dated 9 December 2026, as reported in the newspapers, the Commission directed the developer to return the full ₹5.20 lakh advance with 9% annual interest calculated from 9 July 2018—the date of the agreement for sale—until the amount is realised.</p>
          <div className="pnb-table-wrap"><table><thead><tr><th>Relief reported</th><th>Amount / rate</th></tr></thead><tbody>
            <tr><td>Refund of advance paid</td><td>₹5,20,000</td></tr>
            <tr><td>Interest on the advance</td><td>9% per annum from 9 July 2018 until realisation</td></tr>
            <tr><td>Compensation</td><td>₹50,000</td></tr>
            <tr><td>Litigation costs</td><td>₹10,000</td></tr>
            <tr><th>Fixed amount apart from interest</th><th>₹5,80,000</th></tr>
          </tbody></table></div>
          <p>The ₹5.80 lakh figure is the advance plus the reported compensation and litigation costs. It does not include the 9% interest, which must be calculated for the period specified in the order. The final payable amount will depend on the actual date of payment and the precise terms of the signed order.</p>
        </section>

        <section>
          <label>Legal framework</label>
          <h2>How consumer law addresses failure to provide a promised service</h2>
          <h3>Consumer Protection Act, 2019 — Section 2(11)</h3>
          <p>Section 2(11) defines “deficiency” in relation to a service to include a fault, imperfection, shortcoming or inadequacy in the manner of performance required by law or undertaken under a contract. Where a developer undertakes to construct and deliver a home but fails to perform the agreed service, the facts may be examined by a Consumer Commission under the Act.</p>
          <h3>Consumer Protection Act, 2019 — Section 39</h3>
          <p>Section 39 sets out the orders that a District Commission may make when a consumer complaint is proved. Depending on the evidence and circumstances, statutory relief can include appropriate compensation and costs, among other directions authorised by the section. The reported relief here included refund, interest, compensation and litigation costs.</p>
          <h3>Real Estate (Regulation and Development) Act, 2016 — Section 18</h3>
          <p>Section 18 deals with a promoter's liability where the promoter fails to complete or is unable to give possession in accordance with the agreement for sale or the date specified in it. Where an allottee chooses to withdraw, the provision contemplates return of the amount received with prescribed interest and compensation in the manner provided by the Act. An allottee who does not withdraw may claim prescribed interest for each month of delay.</p>
          <p><b>Applicability must be checked:</b> The reports do not establish the project's RERA registration status or state that the Commission decided the complaint under RERA. This case study therefore explains Section 18 as related statutory context, not as the legal provision necessarily applied in this particular order.</p>
        </section>

        <section>
          <label>Practical lessons</label>
          <h2>What prospective homebuyers should do when construction does not begin</h2>
          <ul>
            <li><b>Read the agreement carefully:</b> Check the completion and possession deadline, extension clauses, payment milestones and refund terms.</li>
            <li><b>Preserve every payment record:</b> Keep receipts, bank statements, booking documents, allotment letters and the signed agreement.</li>
            <li><b>Verify the project:</b> Check land documents, approvals, sanctioned plans and the project's registration and disclosures on the relevant State RERA portal, where applicable.</li>
            <li><b>Record the site condition:</b> Keep dated photographs, site-visit notes and written communications showing whether construction has started or progressed.</li>
            <li><b>Communicate in writing:</b> Seek a clear explanation and revised completion schedule. Preserve emails, letters, messages and proof of delivery.</li>
            <li><b>Send a properly documented demand:</b> If seeking a refund, state the amount, the contractual basis and the response deadline. Preserve proof of service of any legal notice.</li>
            <li><b>Choose the appropriate remedy:</b> Consumer law and RERA provide statutory routes, but jurisdiction, limitation, project status and the relief already pursued should be examined before filing.</li>
          </ul>
          <p>A buyer should not assume that every delay automatically results in the same interest rate or compensation. The contract, evidence, reason for delay, conduct of the parties and the exact relief granted by the forum are material.</p>
        </section>

        <section>
          <label>Case particulars</label>
          <h2>West Bengal bungalow non-construction dispute</h2>
          <p><b>Complainants:</b> A couple; names not stated in the reports reviewed.</p>
          <p><b>Opposite party:</b> Real-estate developer/company; name not stated in the reports reviewed.</p>
          <p><b>Property:</b> Self-contained bungalow in a housing project on a reported 49.5-decimal plot.</p>
          <p><b>Forum:</b> Consumer Commission in West Bengal (the exact Commission designation and case number should be verified from the signed order).</p>
          <p><b>Order date:</b> 9 December 2026, as reported by the newspapers.</p>
        </section>

        <section className="pnb-sources">
          <label>News references and legal sources</label>
          <h2>Reports and statutory materials</h2>
          <p>The Times of India report is the primary news source for this case study. The Indian Express and Mint provide independent coverage. The official India Code texts are included for readers wishing to check the statutory provisions separately.</p>
          <ul>{sources.map(source => <li key={source.url}><a href={source.url} target="_blank" rel="noopener noreferrer">{source.name} <FaExternalLinkAlt /></a><p>{source.note}</p></li>)}</ul>
        </section>

        <div className="pnb-notice"><FaShieldAlt /><p><b>Editorial disclaimer:</b> This case study is prepared for legal education and public awareness. It is based on media reports and publicly accessible statutory materials, not on an independently examined certified copy of the Commission's order. It is not legal advice. Verify the signed order, case number, forum designation and applicable statutory provisions before citing this matter in pleadings or legal submissions.</p></div>
      </article>
    </main>
    <Footer />
    <style>{`
      .pnb-case{background:#f8fafc;color:#172033;min-height:60vh}.pnb-wrap{width:min(1100px,calc(100% - 36px));margin:0 auto}
      .pnb-hero{padding:42px 0 48px;background:linear-gradient(135deg,#101f43,#163d69);color:#fff}
      .pnb-back{display:inline-flex;gap:9px;align-items:center;color:#dbeafe;text-decoration:none;font-weight:700;margin-bottom:25px}
      .pnb-kicker{display:flex;gap:9px;align-items:center;color:#facc15;font-weight:800;text-transform:uppercase;letter-spacing:.07em;font-size:13px}
      .pnb-case-thumbnail{display:block;width:min(100%,760px);max-height:390px;object-fit:cover;border-radius:16px;margin:22px 0 18px;box-shadow:0 16px 38px #0004}
      .pnb-hero h1{font-size:clamp(30px,4.5vw,48px);line-height:1.13;max-width:950px;margin:18px 0}
      .pnb-lead{font-size:18px;line-height:1.7;color:#e2e8f0;max-width:900px}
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
      @media(max-width:650px){.pnb-case-thumbnail{max-height:240px}.pnb-facts{grid-template-columns:1fr}.pnb-article section{padding:21px 18px}.pnb-hero{padding:30px 0}.pnb-lead{font-size:16px}}
    `}</style>
  </>;
}
