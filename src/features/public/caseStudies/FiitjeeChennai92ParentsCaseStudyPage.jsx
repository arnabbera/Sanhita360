import { FaArrowLeft, FaExternalLinkAlt, FaGavel, FaNewspaper, FaShieldAlt } from "react-icons/fa";
import { Link } from "react-router-dom";
import Header from "../../home/components/Header";
import Footer from "../../home/components/Footer";
import SEO from "../../../shared/seo/SEO";

const sources = [
  {name:"The Times of India — 24 December 2026",url:"https://timesofindia.indiatimes.com/city/chennai/chennai-parents-paid-rs-1-lakh-each-as-caution-deposits-for-a-two-year-engineering-entrance-course-fiitjee-stopped-coaching-in-the-final-phase-consumer-commission-directs-rs-92-lakh-refunds-with-12-interest/articleshow/136973913.cms",note:"Original report supplied for this case study; describes the five common complaints, 92 parents, refund direction and the Commission's reasoning."},
  {name:"Outlook India — 24 December 2026",url:"https://www.outlookindia.com/national/fiitjee-ordered-to-refund-92-lakh-to-chennai-parents-as-legal-troubles-mount-heres-what-happened-i",note:"Additional reporting on the Chennai order and wider allegations being investigated; ED allegations are separately identified and are not findings in this consumer case."},
  {name:"LiveMint — 24 December 2026",url:"https://www.livemint.com/news/india/fiitjee-in-fresh-trouble-parents-win-92-lakh-refund-case-against-coaching-institute-here-s-what-happened/amp-11798093738591.html",note:"Independent report on the ₹92 lakh refund direction and broader FIITJEE background."},
  {name:"Jagran — 24 December 2026",url:"https://www.jagran.com/news/national-fiitjee-chennai-ordered-to-refund-92-lakh-to-92-parents-consumer-commission-crackdown-40479245.html",note:"Hindi-language coverage of the common order, including the refusal of a separate coaching-fee refund claim."},
  {name:"The Chenab Times — 23 December 2026",url:"https://thechenabtimes.com/2026/12/23/fiitjee-chennai-told-to-refund-rs-92-lakh-to-92-parents-for-halting-coaching/",note:"Additional report of the deposit refund order."},
  {name:"NYOOOZ — 23 December 2026",url:"https://www.nyoooz.com/chennai/consumer-commission-orders-fiitjee-to-repay-92-chennai-2026-12-23",note:"Short summary of the consumer commission's direction."},
  {name:"India News Live — 23 December 2026",url:"https://www.allpress.in/article/66afa943bf9c.html",note:"Archived/syndicated version credited to The Times of India; not treated as independent confirmation."},
  {name:"Sanhita360 — FIITJEE Hyderabad coaching-fee refund case study",url:"https://www.sanhita360.com/case-studies/fiitjee-coaching-fee-refund-faculty-exit",note:"Earlier, separate reported Ranga Reddy consumer dispute involving advance fees for unavailed Classes 11–12 coaching; not the Chennai 92-parent matter."},
  {name:"DT Next — 13 March 2026",url:"https://www.dtnext.in/news/chennai/unfair-trade-practice-consumer-body-asks-fiitjee-to-refund-chennai-student-rs-3-lakh",note:"Separate Chennai case in which a consumer commission directed refund to a student who had not attended the proposed integrated programme."},
  {name:"The Times of India — Hyderabad FIITJEE refund case, 4 December 2026",url:"https://timesofindia.indiatimes.com/city/hyderabad/hyderabad-man-pays-rs-3-25-lakh-to-fiitjee-for-sons-classes-11-and-12-coaching-cancels-admission-after-assured-faculty-leave-to-start-rival-institute-consumer-panel-orders-rs-3-25-lakh-refund-with-12-interest-and-rs-35000-compensation/articleshow/136438356.cms",note:"Separate Ranga Reddy Commission report concerning faculty assurances and fees for unavailed coaching."},
  {name:"The Times of India — Gurgaon no-refund clause case",url:"https://timesofindia.indiatimes.com/city/gurgaon/forum-asks-fitjee-to-give-back-student-rs-1-2l-fee-says-no-refund-clause-arbitrary/articleshow/132486333.cms",note:"Earlier reported consumer dispute concerning an allegedly arbitrary no-refund clause in a coaching agreement."},
];

export default function FiitjeeChennai92ParentsCaseStudyPage(){
 return <>
  <SEO title="FIITJEE Ordered to Refund ₹92 Lakh to 92 Chennai Parents with 12% Interest | Sanhita360 Case Study" description="Case study of the Chennai North District Consumer Commission's reported direction to FIITJEE to refund ₹92 lakh in caution deposits to 92 parents, with 12% annual interest, compensation and costs after coaching stopped." image="/images/case-study/hyderabad-man-pays-rs-3-25-lakh-to-fiitjee.jpeg?v=20261224?v=20261224" />
  <Header/>
  <main className="f92-case">
   <header className="f92-hero"><div className="f92-wrap">
    <Link className="f92-back" to="/case-studies"><FaArrowLeft/> Back to Case Studies</Link>
    <div className="f92-kicker"><FaGavel/> Consumer Protection · Case Study</div>
    <h1>FIITJEE Ordered to Refund ₹92 Lakh to 92 Chennai Parents with 12% Interest After Coaching Stopped</h1>
    <img className="f92-thumb" src="/images/case-study/hyderabad-man-pays-rs-3-25-lakh-to-fiitjee.jpeg?v=20261224" alt="Illustrative FIITJEE coaching consumer dispute image" loading="eager"/><p className="f92-image-note">Illustrative image from a separate FIITJEE consumer dispute; not a photograph of the Chennai complainants or the Commission proceedings.</p>
    <p className="f92-lead">A consumer commission in Chennai reportedly directed FIITJEE Limited to refund ₹1 lakh each to 92 parents who had paid caution deposits for a two-year integrated engineering entrance coaching programme. The direction followed the discontinuation of coaching during the programme's final phase.</p>
    <div className="f92-facts">
     <span><b>Forum:</b> Chennai North District Consumer Disputes Redressal Commission</span>
     <span><b>Common order:</b> 16 November 2026 (as reported)</span>
     <span><b>Parents:</b> 92 complainants</span>
     <span><b>Deposit:</b> ₹1 lakh per parent</span>
     <span><b>Aggregate refund:</b> ₹92 lakh</span>
    </div>
   </div></header>
   <article className="f92-wrap f92-article">
    <div className="f92-notice"><FaShieldAlt/><p><b>Verification note:</b> The signed common order and individual complaint numbers were not located in the publicly accessible material consulted. This case study therefore attributes facts and findings to the cited news reports. It does not reproduce the media report as if it were a certified judicial order. The Times of India report says the Commission disposed of five complaints by a common order and directed refunds to 92 parents; the precise procedural grouping should be confirmed from the original order.</p></div>

    <section><label>Background</label><h2>Two-year integrated engineering entrance coaching programme</h2>
     <p>According to the report published by The Times of India on 24 December 2026, students enrolled in the 2023–25 integrated engineering entrance coaching programme conducted by FIITJEE's Kilpauk centre in collaboration with Chennai Public School, Anna Nagar West Extension. The classes were conducted on the school's premises.</p>
     <p>The parents had each paid ₹1 lakh as a caution deposit in connection with the programme. The total deposit amount involved in the reported complaints was ₹92 lakh for 92 parents.</p>
    </section>
    <section><label>Discontinuation of service</label><h2>Coaching reportedly stopped during the final phase</h2>
     <p>The central grievance was that FIITJEE discontinued coaching at the Kilpauk centre during the final phase of the two-year programme. The students were left without the coaching services expected under the integrated arrangement, at a particularly important stage of their engineering entrance examination preparation.</p>
     <p>The case is not merely about a request to withdraw from a running course. The reported complaint concerns the discontinuation of the coaching programme by the service provider and the resulting failure to return caution deposits.</p>
    </section>
    <section><label>Defence reported</label><h2>FIITJEE relied on the freezing of bank accounts</h2>
     <p>FIITJEE reportedly stated that its bank accounts had been frozen by Uttar Pradesh Police in connection with a pending investigation. It argued that the restrictions had paralysed banking operations nationally and prevented it from processing refunds. The report states that post-dated cheques had been issued in the expectation that the restrictions would be lifted, but the refunds were not completed.</p>
     <p>The Commission reportedly rejected the contention that external legal restraints absolved the service provider of liability for deficiency in service. The reported reasoning is that a provider's obligation to consumers cannot simply be treated as discharged because its banking operations have been affected by an external investigation.</p>
    </section>
    <section><label>Issues before the Commission</label><h2>Consumer questions arising from the reported dispute</h2>
     <ol>
      <li>Whether discontinuation of the promised coaching programme during its final phase amounted to deficiency in service.</li>
      <li>Whether the caution deposits should be refunded when the programme was not completed as represented to the parents.</li>
      <li>Whether the freezing of the institute's bank accounts was a sufficient legal answer to the parents' refund claims.</li>
      <li>Whether interest, compensation and litigation costs were justified on the facts of the complaints.</li>
      <li>Whether the parents could also recover the separate coaching-fee amounts claimed by some complainants despite students having received a substantial part of the programme.</li>
     </ol>
    </section>
    <section><label>Reported decision</label><h2>₹92 lakh refund with 12% annual interest</h2>
     <p>The Times of India reported that the Chennai North District Consumer Disputes Redressal Commission, comprising President D. Gopinath and Member Kavitha Kannan, disposed of five complaints through a common order dated 16 November 2026. The Commission directed FIITJEE to refund ₹1 lakh to each of the 92 parents, with interest at 12% per annum from the respective dates on which the complaints were filed.</p>
     <div className="f92-table-wrap"><table><thead><tr><th>Relief reported</th><th>Direction</th></tr></thead><tbody>
      <tr><td>Refund of caution deposits</td><td>₹1,00,000 to each parent; aggregate ₹92,00,000 for 92 parents</td></tr>
      <tr><td>Interest</td><td>12% per annum from the respective complaint dates</td></tr>
      <tr><td>Compensation</td><td>₹20,000 in each complaint</td></tr>
      <tr><td>Litigation costs</td><td>₹5,000 in each complaint</td></tr>
      <tr><td>Compliance period</td><td>Within 45 days of receiving the order</td></tr>
     </tbody></table></div>
     <p><b>Important distinction:</b> The reported aggregate of ₹92 lakh represents the principal caution-deposit refunds. Interest, compensation and litigation costs are additional. The news report states that interest is calculated from the filing date of each respective complaint, not from one common date.</p>
    </section>
    <section><label>Partial rejection of another claim</label><h2>₹4.84 lakh coaching-fee claim by 10 parents was rejected</h2>
     <p>The report separately states that 10 parents sought a refund of ₹4.84 lakh towards three months of coaching fees. The Commission rejected this part of the claim, observing that students had benefited from a substantial portion of the programme.</p>
     <p>This distinction is important. The reported order did not treat every payment or every refund demand in the same way. It directed return of the caution deposits in the 92-parent complaints, while declining the separate coaching-fee claim where a substantial part of the coaching had already been received.</p>
    </section>
    <section><label>Consumer law analysis</label><h2>Deficiency in service under the Consumer Protection Act, 2019</h2>
     <p>Section 2(11) of the Consumer Protection Act, 2019 defines “deficiency” to include a fault, imperfection, shortcoming or inadequacy in the quality, nature or manner of performance required under law or undertaken pursuant to a contract or otherwise in relation to a service. It also includes specified acts or omissions causing loss or injury to a consumer and deliberate withholding of relevant information.</p>
     <p>Whether discontinuing a coaching programme amounts to deficiency depends on the contract, the promised course structure, the actual services supplied, the reasons for discontinuation and the evidence in the particular complaint. The reported Chennai decision appears to have treated the failure to complete the coaching programme and the failure to return the deposits as actionable service deficiency. The exact statutory provisions and detailed findings should be checked against the signed order when available.</p>
    </section>
    <section><label>Unfair trade practice and coaching sector</label><h2>Transparency in course duration, fees and refund terms</h2>
     <p>The Consumer Protection Act, 2019 also defines unfair trade practice in Section 2(47). The Central Consumer Protection Authority's <i>Guidelines for Prevention of Misleading Advertisement in Coaching Sector, 2024</i> address misleading claims relating to course offerings, duration, faculty credentials, fees and course-exit or refund policies. These guidelines are relevant to transparency in the coaching sector, but the news report does not establish that the Commission specifically relied on each guideline in this particular order.</p>
     <p>Parents should therefore distinguish between the legal provisions that generally govern consumer services and the specific reasons actually recorded by the Commission in this case. The latter can only be confirmed from the original order.</p>
    </section>
    <section><label>Why the account-freeze defence matters</label><h2>Financial or operational difficulty does not automatically extinguish consumer liability</h2>
     <p>The reported ruling highlights the difference between the practical ability to make a payment and the legal responsibility to provide the contracted service or refund money found due. A bank-account freeze may affect the mechanics of payment, but it does not, by itself, decide whether the service provider was deficient or whether a consumer is entitled to relief.</p>
     <p>The legal consequences of a specific attachment, freeze or restraint order depend on its terms and the applicable law. This case study does not suggest that a consumer commission can override a criminal investigation or a valid freezing order. It records the reported conclusion that the account freeze did not absolve FIITJEE of its consumer-law liability.</p>
    </section>
    <section><label>Related FIITJEE consumer disputes</label><h2>A wider pattern of reported coaching-fee refund litigation</h2>
     <p>The Chennai 92-parent dispute is distinct from other FIITJEE consumer cases reported in 2026. They should not be conflated, but they provide context on recurring questions about advance fees, unavailed coaching, faculty continuity and refund clauses:</p>
     <ul>
      <li><b>Chennai — March 2026:</b> DT Next reported that the Chennai North District Consumer Commission directed a refund of over ₹3 lakh with 9% interest to a student who had not attended the proposed integrated programme.</li>
      <li><b>Hyderabad / Ranga Reddy — November 2026 order:</b> FIITJEE was reportedly directed to refund ₹3,25,057 for unavailed Classes 11–12 coaching, with 12% interest, ₹25,000 compensation and ₹10,000 litigation costs. See the <Link to="/case-studies/fiitjee-coaching-fee-refund-faculty-exit">Sanhita360 Hyderabad FIITJEE case study</Link>.</li>
      <li><b>Gurgaon:</b> The Times of India reported a separate dispute in which a no-refund clause was held arbitrary and the institute was directed to refund part of the coaching fee with interest, compensation and costs.</li>
      <li><b>Chennai — earlier common order:</b> The present report also records rejection of a separate ₹4.84 lakh claim by 10 parents for three months of coaching fees because a substantial portion of the programme had been received.</li>
     </ul>
     <p>Each dispute has its own facts, evidence, forum and operative directions. A decision in one consumer complaint does not automatically decide another parent's entitlement.</p>
    </section>
    <section><label>Practical lessons for parents</label><h2>Documents to preserve when a coaching programme is discontinued</h2>
     <ol>
      <li>Admission form, enrolment agreement and the complete fee/refund policy in force on the admission date.</li>
      <li>Receipts, bank statements, UPI records, cheque details and proof of caution-deposit payment.</li>
      <li>Brochures, advertisements and written representations about course duration, classes, faculty, centre and school tie-up.</li>
      <li>Timetables, attendance records, class-cancellation notices, emails and messages showing when teaching stopped.</li>
      <li>Written refund requests, legal notices, acknowledgements and replies from the institute.</li>
      <li>Evidence of the amount of coaching actually received and the period for which services were not supplied.</li>
      <li>Copies of complaints, case numbers, orders and proof of service in any consumer proceedings.</li>
     </ol>
    </section>
    <section><label>How a consumer complaint may be approached</label><h2>General procedural steps</h2>
     <p>A parent considering a consumer complaint should first identify the contracting service provider, the amount paid, the service promised and the exact deficiency alleged. A written refund demand with supporting documents can help establish the dispute and the date from which relief is claimed. If unresolved, a consumer complaint may be considered before the appropriate Consumer Disputes Redressal Commission, subject to the Consumer Protection Act, 2019, applicable pecuniary and territorial jurisdiction rules, limitation and procedural requirements.</p>
     <p>The National Consumer Helpline may also be used as a pre-litigation grievance channel. It is not a substitute for a binding order of a Consumer Commission.</p>
    </section>
    <section><label>All news and legal references</label><h2>Coverage and primary legal material</h2>
     <p>For transparency, the following sources are listed with their role. Multiple outlets reporting the same order are media coverage, not separate judicial authorities. Syndicated reproductions are marked as such. Related FIITJEE cases are separate proceedings.</p>
     <div className="f92-sources">{sources.map(s=><a key={s.url} href={s.url} target="_blank" rel="noopener noreferrer"><FaNewspaper/><span><b>{s.name}</b><small>{s.note}</small></span><FaExternalLinkAlt/></a>)}</div>
     <div className="f92-lawrefs">
      <p><b>Primary legal references:</b></p>
      <ul>
       <li><a href="https://www.indiacode.nic.in/bitstream/123456789/15256/1/eng201935.pdf" target="_blank" rel="noopener noreferrer">Consumer Protection Act, 2019 — India Code</a>, particularly Section 2(11) (deficiency), Section 2(47) (unfair trade practice), and the provisions governing consumer commissions and complaints.</li>
       <li><a href="https://consumeraffairs.nic.in/sites/default/files/file-uploads/latestnews/Guidelines%20for%20Prevention%20of%20Misleading%20Advertisement%20in%20Coaching%20Sector%2C%202024.pdf" target="_blank" rel="noopener noreferrer">Central Consumer Protection Authority — Guidelines for Prevention of Misleading Advertisement in Coaching Sector, 2024</a>.</li>
       <li><a href="https://consumerhelpline.gov.in/" target="_blank" rel="noopener noreferrer">National Consumer Helpline</a> — pre-litigation consumer grievance assistance.</li>
      </ul>
     </div>
     <p><b>Original order status:</b> The signed order dated 16 November 2026 was not available in the sources reviewed for this case study. The exact complaint numbers, full operative wording, statutory sections expressly applied and any subsequent appeal or compliance status remain to be independently verified.</p>
    </section>
    <section className="f92-conclusion"><label>Conclusion</label><h2>Refund liability is not erased merely by an operational disruption</h2><p>The reported Chennai decision provides an important consumer-law lesson for education and coaching services: when a provider stops the promised programme, the consumer's claim for return of deposits must be assessed on the contract, the services actually delivered and the evidence. A provider's account restrictions may explain payment difficulty, but they do not automatically extinguish legal responsibility. The Commission's separate treatment of deposits and coaching fees also shows why the evidence of services actually received matters.</p></section>
    <p className="f92-disclaimer">This case study is an educational summary based on the news reports linked above and the cited legislation. It is not a substitute for the signed Commission order or legal advice. Verify the original order and current procedural position before relying on the reported directions in any proceeding.</p>
    <Link className="f92-bottom" to="/case-studies"><FaArrowLeft/> Back to all case studies</Link>
   </article>
  </main>
  <Footer/>
  <style>{`
   .f92-case{color:#172033;background:#fff;min-height:100vh}.f92-wrap{width:min(100% - 36px,1080px);margin:0 auto}.f92-hero{background:linear-gradient(135deg,#10213b,#234b70);color:#fff;padding:48px 0 56px}.f92-back,.f92-bottom{display:inline-flex;align-items:center;gap:8px;text-decoration:none;font-weight:700}.f92-back{color:#dbeafe;margin-bottom:25px}.f92-kicker{display:flex;gap:9px;align-items:center;color:#bfdbfe;font-size:13px;font-weight:800;text-transform:uppercase;letter-spacing:.08em}.f92-hero h1{font-size:clamp(30px,5vw,46px);line-height:1.15;max-width:960px;margin:18px 0}.f92-thumb{display:block;width:100%;max-width:1000px;height:auto;aspect-ratio:16/9;object-fit:cover;border-radius:16px;margin:22px 0 24px;box-shadow:0 12px 32px rgba(0,0,0,.22)}.f92-lead{font-size:18px;line-height:1.7;max-width:880px;color:#dbeafe}.f92-facts{display:flex;flex-wrap:wrap;gap:10px;margin-top:25px}.f92-facts span{border:1px solid #5b7898;border-radius:8px;padding:9px 12px;font-size:13px;color:#eff6ff}.f92-article{padding:36px 0 70px;font-size:16px;line-height:1.8}.f92-article section{margin:40px 0}.f92-article label{color:#2563eb;text-transform:uppercase;font-size:12px;font-weight:900;letter-spacing:.09em}.f92-article h2{font-size:clamp(25px,3vw,32px);line-height:1.25;color:#10243f;margin:8px 0 16px}.f92-article p,.f92-article li{color:#475569}.f92-article a{color:#1d4ed8}.f92-notice{display:flex;gap:14px;padding:18px;border:1px solid #fcd34d;background:#fffbeb;border-radius:12px;color:#92400e}.f92-notice p{margin:0;color:#78350f}.f92-notice svg{flex-shrink:0;margin-top:5px}.f92-table-wrap{overflow-x:auto;margin:18px 0}.f92-table-wrap table{width:100%;border-collapse:collapse;font-size:14px;line-height:1.55}.f92-table-wrap th{background:#132b4b;color:#fff;text-align:left}.f92-table-wrap th,.f92-table-wrap td{padding:12px 14px;border:1px solid #dbe3ed;vertical-align:top}.f92-table-wrap tbody tr:nth-child(even){background:#f8fafc}.f92-sources{display:grid;gap:12px}.f92-sources a{display:flex;align-items:center;gap:14px;padding:15px;border:1px solid #dbe3ed;border-radius:10px;text-decoration:none;color:#173e67}.f92-sources a>svg:first-child{color:#2563eb;flex-shrink:0}.f92-sources a span{display:grid;gap:3px;flex:1}.f92-sources small{color:#64748b;line-height:1.5}.f92-sources a>svg:last-child{font-size:13px;color:#64748b}.f92-lawrefs{padding:18px;background:#f8fafc;border:1px solid #dbe3ed;border-radius:12px}.f92-conclusion{padding:24px;border-radius:14px;background:#f8fafc;border:1px solid #dbe3ed}.f92-disclaimer{padding:16px;border-top:1px solid #e2e8f0;color:#64748b;font-size:13px}.f92-bottom{margin-top:20px;color:#2563eb}@media(max-width:700px){.f92-hero{padding:36px 0}.f92-wrap{width:min(100% - 28px,1080px)}.f92-article{font-size:15px}.f92-facts{display:grid}.f92-table-wrap table{font-size:12px}.f92-table-wrap th,.f92-table-wrap td{padding:9px}}
  `}</style>
 </>;
}
