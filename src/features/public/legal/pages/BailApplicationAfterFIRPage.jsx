import { FaArrowLeft, FaBookOpen, FaGavel, FaShieldAlt } from "react-icons/fa";
import { Link } from "react-router-dom";
import Header from "../../../home/components/Header";
import Footer from "../../../home/components/Footer";
import SEO from "../../../../shared/seo/SEO";

const sections = [
  ["BNSS Section 173", "Information in cognizable cases — statutory provision for recording information relating to a cognizable offence."],
  ["BNSS Section 35", "When police may arrest without warrant — conditions governing arrest, including the notice procedure in sub-sections (3) to (6)."],
  ["BNSS Section 47", "Person arrested to be informed of grounds of arrest and of right to bail."],
  ["BNSS Section 57 and 58", "Production of an arrested person before the Magistrate and the statutory limit on detention without a Magistrate's authority."],
  ["BNSS Section 187", "Procedure when investigation cannot be completed in twenty-four hours, including detention authorised by the Magistrate and statutory default-bail time limits."],
  ["BNSS Section 478", "Bail in bailable offences."],
  ["BNSS Section 479", "Maximum period for which an under-trial prisoner can be detained."],
  ["BNSS Section 480", "When bail may be taken in a non-bailable offence before a Court other than the High Court or Court of Session."],
  ["BNSS Section 482", "Direction for grant of bail to a person apprehending arrest (anticipatory bail)."],
  ["BNSS Section 483", "Special powers of the High Court or Court of Session regarding bail."],
  ["BNSS Sections 484 and 485", "Amount of bond and execution of bond by the accused and sureties."]
];

export default function BailApplicationAfterFIRPage() {
  return <>
    <SEO
      title="Bail Application After an FIR: Relevant BNSS Sections and Procedure | Sanhita360"
      description="A bare-act-based guide to bail after an FIR under the Bharatiya Nagarik Suraksha Sanhita, 2023, with relevant BNS classification references and statutory sections."
      canonical="/legal-remedies/bail-application-after-fir-bnss"
      keywords={["bail application after FIR", "BNSS bail sections", "Section 478 BNSS", "Section 480 BNSS", "anticipatory bail Section 482 BNSS", "regular bail Section 483 BNSS", "BNS bailable non-bailable offences"]}
    />
    <Header />
    <main className="pnb-case">
      <header className="pnb-hero">
        <div className="pnb-wrap">
          <Link className="pnb-back" to="/#legal-remedies"><FaArrowLeft /> Back to Legal Remedies</Link>
          <div className="pnb-kicker"><FaGavel /> Criminal Procedure · Bail · BNSS 2023</div>
          <h1>Bail Application After an FIR: Relevant Sections and Procedure Under the BNSS, 2023</h1>
          <p className="pnb-lead">The statutory provisions governing bail after registration of an FIR are principally contained in Chapter XXXV of the Bharatiya Nagarik Suraksha Sanhita, 2023 (BNSS). The Bharatiya Nyaya Sanhita, 2023 (BNS) defines offences and punishments; the BNSS provides the procedure for arrest, investigation, bail and bonds.</p>
          <div className="pnb-facts">
            <span><b>Procedural statute:</b> BNSS, 2023</span>
            <span><b>Offence statute:</b> BNS, 2023</span>
            <span><b>Main bail chapter:</b> Chapter XXXV</span>
            <span><b>Main bail sections:</b> 478–483</span>
          </div>
        </div>
      </header>

      <article className="pnb-wrap pnb-article">
        <div className="pnb-notice"><FaShieldAlt /><p><b>Scope and source note:</b> This article is confined to the text and structure of the BNSS, 2023 and BNS, 2023. It does not add judicial precedents, general bail principles, drafting tips or factual assumptions. Whether an offence is bailable or non-bailable, cognizable or non-cognizable must be checked against the applicable entry in the First Schedule to the BNSS or the special statute governing that offence.</p></div>

        <section>
          <label>1. Legal framework</label>
          <h2>Which Act governs bail after an FIR?</h2>
          <p>The BNS, 2023 is the substantive criminal law. It consolidates and amends provisions relating to offences and matters connected with or incidental to offences. The BNSS, 2023 is the procedural law. Its Chapter XXXV is titled “Provisions as to Bail and Bonds” and contains Sections 478 to 496.</p>
          <p>Accordingly, the BNS section mentioned in an FIR identifies the alleged offence and its punishment. The applicable bail procedure is found in the BNSS. The First Schedule to the BNSS contains the classification of offences under the BNS, including whether an offence is cognizable or non-cognizable, bailable or non-bailable, and the Court by which it is triable.</p>
        </section>

        <section>
          <label>2. After registration of an FIR</label>
          <h2>Does registration of an FIR itself mean arrest?</h2>
          <p>Section 173 BNSS deals with information in cognizable cases. Sub-section (1) provides for information relating to a cognizable offence to be given orally or by electronic communication to the officer in charge of a police station, subject to the requirements stated in that section.</p>
          <p>Arrest without warrant is separately governed by Section 35 BNSS. Under Section 35(1)(b), for a cognizable offence punishable with imprisonment which may extend to seven years, the police officer must have reason to believe, on the basis of the complaint, information or suspicion, that the person committed the offence, and must be satisfied that arrest is necessary for one or more of the purposes listed in clauses (a) to (e). The officer must record reasons in writing while making the arrest. The proviso also requires written reasons where arrest is not required.</p>
          <p>Section 35(3) provides that where arrest is not required under sub-section (1), the police officer shall issue a notice directing the person to appear before him or at the place specified. Under Section 35(5), a person who complies and continues to comply with the notice shall not be arrested in respect of that offence unless the officer records reasons for forming the opinion that arrest ought to be made.</p>
          <p>Section 35 contains other grounds for arrest without warrant, including the categories in clauses (a), (c) to (j) of sub-section (1). The conditions applicable therefore depend on the relevant clause and the punishment/classification of the alleged offence.</p>
        </section>

        <section>
          <label>3. If the person is arrested</label>
          <h2>Statutory provisions following arrest</h2>
          <p><b>Section 47 BNSS</b> requires the person arrested to be informed of the grounds of arrest and, in the case of an arrest for an offence other than a non-bailable offence, of the right to be released on bail.</p>
          <p><b>Section 57 BNSS</b> provides that a police officer making an arrest without warrant shall, without unnecessary delay and subject to the provisions as to bail, take or send the arrested person before a Magistrate having jurisdiction or before the officer in charge of a police station.</p>
          <p><b>Section 58 BNSS</b> provides that no police officer shall detain in custody a person arrested without warrant for a period longer than is reasonable in the circumstances, and in the absence of a special order of a Magistrate under Section 187, the period shall not exceed twenty-four hours, exclusive of the time necessary for the journey from the place of arrest to the Magistrate's Court.</p>
          <p><b>Section 38 BNSS</b> recognises the right of an arrested person to meet an advocate of his choice during interrogation, though not throughout interrogation.</p>
        </section>

        <section>
          <label>4. Bail in bailable offences</label>
          <h2>Section 478 BNSS — bail in bailable cases</h2>
          <p>Section 478(1) provides that when a person, other than a person accused of a non-bailable offence, is arrested or detained without warrant by the officer in charge of a police station, or appears or is brought before a Court, and is prepared to give bail, that person shall be released on bail.</p>
          <p>The proviso to Section 478(1) states that where the person is indigent and unable to furnish surety, the police officer or Court shall, instead of taking a bail bond, discharge the person on execution of a bond for appearance. The Explanation states that inability to give a bail bond within one week of arrest is sufficient ground to presume indigence for this purpose.</p>
          <p>Thus, the statutory provision for release in a bailable offence is Section 478 BNSS.</p>
        </section>

        <section>
          <label>5. Bail in non-bailable offences</label>
          <h2>Section 480 BNSS — bail before a Magistrate</h2>
          <p>Section 480(1) applies when a person accused of or suspected of a non-bailable offence is arrested or detained without warrant by the officer in charge of a police station, or appears or is brought before a Court other than the High Court or Court of Session. Such person may be released on bail, subject to the restrictions stated in the section.</p>
          <p>The restrictions in Section 480(1) include cases where there appear reasonable grounds for believing that the person has been guilty of an offence punishable with death or imprisonment for life, and specified cases involving previous convictions. The provisos provide exceptions in the stated circumstances, including where the person is a child, woman, sick or infirm, and the further statutory exceptions specified in the section.</p>
          <p>Section 480(2) addresses cases where there are no reasonable grounds for believing that the accused has committed a non-bailable offence but there are sufficient grounds for further inquiry. Section 480(3) sets out conditions that the Court shall impose in the specified categories of release, including attendance in accordance with the bond, not committing a similar offence, and not threatening or inducing persons acquainted with the facts or tampering with evidence.</p>
          <p>Section 480(4) requires the officer or Court releasing a person on bail under sub-section (1) or (2) to record reasons, or special reasons, in writing. Sub-sections (6) and (7) contain further provisions relating to delay in conclusion of trial and release after conclusion of trial but before judgment.</p>
        </section>

        <section>
          <label>6. Anticipatory bail</label>
          <h2>Section 482 BNSS — apprehension of arrest</h2>
          <p>Section 482(1) provides that when a person has reason to believe that he may be arrested on an accusation of having committed a non-bailable offence, he may apply to the High Court or the Court of Session for a direction that, in the event of arrest, he shall be released on bail.</p>
          <p>Under Section 482(2), the Court may impose conditions, including that the person make himself available for interrogation when required; not make any inducement, threat or promise to a person acquainted with the facts so as to dissuade disclosure to the Court or police; and not leave India without previous permission of the Court. The section also refers to other conditions under Section 480(3).</p>
          <p>Section 482(4) expressly states that this section does not apply to a case involving arrest on an accusation of having committed an offence under Section 65 or Section 70(2) of the BNS, 2023.</p>
        </section>

        <section>
          <label>7. Bail before the Sessions Court or High Court</label>
          <h2>Section 483 BNSS — special powers</h2>
          <p>Section 483(1)(a) empowers the High Court or Court of Session to direct that a person accused of an offence and in custody be released on bail. Under clause (b), either Court may set aside or modify a condition imposed by a Magistrate when releasing a person on bail.</p>
          <p>The provisos to Section 483(1) prescribe notice to the Public Prosecutor before grant of bail in the specified categories, including an offence triable exclusively by the Court of Session or punishable with imprisonment for life, subject to the statutory exception stated there. A further proviso prescribes notice within fifteen days in cases under BNS Section 65 or Section 70(2). Section 483(2) makes the presence of the informant or an authorised person obligatory at the hearing of an application for bail in those specified BNS cases. Section 483(3) empowers the High Court or Court of Session to direct that a person released on bail under this Chapter be arrested and committed to custody.</p>
        </section>

        <section>
          <label>8. Default bail and period of detention</label>
          <h2>Sections 187 and 479 BNSS</h2>
          <p>Section 187 BNSS applies where investigation cannot be completed within twenty-four hours and the arrested person is forwarded to the Magistrate. Section 187(3) provides the statutory outer periods for detention pending investigation: ninety days where the investigation relates to an offence punishable with death, imprisonment for life or imprisonment for a term of ten years or more; and sixty days for any other offence. On expiry of the applicable period, the accused shall be released on bail if prepared to and does furnish bail, as provided in the subsection.</p>
          <p>Section 479 BNSS separately provides for release of an under-trial prisoner who has undergone detention for up to one-half of the maximum period of imprisonment specified for the offence, subject to the section's exclusions and provisos. For a first-time offender who has never been convicted of any offence, the section provides for release on bond after detention extending up to one-third of the maximum period. The section also contains exceptions and qualifications, including the provision concerning multiple offences or multiple cases.</p>
        </section>

        <section>
          <label>9. Bond and sureties</label>
          <h2>Sections 484 and 485 BNSS</h2>
          <p>Section 484 provides that the amount of every bond executed under the bail chapter shall be fixed with due regard to the circumstances of the case and shall not be excessive. It also empowers the High Court or Court of Session to direct reduction of bail required by a police officer or Magistrate.</p>
          <p>Section 485 provides for execution of a bond by the person released and, where required, by one or more sufficient sureties. The bond is conditioned on attendance at the time and place mentioned and continued attendance until otherwise directed. Any condition imposed for release on bail must also be included in the bond or bail bond.</p>
        </section>

        <section>
          <label>10. BNS and the classification of the FIR offence</label>
          <h2>How the BNS sections relate to a bail application</h2>
          <p>The BNS section or sections recorded in the FIR identify the alleged offence. The punishment prescribed by the relevant BNS provision and the classification shown in the First Schedule to the BNSS are material to identifying the applicable bail provision. The BNS does not contain the general procedural mechanism for filing regular or anticipatory bail applications; those mechanisms are in Sections 478, 480, 482 and 483 of the BNSS.</p>
          <p>There is therefore no single BNS section that applies to every bail application after an FIR. The applicable provision depends on the specific offence alleged, its classification and whether the person is yet to be arrested or is already in custody.</p>
        </section>

        <section>
          <label>11. Relevant statutory provisions at a glance</label>
          <h2>BNSS sections referred to in this article</h2>
          <ul>{sections.map(([name, description]) => <li key={name}><b>{name}:</b> {description}</li>)}</ul>
        </section>

        <section>
          <label>Official bare Acts</label>
          <h2>Primary statutory sources</h2>
          <p><a href="https://www.indiacode.nic.in/bitstream/123456789/20335/1/a2023-46.pdf" target="_blank" rel="noreferrer">Bharatiya Nagarik Suraksha Sanhita, 2023 — India Code (official PDF)</a></p>
          <p><a href="https://www.indiacode.nic.in/indiacode/bitstream/123456789/20062/1/a202345.pdf" target="_blank" rel="noreferrer">Bharatiya Nyaya Sanhita, 2023 — India Code (official PDF)</a></p>
          <p><a href="https://www.indiacode.nic.in/" target="_blank" rel="noreferrer">India Code — Legislative Department, Government of India</a></p>
          <div className="pnb-notice"><FaBookOpen /><p><b>Important:</b> The statutory text must be read with the exact BNS offence provision, the First Schedule to the BNSS and any applicable special enactment. This article reproduces the statutory framework in summary form; it is not a substitute for checking the current official text applicable to the facts and date of the case.</p></div>
        </section>
      </article>
    </main>
    <Footer />
  </>;
}
