import { useState } from "react";
import { Link } from "react-router-dom";
import { FaArrowRight, FaCheckCircle, FaFileAlt, FaBalanceScale, FaShoppingCart, FaRupeeSign, FaShieldAlt, FaTwitter } from "react-icons/fa";
import Header from "../../../home/components/Header";
import Footer from "../../../home/components/Footer";
import SEO from "../../../../shared/seo/SEO";
import { Styles } from "./LegalServiceDetailsPage";

const title = "Consumer Protection & Consumer Dispute Legal Guidance";
const description = "Understand consumer rights and complaint procedures under the Consumer Protection Act, 2019. Sanhita360 shares legal information and guidance on defective goods, deficient services, online shopping, refunds, banking, insurance and consumer disputes in Kolkata and West Bengal.";
const assistance = [
  {
    title: "Defective Goods & Product Issues",
    description: "Problems with goods that are faulty, damaged, unsafe, incomplete or materially different from what was promised.",
    examples: ["A newly purchased phone, appliance or vehicle repeatedly malfunctions or stops working during the warranty period.", "A product arrives broken, expired, counterfeit, missing parts or materially different from its description or sample.", "A manufacturer or seller refuses a valid repair, replacement or warranty request without a reasonable explanation."],
    support: ["Help identify whether the issue may amount to a product defect, defective goods or an unsafe-goods concern.", "Organise the invoice, warranty, photographs, service-centre reports and written communications.", "Explain the general remedies that may be claimed, such as repair, replacement, refund or compensation, depending on the facts and applicable law."]
  },
  {
    title: "Online Shopping & E-commerce",
    description: "Disputes involving online marketplaces, shopping apps, sellers, delivery partners, digital purchases and online returns.",
    examples: ["An order is not delivered, is delivered to the wrong address, or contains a different or lower-value item.", "A return is accepted but the refund is withheld, delayed or repeatedly promised without being processed.", "A marketplace or seller rejects a return or warranty request contrary to the stated policy or applicable consumer rules.", "A paid order is cancelled by the seller/platform without a proper refund or explanation."],
    support: ["Prepare a clear order-to-resolution timeline using order IDs, invoices, tracking records, unboxing evidence and support-ticket history.", "Explain how to escalate through the seller, marketplace grievance officer and National Consumer Helpline.", "Provide general information about consumer complaint options where platform-level resolution fails."]
  },
  {
    title: "Deficiency in Services",
    description: "Cases where a paid or promised service is not provided, is incomplete, delayed, negligent or materially below the agreed standard, where consumer law applies.",
    examples: ["A repair centre, installation provider or service contractor fails to complete the promised work or causes damage.", "A travel, hotel, transport or event booking is cancelled, materially changed or not honoured as confirmed.", "A telecom, internet, utility or other service suffers repeated unresolved failures despite complaints.", "A paid service provider delays delivery or withholds a promised service without a valid reason."],
    support: ["Help compare the service promised with what was actually delivered and identify the alleged service failure.", "Organise contracts, booking confirmations, payment proofs, service requests, photographs and complaint replies.", "Explain possible routes for seeking performance, refund or compensation, subject to statutory coverage and any applicable exclusions."]
  },
  {
    title: "Unfair Trade Practices",
    description: "Cases involving deceptive or misleading methods used to promote, sell or supply goods or services, or other conduct recognised as an unfair trade practice under applicable consumer law.",
    examples: ["False claims about a product's quality, performance, approval, origin, benefits or warranty used to induce a purchase.", "A misleading advertisement, fake discount, bait offer or promotional claim that hides important conditions.", "Important charges, fees, renewal terms, cancellation conditions or limitations are concealed until after the consumer commits.", "A seller or service provider makes a false representation that goods are new, genuine, approved or of a particular standard.", "A consumer is pressured into buying an unwanted product/service, or a promised gift, prize or promotional benefit is not provided as represented."],
    support: ["Examine the advertisement, product listing, offer terms, invoice, screenshots and communications to identify the specific representation or practice complained of.", "Help preserve dated screenshots, archived offer details, bills and evidence showing how the representation affected the transaction.", "Explain the difference between an individual refund/compensation grievance and information that may be reported to the appropriate consumer authority, including the CCPA where relevant.", "Provide general guidance on framing the grievance and identifying the relief or corrective action that may be requested."],
    note: "Not every disappointing purchase or price difference automatically amounts to an unfair trade practice. The exact representation, conduct, evidence and statutory definition must be examined."
  },
  {
    title: "Misleading Advertisements & False Claims",
    description: "Complaints about advertisements, endorsements or promotional material that may mislead consumers about a product or service.",
    examples: ["A health, education, financial or technology product is promoted with unsubstantiated results, guarantees or success rates.", "An advertisement omits material qualifications or uses a celebrity/influencer endorsement that misrepresents the product.", "A 'limited-time' discount or comparative claim is presented in a way that may deceive consumers."],
    support: ["Help capture the advertisement, date, source, claim and relevant product or service details.", "Explain the general consumer complaint route and when a matter may be brought to the attention of the appropriate authority.", "Help organise evidence and distinguish a misleading-advertisement concern from a private contractual or refund dispute."]
  },
  {
    title: "Product Liability & Unsafe Goods",
    description: "Cases involving harm or loss allegedly caused by a defective product, a manufacturing/design defect, inadequate warnings or deficient product instructions.",
    examples: ["An electrical appliance overheats, catches fire or causes property damage during normal use.", "A product causes injury because of an alleged defect or missing safety warning.", "A product lacks essential instructions, safety information or warnings relevant to its proper use."],
    support: ["Help create an incident chronology and list the product, batch/serial number, purchase details and nature of the harm.", "Identify documents that may be important, such as photographs, medical or repair records, expert reports and preserved product packaging.", "Explain in general terms the product-liability concepts and consumer-law routes that may be relevant. Urgent safety or medical issues should be addressed with the appropriate authorities and professionals."]
  },
  {
    title: "Complaint Documentation & Evidence",
    description: "Practical help in arranging the records needed to explain a consumer grievance clearly and consistently.",
    examples: ["The consumer has multiple complaint numbers, emails, calls and partial refund records.", "The seller disputes the purchase, delivery, defect or earlier promise.", "The consumer is unsure what documents to retain before approaching a helpline or Commission."],
    support: ["Create a date-wise chronology and identify missing information or inconsistent records.", "Prepare a document checklist and organise bills, payment proofs, screenshots, notices and replies.", "Explain how to state the issue, the loss suffered and the relief being requested in clear factual language."]
  },
  {
    title: "Consumer Commission Procedure & Remedies",
    description: "General information about the consumer dispute redressal system and the steps involved in pursuing a complaint.",
    examples: ["A seller/platform has not resolved the grievance despite written escalation.", "The consumer wants to understand the appropriate Consumer Commission, limitation and filing requirements.", "A consumer needs to understand a notice, written version, hearing, settlement or appeal stage."],
    support: ["Explain the broad roles of District, State and National Consumer Commissions and the importance of checking jurisdiction and limitation.", "Provide general information about filing, supporting documents, notices, responses, mediation and appeals.", "Explain possible statutory reliefs such as removal of defects, replacement, refund, compensation, discontinuance of an unfair practice or costs, where legally available."],
    note: "The appropriate forum, limitation period, procedure and relief depend on the transaction, value, location, parties and current law. These must be verified for each matter."
  }
];
const documents = ["Invoice, bill, receipt or proof of payment","Order confirmation, booking details or service agreement","Warranty, guarantee and product or service description","Emails, chats, SMS messages and complaint-ticket numbers","Photographs, videos, inspection reports or proof of defect","Refund, return, cancellation or rejection communications","A dated chronology of events and the relief sought"];

export default function ConsumerProtectionPage() {
  const [copyStatus, setCopyStatus] = useState("");
  const shareUrl = "https://www.sanhita360.com/services/consumer-protection";
  const copyLink = async () => {
    try { await navigator.clipboard.writeText(shareUrl); setCopyStatus("Link copied"); }
    catch { setCopyStatus("Please copy the link below"); }
  };
  const contact = "https://wa.me/919830015487?text=" + encodeURIComponent("Hello Sanhita360, I need legal assistance with a consumer dispute. The issue concerns: ");
  return <>
    <SEO title="Consumer Protection Act 2019: Consumer Rights & Complaint Guidance in Kolkata" description={description} canonical="/services/consumer-protection" image="/images/Legal-services/consumer-protection.png?v=20261218" keywords={["Consumer Protection Act 2019 Kolkata","consumer rights Kolkata","consumer complaint procedure West Bengal","consumer commission Kolkata","consumer dispute guidance","online shopping refund complaint India","deficiency in service consumer complaint","banking insurance consumer grievance"]} />
    <Header />
    <main className="ns-service-page">
      <section className="ns-service-hero"><div className="ns-service-wrap">
        <nav aria-label="Breadcrumb"><Link to="/">Home</Link><span>/</span><span>Legal Services</span><span>/</span><span>Consumer Protection</span></nav>
        <p className="eyebrow">Sanhita360 · Consumer Protection</p>
        <h1>{title}</h1><p>{description}</p>
        <div className="ns-consumer-hero-points"><span><FaShoppingCart /> Online shopping disputes</span><span><FaRupeeSign /> Refund & compensation claims</span><span><FaBalanceScale /> Consumer Commission support</span></div>
        <img src="/images/Legal-services/consumer-protection.png" alt="Consumer protection and legal guidance for consumer complaints" width="1200" height="675" fetchPriority="high" style={{display:"block",width:"100%",height:"auto",marginTop:28,borderRadius:16}} />
      </div></section>
      <section className="ns-service-body"><div className="ns-service-wrap ns-service-grid"><article>
        <div className="ns-service-card"><h2><FaShieldAlt /> Protecting Your Consumer Rights</h2><p>When a seller, manufacturer or service provider does not resolve a genuine grievance, you may have remedies under the Consumer Protection Act, 2019 and other applicable laws. Sanhita360 helps you understand the issue, organise the evidence and identify a practical legal route based on the facts.</p><p>Sanhita360 currently offers this support free of charge as consumer-awareness information and general grievance guidance. We focus on clear documentation, understanding the appropriate forum and identifying practical next steps. A refund or compensation is not automatic; available relief depends on the evidence, applicable law and decision of the competent authority or Commission.</p></div>
        <div className="ns-service-card ns-service-assistance"><h2><FaCheckCircle /> Consumer Matters We Assist With</h2><p className="ns-service-intro">Our consumer protection service can assist with:</p><div className="ns-assistance-grid">{assistance.map((item, index) => <section className="ns-assistance-item" key={item.title}><div className="ns-assistance-heading"><FaCheckCircle /><div><h3>{item.title}</h3><p>{item.description}</p></div></div><details className="ns-assistance-details"><summary><span>View case examples &amp; our support</span><span className="ns-assistance-toggle" aria-hidden="true">+</span></summary><div className="ns-assistance-expanded"><h4>Examples of matters</h4><ul>{item.examples.map((example) => <li key={example}>{example}</li>)}</ul><h4>How Sanhita360 can help</h4><ul>{item.support.map((point) => <li key={point}>{point}</li>)}</ul>{item.note && <p className="ns-assistance-note"><strong>Important:</strong> {item.note}</p>}</div></details></section>)}</div></div>
        <div className="ns-service-card"><h2><FaFileAlt /> Documents to Keep Ready</h2><p>The exact checklist depends on the product, service and relief sought.</p><ul>{documents.map((item) => <li key={item}><FaFileAlt />{item}</li>)}</ul></div>
        <div className="ns-service-card ns-consumer-process"><h2>How the Consumer Grievance Process Works</h2><p className="ns-consumer-process-intro">Every consumer dispute is different. Our step-by-step guidance helps you understand the issue, organise the relevant information and identify practical avenues for seeking a resolution.</p><ol className="ns-consumer-process-list"><li><div><h3>Understand Your Grievance</h3><p>Tell us about the product or service, what went wrong, when the transaction took place, the loss or inconvenience you experienced and any steps you have already taken to resolve the matter.</p></div></li><li><div><h3>Examine the Facts and Supporting Documents</h3><p>We help you organise the relevant records, including invoices, payment receipts, warranties, agreements, order details, emails, messages and earlier complaint communications. This creates a clear picture of the dispute and the available evidence.</p></div></li><li><div><h3>Identify the Appropriate Grievance-Redressal Channel</h3><p>Depending on the nature of the complaint, we explain possible routes such as approaching the seller, manufacturer or service provider, escalating the matter to the company's grievance officer, contacting the National Consumer Helpline, exploring mediation where available, or approaching the appropriate Consumer Commission.</p></div></li><li><div><h3>Organise Your Complaint and Filing Documents</h3><p>We guide you in preparing a clear statement of events, arranging supporting evidence and understanding the general documentation and procedural requirements for a consumer complaint. Formal pleadings, legal representation and appearances before Consumer Commissions are outside the scope of Sanhita360's current services.</p></div></li><li><div><h3>Understand Your Options and Next Steps</h3><p>We explain possible responses from the opposite party, available settlement options, the general hearing and complaint procedure, and further remedies that may be available under consumer protection law, helping you make an informed decision about how to proceed.</p></div></li></ol></div>
        <div className="ns-service-card"><h2>Possible Consumer Remedies</h2><p>Depending on the facts and the forum’s powers, relief may include removal of a defect, replacement, refund, compensation, discontinuance of an unfair trade practice, withdrawal of hazardous goods or costs. The Consumer Commission decides what relief, if any, is justified on the evidence.</p></div>
        <div className="ns-service-card"><h2>Service Area & Consultation</h2><p>Free initial consumer-awareness consultations are available for consumer matters from Kolkata and other locations in India. We can explain general complaint procedures, document organisation and publicly available resources. Forum, territorial and pecuniary jurisdiction, limitation and representation requirements depend on the individual facts and should be independently verified.</p></div>
      </article><aside>
        <div className="ns-service-cta"><h2>Need Help Understanding a Consumer Dispute?</h2><p>Ask for free consumer-awareness guidance. Share a short summary of the issue and we can help you understand general procedures, documents and official grievance-redressal options.</p><a href={contact} target="_blank" rel="noopener noreferrer">Request Free Guidance <FaArrowRight /></a></div>
        <div className="ns-service-note"><strong>Scope of Free Support</strong><p>Sanhita360 currently provides free consumer-awareness information and general grievance-procedure guidance. This is an educational support service, not formal legal advice or legal representation. Sanhita360 is not a law firm and does not act as an advocate or appear for consumers before any court or Consumer Commission. Users remain responsible for verifying applicable law, limitation periods, filing requirements and taking their own legal decisions. No outcome is guaranteed.</p></div>
        <div className="ns-service-note"><strong>Useful Official Resource</strong><p>Consumers may also approach the National Consumer Helpline for official grievance-redressal support. Sanhita360 guidance is free at present.</p><a href="https://consumerhelpline.gov.in/" target="_blank" rel="noopener noreferrer">National Consumer Helpline <FaArrowRight /></a></div>
      </aside></div></section>
      <style>{`
        .ns-consumer-process-intro{margin-bottom:22px;line-height:1.7}
        .ns-consumer-process-list{list-style:none!important;counter-reset:consumer-step;margin:0!important;padding:0!important;display:grid;grid-template-columns:1fr;gap:16px}
        .ns-consumer-process-list>li{counter-increment:consumer-step;display:grid!important;grid-template-columns:46px minmax(0,1fr);gap:14px;align-items:start;margin:0!important;padding:18px!important;border:1px solid #dbe4ef;border-radius:12px;background:#f8fbff}
        .ns-consumer-process-list>li::before{content:counter(consumer-step);display:grid;place-items:center;width:38px;height:38px;border-radius:50%;background:#174a80;color:#fff;font-size:17px;font-weight:800;line-height:1}
        .ns-consumer-process-list h3{margin:2px 0 7px;color:#17345b;font-size:18px;line-height:1.35}
        .ns-consumer-process-list p{margin:0;line-height:1.7;color:#475569}
        @media(max-width:640px){.ns-consumer-process-list>li{grid-template-columns:36px minmax(0,1fr);gap:10px;padding:14px!important}.ns-consumer-process-list>li::before{width:32px;height:32px;font-size:15px}.ns-consumer-process-list h3{font-size:16px}}
        .ns-assistance-grid{display:grid;grid-template-columns:1fr;gap:14px}
        .ns-assistance-item{display:block!important;padding:20px!important;border:1px solid #dbe4ef!important;border-radius:14px!important;background:#fff!important}
        .ns-assistance-heading{display:flex;gap:12px;align-items:flex-start}
        .ns-assistance-heading>svg{flex:0 0 auto;margin-top:5px;color:#15803d}
        .ns-assistance-heading h3{margin:0 0 6px;color:#17345b}
        .ns-assistance-heading p{margin:0;line-height:1.65;color:#475569}
        .ns-assistance-details{margin:16px 0 0 30px;border-top:1px solid #e2e8f0;padding-top:12px}
        .ns-assistance-details summary{display:flex;align-items:center;justify-content:space-between;gap:12px;cursor:pointer;list-style:none;color:#174a80;font-weight:750}
        .ns-assistance-details summary::-webkit-details-marker{display:none}
        .ns-assistance-toggle{display:inline-grid;place-items:center;width:28px;height:28px;border-radius:50%;background:#eaf2fb;color:#174a80;font-size:21px;line-height:1;flex:0 0 auto}
        .ns-assistance-details[open] .ns-assistance-toggle{transform:rotate(45deg)}
        .ns-assistance-expanded{padding:12px 2px 0}
        .ns-assistance-expanded h4{margin:12px 0 6px;color:#1e3554;font-size:15px}
        .ns-assistance-expanded ul{margin:0;padding-left:20px}
        .ns-assistance-expanded li{margin:5px 0;line-height:1.65;color:#475569}
        .ns-assistance-note{margin:12px 0 0;padding:11px 13px;background:#fff8e7;border-left:3px solid #d69e22;border-radius:5px;color:#684d12;line-height:1.6}
        @media(max-width:640px){.ns-assistance-item{padding:16px!important}.ns-assistance-details{margin-left:0}.ns-assistance-details summary{font-size:14px}}
      `}</style>
      <section className="ns-service-wrap ns-property-share"><h2>Share this page</h2><p>Help someone understand the legal options available in a consumer dispute.</p><div className="ns-property-share-actions"><a href={"https://www.facebook.com/sharer/sharer.php?u=" + encodeURIComponent(shareUrl)} target="_blank" rel="noopener noreferrer">Facebook</a><a className="ns-share-x-button" aria-label="Share this Consumer Protection service page on X" title="Share on X" href={"https://twitter.com/intent/tweet?text=" + encodeURIComponent(title + " — Sanhita360") + "&url=" + encodeURIComponent(shareUrl + "?share=consumer-protection-card-v1")} target="_blank" rel="noopener noreferrer"><FaTwitter aria-hidden="true" /> Share on X</a><button type="button" onClick={copyLink}>Copy Link</button></div><p role="status" aria-live="polite">{copyStatus}</p>{copyStatus === "Please copy the link below" && <input aria-label="Page link to copy" readOnly value={shareUrl} onFocus={(event) => event.target.select()} style={{width:"100%"}} />}</section>
    </main><Footer /><Styles />
  </>;
}
