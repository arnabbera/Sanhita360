import { useState } from "react";
import { Link } from "react-router-dom";
import { FaArrowRight, FaCheckCircle, FaFileAlt } from "react-icons/fa";
import Header from "../../../home/components/Header";
import Footer from "../../../home/components/Footer";
import SEO from "../../../../shared/seo/SEO";
import { Styles } from "./LegalServiceDetailsPage";

const title = "Searching, Sale Agreement and Registration Support in Kolkata";
const description = "We help buyers verify property documents, prepare the Agreement for Sale, complete property registration and coordinate mutation in Kolkata and across serviceable areas of West Bengal.";
const steps = [
  { title: "Property Searching & Document Verification", description: "Review the available title deeds, chain of ownership, land and municipal records, tax receipts and property particulars. Coordinate relevant searches and checks for mortgages, encumbrances and other transaction risks before you commit." },
  { title: "Agreement for Sale", description: "Support preparation and review of the Agreement for Sale, including the property schedule, payment stages, possession, responsibilities of the parties and agreed timelines. Identify missing documents and conditions that need to be resolved before completion." },
  { title: "Registration Support", description: "Coordinate deed preparation, document readiness, the applicable stamp-duty and registration-fee assessment, appointments and execution requirements with the parties and relevant professionals. Help organise the registered documents and transaction records afterward." },
  { title: "Mutation Coordination", description: "Help organise the application and supporting documents for the relevant municipal or land-record authority and coordinate follow-up. Requirements and timelines depend on the property and authority concerned." },
];

export default function PropertyRegistrationPage() {
  const [copyStatus, setCopyStatus] = useState("");
  const shareUrl = "https://www.sanhita360.com/services/property-registration";
  const copyLink = async () => {
    try { await navigator.clipboard.writeText(shareUrl); setCopyStatus("Link copied"); }
    catch { setCopyStatus("Please copy the link below"); }
  };
  const contact = `https://wa.me/919830015487?text=${encodeURIComponent("Hello Sanhita360, I need support with property searching, an Agreement for Sale, registration or mutation. The property is located in: ")}`;
  return <>
    <SEO title="Property Search, Sale Agreement & Registration Support in Kolkata" description={description} canonical="/services/property-registration" image="/images/Legal-services/property-registration.png" />
    <Header />
    <main className="ns-service-page">
      <section className="ns-service-hero"><div className="ns-service-wrap">
        <nav aria-label="Breadcrumb"><Link to="/">Home</Link><span>/</span><span>Legal Services</span><span>/</span><span>Property Registration</span></nav>
        <p className="eyebrow">Sanhita360 · Property Registration</p>
        <h1>{title}</h1><p>{description}</p>
        <img src="/images/Legal-services/property-registration.png" alt="A young advocate in a white shirt and black blazer advising a couple on property registration documents at Sanhita360" width="1672" height="941" fetchPriority="high" style={{ display: "block", width: "100%", height: "auto", marginTop: 28, borderRadius: 16 }} />
      </div></section>
      <section className="ns-service-body"><div className="ns-service-wrap ns-service-grid"><article>
        <div className="ns-service-card ns-service-assistance"><h2><FaCheckCircle /> How We Can Help</h2>
          <p className="ns-service-intro">From checking the available documents before purchase to coordinating the steps after registration, we help you keep the transaction organised and understand what needs attention.</p>
          <div className="ns-assistance-grid">{steps.map((step) => <section key={step.title}><FaCheckCircle /><div><h3>{step.title}</h3><p>{step.description}</p></div></section>)}</div>
        </div>
        <div className="ns-service-card"><h2><FaFileAlt /> Documents to Keep Ready</h2><ul>{["Current title deed and earlier chain deeds", "Available mutation and land records", "Recent municipal or property-tax receipts", "Property schedule, sanctioned plan and approvals, where applicable", "Seller’s identity and authority documents", "Existing agreement, loan or mortgage papers, where applicable"].map((item) => <li key={item}><FaFileAlt />{item}</li>)}</ul><p>The final checklist depends on whether the property is a flat, house, land or another type of interest.</p></div>
        <div className="ns-service-card"><h2>How to Get Started</h2><ol><li>Share the property location, type and present stage of the purchase.</li><li>Discuss the available records and the support you require.</li><li>Confirm the scope, serviceability, professional fees and applicable government charges before proceeding.</li></ol></div>
        <section id="free-consultation" className="ns-service-card ns-free-consultation" aria-labelledby="free-consultation-heading">
          <h2 id="free-consultation-heading"><FaCheckCircle /> Free Initial Consultation</h2>
          <p>If you are facing a legal challenge and looking for support, contact Sanhita360 for a free initial consultation. We will listen to your concerns, understand the facts and documents relating to your matter, and explain the possible legal remedies and practical next steps that may best suit your situation.</p>
          <p>Share a brief summary of your issue first. After understanding the matter, we can discuss the appropriate route, the type of professional assistance that may be required and whether the matter falls within our service scope.</p>
          <a className="ns-free-consultation-button" href={contact} target="_blank" rel="noopener noreferrer">Request Your Free Consultation <FaArrowRight /></a>
          <small>This is an initial discussion to understand your matter and available options. It does not guarantee a particular outcome or create an advocate-client relationship. Any further paid services, professional representation or third-party costs will be discussed separately before you decide to proceed.</small>
        </section>
        <div className="ns-service-card"><h2>Service Area</h2><p>Kolkata and serviceable areas of West Bengal. Please confirm availability for the property’s location and the relevant registration or mutation authority.</p></div>
      </article><aside>
        <div className="ns-service-cta"><h2>Planning a Property Purchase?</h2><p>Tell us where the property is located and whether you need searching, agreement, registration or mutation support.</p><a href={contact} target="_blank" rel="noopener noreferrer">Discuss Your Property Requirements <FaArrowRight /></a></div>
        <div className="ns-service-note"><strong>Before You Proceed</strong><p>Checks depend on the records and searches available. Registration does not by itself guarantee clear title, and mutation is not proof of ownership. Government charges and professional fees depend on the transaction; no approval or completion timeline is guaranteed.</p></div>
      </aside></div></section>
      <section className="ns-service-wrap ns-property-share" aria-labelledby="property-share-heading">
        <h2 id="property-share-heading">Share this page</h2>
        <p>Help someone planning a property purchase find document and registration support.</p>
        <div className="ns-property-share-actions">
          <a href={"https://www.facebook.com/sharer/sharer.php?u=" + encodeURIComponent(shareUrl)} target="_blank" rel="noopener noreferrer" aria-label="Share on Facebook">Facebook</a>
          <a href={"https://twitter.com/intent/tweet?text=" + encodeURIComponent(title + " — Sanhita360") + "&url=" + encodeURIComponent(shareUrl)} target="_blank" rel="noopener noreferrer" aria-label="Share on X">X</a>
          <button type="button" onClick={copyLink}>Copy Link</button>
        </div>
        <p role="status" aria-live="polite">{copyStatus}</p>
        {copyStatus === "Please copy the link below" && <input aria-label="Page link to copy" readOnly value={shareUrl} onFocus={(event) => event.target.select()} style={{width:"100%"}} />}
      </section>
      <style>{`
        .ns-free-consultation{scroll-margin-top:110px;border:1px solid #bfdbfe;background:linear-gradient(135deg,#eff6ff,#fff)}
        .ns-free-consultation>p{color:#475569;line-height:1.8}
        .ns-free-consultation-button{display:inline-flex;align-items:center;gap:9px;margin:8px 0 14px;padding:13px 18px;border-radius:10px;background:#1d4ed8;color:#fff;text-decoration:none;font-weight:800}
        .ns-free-consultation small{display:block;color:#64748b;line-height:1.65}
        .ns-property-share{padding:28px;margin-bottom:40px;border:1px solid #e2e8f0;border-radius:16px;background:#fff}
        .ns-property-share h2{margin:0 0 10px;color:#0f172a}.ns-property-share p{color:#64748b;line-height:1.6}
        .ns-property-share-actions{display:flex;flex-wrap:wrap;gap:12px}
        .ns-property-share-actions a,.ns-property-share-actions button{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:44px;padding:11px 18px;border:0;border-radius:9px;background:#2563eb;color:#fff;text-decoration:none;font:inherit;font-weight:700;cursor:pointer}
        .ns-property-share-actions a:nth-child(2){background:#17202b}.ns-property-share-actions button{background:#334155}
        .ns-property-share-actions a:focus-visible,.ns-property-share-actions button:focus-visible{outline:3px solid #d9a243;outline-offset:3px}
      `}</style>
    </main><Footer /><Styles />
  </>;
}
