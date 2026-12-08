import { FaArrowLeft, FaExternalLinkAlt, FaGavel, FaNewspaper, FaShieldAlt } from "react-icons/fa";
import { Link } from "react-router-dom";
import Header from "../../home/components/Header";
import Footer from "../../home/components/Footer";
import SEO from "../../../shared/seo/SEO";

const sources = [
 {name:"Bombay High Court — signed judgment, 26 November 2026",url:"https://bombayhighcourt.gov.in/bhc/file/download/eyJpdiI6IllPL2RGOVVCZUVUK0ZzbWg0bFFONHc9PSIsInZhbHVlIjoicU5GNHRUWXFsLzdmYzFOOXNzcFlmbERqaytjd085RFpsMzgzS3l3bFFGS2hYcjR0aUVsQ2ExKzZMZ2NZeWRpNzdRRXE3L29nRXZXVks1NUd3V2JFQnc9PSIsIm1hYyI6IjEwYmM2Y2RlNGU5Y2ZkMzA5NDA0OGVjNzg3ODhhN2FjY2UzN2Q2NjMwNGNiMjlhODU4NTRhYzFmYTg1NmMzMjMiLCJ0YWciOiIifQ%3D%3D?expires=1796608729&signature=caae8f46ce7996a5f94bb303d8a37ae07aa4c4c9b71fef743f5eec0d015667dc",note:"Primary source. Devchand Korshi Dedhia v. Shiban Devchand Dedhia & Anr.; W.P. 16296/2024 with W.P. 17404/2024; CNR HCBM010586732024."},
 {name:"The Times of India — Legal, 27 November 2026",url:"https://timesofindia.indiatimes.com/legal/news/88-year-old-father-gifts-flat-to-son-later-forced-to-move-into-old-age-home-bombay-hc-orders-couple-to-return-it/amp_articleshow/136216716.cms",note:"Original report supplied by the reader."},
 {name:"The Times of India — Mumbai, 28 November 2026",url:"https://timesofindia.indiatimes.com/city/mumbai/88-year-old-mumbai-man-forced-to-live-in-old-age-home-since-2022-after-gifting-flat-to-son-bombay-hc-cancels-deed-restores-house-says-right-to-residence-includes-maintenance/amp_articleshow/136243205.cms",note:"Follow-up report by Swati Deshpande with more detail on the Tribunal's earlier maintenance order and the High Court's reasoning."},
 {name:"Hindustan Times — Mumbai, 27 November 2026",url:"https://www.hindustantimes.com/cities/mumbai-news/hc-revokes-gift-deed-after-son-drives-86-yr-old-father-out-of-home-101795797053954.html",note:"Independent report on the gift deed, eviction from the flat and the proceedings before the Tribunal."},
 {name:"LiveLaw — 4 December 2026",url:"https://www.livelaw.in/high-court/bombay-high-court/lifetime-right-residence-gift-deed-includes-right-to-maintenance-561168",note:"Legal-news report explaining the link between lifetime residence and maintenance under the 2007 Act."},
 {name:"LiveMint — 28 November 2026",url:"https://www.livemint.com/news/india/88yearold-father-sent-to-old-age-home-after-gifting-flat-to-son-bombay-hc-orders-couple-to-return-property-11795864246360.html",note:"Independent news coverage of the High Court's decision and the 15-day handover direction."},
 {name:"Legal Republic — 3 December 2026",url:"https://www.legalrepublic.in/high-courts/bombay-hc/devchand-korshi-dedhia-v-shiban-devchand-dedhia-bombay-hc-senior-citizen-gift-deed-revoked/",note:"Detailed case report with chronology, cross-petition numbers, procedural history and the final directions."},
 {name:"The Indian Express — Legal News",url:"https://indianexpress.com/article/legal-news/bombay-high-court-son-daughter-in-law-flat-gifted-86-year-old-father-10980738/",note:"Additional report on the order; shorter coverage focused on the senior citizen's right to maintenance and dignified residence."},
 {name:"AIMA Media — 28 November 2026",url:"https://aimamedia.org/news/864420/bombay-high-court-revokes-gift-deed-fathers-right-malad-flat",note:"Further legal-news coverage of the ruling; secondary reporting."}
];

export default function DevchandDedhiaGiftDeedCaseStudyPage(){
 return <>
  <SEO title="Bombay High Court Revokes Gift Deed After Son Fails to Honour Father's Lifetime Residence | Sanhita360" description="Devchand Korshi Dedhia v. Shiban Devchand Dedhia, W.P. 16296/2024 and 17404/2024: Bombay High Court revokes a gift deed under Section 23 of the Senior Citizens Act and orders return of the Malad flat."/>
  <Header/>
  <main className="pnb-case">
   <header className="pnb-hero"><div className="pnb-wrap">
    <Link className="pnb-back" to="/#case-studies"><FaArrowLeft/> Back to Case Studies</Link>
    <div className="pnb-kicker"><FaGavel/> Senior Citizens · Gift Deed · Right to Residence</div>
    <h1>86-Year-Old Father Gifts Malad Flat to Son: Bombay High Court Revokes Gift Deed After Lifetime Residence Right Is Breached</h1>
    <img className="pnb-case-thumbnail" src="/images/case-study/86-Year-Old%20Father%20Gifts%20Malad%20Flat%20to%20Son%20Bombay%20High%20Court%20Revokes%20Gift%20Deed.png" alt="86-year-old father gifts Malad flat to son — Bombay High Court revokes gift deed" loading="eager"/>
    <p className="pnb-lead">The Bombay High Court held that where a senior citizen transfers a flat on the express condition that he may reside there throughout his lifetime, that right of residence carries with it the right to maintenance and basic amenities. After finding that the condition had not been honoured and that the father was living in an old-age home without alternative accommodation, the Court revoked the gift deed.</p>
    <div className="pnb-facts">
     <span><b>Court:</b> Bombay High Court</span>
     <span><b>Judge:</b> Justice Aarti Sathe</span>
     <span><b>Decision:</b> 26 November 2026</span>
     <span><b>Lead case:</b> W.P. No. 16296 of 2024</span>
     <span><b>Connected case:</b> W.P. No. 17404 of 2024</span>
     <span><b>CNR:</b> HCBM010586732024</span>
    </div>
   </div></header>
   <article className="pnb-wrap pnb-article">
    <div className="pnb-notice"><FaShieldAlt/><p><b>Primary-source note:</b> The signed 48-page Bombay High Court judgment is available and linked below. The judgment describes the father as 86 years old in the cause title; he was 88 by the time of the proceedings/judgment. This article follows the judgment for the case particulars and distinguishes the parties' allegations from the Court's findings.</p></div>
    <section><label>Case background</label><h2>Malad flat transferred to the elder son by registered gift deed</h2>
     <p>Devchand Korshi Dedhia had carried on a stationery business under the name Ajanta Emporium. The judgment records that around 1999 he sold earlier premises and acquired Flat A-304 on the third floor of Adarsh Classic Co-operative Housing Society, Malad (West), Mumbai, in the names of himself and his wife, Manjula Dedhia. The flat was associated with stilt parking space A-10.</p>
     <p>After Manjula Dedhia died on 12 March 2015, the family relationship deteriorated. The father alleged that his elder son, Shiban Devchand Dedhia, and daughter-in-law, Rita Shiban Dedhia, pressured him and that he was made to execute documents transferring the flat. The son disputed the father's account of the purchase and said that he had contributed ₹13.5 lakh towards it. The High Court treated the source of purchase funds as a disputed issue that did not displace the express residence condition in the gift deed.</p>
    </section>
    <section><label>Gift deed of 4 June 2018</label><h2>Father's lifetime right to reside was expressly recorded</h2>
     <p>The father executed a registered gift deed dated 4 June 2018 in favour of his elder son. The deed recited that the donor was residing with the donee and that the son had assured him that he would stay with the son during his lifetime. It also recorded that only symbolic possession of the flat was being delivered to the donee.</p>
     <p>The father relied on this recital as a condition attached to the transfer. His case was that the gift was made on the understanding that he would continue to have a home there and receive the care and support necessary for his remaining years.</p>
    </section>
    <section><label>Alleged neglect and displacement</label><h2>From the family home to unsuitable accommodation and an old-age home</h2>
     <p>The father alleged that after the gift deed, the couple's conduct changed and that he was harassed and denied access to the flat and his belongings. The record refers to his being sent to a trust in Kutch for a period, then placed in accommodation in Kandivali and Malad, and eventually residing at an old-age home at Gorai. By the time the High Court decided the petitions, he was 88 years old and had no alternative accommodation of his own.</p>
     <p>The father issued a legal notice dated 28 June 2022 seeking maintenance and cancellation of the gift deed. He approached the Parents and Senior Citizens Welfare Tribunal in Bandra by an application filed on 7 January 2023 (Application No. 39 of 2023).</p>
    </section>
    <section><label>Tribunal and appeal</label><h2>₹10,000 monthly maintenance, but gift deed cancellation refused</h2>
     <p>By order dated 14 March 2024, the Tribunal partly allowed the father's application. It directed the son and daughter-in-law to pay ₹10,000 per month towards maintenance and directed that the godown be handed over / made available to the father in the manner recorded in the order. However, it declined to revoke the gift deed.</p>
     <p>The father challenged the refusal to cancel the gift deed before the Deputy Collector, Bandra, in Appeal No. 23 of 2024. The appeal was dismissed on 10 July 2024. Both sides then approached the High Court: the father filed W.P. No. 16296 of 2024 seeking revocation and possession, while the son and daughter-in-law filed W.P. No. 17404 of 2024 challenging the Tribunal and appellate orders.</p>
    </section>
    <section><label>Arguments before the High Court</label><h2>Son disputed ownership contribution and said the father could return</h2>
     <p>The father's case was that the gift deed was conditional because it expressly promised lifetime residence, that he was not maintained after the transfer, and that the couple's conduct made it impossible for him to return. He also alleged coercion and misrepresentation in obtaining the gift deed.</p>
     <p>The son and daughter-in-law argued, among other things, that the flat had been purchased with the son's own funds; that the deed did not contain a separate clause requiring maintenance; and that the son had never denied the father the right to reside in the flat. They said they were willing to take him back. They also argued that the flat was a shared household for the daughter-in-law under the Protection of Women from Domestic Violence Act, 2005, and relied on the Supreme Court's decision in <i>S. Vanitha v. Deputy Commissioner</i>.</p>
     <p>The Court considered the rival submissions, the documents and the history of the proceedings, including earlier undertakings intended to facilitate the father's return to the flat which were not fully implemented in time.</p>
    </section>
    <section><label>Statutory framework</label><h2>Sections 2(b), 4, 5 and 23 of the Senior Citizens Act, 2007</h2>
     <h3>Section 2(b): Meaning of maintenance</h3>
     <p>Section 2(b) defines maintenance to include provision for food, clothing, residence and medical attendance and treatment. The Court treated residence as an essential component of maintenance, not merely a matter of financial support.</p>
     <h3>Section 4: Obligation to maintain parents and senior citizens</h3>
     <p>Section 4 places an obligation on children or specified relatives to maintain a senior citizen who is unable to maintain himself from his own earnings or property, so that the senior citizen may lead a normal life. The Court emphasised that “normal life” must be understood broadly and in a manner that protects the senior citizen's livelihood, dignity and freedom from harassment.</p>
     <h3>Section 23(1): Void transfer where conditions are not fulfilled</h3>
     <p>Section 23(1) provides that where a senior citizen transfers property by gift or otherwise subject to the condition that the transferee will provide basic amenities and basic physical needs, and the transferee refuses or fails to do so, the transfer may, at the transferor's option, be declared void by the Tribunal.</p>
     <p>The High Court read the lifetime-residence recital in this particular gift deed together with the statutory meaning of maintenance. It held that where residence for life was expressly made a condition of the transfer, the right to reside included the right to be maintained and to receive the basic amenities necessary to live there.</p>
    </section>
    <section><label>High Court's reasoning</label><h2>A lifetime right of residence carried a corresponding right to maintenance</h2>
     <p>The Court held that the gift deed had to be read as a whole. Its recital recorded the son's assurance that his father would stay with him for life, and the operative provisions referred only to symbolic possession being delivered. The Court concluded that the transfer was subject to the condition that the father would be permitted to reside in the flat throughout his lifetime, including the provision of basic amenities and maintenance.</p>
     <blockquote>“Once the right of residence is a condition in the Gift Deed, the right to maintain also becomes a logical corollary to the same.”</blockquote>
     <p>The Court found that the father was not residing with the respondents, that earlier directions intended to enable his return had been complied with only belatedly and partially, and that the parties had serious differences. The Court also held that expecting them to cohabit was not a viable solution and that the father had no other place to live.</p>
     <p>The son's assertion that he had paid for the flat did not, in the circumstances, justify ignoring the father's claim to maintenance and lifetime residence. The Court found the allegations of harassment supported by material on record and distinguished cases where the senior citizen had other assets or alternative accommodation.</p>
    </section>
    <section><label>Shared household argument</label><h2>Domestic Violence Act defence did not defeat the father's senior-citizen claim on these facts</h2>
     <p>The respondents argued that the flat was the daughter-in-law's shared household and relied on <i>S. Vanitha</i>. The High Court distinguished that decision because it involved a matrimonial dispute and a woman's claim to protection under the Domestic Violence Act. In the present case, the issue before the Court was the senior citizen father's right to residence and maintenance under the 2007 Act; there was no marital discord between the son and daughter-in-law.</p>
     <p>The Court therefore held that the shared-household argument did not prevent relief to the father in the circumstances of this case. This is a fact-specific distinction, not a general ruling that rights under the Domestic Violence Act can never arise alongside proceedings under the Senior Citizens Act.</p>
    </section>
    <section><label>Final order</label><h2>Gift deed revoked; flat to be returned within 15 days</h2>
     <div className="pnb-table-wrap"><table><thead><tr><th>Proceeding / issue</th><th>Result</th></tr></thead><tbody>
      <tr><td>W.P. No. 16296 of 2024 filed by the father</td><td>Allowed.</td></tr>
      <tr><td>Gift deed dated 4 June 2018</td><td>Revoked under Section 23 of the Senior Citizens Act, 2007.</td></tr>
      <tr><td>Deputy Collector's order dated 10 July 2024</td><td>Quashed and set aside to the extent it upheld refusal to revoke the gift deed.</td></tr>
      <tr><td>Possession of Flat A-304</td><td>Son and daughter-in-law directed to hand it over to the father within 15 days; failing which they would be evicted with police assistance.</td></tr>
      <tr><td>Other reliefs already granted by Tribunal</td><td>Left undisturbed.</td></tr>
      <tr><td>W.P. No. 17404 of 2024 filed by son and daughter-in-law</td><td>Dismissed.</td></tr>
      <tr><td>Stay request after pronouncement</td><td>Rejected.</td></tr>
      <tr><td>Costs</td><td>No order as to costs.</td></tr>
     </tbody></table></div>
     <p>The High Court did not grant every additional monetary or property-related relief sought by the father in his writ petition. The operative order specifically revoked the gift deed and directed handover of the flat; the Tribunal's other reliefs were not set aside.</p>
    </section>
    <section><label>Legal significance</label><h2>Practical lessons before transferring a home to family members</h2>
     <ul>
      <li><b>Record the condition clearly:</b> If a parent intends to retain lifetime residence, maintenance or care as a condition of a gift, the deed should accurately and expressly record the arrangement.</li>
      <li><b>Residence is part of maintenance:</b> The judgment recognises that a lifetime residence condition may carry an obligation to provide basic amenities and maintenance under the Senior Citizens Act.</li>
      <li><b>Evidence matters:</b> The Court relied on the deed, the history of proceedings, the parties' affidavits and material supporting the father's allegations. A bare allegation of neglect is not a substitute for evidence.</li>
      <li><b>Section 23 is not automatic:</b> The statutory conditions must be established. A gift made purely out of love and affection, without a condition to provide basic amenities and physical needs, may raise a different legal question.</li>
      <li><b>Alternative accommodation and vulnerability are relevant:</b> The Court distinguished other decisions where the senior citizen was financially secure and had other places to live.</li>
      <li><b>Seek legal advice before gifting a home:</b> Senior citizens should consider retaining clearly drafted residence rights and obtaining independent advice before transferring their principal residence.</li>
     </ul>
     <p><b>Important qualification:</b> This judgment does not hold that every gift deed to a child can be revoked whenever a family dispute arises. The outcome turned on the express lifetime-residence condition, the failure to honour it, the evidence of the father's circumstances and the statutory framework.</p>
    </section>
    <section><label>Case citation</label><h2>Devchand Korshi Dedhia v. Shiban Devchand Dedhia &amp; Another</h2>
     <p><b>Court:</b> High Court of Judicature at Bombay, Civil Appellate Jurisdiction</p>
     <p><b>Lead matter:</b> Writ Petition No. 16296 of 2024</p>
     <p><b>Connected matter:</b> Writ Petition No. 17404 of 2024</p>
     <p><b>CNR:</b> HCBM010586732024</p>
     <p><b>Coram:</b> Aarti Sathe, J.</p>
     <p><b>Reserved:</b> 3 November 2026; <b>pronounced:</b> 26 November 2026</p>
     <p><b>Provision:</b> Article 227 of the Constitution of India; Sections 2(b), 4, 5 and 23 of the Maintenance and Welfare of Parents and Senior Citizens Act, 2007.</p>
    </section>
    <section className="pnb-sources"><label>News and legal references</label><h2>Original judgment and media coverage</h2>
     <p>The Bombay High Court judgment is the primary authority. The reports below are secondary coverage; the two Times of India articles cover the same decision from different angles. Syndicated or shorter reports should not be treated as independent judicial sources.</p>
     <ul>{sources.map(s=><li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer">{s.name} <FaExternalLinkAlt/></a><p>{s.note}</p></li>)}</ul>
    </section>
    <div className="pnb-notice"><FaNewspaper/><p><b>Editorial note:</b> This case study is for legal education and public awareness and is based on the signed High Court judgment. It is not legal advice. Readers should examine the full judgment, the gift deed and the applicable statutory provisions before relying on it in a legal proceeding.</p></div>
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
   .pnb-article blockquote{margin:20px 0;padding:18px 22px;border-left:5px solid #d4a017;background:#fffbeb;color:#172033;font-size:19px;line-height:1.7;font-weight:700}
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
