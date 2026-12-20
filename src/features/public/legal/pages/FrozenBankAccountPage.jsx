import { FaArrowLeft, FaBookOpen, FaGavel, FaShieldAlt } from "react-icons/fa";
import { Link } from "react-router-dom";
import Header from "../../../home/components/Header";
import Footer from "../../../home/components/Footer";
import SEO from "../../../../shared/seo/SEO";

const provisions = [
  ["BNSS Section 106", "Power of police officer to seize certain property and requirement to report the seizure to the Magistrate having jurisdiction."],
  ["BNSS Section 107", "Court or Magistrate procedure for attachment, forfeiture or restoration of property derived or obtained from criminal activity."],
  ["BNSS Section 94", "Power to require production of documents, electronic communications and other things necessary or desirable for an investigation or proceeding."],
  ["BNSS Section 497", "Orders for custody and disposal of property produced before a Criminal Court or Magistrate during an inquiry or trial."],
  ["BNSS Section 503", "Procedure by police upon seizure of property where it is reported to a Magistrate and is not produced before a Criminal Court during an inquiry or trial."]
];

export default function FrozenBankAccountPage() {
  return <>
    <SEO
      title="Bank Account Frozen? What to Do and Legal Remedies Under BNSS 2023 | Sanhita360"
      description="Bank account frozen during a criminal investigation? Learn the relevant BNSS provisions, documents to collect and statutory routes concerning seizure, attachment and restoration of property."
      canonical="/legal-remedies/bank-account-frozen-what-to-do-bnss"
      keywords={["bank account frozen what to do", "frozen bank account legal remedies India", "Section 106 BNSS bank account", "Section 107 BNSS attachment", "bank account freeze police investigation", "BNSS seized property"]}
    />
    <Header />
    <main className="pnb-case">
      <header className="pnb-hero">
        <div className="pnb-wrap">
          <Link className="pnb-back" to="/#legal-remedies"><FaArrowLeft /> Back to Legal Remedies</Link>
          <div className="pnb-kicker"><FaGavel /> Banking · Criminal Procedure · BNSS 2023</div>
          <h1>Bank Account Frozen? What Should You Do? Legal Provisions Under the BNSS, 2023</h1>
          <p className="pnb-lead">A bank account may be subjected to a debit restriction or other hold during a criminal investigation. The first step is to identify the authority, the amount affected and the legal provision relied upon. The BNSS, 2023 contains provisions concerning seizure, attachment, custody and restoration of property; it does not create a standalone section titled “bank account freezing”.</p>
          <div className="pnb-facts">
            <span><b>Procedural statute:</b> BNSS, 2023</span>
            <span><b>Key provision:</b> Section 106</span>
            <span><b>Attachment:</b> Section 107</span>
            <span><b>Property procedure:</b> Sections 497 and 503</span>
          </div>
        </div>
      </header>

      <article className="pnb-wrap pnb-article">
        <div className="pnb-notice"><FaShieldAlt /><p><b>Scope and source note:</b> This article explains the relevant provisions of the BNSS, 2023. Section 106 does not expressly use the phrase “freeze a bank account”. Whether a particular debit restriction is a seizure or attachment, and which provision applies, must be determined from the actual police communication, order and facts. The provisions below should not be treated as interchangeable.</p></div>

        <section>
          <label>1. First steps</label>
          <h2>Find out who ordered the restriction and why</h2>
          <p>Contact the bank through its official grievance or branch channel and request written particulars of the restriction. Ask the bank to clarify:</p>
          <ul>
            <li>Whether the account is fully debit-frozen or only a specified amount is under lien or hold.</li>
            <li>The date on which the restriction was placed and the reference or instruction number.</li>
            <li>The name and contact details of the police station or investigating agency, if disclosed to the bank.</li>
            <li>The FIR number or investigation reference, if available.</li>
            <li>The statutory provision or Court/Magistrate order referred to in the instruction.</li>
          </ul>
          <p>Keep the bank's written response and do not rely only on an oral explanation. The exact wording of the instruction is important in identifying the nature of the action.</p>
        </section>

        <section>
          <label>2. Police seizure</label>
          <h2>Section 106 BNSS — power to seize certain property</h2>
          <p>Section 106(1) provides that a police officer may seize property which may be alleged or suspected to have been stolen, or which may be found under circumstances creating suspicion of the commission of any offence.</p>
          <p>Under Section 106(2), where the police officer exercising the power is subordinate to the officer in charge of a police station, the seizure must be reported forthwith to that officer. Section 106(3) requires every police officer acting under sub-section (1) to report the seizure forthwith to the Magistrate having jurisdiction.</p>
          <p><b>What should an account holder check?</b> If the bank says the restriction follows a police seizure under Section 106, ask for the available seizure details and identify the jurisdictional Magistrate to whom the seizure was reported. Section 106 itself does not set out a separate application form or an automatic release mechanism for a frozen bank account.</p>
        </section>

        <section>
          <label>3. Attachment of property</label>
          <h2>Section 107 BNSS — attachment, forfeiture or restoration</h2>
          <p>Section 107 deals with attachment, forfeiture or restoration of property derived or obtained, directly or indirectly, as a result of criminal activity or the commission of an offence.</p>
          <p>Under Section 107(1), where a police officer conducting an investigation has reason to believe that property has been derived or obtained, directly or indirectly, as a result of criminal activity or the commission of an offence, the officer may, with the approval of the Superintendent of Police or Commissioner of Police, make an application to the Court or Magistrate having jurisdiction for attachment of such property.</p>
          <p>Under Section 107(2), the Court or Magistrate may issue a notice requiring the person concerned to show cause within fourteen days as to why an attachment order should not be made. Section 107(4) provides for consideration of the explanation and material and a reasonable opportunity of being heard before an attachment order is passed.</p>
          <p>Section 107(5) provides for an interim ex parte order where the Court or Magistrate considers that giving notice would defeat the object of attachment or seizure. Sections 107(6) and 107(7) address the subsequent procedure for property found to be proceeds of crime and distribution to persons affected by the crime.</p>
          <p><b>Important distinction:</b> Section 107 is a Court or Magistrate attachment procedure. It should not be described as the same thing as every bank debit freeze or police communication under Section 106.</p>
        </section>

        <section>
          <label>4. Documents and records</label>
          <h2>Section 94 BNSS — production of documents and electronic records</h2>
          <p>Section 94(1) empowers a Court or an officer in charge of a police station to issue a summons or written order, respectively, requiring production of a document, electronic communication or other thing considered necessary or desirable for an investigation, inquiry, trial or other proceeding.</p>
          <p>Keep relevant records available, including:</p>
          <ul>
            <li>Bank statements for the relevant period.</li>
            <li>Transaction reference numbers and payment confirmations.</li>
            <li>Invoices, receipts, agreements or other supporting records.</li>
            <li>Documents explaining the source and purpose of the funds.</li>
            <li>Correspondence with the bank and investigating authority.</li>
          </ul>
          <p>These are practical records to preserve. Section 94 itself is a provision for requiring production; it does not independently provide for unfreezing an account.</p>
        </section>

        <section>
          <label>5. Court procedure for seized property</label>
          <h2>Section 503 BNSS — procedure upon seizure of property</h2>
          <p>Section 503 applies where the seizure of property by a police officer is reported to a Magistrate under the BNSS and the property is not produced before a Criminal Court during an inquiry or trial. Under Section 503(1), the Magistrate may make an order for disposal of the property, delivery to the person entitled to possession, or custody and production where that person cannot be ascertained.</p>
          <p>Under Section 503(2), where the person entitled to possession is known, the Magistrate may order delivery of the property to that person, subject to conditions considered appropriate.</p>
          <p>Where the facts satisfy the statutory requirements of Section 503, the account holder may seek appropriate directions from the competent Magistrate concerning the seized property. The provision does not guarantee release in every case; the Magistrate must consider the circumstances and applicable law.</p>
        </section>

        <section>
          <label>6. Property before a Court</label>
          <h2>Section 497 BNSS — custody and disposal pending trial</h2>
          <p>Section 497 concerns property produced before a Criminal Court or Magistrate during an investigation, inquiry or trial. It empowers the Court or Magistrate to make orders for proper custody of such property and contains provisions relating to its description, photography or videography and disposal in the circumstances specified by the section.</p>
          <p>Its application depends on whether the relevant property has been produced before the Court or Magistrate. It should not be cited as a universal provision for lifting every bank-account restriction.</p>
        </section>

        <section>
          <label>7. What to place before the authority or Court</label>
          <h2>Prepare a clear record of the account and disputed transactions</h2>
          <p>Depending on the facts and the procedure being invoked, organise the following material:</p>
          <ul>
            <li>Bank's freeze, lien or debit-restriction communication.</li>
            <li>Account statement identifying the relevant entries.</li>
            <li>Transaction details and supporting payment documents.</li>
            <li>Documents explaining the source of the funds.</li>
            <li>Any notice, seizure report, attachment order or Court communication received.</li>
            <li>Correspondence with the bank, police or investigating agency.</li>
          </ul>
          <p>Do not alter, delete or conceal transaction records. If a notice or direction has been issued, read its terms carefully and respond through the procedure stated in it.</p>
        </section>

        <section>
          <label>8. Is the entire account necessarily frozen?</label>
          <h2>Identify the scope of the restriction</h2>
          <p>The BNSS provisions discussed in this article do not state a universal rule that every bank account must be frozen in its entirety, nor do they state that every restriction must automatically be limited to a particular amount. The legal character and scope of the action must be assessed from the instruction, order, property alleged to be connected with the offence and the applicable statutory provision.</p>
          <p>Ask the bank to distinguish between a full debit freeze, a lien on a specified sum and any other restriction. This factual distinction should be recorded accurately in any representation or application.</p>
        </section>

        <section>
          <label>9. Relevant statutory provisions</label>
          <h2>BNSS sections at a glance</h2>
          <ul>{provisions.map(([name, description]) => <li key={name}><b>{name}:</b> {description}</li>)}</ul>
        </section>

        <section>
          <label>Official bare Act</label>
          <h2>Primary statutory source</h2>
          <p><a href="https://www.indiacode.nic.in/bitstream/123456789/20335/1/a2023-46.pdf" target="_blank" rel="noreferrer">Bharatiya Nagarik Suraksha Sanhita, 2023 — India Code (official PDF)</a></p>
          <p><a href="https://www.indiacode.nic.in/" target="_blank" rel="noreferrer">India Code — Government of India</a></p>
          <div className="pnb-notice"><FaBookOpen /><p><b>Important:</b> The BNSS provides the procedural provisions summarised here. The BNS defines offences and punishments; it does not prescribe a separate general procedure for freezing or unfreezing bank accounts. The correct remedy depends on the actual action, the authority that issued it and the facts of the investigation.</p></div>
        </section>
      </article>
    </main>
    <Footer />
  </>;
}
