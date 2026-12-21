import { FaArrowLeft, FaExternalLinkAlt, FaGavel, FaNewspaper, FaShieldAlt } from "react-icons/fa";
import { Link } from "react-router-dom";
import Header from "../../home/components/Header";
import Footer from "../../home/components/Footer";
import SEO from "../../../shared/seo/SEO";

const sources = [
  {
    name: "The Times of India — Kolkata, 19 December 2026",
    url: "https://timesofindia.indiatimes.com/city/kolkata/a-kolkata-couple-books-rs-64-73-lakh-apartment-pays-rs-6-80-lakh-and-takes-rs-51-25-lakh-home-loan-developer-fails-to-complete-construction-by-extended-deadline-consumer-commission-orders-refund-rs-50000-compensation-and-rs-10000-legal-costs/amp_articleshow/136867778.cms",
    note: "Primary news report supplied for this case study; summarises the transaction, rival claims, Commission's findings and relief."
  },
  {
    name: "The Indian Express — Legal News, 18 December 2026",
    url: "https://indianexpress.com/article/legal-news/real-estate-developer-deliver-booked-flat-couple-rs-7-5-lakh-11011639/",
    note: "Independent report identifying the Commission's President and Member, the order date, the payment history and the developer's defence."
  },
  {
    name: "India Code — Consumer Protection Act, 2019 (official text)",
    url: "https://www.indiacode.nic.in/bitstream/123456789/15256/1/a2019-35.pdf",
    note: "Official statutory text, including the definition of deficiency and the District Commission's powers under Section 39."
  },
  {
    name: "India Code — Real Estate (Regulation and Development) Act, 2016",
    url: "https://upload.indiacode.nic.in/showfile?actid=AC_CEN_17_19_00033_201616_1517807328405&filename=a2016-16.pdf&type=actfile",
    note: "Official statutory text. Section 18 addresses refund and compensation where a promoter fails to complete or deliver possession, subject to the Act's applicability and facts."
  },
  {
    name: "National Consumer Helpline — Consumer Protection Act, 2019",
    url: "https://consumerhelpline.gov.in/public/knowledgebasedetails/Consumer%20Protection%20Act%202019",
    note: "Government information explaining deficiency in service and consumer redressal mechanisms."
  }
];

export default function KolkataDelayedFlatPossessionCaseStudyPage() {
  return <>
    <SEO
      title="Kolkata Builder Ordered to Refund Homebuyer After Flat Construction Delay | Sanhita360"
      description="Kolkata consumer commission orders a developer to refund ₹6.80 lakh and ₹11,500 documentation charges, with ₹50,000 compensation and ₹10,000 legal costs, after delayed flat possession."
      canonical="/case-studies/kolkata-builder-delayed-flat-possession-refund"
      image="/images/case-study/kolkata-builder-consumer-case.jpeg"
      keywords={["Kolkata builder flat delay case", "consumer commission Kolkata homebuyer refund", "delayed possession consumer complaint", "Consumer Protection Act 2019 real estate", "homebuyer rights India", "RERA section 18"]}
    />
    <Header />
    <main className="pnb-case">
      <header className="pnb-hero">
        <div className="pnb-wrap">
          <Link className="pnb-back" to="/#case-studies"><FaArrowLeft /> Back to Case Studies</Link>
          <div className="pnb-kicker"><FaGavel /> Consumer Protection · Real Estate · Delayed Possession</div>
          <h1>Kolkata Builder Ordered to Refund Homebuyers After Failing to Complete Flat for Years</h1>
          <p className="pnb-lead">A Kolkata couple booked a residential apartment for ₹64.73 lakh and obtained a ₹51.25 lakh home loan under a subvention scheme. After the developer failed to complete the project even by the extended deadline, the consumer commission directed a refund of the buyers' reported payments and documentation charges, along with compensation and litigation costs.</p>
          <div className="pnb-facts">
            <span><b>Forum:</b> Consumer Commission, Kolkata (as reported)</span>
            <span><b>Order date:</b> 18 December 2026 (reported by The Indian Express)</span>
            <span><b>President:</b> Kallol Chattopadhyay</span>
            <span><b>Member:</b> Rukhsana Samim</span>
            <span><b>Project:</b> Residential project comprising 21 buildings, as reported</span>
            <span><b>Compliance period:</b> 60 days</span>
          </div>
        </div>
      </header>

      <article className="pnb-wrap pnb-article">
        <figure className="pnb-cover"><img src="/images/case-study/kolkata-builder-consumer-case.jpeg" alt="Kolkata builder delayed flat possession consumer case study" /></figure>
        <div className="pnb-notice"><FaShieldAlt /><p><b>Source and accuracy note:</b> This case study is based on published reports by The Times of India and The Indian Express. The signed Commission order, case number, developer's name and project name were not available in the reports reviewed. The article therefore does not invent those particulars or present the media reports as a substitute for the certified order.</p></div>

        <section>
          <label>Background</label>
          <h2>A ₹64.73 lakh flat booked in October 2016</h2>
          <p>According to the complainants' case as reported by The Indian Express, the couple agreed in October 2016 to purchase a residential apartment for a total consideration of ₹64.73 lakh. They paid ₹52,250 as booking money and subsequently deposited a further ₹6,80,340 with the developer. They also paid ₹11,500 towards documentation charges.</p>
          <p>An agreement for sale was executed in February 2017. It required the developer to complete the apartment by December 2019, with an additional six-month extension. The couple had also obtained a home loan of ₹51.25 lakh under a subvention scheme to finance the purchase.</p>
        </section>

        <section>
          <label>Failure to deliver possession</label>
          <h2>The extended deadline expired in June 2020</h2>
          <p>The apartment had not been handed over even after the extended deadline of June 2020. The buyers told the Commission that construction at the site had come to a standstill and that fewer than three of the project's 21 buildings had been completed.</p>
          <p>They initially sought delivery of the flat with compensation for the delay. In the alternative, they requested a refund of the amount paid, compensation for the hardship suffered and litigation expenses.</p>
        </section>

        <section>
          <label>Developer's defence</label>
          <h2>Payment default, approval delays and the Covid-19 pandemic were cited</h2>
          <p>The developer contested the complaint. It alleged that the buyers had not followed the payment schedule and argued that delays in obtaining building-plan approvals, followed by the Covid-19 pandemic and lockdown, affected construction.</p>
          <p>These were the developer's stated explanations; they should not be treated as established facts. The Commission examined whether supporting documents had been produced to substantiate them.</p>
        </section>

        <section>
          <label>Commission's findings</label>
          <h2>Documentary support for the developer's explanations was missing</h2>
          <p>As reported by The Times of India and The Indian Express, the developer did not produce an approved building plan, an application seeking sanction or correspondence showing that the buyers had been informed about the alleged approval-related delays.</p>
          <p>The Commission also found no material establishing that the couple had defaulted on instalments. The agreement required the developer to issue written demands for payment at different stages of construction, but the developer did not place those demand notices on record.</p>
          <p>On the reported facts, the Commission held that the developer had committed deficiency in service by failing to complete the project and hand over the flat within the agreed timeline.</p>
        </section>

        <section>
          <label>Final order</label>
          <h2>Refund, compensation and litigation costs</h2>
          <p>The Commission directed the developer to make the payments within 60 days. The relief reported in the two newspapers is summarised below:</p>
          <div className="pnb-table-wrap"><table><thead><tr><th>Relief directed</th><th>Amount</th></tr></thead><tbody>
            <tr><td>Refund of amount received from the buyers</td><td>₹6,80,340 (approximately ₹6.80 lakh)</td></tr>
            <tr><td>Refund of documentation charges</td><td>₹11,500</td></tr>
            <tr><td>Compensation for mental agony and harassment</td><td>₹50,000</td></tr>
            <tr><td>Litigation costs</td><td>₹10,000</td></tr>
            <tr><th>Total of the above reported relief</th><th>₹7,51,840</th></tr>
          </tbody></table></div>
          <p>The Indian Express reported that the Commission comprised President Kallol Chattopadhyay and Member Rukhsana Samim, and quoted the order as explaining that the couple had suffered anxiety for years and that the compensation and litigation costs were reasonable in the circumstances.</p>
          <p>The reports further state that the developer's four partners would be jointly and severally liable if the developer failed to comply within the 60-day period. The reports do not identify the partners by name.</p>
          <p><b>Important distinction:</b> The ₹51.25 lakh home loan is part of the transaction background. The published reports describe the refund and compensation directions listed above; they do not say that the Commission discharged, cancelled or transferred the couple's home-loan liability. Borrowers should not assume that a builder-refund order by itself closes a bank loan.</p>
        </section>

        <section>
          <label>Legal framework</label>
          <h2>Deficiency in service and remedies for homebuyers</h2>
          <h3>Consumer Protection Act, 2019 — Section 2(11)</h3>
          <p>Section 2(11) defines “deficiency” in relation to a service to include a fault, imperfection, shortcoming or inadequacy in the manner of performance required by law or undertaken under a contract. A failure to perform a contractual service may therefore be examined by a Consumer Commission on the evidence and facts of the particular complaint.</p>
          <h3>Consumer Protection Act, 2019 — Section 39</h3>
          <p>Section 39 sets out the orders a District Commission may make when a consumer complaint is proved. The statutory remedies include appropriate compensation and costs, among other directions authorised by the provision. The reported award in this matter included compensation for mental agony and litigation expenses.</p>
          <h3>Real Estate (Regulation and Development) Act, 2016 — Section 18</h3>
          <p>Section 18 addresses a promoter's liability where the promoter fails to complete or is unable to give possession in accordance with the agreement for sale or the date specified in it. Where an allottee chooses to withdraw, the provision contemplates return of the amount received with prescribed interest and compensation in the manner provided by the Act; an allottee who does not withdraw may claim prescribed interest for each month of delay.</p>
          <p><b>Applicability must be checked:</b> The project registration status, the relevant transitional provisions, the agreement, the dates and the relief already pursued matter. The news reports do not establish whether this particular complaint was decided under RERA or whether any RERA proceeding existed. This case study does not claim that the Commission applied Section 18.</p>
          <h3>Consumer remedy and RERA remedy are not identical</h3>
          <p>The Consumer Protection Act and RERA provide distinct statutory mechanisms. The appropriate forum and relief depend on the facts, the nature of the claim, project status and applicable law. Section 100 of the Consumer Protection Act preserves the Act's operation in addition to other laws, subject to the legal position in a particular dispute. A homebuyer should obtain case-specific advice before choosing or pursuing parallel proceedings.</p>
        </section>

        <section>
          <label>Practical lessons</label>
          <h2>What homebuyers should preserve when a builder misses the possession date</h2>
          <ul>
            <li><b>Keep the agreement for sale:</b> Preserve the signed agreement, possession deadline, extension clause and payment milestones.</li>
            <li><b>Maintain payment evidence:</b> Keep booking receipts, bank statements, loan disbursement records and receipts for documentation or other charges.</li>
            <li><b>Demand updates in writing:</b> Ask the developer for the sanctioned building plan, approval status, construction progress and a clear revised possession date.</li>
            <li><b>Document the site position:</b> Preserve dated photographs, site-visit records and written communications about stalled or incomplete construction.</li>
            <li><b>Check the project's RERA record:</b> Verify registration, declared completion date, extensions, quarterly updates and complaints or orders on the relevant State RERA portal.</li>
            <li><b>Review the home-loan arrangement:</b> Examine the loan agreement and any subvention or tripartite arrangement. A dispute with the builder does not automatically suspend repayment obligations to the lender.</li>
            <li><b>Calculate and plead relief clearly:</b> Identify whether possession, refund, interest, compensation, costs or other directions are sought, and support each claim with documents.</li>
          </ul>
          <p><b>Scope of the reported decision:</b> A missed possession date does not make every developer automatically liable for the same amount. The agreement, evidence of payment, construction status, reasons for delay, notices and relief claimed will be relevant in each case.</p>
        </section>

        <section>
          <label>Case particulars</label>
          <h2>Kolkata consumer dispute concerning delayed residential construction</h2>
          <p><b>Complainants:</b> A Kolkata couple; names not stated in the reports reviewed.</p>
          <p><b>Opposite party:</b> Real-estate developer; name not stated in the reports reviewed.</p>
          <p><b>Forum:</b> Consumer Commission in Kolkata (exact Commission level and case number not stated in the accessible reports).</p>
          <p><b>Bench reported by The Indian Express:</b> President Kallol Chattopadhyay and Member Rukhsana Samim.</p>
          <p><b>Order date:</b> 18 December 2026, as reported by The Indian Express.</p>
          <p><b>Compliance period:</b> 60 days.</p>
        </section>

        <section className="pnb-sources">
          <label>News references and legal sources</label>
          <h2>Newspaper reports and statutory references</h2>
          <p>The Times of India report was the starting source for this case study. The Indian Express provides additional reported details, including the Commission's composition and the order date. Official statutory texts are included separately for readers who wish to verify the legal framework.</p>
          <ul>{sources.map(source => <li key={source.url}><a href={source.url} target="_blank" rel="noopener noreferrer">{source.name} <FaExternalLinkAlt /></a><p>{source.note}</p></li>)}</ul>
        </section>

        <div className="pnb-notice"><FaNewspaper /><p><b>Editorial disclaimer:</b> This case study is prepared for legal education and public awareness. It is based on media reports and publicly accessible statutory materials, not on an independently examined certified copy of the Commission's order. It is not legal advice. Verify the signed order, case number, project details and applicable statutory provisions before citing this matter in pleadings or legal submissions.</p></div>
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
