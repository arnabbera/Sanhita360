import { Link } from "react-router-dom";
import Header from "../../../home/components/Header";
import Footer from "../../../home/components/Footer";
import SEO from "../../../../shared/seo/SEO";
import LegalUpdateShare from "../components/LegalUpdateShare";

const path = "/legal-remedies/bailable-non-bailable-cognizable-non-cognizable-offences-bnss-bns";

export default function OffenceClassificationBnssBnsPage() {
  return <>
    <SEO
      title="Bailable, Non-Bailable, Cognizable & Non-Cognizable Offences Under BNSS and BNS, 2023"
      description="Understand the four criminal offence classifications under Section 2 BNSS and the First Schedule: police arrest powers, FIR and investigation procedure, and bail rights under Sections 173, 174, 175, 478 and 480."
      canonical={path}
      image="/images/Legal%20Remedies/bailable-nonbailable-offences-remedies.jpeg?v=20261226"
      keywords={["bailable and non bailable offences BNSS", "cognizable and non cognizable offences", "Section 2 BNSS", "First Schedule BNSS", "BNS offence classification"]}
    />
    <Header />
    <main className="ns-offence-classification">
      <header className="ns-offence-hero"><div>
        <Link to="/#legal-remedies">← Legal Remedies</Link>
        <p>CRIMINAL LAW &amp; PROCEDURE · BNS 2023 · BNSS 2023</p>
        <h1>Difference Between Bailable, Non-Bailable, Cognizable &amp; Non-Cognizable Offences Under BNSS &amp; BNS, 2023</h1>
        <p>Understand the four classifications from the bare acts, how the First Schedule applies, and what each classification means for arrest, investigation and bail.</p>
      </div></header>
      <article>
        <p>When an FIR is registered, people often see terms such as <strong>cognizable</strong>, <strong>non-cognizable</strong>, <strong>bailable</strong> and <strong>non-bailable</strong>. These terms are not interchangeable. They answer two different legal questions: whether the police may arrest without a warrant and whether bail is a right or depends on judicial discretion.</p>
        <p>The Bharatiya Nyaya Sanhita, 2023 (BNS) principally defines offences and prescribes punishments. The Bharatiya Nagarik Suraksha Sanhita, 2023 (BNSS) provides criminal procedure and defines these classifications. For offences under the BNS, the classification must be checked in the <strong>First Schedule to the BNSS</strong>, not guessed from the name of the offence or the punishment alone.</p>

        <h2>1. The exact definitions in Section 2(1) BNSS</h2>
        <p><strong>Section 2(1)(c) — Bailable and non-bailable offence:</strong> The BNSS defines a “bailable offence” as an offence shown as bailable in the First Schedule, or made bailable by any other law for the time being in force. A “non-bailable offence” means any other offence.</p>
        <p><strong>Section 2(1)(g) — Cognizable offence:</strong> A cognizable offence is one for which, and a cognizable case is one in which, a police officer may, in accordance with the First Schedule or any other law for the time being in force, arrest without warrant.</p>
        <p><strong>Section 2(1)(o) — Non-cognizable offence:</strong> A non-cognizable offence is one for which, and a non-cognizable case is one in which, a police officer has no authority to arrest without warrant.</p>
        <p>These are statutory definitions. The classification is determined by the First Schedule or another applicable law, rather than by an informal assessment of whether an allegation appears serious or minor.</p>

        <h2>2. Cognizable offence: what does it mean?</h2>
        <p>A cognizable offence is one in which the police have statutory authority to arrest without a warrant, subject to the conditions and safeguards in the BNSS and other applicable law. The expression “may arrest without warrant” describes a legal power; it does <strong>not</strong> mean that arrest is compulsory or automatic in every case.</p>
        <p><strong>Section 173 BNSS</strong> governs information in cognizable cases. Information relating to a cognizable offence may be given to the officer in charge of a police station, including irrespective of the area where the offence was committed, in the manner stated in that section.</p>
        <p><strong>Section 175(1) BNSS</strong> permits the officer in charge of a police station to investigate a cognizable case without an order from a Magistrate, subject to the statutory provisions. This is the important procedural distinction from a non-cognizable case.</p>

        <h2>3. Non-cognizable offence: what does it mean?</h2>
        <p>In a non-cognizable offence, the police do not have authority to arrest without a warrant under the definition in Section 2(1)(o). The procedure for information and investigation is specifically addressed by <strong>Section 174 BNSS</strong>.</p>
        <p>Under Section 174(1), when information about a non-cognizable offence is given to the officer in charge of a police station, the officer must enter or cause the substance of the information to be entered in the prescribed book, refer the informant to the Magistrate and forward the daily diary report of such cases fortnightly to the Magistrate.</p>
        <p>Under Section 174(2), the police cannot investigate a non-cognizable case without an order of a Magistrate empowered to try the case or commit it for trial. If such an order is received, Section 174(3) permits the police officer to exercise the investigation powers available in a cognizable case, <strong>except the power to arrest without warrant</strong>.</p>

        <h2>4. Bailable offence: what is the legal effect?</h2>
        <p>An offence is bailable when the First Schedule to the BNSS shows it as bailable or another law in force makes it bailable. The key consequence is found in <strong>Section 478(1) BNSS</strong>.</p>
        <p>Where a person accused of an offence other than a non-bailable offence is arrested or detained without warrant, or appears or is brought before a Court, and is prepared to give bail, Section 478(1) says that the person <strong>shall be released on bail</strong>. This is why bail in a bailable offence is generally described as a statutory right, subject to the terms of the section and compliance with the required bond or bail bond.</p>
        <p>The proviso to Section 478(1) also addresses an indigent person who is unable to furnish surety. In the circumstances stated in the proviso, the police officer or Court shall release the person on execution of a bond for appearance instead of insisting on a bail bond with surety.</p>

        <h2>5. Non-bailable offence: does it mean bail is prohibited?</h2>
        <p><strong>No.</strong> “Non-bailable” does not mean that bail can never be granted. It means that bail is not granted as an automatic right under the bailable-offence provision; release is governed by the relevant statutory discretion and restrictions.</p>
        <p><strong>Section 480 BNSS</strong> deals with bail in non-bailable offences before a Court other than the High Court or Court of Session and also addresses release by the officer in charge of a police station. The section uses the expression “may be released on bail” and sets out restrictions, including provisions concerning accusations of offences punishable with death or imprisonment for life and specified previous convictions. It also contains provisos and other safeguards that must be read with the full text.</p>
        <p><strong>Section 483 BNSS</strong> confers special powers regarding bail on the High Court and Court of Session. Other provisions, including Section 482 BNSS on anticipatory bail, may become relevant where arrest is apprehended. Special statutes may impose additional or different restrictions.</p>

        <h2>6. The four classifications compared</h2>
        <div className="ns-offence-table-wrap"><table>
          <thead><tr><th>Classification</th><th>Core legal question</th><th>Principal BNSS provisions</th><th>General procedural effect</th></tr></thead>
          <tbody>
            <tr><td><strong>Cognizable</strong></td><td>Can police arrest without warrant under the law?</td><td>Sections 2(1)(g), 173, 175 and 35</td><td>Police may register information and investigate without prior Magistrate order; arrest remains subject to statutory conditions.</td></tr>
            <tr><td><strong>Non-cognizable</strong></td><td>Do police lack authority to arrest without warrant?</td><td>Sections 2(1)(o), 174</td><td>Information is recorded; informant is referred to Magistrate; investigation requires Magistrate's order; no arrest without warrant under Section 174(3).</td></tr>
            <tr><td><strong>Bailable</strong></td><td>Is bail available as a statutory right on fulfilment of the section?</td><td>Sections 2(1)(c), 478</td><td>Person prepared to give bail shall generally be released, subject to statutory requirements and exceptions.</td></tr>
            <tr><td><strong>Non-bailable</strong></td><td>Does release depend on discretion and statutory restrictions?</td><td>Sections 2(1)(c), 480, 483</td><td>Bail may be granted by the competent authority or Court, but it is not automatic and restrictions apply.</td></tr>
          </tbody>
        </table></div>

        <h2>7. These are two separate classifications, not four stages</h2>
        <p>The terms form two separate pairs:</p>
        <ul>
          <li><strong>Cognizable / non-cognizable</strong> concern police powers of arrest without warrant and the procedure for investigation.</li>
          <li><strong>Bailable / non-bailable</strong> concern the legal entitlement to bail or the discretion and restrictions governing release.</li>
        </ul>
        <p>Therefore, one must check both classifications for the specific offence. A cognizable offence is not automatically non-bailable, and a non-cognizable offence is not automatically bailable. The First Schedule records the two classifications in separate columns.</p>

        <h2>8. What happens when an FIR includes more than one offence?</h2>
        <p>Section 174(4) BNSS contains a specific rule for a case relating to two or more offences where at least one offence is cognizable: the case shall be deemed to be a cognizable case even if the other offences are non-cognizable.</p>
        <p>This provision addresses the cognizable character of the case for the procedure under Section 174. It should not be misread as converting every offence in the case into a bailable or non-bailable offence. The bail classification of each alleged offence must still be examined in the First Schedule and under any applicable special law, together with the effect of the combined accusations.</p>

        <h2>9. Does cognizable mean the police must arrest?</h2>
        <p>No. The authority to arrest without warrant must be read with <strong>Section 35 BNSS</strong>, which specifies when a police officer may arrest without a warrant and sets out conditions and safeguards. For example, in the category under Section 35(1)(b), involving a cognizable offence punishable with imprisonment up to seven years, the provision requires the officer to have reason to believe that the person committed the offence and to be satisfied that arrest is necessary for one or more of the purposes listed in the section. The officer must record reasons for arrest and, where arrest is not required, reasons for not making the arrest.</p>
        <p>Accordingly, the label “cognizable” should not be treated as an automatic arrest order. The statutory requirements governing arrest must be independently satisfied.</p>

        <h2>10. How to verify the classification of a BNS offence</h2>
        <ol>
          <li>Identify the exact section of the BNS mentioned in the complaint, FIR or proposed charge.</li>
          <li>Open the <strong>First Schedule to the BNSS</strong>, Part I, which classifies offences under the BNS.</li>
          <li>Find the relevant BNS section number and read the separate columns for punishment, cognizable or non-cognizable status, bailable or non-bailable status, and the Court by which the offence is triable.</li>
          <li>Check whether another Central or State law applies and changes the classification or prescribes a special procedure.</li>
          <li>If several offences are alleged, check every relevant entry and apply Section 174(4) where the case includes at least one cognizable offence.</li>
          <li>Read the relevant bail provisions and any special-law restrictions before advising on release.</li>
        </ol>
        <p>The First Schedule's explanatory notes state that, for this purpose, “cognizable” means a police officer may arrest without warrant and “non-cognizable” means a police officer shall not arrest without warrant. The Schedule's entries are the statutory classification guide; do not rely on general internet lists or assume that every offence with a particular punishment has the same classification.</p>

        <h2>11. Practical points for a complainant and an accused person</h2>
        <p><strong>If you are reporting an offence:</strong> ask for the complaint or information to be recorded according to the applicable procedure. If the matter is non-cognizable, Section 174 provides for recording the substance of the information and referring the informant to the Magistrate. If it is cognizable, Section 173 governs the information process.</p>
        <p><strong>If you are named in an FIR:</strong> check the exact statutory sections and both classification columns in the First Schedule. Do not assume that an FIR in a cognizable case necessarily authorises immediate arrest, or that a non-bailable offence makes bail impossible. Consider the relevant provisions on arrest and bail, including Sections 35, 478, 480, 482 and 483 as applicable.</p>

        <h2>12. Relevant provisions of the bare acts</h2>
        <ul>
          <li><strong>BNSS Section 2(1)(c):</strong> definition of bailable and non-bailable offences.</li>
          <li><strong>BNSS Section 2(1)(g):</strong> definition of cognizable offence.</li>
          <li><strong>BNSS Section 2(1)(o):</strong> definition of non-cognizable offence.</li>
          <li><strong>BNSS Section 35:</strong> when police may arrest without warrant.</li>
          <li><strong>BNSS Section 173:</strong> information in cognizable cases.</li>
          <li><strong>BNSS Section 174:</strong> information as to non-cognizable cases and investigation of such cases.</li>
          <li><strong>BNSS Section 175:</strong> police officer's power to investigate a cognizable case.</li>
          <li><strong>BNSS First Schedule:</strong> classification of offences under the BNS and other laws.</li>
          <li><strong>BNSS Section 478:</strong> cases in which bail is to be taken (bailable offences).</li>
          <li><strong>BNSS Section 480:</strong> when bail may be taken in a non-bailable offence.</li>
          <li><strong>BNSS Section 482:</strong> direction for grant of bail to a person apprehending arrest (anticipatory bail).</li>
          <li><strong>BNSS Section 483:</strong> special powers of High Court or Court of Session regarding bail.</li>
        </ul>

        <h2>Official bare-act references</h2>
        <ul>
          <li><a href="https://www.indiacode.nic.in/bitstream/123456789/20340/1/bnss%2C_2023.pdf" target="_blank" rel="noopener noreferrer">India Code — Bharatiya Nagarik Suraksha Sanhita, 2023 (BNSS), including Section 2 and the First Schedule</a></li>
          <li><a href="https://www.indiacode.nic.in/bitstream/123456789/20335/1/a2023-46.pdf" target="_blank" rel="noopener noreferrer">India Code — BNSS Act No. 46 of 2023, official PDF</a></li>
          <li><a href="https://www.indiacode.nic.in/" target="_blank" rel="noopener noreferrer">India Code — Government of India legislation portal</a></li>
          <li><a href="https://www.ncrb.mha.gov.in/uploads/SankalanPortal/ScheduleBNSS.html" target="_blank" rel="noopener noreferrer">National Crime Records Bureau — BNSS First Schedule: Classification of Offences</a></li>
        </ul>
        <p><em>Legal awareness note: This article explains the statutory classifications and procedure under the BNSS and BNS, 2023. The classification of a particular allegation must be verified against the exact First Schedule entry and any applicable special enactment. This article is not case-specific legal advice.</em></p>
        <LegalUpdateShare canonicalPath={path} shareVersion="offence-classification-bnss-bns-v1" message="Bailable, non-bailable, cognizable and non-cognizable offences under BNSS and BNS 2023: understand the statutory definitions, First Schedule classification, arrest, investigation and bail." />
      </article>
    </main>
    <Footer />
    <style>{`
      .ns-offence-classification{background:#f8fafc;color:#172640}.ns-offence-classification *{box-sizing:border-box}
      .ns-offence-hero{background:linear-gradient(135deg,#0c1c39,#204783);color:white;padding:48px 24px}.ns-offence-hero>div{max-width:1000px;margin:auto}.ns-offence-hero a{color:#fde68a}.ns-offence-hero h1{font-size:clamp(30px,4vw,48px);line-height:1.2}.ns-offence-hero p{line-height:1.8;max-width:900px}
      .ns-offence-classification article{max-width:920px;margin:auto;padding:38px 24px 68px;line-height:1.85}.ns-offence-classification article h2{font-size:26px;line-height:1.35;margin-top:34px;color:#10213b}.ns-offence-classification article a{color:#1d4ed8;overflow-wrap:anywhere}.ns-offence-classification li{margin:12px 0}.ns-offence-table-wrap{overflow-x:auto;margin:22px 0}.ns-offence-classification table{width:100%;border-collapse:collapse;background:white}.ns-offence-classification th,.ns-offence-classification td{border:1px solid #dbe3ef;padding:12px;text-align:left;vertical-align:top}.ns-offence-classification th{background:#eaf1fb;color:#10213b}
      @media(max-width:600px){.ns-offence-classification article{padding:26px 18px 48px}.ns-offence-hero{padding:32px 18px}.ns-offence-classification article h2{font-size:22px}}
    `}</style>
  </>;
}
