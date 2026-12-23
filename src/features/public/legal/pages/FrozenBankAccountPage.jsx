import { Link } from "react-router-dom";
import Header from "../../../home/components/Header";
import Footer from "../../../home/components/Footer";
import SEO from "../../../../shared/seo/SEO";
import LegalUpdateShare from "../components/LegalUpdateShare";

const path = "/legal-remedies/bank-account-frozen-what-to-do-bnss";
const title = "Bank Account Frozen? What to Do and Legal Remedies Under the BNSS, 2023";
const image = "/images/Legal%20Remedies/frozen-bank-account.jpeg";

export default function FrozenBankAccountPage() {
  return <>
    <SEO
      title={title + " | Sanhita360"}
      description="Understand the BNSS provisions on police seizure, attachment, production of records and court procedure when a bank account is frozen during an investigation."
      canonical={path}
      image={image}
      keywords={["bank account frozen what to do", "Section 106 BNSS bank account", "Section 107 BNSS attachment", "BNSS seized property", "frozen bank account legal remedies India"]}
    />
    <Header />
    <main className="ns-frozen-account-post">
      <header className="ns-frozen-account-hero">
        <div>
          <Link to="/#legal-remedies">← Legal Remedies</Link>
          <p>BANKING &amp; CRIMINAL PROCEDURE · BNSS, 2023</p>
          <h1>{title}</h1>
          <p>A practical statutory guide to identifying the restriction, understanding the relevant BNSS provisions and approaching the appropriate authority with the necessary records.</p>
        </div>
      </header>

      <article>
        <img className="ns-frozen-account-banner" src={image} alt="Bank account frozen — understand the legal provisions and remedies under BNSS, 2023" />

        <p>A bank account may become unavailable for debit transactions after a direction from a police or investigating authority. The expression “bank account freeze” is commonly used to describe the restriction, but the legal basis and scope must be identified from the actual communication or order. The Bharatiya Nagarik Suraksha Sanhita, 2023 (BNSS) contains provisions dealing with seizure of property, attachment, production of documents and the custody or disposal of property.</p>

        <aside><strong>Important statutory distinction:</strong> Section 106 BNSS deals with police seizure of certain property. Section 107 deals with attachment, forfeiture or restoration of property. Sections 497 and 503 deal with specified court or Magistrate procedures concerning property. These provisions have different conditions and should not be treated as interchangeable. The BNSS does not contain a separate section titled “unfreeze bank account”.</aside>

        <h2>1. First identify the nature of the restriction</h2>
        <p>Before preparing a representation or application, obtain written information from the bank. Ask the bank to clarify, to the extent it can disclose:</p>
        <ul>
          <li>Whether the account is under a complete debit restriction or only a specified amount is marked as lien or hold.</li>
          <li>The date the restriction was applied and the bank's reference or instruction number.</li>
          <li>The name of the police station or investigating agency that sent the instruction.</li>
          <li>The FIR number or investigation reference, if available.</li>
          <li>The provision of law or Court/Magistrate order mentioned in the instruction.</li>
          <li>Whether the restriction concerns a particular transaction or the entire account.</li>
        </ul>
        <p>Preserve the bank's written response, account statements and all communications. Do not assume that every debit restriction is an attachment under Section 107 or that every restriction has been imposed under Section 106. The actual instruction must be examined.</p>

        <h2>2. Section 106 BNSS — power of police officer to seize certain property</h2>
        <p>Section 106(1) states that a police officer may seize property which may be alleged or suspected to have been stolen, or which may be found in circumstances creating suspicion of the commission of an offence.</p>
        <p>Section 106(2) requires a police officer subordinate to the officer in charge of a police station to report the seizure forthwith to that officer. Under Section 106(3), every police officer acting under sub-section (1) must report the seizure forthwith to the Magistrate having jurisdiction. The same sub-section also provides for custody of property in the circumstances specified there, subject to a bond to produce it before the Court when required.</p>
        <p><strong>What this means when an account is restricted:</strong> If the bank identifies a police seizure instruction, obtain its particulars and find out whether the seizure has been reported to the jurisdictional Magistrate as required by Section 106(3). The statutory text does not prescribe a separate bank-account unfreezing form or say that a restriction automatically ends after a fixed number of days.</p>

        <h2>3. Section 107 BNSS — attachment, forfeiture or restoration of property</h2>
        <p>Section 107 concerns property believed by the investigating police officer to have been derived or obtained, directly or indirectly, as a result of criminal activity or the commission of an offence.</p>
        <p>Under Section 107(1), the investigating police officer, with the approval of the Superintendent of Police or Commissioner of Police, may apply to the Court or Magistrate having the jurisdiction described in the section for attachment of that property.</p>
        <p>Section 107(2) provides for a show-cause notice requiring the person concerned to explain within fourteen days why an attachment order should not be made. The subsequent sub-sections set out the procedure for considering the explanation and material, hearing the person concerned, and making orders in the circumstances specified by the section. Section 107(5) provides for an interim ex parte attachment order where the Court or Magistrate considers that giving notice would defeat the object of the attachment or seizure.</p>
        <p><strong>Do not confuse seizure with attachment:</strong> Section 106 and Section 107 describe distinct statutory processes. The authority relied upon and the document issued in the particular case determine which process is relevant. A person should not assume that Section 107 is the only possible statutory basis for a police seizure, or that every bank restriction is necessarily an attachment order.</p>

        <h2>4. Section 94 BNSS — summons or written order to produce documents or other things</h2>
        <p>Section 94(1) applies where a Court or an officer in charge of a police station considers production of a document, electronic communication (including communication devices likely to contain digital evidence) or other thing necessary or desirable for an investigation, inquiry, trial or other proceeding. The Court may issue a summons and the officer in charge of a police station may issue a written order requiring the person who has the document or thing to produce it.</p>
        <p>This is a provision for requiring production. It is not, by itself, a provision for freezing or unfreezing a bank account. If a production summons or written order has been received, read its terms and respond in the manner and within the time stated.</p>

        <h2>5. Section 497 BNSS — custody and disposal of property pending trial</h2>
        <p>Section 497 applies when property is produced before a Criminal Court or the Magistrate empowered to take cognizance or commit the case for trial during an investigation, inquiry or trial. The Court or Magistrate may make orders for proper custody of that property pending conclusion of the relevant proceeding. The section also sets out requirements concerning preparation of a statement describing the property, photography or videography, and subsequent orders for disposal, destruction, confiscation or delivery in the circumstances specified by the section.</p>
        <p>Its application therefore depends on the statutory condition that the property has been produced before the Court or Magistrate. It should not be presented as a general remedy automatically available for every bank debit restriction.</p>

        <h2>6. Section 503 BNSS — procedure by police upon seizure of property</h2>
        <p>Section 503 applies where seizure of property by a police officer is reported to a Magistrate under the BNSS and the property is not produced before a Criminal Court during an inquiry or trial. Under Section 503(1), the Magistrate may make an order concerning disposal of the property, delivery to the person entitled to possession, or custody and production if that person cannot be ascertained.</p>
        <p>Under Section 503(2), where the person entitled to possession is known, the Magistrate may order delivery to that person subject to conditions the Magistrate considers appropriate. Where the person is unknown, the section provides for detention of the property and a proclamation inviting claims within six months.</p>
        <p>Whether Section 503 can be invoked in a particular bank-account matter depends on the facts and whether its statutory conditions are met. It is not an automatic direction to a bank to remove every freeze.</p>

        <h2>7. Documents and transaction records to preserve</h2>
        <p>Keep a complete, unaltered record of the account and the transactions that may be relevant. Depending on the facts, this may include:</p>
        <ul>
          <li>Bank statement for the relevant period and the account details.</li>
          <li>Bank's freeze, lien, debit-restriction or instruction communication.</li>
          <li>Transaction IDs, UTR numbers, payment confirmations and receipts.</li>
          <li>Invoices, contracts, sale documents or other records explaining the transaction.</li>
          <li>Documents showing the source and purpose of the funds.</li>
          <li>FIR details, notices, seizure information or Court/Magistrate orders received.</li>
          <li>Copies of representations and replies from the bank or investigating authority.</li>
        </ul>
        <p>These are practical records to organise; this list is not a statutory checklist prescribed by Sections 94, 106, 107, 497 or 503. Do not delete, alter or conceal transaction records.</p>

        <h2>8. How to decide the next procedural step</h2>
        <ul>
          <li><strong>If the bank identifies a police seizure:</strong> obtain the available seizure particulars and verify the reporting requirement under Section 106(3).</li>
          <li><strong>If an attachment application or order is identified:</strong> examine the document and the procedure under Section 107, including any notice, response period and order passed.</li>
          <li><strong>If property has been produced before a Criminal Court:</strong> check whether Section 497 applies to the property and the stage of the proceeding.</li>
          <li><strong>If seizure has been reported to a Magistrate but the property has not been produced before a Criminal Court:</strong> examine whether the conditions in Section 503 are satisfied.</li>
          <li><strong>If a production notice has been issued:</strong> read and respond to the summons or written order under Section 94.</li>
        </ul>
        <p>The appropriate authority and procedural route depend on the actual instruction, the stage of investigation or proceeding, the property involved and the applicable law. The statutory provisions do not guarantee release merely because an account holder submits a representation.</p>

        <aside><strong>Do not rely on an oral assurance.</strong> Keep copies of every request, response, notice and order. If the account is needed for business, salary or essential payments, record the practical impact and place supporting documents before the authority or Court approached. The legal effect of that material must be assessed in the particular case.</aside>

        <h2>9. Relevant BNSS provisions at a glance</h2>
        <ul>
          <li><strong>Section 94:</strong> Summons to produce document or other thing.</li>
          <li><strong>Section 106:</strong> Power of police officer to seize certain property.</li>
          <li><strong>Section 107:</strong> Attachment, forfeiture or restoration of property.</li>
          <li><strong>Section 497:</strong> Order for custody and disposal of property pending trial.</li>
          <li><strong>Section 503:</strong> Procedure by police upon seizure of property.</li>
        </ul>

        <h2>Official statutory source</h2>
        <p>Read the text of the Bharatiya Nagarik Suraksha Sanhita, 2023 and verify the relevant section and sub-section before preparing a legal representation or court application.</p>
        <ul>
          <li><a href="https://www.indiacode.nic.in/bitstream/123456789/20335/1/a2023-46.pdf" target="_blank" rel="noreferrer">Bharatiya Nagarik Suraksha Sanhita, 2023 — India Code official PDF</a></li>
          <li><a href="https://www.indiacode.nic.in/" target="_blank" rel="noreferrer">India Code — Government of India</a></li>
        </ul>
        <p><em>Legal awareness by Sanhita360. This article is a general explanation of selected BNSS provisions and is not legal advice on an individual account restriction. The correct procedure depends on the actual bank instruction, police record, Court or Magistrate order and facts of the matter.</em></p>

        <LegalUpdateShare
          canonicalPath={path}
          shareVersion="bank-freeze-bnss-v2"
          shareUrlOverride="https://www.sanhita360.com/share/bank-account-frozen-bnss-card-v1"
          message="Bank account frozen during an investigation? Understand the relevant BNSS provisions on seizure, attachment and court procedure. Read Sanhita360's guide."
        />
      </article>
    </main>
    <Footer />
    <style>{`
      .ns-frozen-account-post{background:#f8fafc;color:#172640}.ns-frozen-account-post *{box-sizing:border-box}
      .ns-frozen-account-hero{background:linear-gradient(135deg,#0c1c39,#204783);color:#fff;padding:48px 24px}.ns-frozen-account-hero>div{max-width:1000px;margin:auto}.ns-frozen-account-hero a{color:#fde68a;text-decoration:none}.ns-frozen-account-hero>div>p:first-of-type{margin-top:25px;color:#f6c66e;font-size:.82rem;font-weight:800;letter-spacing:.1em}.ns-frozen-account-hero h1{font-size:clamp(30px,4vw,48px);line-height:1.2;max-width:950px}.ns-frozen-account-hero p{line-height:1.8;max-width:850px}
      .ns-frozen-account-post article{max-width:920px;margin:auto;padding:32px 24px 64px;line-height:1.85}.ns-frozen-account-post article h2{font-size:26px;line-height:1.35;margin-top:32px;color:#142b4b}.ns-frozen-account-post article a{color:#1d4ed8;overflow-wrap:anywhere}.ns-frozen-account-post li{margin:12px 0}.ns-frozen-account-post aside{padding:20px;margin:24px 0;background:#eff6ff;border-left:4px solid #2563eb;border-radius:8px}.ns-frozen-account-banner{display:block;width:100%;height:auto;max-height:480px;object-fit:cover;border-radius:14px;margin-bottom:22px}
      @media(max-width:600px){.ns-frozen-account-post article{padding:24px 18px 48px}.ns-frozen-account-hero{padding:32px 18px}}
    `}</style>
  </>;
}
