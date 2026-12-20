import { FaArrowRight, FaCheckCircle, FaFileAlt, FaWhatsapp } from "react-icons/fa";
import { Link } from "react-router-dom";
import Header from "../../../home/components/Header";
import Footer from "../../../home/components/Footer";
import SEO from "../../../../shared/seo/SEO";
import { Styles } from "./LegalServiceDetailsPage";

const title = "Free Legal Consultation | Sanhita360";
const description = "Facing a legal challenge? Contact Sanhita360 for a free initial consultation. We will understand your concern and explain possible legal remedies and practical next steps.";
const contactUrl = "https://wa.me/919830015487?text=" + encodeURIComponent("Hello Sanhita360, I would like to request a free initial legal consultation. My legal concern is: ");

export default function FreeConsultationPage() {
  return <>
    <SEO title={title} description={description} canonical="/services/free-consultation" keywords={["free legal consultation", "legal support", "legal remedies", "Sanhita360"]} />
    <Header />
    <main className="ns-service-page ns-free-consultation-page">
      <section className="ns-service-hero"><div className="ns-service-wrap">
        <nav aria-label="Breadcrumb"><Link to="/">Home</Link><span>/</span><span>Legal Services</span><span>/</span><span>Free Consultation</span></nav>
        <p className="eyebrow">Sanhita360 · Initial Legal Guidance</p>
        <h1>Free Initial Legal Consultation</h1>
        <img className="ns-free-consultation-image" src="/images/consultataion/consultation.png" alt="Sanhita360 free legal consultation meeting" loading="eager" />
        <p>If you are facing a legal challenge and looking for support, get in touch with Sanhita360. We will first understand your situation and then explain the possible legal remedies and practical next steps that may be appropriate for your matter.</p>
        <a className="ns-free-consultation-hero-cta" href={contactUrl} target="_blank" rel="noopener noreferrer"><FaWhatsapp /> Request a Free Consultation <FaArrowRight /></a>
      </div></section>
      <section className="ns-service-body"><div className="ns-service-wrap ns-free-consultation-grid">
        <article>
          <section className="ns-service-card">
            <h2><FaCheckCircle /> How the Free Consultation Works</h2>
            <div className="ns-free-consultation-steps">
              <div><strong>01 · Tell us about your concern</strong><p>Briefly explain the issue, the people or organisations involved, important dates and what outcome you are seeking.</p></div>
              <div><strong>02 · Help us understand the facts</strong><p>Share the relevant background and, where available, key documents such as notices, agreements, orders, receipts or correspondence. Please do not send original documents.</p></div>
              <div><strong>03 · Explore possible legal remedies</strong><p>After understanding the information provided, we will discuss potential legal routes, relevant processes and practical options that may suit your circumstances.</p></div>
              <div><strong>04 · Understand the next steps</strong><p>We will explain what further information or professional assistance may be required and whether the matter falls within the services Sanhita360 can facilitate.</p></div>
            </div>
          </section>
          <section className="ns-service-card">
            <h2><FaFileAlt /> Matters You Can Discuss</h2>
            <p>You may contact us about civil and property disputes, consumer grievances, banking and financial disputes, documentation and registration concerns, tenancy matters, criminal-law procedures, cyber-related complaints and other legal issues. The assistance available will depend on the facts, location, urgency and nature of the matter.</p>
          </section>
        </article>
        <aside>
          <div className="ns-service-cta"><h2>Talk to Sanhita360</h2><p>Start by sharing a short summary of your legal concern. We will get back to understand the matter and discuss the next steps.</p><a href={contactUrl} target="_blank" rel="noopener noreferrer"><FaWhatsapp /> Contact for Free Consultation <FaArrowRight /></a></div>
          <div className="ns-service-note"><strong>Important Information</strong><p>The initial consultation is free and intended to understand your concern and explain possible options. It does not guarantee a particular outcome, constitute a formal legal opinion or automatically create an advocate-client relationship. Court representation, drafting, detailed opinions and other paid services, if available, will be discussed separately with their scope and fees before you decide to proceed. For urgent matters or limitation deadlines, seek advice from a qualified advocate without delay.</p></div>
        </aside>
      </div></section>
    </main>
    <Footer />
    <style>{`
      .ns-free-consultation-image{display:block;width:100%;max-width:960px;aspect-ratio:16/9;object-fit:cover;border-radius:16px;margin:22px 0 8px;box-shadow:0 14px 36px rgba(15,23,42,.16)}
      .ns-free-consultation-page .ns-free-consultation-hero-cta{display:inline-flex;align-items:center;gap:10px;margin-top:16px;padding:14px 19px;border-radius:10px;background:#16a34a;color:#fff;text-decoration:none;font-weight:800}
      .ns-free-consultation-grid{display:grid;grid-template-columns:minmax(0,1fr) 340px;gap:28px;align-items:start}
      .ns-free-consultation-grid aside{position:sticky;top:100px}
      .ns-free-consultation-steps{display:grid;gap:16px}
      .ns-free-consultation-steps>div{padding:18px;border:1px solid #dbeafe;border-radius:12px;background:#f8fbff}
      .ns-free-consultation-steps strong{color:#1e3a8a}
      .ns-free-consultation-steps p{margin:7px 0 0;color:#475569;line-height:1.75}
      .ns-free-consultation-grid .ns-service-cta a{display:flex;align-items:center;gap:9px;width:fit-content}
      @media(max-width:850px){.ns-free-consultation-grid{grid-template-columns:1fr}.ns-free-consultation-grid aside{position:static}}
    `}</style>
    <Styles />
  </>;
}
