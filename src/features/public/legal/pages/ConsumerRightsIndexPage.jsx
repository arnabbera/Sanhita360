import { Link } from "react-router-dom";
import { FaArrowRight, FaCreditCard, FaCar, FaFileInvoiceDollar, FaBalanceScale, FaPhoneAlt, FaTwitter } from "react-icons/fa";
import Header from "../../../home/components/Header";
import Footer from "../../../home/components/Footer";
import SEO from "../../../../shared/seo/SEO";

const articles = [
  {
    title: "Credit Reports & Debt Collectors: FCRA and FDCPA Rights",
    description: "A U.S. consumer guide to disputing inaccurate credit-report entries, requesting debt validation, dealing with unlawful collection calls and escalating complaints.",
    category: "Credit Reporting & Debt Collection",
    date: "U.S. Consumer Rights",
    path: "/consumer-rights/credit-report-errors-debt-collection-fcra-fdcpa",
    icon: FaFileInvoiceDollar,
    theme: "credit",
    image: "/images/US-consumer/Credit%20Reports%20%20Debt%20Collectors.jpeg",
    badge: "FCRA · FDCPA",
  },
  {
    title: "Defective Products, Lemon Laws & Warranty Rights",
    description: "Understand Magnuson-Moss warranty protections, independent repair rights, state lemon laws, UCC implied warranties and when refund or replacement may be available.",
    category: "Product Warranties & Lemon Laws",
    date: "U.S. Consumer Rights",
    path: "/consumer-rights/defective-products-lemon-laws-warranty-rights",
    icon: FaCar,
    theme: "warranty",
    image: "/images/US-consumer/defective-products-lemon-laws-warranty-rights.jpg",
    badge: "MAGNUSON-MOSS · UCC",
  },
  {
    title: "Robocalls, Spam Texts & Telemarketer Harassment",
    description: "Understand TCPA consent rules, STOP opt-outs, the National Do Not Call Registry, telemarketing exemptions, evidence logs and FTC/FCC complaint options.",
    category: "Robocalls & Telemarketing",
    date: "U.S. Consumer Rights",
    path: "/consumer-rights/robocalls-spam-texts-telemarketer-harassment",
    icon: FaPhoneAlt,
    theme: "calls",
    image: "/images/US-consumer/robocalls-spam-texts-tcpa-tsr.jpg",
    badge: "TCPA · TSR",
  },
  {
    title: "Tenant Rights, Security Deposits & Eviction Protections",
    description: "A U.S. renter guide to Fair Housing Act protections, habitable housing, security-deposit returns, eviction procedure, illegal lockouts and tenant-screening report disputes.",
    category: "Renters & Housing",
    date: "U.S. Consumer Rights",
    path: "/consumer-rights/tenant-rights-security-deposits-eviction-protections",
    icon: FaBalanceScale,
    theme: "housing",
    image: "/images/US-consumer/tenant-rights.jpeg",
    badge: "FHA · FCRA · STATE LAW",
  },
  {
    title: "Unauthorized Charges, Billing Errors & Credit Card Chargebacks",
    description: "Learn how to dispute unauthorized credit-card charges, billing errors, debit-card transactions and ACH transfers under the FCBA, EFTA and Regulation E.",
    category: "Credit Cards, Debit Cards & ACH",
    date: "U.S. Consumer Rights",
    path: "/consumer-rights/unauthorized-charges-billing-errors-credit-card-chargebacks",
    icon: FaCreditCard,
    theme: "payments",
    image: "/images/US-consumer/unauthorized-charges-billing-errors-chargebacks.jpg",
    badge: "FCBA · EFTA",
  },
];

export default function ConsumerRightsIndexPage() {
  return <>
    <SEO
      title="Consumer Rights for U.S. Citizens | Sanhita360"
      description="Browse all Sanhita360 U.S. consumer rights articles, including FCRA credit-report disputes, FDCPA debt collection, defective products, state lemon laws, warranty rights, credit-card chargebacks and EFTA protections."
      canonical="https://www.sanhita360.com/consumer-rights"
      keywords={["U.S. consumer rights articles","FCRA credit report disputes","FDCPA debt collection","Magnuson-Moss warranty","state lemon laws","FCBA billing errors","EFTA unauthorized transfers"]}
    />
    <Header />
    <main className="consumer-hub">
      <header className="consumer-hub-hero">
        <div className="consumer-hub-inner">
          <p className="consumer-hub-eyebrow">FREE RESOURCES · UNITED STATES</p>
          <h1>Consumer Rights for U.S. Citizens</h1>
          <p>Explore practical, source-based guides explaining your rights as a consumer in the United States—from credit reporting and debt collection to defective products, warranties and payment disputes.</p>
          <div className="consumer-hub-stats"><span>Federal consumer laws</span><span>Practical dispute steps</span><span>Official legal references</span></div>
        </div>
      </header>
      <section className="consumer-hub-content">
        <div className="consumer-hub-heading">
          <div><span>KNOW YOUR RIGHTS</span><h2>U.S. Consumer Rights Articles</h2><p>Browse all published guides. Each card opens a detailed article with applicable federal statutes, government references and practical steps for consumers.</p></div>
          <strong>{articles.length} Guides</strong>
        </div>
        <div className="consumer-hub-grid">
          {articles.map((article) => {
            const Icon = article.icon;
            return <article className="consumer-hub-card" key={article.path}>
              <div className={`consumer-hub-card-visual ${article.theme}`}>
                {article.image ? (
                  <img
                    src={article.image}
                    alt={article.title}
                    loading="lazy"
                    decoding="async"
                  />
                ) : (
                  <>
                    <span className="consumer-hub-visual-label">SANHITA360 · U.S. CONSUMER RIGHTS</span>
                    <Icon aria-hidden="true" />
                    <b>{article.badge}</b>
                  </>
                )}
              </div>
              <div className="consumer-hub-card-body">
                <span className="consumer-hub-category">{article.category}</span>
                <h3>{article.title}</h3>
                <div className="consumer-hub-date"><FaBalanceScale aria-hidden="true" /> {article.date}</div>
                <p>{article.description}</p>
                <div className="consumer-hub-card-actions">
                  <Link to={article.path}>Read Article <FaArrowRight aria-hidden="true" /></Link>
                  <a
                    className="consumer-hub-share-x"
                    href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(article.title)}&url=${encodeURIComponent(`https://www.sanhita360.com${article.path}`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Share ${article.title} on X`}
                  ><FaTwitter aria-hidden="true" /> Share on X</a>
                </div>
              </div>
            </article>;
          })}
        </div>
        <div className="consumer-hub-disclaimer"><FaBalanceScale aria-hidden="true" /><p><b>U.S.-specific legal information:</b> These guides explain federal law and identify where state laws may differ. They are educational resources, not a substitute for advice from an attorney licensed in the relevant state.</p></div>
      </section>
    </main>
    <Footer />
    <style>{`
      .consumer-hub{min-height:70vh;background:#f8fafc;color:#17243a}
      .consumer-hub-hero{padding:58px 20px 62px;background:linear-gradient(125deg,#10213d,#174b75 65%,#2563a0);color:#fff}
      .consumer-hub-inner{max-width:1160px;margin:auto}
      .consumer-hub-eyebrow{color:#fbbf24;font-size:12px;font-weight:800;letter-spacing:.14em;margin:0 0 12px}
      .consumer-hub-hero h1{font-size:clamp(36px,5vw,54px);line-height:1.12;margin:0 0 14px}
      .consumer-hub-hero p:not(.consumer-hub-eyebrow){max-width:850px;color:#dbeafe;font-size:18px;line-height:1.7;margin:0}
      .consumer-hub-stats{display:flex;flex-wrap:wrap;gap:10px;margin-top:24px}
      .consumer-hub-stats span{padding:8px 13px;border:1px solid #7898b7;border-radius:30px;color:#eff6ff;font-size:13px}
      .consumer-hub-content{max-width:1200px;margin:auto;padding:48px 20px 76px}
      .consumer-hub-heading{display:flex;justify-content:space-between;align-items:flex-end;gap:20px;margin-bottom:28px}
      .consumer-hub-heading>div>span{color:#2563eb;font-size:12px;font-weight:800;letter-spacing:.12em}
      .consumer-hub-heading h2{font-size:clamp(26px,3vw,34px);color:#102d4b;margin:8px 0}
      .consumer-hub-heading p{max-width:780px;color:#64748b;line-height:1.7;margin:0}
      .consumer-hub-heading>strong{flex-shrink:0;background:#dbeafe;color:#1d4ed8;padding:9px 14px;border-radius:30px;font-size:13px}
      .consumer-hub-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:24px}
      .consumer-hub-card{background:#fff;border-radius:16px;overflow:hidden;box-shadow:0 8px 24px rgba(15,23,42,.07);border:1px solid #e2e8f0;display:flex;flex-direction:column;min-width:0;transition:transform .2s,box-shadow .2s}
      .consumer-hub-card:hover{transform:translateY(-4px);box-shadow:0 14px 30px rgba(15,23,42,.12)}
      .consumer-hub-card-visual{height:190px;position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;color:#fff;overflow:hidden}
      .consumer-hub-card-visual>img{display:block;width:100%;height:100%;object-fit:cover;object-position:center}
      .consumer-hub-card-visual:before{content:"";position:absolute;width:230px;height:230px;border:1px solid rgba(255,255,255,.2);border-radius:50%;right:-55px;top:-100px}
      .consumer-hub-card-visual:after{content:"";position:absolute;width:180px;height:180px;border:1px solid rgba(255,255,255,.16);border-radius:50%;left:-70px;bottom:-100px}
      .consumer-hub-card-visual.credit{background:linear-gradient(135deg,#12365e,#2563a0)}
      .consumer-hub-card-visual.warranty{background:linear-gradient(135deg,#164e63,#0f766e)}
      .consumer-hub-card-visual.payments{background:linear-gradient(135deg,#7f1d1d,#c2410c)}
      .consumer-hub-card-visual.calls{background:linear-gradient(135deg,#4c1d95,#7c3aed)}
      .consumer-hub-card-visual.housing{background:linear-gradient(135deg,#14532d,#16a34a)}
      .consumer-hub-card-visual svg{font-size:55px;filter:drop-shadow(0 4px 5px rgba(0,0,0,.18));z-index:1}
      .consumer-hub-card-visual b{font-size:13px;letter-spacing:.08em;z-index:1}
      .consumer-hub-visual-label{position:absolute;top:16px;left:18px;font-size:10px;letter-spacing:.12em;color:rgba(255,255,255,.8);font-weight:700}
      .consumer-hub-card-body{padding:22px 23px 24px;display:flex;flex-direction:column;flex:1}
      .consumer-hub-category{display:inline-block;align-self:flex-start;background:#dbeafe;color:#1d4ed8;border-radius:24px;padding:6px 11px;font-size:11px;font-weight:700}
      .consumer-hub-card h3{font-size:21px;line-height:1.4;color:#10243d;margin:14px 0 10px}
      .consumer-hub-date{display:flex;align-items:center;gap:8px;color:#64748b;font-size:13px;margin-bottom:12px}
      .consumer-hub-card-body>p{color:#64748b;line-height:1.7;font-size:14px;flex:1;margin:0}
      .consumer-hub-card-actions{display:flex;flex-wrap:wrap;align-items:center;gap:10px;margin-top:20px}
      .consumer-hub-card-actions>a{display:inline-flex;align-items:center;justify-content:center;gap:9px;padding:11px 15px;color:white;text-decoration:none;border-radius:8px;font-weight:700;font-size:14px}
      .consumer-hub-card-actions>a:first-child{background:#2563eb}
      .consumer-hub-card-actions>a:first-child:hover{background:#1d4ed8}
      .consumer-hub-card-actions>.consumer-hub-share-x{background:#111827}
      .consumer-hub-card-actions>.consumer-hub-share-x:hover{background:#374151}
      .consumer-hub-share-x svg{font-size:16px}
      .consumer-hub-disclaimer{display:flex;align-items:flex-start;gap:13px;margin-top:32px;padding:17px 20px;background:#eff6ff;border-radius:10px;color:#1e3a5f}
      .consumer-hub-disclaimer svg{flex-shrink:0;margin-top:4px}.consumer-hub-disclaimer p{margin:0;line-height:1.65}
      @media(max-width:950px){.consumer-hub-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
      @media(max-width:620px){.consumer-hub-hero{padding:38px 18px}.consumer-hub-content{padding:32px 15px 54px}.consumer-hub-grid{grid-template-columns:1fr}.consumer-hub-heading{align-items:flex-start;flex-direction:column}.consumer-hub-card-visual{height:175px}}
    `}</style>
  </>;
}
