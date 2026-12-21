import { FaArrowLeft, FaExternalLinkAlt, FaGavel, FaNewspaper, FaShieldAlt } from "react-icons/fa";
import { Link } from "react-router-dom";
import Header from "../../home/components/Header";
import Footer from "../../home/components/Footer";
import SEO from "../../../shared/seo/SEO";

const sources = [
  { name: "Karnataka High Court — signed order (30 November 2026)", url: "https://www.livelaw.in/pdf_upload/2026/12/04/1-sangeetha-715760.pdf", note: "Primary source: NC 2026:KHC:66484, W.P. No. 34426/2024 c/w W.P. No. 30622/2025; complete court order." },
  { name: "LiveLaw — 4 December 2026", url: "https://www.livelaw.in/amp/high-court/karnataka-high-court/karnataka-high-court-upholds-cancellation-gift-deed-561205", note: "Independent legal-news report with the Court's key observations and statutory context." },
  { name: "The Times of India — 6 December 2026", url: "https://timesofindia.indiatimes.com/city/bengaluru/karnataka-woman-gifts-3-flats-worth-rs-45-lakh-each-to-daughters-hc-cancels-deeds-after-they-fail-to-maintain-her-rejects-argument-that-her-rs-40000-monthly-pension-makes-their-support-unnecessary/articleshow/136495366.cms", note: "News report summarising the facts, arguments, settlement proposals and outcome." },
  { name: "Mirror Now — 6 December 2026", url: "https://www.mirrornow.in/bengaluru-news/karnataka-high-court-ruling-parental-maintenance-gift-deeds-article-156622211", note: "Additional broadcast-news coverage of the High Court decision." },
  { name: "24Law — case report", url: "https://24law.in/story/senior-citizen-s-pension-does-not-exempt-children-from-maintaining-parent-after-receiving-gifted", note: "Legal case summary with cause title, case number and appearances; use the signed order as the controlling source." },
  { name: "LawLens — judgment text", url: "https://lawlens.in/doc/2558b97e-1431-41d1-b648-4cd828fa5b7f", note: "Searchable copy of the Sangeetha Singh N judgment." },
  { name: "LawSathi — judgment text", url: "https://research.lawsathi.in/karnataka-high-court/2026/wp-34426-2024-sangeetha-singh-state-karnataka-KAHC010735832024/", note: "Searchable judgment text and case metadata." }
];

export default function SeniorCitizenGiftDeedMaintenanceCaseStudyPage() {
  return <>
    <SEO title="Karnataka High Court: Gift Deeds Cancelled for Failure to Maintain Mother | Sanhita360" description="Sangeetha Singh N v State of Karnataka, NC 2026:KHC:66484: Karnataka High Court upholds cancellation of gift deeds under Section 23 of the Senior Citizens Act despite the mother's ₹40,000 pension." image="/images/case-study/mother-gifts-flats-to-her-daughters.jpeg?v=20261221" />
    <Header />
    <main className="pnb-case">
      <header className="pnb-hero"><div className="pnb-wrap">
        <Link className="pnb-back" to="/#case-studies"><FaArrowLeft /> Back to Case Studies</Link>
        <div className="pnb-kicker"><FaGavel /> Senior Citizens · Gift Deed · Maintenance</div>
        <h1>Mother Gifts Flats Worth ₹45 Lakh Each: Karnataka High Court Upholds Cancellation After Daughters Fail to Maintain Her</h1>
        <img className="pnb-case-thumbnail" src="/images/case-study/mother-gifts-flats-to-her-daughters.jpeg" alt="Karnataka High Court senior citizen gift deed cancellation case study — mother gifts three flats worth ₹45 lakh each" loading="eager" />
        <p className="pnb-lead">The Karnataka High Court held that a parent’s monthly pension does not, by itself, release children who have received property by gift from their responsibility to maintain the parent. The Court upheld the Senior Citizens Tribunal’s decision cancelling the gift transfers in this case.</p>
        <div className="pnb-facts">
          <span><b>Court:</b> Karnataka High Court, Bengaluru</span>
          <span><b>Decision:</b> 30 November 2026</span>
          <span><b>Judge:</b> Justice Suraj Govindaraj</span>
          <span><b>Case:</b> W.P. No. 34426/2024 c/w W.P. No. 30622/2025</span>
          <span><b>Neutral citation:</b> NC: 2026:KHC:66484</span>
          <span><b>CNR:</b> KAHC010735832024</span>
        </div>
      </div></header>
      <article className="pnb-wrap pnb-article">
        <div className="pnb-notice"><FaShieldAlt /><p><b>Primary-source note:</b> The signed High Court order has been located and is linked below. This article is based principally on that order, not merely on the newspaper headline. Allegations made by the parties are identified as allegations; the Court’s findings and final order are separately described.</p></div>

        <section><label>Case background</label><h2>Property transferred to children on the expectation of care</h2>
          <p>The dispute concerned Pushpa Bai, a retired government employee aged about 63–65 years, and property she had acquired under a family partition deed dated 19 August 2017. The High Court recorded that she executed gift deeds in favour of her children, including daughters Shobha, Bhavya and Sangeetha. The gift deeds concerning the three apartments in issue were executed on 4 and 5 June 2020. Each apartment was valued at approximately ₹45 lakh at the time of the gifts.</p>
          <p>The judgment also records that gift deeds had been made in favour of another daughter, Swapna, and son Santhosh. Those two siblings subsequently sold their apartments. The present High Court proceedings, however, concerned the challenge by Sangeetha and Shobha to the Senior Citizens Tribunal’s order relating to the apartments still held by the relevant donees.</p>
        </section>

        <section><label>Mother’s complaint</label><h2>Alleged neglect and harassment after the gifts</h2>
          <p>Pushpa Bai approached the Assistant Commissioner-cum-Senior Citizens Tribunal under Sections 4, 5 and 23 of the Maintenance and Welfare of Parents and Senior Citizens Act, 2007. She alleged that after receiving the properties, her daughters stopped looking after her and subjected her to harassment. The judgment records police complaints dated 11 and 12 December 2023 and a complaint to the Elders Helpline (1090) on 14 December 2023.</p>
          <p>The mother was also caring for another daughter, Bhavya, who was physically disabled and unmarried. Her case was that the transfers had left her without property-based security and that her pension was insufficient to meet her own day-to-day and medical expenses as well as the needs of the daughter under her care.</p>
          <p>On 7 November 2024, the Senior Citizens Tribunal allowed the mother’s application and cancelled the gift deeds. Sangeetha and Shobha then approached the High Court under Articles 226 and 227 of the Constitution, seeking to set aside that Tribunal order.</p>
        </section>

        <section><label>Arguments before the High Court</label><h2>Daughters relied on pension and alleged unequal treatment</h2>
          <p>The petitioners argued that their mother was receiving a monthly pension of ₹40,000 and therefore did not need their financial assistance. They also said that they were housewives without independent sources of income and should not be directed to pay maintenance.</p>
          <p>They further contended that the mother had acted discriminatorily by proceeding against them while not pursuing cancellation proceedings concerning the gifts to Swapna and Santhosh, who had sold their apartments. They also questioned the circumstances in which the complaint had been initiated.</p>
          <p>For the mother, counsel submitted that the apartments had been gifted in the expectation that the children would look after her and her physically disabled daughter. After the gifts, the daughters allegedly stopped providing care and harassment led to police complaints. The mother’s counsel argued that the transfers had deprived her of security and that the Tribunal’s decision required no interference.</p>
        </section>

        <section><label>Statutory framework</label><h2>Sections 4, 5 and 23 of the 2007 Act</h2>
          <h3>Section 4 — Maintenance of parents and senior citizens</h3>
          <p>Section 4 provides for maintenance where a senior citizen, including a parent, is unable to maintain herself from her own earnings or property. The obligation of children extends to meeting the parent’s needs so that the parent may lead a normal life. The Court reproduced and considered this provision in its order.</p>
          <h3>Section 5 — Application for maintenance</h3>
          <p>Section 5 sets out who may apply for maintenance and the Tribunal’s procedure, including the opportunity of hearing and inquiry. It also provides for interim maintenance during the proceeding.</p>
          <h3>Section 23 — Transfer of property to be void in certain circumstances</h3>
          <p>Section 23(1) applies where a senior citizen transfers property by gift or otherwise subject to the condition that the transferee will provide basic amenities and basic physical needs, and the transferee refuses or fails to provide them. At the transferor’s option, the Tribunal may declare the transfer void.</p>
          <p>The Court explained that Section 23 concerns cancellation of a transfer made by a senior citizen where the transferee fails to take care of the senior citizen. The statutory condition attached to the transfer and the failure to provide the promised basic amenities and physical needs are central to the provision.</p>
        </section>

        <section><label>High Court’s reasoning</label><h2>Pension did not erase the obligation arising from the gifts</h2>
          <p>The Court rejected the argument that the mother’s ₹40,000 monthly pension relieved the daughters of their responsibility. It held that the fact that the mother received a pension and that the daughters were housewives was not relevant to the obligation arising in the circumstances of the gifts. Each daughter had received an apartment and was required to maintain the mother.</p>
          <blockquote>“Merely because the mother is receiving a pension would not absolve the responsibility of the daughters in maintaining the mother.”</blockquote>
          <p>The Court also noted that the daughters had not produced material showing that they were looking after their mother. Their position was that they did not need to do so because she received a pension. The Court concluded that they had neither looked after her nor intended to do so, while seeking to retain the apartments gifted to them.</p>
          <h3>Why proceedings were not pursued against the other two siblings</h3>
          <p>The Court rejected the discrimination argument. It reasoned that Section 23 proceedings under consideration could be maintained against the persons who had received and continued to hold the gifts. Swapna and Santhosh had already sold their gifted apartments to third parties; proceedings under Section 23 could not be maintained against those third-party purchasers in the circumstances recorded by the Court. The mother was therefore not at fault for proceeding against the donees who still held the apartments.</p>
          <h3>Care of the physically disabled daughter</h3>
          <p>The Court took account of the mother’s age and the fact that she was also caring for a physically disabled daughter. It observed that none of the other siblings had come forward to look after either the mother or that daughter. These circumstances had been considered by the Tribunal and did not warrant High Court interference.</p>
        </section>

        <section><label>Settlement attempts</label><h2>₹7.5 lakh and ₹10 lakh proposals rejected; ₹20 lakh offer did not materialise</h2>
          <p>During the writ proceedings, settlement proposals were placed before the Court. A proposal of ₹7.5 lakh in full and final settlement was rejected after the Court considered the mother’s circumstances and exercised its <i>parens patriae</i> jurisdiction. A later proposal of ₹10 lakh was also rejected. The Court recorded that the mother stated she had liabilities and that she broke down in tears while explaining that she had been left without property and without care from her children.</p>
          <p>On 8 September 2026, an offer of ₹20 lakh was made and was agreeable to the mother. However, when the matter was taken up on 29 September 2026, the petitioners stated that they could not arrange that amount. The matter therefore proceeded to decision.</p>
        </section>

        <section><label>Final decision</label><h2>Both writ petitions dismissed; Tribunal’s cancellation order left undisturbed</h2>
          <p>Justice Suraj Govindaraj found no reason to interfere with the Senior Citizens Tribunal’s order dated 7 November 2024. Both writ petitions were dismissed. The effect was that the Tribunal’s cancellation of the gift deeds remained in force.</p>
          <p>The Court also reserved liberty to Pushpa Bai to initiate appropriate maintenance proceedings against Swapna and Santhosh, if so advised, notwithstanding that they had sold their gifted apartments.</p>
          <div className="pnb-table-wrap"><table><thead><tr><th>Issue</th><th>High Court’s conclusion</th></tr></thead><tbody>
            <tr><td>Mother’s ₹40,000 pension</td><td>Did not absolve the donee daughters of the responsibility to maintain her.</td></tr>
            <tr><td>Alleged discrimination</td><td>Section 23 proceedings could be pursued against the donees still holding the gifted apartments; the other two had sold theirs to third parties.</td></tr>
            <tr><td>Failure to show care</td><td>The petitioners produced no material showing that they were looking after their mother.</td></tr>
            <tr><td>Result</td><td>W.P. No. 34426/2024 and W.P. No. 30622/2025 dismissed.</td></tr>
          </tbody></table></div>
        </section>

        <section><label>Legal significance</label><h2>What senior citizens and families should understand</h2>
          <ul>
            <li><b>Conditions attached to a gift matter:</b> Where a property transfer is made subject to the transferee providing basic amenities and physical needs, Section 23 may provide a remedy if that condition is not fulfilled.</li>
            <li><b>Document the arrangement:</b> A gift deed should clearly record any maintenance or care obligations intended to be a condition of the transfer. The statutory test must be assessed against the deed and evidence.</li>
            <li><b>Keep evidence of neglect:</b> Relevant records may include written communications, medical and expense records, complaints, witness material and other evidence showing the circumstances after the transfer.</li>
            <li><b>Pension is not an automatic defence:</b> This judgment rejects the proposition that a parent’s pension, by itself, absolves children who received gifted property from the responsibility identified by the Court.</li>
            <li><b>Third-party transfers raise different issues:</b> The Court’s reasoning on the siblings who had sold their apartments was tied to the limits of Section 23 proceedings against third-party purchasers. It did not decide that all later purchasers are automatically protected in every factual situation.</li>
          </ul>
          <p><b>Important qualification:</b> This decision does not mean every gift made by a parent can automatically be cancelled whenever family relations deteriorate. Section 23 requires examination of the transfer, the condition attached to it, the alleged failure to provide basic amenities and physical needs, and the evidence before the Tribunal.</p>
        </section>

        <section><label>Case citation</label><h2>Sangeetha Singh N. v. State of Karnataka &amp; Others</h2>
          <p><b>Neutral citation:</b> NC: 2026:KHC:66484</p>
          <p><b>Proceedings:</b> W.P. No. 34426 of 2024 (GM-RES) c/w W.P. No. 30622 of 2025 (GM-RES)</p>
          <p><b>CNR:</b> KAHC010735832024</p>
          <p><b>Decision date:</b> 30 November 2026</p>
          <p><b>Coram:</b> Justice Suraj Govindaraj</p>
          <p><b>Tribunal proceeding:</b> MSC/CR/14/2024; order dated 7 November 2024</p>
        </section>

        <section className="pnb-sources"><label>News and legal references</label><h2>Reports and original judgment</h2>
          <p>The judgment is the primary authority. Newspaper and legal-news reports are secondary sources and may summarise rather than reproduce the full reasoning.</p>
          <ul>{sources.map((source) => <li key={source.url}><a href={source.url} target="_blank" rel="noopener noreferrer">{source.name} <FaExternalLinkAlt /></a><p>{source.note}</p></li>)}</ul>
        </section>
        <div className="pnb-notice"><FaNewspaper /><p><b>Editorial note:</b> This case study is for legal education and public awareness. It is not legal advice. Readers should consult the signed judgment and the applicable statutory text before relying on the decision in a legal proceeding.</p></div>
      </article>
    </main>
    <Footer />
    <style>{`
      .pnb-case{background:#f8fafc;color:#172033;min-height:60vh}
      .pnb-wrap{width:min(1100px,calc(100% - 36px));margin:0 auto}
      .pnb-hero{padding:42px 0 48px;background:linear-gradient(135deg,#101f43,#163d69);color:#fff}
      .pnb-back{display:inline-flex;gap:9px;align-items:center;color:#dbeafe;text-decoration:none;font-weight:700;margin-bottom:25px}
      .pnb-kicker{display:flex;gap:9px;align-items:center;color:#facc15;font-weight:800;text-transform:uppercase;letter-spacing:.07em;font-size:13px}
      .pnb-hero h1{font-size:clamp(30px,4.5vw,48px);line-height:1.13;max-width:950px;margin:18px 0}
      .pnb-lead{font-size:18px;line-height:1.7;color:#e2e8f0;max-width:900px}
      .pnb-case-thumbnail{display:block;width:100%;max-width:960px;height:auto;aspect-ratio:16/9;object-fit:cover;border-radius:14px;margin:22px 0 24px;border:1px solid #ffffff35;box-shadow:0 14px 36px #02061755}
      .pnb-facts{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin-top:28px}
      .pnb-facts span{padding:12px 15px;background:#ffffff14;border:1px solid #ffffff30;border-radius:9px}
      .pnb-article{padding:36px 0 70px}
      .pnb-article section{background:#fff;border:1px solid #e2e8f0;border-radius:14px;padding:26px 30px;margin:22px 0;box-shadow:0 6px 20px #0f172a08}
      .pnb-article section label{font-size:12px;font-weight:900;letter-spacing:.09em;text-transform:uppercase;color:#2563eb}
      .pnb-article h2{font-size:clamp(23px,3vw,30px);line-height:1.25;color:#10264a;margin:9px 0 18px}
      .pnb-article h3{font-size:19px;color:#183b68;margin:22px 0 8px}
      .pnb-article p,.pnb-article li{font-size:16px;line-height:1.8;color:#334155}
      .pnb-article ul{padding-left:23px}
      .pnb-article blockquote{margin:20px 0;padding:18px 22px;border-left:5px solid #d4a017;background:#fffbeb;color:#172033;font-size:19px;line-height:1.7;font-weight:700}
      .pnb-notice{display:flex;gap:15px;align-items:flex-start;background:#eff6ff;border:1px solid #bfdbfe;border-radius:12px;padding:17px 20px;margin:20px 0;color:#1e40af}
      .pnb-notice>svg{flex-shrink:0;margin-top:5px}
      .pnb-notice p{margin:0;color:#1e3a8a}
      .pnb-table-wrap{overflow-x:auto;margin:20px 0}
      .pnb-table-wrap table{width:100%;border-collapse:collapse;min-width:500px}
      .pnb-table-wrap th,.pnb-table-wrap td{padding:13px 15px;border:1px solid #dbe3ee;text-align:left;vertical-align:top;line-height:1.6}
      .pnb-table-wrap th{background:#eff6ff;color:#163b69}
      .pnb-sources ul{list-style:none;padding:0}
      .pnb-sources li{padding:14px 0;border-bottom:1px solid #e2e8f0}
      .pnb-sources li a{display:inline-flex;align-items:center;gap:8px;color:#1d4ed8;font-weight:800;text-decoration:none}
      .pnb-sources li p{margin:5px 0 0;font-size:14px;color:#64748b}
      @media(max-width:650px){.pnb-facts{grid-template-columns:1fr}.pnb-article section{padding:21px 18px}.pnb-hero{padding:30px 0}.pnb-lead{font-size:16px}}
    `}</style>
  </>;
}
