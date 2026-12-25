import { Link } from "react-router-dom";
import Header from "../../../home/components/Header";
import Footer from "../../../home/components/Footer";
import SEO from "../../../../shared/seo/SEO";

const path = "/consumer-rights/credit-report-errors-debt-collection-fcra-fdcpa";

const sources = [
  ["15 U.S.C. § 1681i — FCRA reinvestigation of disputed accuracy", "https://uscode.house.gov/uscode-cgi/fastweb.exe?getdoc+uscview+t15t18+1+1++"],
  ["FTC — Fair Credit Reporting Act (statute and overview)", "https://www.ftc.gov/legal-library/browse/statutes/fair-credit-reporting-act"],
  ["CFPB — How to dispute an error on your credit report (reviewed September 2, 2026)", "https://www.consumerfinance.gov/ask-cfpb/how-do-i-dispute-an-error-on-my-credit-report-en-314/"],
  ["Regulation V, 12 C.F.R. § 1022.43 — Direct disputes with furnishers", "https://www.consumerfinance.gov/rules-policy/regulations/1022/43/"],
  ["AnnualCreditReport.com — Federally authorized free credit reports", "https://www.annualcreditreport.com/"],
  ["15 U.S.C. § 1692c — Communication in connection with debt collection", "https://uscode.house.gov/uscode-cgi/fastweb.exe?getdoc+uscview+t15t18+1+1++"],
  ["15 U.S.C. § 1692d — Harassment or abuse", "https://uscode.house.gov/uscode-cgi/fastweb.exe?getdoc+uscview+t15t18+1+1++"],
  ["15 U.S.C. § 1692g — Validation of debts", "https://uscode.house.gov/uscode-cgi/fastweb.exe?getdoc+uscview+t15t18+1+1++"],
  ["CFPB — Debt collector call frequency and timing", "https://www.consumerfinance.gov/ask-cfpb/when-and-how-often-can-a-debt-collector-call-me-on-the-phone-en-2110/"],
  ["CFPB — How to stop a debt collector from contacting you", "https://www.consumerfinance.gov/ask-cfpb/how-do-i-get-a-debt-collector-to-stop-contacting-me-en-1411/"],
  ["FTC — Fair Debt Collection Practices Act", "https://www.ftc.gov/legal-library/browse/statutes/fair-debt-collection-practices-act"],
  ["15 U.S.C. § 1692k — FDCPA civil liability and limitation period", "https://uscode.house.gov/uscode-cgi/fastweb.exe?getdoc+uscview+t15t18+1+1++"],
];

export default function CreditReportDebtCollectionUsPage() {
  return <>
    <SEO
      title="Credit Report Errors & Debt Collector Harassment: FCRA and FDCPA Rights in the U.S. | Sanhita360"
      description="A U.S. consumer guide to disputing inaccurate credit reports under the FCRA and responding to debt collector harassment under the FDCPA, including 30-day dispute rights, validation notices, call limits and complaints."
      canonical={path}
      keywords={["FCRA credit report dispute", "FDCPA debt collection harassment", "dispute credit report errors USA", "debt validation 30 days", "stop debt collector calls", "consumer rights United States"]}
    />
    <Header />
    <main className="us-credit-rights">
      <header className="ucr-hero"><div className="ucr-wrap">
        <Link to="/">Home</Link> <span> / </span><span>Free Resources</span><span> / </span><span>Consumer Rights</span>
        <p className="ucr-eyebrow">UNITED STATES · CONSUMER RIGHTS</p>
        <h1>Credit Reports &amp; Debt Collectors: How to Dispute Errors Under the FCRA and Stop Harassing Calls Under the FDCPA</h1>
        <p className="ucr-lead">A practical guide for U.S. consumers dealing with inaccurate credit-report entries, accounts they do not recognize, collection calls, and debt collectors who use abusive or misleading tactics.</p>
        <div className="ucr-tags"><span>Fair Credit Reporting Act (FCRA)</span><span>Fair Debt Collection Practices Act (FDCPA)</span><span>U.S. Federal Law</span></div>
      </div></header>
      <article className="ucr-wrap ucr-article">
        <div className="ucr-alert"><strong>Who this guide is for:</strong> Consumers in the United States. This article explains federal law. State debt-collection, credit-reporting, identity-theft and consumer-protection laws may provide additional rights and may cover conduct or creditors not covered by the federal FDCPA.</div>

        <p>Credit reports can affect whether you qualify for a mortgage, apartment, car loan, credit card or sometimes employment. An inaccurate late-payment entry, an account that belongs to someone else, a debt already paid, or an account created through identity theft can cause real harm. At the same time, collection agencies may contact consumers repeatedly about debts that are disputed, unfamiliar or incorrectly reported.</p>
        <p>Two important federal statutes address different parts of this problem: the <strong>Fair Credit Reporting Act (FCRA)</strong>, 15 U.S.C. § 1681 et seq., regulates consumer reporting and the handling of inaccurate or incomplete information; the <strong>Fair Debt Collection Practices Act (FDCPA)</strong>, 15 U.S.C. § 1692 et seq., restricts abusive, deceptive and unfair collection practices by covered debt collectors. They work together, but they are not interchangeable.</p>

        <h2>1. First understand which law applies</h2>
        <div className="ucr-grid">
          <div><h3>FCRA — Credit reporting</h3><p>Applies to consumer reporting agencies, users of consumer reports and information furnishers in the circumstances defined by the statute. It provides procedures to dispute inaccurate or incomplete information in a credit file.</p><p><b>Common issue:</b> A paid account still shown as unpaid, a duplicate collection, a wrong balance, a mixed file, or an account caused by identity theft.</p></div>
          <div><h3>FDCPA — Debt collection</h3><p>Generally applies to third-party debt collectors collecting debts primarily for personal, family or household purposes. It restricts harassment, false statements, unfair practices and certain communications.</p><p><b>Common issue:</b> Repeated harassing calls, threats, abusive language, false claims about legal action, or failure to provide required debt-validation information.</p></div>
        </div>
        <p><strong>Important coverage limit:</strong> The FDCPA generally does not cover a creditor collecting its own debt in its own name. It also does not cover business debts under its consumer-debt definition. Debt buyers and collection agencies may qualify as debt collectors, depending on their role and the statutory definitions. State laws may cover original creditors or provide broader protection.</p>

        <h2>2. How to obtain and review your U.S. credit reports</h2>
        <p>Start by obtaining reports from all three nationwide credit reporting companies: Equifax, Experian and TransUnion. The federally authorized website is <a href="https://www.annualcreditreport.com/" target="_blank" rel="noopener noreferrer">AnnualCreditReport.com</a>. You can request free reports online, by phone or by mail; the website currently provides free weekly online reports.</p>
        <p>Review each report separately. The information may not be identical across the three bureaus. Check:</p>
        <ul>
          <li>Accounts you never opened or do not recognize.</li>
          <li>Incorrect account status, balance, credit limit or payment history.</li>
          <li>Payments marked late even though they were made on time.</li>
          <li>Debts reported more than once or by multiple collectors in a misleading way.</li>
          <li>Accounts that were paid, settled, discharged in bankruptcy or otherwise updated incorrectly.</li>
          <li>Personal information or addresses that may indicate a mixed file or identity theft.</li>
          <li>Negative information that appears to exceed the applicable FCRA reporting period. The period depends on the type of information and statutory rules; do not assume every item follows the same timetable.</li>
        </ul>

        <h2>3. Your right to dispute inaccurate credit-report information under the FCRA</h2>
        <p><strong>15 U.S.C. § 1681i</strong> requires a consumer reporting agency, after receiving a qualifying dispute from a consumer, to conduct a reasonable reinvestigation free of charge to determine whether disputed information is inaccurate and to record the current status or delete or modify information as required by the statute.</p>
        <p>The general reinvestigation period is <strong>30 days</strong> from receipt of the dispute. The FCRA permits an extension of up to 15 additional days in specified circumstances, including where the consumer provides relevant additional information during the initial 30-day period. The agency must follow the statute's notice and result requirements. A dispute that is frivolous or irrelevant may be treated differently, but the agency must give the required notice explaining that determination.</p>

        <h3>Step-by-step: dispute an error with the credit bureau</h3>
        <ol>
          <li><strong>Identify the exact entry.</strong> Obtain the report and mark the account name, partial account number, date, balance and specific information you believe is wrong.</li>
          <li><strong>Explain the error clearly.</strong> State what is inaccurate, why it is inaccurate, and what correction you are requesting. Avoid a generic statement such as “everything is wrong.”</li>
          <li><strong>Attach supporting documents.</strong> Depending on the issue, include copies of payment confirmations, statements, account-closure letters, settlement letters, identity-theft reports or court documents. Do not send irreplaceable originals.</li>
          <li><strong>Send the dispute to each bureau reporting the error.</strong> Use the bureau's current official dispute channel or mailing address. Keep a copy of the report, letter, attachments and proof of submission.</li>
          <li><strong>Track the response.</strong> Record the date received and calendar the statutory investigation period. Review the written result and obtain an updated report where appropriate.</li>
          <li><strong>Escalate if unresolved.</strong> If the investigation does not correct a genuine error, consider a direct dispute with the furnisher, a CFPB complaint, and advice from a consumer-rights attorney.</li>
        </ol>

        <h2>4. Also dispute the error with the company that supplied it</h2>
        <p>The bank, credit-card issuer, lender, debt collector or other company that supplied information to a credit bureau is commonly called a <em>furnisher</em>. The FCRA and Regulation V impose duties on furnishers in defined circumstances. Under <strong>12 C.F.R. § 1022.43</strong>, a furnisher generally must investigate a qualifying direct dispute about matters such as your liability for an account, account terms, balance, payment status, payment date or whether an account was opened or closed.</p>
        <p>Send the dispute to the furnisher's designated direct-dispute address, or another address permitted by the regulation. Identify the account, specify the information challenged, explain the basis and include reasonably required supporting documents. The regulation contains exclusions, including certain disputes that must be directed to a consumer reporting agency or that are frivolous or irrelevant.</p>
        <p>For many consumers, the strongest practical approach is to dispute with <strong>both</strong> the credit bureau and the furnisher, keeping separate proof of each submission. The CFPB recommends explaining the error in writing and attaching copies of supporting documents.</p>

        <h2>5. What if the bureau says the information is accurate?</h2>
        <p>Read the investigation result carefully. Ask what was investigated and whether the documents you sent were considered. If the item remains, you may:</p>
        <ul>
          <li>Submit a further dispute with additional, specific evidence rather than repeating the same unsupported allegation.</li>
          <li>Dispute directly with the furnisher, if you have not already done so.</li>
          <li>Ask the bureau to include a brief statement of dispute in your file as provided by FCRA § 1681i(b), subject to the statute.</li>
          <li>Submit a complaint to the <a href="https://www.consumerfinance.gov/complaint/" target="_blank" rel="noopener noreferrer">Consumer Financial Protection Bureau (CFPB)</a> where appropriate.</li>
          <li>Consult a U.S. consumer-law attorney about whether the investigation or reporting violated the FCRA and whether a private claim is available.</li>
        </ul>
        <p>The FCRA does not require deletion of information merely because it is negative or because a consumer dislikes it. Accurate, verifiable information may generally remain for the period permitted by law. The dispute process is for information that is inaccurate, incomplete or otherwise legally reportable—not a way to erase a valid debt.</p>

        <h2>6. Identity theft and accounts you never opened</h2>
        <p>If an account may have resulted from identity theft, use the federal government's <a href="https://www.identitytheft.gov/" target="_blank" rel="noopener noreferrer">IdentityTheft.gov</a> process to report the incident and create a recovery plan. Consider placing a fraud alert or security freeze with the nationwide credit bureaus. A security freeze is free under federal law and restricts access to your credit file, subject to statutory exceptions. A freeze does not itself correct an existing fraudulent account, so separately dispute the account and provide the identity-theft documentation requested by the relevant company.</p>
        <p>For identity-theft-related blocking, FCRA § 1681c-2 provides a specific process when the consumer supplies the required proof of identity, identity theft report, identification of the information and statement that the information does not relate to a transaction by the consumer. Follow the statute and each bureau's current instructions.</p>

        <h2>7. What debt collectors must tell you: the FDCPA validation notice</h2>
        <p>Under <strong>15 U.S.C. § 1692g</strong>, a covered debt collector generally must provide specified information about the debt in the initial communication or in a written notice sent within five days after the initial communication, unless the required information was already included in the initial communication or an exception applies.</p>
        <p>The validation information includes the amount of the debt, the name of the creditor, and a statement explaining the consumer's 30-day period to dispute the debt or request information about the original creditor. The CFPB's Debt Collection Rule also provides a model validation notice and related requirements.</p>
        <p>If you send a written dispute within the 30-day validation period, the collector must cease collection of the debt, or the disputed portion, until it obtains verification of the debt or a copy of a judgment and mails it to you. If you request in writing within that period the name and address of the original creditor, the collector must pause collection until it provides that information. Read the notice carefully: the 30-day period runs from receipt of the validation notice, not necessarily the date printed on it.</p>

        <h3>What to do if you do not recognize the debt</h3>
        <ol>
          <li>Do not confirm sensitive personal or banking information to an unverified caller.</li>
          <li>Ask for the collector's name, company, mailing address and the creditor's name.</li>
          <li>Compare the amount and account details with your records and credit reports.</li>
          <li>Send a written dispute within the 30-day validation period if you dispute the debt or any part of it. Keep proof of delivery or electronic submission.</li>
          <li>Request the name and address of the original creditor if needed.</li>
          <li>If the debt appears on your credit report and is inaccurate, separately dispute the reporting under the FCRA.</li>
        </ol>
        <p>A validation request is not a magic eraser and does not automatically mean the debt is invalid. It triggers the statutory pause and verification process when made within the applicable period.</p>

        <h2>8. When do debt collector calls become harassment?</h2>
        <p><strong>15 U.S.C. § 1692d</strong> prohibits a covered debt collector from engaging in conduct whose natural consequence is to harass, oppress or abuse a person in connection with collecting a debt. The statute lists examples including threats of violence, obscene or abusive language, publishing lists of consumers who allegedly refuse to pay, and causing a telephone to ring or engaging a person in conversation repeatedly or continuously with intent to annoy, abuse or harass.</p>
        <p>Under <strong>15 U.S.C. § 1692c</strong>, a covered collector generally may not communicate at an unusual time or place or at a time or place known to be inconvenient. In the absence of contrary knowledge, the permitted time is generally between <strong>8:00 a.m. and 9:00 p.m. local time</strong>. The law also restricts workplace communications when the collector knows or has reason to know the employer prohibits them, and certain communications with third parties.</p>
        <p>Regulation F provides call-frequency presumptions for calls about a particular debt. A collector is generally presumed to violate the prohibition on repeated or continuous calls if it places <strong>more than seven calls within seven consecutive days</strong> about that debt, or calls within seven consecutive days after having a telephone conversation with the consumer about that debt. These are regulatory presumptions, not a blanket statement that every call below that number is lawful or every call above it automatically establishes liability. The rule has details and exceptions, and the overall pattern and intent may matter.</p>
        <p>Collectors also may not lie about the amount owed, falsely claim to be lawyers or government officials, threaten arrest where not legally available, or threaten action they cannot legally take or do not intend to take. They generally cannot publicly post about your debt on social media, though certain private electronic communications may be permitted subject to the law and your opt-out rights.</p>

        <h2>9. How to ask a debt collector to stop contacting you</h2>
        <p>Under <strong>15 U.S.C. § 1692c(c)</strong>, a consumer may notify a debt collector in writing that the consumer refuses to pay the debt or wishes the collector to cease further communication. After receiving the notice, the collector generally must stop communicating, subject to limited statutory exceptions—for example, to advise that collection efforts are being terminated or to notify the consumer of a specified remedy the collector or creditor may invoke.</p>
        <p>Use a dated letter and keep a copy. Send it to the collector's correct address and retain proof of delivery. You can state that you want communications to cease, or that you want the collector to communicate only through your attorney if the statutory conditions are met. Do not rely solely on a telephone request if you need a clear record.</p>
        <div className="ucr-sample"><h3>Sample cease-communication wording</h3><p>“I am writing regarding the debt you are attempting to collect, reference/account number [identify if known]. Under the Fair Debt Collection Practices Act, 15 U.S.C. § 1692c(c), I request that you cease further communication with me about this debt, except for communications permitted by that statute. This letter is not an admission of liability for the debt. Please direct any legally permitted communication to me in writing at the address below.”</p><small>Adapt this wording to your facts. A cease-communication letter does not extinguish the debt, prevent a lawsuit, stop lawful credit reporting or eliminate a creditor's other legal remedies.</small></div>

        <h2>10. Keep evidence before you complain or seek legal help</h2>
        <ul>
          <li>Save every credit report showing the disputed entry and note the report date.</li>
          <li>Keep copies of dispute letters, online confirmations, uploaded documents and delivery receipts.</li>
          <li>Save collection letters, validation notices, envelopes, emails, text messages and voicemails.</li>
          <li>Maintain a call log with date, time, number, caller identity, debt discussed and what was said.</li>
          <li>Preserve payment records, account statements, settlement agreements and identity-theft reports.</li>
          <li>Do not secretly record calls without checking the recording-consent law in your state and the states of other participants.</li>
        </ul>

        <h2>11. Where can a U.S. consumer file a complaint?</h2>
        <ul>
          <li><strong>CFPB:</strong> Submit a complaint about credit reporting or debt collection at <a href="https://www.consumerfinance.gov/complaint/" target="_blank" rel="noopener noreferrer">consumerfinance.gov/complaint</a>. The CFPB routes complaints to companies and uses them to inform its supervisory and enforcement work.</li>
          <li><strong>Federal Trade Commission (FTC):</strong> Report fraud, identity theft and deceptive business practices at <a href="https://reportfraud.ftc.gov/" target="_blank" rel="noopener noreferrer">ReportFraud.ftc.gov</a>. Identity theft recovery resources are at <a href="https://www.identitytheft.gov/" target="_blank" rel="noopener noreferrer">IdentityTheft.gov</a>.</li>
          <li><strong>State Attorney General:</strong> Check your state Attorney General's consumer-protection division. State laws may cover original creditors, add protections or provide different procedures.</li>
          <li><strong>U.S. legal counsel:</strong> If you suffered financial loss, face a lawsuit, or believe a company repeatedly violated the FCRA or FDCPA, consult an attorney experienced in consumer financial protection.</li>
        </ul>

        <h2>12. Potential legal remedies and deadlines</h2>
        <p>The FCRA contains civil-liability provisions, including <strong>15 U.S.C. §§ 1681n and 1681o</strong>, for certain willful or negligent failures to comply. Depending on the claim and proof, remedies may include actual damages, statutory and punitive damages in qualifying willful cases, costs and reasonable attorney's fees. These remedies are not automatic simply because a dispute was unsuccessful; the consumer must establish the statutory elements.</p>
        <p>The FDCPA's <strong>15 U.S.C. § 1692k</strong> provides for actual damages, additional statutory damages of up to $1,000 in an individual action, and costs and reasonable attorney's fees where the statutory requirements are met. The FDCPA generally requires an action to be brought within <strong>one year from the date the violation occurs</strong>. Do not wait until the end of the period to seek advice.</p>
        <p>FCRA claims have their own limitation rule under 15 U.S.C. § 1681p, generally the earlier of two years after discovery of the violation or five years after the date of the violation. The precise application can be fact-sensitive. State-law claims may have different deadlines.</p>

        <h2>13. Practical checklist</h2>
        <div className="ucr-checklist">
          <p><b>For a credit-report error:</b> obtain all three reports → identify each incorrect entry → dispute with every bureau reporting it → send a direct dispute to the furnisher where appropriate → attach proof → calendar the investigation period → review the result → escalate if necessary.</p>
          <p><b>For debt-collector harassment:</b> verify who is contacting you → request and review the validation notice → dispute in writing within 30 days if appropriate → log calls and preserve messages → state inconvenient times or places → send a written cease-communication notice if that is your choice → file a CFPB or state complaint and seek legal advice where warranted.</p>
        </div>

        <h2>Official legal and government references</h2>
        <p>The article is based on the federal statutes, regulations and government consumer guidance listed below. The statute and regulation control if a summary page differs from the legal text.</p>
        <ol className="ucr-sources">
          <li><a href="https://www.ftc.gov/legal-library/browse/statutes/fair-credit-reporting-act" target="_blank" rel="noopener noreferrer">Federal Trade Commission — Fair Credit Reporting Act (15 U.S.C. §§ 1681–1681x)</a>.</li>
          <li><a href="https://www.govinfo.gov/content/pkg/USCODE-2024-title15/html/USCODE-2024-title15-chap41-subchapIII-sec1681i.htm" target="_blank" rel="noopener noreferrer">U.S. Government Publishing Office — 15 U.S.C. § 1681i, Reinvestigations of disputed accuracy</a>.</li>
          <li><a href="https://www.consumerfinance.gov/ask-cfpb/how-do-i-dispute-an-error-on-my-credit-report-en-314/" target="_blank" rel="noopener noreferrer">CFPB — How do I dispute an error on my credit report?</a>.</li>
          <li><a href="https://www.consumerfinance.gov/rules-policy/regulations/1022/43/" target="_blank" rel="noopener noreferrer">CFPB — Regulation V, 12 C.F.R. § 1022.43, Direct disputes</a>.</li>
          <li><a href="https://www.ftc.gov/legal-library/browse/statutes/fair-debt-collection-practices-act" target="_blank" rel="noopener noreferrer">Federal Trade Commission — Fair Debt Collection Practices Act (15 U.S.C. §§ 1692–1692p)</a>.</li>
          <li><a href="https://uscode.house.gov/uscode-cgi/fastweb.exe?getdoc+uscview+t15t18+1+1++" target="_blank" rel="noopener noreferrer">U.S. House Office of the Law Revision Counsel — United States Code, Title 15, Chapter 41 (including FDCPA §§ 1692c, 1692d, 1692g and 1692k)</a>.</li>
          <li><a href="https://www.consumerfinance.gov/ask-cfpb/when-and-how-often-can-a-debt-collector-call-me-on-the-phone-en-2110/" target="_blank" rel="noopener noreferrer">CFPB — When and how often can a debt collector call me?</a>.</li>
          <li><a href="https://www.consumerfinance.gov/ask-cfpb/how-do-i-get-a-debt-collector-to-stop-contacting-me-en-1411/" target="_blank" rel="noopener noreferrer">CFPB — How do I get a debt collector to stop contacting me?</a>.</li>
          <li><a href="https://www.consumerfinance.gov/consumer-tools/debt-collection/know-your-rights-when-a-debt-collector-calls/" target="_blank" rel="noopener noreferrer">CFPB — Know your rights when a debt collector calls</a>.</li>
          <li><a href="https://www.annualcreditreport.com/" target="_blank" rel="noopener noreferrer">AnnualCreditReport.com — Official free credit report request site</a>.</li>
          <li><a href="https://www.identitytheft.gov/" target="_blank" rel="noopener noreferrer">Federal Trade Commission — IdentityTheft.gov</a>.</li>
        </ol>

        <div className="ucr-disclaimer"><strong>Legal information disclaimer:</strong> This guide is for general educational purposes for consumers in the United States. It is not legal advice and does not create an attorney-client relationship. Federal protections depend on statutory definitions and facts; state laws may add protections or change the analysis. If you have been served with a lawsuit, do not ignore the summons or court deadline. Consult a licensed attorney in your state for advice about your circumstances.</div>
      </article>
    </main>
    <Footer />
    <style>{`
      .us-credit-rights{background:#f8fafc;color:#17243a;min-height:100vh}.ucr-wrap{width:min(100% - 36px,1040px);margin:0 auto}.ucr-hero{padding:46px 0 52px;background:linear-gradient(135deg,#10213d,#174b75);color:#fff}.ucr-hero a{color:#bfdbfe;text-decoration:none}.ucr-hero h1{font-size:clamp(30px,4.5vw,48px);line-height:1.15;max-width:950px;margin:14px 0}.ucr-hero>div>span{color:#9fb7d1}.ucr-eyebrow{margin:30px 0 8px;color:#fbbf24;font-size:12px;font-weight:800;letter-spacing:.13em}.ucr-lead{max-width:850px;font-size:18px;line-height:1.7;color:#dbeafe}.ucr-tags{display:flex;flex-wrap:wrap;gap:9px;margin-top:22px}.ucr-tags span{border:1px solid #6b88a6;border-radius:30px;padding:8px 12px;font-size:12px}.ucr-article{padding:36px 0 70px;font-size:16px;line-height:1.8}.ucr-article h2{margin:36px 0 12px;color:#102c4c;font-size:clamp(23px,3vw,30px);line-height:1.3}.ucr-article h3{color:#153b60;font-size:19px;line-height:1.35}.ucr-article p,.ucr-article li{color:#475569}.ucr-article a{color:#1459a6;overflow-wrap:anywhere}.ucr-alert{padding:17px 20px;background:#eff6ff;border-left:4px solid #2563eb;border-radius:8px;margin-bottom:24px;color:#1e3a5f}.ucr-grid{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin:20px 0}.ucr-grid>div{background:#fff;border:1px solid #dbe5ef;border-radius:12px;padding:18px}.ucr-grid h3{margin-top:0}.ucr-sample{background:#fff;border:1px solid #dbe5ef;border-radius:12px;padding:20px;margin:20px 0}.ucr-sample p{color:#1e3a5f}.ucr-sample small{color:#64748b}.ucr-checklist{background:#f0fdf4;border:1px solid #bbf7d0;border-radius:12px;padding:10px 20px}.ucr-sources li{margin:10px 0}.ucr-disclaimer{margin-top:35px;padding:20px;background:#fff7ed;border:1px solid #fed7aa;border-radius:10px;color:#7c2d12}.ucr-disclaimer strong{color:#7c2d12}@media(max-width:650px){.ucr-wrap{width:min(100% - 28px,1040px)}.ucr-hero{padding:32px 0}.ucr-article{font-size:15px;padding-top:26px}.ucr-grid{grid-template-columns:1fr}.ucr-article h2{margin-top:29px}}
    `}</style>
  </>;
}
