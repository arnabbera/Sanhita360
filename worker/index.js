import { QA_ARTICLES } from "../src/features/public/qa/qaArticles.js";
import { ALIPORE_BOMB_CASE_POST } from "../src/features/public/posts/data/aliporeBombCasePost.js";
import { KANAILAL_DUTTA_POST } from "../src/features/public/posts/data/kanailalDuttaPost.js";
import { DIGITAL_DEFAMATION_POST } from "../src/features/public/posts/data/digitalDefamationPost.js";
import { BENOY_BADAL_DINESH_POST } from "../src/features/public/posts/data/benoyBadalDineshPost.js";
import { BINA_DAS_POST } from "../src/features/public/posts/data/binaDasPost.js";
import { BAGHA_JATIN_POST } from "../src/features/public/posts/data/baghaJatinPost.js";
import { ULLASKAR_DUTTA_POST } from "../src/features/public/posts/data/ullaskarDuttaPost.js";
import { MASTERDA_SURYA_SEN_POST } from "../src/features/public/posts/data/masterdaSuryaSenPost.js";
import { PRAFULLA_CHAKI_POST } from "../src/features/public/posts/data/prafullaChakiPost.js";

const COURSE_FEE_PAISE = 4900;
const CRIMINAL_LAW_I_COURSE_ID = "criminal-law-i-transitioning-from-ipc-to-bns";
const CRIMINAL_LAW_I_FEE_PAISE = 4900;
// Retained only to verify payments created before the sitewide fee update.
const LEGACY_INTRO_COURSE_FEE_PAISE = 9900;
const LEGACY_REGULAR_COURSE_FEE_PAISE = 29900;
const INTRO_OFFER_LIMIT = 100;
const LIVE_CLASS_FEE_PAISE = 49900;
const CONSUMER_CASE_CLASS_ID = "consumer-case-drafting";
const CONSUMER_CASE_CLASS_FEE_PAISE = 4900;
const COURSE_SOCIAL_IMAGE_BY_SLUG = {
  "criminal-law-i-transitioning-from-ipc-to-bns": "/images/courses/Criminal%20Law%20I-Transitioning%20from%20IPC%20to%20BNS.jpeg",
  "public-international-law": "/images/courses/public-international-law.jpeg",
  "environmental-law": "/images/courses/Environmental-Law.jpeg",
  "indian-constitutional-law-i": "/images/courses/Constitution-I.jpeg",
  "human-rights-law-and-practice": "/images/courses/Human-Rights-Law.jpeg",
  "media-law": "/images/courses/Media-Law.jpeg",
  "code-of-civil-procedure-and-limitation": "/images/courses/code-of-civil-procedure.jpeg",
  "law-of-torts-mv-and-cp-laws": "/images/courses/law-of-torts.jpeg",
  "general-principles-of-contract-and-specific-relief": "/images/courses/contract-law.jpeg",
  "family-law-i": "/images/courses/family-law-i-hindu.jpeg",
};
const LIVE_CLASS_COURSE_IDS = new Set([
  "criminal-law-i-transitioning-from-ipc-to-bns",
  "code-of-civil-procedure-and-limitation",
  "law-of-torts-mv-and-cp-laws",
  "indian-constitutional-law-i",
  "human-rights-law-and-practice",
  "family-law-i",
  "public-international-law",
  "environmental-law",
  "media-law",
]);
const CURRENCY = "INR";
const FIREBASE_PROJECT_ID = "nagariksuraksha-60adb";
const FIREBASE_ISSUER = `https://securetoken.google.com/${FIREBASE_PROJECT_ID}`;
const FIREBASE_JWKS_URL = "https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com";
const FIRESTORE_SCOPE = "https://www.googleapis.com/auth/datastore";

const STATIC_PAGE_SOCIAL_META = {
  "/about": {
    title: "About Sanhita360 | Legal Awareness, Learning & Guidance",
    description: "Discover Sanhita360, a citizen-focused platform for legal awareness, structured legal learning and practical guidance.",
    image: "/images/sanhita360-about-thumbnail.webp",
    imageWidth: 1672,
    imageHeight: 941,
  },
};

const LEGAL_UPDATE_SOCIAL_META = {
  "/online-classes/draft-and-file-consumer-case": {
    title: "How to Draft and File a Consumer Case | Sanhita360 Online Class",
    description: "Learn how to identify the right Consumer Commission, prepare a consumer complaint, organise supporting documents and present the case for admission.",
    image: "/images/online-classes/how-to-file-a-case-in-consumer-forum-50kb.jpeg?v=20261222",
    imageWidth: 1200,
    imageHeight: 675,
  },
  "/case-studies/kolkata-builder-delayed-flat-possession-refund": {
    title: "Kolkata Builder Ordered to Refund Homebuyers After Flat Construction Delay | Sanhita360",
    description: "Kolkata consumer commission orders refund of ₹6.80 lakh and ₹11,500 documentation charges, with ₹50,000 compensation and ₹10,000 legal costs after delayed flat possession.",
    image: "/images/case-study/kolkata-builder-consumer-case.jpeg",
    imageWidth: 1200,
    imageHeight: 675,
  },

  "/case-studies/gwalior-ola-electric-scooter-battery-warranty": {
    title: "Ola Electric Scooter Battery Failure: Gwalior Consumer Commission Orders Replacement Within 45 Days | Sanhita360",
    description: "Gwalior District Consumer Commission reportedly directs Ola to replace a faulty scooter battery within 45 days and pay ₹5,500 after a six-month service-centre delay.",
    image: "https://static.toiimg.com/thumb/msid-136609518%2Cimgsize-233538%2Cwidth-400%2Cheight-225%2Cresizemode-75/ai-image-a-district-consumer-commission-in-gwalior-issued-an-order-against-an-electric-scooter-manufacturer-regarding-a-faulty-battery.jpg",
    imageWidth: 1200,
    imageHeight: 675,
  },
  "/case-studies/rohtak-courier-delayed-canada-shipment-58400": {
    title: "10 Kg Desi Ghee Laddus Reach Canada After 28 Days: Courier Firm Ordered to Pay ₹58,400 | Sanhita360",
    description: "Rohtak District Consumer Commission reportedly directs Brand House to pay ₹58,400 after a Canada-bound parcel arrived in 28 days instead of the promised 10–12 days. 9% interest applies to ₹48,400.",
    image: "/images/case-study/10-kg-desi-ghee-laddus.jpeg?v=20261225-xcard",
    imageWidth: 1200,
    imageHeight: 675,
  },
  "/case-studies/hyderabad-amazon-delayed-refund-nine-months": {
    title: "Amazon Refund Takes Nine Months: Hyderabad Consumer Commission Awards ₹5,000 | Sanhita360",
    description: "Ranga Reddy District Consumer Commission held Amazon Seller Services responsible for a nine-month delay in refunding ₹7,499 and awarded ₹3,000 compensation plus ₹2,000 litigation costs.",
    image: "/images/case-study/Amazon%20refund%20took%209%20months%20-%20consumer%20awards%205K.png?v=20261218",
    imageWidth: 1200,
    imageHeight: 675,
  },
  "/case-studies/hyderabad-amazon-delayed-refund-nine-month": {
    title: "Amazon Refund Takes Nine Months: Hyderabad Consumer Commission Awards ₹5,000 | Sanhita360",
    description: "Ranga Reddy District Consumer Commission held Amazon Seller Services responsible for a nine-month delay in refunding ₹7,499 and awarded ₹3,000 compensation plus ₹2,000 litigation costs.",
    image: "/images/case-study/Amazon%20refund%20took%209%20months%20-%20consumer%20awards%205K.png?v=20261218",
    imageWidth: 1200,
    imageHeight: 675,
  },
  "/case-studies/devchand-dedhia-father-gift-deed-revoked": {
    title: "Bombay High Court Revokes Gift Deed After Son Fails to Honour Father's Lifetime Residence | Sanhita360",
    description: "Devchand Korshi Dedhia v. Shiban Devchand Dedhia: Bombay High Court revokes a gift deed under Section 23 of the Senior Citizens Act and orders return of the Malad flat.",
    image: "/images/case-study/86-Year-Old%20Father%20Gifts%20Malad%20Flat%20to%20Son%20Bombay%20High%20Court%20Revokes%20Gift%20Deed.png?v=20261213",
    imageWidth: 1200,
    imageHeight: 675,
  },

  "/case-studies/gwalior-memory-card-five-year-warranty": {
    title: "Gwalior Consumer Commission: Defective 256GB Memory Card Warranty Case | Sanhita360",
    description: "Gwalior District Consumer Commission reportedly directs Consistent Infosystems to replace a defective 256GB memory card or refund ₹1,499, with ₹1,000 compensation and ₹1,000 litigation costs.",
  },

  "/consumer-rights/credit-report-errors-debt-collection-fcra-fdcpa": {
    title: "Credit Reports & Debt Collectors: FCRA and FDCPA Rights | Sanhita360",
    description: "Learn how U.S. consumers can dispute credit-report errors under the FCRA and respond to unlawful debt-collection practices under the FDCPA.",
    image: "/images/US-consumer/Credit%20Reports%20%20Debt%20Collectors.jpeg?v=20261231",
    imageWidth: 1200,
    imageHeight: 675,
  },
  "/consumer-rights/defective-products-lemon-laws-warranty-rights": {
    title: "Defective Products, Lemon Laws & Warranty Rights | Sanhita360",
    description: "Understand U.S. warranty protections under the Magnuson-Moss Warranty Act, UCC implied warranties and state lemon laws.",
    image: "/images/US-consumer/defective-products-lemon-laws-warranty-rights.jpg?v=20261231",
    imageWidth: 1200,
    imageHeight: 675,
  },
  "/consumer-rights/robocalls-spam-texts-telemarketer-harassment": {
    title: "Robocalls, Spam Texts & Telemarketer Harassment | Sanhita360",
    description: "A U.S. consumer guide to TCPA protections, consent revocation, the National Do Not Call Registry and reporting unwanted calls and texts.",
    image: "/images/US-consumer/robocalls-spam-texts-tcpa-tsr.jpg?v=20261231",
    imageWidth: 1200,
    imageHeight: 675,
  },
  "/consumer-rights/tenant-rights-security-deposits-eviction-protections": {
    title: "Tenant Rights, Security Deposits & Eviction Protections | Sanhita360",
    description: "A U.S. renter guide to fair housing, security-deposit returns, eviction procedures, illegal lockouts and tenant-screening report disputes.",
    image: "/images/US-consumer/tenant-rights.jpeg?v=20261231",
    imageWidth: 1200,
    imageHeight: 675,
  },
  "/consumer-rights/unauthorized-charges-billing-errors-credit-card-chargebacks": {
    title: "Unauthorized Charges, Billing Errors & Credit Card Chargebacks | Sanhita360",
    description: "Learn how U.S. consumers can dispute credit-card billing errors and unauthorized debit-card or ACH transfers under the FCBA and EFTA.",
    image: "/images/US-consumer/unauthorized-charges-billing-errors-chargebacks.jpg?v=20261231",
    imageWidth: 1200,
    imageHeight: 675,
  },
  "/legal-remedies/bail-application-after-fir-bnss": {
    title: "Bail Application After an FIR: Relevant Sections and Procedure Under the BNSS, 2023 | Sanhita360",
    description: "Understand the statutory provisions on arrest and bail after an FIR under the Bharatiya Nagarik Suraksha Sanhita, 2023, including regular bail, anticipatory bail and default bail.",
    image: "/images/Legal%20Remedies/bail%20application%20after%20an%20FIR.jpeg",
    imageWidth: 1200,
    imageHeight: 675,
  },

  "/case-studies/karnataka-senior-citizen-gift-deed-cancellation": {
    title: "Karnataka High Court Upholds Cancellation of Gift Deeds: Pension Does Not Remove Duty to Maintain Mother | Sanhita360",
    description: "NC: 2026:KHC:66484 — Karnataka High Court upholds cancellation of gift deeds under Section 23 of the Senior Citizens Act after daughters failed to maintain their mother.",
  },

  "/case-studies/odisha-auto-fare-overcharge-platform-liability": {
    title: "₹22.82 Extra Auto Fare: Consumer Commission Orders ₹20,000 Against Ride Aggregator | Sanhita360",
    description: "Kalahandi District Consumer Commission reportedly orders a ride aggregator to pay ₹20,000 after an auto driver collected ₹100 against an app fare of ₹77.18.",
    image: "/images/case-study/odisha-auto-fare-overcharge-platform-liability.png?v=20261202",
    imageWidth: 1200,
    imageHeight: 675,
  },
  "/case-studies/chandigarh-cafe-soda-over-mrp-consumer-case": {
    title: "₹49 Charged for ₹20 Soda: Chandigarh Consumer Commission Orders ₹20,000 | Sanhita360",
    description: "Chandigarh District Consumer Commission reportedly orders a cafe to refund the excess MRP charge with interest and pay ₹20,000 in compensation and costs.",
    image: "/images/case-study/chandigarh-cafe-soda-over-mrp-consumer-case-study.png?v=20261202",
    imageWidth: 1200,
    imageHeight: 675,
  },
  "/case-studies/amritsar-delhi-bus-delay-missed-canada-flight-compensation": {
    title: "Three Passengers Miss Canada Flight After Bus Delay: ₹2.33 Lakh Award | Sanhita360",
    description: "A consumer commission reportedly awards ₹2.03 lakh airfare loss, ₹20,000 compensation and ₹10,000 costs after an Amritsar–Delhi bus delay.",
    image: "/images/case-study/amritsar-delhi-bus-delay-missed-canada-flight-compensation.png?v=20261202",
    imageWidth: 1200,
    imageHeight: 675,
  },
  "/case-studies/pnb-auction-property-no-possession-refund": {
    title: "PNB Ordered to Hand Over ₹74.5 Lakh Auction Property or Refund with Interest | Sanhita360",
    description: "Chhattisgarh State Consumer Commission reportedly directs Punjab National Bank to deliver a Korba auction property or refund ₹74.5 lakh with interest, compensation and costs.",
    image: "/images/case-study/pnb-auction-property-no-possession-refund.png?v=20261207",
    imageWidth: 1200,
    imageHeight: 675,
  },
  "/case-studies/pnb-auction-property-no-possession-refund": {
    title: "PNB Ordered to Hand Over ₹74.5 Lakh Auction Property or Refund with Interest | Sanhita360",
    description: "Chhattisgarh State Consumer Commission reportedly directs Punjab National Bank to deliver a Korba auction property or refund ₹74.5 lakh with interest, compensation and costs.",
    image: "/images/case-study/pnb-auction-property-no-possession-refund.png?v=20261207",
    imageWidth: 1200,
    imageHeight: 675,
  },
  "/case-studies/amazon-iphone-15-soap-delivery-refund": {
    title: "Amazon and Appario Ordered to Refund ₹79,900 After iPhone Delivery Dispute | Sanhita360",
    description: "Ranga Reddy District Consumer Commission reportedly orders Amazon India and Appario Retail to refund ₹79,900 with 9% interest after a buyer received soap bars instead of an iPhone 15.",
    image: "/images/case-study/hyderabad-man-orders-rs-79900-apple-iphone-15-on-amazon.jpeg?v=20261221",
    imageWidth: 1200,
    imageHeight: 675,
  },
  "/case-studies/fiitjee-coaching-fee-refund-faculty-exit": {
    title: "FIITJEE Ordered to Refund ₹3.25 Lakh: Coaching Fee and Faculty Exit Case | Sanhita360",
    description: "Ranga Reddy District Consumer Commission reportedly orders FIITJEE to refund ₹3,25,057 with 12% interest, ₹25,000 compensation and ₹10,000 litigation costs.",
    image: "/images/case-study/hyderabad-man-pays-rs-3-25-lakh-to-fiitjee.png?v=20261207",
    imageWidth: 1200,
    imageHeight: 675,
  },
  "/case-studies/nidhi-devi-mishra-v-union-of-india-railway-barrier-compensation": {
    title: "Nidhi Devi Mishra v. Union of India: ₹26.70 Lakh Compensation for Railway Barrier Negligence | Sanhita360",
    description: "Allahabad High Court awards ₹26.70 lakh for a railway level-crossing barrier accident. Read the ruling on Article 226, Article 21, sovereign immunity and just compensation.",
    image: "/images/case-study/railway-barrier-negligence-case-study.png?v=20261130",
    imageWidth: 1200,
    imageHeight: 675,
  },
  "/legal-remedies/verify-property-title-avoid-fraud-before-buying-home": {
    title: "How to Verify Property Title and Avoid Fraud Before You Buy Your Dream Home | Sanhita360",
    description: "Check title deeds, hidden mortgages, CERSAI, possession and building approvals before committing your savings to a property purchase.",
    image: "/images/legal-updates/property-title-verification-v2.jpg",
  },
  "/posts/alipore-bomb-case-behind-every-name-was-a-life": {
    title: ALIPORE_BOMB_CASE_POST.seo.title,
    description: ALIPORE_BOMB_CASE_POST.seo.description,
    image: ALIPORE_BOMB_CASE_POST.seo.ogImageUrl,
  },
  "/posts/kanailal-dutta-alipore-jail-freedom-struggle": {
    title: KANAILAL_DUTTA_POST.seo.title,
    description: KANAILAL_DUTTA_POST.seo.description,
    image: KANAILAL_DUTTA_POST.seo.ogImageUrl,
  },
  "/posts/think-before-you-type-defamation-digital-age": {
    title: DIGITAL_DEFAMATION_POST.seo.title,
    description: DIGITAL_DEFAMATION_POST.seo.description,
    image: "/images/legal-articles/digital-defamation.jpg?v=20261020",
  },
  "/legal-remedies/west-bengal-tenant-eviction-section-6": {
    title: "West Bengal Tenant Eviction: Section 6 Grounds and Protections | Sanhita360",
    description: "Can a landlord evict you at will? Understand statutory grounds, court procedure, rent protections and essential-service safeguards under the West Bengal Premises Tenancy Act, 1997.",
    image: "/images/legal-updates/west-bengal-tenant-eviction.jpg",
  },
  "/legal-remedies/section-156-3-crpc-section-175-3-bnss": {
    title: "Section 156(3) CrPC to Section 175(3) BNSS: Police Investigation Remedy | Sanhita360",
    description: "Police refusing to register an FIR? Learn about a Magistrate's investigation powers, the prior SP complaint, affidavit and safeguards under Section 175(3) BNSS.",
    image: "/images/legal-updates/section-175-bnss-v2.jpg",
  },
  "/legal-remedies/remedies-when-police-refuse-to-register-fir": {
    title: "When Police Refuse to Register an FIR: Legal Remedies | Sanhita360",
    description: "Practical remedies under BNSS sections 173(4), 175(3) and 223, plus exceptional High Court relief and records to preserve.",
    image: "/images/legal-updates/police-refuse-fir-remedies-v2.jpg",
  },
  "/posts/masterda-surya-sen-chittagong-armoury-raid": {
    title: "Masterda Surya Sen and the Chittagong Armoury Raid | Sanhita360",
    description: "Remembering the schoolteacher and revolutionary organiser who led the historic Chittagong Armoury Raid of 18 April 1930.",
    image: "/images/freedom-fighters/masterda-surya-sen.jpg",
  },
  "/legal-remedies/zero-fir-e-fir-section-173-bnss": {
    title: "Zero FIR and e-FIR Under Section 173 BNSS: How to File From Anywhere in India | Sanhita360",
    description: "Learn how to report cognizable offences irrespective of territorial jurisdiction, submit information electronically and obtain a free copy of the FIR under Section 173 BNSS.",
    image: "/images/Legal%20Remedies/zero-FIR-In-India.jpeg?v=20261226",
  },
  "/legal-remedies/section-200-crpc-section-223-bnss-private-complaint": {
    title: "Section 200 CrPC and Section 223 BNSS Explained | Sanhita360",
    description: "Understand private complaints before a Magistrate, the CrPC-to-BNSS procedure, accused-hearing safeguard and difference from a police-investigation request.",
    image: "/images/legal-updates/section-200-crpc-section-223-bnss.jpg",
  },
  "/legal-remedies/tech-startup-regulatory-compliance-2026": {
    title: "Tech Startup Regulatory Compliance in 2026 | Sanhita360",
    description: "An India-focused startup guide to data protection, responsible AI, cybersecurity, consumer law and compliance-by-design before scaling.",
    image: "/images/legal-updates/tech-startup-regulatory-compliance-2026.jpg",
  },
  "/legal-remedies/important-judgement-on-consumer-rights": {
    title: "Important Judgments on Consumer Rights | Sanhita360",
    description: "Understand consumer rights in India and landmark Supreme Court judgments concerning medical services, homebuyers, commercial purpose and telecom disputes.",
    image: "/images/legal-updates/consumer-rights-landmark-judgments.jpg",
  },
  "/legal-remedies/money-lost-upi-fraud-report-recovery": {
    title: "Money Lost in UPI Fraud? How to Report It and Seek Recovery | Sanhita360",
    description: "Call 1930, report on the National Cyber Crime Reporting Portal, notify your bank and UPI app, preserve evidence and understand RBI recovery procedures.",
    image: "/images/Legal%20Remedies/sanhita360-upi-fraud-legal-remedies-.jpg",
  },
  "/legal-remedies/bailable-non-bailable-cognizable-non-cognizable-offences-bnss-bns": {
    title: "Bailable, Non-Bailable, Cognizable & Non-Cognizable Offences Under BNSS & BNS, 2023 | Sanhita360",
    description: "Bare-act-based guide to offence classification under Section 2 BNSS and the First Schedule, including arrest, investigation and bail procedures.",
    image: "/images/Legal%20Remedies/bailable-nonbailable-offences-remedies.jpeg?v=20261226",
  },
  "/legal-remedies/quashing-fir-section-528-bnss": {
    title: "Quashing of an FIR Under Section 528 BNSS: Grounds and High Court Procedure | Sanhita360",
    description: "Understand the High Court's inherent powers, Bhajan Lal categories, Rajiv Thapar test and procedure for quashing an FIR under Section 528 BNSS.",
    image: "/images/Legal%20Remedies/quashing-of-an-fir.jpeg?v=20261226",
  },
  "/legal-remedies/anticipatory-bail-section-482-bnss": {
    title: "Anticipatory Bail Under Section 482 BNSS: When, Where and How to Apply | Sanhita360",
    description: "A guide to pre-arrest bail under Section 482 BNSS, eligibility, Sessions Court and High Court procedure, conditions and statutory exclusions.",
    image: "/images/Legal%20Remedies/anticipatory-bail.jpeg?v=20261226",
  },
  "/legal-remedies/bought-mortgaged-property-by-fraud": {
    title: "Bought a Mortgaged Property by Fraud? | Sanhita360",
    description: "Practical legal steps in Kolkata when a seller conceals an earlier mortgage: lender notice, police complaint, SARFAESI and DRT remedies, and civil recovery.",
    image: "/images/legal-updates/mortgaged-property-fraud.jpg",
  },
  "/legal-remedies/next-steps-unrecovered-online-fraud-funds": {
    title: "Next Steps for Unrecovered Online Fraud Funds | Sanhita360",
    description: "Options available when money remains unrecovered after an online financial-fraud complaint, including MRM, police escalation, banking and consumer remedies.",
    image: "/images/legal-updates/unrecovered-online-fraud-funds.jpg",
  },
  "/case-studies/royal-enfield-interceptor-650-leh-breakdown": {
    title: "Royal Enfield Interceptor 650 Leh Breakdown: Consumer Case Study | Sanhita360",
    description: "A reported consumer dispute involving an alleged unperformed ECU update before a Leh trip and a ₹1 lakh compensation order dated 4 November 2026.",
    image: "/images/case-study/royal-enfield.png?v=20261118-ogfix",
  },
  "/case-studies/makemytrip-oyo-goa-hotel-cancellation": {
    title: "MakeMyTrip, OYO and Goa Hotel Cancellation: ₹42,000 Consumer Case Study | Sanhita360",
    description: "A Chandigarh Consumer Commission reportedly ordered MakeMyTrip, OYO and a Goa hotel to pay ₹42,000 after a prepaid hotel booking was cancelled shortly before check-in.",
    image: "/images/case-study/makemytrip-oyo.png?v=20261115",
  },
  "/case-studies/railways-denied-confirmed-berths-compensation": {
    title: "Confirmed Train Tickets, No Berths: Railways Ordered to Pay ₹35,000 | Sanhita360",
    description: "Bhojpur District Consumer Commission case study: four passengers were reportedly denied confirmed berths. The reported award included ₹20,000 compensation and ₹15,000 costs.",
    image: "/images/case-study/reservation-confirmation.png?v=20261115",
  },
  "/case-studies/country-club-no-refund-clause-ncdrc-90000-refund": {
    title: "Country Club No-Refund Clause Held Unfair: NCDRC Upholds ₹90,000 Refund | Sanhita360",
    description: "NCDRC dismisses Country Vacations' revision petition and upholds ₹90,000 refund with 6% interest and ₹5,000 costs for an unused holiday membership.",
    image: "/images/case-study/country-club.png?v=20261118",
  },
  "/case-studies/kashmir-flood-vehicle-insurance-claim-national-insurance": {
    title: "Car Washed Away in Kashmir Floods: National Insurance Ordered to Pay ₹7.85 Lakh | Sanhita360",
    description: "J&K State Consumer Commission reportedly holds National Insurance liable after a flood-destroyed Wagon R claim was rejected for non-registration despite prior RTO processing.",
    image: "/images/case-study/vehicle-washed-away-in-kashmir-floods.png?v=20261117",
  },
  "/case-studies/bsnl-landline-non-functional-18-days-thrissur": {
    title: "BSNL Landline Down for 18 Days: Thrissur Consumer Commission Awards ₹10,000 | Sanhita360",
    description: "Thrissur Consumer Commission held BSNL liable after a landline remained non-functional for 18 days, awarding ₹5,000 compensation and ₹5,000 litigation costs.",
    image: "/images/case-study/bsnl-liable-deficiancy-in-service.png?v=20261115",
  },
  "/case-studies/railway-washroom-water-shortage-shivamogga": {
    title: "No Water in Train Washrooms: Shivamogga Consumer Commission Holds Railways Liable | Sanhita360",
    description: "A family of 24 reportedly abandoned its journey after finding no water in coach washrooms. The Shivamogga Consumer Commission held railway station masters liable and awarded ₹15,000 plus ticket refund with interest.",
    image: "/images/case-study/no-water-in-train.png?v=20261115",
  },
};

const BUNDLED_POST_SOCIAL_META = Object.fromEntries(
  [ALIPORE_BOMB_CASE_POST, KANAILAL_DUTTA_POST, DIGITAL_DEFAMATION_POST, ULLASKAR_DUTTA_POST, BAGHA_JATIN_POST, BINA_DAS_POST, BENOY_BADAL_DINESH_POST, MASTERDA_SURYA_SEN_POST, PRAFULLA_CHAKI_POST].map((post) => [
    post.slug,
    {
      title: post.seo.title,
      description: post.seo.description,
      image: post.seo.ogImageUrl || post.media.desktop.url,
    },
  ]),
);

let firebaseKeysCache = null;
let googleAccessTokenCache = null;
const courseSocialMetaCache = new Map();

const json = (body, init = {}) => Response.json(body, {
  ...init,
  headers: { "cache-control": "no-store", ...init.headers },
});

const fail = (message, status = 400) => {
  const error = new Error(message);
  error.status = status;
  throw error;
};

const base64UrlToBytes = (value) => {
  const base64 = value.replace(/-/g, "+").replace(/_/g, "/");
  const padded = base64.padEnd(Math.ceil(base64.length / 4) * 4, "=");
  return Uint8Array.from(atob(padded), (character) => character.charCodeAt(0));
};

const bytesToBase64Url = (value) => {
  let binary = "";
  for (const byte of new Uint8Array(value)) binary += String.fromCharCode(byte);
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
};

const encodeJson = (value) => bytesToBase64Url(
  new TextEncoder().encode(JSON.stringify(value)),
);
const decodeJson = (value) => JSON.parse(
  new TextDecoder().decode(base64UrlToBytes(value)),
);

const getFirebaseKeys = async () => {
  if (firebaseKeysCache?.expiresAt > Date.now()) return firebaseKeysCache.keys;
  const response = await fetch(FIREBASE_JWKS_URL);
  if (!response.ok) fail("Unable to validate your login session.", 503);
  const maxAge = Number(
    (response.headers.get("cache-control") || "").match(/max-age=(\d+)/)?.[1] || 3600,
  );
  const keys = await response.json();
  firebaseKeysCache = { keys, expiresAt: Date.now() + Math.max(300, maxAge) * 1000 };
  return keys;
};

const verifyFirebaseUser = async (request) => {
  const authorization = request.headers.get("authorization") || "";
  const token = authorization.match(/^Bearer\s+(.+)$/i)?.[1];
  if (!token) fail("Please sign in to access this feature.", 401);
  const parts = token.split(".");
  if (parts.length !== 3) fail("Your login session is invalid. Please sign in again.", 401);

  let header;
  let payload;
  try {
    header = decodeJson(parts[0]);
    payload = decodeJson(parts[1]);
  } catch {
    fail("Your login session is invalid. Please sign in again.", 401);
  }

  const now = Math.floor(Date.now() / 1000);
  if (
    header.alg !== "RS256" || !header.kid || payload.aud !== FIREBASE_PROJECT_ID ||
    payload.iss !== FIREBASE_ISSUER || typeof payload.sub !== "string" ||
    !payload.sub || payload.sub.length > 128 || Number(payload.exp) <= now ||
    Number(payload.iat) > now + 300
  ) fail("Your login session has expired. Please sign in again.", 401);

  const keys = await getFirebaseKeys();
  const jwk = keys.keys?.find((candidate) => candidate.kid === header.kid);
  if (!jwk) {
    firebaseKeysCache = null;
    fail("Unable to validate your login session. Please sign in again.", 401);
  }
  const publicKey = await crypto.subtle.importKey(
    "jwk", jwk, { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, false, ["verify"],
  );
  const verified = await crypto.subtle.verify(
    "RSASSA-PKCS1-v1_5", publicKey, base64UrlToBytes(parts[2]),
    new TextEncoder().encode(`${parts[0]}.${parts[1]}`),
  );
  if (!verified) fail("Your login session is invalid. Please sign in again.", 401);
  return payload;
};

const requireStudent = async (request) => (await verifyFirebaseUser(request)).sub;

const requireAdmin = async (request) => {
  const user = await verifyFirebaseUser(request);
  if (user.email?.toLowerCase() !== "beraarnab@gmail.com" || user.email_verified !== true) {
    fail("Administrator access required.", 403);
  }
  return user.sub;
};

const getFirebaseServiceAccountJson = (env) =>
  env.FIREBASE_SERVICE_ACCOUNT_JSON ||
  env.FIREBASE_SERVICE_ACCOUNT ||
  env.FIREBASE_SERVICE_ACCOUNT_;

const getRazorpayCredentials = (env) => ({
  keyId: env.RAZORPAY_KEY_ID || env.key_id,
  keySecret: env.RAZORPAY_KEY_SECRET || env.key_secret,
});

const parseServiceAccount = (env) => {
  const serviceAccountJson = getFirebaseServiceAccountJson(env);
  if (!serviceAccountJson) {
    fail("Firebase backend credentials are not configured.", 503);
  }
  try {
    const account = JSON.parse(serviceAccountJson);
    if (!account.client_email || !account.private_key) throw new Error();
    if (account.project_id && account.project_id !== FIREBASE_PROJECT_ID) throw new Error();
    return account;
  } catch {
    fail("Firebase backend credentials are invalid.", 503);
  }
};

const importPrivateKey = (privateKey) => {
  const encoded = privateKey.replace("-----BEGIN PRIVATE KEY-----", "")
    .replace("-----END PRIVATE KEY-----", "").replace(/\s/g, "");
  return crypto.subtle.importKey(
    "pkcs8", Uint8Array.from(atob(encoded), (character) => character.charCodeAt(0)),
    { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, false, ["sign"],
  );
};

const getGoogleAccessToken = async (env) => {
  if (googleAccessTokenCache?.expiresAt > Date.now() + 60_000) {
    return googleAccessTokenCache.token;
  }
  const account = parseServiceAccount(env);
  const now = Math.floor(Date.now() / 1000);
  const encodedHeader = encodeJson({ alg: "RS256", typ: "JWT" });
  const encodedPayload = encodeJson({
    iss: account.client_email,
    scope: FIRESTORE_SCOPE,
    aud: "https://oauth2.googleapis.com/token",
    iat: now,
    exp: now + 3600,
  });
  const unsignedToken = `${encodedHeader}.${encodedPayload}`;
  const signature = await crypto.subtle.sign(
    "RSASSA-PKCS1-v1_5", await importPrivateKey(account.private_key),
    new TextEncoder().encode(unsignedToken),
  );
  const response = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion: `${unsignedToken}.${bytesToBase64Url(signature)}`,
    }),
  });
  const result = await response.json();
  if (!response.ok || !result.access_token) {
    console.error("Unable to obtain Firestore access token", result.error);
    fail("Unable to connect to enrollment storage.", 503);
  }
  googleAccessTokenCache = {
    token: result.access_token,
    expiresAt: Date.now() + Number(result.expires_in || 3600) * 1000,
  };
  return result.access_token;
};

const LIKE_COOKIE = "__Host-sanhita_like_id";
const likesRoot = `projects/${FIREBASE_PROJECT_ID}/databases/(default)/documents/legalRemedyLikes`;
const pageLikesRoot = `projects/${FIREBASE_PROJECT_ID}/databases/(default)/documents/pageLikes`;
const firestoreDocumentsUrl = "https://firestore.googleapis.com/v1";

const getLikeVisitor = (request) => {
  const value = request.headers.get("cookie")?.match(/(?:^|;\s*)__Host-sanhita_like_id=([a-f0-9]{64})(?:;|$)/)?.[1];
  return value || null;
};

const readLikeDocument = async (token, name) => {
  const response = await fetch(`${firestoreDocumentsUrl}/${name}`, {
    headers: { authorization: `Bearer ${token}` },
  });
  if (response.status === 404) return null;
  if (!response.ok) {
    console.error("Unable to read legal remedy likes", response.status);
    fail("Unable to load likes right now.", 503);
  }
  return response.json();
};

const likeCount = async (token, counter, visitorHash) => {
  const [document, visitor] = await Promise.all([
    readLikeDocument(token, counter),
    readLikeDocument(token, `${counter}/visitors/${visitorHash}`),
  ]);
  return {
    count: Math.max(0, Number(document?.fields?.count?.integerValue || 0)),
    liked: Boolean(visitor),
  };
};

const handleLegalLikes = async (request, env, url) => {
  if (request.method !== "GET" && request.method !== "POST") fail("Method not allowed.", 405);
  const isWrite = request.method === "POST";
  if (isWrite && request.headers.get("origin") !== url.origin) {
    fail("Likes must come from this site.", 403);
  }
  const rawPost = isWrite ? (await readBody(request))?.post : url.searchParams.get("post");
  const isCoursesPage = url.pathname === "/api/law-courses/likes";
  const post = !isCoursesPage && typeof rawPost === "string"
    ? rawPost.replace(/^\/legal-updates\//, "/legal-remedies/")
    : rawPost;
  if (isCoursesPage ? post !== "/law-courses" :
    typeof post !== "string" || !Object.hasOwn(LEGAL_UPDATE_SOCIAL_META, post) ||
    !post.startsWith("/legal-remedies/")) fail("Unknown page.", 404);

  const postId = isCoursesPage ? "law-courses" : post.slice("/legal-remedies/".length);
  const counter = `${isCoursesPage ? pageLikesRoot : likesRoot}/${postId}`;
  let visitorId = getLikeVisitor(request);
  if (!visitorId && isWrite) fail("Reload the post before liking it.", 409);
  const newVisitor = !visitorId;
  if (newVisitor) {
    visitorId = [...crypto.getRandomValues(new Uint8Array(32))]
      .map((byte) => byte.toString(16).padStart(2, "0")).join("");
  }
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(`${postId}:${visitorId}`));
  const visitorHash = [...new Uint8Array(digest)]
    .map((byte) => byte.toString(16).padStart(2, "0")).join("");
  const token = await getGoogleAccessToken(env);

  if (isWrite) {
    const response = await fetch(
      `${firestoreDocumentsUrl}/projects/${FIREBASE_PROJECT_ID}/databases/(default)/documents:commit`,
      {
        method: "POST",
        headers: { authorization: `Bearer ${token}`, "content-type": "application/json" },
        body: JSON.stringify({ writes: [
          {
            update: {
              name: `${counter}/visitors/${visitorHash}`,
              fields: { createdAt: { timestampValue: new Date().toISOString() } },
            },
            currentDocument: { exists: false },
          },
          {
            transform: {
              document: counter,
              fieldTransforms: [{ fieldPath: "count", increment: { integerValue: "1" } }],
            },
          },
        ] }),
      },
    );
    if (!response.ok) {
      const result = await response.json().catch(() => ({}));
      // Two tabs may try to create the same visitor marker at once. The
      // atomic commit rejects the second write without incrementing count.
      if (!["ALREADY_EXISTS", "FAILED_PRECONDITION"].includes(result.error?.status)) {
        console.error("Unable to store legal remedy like", response.status, result.error?.status);
        fail("Unable to save your like. Please try again.", 503);
      }
    }
  }

  const result = await likeCount(token, counter, visitorHash);
  return json(result, {
    headers: {
      "cache-control": "no-store",
      ...(newVisitor ? { "set-cookie": `${LIKE_COOKIE}=${visitorId}; Path=/; Max-Age=31536000; Secure; HttpOnly; SameSite=Lax` } : {}),
    },
  });
};

const enrollmentUrl = (studentId, courseId) =>
  `https://firestore.googleapis.com/v1/projects/${FIREBASE_PROJECT_ID}/databases/(default)/documents/studentEnrollments/${encodeURIComponent(`${studentId}_${courseId}`)}`;

const getEnrollment = async (env, studentId, courseId) => {
  const token = await getGoogleAccessToken(env);
  const response = await fetch(enrollmentUrl(studentId, courseId), {
    headers: { authorization: `Bearer ${token}` },
  });
  if (response.status === 404) {
    fail("Start the course enrollment before continuing to payment.", 409);
  }
  if (!response.ok) {
    console.error("Unable to load enrollment", response.status, await response.text());
    fail("Unable to load your course enrollment.", 503);
  }
  const enrollment = await response.json();
  const fields = enrollment.fields || {};
  if (
    fields.studentId?.stringValue !== studentId ||
    fields.courseId?.stringValue !== courseId || fields.deleted?.booleanValue === true
  ) fail("This enrollment does not belong to your account.", 403);
  return { enrollment, token };
};

const firestoreValueToJs = (value) => {
  if (!value) return null;
  if ("stringValue" in value) return value.stringValue;
  if ("integerValue" in value) return Number(value.integerValue);
  if ("doubleValue" in value) return Number(value.doubleValue);
  if ("booleanValue" in value) return value.booleanValue;
  if ("timestampValue" in value) return value.timestampValue;
  if ("nullValue" in value) return null;
  if (value.arrayValue) return (value.arrayValue.values || []).map(firestoreValueToJs);
  if (value.mapValue) {
    return Object.fromEntries(
      Object.entries(value.mapValue.fields || {}).map(([key, child]) => [key, firestoreValueToJs(child)]),
    );
  }
  return null;
};

const getLiveSessions = async (request, env, url) => {
  if (request.method !== "GET") fail("Method not allowed.", 405);
  const studentId = await requireStudent(request);
  const courseId = String(url.searchParams.get("courseId") || "").trim();
  if (!LIVE_CLASS_COURSE_IDS.has(courseId)) fail("Live classes are not available for this course.", 404);

  const { enrollment, token } = await getEnrollment(env, studentId, courseId);
  const fields = enrollment.fields || {};
  const hasAccess =
    getFirestoreValue(fields, "liveClasses.hasAccess")?.booleanValue === true &&
    getFirestoreValue(fields, "liveClasses.payment.status")?.stringValue === "paid";
  if (!hasAccess) fail("Upgrade to the Premium Live Plan to view live-class details.", 403);

  const response = await fetch(
    `https://firestore.googleapis.com/v1/projects/${FIREBASE_PROJECT_ID}/databases/(default)/documents:runQuery`,
    {
      method: "POST",
      headers: { authorization: `Bearer ${token}`, "content-type": "application/json" },
      body: JSON.stringify({
        structuredQuery: {
          from: [{ collectionId: "liveSessions" }],
          where: {
            fieldFilter: {
              field: { fieldPath: "courseId" },
              op: "EQUAL",
              value: { stringValue: courseId },
            },
          },
        },
      }),
    },
  );
  if (!response.ok) fail("Unable to load live-class schedules.", 503);
  const rows = await response.json();
  const sessions = rows
    .filter((row) => row.document?.fields?.published?.booleanValue !== false)
    .map((row) => {
      const session = Object.fromEntries(
        Object.entries(row.document.fields || {}).map(([key, value]) => [key, firestoreValueToJs(value)]),
      );
      return {
        id: row.document.name.split("/").at(-1),
        courseId: session.courseId,
        chapterId: session.chapterId,
        chapterNumber: session.chapterNumber,
        title: session.title,
        scheduledAt: session.scheduledAt,
        durationMinutes: session.durationMinutes,
        meetingLink: session.meetingLink,
      };
    })
    .sort((first, second) => Number(first.chapterNumber || 0) - Number(second.chapterNumber || 0));

  return { sessions };
};

const ensureMapFields = (value) => {
  value.mapValue ||= { fields: {} };
  value.mapValue.fields ||= {};
  return value.mapValue.fields;
};

const setFirestoreValue = (root, path, value) => {
  const parts = path.split(".");
  let fields = root;
  for (let index = 0; index < parts.length - 1; index += 1) {
    fields[parts[index]] ||= { mapValue: { fields: {} } };
    fields = ensureMapFields(fields[parts[index]]);
  }
  fields[parts.at(-1)] = value;
};

const getFirestoreValue = (root, path) => {
  const parts = path.split(".");
  let value = null;
  for (let index = 0; index < parts.length; index += 1) {
    const fields = index === 0 ? root : value?.mapValue?.fields;
    value = fields?.[parts[index]];
    if (!value) return null;
  }
  return value;
};

const getFirestoreString = (fields, paths) => {
  for (const path of paths) {
    const value = getFirestoreValue(fields, path)?.stringValue;
    if (value) return value;
  }
  return "";
};

const loadCourseSocialMeta = async (env, slug) => {
  const cached = courseSocialMetaCache.get(slug);
  if (cached?.expiresAt > Date.now()) return cached.value;

  const token = await getGoogleAccessToken(env);
  const response = await fetch(
    `https://firestore.googleapis.com/v1/projects/${FIREBASE_PROJECT_ID}/databases/(default)/documents:runQuery`,
    {
      method: "POST",
      headers: {
        authorization: `Bearer ${token}`,
        "content-type": "application/json",
      },
      body: JSON.stringify({
        structuredQuery: {
          from: [{ collectionId: "courses" }],
          where: {
            fieldFilter: {
              field: { fieldPath: "slug" },
              op: "EQUAL",
              value: { stringValue: slug },
            },
          },
          limit: 1,
        },
      }),
    },
  );

  if (!response.ok) {
    console.error("Unable to load course social metadata", response.status);
    return null;
  }

  const result = await response.json();
  const fields = result.find((entry) => entry.document)?.document?.fields;
  if (!fields && slug === "media-law") {
    return { title: "Media Law | Sanhita360", description: "Study media law, broadcasting, digital media and advertising law with Sanhita360.", image: "" };
  }
  if (!fields || fields.status?.stringValue !== "published" || fields.deleted?.booleanValue === true) return null;

  const title = getFirestoreString(fields, ["seo.title", "title"]);
  const description = getFirestoreString(fields, [
    "seo.description",
    "shortDescription",
    "description",
  ]);
  const image = getFirestoreString(fields, [
    "seo.ogImageUrl",
    "desktopImageUrl",
    "thumbnailUrl",
    "imageUrl",
    "media.desktopImageUrl",
    "media.thumbnailUrl",
    "media.imageUrl",
  ]);

  if (!title) return null;

  const value = {
    title: /Sanhita360/i.test(title)
      ? title
      : `${title} | Sanhita360`,
    description: description || `Explore ${title} on Sanhita360.`,
    image,
  };

  courseSocialMetaCache.set(slug, {
    value,
    expiresAt: Date.now() + 10 * 60 * 1000,
  });

  return value;
};

const loadPostSocialMeta = async (env, slug) => {
  const token = await getGoogleAccessToken(env);
  const response = await fetch(
    `https://firestore.googleapis.com/v1/projects/${FIREBASE_PROJECT_ID}/databases/(default)/documents:runQuery`,
    {
      method: "POST",
      headers: {
        authorization: `Bearer ${token}`,
        "content-type": "application/json",
      },
      body: JSON.stringify({
        structuredQuery: {
          from: [{ collectionId: "posts" }],
          where: {
            fieldFilter: {
              field: { fieldPath: "slug" },
              op: "EQUAL",
              value: { stringValue: slug },
            },
          },
          limit: 1,
        },
      }),
    },
  );

  if (!response.ok) return null;
  const result = await response.json();
  const fields = result.find((entry) => entry.document)?.document?.fields;
  if (!fields || fields.status?.stringValue !== "published" || fields.deleted?.booleanValue === true) return null;

  const rawTitle = getFirestoreString(fields, ["seo.title", "title"]);
  if (!rawTitle) return null;
  const title = rawTitle.replace(/NagarikSuraksha/gi, "Sanhita360");
  const description = getFirestoreString(fields, ["seo.description", "excerpt"])
    .replace(/NagarikSuraksha/gi, "Sanhita360");
  const image = getFirestoreString(fields, [
    "seo.ogImageUrl", "media.desktop.url", "desktopImageUrl",
  ]);
  return {
    title: /Sanhita360/i.test(title) ? title : `${title} | Sanhita360`,
    description: description || `Read ${title} on Sanhita360.`,
    image,
  };
};

const DEFAULT_SOCIAL_IMAGE = "/images/sanhita360-about-thumbnail.webp";

const rewriteCourseSocialMetadata = (response, metadata, canonicalUrl, socialUrl) => {
  // Every page handled by this rewriter must have a crawlable image. Use the
  // branded Sanhita360 share image only when a page-specific image is absent.
  metadata = { ...metadata, image: metadata.image || DEFAULT_SOCIAL_IMAGE };
  const rewriter = new HTMLRewriter()
    .on("title", {
      element(element) {
        element.setInnerContent(metadata.title);
      },
    })
    .on('meta[name="description"]', {
      element(element) {
        element.setAttribute("content", metadata.description);
      },
    })
    .on('link[rel="canonical"]', {
      element(element) {
        element.setAttribute("href", canonicalUrl);
      },
    })
    .on('meta[property="og:type"]', {
      element(element) {
        element.setAttribute("content", "website");
      },
    })
    .on('meta[property="og:title"]', {
      element(element) {
        element.setAttribute("content", metadata.title);
      },
    })
    .on('meta[property="og:description"]', {
      element(element) {
        element.setAttribute("content", metadata.description);
      },
    })
    .on('meta[property="og:url"]', {
      element(element) {
        element.setAttribute("content", socialUrl);
      },
    })
    .on('meta[name="twitter:card"]', {
      element(element) {
        element.setAttribute("content", "summary_large_image");
      },
    })
    .on('meta[name="twitter:title"]', {
      element(element) {
        element.setAttribute("content", metadata.title);
      },
    })
    .on('meta[name="twitter:description"]', {
      element(element) {
        element.setAttribute("content", metadata.description);
      },
    });

  if (Number.isSafeInteger(metadata.coursePricePaise)) {
    rewriter.on("head", {
      element(element) {
        const structuredData = {
          "@context": "https://schema.org",
          "@type": "Course",
          name: metadata.title,
          description: metadata.description,
          url: canonicalUrl,
          provider: { "@type": "EducationalOrganization", name: "Sanhita360" },
          offers: {
            "@type": "Offer", url: canonicalUrl,
            price: (metadata.coursePricePaise / 100).toFixed(2),
            priceCurrency: "INR",
            availability: "https://schema.org/InStock",
          },
        };
        element.append(`<script type="application/ld+json">${JSON.stringify(structuredData).replace(/</g, "\\u003c")}</script>`, { html: true });
      },
    });
  }

  if (metadata.image) {
    // Remove any template/default image tags first. Social crawlers commonly
    // select the first image tag, so appending a correct image is not enough.
    rewriter
      .on('meta[property="og:image"]', { element(element) { element.remove(); } })
      .on('meta[property="og:image:url"]', { element(element) { element.remove(); } })
      .on('meta[property="og:image:secure_url"]', { element(element) { element.remove(); } })
      .on('meta[name="twitter:image"]', { element(element) { element.remove(); } });
    rewriter.on("head", {
      element(element) {
        const absoluteImageUrl = new URL(metadata.image, canonicalUrl).href;
        const image = absoluteImageUrl.replace(/&/g, "&amp;").replace(/"/g, "&quot;");
        const imageType = /\.webp(?:[?#]|$)/i.test(metadata.image)
          ? "image/webp"
          : /\.jpe?g(?:[?#]|$)/i.test(metadata.image)
            ? "image/jpeg"
            : /\.avif(?:[?#]|$)/i.test(metadata.image)
              ? "image/avif"
              : "image/png";
        const imageWidth = metadata.imageWidth || 1200;
        const imageHeight = metadata.imageHeight || 675;
        element.append(
          `<meta property="og:image" content="${image}" />` +
          `<meta property="og:image:url" content="${image}" />` +
          `<meta property="og:image:secure_url" content="${image}" />` +
          `<meta property="og:image:type" content="${imageType}" />` +
          `<meta property="og:image:width" content="${imageWidth}" />` +
          `<meta property="og:image:height" content="${imageHeight}" />` +
          `<meta property="og:image:alt" content="${metadata.title}" />` +
          `<meta name="twitter:image" content="${image}" />` +
          `<meta name="twitter:image:alt" content="${metadata.title}" />`,
          { html: true },
        );
      },
    });
  }

  return rewriter.transform(response);
};

const courseSitemap = async (request, env) => {
  const response = await env.ASSETS.fetch(request);
  if (!response.ok) return response;
  const token = await getGoogleAccessToken(env);
  const courses = await fetch(`${firestoreDocumentsUrl}/projects/${FIREBASE_PROJECT_ID}/databases/(default)/documents:runQuery`, {
    method: "POST",
    headers: { authorization: `Bearer ${token}`, "content-type": "application/json" },
    body: JSON.stringify({ structuredQuery: {
      from: [{ collectionId: "courses" }],
      limit: 500,
    } }),
  });
  if (!courses.ok) return response;
  const rows = await courses.json();
  const slugs = new Set();
  let storedMediaLaw = false;
  for (const row of rows) {
    const fields = row.document?.fields;
    const slug = fields?.slug?.stringValue;
    if (slug === "media-law") storedMediaLaw = true;
    if (fields?.status?.stringValue === "published" && fields?.deleted?.booleanValue !== true &&
        /^[a-z0-9-]{1,160}$/.test(slug || "")) slugs.add(slug);
  }
  if (!storedMediaLaw) slugs.add("media-law");
  const urls = [...slugs].sort().map((slug) =>
    `  <url><loc>https://www.sanhita360.com/courses/${slug}</loc><changefreq>weekly</changefreq><priority>0.7</priority></url>`,
  ).join("\n");
  const xml = (await response.text()).replace("</urlset>", `${urls}\n</urlset>`);
  return new Response(xml, {
    headers: { "content-type": "application/xml; charset=utf-8", "cache-control": "public, max-age=300" },
  });
};

const updateEnrollment = async ({ enrollment, token, topLevelFields }) => {
  const query = new URLSearchParams();
  for (const fieldPath of Object.keys(topLevelFields)) {
    query.append("updateMask.fieldPaths", fieldPath);
  }
  if (enrollment.updateTime) query.set("currentDocument.updateTime", enrollment.updateTime);
  const url = enrollment.name.replace(
    "projects/", "https://firestore.googleapis.com/v1/projects/",
  );
  const response = await fetch(`${url}?${query}`, {
    method: "PATCH",
    headers: { authorization: `Bearer ${token}`, "content-type": "application/json" },
    body: JSON.stringify({ name: enrollment.name, fields: topLevelFields }),
  });
  if (!response.ok) {
    console.error("Unable to update enrollment", response.status, await response.text());
    fail("Unable to update your course enrollment. Please try again.", 409);
  }
  return response.json();
};

const razorpayRequest = async (env, path, init = {}) => {
  const { keyId, keySecret } = getRazorpayCredentials(env);
  if (!keyId || !keySecret) {
    fail("Razorpay is not configured yet.", 503);
  }
  const response = await fetch(`https://api.razorpay.com/v1${path}`, {
    ...init,
    headers: {
      authorization: `Basic ${btoa(`${keyId}:${keySecret}`)}`,
      "content-type": "application/json",
      ...init.headers,
    },
  });
  const result = await response.json().catch(() => ({}));
  if (!response.ok) {
    console.error("Razorpay request failed", response.status, result.error?.code);
    fail(result.error?.description || "Razorpay is temporarily unavailable.", 502);
  }
  return result;
};

const readBody = async (request) => {
  if (request.method !== "POST") fail("Method not allowed.", 405);
  try {
    return await request.json();
  } catch {
    fail("Invalid request.");
  }
};

const pricingDocument = `projects/${FIREBASE_PROJECT_ID}/databases/(default)/documents/coursePricing/introductory-2026`;
const pricingReservations = `projects/${FIREBASE_PROJECT_ID}/databases/(default)/documents/coursePricingReservations`;

const readPricing = async (env) => {
  const token = await getGoogleAccessToken(env);
  const response = await fetch(`${firestoreDocumentsUrl}/${pricingDocument}`, {
    headers: { authorization: `Bearer ${token}` },
  });
  if (response.status === 404) return { token, reserved: 0, updateTime: null };
  if (!response.ok) fail("Unable to check the current course price.", 503);
  const document = await response.json();
  const reserved = Number(document.fields?.reserved?.integerValue || 0);
  if (!Number.isSafeInteger(reserved) || reserved < 0) fail("Course pricing is unavailable.", 503);
  return { token, reserved, updateTime: document.updateTime };
};

const coursePricing = async (env) => {
  const { reserved } = await readPricing(env);
  return {
    amount: COURSE_FEE_PAISE,
    currency: CURRENCY,
    remaining: 0,
    regularAmount: COURSE_FEE_PAISE,
    introLimit: 0,
  };
};

// A quoted introductory order reserves one of the 100 places atomically.
// This is a sitewide pool across courses; a repeated checkout reuses its order.
const reserveIntroOrder = async (env, { orderId, studentId, courseId, purchaseType }) => {
  for (let attempt = 0; attempt < 12; attempt += 1) {
    const state = await readPricing(env);
    if (state.reserved >= INTRO_OFFER_LIMIT) return false;
    const response = await fetch(`${firestoreDocumentsUrl}/projects/${FIREBASE_PROJECT_ID}/databases/(default)/documents:commit`, {
      method: "POST",
      headers: { authorization: `Bearer ${state.token}`, "content-type": "application/json" },
      body: JSON.stringify({ writes: [
        {
          update: { name: pricingDocument, fields: {
            reserved: { integerValue: String(state.reserved + 1) },
            limit: { integerValue: String(INTRO_OFFER_LIMIT) },
          } },
          currentDocument: state.updateTime
            ? { updateTime: state.updateTime }
            : { exists: false },
        },
        {
          update: { name: `${pricingReservations}/${orderId}`, fields: {
            studentId: { stringValue: studentId },
            courseId: { stringValue: courseId },
            purchaseType: { stringValue: purchaseType },
            amount: { integerValue: String(INTRO_COURSE_FEE_PAISE) },
            reservedAt: { timestampValue: new Date().toISOString() },
          } },
          currentDocument: { exists: false },
        },
      ] }),
    });
    if (response.ok) return true;
    const result = await response.json().catch(() => ({}));
    if (!["ABORTED", "FAILED_PRECONDITION"].includes(result.error?.status)) {
      console.error("Unable to reserve introductory course price", response.status, result.error?.status);
      fail("Unable to reserve the course price. Please try again.", 503);
    }
  }
  fail("Course pricing is busy. Please try again.", 503);
};

const releaseIntroOrder = async (env, orderId) => {
  for (let attempt = 0; attempt < 12; attempt += 1) {
    const state = await readPricing(env);
    const response = await fetch(`${firestoreDocumentsUrl}/projects/${FIREBASE_PROJECT_ID}/databases/(default)/documents:commit`, {
      method: "POST",
      headers: { authorization: `Bearer ${state.token}`, "content-type": "application/json" },
      body: JSON.stringify({ writes: [
        {
          delete: `${pricingReservations}/${orderId}`,
          currentDocument: { exists: true },
        },
        {
          update: { name: pricingDocument, fields: {
            reserved: { integerValue: String(Math.max(0, state.reserved - 1)) },
            limit: { integerValue: String(INTRO_OFFER_LIMIT) },
          } },
          currentDocument: { updateTime: state.updateTime },
        },
      ] }),
    });
    if (response.ok) return;
    const result = await response.json().catch(() => ({}));
    if (!["ABORTED", "FAILED_PRECONDITION"].includes(result.error?.status)) {
      console.error("Unable to release introductory price", response.status, result.error?.status);
      return;
    }
  }
};

const FUNNEL_COOKIE = "__Host-sanhita_funnel_id";
const FUNNEL_METRICS = {
  course_visit: "visits",
  enrollment_click: "enrollmentClicks",
  checkout_open: "checkoutOpens",
  payment: "payments",
  signup_click: "signupClicks",
  signup_view: "signupViews",
  signup_attempt: "signupAttempts",
  email_link_sent: "emailLinksSent",
  signup_error: "signupErrors",
  signup_complete: "signupsCompleted",
  auth_success: "authSuccesses",
  free_lesson_open: "freeLessonOpens",
  free_quiz_complete: "freeQuizCompletions",
  checkout_view: "checkoutViews",
  payment_attempt: "paymentAttempts",
  payment_error: "paymentErrors",
  checkout_closed: "checkoutClosed",
  source_search: "sourceSearchVisits",
  source_social: "sourceSocialVisits",
  source_referral: "sourceReferralVisits",
  source_direct: "sourceDirectVisits",
};
const funnelRoot = `projects/${FIREBASE_PROJECT_ID}/databases/(default)/documents`;
const validCourseId = (value) => typeof value === "string" && /^[a-zA-Z0-9_-]{1,160}$/.test(value);
const hashValue = async (value) => {
  const bytes = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value));
  return [...new Uint8Array(bytes)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
};

// The marker and increment share one atomic commit. A retry, another tab or a
// repeated payment verification cannot increment the same event twice.
const recordFunnelEvent = async (env, { courseId, event, dedupeKey, amount = 0 }) => {
  const metric = FUNNEL_METRICS[event];
  if (!validCourseId(courseId) || !metric) fail("Invalid funnel event.");
  const date = new Date().toISOString().slice(0, 10);
  const marker = await hashValue(`${date}:${courseId}:${event}:${dedupeKey}`);
  const token = await getGoogleAccessToken(env);
  const daily = `${funnelRoot}/courseFunnelDaily/${date}`;
  const transforms = [
    { fieldPath: metric, increment: { integerValue: "1" } },
    { fieldPath: `courses.\`${courseId}\`.${metric}`, increment: { integerValue: "1" } },
  ];
  if (event === "payment" && Number.isSafeInteger(amount) && amount > 0) {
    transforms.push(
      { fieldPath: "revenuePaise", increment: { integerValue: String(amount) } },
      { fieldPath: `courses.\`${courseId}\`.revenuePaise`, increment: { integerValue: String(amount) } },
    );
  }
  const response = await fetch(`${firestoreDocumentsUrl}/${funnelRoot}:commit`, {
    method: "POST",
    headers: { authorization: `Bearer ${token}`, "content-type": "application/json" },
    body: JSON.stringify({ writes: [
      {
        update: {
          name: `${funnelRoot}/courseFunnelMarkers/${marker}`,
          fields: { date: { stringValue: date } },
        },
        currentDocument: { exists: false },
      },
      {
        update: { name: daily, fields: { date: { stringValue: date } } },
        updateMask: { fieldPaths: ["date"] },
        updateTransforms: transforms,
      },
    ] }),
  });
  if (response.ok) return;
  const result = await response.json().catch(() => ({}));
  if (["ALREADY_EXISTS", "FAILED_PRECONDITION"].includes(result.error?.status)) return;
  console.error("Unable to store funnel event", response.status, result.error?.status);
  fail("Unable to record funnel event.", 503);
};

const handleFunnelEvent = async (request, env, url) => {
  const body = await readBody(request);
  if (request.headers.get("origin") !== url.origin) fail("Invalid event origin.", 403);
  const { courseId, event } = body;
  if (!validCourseId(courseId) || (typeof event !== "string" || !Object.hasOwn(FUNNEL_METRICS, event) || event === "payment" || event.startsWith("source_"))) {
    fail("Invalid funnel event.");
  }
  if (["signup_complete", "auth_success", "free_lesson_open", "free_quiz_complete"].includes(event)) {
    const studentId = await requireStudent(request);
    await recordFunnelEvent(env, { courseId, event, dedupeKey: studentId });
    return { ok: true };
  }
  if (event === "checkout_open") {
    const orderId = String(body.orderId || "").trim();
    if (!/^order_[a-zA-Z0-9]{8,80}$/.test(orderId)) fail("Invalid checkout order.");
    let pending;
    if (body.purchaseCode) {
      const { document } = await guestDocument(env, String(body.purchaseCode));
      pending = document?.fields?.orderId?.stringValue === orderId &&
        document?.fields?.courseId?.stringValue === courseId;
    } else {
      const studentId = await requireStudent(request);
      const { enrollment } = await getEnrollment(env, studentId, courseId);
      const fields = enrollment.fields || {};
      pending = ["certification", "liveClasses"].some((root) =>
        getFirestoreValue(fields, `${root}.payment.orderId`)?.stringValue === orderId,
      );
    }
    if (!pending) fail("Checkout order does not belong to this enrollment.", 403);
    await recordFunnelEvent(env, { courseId, event, dedupeKey: orderId });
    return { ok: true };
  }
  const existing = request.headers.get("cookie")
    ?.match(/(?:^|;\s*)__Host-sanhita_funnel_id=([a-f0-9]{64})(?:;|$)/)?.[1];
  const visitorId = existing || [...crypto.getRandomValues(new Uint8Array(32))]
    .map((byte) => byte.toString(16).padStart(2, "0")).join("");
  await recordFunnelEvent(env, { courseId, event, dedupeKey: visitorId });
  if (event === "course_visit" && ["search", "social", "referral", "direct"].includes(body.source)) {
    await recordFunnelEvent(env, { courseId, event: `source_${body.source}`, dedupeKey: visitorId });
  }
  return json({ ok: true }, {
    headers: {
      ...(!existing ? { "set-cookie": `${FUNNEL_COOKIE}=${visitorId}; Path=/; Max-Age=2592000; Secure; HttpOnly; SameSite=Lax` } : {}),
    },
  });
};

const getFunnelReport = async (request, env) => {
  if (request.method !== "GET") fail("Method not allowed.", 405);
  await requireAdmin(request);
  const start = new Date(Date.now() - 29 * 86400_000).toISOString().slice(0, 10);
  const token = await getGoogleAccessToken(env);
  const response = await fetch(`${firestoreDocumentsUrl}/${funnelRoot}:runQuery`, {
    method: "POST",
    headers: { authorization: `Bearer ${token}`, "content-type": "application/json" },
    body: JSON.stringify({ structuredQuery: {
      from: [{ collectionId: "courseFunnelDaily" }],
      where: { fieldFilter: {
        field: { fieldPath: "date" }, op: "GREATER_THAN_OR_EQUAL", value: { stringValue: start },
      } },
      orderBy: [{ field: { fieldPath: "date" }, direction: "ASCENDING" }],
      limit: 31,
    } }),
  });
  if (!response.ok) fail("Unable to load funnel analytics.", 503);
  const rows = await response.json();
  const number = (field) => Number(field?.integerValue || 0);
  const metrics = [...new Set(Object.values(FUNNEL_METRICS)), "revenuePaise"];
  const days = rows.filter((row) => row.document).map(({ document }) => {
    const fields = document.fields || {};
    const courses = Object.fromEntries(Object.entries(fields.courses?.mapValue?.fields || {}).map(
      ([id, value]) => [id, Object.fromEntries(metrics.map(
        (metric) => [metric, number(value.mapValue?.fields?.[metric])],
      ))],
    ));
    return {
      date: fields.date?.stringValue,
      ...Object.fromEntries(metrics.map((metric) => [metric, number(fields[metric])])),
      courses,
    };
  });
  return { days, since: start, through: new Date().toISOString().slice(0, 10) };
};

const createOrder = async (request, env) => {
  const studentId = await requireStudent(request);
  const { courseId: rawCourseId, purchaseType: rawPurchaseType } = await readBody(request);
  const courseId = String(rawCourseId || "").trim();
  const purchaseType = String(rawPurchaseType || "certification").trim();
  if (!courseId || courseId.length > 160) fail("Course ID is required.");
  if (!["certification", "live-classes", "premium"].includes(purchaseType)) {
    fail("Invalid enrollment plan.");
  }
  if (purchaseType !== "certification" && !LIVE_CLASS_COURSE_IDS.has(courseId)) {
    fail("Live classes are not available for this course yet.", 409);
  }
  const { enrollment, token } = await getEnrollment(env, studentId, courseId);
  const fields = structuredClone(enrollment.fields || {});
  const certificationPaid =
    getFirestoreValue(fields, "certification.payment.status")?.stringValue === "paid";
  const liveClassesPaid =
    getFirestoreValue(fields, "liveClasses.payment.status")?.stringValue === "paid";
  if (purchaseType === "certification" && certificationPaid) {
    fail("This course is already paid and enrolled.", 409);
  }
  if (purchaseType === "live-classes" && !certificationPaid) {
    fail("Choose the Premium Live Plan to enroll in the course and live classes together.", 409);
  }
  if (purchaseType !== "certification" && liveClassesPaid) {
    fail("Live-class access is already active for this course.", 409);
  }
  const pendingPath = purchaseType === "certification" ? "certification" : "liveClasses";
  const existingOrderId = getFirestoreValue(fields, `${pendingPath}.payment.orderId`)?.stringValue;
  const existingAmount = Number(getFirestoreValue(fields, `${pendingPath}.payment.amount`)?.integerValue);
  const existingType = getFirestoreValue(fields, `${pendingPath}.payment.purchaseType`)?.stringValue;
  if (courseId !== CRIMINAL_LAW_I_COURSE_ID && existingOrderId && existingType === purchaseType &&
      getFirestoreValue(fields, `${pendingPath}.payment.status`)?.stringValue === "pending" &&
      Number.isSafeInteger(existingAmount) && existingAmount > 0) {
    const previous = await razorpayRequest(env, `/orders/${encodeURIComponent(existingOrderId)}`);
    if (previous.id === existingOrderId && previous.amount === existingAmount &&
        previous.notes?.studentId === studentId && previous.notes?.courseId === courseId &&
        previous.notes?.purchaseType === purchaseType && previous.currency === CURRENCY) {
      return { keyId: getRazorpayCredentials(env).keyId, orderId: previous.id,
        amount: previous.amount, currency: CURRENCY, courseId, purchaseType };
    }
  }
  const makeOrder = (amount) => razorpayRequest(env, "/orders", {
    method: "POST",
    body: JSON.stringify({
      amount, currency: CURRENCY,
      receipt: `ns_${Date.now()}_${studentId.slice(0, 8)}`,
      notes: { studentId, courseId, purchaseType, enrollmentId: `${studentId}_${courseId}` },
    }),
  });
  let introReserved = false;
  let courseFee = 0;
  let orderAmount = LIVE_CLASS_FEE_PAISE;
  let order;
  if (purchaseType === "live-classes") {
    order = await makeOrder(orderAmount);
  } else {
    const quote = await coursePricing(env);
    courseFee = courseId === CRIMINAL_LAW_I_COURSE_ID ? CRIMINAL_LAW_I_FEE_PAISE : quote.amount;
    orderAmount = courseFee + (purchaseType === "premium" ? LIVE_CLASS_FEE_PAISE : 0);
    order = await makeOrder(orderAmount);
    if (quote.remaining > 0 && courseFee === COURSE_FEE_PAISE) {
      introReserved = await reserveIntroOrder(env, { orderId: order.id, studentId, courseId, purchaseType });
      if (!introReserved) {
        courseFee = COURSE_FEE_PAISE;
        orderAmount = courseFee + (purchaseType === "premium" ? LIVE_CLASS_FEE_PAISE : 0);
        order = await makeOrder(orderAmount);
      }
    }
  }
  const now = new Date().toISOString();
  setFirestoreValue(fields, `${pendingPath}.status`, { stringValue: "pending-payment" });
  setFirestoreValue(fields, `${pendingPath}.fee`, {
    integerValue: String(purchaseType === "certification" ? courseFee / 100 : purchaseType === "premium" ? orderAmount / 100 : 499),
  });
  setFirestoreValue(fields, `${pendingPath}.payment.status`, { stringValue: "pending" });
  setFirestoreValue(fields, `${pendingPath}.payment.provider`, { stringValue: "razorpay" });
  setFirestoreValue(fields, `${pendingPath}.payment.orderId`, { stringValue: order.id });
  setFirestoreValue(fields, `${pendingPath}.payment.amount`, { integerValue: String(orderAmount) });
  setFirestoreValue(fields, `${pendingPath}.payment.currency`, { stringValue: CURRENCY });
  setFirestoreValue(fields, `${pendingPath}.payment.purchaseType`, { stringValue: purchaseType });
  setFirestoreValue(fields, `${pendingPath}.payment.createdAt`, { timestampValue: now });
  if (purchaseType === "premium") {
    setFirestoreValue(fields, "certification.fee", { integerValue: String(courseFee / 100) });
  }
  try {
    await updateEnrollment({ enrollment, token, topLevelFields: {
      [pendingPath]: fields[pendingPath],
      ...(purchaseType === "premium" ? { certification: fields.certification } : {}),
      updatedAt: { timestampValue: now },
      updatedBy: { stringValue: studentId },
    } });
  } catch (error) {
    if (introReserved) {
      try { await releaseIntroOrder(env, order.id); } catch (releaseError) {
        console.error("Unable to release introductory price", releaseError.message);
      }
    }
    throw error;
  }
  return {
    keyId: getRazorpayCredentials(env).keyId,
    orderId: order.id,
    amount: orderAmount,
    currency: CURRENCY,
    courseId,
    purchaseType,
  };
};

const hexToBytes = (value) => {
  if (!/^[a-f0-9]+$/i.test(value) || value.length % 2 !== 0) return new Uint8Array();
  return Uint8Array.from(value.match(/.{2}/g), (byte) => Number.parseInt(byte, 16));
};

const signaturesMatch = async (secret, message, suppliedHex) => {
  const key = await crypto.subtle.importKey(
    "raw", new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" }, false, ["sign"],
  );
  const expected = new Uint8Array(
    await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(message)),
  );
  const supplied = hexToBytes(suppliedHex);
  if (expected.length !== supplied.length) return false;
  let difference = 0;
  for (let index = 0; index < expected.length; index += 1) {
    difference |= expected[index] ^ supplied[index];
  }
  return difference === 0;
};

const verifyPayment = async (request, env) => {
  const studentId = await requireStudent(request);
  const body = await readBody(request);
  const courseId = String(body.courseId || "").trim();
  const orderId = String(body.razorpayOrderId || "").trim();
  const paymentId = String(body.razorpayPaymentId || "").trim();
  const signature = String(body.razorpaySignature || "").trim();
  const purchaseType = String(body.purchaseType || "certification").trim();
  if (!courseId || !orderId || !paymentId || !signature) {
    fail("Incomplete Razorpay payment details.");
  }
  const { enrollment, token } = await getEnrollment(env, studentId, courseId);
  const fields = structuredClone(enrollment.fields || {});
  const paymentRoot = purchaseType === "certification" ? "certification" : "liveClasses";
  if (getFirestoreValue(fields, `${paymentRoot}.payment.status`)?.stringValue === "paid") {
    return { enrollmentId: `${studentId}_${courseId}`, status: "paid" };
  }
  if (getFirestoreValue(fields, `${paymentRoot}.payment.orderId`)?.stringValue !== orderId) {
    fail("Payment order does not match this enrollment.", 403);
  }
  const { keySecret } = getRazorpayCredentials(env);
  if (!keySecret) fail("Razorpay is not configured yet.", 503);
  if (!(await signaturesMatch(keySecret, `${orderId}|${paymentId}`, signature))) {
    fail("Payment verification failed.", 403);
  }
  const [order, payment] = await Promise.all([
    razorpayRequest(env, `/orders/${encodeURIComponent(orderId)}`),
    razorpayRequest(env, `/payments/${encodeURIComponent(paymentId)}`),
  ]);
  const expectedAmount = Number(getFirestoreValue(fields, `${paymentRoot}.payment.amount`)?.integerValue);
  const validAmount = Number.isSafeInteger(expectedAmount) && (
    purchaseType === "live-classes" ? expectedAmount === LIVE_CLASS_FEE_PAISE :
      purchaseType === "certification" ? [COURSE_FEE_PAISE, LEGACY_INTRO_COURSE_FEE_PAISE, LEGACY_REGULAR_COURSE_FEE_PAISE].includes(expectedAmount) :
        [COURSE_FEE_PAISE + LIVE_CLASS_FEE_PAISE, LEGACY_INTRO_COURSE_FEE_PAISE + LIVE_CLASS_FEE_PAISE, LEGACY_REGULAR_COURSE_FEE_PAISE + LIVE_CLASS_FEE_PAISE].includes(expectedAmount)
  );
  const validPayment = order.status === "paid" && payment.status === "captured" &&
    payment.order_id === orderId &&
    validAmount &&
    Number(payment.amount) === expectedAmount && Number(order.amount) === expectedAmount &&
    order.currency === CURRENCY &&
    payment.currency === CURRENCY && order.notes?.studentId === studentId &&
    order.notes?.courseId === courseId && order.notes?.purchaseType === purchaseType;
  if (!validPayment) {
    fail("Payment is not captured yet. Please wait briefly and try again.", 409);
  }
  if (purchaseType !== "live-classes" &&
      expectedAmount - (purchaseType === "premium" ? LIVE_CLASS_FEE_PAISE : 0) === LEGACY_INTRO_COURSE_FEE_PAISE) {
    const reservationToken = await getGoogleAccessToken(env);
    const reservationResponse = await fetch(`${firestoreDocumentsUrl}/${pricingReservations}/${orderId}`, {
      headers: { authorization: `Bearer ${reservationToken}` },
    });
    const reservation = reservationResponse.ok ? await reservationResponse.json() : null;
    if (reservation?.fields?.studentId?.stringValue !== studentId ||
        reservation?.fields?.courseId?.stringValue !== courseId ||
        reservation?.fields?.purchaseType?.stringValue !== purchaseType) {
      fail("The introductory order could not be verified. Please contact support.", 409);
    }
  }
  const now = new Date().toISOString();
  if (purchaseType === "certification" || purchaseType === "premium") {
    setFirestoreValue(fields, "certification.status", { stringValue: "active" });
    setFirestoreValue(fields, "certification.activatedAt", { timestampValue: now });
    setFirestoreValue(fields, "certification.payment.status", { stringValue: "paid" });
    setFirestoreValue(fields, "certification.fee", {
      integerValue: String((expectedAmount - (purchaseType === "premium" ? LIVE_CLASS_FEE_PAISE : 0)) / 100),
    });
    setFirestoreValue(fields, "certification.payment.provider", { stringValue: "razorpay" });
    setFirestoreValue(fields, "certification.payment.paymentId", { stringValue: paymentId });
    setFirestoreValue(fields, "certification.payment.reference", { stringValue: orderId });
    setFirestoreValue(fields, "certification.payment.paidAt", { timestampValue: now });
    setFirestoreValue(fields, "certification.access.pdfDownload", { booleanValue: true });
    setFirestoreValue(fields, "certification.access.mockTests", { booleanValue: true });
    setFirestoreValue(fields, "certification.access.finalExam", { booleanValue: false });
    setFirestoreValue(fields, "certification.mockTests.test1.status", { stringValue: "available" });
  }
  if (purchaseType === "live-classes" || purchaseType === "premium") {
    setFirestoreValue(fields, "liveClasses.hasAccess", { booleanValue: true });
    setFirestoreValue(fields, "liveClasses.status", { stringValue: "active" });
    setFirestoreValue(fields, "liveClasses.activatedAt", { timestampValue: now });
    setFirestoreValue(fields, "liveClasses.fee", { integerValue: "499" });
    setFirestoreValue(fields, "liveClasses.payment.status", { stringValue: "paid" });
    setFirestoreValue(fields, "liveClasses.payment.provider", { stringValue: "razorpay" });
    setFirestoreValue(fields, "liveClasses.payment.paymentId", { stringValue: paymentId });
    setFirestoreValue(fields, "liveClasses.payment.reference", { stringValue: orderId });
    setFirestoreValue(fields, "liveClasses.payment.paidAt", { timestampValue: now });
  }
  await updateEnrollment({ enrollment, token, topLevelFields: {
    accessType: { stringValue: "certification" },
    certification: fields.certification,
    ...(fields.liveClasses ? { liveClasses: fields.liveClasses } : {}),
    updatedAt: { timestampValue: now },
    updatedBy: { stringValue: "razorpay-verification" },
  } });
  try {
    await recordFunnelEvent(env, {
      courseId, event: "payment", dedupeKey: orderId, amount: expectedAmount,
    });
  } catch (error) {
    // The completed payment and course access must not depend on analytics.
    console.error("Verified payment analytics failed", error.message);
  }
  return { enrollmentId: `${studentId}_${courseId}`, status: "paid" };
};

// Guest receipts are bearer secrets. Only a verified Razorpay payment can
// turn one into course access; an email supplied at checkout grants no access.
const guestRoot = `projects/${FIREBASE_PROJECT_ID}/databases/(default)/documents/guestPurchases`;
const guestCodePattern = /^[a-f0-9]{64}$/;
const guestDocument = async (env, code) => {
  if (!guestCodePattern.test(code)) fail("Invalid purchase code.", 400);
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(code));
  const id = [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
  const token = await getGoogleAccessToken(env);
  const name = `${guestRoot}/${id}`;
  const response = await fetch(`${firestoreDocumentsUrl}/${name}`, {
    headers: { authorization: `Bearer ${token}` },
  });
  if (response.status === 404) return { name, token, document: null };
  if (!response.ok) fail("Unable to load the purchase. Please try again.", 503);
  return { name, token, document: await response.json() };
};

const guestCheckout = async (request, env, url) => {
  if (request.headers.get("origin") !== url.origin) fail("Invalid checkout origin.", 403);
  const body = await readBody(request);
  const courseId = String(body.courseId || "").trim();
  const email = String(body.email || "").trim().toLowerCase();
  const name = String(body.name || "").trim().slice(0, 120);
  if (!validCourseId(courseId) || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) {
    fail("Enter a valid course and email address.");
  }
  const existingCode = String(body.purchaseCode || "").trim();
  if (existingCode) {
    const existing = await guestDocument(env, existingCode);
    const fields = existing.document?.fields;
    if (fields?.courseId?.stringValue === courseId && fields?.email?.stringValue === email &&
        fields?.status?.stringValue === "pending") {
      const order = await razorpayRequest(env, `/orders/${encodeURIComponent(fields.orderId.stringValue)}`);
      if (order.status === "created" || order.status === "attempted") {
        return { keyId: getRazorpayCredentials(env).keyId, orderId: order.id,
          amount: order.amount, currency: CURRENCY, purchaseCode: existingCode };
      }
    }
  }
  const token = await getGoogleAccessToken(env);
  // This one-off practical class is a standalone paid session, not a catalogue LL.B. course.
  // All other guest checkouts must still reference a published Firestore course.
  if (courseId !== CONSUMER_CASE_CLASS_ID) {
    const courseResponse = await fetch(`${firestoreDocumentsUrl}/projects/${FIREBASE_PROJECT_ID}/databases/(default)/documents/courses/${courseId}`, {
      headers: { authorization: `Bearer ${token}` },
    });
    if (!courseResponse.ok) fail("This course is not available for checkout.", 404);
    const course = await courseResponse.json();
    if (course.fields?.status?.stringValue !== "published" || course.fields?.deleted?.booleanValue === true) {
      fail("This course is not available for checkout.", 404);
    }
  }
  const code = [...crypto.getRandomValues(new Uint8Array(32))]
    .map((byte) => byte.toString(16).padStart(2, "0")).join("");
  const guest = await guestDocument(env, code);
  const makeOrder = (amount) => razorpayRequest(env, "/orders", {
    method: "POST",
    body: JSON.stringify({ amount, currency: CURRENCY, receipt: `guest_${Date.now()}_${code.slice(0, 8)}`,
      notes: { guestId: guest.name.split("/").at(-1), courseId, purchaseType: "certification" } }),
  });
  const isConsumerCaseClass = courseId === CONSUMER_CASE_CLASS_ID;
  const quote = isConsumerCaseClass ? null : await coursePricing(env);
  const guestCourseFee = courseId === CRIMINAL_LAW_I_COURSE_ID ? CRIMINAL_LAW_I_FEE_PAISE : quote.amount;
  const order = await makeOrder(isConsumerCaseClass ? CONSUMER_CASE_CLASS_FEE_PAISE : guestCourseFee);
  const response = await fetch(`${firestoreDocumentsUrl}/${guest.name}?currentDocument.exists=false`, {
    method: "PATCH",
    headers: { authorization: `Bearer ${token}`, "content-type": "application/json" },
    body: JSON.stringify({ name: guest.name, fields: {
      courseId: { stringValue: courseId }, email: { stringValue: email },
      buyerName: { stringValue: name }, orderId: { stringValue: order.id },
      amount: { integerValue: String(order.amount) }, status: { stringValue: "pending" },
      createdAt: { timestampValue: new Date().toISOString() },
    } }),
  });
  if (!response.ok) {
    if (reserved) await releaseIntroOrder(env, order.id);
    fail("Unable to save checkout. Please try again.", 503);
  }
  return { keyId: getRazorpayCredentials(env).keyId, orderId: order.id,
    amount: order.amount, currency: CURRENCY, purchaseCode: code };
};

const guestVerify = async (request, env, url) => {
  if (request.headers.get("origin") !== url.origin) fail("Invalid checkout origin.", 403);
  const body = await readBody(request);
  const code = String(body.purchaseCode || "").trim();
  const { name, token, document } = await guestDocument(env, code);
  if (!document) fail("Purchase not found.", 404);
  const fields = document.fields;
  const orderId = fields.orderId?.stringValue;
  if (body.razorpayOrderId && body.razorpayOrderId !== orderId) {
    fail("Payment does not match this purchase.", 403);
  }
  const paymentId = String(body.razorpayPaymentId || "");
  if (paymentId) {
    const { keySecret } = getRazorpayCredentials(env);
    if (!/^pay_[a-zA-Z0-9]+$/.test(paymentId) || !keySecret ||
        !(await signaturesMatch(keySecret, `${orderId}|${paymentId}`,
          String(body.razorpaySignature || "")))) fail("Payment verification failed.", 403);
  }
  const [order, payment] = await Promise.all([
    razorpayRequest(env, `/orders/${encodeURIComponent(orderId)}`),
    paymentId ? razorpayRequest(env, `/payments/${encodeURIComponent(paymentId)}`) :
      razorpayRequest(env, `/orders/${encodeURIComponent(orderId)}/payments`),
  ]);
  const capturedPayment = paymentId ? payment : payment.items?.find((item) =>
    item.status === "captured" && item.order_id === orderId);
  const amount = Number(fields.amount?.integerValue);
  if (order.status !== "paid" || capturedPayment?.status !== "captured" ||
      capturedPayment.order_id !== orderId || capturedPayment.amount !== amount || order.amount !== amount ||
      capturedPayment.currency !== CURRENCY || order.currency !== CURRENCY ||
      order.notes?.guestId !== name.split("/").at(-1) || order.notes?.courseId !== fields.courseId?.stringValue ||
      !(fields.courseId?.stringValue === CONSUMER_CASE_CLASS_ID
        ? amount === CONSUMER_CASE_CLASS_FEE_PAISE
        : [COURSE_FEE_PAISE, LEGACY_INTRO_COURSE_FEE_PAISE, LEGACY_REGULAR_COURSE_FEE_PAISE].includes(amount))) {
    fail("Payment is not captured yet. Please try again shortly.", 409);
  }
  if (fields.status?.stringValue !== "paid") {
    if (fields.status?.stringValue !== "pending") fail("This purchase was already claimed.", 409);
    if (amount === LEGACY_INTRO_COURSE_FEE_PAISE) {
      const reservation = await fetch(`${firestoreDocumentsUrl}/${pricingReservations}/${orderId}`, {
        headers: { authorization: `Bearer ${token}` },
      });
      if (!reservation.ok || (await reservation.json()).fields?.studentId?.stringValue !==
          `guest_${name.split("/").at(-1)}`) fail("Introductory price reservation is missing.", 409);
    }
    const response = await fetch(`${firestoreDocumentsUrl}/${name}?updateMask.fieldPaths=status&updateMask.fieldPaths=paymentId&updateMask.fieldPaths=paidAt&currentDocument.updateTime=${encodeURIComponent(document.updateTime)}`, {
      method: "PATCH", headers: { authorization: `Bearer ${token}`, "content-type": "application/json" },
      body: JSON.stringify({ name, fields: {
        status: { stringValue: "paid" }, paymentId: { stringValue: capturedPayment.id },
        paidAt: { timestampValue: new Date().toISOString() },
      } }),
    });
    if (!response.ok) fail("Payment captured. Please use your purchase code to recover access.", 409);
    try { await recordFunnelEvent(env, { courseId: fields.courseId.stringValue,
      event: "payment", dedupeKey: orderId, amount }); } catch (error) {
      console.error("Guest payment analytics failed", error.message);
    }
  }
  return { status: "paid", courseId: fields.courseId.stringValue };
};

const claimGuestRecord = async (env, user, { name, token, document }) => {
  const fields = document?.fields;
  if (!fields) fail("Purchase not found.", 404);
  const courseId = fields.courseId?.stringValue;
  if (fields.status?.stringValue === "claimed" && fields.claimedBy?.stringValue === user.sub) {
    return { courseId, status: "claimed" };
  }
  if (fields.status?.stringValue !== "paid") fail("This purchase is not ready to claim.", 409);
  const enrollmentName = `projects/${FIREBASE_PROJECT_ID}/databases/(default)/documents/studentEnrollments/${user.sub}_${courseId}`;
  const existingResponse = await fetch(`${firestoreDocumentsUrl}/${enrollmentName}`, {
    headers: { authorization: `Bearer ${token}` },
  });
  if (!existingResponse.ok && existingResponse.status !== 404) fail("Unable to check course access.", 503);
  const existing = existingResponse.ok ? await existingResponse.json() : null;
  if (existing?.fields?.certification?.mapValue?.fields?.payment?.mapValue?.fields?.status?.stringValue === "paid") {
    fail("This account already owns this course. Contact support with your purchase code.", 409);
  }
  const now = new Date().toISOString();
  const amount = Number(fields.amount.integerValue);
  const enrollmentFields = structuredClone(existing?.fields || {});
  Object.assign(enrollmentFields, {
    studentId: { stringValue: user.sub }, courseId: { stringValue: courseId },
    deleted: { booleanValue: false }, status: { stringValue: "active" },
    accessType: { stringValue: "certification" }, updatedAt: { timestampValue: now },
    updatedBy: { stringValue: "guest-claim" },
    ...(!existing ? { enrolledAt: { timestampValue: now }, createdAt: { timestampValue: now },
      createdBy: { stringValue: "guest-claim" } } : {}),
  });
  setFirestoreValue(enrollmentFields, "certification.status", { stringValue: "active" });
  setFirestoreValue(enrollmentFields, "certification.activatedAt", { timestampValue: now });
  setFirestoreValue(enrollmentFields, "certification.fee", { integerValue: String(amount / 100) });
  setFirestoreValue(enrollmentFields, "certification.payment.status", { stringValue: "paid" });
  setFirestoreValue(enrollmentFields, "certification.payment.amount", { integerValue: String(amount) });
  setFirestoreValue(enrollmentFields, "certification.payment.provider", { stringValue: "razorpay" });
  setFirestoreValue(enrollmentFields, "certification.payment.paymentId", fields.paymentId);
  setFirestoreValue(enrollmentFields, "certification.payment.reference", fields.orderId);
  setFirestoreValue(enrollmentFields, "certification.payment.paidAt", fields.paidAt);
  setFirestoreValue(enrollmentFields, "certification.access.pdfDownload", { booleanValue: true });
  setFirestoreValue(enrollmentFields, "certification.access.mockTests", { booleanValue: true });
  setFirestoreValue(enrollmentFields, "certification.access.finalExam", { booleanValue: false });
  setFirestoreValue(enrollmentFields, "certification.mockTests.test1.status", { stringValue: "available" });
  const response = await fetch(`${firestoreDocumentsUrl}/projects/${FIREBASE_PROJECT_ID}/databases/(default)/documents:commit`, {
    method: "POST", headers: { authorization: `Bearer ${token}`, "content-type": "application/json" },
    body: JSON.stringify({ writes: [
      { update: { name: enrollmentName, fields: enrollmentFields },
        currentDocument: existing ? { updateTime: existing.updateTime } : { exists: false } },
      { update: { name, fields: { status: { stringValue: "claimed" },
        claimedBy: { stringValue: user.sub }, claimedAt: { timestampValue: now } } },
        updateMask: { fieldPaths: ["status", "claimedBy", "claimedAt"] },
        currentDocument: { updateTime: document.updateTime } },
    ] }),
  });
  if (!response.ok) fail("Unable to claim this purchase. Please try again.", 409);
  return { courseId, status: "claimed" };
};

const claimGuestPurchase = async (request, env, url) => {
  if (request.headers.get("origin") !== url.origin) fail("Invalid claim origin.", 403);
  const user = await verifyFirebaseUser(request);
  if (!user.email || user.email_verified !== true) fail("Sign in with a verified email to claim your course.", 403);
  const { purchaseCode } = await readBody(request);
  return claimGuestRecord(env, user, await guestDocument(env, String(purchaseCode || "").trim()));
};

const claimGuestPurchasesByEmail = async (request, env, url) => {
  if (request.headers.get("origin") !== url.origin) fail("Invalid claim origin.", 403);
  const user = await verifyFirebaseUser(request);
  if (!user.email || user.email_verified !== true) fail("Sign in with a verified email to find your purchases.", 403);
  await readBody(request);
  const token = await getGoogleAccessToken(env);
  const response = await fetch(`${firestoreDocumentsUrl}/projects/${FIREBASE_PROJECT_ID}/databases/(default)/documents:runQuery`, {
    method: "POST", headers: { authorization: `Bearer ${token}`, "content-type": "application/json" },
    body: JSON.stringify({ structuredQuery: {
      from: [{ collectionId: "guestPurchases" }],
      where: { fieldFilter: { field: { fieldPath: "email" }, op: "EQUAL",
        value: { stringValue: user.email.toLowerCase() } } },
      limit: 100,
    } }),
  });
  if (!response.ok) fail("Unable to find purchases for this email.", 503);
  const rows = await response.json();
  const claimed = [];
  for (const row of rows) {
    const document = row.document;
    if (!document || document.fields?.status?.stringValue !== "paid") continue;
    try {
      const result = await claimGuestRecord(env, user, { name: document.name, token, document });
      claimed.push(result.courseId);
    } catch (error) {
      // One duplicate purchase must not prevent other paid courses from being claimed.
      console.error("Unable to claim paid guest purchase", error.message);
    }
  }
  return { claimed };
};

const handleApi = async (request, env, url) => {
  if (url.pathname === "/api/health") {
    if (request.method !== "GET") fail("Method not allowed.", 405);
    const { keyId, keySecret } = getRazorpayCredentials(env);
    return {
      ok: true,
      service: "nagariksuraksha",
      runtime: "cloudflare-worker",
      configuration: {
        razorpay: Boolean(keyId && keySecret),
        firebaseAdmin: Boolean(getFirebaseServiceAccountJson(env)),
      },
      features: { liveClasses: true },
    };
  }
  if (url.pathname === "/api/razorpay/create-order") return createOrder(request, env);
  if (url.pathname === "/api/razorpay/verify-payment") return verifyPayment(request, env);
  if (url.pathname === "/api/guest/create-order") return guestCheckout(request, env, url);
  if (url.pathname === "/api/guest/verify-payment") return guestVerify(request, env, url);
  if (url.pathname === "/api/guest/claim") return claimGuestPurchase(request, env, url);
  if (url.pathname === "/api/guest/claim-email") return claimGuestPurchasesByEmail(request, env, url);
  if (url.pathname === "/api/course-pricing") {
    if (request.method !== "GET") fail("Method not allowed.", 405);
    return coursePricing(env);
  }
  if (url.pathname === "/api/funnel/event") return handleFunnelEvent(request, env, url);
  if (url.pathname === "/api/admin/funnel") return getFunnelReport(request, env);
  if (url.pathname === "/api/live-classes") return getLiveSessions(request, env, url);
  fail("API endpoint not found.", 404);
};

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/courses/constitutional-law") {
      return new Response(
        "<!doctype html><html><head><meta charset=\"utf-8\"><meta name=\"robots\" content=\"noindex,nofollow\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\"><title>Page unavailable | Sanhita360</title></head><body><main><h1>This course page is no longer available.</h1><p>Explore current courses on Sanhita360 Legal Study.</p><a href=\"/legal-study\">View Legal Study</a></main></body></html>",
        { status: 410, headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" } },
      );
    }
    const courseSocialCards = {
      "/share/environmental-law-course-card-v1": {
        path: "/courses/environmental-law",
        image: "/images/courses/Environmental-Law.jpeg?v=20261223",
        title: "Environmental Law Course | Sanhita360",
        description: "Study environmental law, including environmental principles, pollution control, biodiversity, sustainable development and environmental protection in India.",
        alt: "Environmental Law course — Sanhita360",
      },
      "/share/criminal-law-i-bns-course-card-v1": {
        path: "/courses/criminal-law-i-transitioning-from-ipc-to-bns",
        image: "/images/courses/Criminal%20Law%20I-Transitioning%20from%20IPC%20to%20BNS.jpeg?v=20261223",
        title: "Criminal Law I: Transitioning from IPC to BNS | Sanhita360",
        description: "Study the transition from the Indian Penal Code to the Bharatiya Nyaya Sanhita, 2023, with structured criminal law learning materials at Sanhita360.",
        alt: "Criminal Law I — Transitioning from IPC to BNS course — Sanhita360",
      },
    };
    const courseSocialCard = courseSocialCards[url.pathname];
    if (courseSocialCard) {
      const canonicalUrl = `${url.origin}${courseSocialCard.path}`;
      const imageUrl = `${url.origin}${courseSocialCard.image}`;
      const { title, description, alt } = courseSocialCard;
      const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title>
<meta name="description" content="${description}">
<link rel="canonical" href="${canonicalUrl}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Sanhita360">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:url" content="${canonicalUrl}">
<meta property="og:image" content="${imageUrl}">
<meta property="og:image:secure_url" content="${imageUrl}">
<meta property="og:image:type" content="image/jpeg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="675">
<meta property="og:image:alt" content="${alt}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${title}">
<meta name="twitter:description" content="${description}">
<meta name="twitter:image" content="${imageUrl}">
<meta http-equiv="refresh" content="1;url=${canonicalUrl}">
</head>
<body><p>Opening <a href="${canonicalUrl}">${title}</a>…</p></body>
</html>`;
      return new Response(html, { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "public, max-age=300, s-maxage=300", "x-robots-tag": "noindex" } });
    }

    // Dedicated X/Open Graph preview URL for the Rohtak courier-delay case study.
    // A unique path bypasses stale preview metadata cached against the canonical article URL.
    if (url.pathname === "/share/rohtak-courier-delayed-canada-card-v1") {
      const canonicalUrl = `${url.origin}/case-studies/rohtak-courier-delayed-canada-shipment-58400`;
      const imageUrl = `${url.origin}/images/case-study/10-kg-desi-ghee-laddus.jpeg?v=20261225-xcard-v2`;
      const title = "10 Kg Desi Ghee Laddus Reach Canada After 28 Days: Courier Firm Ordered to Pay ₹58,400 | Sanhita360";
      const description = "Rohtak District Consumer Commission reportedly directs Brand House to pay ₹58,400 after a Canada-bound parcel arrived in 28 days instead of the promised 10–12 days. 9% interest applies to ₹48,400.";
      const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title>
<meta name="description" content="${description}">
<link rel="canonical" href="${canonicalUrl}">
<meta property="og:type" content="article">
<meta property="og:site_name" content="Sanhita360">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:url" content="${canonicalUrl}">
<meta property="og:image" content="${imageUrl}">
<meta property="og:image:url" content="${imageUrl}">
<meta property="og:image:secure_url" content="${imageUrl}">
<meta property="og:image:type" content="image/jpeg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="675">
<meta property="og:image:alt" content="10 kg desi ghee laddus sent to Canada in a delayed courier shipment">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${title}">
<meta name="twitter:description" content="${description}">
<meta name="twitter:image" content="${imageUrl}">
<meta name="twitter:image:alt" content="10 kg desi ghee laddus sent to Canada in a delayed courier shipment">
<meta http-equiv="refresh" content="1;url=${canonicalUrl}">
</head>
<body><p>Opening <a href="${canonicalUrl}">${title}</a>…</p></body>
</html>`;
      return new Response(html, {
        headers: {
          "content-type": "text/html; charset=utf-8",
          "cache-control": "public, max-age=60, s-maxage=60",
          "x-robots-tag": "noindex",
        },
      });
    }

    const publicInternationalLawPath = "/courses/public-international-law";
    const publicInternationalLawSharePath = "/share/public-international-law-card-v1";
    if (url.pathname === publicInternationalLawSharePath) {
      const canonicalUrl = `${url.origin}${publicInternationalLawPath}`;
      const imageUrl = `${url.origin}/images/courses/public-international-law.jpeg?v=20261223`;
      const title = "Public International Law Course | Sanhita360";
      const description = "Study public international law through eight structured units covering sources, States, jurisdiction, treaties, dispute settlement and the United Nations.";
      const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title>
<meta name="description" content="${description}">
<link rel="canonical" href="${canonicalUrl}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Sanhita360">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:url" content="${canonicalUrl}">
<meta property="og:image" content="${imageUrl}">
<meta property="og:image:secure_url" content="${imageUrl}">
<meta property="og:image:type" content="image/jpeg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="675">
<meta property="og:image:alt" content="Public International Law course — Sanhita360">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${title}">
<meta name="twitter:description" content="${description}">
<meta name="twitter:image" content="${imageUrl}">
<meta http-equiv="refresh" content="1;url=${canonicalUrl}">
</head>
<body><p>Opening <a href="${canonicalUrl}">Sanhita360: Public International Law</a>…</p></body>
</html>`;
      return new Response(html, { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "public, max-age=300, s-maxage=300", "x-robots-tag": "noindex" } });
    }

    const frozenAccountPath = "/legal-remedies/bank-account-frozen-what-to-do-bnss";
    const frozenAccountSharePath = "/share/bank-account-frozen-bnss-card-v1";
    if (url.pathname === frozenAccountSharePath) {
      const canonicalUrl = `${url.origin}${frozenAccountPath}`;
      const imageUrl = `${url.origin}/images/Legal%20Remedies/frozen-bank-account.jpeg?v=20261223`;
      const title = "Bank Account Frozen? What to Do and Legal Remedies Under the BNSS, 2023 | Sanhita360";
      const description = "Understand the BNSS provisions on police seizure, attachment, production of records and court procedure when a bank account is frozen during an investigation.";
      const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title>
<meta name="description" content="${description}">
<link rel="canonical" href="${canonicalUrl}">
<meta property="og:type" content="article">
<meta property="og:site_name" content="Sanhita360">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:url" content="${canonicalUrl}">
<meta property="og:image" content="${imageUrl}">
<meta property="og:image:secure_url" content="${imageUrl}">
<meta property="og:image:type" content="image/jpeg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="675">
<meta property="og:image:alt" content="Bank account frozen — legal remedies under BNSS, 2023">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${title}">
<meta name="twitter:description" content="${description}">
<meta name="twitter:image" content="${imageUrl}">
<meta http-equiv="refresh" content="1;url=${canonicalUrl}">
</head>
<body><p>Opening <a href="${canonicalUrl}">Sanhita360: Bank Account Frozen? Legal Remedies</a>…</p></body>
</html>`;
      return new Response(html, { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "public, max-age=300, s-maxage=300", "x-robots-tag": "noindex" } });
    }

    const bailArticlePath = "/legal-remedies/bail-application-after-fir-bnss";
    const bailArticleSharePath = "/share/bail-application-after-fir-bnss-card-v1";
    if (url.pathname === bailArticleSharePath) {
      const canonicalUrl = `${url.origin}${bailArticlePath}`;
      const imageUrl = `${url.origin}/images/Legal%20Remedies/bail%20application%20after%20an%20FIR.jpeg?v=20261223`;
      const title = "Bail Application After an FIR: Relevant Sections and Procedure Under the BNSS, 2023 | Sanhita360";
      const description = "Understand the statutory provisions on arrest and bail after an FIR under the Bharatiya Nagarik Suraksha Sanhita, 2023, including regular bail, anticipatory bail and default bail.";
      const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title>
<meta name="description" content="${description}">
<link rel="canonical" href="${canonicalUrl}">
<meta property="og:type" content="article">
<meta property="og:site_name" content="Sanhita360">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:url" content="${canonicalUrl}">
<meta property="og:image" content="${imageUrl}">
<meta property="og:image:secure_url" content="${imageUrl}">
<meta property="og:image:type" content="image/jpeg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="675">
<meta property="og:image:alt" content="Bail application after an FIR under the BNSS, 2023 — Sanhita360">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${title}">
<meta name="twitter:description" content="${description}">
<meta name="twitter:image" content="${imageUrl}">
<meta http-equiv="refresh" content="1;url=${canonicalUrl}">
</head>
<body><p>Opening <a href="${canonicalUrl}">Sanhita360: Bail Application After an FIR</a>…</p></body>
</html>`;
      return new Response(html, { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "public, max-age=300, s-maxage=300", "x-robots-tag": "noindex" } });
    }

    const consumerClassPath = "/online-classes/draft-and-file-consumer-case";
    const consumerClassSharePath = "/share/consumer-case-class-card-v4";
    const userAgent = request.headers.get("user-agent") || "";
    const isSocialCrawler = /Twitterbot|facebookexternalhit|Facebot|LinkedInBot|Slackbot/i.test(userAgent);

    // Give social crawlers a standalone HTML document rather than the SPA shell.
    // This avoids X selecting the generic homepage metadata for this route.
    if (
      url.pathname === consumerClassSharePath ||
      ((url.pathname === consumerClassPath || url.pathname === `${consumerClassPath}/`) && isSocialCrawler)
    ) {
      const canonicalUrl = `${url.origin}${consumerClassPath}`;
      const imageUrl = `${url.origin}/images/online-classes/how-to-file-a-case-in-consumer-forum-50kb.jpeg?v=20261223`;
      const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>How to Draft and File a Consumer Case | Sanhita360 Online Class</title>
<meta name="description" content="Learn how to draft and file a consumer complaint in India. Explore the practical Sanhita360 online class.">
<link rel="canonical" href="${canonicalUrl}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Sanhita360">
<meta property="og:title" content="How to Draft and File a Consumer Case | Sanhita360 Online Class">
<meta property="og:description" content="Learn how to draft and file a consumer complaint in India. Explore the practical Sanhita360 online class.">
<meta property="og:url" content="${canonicalUrl}">
<meta property="og:image" content="${imageUrl}">
<meta property="og:image:secure_url" content="${imageUrl}">
<meta property="og:image:type" content="image/jpeg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="675">
<meta property="og:image:alt" content="Sanhita360 online class: Draft and File a Consumer Case">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="How to Draft and File a Consumer Case | Sanhita360 Online Class">
<meta name="twitter:description" content="Learn how to draft and file a consumer complaint in India. Explore the practical Sanhita360 online class.">
<meta name="twitter:image" content="${imageUrl}">
<meta http-equiv="refresh" content="1;url=${canonicalUrl}">
</head>
<body><p>Opening <a href="${canonicalUrl}">Sanhita360: Draft and File a Consumer Case</a>…</p></body>
</html>`;
      return new Response(html, {
        headers: {
          "content-type": "text/html; charset=utf-8",
          "cache-control": "public, max-age=300, s-maxage=300",
          "x-robots-tag": "noindex",
        },
      });
    }
    if (url.pathname.startsWith("/api/")) {
      try {
        if (["/api/legal-remedies/likes", "/api/legal-updates/likes", "/api/law-courses/likes"].includes(url.pathname)) {
          return await handleLegalLikes(request, env, url);
        }
        const result = await handleApi(request, env, url);
        return result instanceof Response ? result : json(result);
      } catch (error) {
        console.error("API request failed", url.pathname, error.message);
        return json(
          { error: error.message || "Unexpected payment service error." },
          { status: Number(error.status) || 500 },
        );
      }
    }
    const legacyLegalPath = url.pathname.match(/^\/legal-updates\/([^/]+)\/?$/);
    if (legacyLegalPath && Object.hasOwn(LEGAL_UPDATE_SOCIAL_META, `/legal-remedies/${legacyLegalPath[1]}`)) {
      url.pathname = `/legal-remedies/${legacyLegalPath[1]}`;
      return Response.redirect(url.toString(), 301);
    }
    if (/^\/llb-courses\/?$/.test(url.pathname)) {
      url.pathname = "/law-courses";
      return Response.redirect(url.toString(), 301);
    }
    if (url.pathname === "/sitemap.xml") {
      try {
        return await courseSitemap(request, env);
      } catch (error) {
        console.error("Unable to extend course sitemap", error.message);
        return env.ASSETS.fetch(request);
      }
    }
    const assetResponse = await env.ASSETS.fetch(request);

    // Dedicated X/Open Graph preview for the consumer-case drafting class.
    // Keep this exact route ahead of the generic public-page fallback.
    if (
      url.pathname.replace(/\/$/, "") === "/online-classes/draft-and-file-consumer-case" &&
      assetResponse.headers.get("content-type")?.includes("text/html")
    ) {
      const canonicalUrl = `${url.origin}/online-classes/draft-and-file-consumer-case`;
      const socialUrl = `${canonicalUrl}?share=consumer-class-preview-v3`;
      return rewriteCourseSocialMetadata(
        assetResponse,
        {
          title: "How to Draft and File a Consumer Case | Sanhita360 Online Class",
          description: "Learn how to draft and file a consumer complaint in India. Explore the practical Sanhita360 online class.",
          image: `${url.origin}/images/online-classes/how-to-file-a-case-in-consumer-forum-50kb.jpeg?v=20261223`,
          imageWidth: 1200,
          imageHeight: 675,
        },
        canonicalUrl,
        socialUrl,
      );
    }
    if (
      /^\/?$/.test(url.pathname) &&
      assetResponse.headers.get("content-type")?.includes("text/html")
    ) {
      return rewriteCourseSocialMetadata(
        assetResponse,
        {
          title: "LL.B Courses, Law Notes & Study Materials in India | Sanhita360",
          description: "Learn law with Sanhita360. Explore online LL.B courses, chapter-wise law notes, case references, study materials and mock tests for law students in India.",
        },
        "https://www.sanhita360.com/",
        "https://www.sanhita360.com/",
      );
    }

    const qaSlug = /^\/qa\/([a-z0-9-]+)\/?$/.exec(url.pathname)?.[1];
    const qaArticle = qaSlug && QA_ARTICLES.find((article) => article.slug === qaSlug);
    if (qaArticle && assetResponse.headers.get("content-type")?.includes("text/html")) {
      const canonicalUrl = `${url.origin}/qa/${qaArticle.slug}`;
      return rewriteCourseSocialMetadata(assetResponse, {
        title: `${qaArticle.title} | Sanhita360`,
        description: qaArticle.answer,
        image: `${url.origin}${qaArticle.image}`,
        imageWidth: 1200,
        imageHeight: 675,
      }, canonicalUrl, url.searchParams.has("share") ? `${canonicalUrl}?share=qa-card-v2` : canonicalUrl);
    }


    if (
      /^\/(?:live-online-classes|share\/live-online-classes-card-v3)\/?$/.test(url.pathname) &&
      assetResponse.headers.get("content-type")?.includes("text/html")
    ) {
      const canonicalUrl = `${url.origin}/live-online-classes`;
      const socialUrl = url.pathname.startsWith("/share/")
        ? `${url.origin}${url.pathname}`
        : canonicalUrl;

      return rewriteCourseSocialMetadata(
        assetResponse,
        {
          title: "Live Online Law Classes | Sanhita360",
          description: "Join approximately eight chapter-wise, 45-minute interactive online law classes. Ask questions live and strengthen your legal studies.",
          image: `${url.origin}/live-online-classes-og.jpg`,
          imageWidth: 1200,
          imageHeight: 675,
        },
        canonicalUrl,
        socialUrl,
      );
    }

    if (url.pathname.replace(/\/$/, "") === "/services/consumer-protection" && assetResponse.headers.get("content-type")?.includes("text/html")) {
      const canonicalUrl = `${url.origin}/services/consumer-protection`;
      const shareVersion = url.searchParams.get("share");
      const socialUrl = shareVersion
        ? `${canonicalUrl}?share=${encodeURIComponent(shareVersion)}`
        : canonicalUrl;
      return rewriteCourseSocialMetadata(assetResponse, {
        title: "Consumer Protection & Consumer Dispute Legal Services | Sanhita360",
        description: "Legal guidance for defective goods, online shopping disputes, denied refunds, deficiency in services, unfair trade practices and consumer complaints under the Consumer Protection Act, 2019.",
        image: `${url.origin}/images/Legal-services/consumer-protection.png?v=20261218`,
        imageWidth: 1200,
        imageHeight: 675,
      }, canonicalUrl, socialUrl);
    }

    if (url.pathname.replace(/\/$/, "") === "/services/property-registration" && assetResponse.headers.get("content-type")?.includes("text/html")) {
      return rewriteCourseSocialMetadata(assetResponse, {
        title: "Property Search, Sale Agreement & Registration Support in Kolkata | Sanhita360",
        description: "We help buyers verify property documents, prepare the Agreement for Sale, complete property registration and coordinate mutation in Kolkata and across serviceable areas of West Bengal.",
        image: `${url.origin}/property-document-support-sanhita360.jpg`,
        imageWidth: 1672,
        imageHeight: 941,
      }, `${url.origin}/services/property-registration`, `${url.origin}/services/property-registration`);
    }

    if (
      /^\/(?:law-courses|share\/certificate-courses-card-v3)\/?$/.test(url.pathname) &&
      assetResponse.headers.get("content-type")?.includes("text/html")
    ) {
      const canonicalUrl = `${url.origin}/law-courses`;
      const socialUrl = url.pathname.startsWith("/share/")
        ? `${url.origin}${url.pathname}`
        : canonicalUrl;

      let priceDescription = "";
      try {
        const quote = await coursePricing(env);
        priceDescription = ` Current course enrollment price: ₹${quote.amount / 100}.`;
      } catch (error) {
        console.error("Unable to add current catalogue price metadata", error.message);
      }
      return rewriteCourseSocialMetadata(
        assetResponse,
        {
          title: "Online Law Courses & LL.B Study Materials | Sanhita360",
          description: `Explore online law courses for LL.B students in India, with chapter-wise lessons, law notes, case references and mock tests. Start with free introductory lessons.${priceDescription}`,
          image: `${url.origin}/certificate-courses-hero.jpg`,
          imageWidth: 1200,
          imageHeight: 675,
        },
        canonicalUrl,
        socialUrl,
      );
    }

    const legalUpdatePath = url.pathname.replace(/\/$/, "");
    const legalUpdateMeta = LEGAL_UPDATE_SOCIAL_META[legalUpdatePath];
    if (
      legalUpdateMeta &&
      assetResponse.headers.get("content-type")?.includes("text/html")
    ) {
      const canonicalUrl = `${url.origin}${legalUpdatePath}`;
      const shareVersion = url.searchParams.get("share");
      const socialUrl = shareVersion
        ? `${canonicalUrl}?share=${encodeURIComponent(shareVersion)}`
        : legalUpdatePath === "/online-classes/draft-and-file-consumer-case"
          ? `${canonicalUrl}?share=consumer-class-card-v2`
          : canonicalUrl;

      return rewriteCourseSocialMetadata(
        assetResponse,
        {
          ...legalUpdateMeta,
          image: new URL(legalUpdateMeta.image, url.origin).href,
          imageWidth: 1200,
          imageHeight: 675,
        },
        canonicalUrl,
        socialUrl,
      );
    }

    if (
      url.pathname.replace(/\/$/, "") === "/about" &&
      assetResponse.headers.get("content-type")?.includes("text/html")
    ) {
      const canonicalUrl = `${url.origin}/about`;
      const shareVersion = url.searchParams.get("share");
      const socialUrl = shareVersion
        ? `${canonicalUrl}?share=${encodeURIComponent(shareVersion)}`
        : canonicalUrl;
      const metadata = STATIC_PAGE_SOCIAL_META["/about"];
      return rewriteCourseSocialMetadata(
        assetResponse,
        { ...metadata, image: new URL(metadata.image, url.origin).href },
        canonicalUrl,
        socialUrl,
      );
    }

    const courseMatch = url.pathname.match(/^\/courses\/([^/]+)\/?$/);
    if (
      courseMatch &&
      assetResponse.headers.get("content-type")?.includes("text/html")
    ) {
      try {
        const slug = decodeURIComponent(courseMatch[1]).trim().toLowerCase();
        const canonicalUrl = `${url.origin}/courses/${encodeURIComponent(slug)}`;
        const shareVersion = url.searchParams.get("share");
        const socialUrl = shareVersion
          ? `${canonicalUrl}?share=${encodeURIComponent(shareVersion)}`
          : canonicalUrl;
        const [metadataResult, pricingResult] = await Promise.allSettled([
          loadCourseSocialMeta(env, slug), coursePricing(env),
        ]);
        let metadata = metadataResult.status === "fulfilled" ? metadataResult.value : null;
        const courseSocialImage = COURSE_SOCIAL_IMAGE_BY_SLUG[slug];
        if (courseSocialImage) {
          metadata = {
            ...(metadata || {}),
            image: courseSocialImage,
            imageWidth: 1200,
            imageHeight: 675,
          };
        }
        if (slug === "criminal-law-i-transitioning-from-ipc-to-bns") {
          metadata = {
            ...metadata,
            title: "IPC to BNS Notes & Criminal Law Course | Sanhita360",
            description: "Study Criminal Law I for LL.B with 26 chapters comparing IPC 1860 and BNS 2023, plus section-wise notes, offence elements, illustrations and exam-focused revision.",
          };
        }
        if (slug === "constitutional-law") {
          metadata = {
            ...metadata,
            title: "Indian Constitutional Law Notes & Cases | LL.B Course | Sanhita360",
            description: "Prepare for LL.B Constitutional Law with clear notes on fundamental rights, Article 14, Article 19, Article 21, DPSP, writs, federalism and landmark constitutional cases.",
          };
        }
        if (slug === "law-of-torts") {
          metadata = {
            ...metadata,
            title: "Law of Torts Notes & Cases | LL.B Course | Sanhita360",
            description: "Study Law of Torts for LL.B with notes on negligence, nuisance, defamation, strict and absolute liability, damages, consumer law and motor accident claims.",
          };
        }
        const price = pricingResult.status === "fulfilled" ? pricingResult.value.amount : null;
        if (metadata) {
          return rewriteCourseSocialMetadata(
            assetResponse,
            { ...metadata, coursePricePaise: price },
            canonicalUrl,
            socialUrl,
          );
        }
      } catch (error) {
        console.error("Unable to prepare course social preview", error.message);
      }
    }

    const postMatch = url.pathname.match(/^\/posts\/([^/]+)\/?$/);
    if (
      postMatch &&
      assetResponse.headers.get("content-type")?.includes("text/html")
    ) {
      try {
        const slug = decodeURIComponent(postMatch[1]).trim();
        const canonicalUrl = `${url.origin}/posts/${encodeURIComponent(slug)}`;
        const shareVersion = url.searchParams.get("share");
        const socialUrl = shareVersion
          ? `${canonicalUrl}?share=${encodeURIComponent(shareVersion)}`
          : canonicalUrl;
        const bundledMetadata = BUNDLED_POST_SOCIAL_META[slug];
        let metadata;
        try {
          metadata = await loadPostSocialMeta(env, slug);
        } catch (error) {
          console.error("Unable to load post social metadata", slug, error.message);
        }
        metadata ||= bundledMetadata;
        if (metadata && !metadata.image && bundledMetadata) {
          metadata = { ...metadata, image: bundledMetadata.image };
        }
        if (metadata) {
          return rewriteCourseSocialMetadata(
            assetResponse,
            { ...metadata, image: metadata.image ? new URL(metadata.image, url.origin).href : "" },
            canonicalUrl,
            socialUrl,
          );
        }
      } catch (error) {
        console.error("Unable to prepare post social preview", error.message);
      }
    }

    // SPA pages otherwise return the generic index.html metadata to X and
    // other crawlers. Provide a deterministic page title and a crawlable
    // branded image for every remaining public HTML route.
    if (assetResponse.headers.get("content-type")?.includes("text/html") &&
        !/^\/(?:admin|student|login|register|auth)(?:\/|$)/.test(url.pathname)) {
      const routeTitle = url.pathname.split("/").filter(Boolean)
        .map((part) => decodeURIComponent(part).replace(/[-_]+/g, " "))
        .map((part) => part.replace(/\b\w/g, (letter) => letter.toUpperCase()))
        .join(" · ") || "Sanhita360";
      const canonicalUrl = `${url.origin}${url.pathname}`;
      return rewriteCourseSocialMetadata(
        assetResponse,
        {
          title: `${routeTitle} | Sanhita360`,
          description: "Explore legal awareness, Indian law resources, case studies and structured LL.B learning on Sanhita360.",
          image: `${url.origin}/sanhita360-og.jpg?v=20261231`,
          imageWidth: 1200,
          imageHeight: 675,
        },
        canonicalUrl,
        url.searchParams.has("share") ? `${canonicalUrl}?share=${encodeURIComponent(url.searchParams.get("share"))}` : canonicalUrl,
      );
    }

    return assetResponse;
  },
};
