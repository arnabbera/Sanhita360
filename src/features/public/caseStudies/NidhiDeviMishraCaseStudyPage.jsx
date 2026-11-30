import { FaArrowLeft, FaBalanceScale, FaCheckCircle, FaExternalLinkAlt, FaGavel, FaNewspaper, FaShieldAlt } from "react-icons/fa";
import { Link } from "react-router-dom";
import Header from "../../home/components/Header";
import Footer from "../../home/components/Footer";
import SEO from "../../../shared/seo/SEO";

const sources = [
  {
    name: "Full judgment – Indian Kanoon",
    url: "https://indiankanoon.org/doc/69680651/",
    note: "Reported full text of the Allahabad High Court judgment.",
  },
  {
    name: "The Times of India – 29 November 2026",
    url: "https://timesofindia.indiatimes.com/city/lucknow/hc-orders-railways-to-pay-rs-26l-to-woman-disabled-in-barrier-accident/articleshow/136254835.cms",
    note: "News report on the compensation award and the Court's findings.",
  },
  {
    name: "The Times of India – 28 November 2026",
    url: "https://timesofindia.indiatimes.com/city/lucknow/in-2018-railway-crossing-barrier-snapped-and-fell-on-23-year-old-womans-motorcycle-leaving-her-permanently-disabled-8-years-later-allahabad-hc-orders-railways-to-pay-rs-26-70-lakh-compensation-with-6-interest-rejects-rs-25000-ex-gratia-payment/articleshow/136238437.cms",
    note: "Detailed newspaper coverage of the accident, litigation history and compensation.",
  },
  {
    name: "Allahabad High Court – AFR judgment listing",
    url: "https://www2.allahabadhighcourt.in/ilr/allAFR.jsp",
    note: "Official High Court listing for approved-for-reporting judgments; search by case number or date.",
  },
];

const precedents = [
  ["Rudul Sah v. State of Bihar", "(1983) 4 SCC 141", "Constitutional compensation for violation of fundamental rights."],
  ["Bhim Singh v. State of J&K", "(1985) 4 SCC 677", "Monetary compensation as a public-law remedy for violation of personal liberty."],
  ["Nilabati Behera v. State of Orissa", "(1993) 2 SCC 746", "Public-law compensation and the inapplicability of sovereign immunity in constitutional claims."],
  ["Union of India v. United India Assurance Co. Ltd.", "(1997) 8 SCC 683", "Railway level-crossing safety obligations."],
  ["Chairman, Railway Board v. Chandrima Das", "(2000) 2 SCC 465", "Article 21 protection and constitutional compensation against the Railways."],
  ["Sarla Verma v. Delhi Transport Corporation", "(2009) 6 SCC 121", "Multiplier method for assessing compensation."],
  ["Raj Kumar v. Ajay Kumar", "(2011) 1 SCC 343", "Assessment of functional disability and loss of earning capacity."],
  ["National Insurance Co. Ltd. v. Pranay Sethi", "(2017) 16 SCC 680", "Future prospects in compensation assessment."],
  ["Kajal v. Jagdish Chand", "(2020) 4 SCC 413", "Just compensation for serious injury and disability."],
];

export default function NidhiDeviMishraCaseStudyPage() {
  return <>
    <SEO
      title="Nidhi Devi Mishra v Union of India (2026): Railway Negligence & Article 226 | Sanhita360"
      description="Allahabad High Court awards ₹26.70 lakh for a railway barrier accident. Understand Article 21, writ compensation, sovereign immunity and ex-gratia payments."
      canonical="/case-studies/nidhi-devi-mishra-v-union-of-india-railway-barrier-compensation"
      keywords={["Nidhi Devi Mishra v Union of India", "Allahabad High Court 2026", "railway negligence compensation", "Article 226 compensation", "Article 21", "sovereign immunity", "railway barrier accident"]}
    />
    <Header />
    <main className="ndm-case">
      <section className="ndm-hero">
        <div className="ndm-wrap">
          <Link to="/#case-studies" className="ndm-back"><FaArrowLeft /> Case Studies</Link>
          <span className="ndm-kicker"><FaBalanceScale /> Sanhita360 · Case Study</span>
          <h1>Nidhi Devi Mishra v. Union of India: Allahabad High Court Awards ₹26.70 Lakh for Railway Barrier Negligence</h1>
          <p className="ndm-lead">A significant ruling on Article 21, public-law compensation, railway safety obligations and the limits of sovereign immunity.</p>
          <div className="ndm-facts">
            <span><strong>Court:</strong> Allahabad High Court, Lucknow Bench</span>
            <span><strong>Decision:</strong> 27 November 2026</span>
            <span><strong>Bench:</strong> Justice Shekhar B. Saraf and Justice Abdhesh Kumar Chaudhary</span>
            <span><strong>Case:</strong> Writ-C No. 9320 of 2025</span>
            <span><strong>Neutral citation:</strong> 2026:AHC-LKO:84467-DB</span>
          </div>
        </div>
      </section>

      <article className="ndm-wrap ndm-article">
        <div className="ndm-notice"><FaShieldAlt /><p><strong>Source note:</strong> This educational case study summarises the reported judgment and contemporaneous newspaper coverage. The Court's judgment is the primary authority; newspaper reports are secondary sources. Consult the complete judgment before relying on the case in legal proceedings.</p></div>

        <section>
          <span className="ndm-label">Introduction</span>
          <h2>Can a High Court award compensation when no statutory tribunal can hear the claim?</h2>
          <p>Can Indian Railways avoid liability when defective railway safety equipment causes permanent disability to a member of the public? Can a High Court grant compensation under Article 226 where neither the Railway Claims Tribunal nor the Motor Accident Claims Tribunal provides an effective remedy?</p>
          <p>The Allahabad High Court considered these questions in <em>Nidhi Devi Mishra v. Union of India Through Secretary, Ministry of Railways &amp; Others</em>. A Division Bench comprising Justice Shekhar B. Saraf and Justice Abdhesh Kumar Chaudhary directed the Railways to pay ₹26,70,000 to a woman who suffered traumatic paraplegia after a level-crossing barrier snapped and fell on her while she was travelling as a pillion rider.</p>
          <p>The Court set aside the Railways' orders granting only ex-gratia assistance and held that the earlier judicial finding about the faulty barrier could not be reopened in the subsequent proceedings.</p>
        </section>

        <section>
          <span className="ndm-label">Facts · 8 April 2018</span>
          <h2>The accident at Hempur Railway Crossing</h2>
          <p>Nidhi Devi Mishra, then approximately 23 years old, was returning from her D.El.Ed. classes as a pillion rider on a motorcycle driven by her colleague, Akhilesh Rathaur. At Hempur Railway Crossing in Sitapur district, the gates had been closed to allow a goods train to pass.</p>
          <p>After the train crossed, the barrier was raised and road traffic began moving. As the motorcycle passed beneath the barrier, it suddenly snapped and fell on the petitioner. She sustained a serious spinal injury resulting in traumatic paraplegia.</p>
          <p>She received treatment at the District Hospital, Sitapur, King George's Medical University, Lucknow, and Health City Hospital, Lucknow, where she underwent surgery. Her disability was assessed at 50%. The injury restricted her mobility and affected her independence and future professional prospects. She had been pursuing a Master's degree in Sociology and working as a teacher.</p>
        </section>

        <section>
          <span className="ndm-label">Procedural history</span>
          <h2>Three rounds of litigation</h2>
          <div className="ndm-timeline">
            <div><strong>First round · Writ-C No. 32390 of 2018</strong><p>The Railways rejected the claim on 30 July 2018, suggesting that the Motor Accident Claims Tribunal was the appropriate forum. By order dated 17 September 2019, the High Court considered the jurisdictional position and directed the Railways to proceed in accordance with Section 15 of the Railways Act, 1989, while preserving the petitioner's liberty to challenge the adequacy of compensation.</p></div>
            <div><strong>Second round · Writ-C No. 8562 of 2022</strong><p>The Railways subsequently treated the injury as self-inflicted. On 6 February 2025, the High Court examined the Gate Man's statement and found that the accident resulted from faulty functioning of the barrier. It rejected the attempt to attribute negligence to the petitioner or the motorcycle rider and directed reconsideration. The Railways did not challenge this order, and the finding attained finality between the parties.</p></div>
            <div><strong>Third round · Writ-C No. 9320 of 2025</strong><p>By orders dated 30 April 2025 and 30 May 2025, the Railways granted only ₹25,000 as ex-gratia assistance. With interest, the amount was ₹46,250. The petitioner again approached the High Court seeking adequate compensation and, alternatively, suitable employment.</p></div>
          </div>
        </section>

        <section>
          <span className="ndm-label">Issues before the Court</span>
          <h2>Four central legal questions</h2>
          <ol className="ndm-issues">
            <li><strong>Article 226:</strong> Can the writ court award compensation for negligence by the Railways where no effective statutory forum has jurisdiction?</li>
            <li><strong>Cause of the accident:</strong> Was the accident caused by faulty functioning of the railway barrier or by the petitioner's own negligence?</li>
            <li><strong>Sovereign immunity:</strong> Is maintenance of a railway level-crossing barrier a sovereign function that immunises the Railways from liability?</li>
            <li><strong>Ex-gratia versus compensation:</strong> Can a payment of ₹25,000 (₹46,250 with interest) be treated as sufficient compensation for permanent disability and its consequences?</li>
          </ol>
        </section>

        <section>
          <span className="ndm-label">Ratio decidendi</span>
          <h2>What legal principles did the High Court apply?</h2>
          <h3>1. Public-law compensation under Article 226</h3>
          <p>The Court considered the absence of an effective statutory forum. The petitioner was not travelling as a railway passenger, and the Railway Claims Tribunal had no jurisdiction over her claim in the circumstances. The Court had also earlier held that Section 15 of the Railways Act was not attracted. In view of the established facts and the alleged infringement of Article 21, the High Court considered constitutional compensation appropriate.</p>
          <p><strong>Principle:</strong> Where negligence by a State instrumentality results in infringement of a fundamental right and no effective statutory remedy is available, the High Court may award compensation under Article 226 in an appropriate case. This is not an automatic substitute for every ordinary civil claim in tort.</p>

          <h3>2. Maintenance of a level-crossing barrier is not protected by sovereign immunity</h3>
          <p>The maintenance and operation of railway barriers is an operational and safety-related responsibility. The Railways could not characterise the failure to maintain this public safety equipment as a sovereign function that defeats constitutional accountability.</p>
          <p><strong>Principle:</strong> A public authority cannot rely on sovereign immunity to defeat an appropriate constitutional compensation claim arising from negligence in maintaining public safety infrastructure.</p>

          <h3>3. The earlier finding on the faulty barrier had attained finality</h3>
          <p>The order dated 6 February 2025 had already determined that the barrier's faulty functioning caused the accident. The Railways did not challenge that order. The High Court therefore rejected the attempt to reopen the issue by alleging contributory negligence in the later proceedings. The petitioner was a pillion rider and did not control the operation of the barrier or the motorcycle.</p>
          <p><strong>Principle:</strong> A party cannot ordinarily reopen an issue conclusively determined in an earlier unchallenged order between the same parties by advancing an inconsistent defence in later proceedings.</p>

          <h3>4. Ex-gratia assistance is not a substitute for just compensation</h3>
          <p>The Court distinguished a welfare-oriented ex-gratia payment from compensation assessed for actual injury and loss. The amount paid did not adequately address loss of earning capacity, medical expenses, future treatment, pain and suffering, or loss of amenities. The earlier ₹46,250 was therefore not to be deducted from the compensation award.</p>
          <p><strong>Principle:</strong> A nominal ex-gratia payment does not automatically discharge an independent legal liability to pay just compensation.</p>

          <h3>5. Functional disability must be considered</h3>
          <p>The Court considered not merely the percentage of physical disability but its practical effect on the petitioner's ability to work and earn. It took account of her education and professional background while assessing future earning capacity.</p>
        </section>

        <section>
          <span className="ndm-label">Assessment of damages</span>
          <h2>How was ₹26,70,000 calculated?</h2>
          <p>The petitioner was approximately 23 years old at the time of the accident. In the absence of salary slips, the Court considered the 2018 Uttar Pradesh minimum wage for a skilled worker and her educational and professional background.</p>
          <div className="ndm-table-wrap"><table className="ndm-table"><thead><tr><th>Calculation particulars</th><th>Amount</th></tr></thead><tbody>
            <tr><td>Monthly notional income</td><td>₹9,381</td></tr>
            <tr><td>Annual income</td><td>₹1,12,572</td></tr>
            <tr><td>Future prospects at 40%</td><td>₹45,029</td></tr>
            <tr><td>Annual income including future prospects</td><td>₹1,57,601</td></tr>
            <tr><td>Multiplier</td><td>18</td></tr>
            <tr><td>Functional disability</td><td>50%</td></tr>
            <tr><td>Loss of earning capacity (rounded)</td><td>₹14,20,000</td></tr>
          </tbody></table></div>
          <p>The calculation applied the annual income after future prospects to the multiplier of 18 and then applied 50% functional disability. The resulting amount was rounded to ₹14,20,000.</p>
          <div className="ndm-award"><FaGavel /><div><strong>Total compensation ordered: ₹26,70,000</strong><p>₹14,20,000 for loss of earning capacity; ₹2,50,000 for medical expenses; and ₹10,00,000 for pain, suffering, future treatment, loss of amenities and other non-pecuniary losses.</p></div></div>
          <h3>Interest and payment deadline</h3>
          <ul>
            <li>6% per annum on ₹16,70,000 from the date of filing of the writ petition until payment.</li>
            <li>The Railways were directed to pay within four weeks.</li>
            <li>If payment was not made within four weeks, interest at 6% per annum would apply to the entire ₹26,70,000 after expiry of that period.</li>
            <li>The earlier ex-gratia payment of ₹46,250 was not to be adjusted against the compensation.</li>
          </ul>
        </section>

        <section>
          <span className="ndm-label">Final decision</span>
          <h2>Writ petition allowed</h2>
          <p>The High Court allowed Writ-C No. 9320 of 2025 and:</p>
          <ul className="ndm-directions">
            <li>Quashed the Railways' orders dated 30 April 2025 and 30 May 2025.</li>
            <li>Directed payment of ₹26,70,000 within four weeks.</li>
            <li>Granted interest at 6% per annum in the manner set out above.</li>
            <li>Directed that the earlier ex-gratia payment of ₹46,250 should not be deducted.</li>
          </ul>
          <p>The petitioner's request for appointment in the Railways was rejected. The Court granted liberty to apply under any applicable recruitment scheme for Persons with Disabilities, subject to eligibility. Public employment remains governed by constitutional requirements, including Articles 14 and 16.</p>
        </section>

        <section>
          <span className="ndm-label">Precedents</span>
          <h2>Important judgments referred to</h2>
          <div className="ndm-table-wrap"><table className="ndm-table"><thead><tr><th>Case</th><th>Citation</th><th>Legal principle</th></tr></thead><tbody>
            {precedents.map(([name, citation, principle]) => <tr key={name}><td><em>{name}</em></td><td>{citation}</td><td>{principle}</td></tr>)}
          </tbody></table></div>
        </section>

        <section>
          <span className="ndm-label">Why this judgment matters</span>
          <h2>Legal significance and practical lessons</h2>
          <div className="ndm-lessons">
            <div><FaCheckCircle /><div><h3>Constitutional remedies can provide meaningful relief</h3><p>Article 226 may be available where a State instrumentality's conduct infringes fundamental rights and the circumstances justify writ compensation.</p></div></div>
            <div><FaCheckCircle /><div><h3>Public infrastructure carries public responsibility</h3><p>Safety equipment maintained by public authorities must be kept in proper working condition. Failure can have serious consequences for people using public roads and crossings.</p></div></div>
            <div><FaCheckCircle /><div><h3>Disability assessment must be realistic</h3><p>Compensation for loss of earning capacity should consider how the injury affects the individual's actual occupation and future work prospects.</p></div></div>
            <div><FaCheckCircle /><div><h3>Ex-gratia and damages are distinct</h3><p>A welfare payment should not be assumed to extinguish a separate legal claim for compensation arising from negligence.</p></div></div>
          </div>
        </section>

        <section>
          <span className="ndm-label">Newspaper coverage and sources</span>
          <h2>Reports and primary legal materials</h2>
          <p>The following newspaper articles reported on the judgment. They are included as secondary sources for readers who wish to compare media coverage with the judicial record.</p>
          <div className="ndm-sources">{sources.map((source) => <a key={source.url} href={source.url} target="_blank" rel="noopener noreferrer"><FaNewspaper /><span><strong>{source.name}</strong><small>{source.note}</small></span><FaExternalLinkAlt className="ndm-external" /></a>)}</div>
        </section>

        <section className="ndm-conclusion">
          <span className="ndm-label">Conclusion</span>
          <h2>Accountability for failure of public safety infrastructure</h2>
          <p><em>Nidhi Devi Mishra v. Union of India</em> is a significant decision on constitutional accountability, railway negligence and compensation for permanent disability. It demonstrates that the right to life under Article 21 can require meaningful protection where a State instrumentality's negligence causes serious injury.</p>
          <p>The central takeaway is that a public authority entrusted with maintaining public safety infrastructure must accept legal accountability when negligence in performing that duty causes serious harm. A nominal ex-gratia payment cannot, by itself, replace just compensation where the law recognises a separate entitlement.</p>
        </section>
        <div className="ndm-disclaimer">Sanhita360 publishes this case study for legal education and general information. It is not legal advice. Please read the complete judgment and verify the applicable law before relying on this summary in any proceeding.</div>
        <Link to="/#case-studies" className="ndm-back-bottom"><FaArrowLeft /> Back to all case studies</Link>
      </article>
    </main>
    <Footer />
    <style>{`
      .ndm-case{color:#172033;background:#fff;min-height:100vh}.ndm-wrap{width:min(100% - 36px,1080px);margin:0 auto}.ndm-hero{background:linear-gradient(135deg,#101d36,#173e67);color:#fff;padding:54px 0 58px}.ndm-back{display:inline-flex;align-items:center;gap:8px;color:#dbeafe;text-decoration:none;font-weight:700;margin-bottom:28px}.ndm-kicker{display:flex;align-items:center;gap:9px;color:#93c5fd;font-size:13px;font-weight:800;letter-spacing:.08em;text-transform:uppercase}.ndm-hero h1{font-size:clamp(32px,5vw,48px);line-height:1.14;max-width:900px;margin:18px 0}.ndm-lead{font-size:18px;line-height:1.7;color:#dbeafe;max-width:820px}.ndm-facts{display:flex;flex-wrap:wrap;gap:10px;margin-top:28px}.ndm-facts span{border:1px solid #55708f;border-radius:8px;padding:9px 12px;font-size:13px;color:#eff6ff}.ndm-article{padding:38px 0 70px;font-size:16px;line-height:1.8}.ndm-article section{margin:42px 0}.ndm-article h2{font-size:clamp(25px,3vw,32px);line-height:1.25;color:#10243f;margin:8px 0 18px}.ndm-article h3{font-size:20px;color:#173e67;margin:25px 0 8px}.ndm-article p{color:#475569;margin:12px 0}.ndm-label{color:#2563eb;text-transform:uppercase;font-size:12px;font-weight:900;letter-spacing:.09em}.ndm-notice{display:flex;gap:14px;padding:18px;border:1px solid #bfdbfe;background:#eff6ff;border-radius:12px;color:#1d4ed8}.ndm-notice p{margin:0;color:#1e3a8a}.ndm-notice svg{flex-shrink:0;margin-top:5px}.ndm-timeline{display:grid;gap:16px}.ndm-timeline>div{padding:20px;border-left:4px solid #2563eb;background:#f8fafc;border-radius:0 10px 10px 0}.ndm-timeline strong{color:#10243f}.ndm-timeline p{margin-bottom:0}.ndm-issues li,.ndm-article li{margin:9px 0;color:#475569}.ndm-table-wrap{overflow-x:auto;margin:18px 0}.ndm-table{width:100%;border-collapse:collapse;font-size:14px;line-height:1.55}.ndm-table th{background:#132b4b;color:#fff;text-align:left}.ndm-table th,.ndm-table td{padding:12px 14px;border:1px solid #dbe3ed;vertical-align:top}.ndm-table tbody tr:nth-child(even){background:#f8fafc}.ndm-award{display:flex;gap:16px;align-items:flex-start;background:#eff6ff;border:1px solid #bfdbfe;border-radius:12px;padding:20px;margin:22px 0;color:#1d4ed8}.ndm-award>svg{font-size:25px;flex-shrink:0;margin-top:3px}.ndm-award strong{font-size:21px;color:#12345a}.ndm-award p{margin:5px 0 0;color:#334155}.ndm-lessons{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}.ndm-lessons>div{display:flex;gap:12px;padding:18px;border:1px solid #dbe3ed;border-radius:12px}.ndm-lessons svg{color:#16a34a;flex-shrink:0;margin-top:5px}.ndm-lessons h3{margin:0 0 5px;font-size:17px}.ndm-lessons p{margin:0;font-size:14px}.ndm-sources{display:grid;gap:12px}.ndm-sources a{display:flex;align-items:center;gap:14px;padding:16px;border:1px solid #dbe3ed;border-radius:10px;text-decoration:none;color:#173e67}.ndm-sources a>svg:first-child{font-size:20px;color:#2563eb;flex-shrink:0}.ndm-sources a span{display:grid;gap:3px;flex:1}.ndm-sources small{color:#64748b;line-height:1.5}.ndm-external{font-size:13px;color:#64748b}.ndm-sources a:hover{border-color:#60a5fa;background:#f8fbff}.ndm-conclusion{padding:24px;border-radius:14px;background:#f8fafc;border:1px solid #dbe3ed}.ndm-disclaimer{padding:16px;border-top:1px solid #e2e8f0;color:#64748b;font-size:13px}.ndm-back-bottom{display:inline-flex;gap:9px;align-items:center;margin-top:20px;color:#2563eb;text-decoration:none;font-weight:800}@media(max-width:700px){.ndm-hero{padding:38px 0}.ndm-wrap{width:min(100% - 28px,1080px)}.ndm-article{font-size:15px}.ndm-lessons{grid-template-columns:1fr}.ndm-facts{display:grid}.ndm-table{font-size:12px}.ndm-table th,.ndm-table td{padding:9px}.ndm-award strong{font-size:18px}}
    `}</style>
  </>;
}
