import { FaArrowLeft, FaExternalLinkAlt, FaGavel, FaNewspaper, FaShieldAlt } from "react-icons/fa";
import { Link } from "react-router-dom";
import Header from "../../home/components/Header";
import Footer from "../../home/components/Footer";
import SEO from "../../../shared/seo/SEO";

const sources = [
  { name: "Financial Express — 29 November 2026", note: "The supplied report summarising the consumer commission's award.", url: "https://www.financialexpress.com/legal/bus-reaches-airport-late-3-passengers-miss-canada-flight-awarded-rs-2-33l-compensation/4396482/lite/" },
  { name: "The Indian Express — 26 November 2026", note: "Detailed report, including the passengers' allegations, operator's defence and extracts from the order.", url: "https://indianexpress.com/article/legal-news/passengers-rs-2-33-lakh-bus-delay-canada-flight-from-delhi-10978043/" },
  { name: "The Indian Express — Lite version", note: "Alternative version of the same report.", url: "https://indianexpress.com/article/legal-news/passengers-rs-2-33-lakh-bus-delay-canada-flight-from-delhi-10978043/lite/" },
  { name: "LiveMint — 30 November 2026", note: "Further coverage of the two-hour delay and the operator's failure to substantiate its explanation.", url: "https://www.livemint.com/news/india/three-passengers-miss-canada-flight-after-2-hour-bus-delay-transport-operator-ordered-to-pay-2-33-lakh-in-damages/amp-11796058310228.html" },
  { name: "Law Trend — 26 November 2026", note: "Legal news summary of the consumer commission's findings and award.", url: "https://lawtrend.in/bus-operator-liable-for-unexplained-delay-causing-passengers-to-miss-international-flight-consumer-commission-awards-rs-2-33-lakh/" },
  { name: "The Punjab Standard — 30 November 2026", note: "Regional report identifying the forum as the Jalandhar District Consumer Disputes Redressal Commission.", url: "https://thepunjabstandard.com/news/amritsar-bus-delay-costs-3-their-canada-flight-jalandhar-court-orders-2-33-lakh/" },
  { name: "The CSR Journal — 1 December 2026", note: "Additional coverage of the award and the evidence concerning weather and traffic.", url: "https://thecsrjournal.in/transport-operator-ordered-to-pay-233-lakh-in-compensation-after-bus-delay-causes-passengers-to-miss-international-flight-to-canada" },
  { name: "MENAFN / LiveMint syndication", note: "Syndicated report of the same consumer dispute.", url: "https://menafn.com/1112043330/Three-Passengers-Miss-Canada-Flight-After-2-Hour-Bus-Delay-Transport-Operator-Ordered-To-Pay-%E2%82%B9233-Lakh-In-Damages" },
];

export default function AmritsarDelhiBusDelayCaseStudyPage() {
  return <>
    <SEO title="Bus Delay Makes 3 Passengers Miss Canada Flight: ₹2.33 Lakh Consumer Award | Sanhita360" description="Sanhita360 case study on three passengers who missed their Canada flight after an Amritsar–Delhi bus delay. Consumer Commission reportedly awards ₹2.03 lakh airfare loss, ₹20,000 compensation and ₹10,000 costs." />
    <Header />
    <main className="adb-case">
      <header className="adb-hero"><div className="adb-wrap">
        <Link className="adb-back" to="/#case-studies"><FaArrowLeft /> Back to Case Studies</Link>
        <div className="adb-kicker"><FaGavel /> Consumer Protection · Case Study</div>
        <h1>Bus Reached the Airport Too Late: Three Passengers Miss Canada Flight and Win ₹2.33 Lakh</h1>
        <p className="adb-lead">A scheduled bus journey from Amritsar to Delhi was meant to get three passengers to the airport in time for an international flight. The bus arrived nearly two hours late. The consumer commission reportedly held the transport operator liable after it failed to produce supporting evidence for its explanation.</p>
        <div className="adb-facts">
          <span><b>Forum:</b> District Consumer Disputes Redressal Commission, Jalandhar (identified in regional reporting)</span>
          <span><b>Bench:</b> Dr Harveen Bhardwaj, President; Jyotsna and Jaswant Singh Dhillon, Members</span>
          <span><b>Journey:</b> Amritsar to IGI Airport, Delhi</span>
          <span><b>Travel dates:</b> 15–16 January 2020</span>
          <span><b>Reported award:</b> ₹2.33 lakh</span>
        </div>
      </div></header>
      <article className="adb-wrap adb-article">
        <div className="adb-notice"><FaShieldAlt /><p><b>Important document-verification note:</b> The signed original consumer commission order, complaint number, full names of all complainants and the transport operator's legal name could not be located in an accessible official repository during preparation. This case study therefore relies on published news reports, particularly The Indian Express report which reproduces extracts from the order. It does not present a press report as a certified copy or invent a case citation. The exact forum and bench details should be checked against the signed order before legal citation.</p></div>

        <section><label>Facts of the case</label><h2>A bus trip planned around a 1:50 am Canada flight</h2>
          <p>According to the reports, three passengers booked bus tickets on 12 January 2020 for travel from Amritsar to Indira Gandhi International Airport, Delhi, on 15 January 2020. They were scheduled to board an international flight to Canada at 1:50 am on 16 January.</p>
          <p>The booking schedule reportedly stated that the bus would leave Amritsar at 2:00 pm and reach the Delhi airport by 11:00 pm. This was intended to leave the passengers time to complete airport and immigration formalities before their flight.</p>
          <p>The passengers alleged that the bus departed around 45 minutes to one hour late. They further alleged that unnecessary stoppages were made during the journey despite their requests to proceed without delay. The bus reached the airport only at about 1:00 am on 16 January—approximately two hours after the promised arrival time and shortly before the flight's scheduled departure. The passengers missed the flight.</p>
        </section>

        <section><label>Loss suffered</label><h2>₹2.03 lakh spent on replacement air tickets</h2>
          <p>After missing the Canada-bound flight, the passengers had to arrange alternative air tickets. They claimed that the replacement tickets cost ₹2,03,000. They approached the consumer commission seeking reimbursement of this financial loss along with compensation for the mental tension, harassment and expense of pursuing the complaint.</p>
        </section>

        <section><label>Transport operator's defence</label><h2>Traffic, weather and additional pick-up points</h2>
          <p>The transport company reportedly denied negligence. It attributed the delay to traffic congestion and adverse weather conditions. It also stated that the bus had to pick up passengers from different locations and argued that no other passenger had complained about the service.</p>
          <p>The Commission's reported concern was that the operator did not support its explanation with official material. In particular, it had not produced an official India Meteorological Department weather report or relevant government records to establish the specific adverse conditions said to have affected the journey.</p>
        </section>

        <section><label>Issues considered</label><h2>Was the agreed arrival time honoured, and was the delay proved to be beyond the operator's control?</h2>
          <ol>
            <li>Whether the bus failed to reach the airport at the scheduled arrival time agreed with the passengers.</li>
            <li>Whether the operator substantiated its defence that weather or traffic conditions caused the delay and were beyond its control.</li>
            <li>Whether the passengers could recover the additional airfare paid to reach their destination, together with compensation and litigation expenses.</li>
          </ol>
        </section>

        <section><label>Commission's reasoning</label><h2>Unsubstantiated explanations did not excuse the delay</h2>
          <p>As reported by The Indian Express, the Commission found that the bus had not arrived at the agreed time. The operator's assertion about weather conditions was not supported by an official IMD report or other government data. A general reference to traffic and weather, without evidence connecting those conditions to the particular journey, was not enough to establish that the delay was unavoidable.</p>
          <p>The Commission also rejected the argument that the absence of complaints from other passengers disproved the complainants' case. The fact that other passengers did not complain did not erase the delay experienced by these three passengers or discharge the operator from explaining why the agreed arrival time was missed.</p>
          <blockquote>“Absence of a complaint from another passenger neither disproves the delay pleaded by the complainant nor discharges the OPs from showing that the delay resulted from circumstances, which were beyond their control.”</blockquote>
          <p><small>Passage reproduced in The Indian Express report; it has not been independently compared with the signed original order.</small></p>
        </section>

        <section><label>Legal perspective</label><h2>Deficiency in transport service and proof of consequential loss</h2>
          <p>The dispute illustrates how a consumer complaint may arise when a paid transport service fails to meet a material commitment about arrival time and that failure causes a foreseeable, documented loss. A passenger relying on a bus operator's stated airport arrival time may be able to show deficiency in service if the operator does not provide a reasonable and substantiated explanation for the delay.</p>
          <p>The reported award also highlights the importance of proving the amount claimed. The passengers' case, as described in the reports, included the cost of replacement air tickets. Documentary evidence such as the bus booking confirmation, scheduled arrival details, communications with the operator, flight itinerary, boarding or missed-flight records and replacement-ticket invoices can be important in establishing both breach and financial loss.</p>
          <p><b>Legal caution:</b> The available reporting does not provide the complete judgment, complaint pleadings, contractual terms, evidence exhibits or the precise statutory provisions applied. This article therefore does not attribute a specific section-by-section legal ratio to the Commission beyond the findings reproduced in the reports.</p>
        </section>

        <section><label>Reported final directions</label><h2>₹2.33 lakh awarded to the passengers</h2>
          <div className="adb-table-wrap"><table><thead><tr><th>Head of award</th><th>Amount</th></tr></thead><tbody>
            <tr><td>Financial loss towards replacement air tickets</td><td>₹2,03,000</td></tr>
            <tr><td>Compensation for mental tension and harassment</td><td>₹20,000</td></tr>
            <tr><td>Litigation expenses</td><td>₹10,000</td></tr>
            <tr><td><b>Total</b></td><td><b>₹2,33,000</b></td></tr>
          </tbody></table></div>
          <p>The complaint was partly allowed. The above breakdown is reproduced from the published account of the order. The accessible reports do not provide a sufficiently clear complete operative paragraph to confirm any additional payment deadline or interest direction; none is added here.</p>
        </section>

        <section><label>Practical lessons</label><h2>What passengers should preserve when a delay causes a missed connection</h2>
          <ol>
            <li><b>Keep the booking promise.</b> Save the bus ticket, booking confirmation, advertised schedule and any message showing the promised airport arrival time.</li>
            <li><b>Document the delay.</b> Preserve GPS or tracking records, messages to the operator, call logs, photographs, and details of actual departure and arrival.</li>
            <li><b>Prove the missed flight.</b> Keep the flight ticket, itinerary, airline communication and records showing why boarding was not possible.</li>
            <li><b>Prove consequential expenditure.</b> Retain invoices and payment records for replacement tickets, accommodation or other directly related expenses.</li>
            <li><b>Ask the operator for its explanation in writing.</b> If it relies on weather, road closures or other exceptional events, request the specific supporting records.</li>
            <li><b>Mitigate the loss reasonably.</b> Where possible, keep evidence showing that the replacement travel arrangements were a reasonable response to the missed journey.</li>
          </ol>
        </section>

        <section><label>Order and news references</label><h2>Reports consulted and status of the original order</h2>
          <p><b>Original order:</b> A publicly accessible signed copy of the consumer commission order was not located in the sources checked. The Indian Express report quotes the operative directions and significant observations, but it is not a substitute for the signed order. The complaint number and complete party details are consequently not stated.</p>
          <p>The links below are media reports about the same reported dispute. Some are syndications or summaries of the Indian Express account, rather than independent access to the court record.</p>
          <div className="adb-sources">{sources.map(s=><a key={s.url} href={s.url} target="_blank" rel="noopener noreferrer"><FaNewspaper /><span><b>{s.name}</b><small>{s.note}</small></span><FaExternalLinkAlt /></a>)}</div>
        </section>

        <section className="adb-conclusion"><label>Conclusion</label><h2>A promised arrival time matters when a passenger depends on it</h2>
          <p>The reported decision is a reminder that a transport operator should not make an airport arrival commitment casually. When passengers rely on that schedule and suffer a documented financial loss because the service arrives substantially late, the operator may be required to explain the failure with evidence. Unsupported references to traffic or weather may not be sufficient to defeat a consumer's claim.</p>
        </section>
        <p className="adb-disclaimer">This case study is prepared for legal education and public awareness from the news reports linked above. The signed original order has not been independently verified. It is not legal advice. Obtain and examine the certified order and case record before relying on the matter in any legal proceeding or academic citation.</p>
        <Link className="adb-back-bottom" to="/#case-studies"><FaArrowLeft /> Back to all case studies</Link>
      </article>
    </main>
    <Footer />
    <style>{`
      .adb-case{color:#172033;background:#fff;min-height:100vh}.adb-wrap{width:min(100% - 36px,1080px);margin:0 auto}.adb-hero{background:linear-gradient(135deg,#101d36,#17456c);color:#fff;padding:48px 0 56px}.adb-back,.adb-back-bottom{display:inline-flex;align-items:center;gap:8px;text-decoration:none;font-weight:700}.adb-back{color:#dbeafe;margin-bottom:26px}.adb-kicker{display:flex;gap:9px;align-items:center;color:#93c5fd;font-size:13px;font-weight:800;text-transform:uppercase;letter-spacing:.08em}.adb-hero h1{font-size:clamp(30px,5vw,46px);line-height:1.15;max-width:940px;margin:18px 0}.adb-lead{font-size:18px;line-height:1.7;color:#dbeafe;max-width:850px}.adb-facts{display:flex;flex-wrap:wrap;gap:10px;margin-top:26px}.adb-facts span{border:1px solid #55708f;border-radius:8px;padding:9px 12px;font-size:13px;color:#eff6ff}.adb-article{padding:36px 0 70px;font-size:16px;line-height:1.8}.adb-article section{margin:40px 0}.adb-article label{color:#2563eb;text-transform:uppercase;font-size:12px;font-weight:900;letter-spacing:.09em}.adb-article h2{font-size:clamp(25px,3vw,32px);line-height:1.25;color:#10243f;margin:8px 0 16px}.adb-article p,.adb-article li{color:#475569}.adb-article blockquote{margin:18px 0;padding:18px 22px;border-left:4px solid #2563eb;background:#eff6ff;color:#1e3a8a;font-size:17px}.adb-article small{color:#64748b}.adb-notice{display:flex;gap:14px;padding:18px;border:1px solid #fcd34d;background:#fffbeb;border-radius:12px;color:#92400e}.adb-notice p{margin:0;color:#78350f}.adb-notice svg{flex-shrink:0;margin-top:5px}.adb-table-wrap{overflow-x:auto;margin:18px 0}.adb-table-wrap table{width:100%;border-collapse:collapse;font-size:14px;line-height:1.55}.adb-table-wrap th{background:#132b4b;color:#fff;text-align:left}.adb-table-wrap th,.adb-table-wrap td{padding:12px 14px;border:1px solid #dbe3ed;vertical-align:top}.adb-table-wrap tbody tr:nth-child(even){background:#f8fafc}.adb-sources{display:grid;gap:12px}.adb-sources a{display:flex;align-items:center;gap:14px;padding:16px;border:1px solid #dbe3ed;border-radius:10px;text-decoration:none;color:#173e67}.adb-sources a>svg:first-child{font-size:20px;color:#2563eb;flex-shrink:0}.adb-sources a span{display:grid;gap:3px;flex:1}.adb-sources small{color:#64748b;line-height:1.5}.adb-sources a>svg:last-child{font-size:13px;color:#64748b}.adb-conclusion{padding:24px;border-radius:14px;background:#f8fafc;border:1px solid #dbe3ed}.adb-disclaimer{padding:16px;border-top:1px solid #e2e8f0;color:#64748b;font-size:13px}.adb-back-bottom{margin-top:20px;color:#2563eb}@media(max-width:700px){.adb-hero{padding:36px 0}.adb-wrap{width:min(100% - 28px,1080px)}.adb-article{font-size:15px}.adb-facts{display:grid}.adb-table-wrap table{font-size:12px}.adb-table-wrap th,.adb-table-wrap td{padding:9px}}
    `}</style>
  </>;
}
