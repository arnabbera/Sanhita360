import { FaArrowLeft, FaExternalLinkAlt, FaGavel, FaNewspaper, FaShieldAlt } from "react-icons/fa";
import { Link } from "react-router-dom";
import Header from "../../home/components/Header";
import Footer from "../../home/components/Footer";
import SEO from "../../../shared/seo/SEO";

const sources = [
 {name:"The Times of India — 5 December 2026",url:"https://timesofindia.indiatimes.com/city/raipur/chhattisgarh-man-wins-bank-auction-for-rs-74-5-lakh-property-pays-in-full-but-never-gets-possession-consumer-commission-orders-punjab-national-bank-to-hand-it-over-or-refund-with-6-interest/articleshow/136474270.cms",note:"Primary report supplied for this case study; detailed facts, arguments and directions."},
 {name:"The Times of India — 5 December 2026 (short follow-up)",url:"https://timesofindia.indiatimes.com/city/raipur/hand-over-auctioned-property-or-refund-rs-74l-with-interest-cg-consumer-body-to-bank/articleshow/136481917.cms",note:"A shorter follow-up report on the possession-or-refund direction."},
 {name:"Mint — 6 December 2026",url:"https://www.livemint.com/money/pnb-ordered-to-refund-74-5-lakh-with-interest-if-it-fails-to-hand-over-auctioned-property-to-successful-bidderdetails-11796559426397.html",note:"Independent financial-news coverage of the ₹74.5 lakh auction, the SARFAESI jurisdiction objection, Section 100 of the Consumer Protection Act and the relief."},
 {name:"Dainik Jagran English — 6 December 2026",url:"https://english.dainikjagranmpcg.com/states/chhattisgarh/chhattisgarh-consumer-commission-orders-pnb-to-hand-over-properties-or/article-49186",note:"Further reporting that identifies the second-property complaint as SC/22/CC/03/2025 and discusses the two separate complaints. It covers both properties, so the ₹1.16 crore property dispute must not be conflated with this ₹74.50 lakh complaint."},
 {name:"CG Khabar — 6 December 2026",url:"https://www.cgkhabar.com/news/chhattisgarh-consumer-commission-ordered-to-pnb-to-refund-1.90-crore-or-hand-over-property-20261206",note:"Related report about the complainant's two auctioned properties and combined ₹1.90 crore dispute; contextual coverage, not a separate report limited to the ₹74.50 lakh property."},
 {name:"News Minimalist — 3 December 2026",url:"https://www.newsminimalist.com/articles/chhattisgarh-consumer-commission-orders-pnb-to-hand-over-korba-property-or-refund-rs-116-crore-with-interest-a6859fad",note:"Related summary of the separate ₹1.16 crore property complaint involving the same complainant; not the ₹74.50 lakh case."}
];

export default function PnbAuctionPropertyNoPossessionCaseStudyPage(){
 return <>
  <SEO title="PNB Ordered to Hand Over ₹74.5 Lakh Auction Property or Refund with Interest | Sanhita360" description="Chhattisgarh State Consumer Commission reportedly directs Punjab National Bank to deliver possession of a Korba auction property or refund ₹74.5 lakh with interest, compensation and costs." />
  <Header/>
  <main className="pnb-case">
   <header className="pnb-hero"><div className="pnb-wrap">
    <Link className="pnb-back" to="/#case-studies"><FaArrowLeft/> Back to Case Studies</Link>
    <div className="pnb-kicker"><FaGavel/> Consumer Protection · Banking · SARFAESI Auction</div>
    <h1>Paid ₹74.5 Lakh for a Bank-Auctioned Property but Got No Possession: Consumer Commission Directs PNB to Hand It Over or Refund</h1>
    <img className="pnb-case-thumbnail" src="/images/case-study/Paid%20%E2%82%B974.5%20Lakh%20in%20PNB%20Auction%2C%20But%20No%20Possession.jpg" alt="Paid ₹74.5 lakh in PNB auction but no possession — consumer commission case study" loading="eager"/>
    <p className="pnb-lead">A successful bidder in a Punjab National Bank e-auction reportedly paid the entire sale consideration for a Korba plot and building. Yet physical possession was not delivered. The Chhattisgarh State Consumer Disputes Redressal Commission held that the purchaser could not be left waiting indefinitely after full payment.</p>
    <div className="pnb-facts">
     <span><b>Forum:</b> Chhattisgarh State Consumer Disputes Redressal Commission</span>
     <span><b>Order date:</b> 30 November 2026 (as reported)</span>
     <span><b>Complainant:</b> Ashok Kumar Mittal</span>
     <span><b>Bank:</b> Punjab National Bank, Korba Branch</span>
     <span><b>Auction amount:</b> ₹74,50,000</span>
     <span><b>Reported complaint no.:</b> SC/22/CC/03/2025*</span>
    </div>
   </div></header>
   <article className="pnb-wrap pnb-article">
    <div className="pnb-notice"><FaShieldAlt/><p><b>Order verification note:</b> The signed original order was not located in the publicly accessible material reviewed. The complaint number SC/22/CC/03/2025 is reported in Dainik Jagran English's coverage of the two related property complaints; it should be checked against the Commission's certified record before formal citation. This case study is based on the news reports listed below and is not a substitute for the certified order.</p></div>
    <section><label>Background</label><h2>PNB auctioned a 1,200 sq. ft. plot with a building in Korba</h2>
     <p>According to the Times of India report, Punjab National Bank's Korba branch put up for e-auction a 1,200-square-foot plot with a building at the Indira Commercial-cum-Residential Centre, TP Nagar, Korba, Chhattisgarh. The auction was conducted through MSTC Ltd. The successful bidder was Korba resident Ashok Kumar Mittal, and the reported sale price was ₹74.50 lakh.</p>
     <p>The bank issued a sale certificate dated 18 March 2024. The property was described in the report as Plot No. 462-A, measuring approximately 30 ft. by 40 ft., together with the building standing on it.</p>
    </section>
    <section><label>Payment details</label><h2>The full ₹74.50 lakh was paid in three instalments</h2>
     <div className="pnb-table-wrap"><table><thead><tr><th>Date</th><th>Amount paid</th></tr></thead><tbody><tr><td>14 February 2024</td><td>₹7,40,000</td></tr><tr><td>16 February 2024</td><td>₹11,22,500</td></tr><tr><td>1 March 2024</td><td>₹55,87,500</td></tr><tr><th>Total</th><th>₹74,50,000</th></tr></tbody></table></div>
     <p>Despite payment of the entire auction consideration and issuance of the sale certificate, the complainant alleged that the bank did not deliver physical possession. Repeated oral and written requests and a legal notice reportedly did not secure possession or repayment.</p>
    </section>
    <section><label>Consumer complaint</label><h2>Possession or refund, interest and compensation sought</h2>
     <p>Mittal approached the Chhattisgarh State Consumer Disputes Redressal Commission seeking delivery of the property or refund of the amount paid, together with 18% interest. The relief claimed reportedly also included ₹3 lakh compensation and ₹50,000 towards litigation expenses.</p>
     <p>The dispute was not simply about the completion of the auction paperwork. The central grievance was that the bank accepted the full consideration and issued a sale certificate but had not secured and delivered actual physical possession of the property.</p>
    </section>
    <section><label>Bank's defence</label><h2>PNB relied on SARFAESI jurisdiction and “as is where is” terms</h2>
     <p>PNB argued that the dispute was barred by Section 34 of the Securitisation and Reconstruction of Financial Assets and Enforcement of Security Interest Act, 2002, on the ground that matters within the jurisdiction of the Debt Recovery Tribunal (DRT) could not be adjudicated by a civil court.</p>
     <p>The bank also relied on the auction condition that the property was sold on an “as is where is” basis and referred to proceedings pending before the DRT at Jabalpur concerning the property and recovery from the original borrower. MSTC Ltd reportedly did not appear and was proceeded against ex parte.</p>
    </section>
    <section><label>Evidence concerning possession</label><h2>The bank had not obtained physical possession</h2>
     <p>The Commission reportedly noted the bank's admission that it had not obtained physical possession of the property. This was despite an order dated 12 September 2024 passed by the Chief Judicial Magistrate, Korba, under Section 14 of the SARFAESI Act directing that possession be delivered, followed by a Tehsildar's notice dated 16 October 2024.</p>
     <p>The possession issue therefore remained unresolved even after the statutory assistance process had been initiated. The Commission treated the failure to deliver possession after receipt of the full sale price as central to the consumer's grievance.</p>
    </section>
    <section><label>Legal issue</label><h2>Did pending DRT proceedings prevent the auction purchaser from approaching the Consumer Commission?</h2>
     <ol><li>Whether the consumer complaint was barred by Section 34 of the SARFAESI Act.</li><li>Whether the purchaser's complaint about non-delivery of possession was distinct from the bank's recovery proceedings against the original borrower.</li><li>Whether an “as is where is” auction condition could justify retaining the entire sale consideration without delivering physical possession.</li><li>Whether failure to hand over possession after receiving the full payment amounted to deficiency in service.</li></ol>
    </section>
    <section><label>Commission's reported reasoning</label><h2>Consumer remedies are additional under Section 100</h2>
     <p>The Commission reportedly rejected PNB's jurisdictional objection. It observed that the pending DRT proceedings concerned recovery of dues from the original borrower, whereas Mittal was not a party to those proceedings and had raised a separate grievance as the successful auction purchaser.</p>
     <p>Referring to Section 100 of the Consumer Protection Act, 2019, the Commission reportedly observed that the remedies under the Consumer Protection Act are in addition to remedies available under other laws. The existence of the DRT recovery proceedings therefore did not, by itself, prevent the complainant from pursuing the consumer remedy for the bank's alleged failure to deliver possession.</p>
     <p>The Commission reportedly emphasised that a purchaser who has paid the entire purchase price cannot be made to wait indefinitely for possession. Withholding possession after accepting full payment was held to amount to deficiency in service.</p>
    </section>
    <section><label>Final directions</label><h2>PNB directed to hand over possession or refund ₹74.50 lakh</h2>
     <div className="pnb-table-wrap"><table><thead><tr><th>Direction</th><th>Reported terms</th></tr></thead><tbody>
      <tr><td>Primary direction</td><td>PNB and its concerned officials must hand over physical possession of the plot and building to the complainant.</td></tr>
      <tr><td>Alternative refund</td><td>If possession cannot be delivered, refund ₹74,50,000.</td></tr>
      <tr><td>Interest on refund</td><td>6% per annum calculated from the respective dates of deposit.</td></tr>
      <tr><td>Further delay</td><td>If the refund is not paid within two months, the interest rate increases to 9% per annum.</td></tr>
      <tr><td>Compensation</td><td>₹2,00,000 for physical and mental agony and financial loss.</td></tr>
      <tr><td>Litigation costs</td><td>₹20,000.</td></tr>
      <tr><td>Sale certificate</td><td>If refund is made, the bank may cancel the sale certificate; it must cooperate if registration of transfer is required.</td></tr>
     </tbody></table></div>
     <p><b>Relief clarification:</b> The Commission reportedly directed possession first, with refund as the alternative if possession could not be delivered. The ₹2 lakh compensation and ₹20,000 litigation costs are additional to that alternative relief.</p>
    </section>
    <section><label>Legal perspective</label><h2>“As is where is” does not erase every obligation after an auction</h2>
     <p>This reported decision raises an important distinction between the condition of an auctioned asset and the bank's ability to deliver possession. An “as is where is” clause may describe the condition and limitations of the asset offered for sale, but the reported Commission examined whether the bank had accepted full payment while remaining unable to provide physical possession.</p>
     <p>The decision also illustrates the need to distinguish a bank's recovery action against a borrower from a purchaser's separate consumer grievance after an auction. The Commission's reported reliance on Section 100 of the Consumer Protection Act, 2019, is central to its rejection of the jurisdiction objection in this complaint. The exact scope of the ruling should be assessed from the signed order, which has not been independently verified for this article.</p>
    </section>
    <section><label>Practical lessons</label><h2>Due diligence before bidding in a bank auction</h2>
     <ol><li>Read the complete auction notice, sale terms, encumbrance disclosures and possession status before bidding.</li><li>Verify whether the bank has symbolic or actual physical possession and what steps remain to obtain physical possession.</li><li>Inspect the property and check for occupants, tenants, third-party claims and pending litigation to the extent legally and practically possible.</li><li>Review the sale certificate, payment receipts, possession notices and all correspondence with the authorised officer.</li><li>Do not assume that issuance of a sale certificate automatically means physical possession has been handed over.</li><li>If possession is withheld after full payment, make a documented written demand and obtain legal advice on the appropriate remedy and forum.</li></ol>
    </section>
    <section><label>Related reporting and references</label><h2>News coverage of the ₹74.50 lakh property dispute</h2>
     <p>The following reports were located. Some cover the same ₹74.50 lakh complaint; others discuss the same complainant's separate ₹1.16 crore property complaint or the combined two-property proceedings. Those related matters are clearly identified and are not merged into the facts or award in this case study.</p>
     <div className="pnb-sources">{sources.map(s=><a key={s.url} href={s.url} target="_blank" rel="noopener noreferrer"><FaNewspaper/><span><b>{s.name}</b><small>{s.note}</small></span><FaExternalLinkAlt/></a>)}</div>
     <p><b>Original order:</b> A publicly accessible signed copy of the order relating specifically to the ₹74.50 lakh property was not located in the sources reviewed. No neutral citation or full cause title is therefore supplied.</p>
    </section>
    <section className="pnb-conclusion"><label>Conclusion</label><h2>Full payment should not leave an auction purchaser indefinitely without possession</h2><p>The reported Chhattisgarh State Consumer Commission decision reinforces the importance of physical possession in a bank-auction transaction. According to the reports, the Commission required PNB either to complete the handover or return the purchase price with interest, while also awarding compensation and litigation costs.</p></section>
    <p className="pnb-disclaimer">Prepared for legal education and public awareness from the news reports cited above. The signed original order has not been independently verified. This article is not legal advice and should not be cited as a substitute for the certified order.</p>
    <Link className="pnb-back-bottom" to="/#case-studies"><FaArrowLeft/> Back to all case studies</Link>
   </article>
  </main>
  <Footer/>
  <style>{`
   .pnb-case{color:#172033;background:#fff;min-height:100vh}.pnb-wrap{width:min(100% - 36px,1080px);margin:0 auto}.pnb-hero{background:linear-gradient(135deg,#10213b,#234b70);color:#fff;padding:48px 0 56px}.pnb-back,.pnb-back-bottom{display:inline-flex;align-items:center;gap:8px;text-decoration:none;font-weight:700}.pnb-back{color:#dbeafe;margin-bottom:25px}.pnb-kicker{display:flex;gap:9px;align-items:center;color:#bfdbfe;font-size:13px;font-weight:800;text-transform:uppercase;letter-spacing:.08em}.pnb-hero h1{font-size:clamp(30px,5vw,46px);line-height:1.15;max-width:960px;margin:18px 0}.pnb-lead{font-size:18px;line-height:1.7;color:#dbeafe;max-width:880px}.pnb-case-thumbnail{display:block;width:100%;max-width:960px;height:auto;aspect-ratio:16/9;object-fit:cover;border-radius:14px;margin:22px 0 24px;border:1px solid #ffffff35;box-shadow:0 14px 36px #02061755}.pnb-facts{display:flex;flex-wrap:wrap;gap:10px;margin-top:25px}.pnb-facts span{border:1px solid #5b7898;border-radius:8px;padding:9px 12px;font-size:13px;color:#eff6ff}.pnb-article{padding:36px 0 70px;font-size:16px;line-height:1.8}.pnb-article section{margin:40px 0}.pnb-article label{color:#2563eb;text-transform:uppercase;font-size:12px;font-weight:900;letter-spacing:.09em}.pnb-article h2{font-size:clamp(25px,3vw,32px);line-height:1.25;color:#10243f;margin:8px 0 16px}.pnb-article p,.pnb-article li{color:#475569}.pnb-notice{display:flex;gap:14px;padding:18px;border:1px solid #fcd34d;background:#fffbeb;border-radius:12px;color:#92400e}.pnb-notice p{margin:0;color:#78350f}.pnb-notice svg{flex-shrink:0;margin-top:5px}.pnb-table-wrap{overflow-x:auto;margin:18px 0}.pnb-table-wrap table{width:100%;border-collapse:collapse;font-size:14px;line-height:1.55}.pnb-table-wrap th{background:#132b4b;color:#fff;text-align:left}.pnb-table-wrap th,.pnb-table-wrap td{padding:12px 14px;border:1px solid #dbe3ed;vertical-align:top}.pnb-table-wrap tbody tr:nth-child(even){background:#f8fafc}.pnb-sources{display:grid;gap:12px}.pnb-sources a{display:flex;align-items:center;gap:14px;padding:15px;border:1px solid #dbe3ed;border-radius:10px;text-decoration:none;color:#173e67}.pnb-sources a>svg:first-child{color:#2563eb;flex-shrink:0}.pnb-sources a span{display:grid;gap:3px;flex:1}.pnb-sources small{color:#64748b;line-height:1.5}.pnb-sources a>svg:last-child{font-size:13px;color:#64748b}.pnb-conclusion{padding:24px;border-radius:14px;background:#f8fafc;border:1px solid #dbe3ed}.pnb-disclaimer{padding:16px;border-top:1px solid #e2e8f0;color:#64748b;font-size:13px}.pnb-back-bottom{margin-top:20px;color:#2563eb}@media(max-width:700px){.pnb-hero{padding:36px 0}.pnb-wrap{width:min(100% - 28px,1080px)}.pnb-article{font-size:15px}.pnb-facts{display:grid}.pnb-table-wrap table{font-size:12px}.pnb-table-wrap th,.pnb-table-wrap td{padding:9px}}
  `}</style>
 </>;
}
