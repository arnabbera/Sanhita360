import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FaArrowLeft, FaBookOpen, FaCheckCircle, FaCreditCard, FaLock, FaShieldAlt } from "react-icons/fa";
import Header from "../../../home/components/Header";
import Footer from "../../../home/components/Footer";
import SEO from "../../../../shared/seo/SEO";
import { claimGuestCoursePurchase, claimGuestCoursePurchasesByEmail, payForGuestCourse } from "../../../../services/razorpayPaymentService";
import { useAuth } from "../../../../hooks/useAuth";
import { getStudentEnrollments, hasPaidCourseAccess } from "../../../../services/studentEnrollmentService";

const COURSE_ID = "practical-legal-drafting";
const COURSE_TITLE = "Practical Legal Drafting: Notices, Applications and Affidavits";
const topics = [
  ["Drafting clear legal notices", "Identify the client’s position, relevant facts, legal issues, relief sought and the correct recipient before preparing a legal notice."],
  ["Preparing applications and affidavits", "Structure applications and affidavits with clear facts, appropriate grounds, verification and supporting documents."],
  ["Organising annexures and supporting documents", "Arrange annexures, supporting records and references in a logical, properly indexed sequence."],
  ["Drafting practice and document review", "Practise drafting, review documents for clarity and consistency, and correct common formatting and drafting errors."],
  ["Common drafting errors and final checklist", "Use a final checklist to review completeness, accuracy, language, dates, names and supporting documents."],
];

export default function PracticalLegalDraftingClassPage() {
  const { firebaseUser, profile, signIn, loading: authLoading } = useAuth();
  const [paying, setPaying] = useState(false);
  const [signingIn, setSigningIn] = useState(false);
  const [error, setError] = useState("");
  const [purchaseCode, setPurchaseCode] = useState("");
  const [enrollmentComplete, setEnrollmentComplete] = useState(false);
  const [copied, setCopied] = useState(false);
  const [alreadyEnrolled, setAlreadyEnrolled] = useState(false);
  const [checkingEnrollment, setCheckingEnrollment] = useState(true);
  const [enrollmentCheckFailed, setEnrollmentCheckFailed] = useState(false);

  useEffect(() => {
    let active = true;
    const checkExistingEnrollment = async () => {
      setAlreadyEnrolled(false);
    setEnrollmentCheckFailed(false);
    if (!firebaseUser?.uid) {
        if (active) setCheckingEnrollment(false);
        return;
      }
      try {
        // Recover a previously paid guest checkout using the verified Google email
        // before deciding whether this account still needs to pay.
        await claimGuestCoursePurchasesByEmail();
        const records = await getStudentEnrollments(firebaseUser.uid);
        const paid = (Array.isArray(records) ? records : []).some(
          (record) => record?.courseId === COURSE_ID && hasPaidCourseAccess(record),
        );
        if (active) setAlreadyEnrolled(paid);
      } catch (lookupError) {
        console.error("Unable to check existing legal drafting class enrolment:", lookupError);
        if (active) setEnrollmentCheckFailed(true);
      } finally {
        if (active) setCheckingEnrollment(false);
      }
    };
    setCheckingEnrollment(true);
    checkExistingEnrollment();
    return () => { active = false; };
  }, [firebaseUser?.uid]);

  const handleGoogleSignIn = async () => {
    setSigningIn(true);
    setError("");
    try {
      await signIn();
    } catch (signInError) {
      setError(signInError?.message || "Google sign-in failed. Please try again.");
    } finally {
      setSigningIn(false);
    }
  };

  const handlePayment = async () => {
    if (!firebaseUser || paying || purchaseCode || alreadyEnrolled) return;
    setPaying(true);
    setError("");
    try {
      const result = await payForGuestCourse({
        courseId: COURSE_ID,
        courseTitle: COURSE_TITLE,
        name: firebaseUser.displayName || profile?.displayName || "Sanhita360 Student",
        email: firebaseUser.email,
      });
      setPurchaseCode(result.purchaseCode || "");
      await claimGuestCoursePurchase(result.purchaseCode);
      setEnrollmentComplete(true);
    } catch (paymentError) {
      setError(paymentError?.message || "Payment/enrolment could not be completed. Please retry.");
    } finally {
      setPaying(false);
    }
  };

  const handleClaim = async () => {
    if (!firebaseUser || !purchaseCode || enrollmentComplete || paying) return;
    setPaying(true);
    setError("");
    try {
      await claimGuestCoursePurchase(purchaseCode);
      setEnrollmentComplete(true);
    } catch (claimError) {
      setError(claimError?.message || "Unable to attach this payment to your Google account. Please retry.");
    } finally {
      setPaying(false);
    }
  };

  const copyReference = async () => {
    try {
      await navigator.clipboard.writeText(purchaseCode);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setError("Please select and copy your purchase reference manually.");
    }
  };

  return <>
    <SEO
      title="Practical Legal Drafting: Notices, Applications and Affidavits | ₹49 | Sanhita360"
      description="Join Sanhita360's practical online class on drafting exercise analysis, legal research, written submissions and document review. Enrol for ₹49."
      image="/live-online-classes-og.jpg"
      canonical="/online-classes/practical-legal-drafting"
      keywords={["legal drafting argument class", "legal drafting competition preparation", "legal research", "written submissions", "document review"]}
    />
    <Header />
    <main className="consumer-class-page">
      <section className="consumer-class-hero"><div className="consumer-class-container">
        <Link to="/live-online-classes" className="consumer-class-back"><FaArrowLeft /> Back to Online Classes</Link>
        <span className="consumer-class-eyebrow"><FaBookOpen /> Sanhita360 Online Class</span>
        <div className="consumer-class-hero-grid">
          <div>
            <h1>{COURSE_TITLE}</h1>
            <p>A practical online class for law students covering drafting exercise analysis, legal research, written submissions, oral arguments and courtroom advocacy.</p>
            <div className="consumer-class-price"><span>Course fee</span><strong>₹49</strong><small>One-time payment</small></div>
            <a className="consumer-class-cta" href="#enrol-now">Enrol Now for ₹49</a>
            <div className="consumer-class-trust"><span><FaLock /> Secure Razorpay checkout</span><span><FaShieldAlt /> Payment verification</span></div>
          </div>
          <div className="consumer-class-thumbnail moot-course-art" role="img" aria-label="How to Argue in a legal drafting Competition"><span>legal drafting</span><strong>How to Argue</strong><span>Research · Submissions · Advocacy</span></div>
        </div>
      </div></section>

      <section className="consumer-class-content"><div className="consumer-class-container">
        <span className="consumer-class-kicker">Course Details</span><h2>What You Will Learn</h2>
        <div className="consumer-class-topics">{topics.map(([title, description], index) => <article className="consumer-class-topic" key={title}>
          <span className="consumer-class-number">{String(index + 1).padStart(2, "0")}</span>
          <div><h3>{title}</h3><p>{description}</p></div><FaCheckCircle className="consumer-class-check" />
        </article>)}</div>
        <div className="consumer-class-act-resource">
          <div><span className="consumer-class-kicker">Study Material</span><h3>legal drafting Practice Guide</h3>
            <p>Use the course outline and practice notes to prepare for oral submissions and courtroom advocacy.</p></div>
          <a href="#enrol-now">Course materials will be shared with enrolled participants</a>
        </div>
        <div className="consumer-class-note"><h3>Class Schedule and Joining Details</h3>
          <p>The session date, time and online joining instructions will be communicated to registered participants by Sanhita360. Enter an email address you can access and retain the purchase reference shown after successful payment.</p>
        </div>
      </div></section>

      <section className="consumer-class-enrol" id="enrol-now"><div className="consumer-class-container">
        <div className="consumer-class-checkout">
          {purchaseCode ? <div className="consumer-class-success" role="status">
            <FaCheckCircle className="consumer-class-success-icon" />
            <span className="consumer-class-kicker">Payment verified</span>
            <h2>{enrollmentComplete ? "Your enrolment is complete!" : "Payment received — finishing enrolment."}</h2>
            <p>{enrollmentComplete ? <>You are enrolled in <strong>{COURSE_TITLE}</strong> using <strong>{firebaseUser?.email}</strong>. Sign in with this same Google account to access your student account.</> : "Your payment has been verified. If enrolment is still processing, remain signed in and retry or contact Sanhita360 support with this purchase reference."}</p>
            <div className="consumer-class-reference"><span>Purchase reference</span><code>{purchaseCode}</code><button type="button" onClick={copyReference}>{copied ? "Copied" : "Copy reference"}</button></div>
            <p className="consumer-class-small">Keep this reference until you receive the class schedule and joining instructions.</p>
            {!enrollmentComplete && firebaseUser && <button type="button" className="consumer-class-pay-button" onClick={handleClaim} disabled={paying}>{paying ? "Completing enrolment…" : "Retry Google Account Enrolment"}</button>}
            {enrollmentComplete && <Link className="consumer-class-student-link" to="/student">Go to Student Portal</Link>}
            {error && <p className="consumer-class-error" role="alert">{error}</p>}
          </div> : <>
            <span className="consumer-class-kicker"><FaCreditCard /> Registration</span>
            <h2>Enrol in this online class</h2>
            <p className="consumer-class-intro">Sign in with your Google account first. Your paid enrolment will be linked to that Sanhita360 student account.</p>
            <div className="consumer-class-total"><span>Total payable</span><strong>₹49</strong></div>
            {authLoading ? <p className="consumer-class-intro">Checking your sign-in status…</p> : firebaseUser ? <>
              <div className="consumer-class-google-user">
                <img src={firebaseUser.photoURL || "/images/default-avatar.png"} alt="" />
                <div><strong>{firebaseUser.displayName || profile?.displayName || "Google account"}</strong><span>{firebaseUser.email}</span></div>
                <span className="consumer-class-signed-in"><FaCheckCircle /> Signed in</span>
              </div>
              {checkingEnrollment ? <p className="consumer-class-intro">Checking your existing enrolment…</p> : enrollmentCheckFailed ? <div className="consumer-class-already-enrolled"><p>We could not verify your previous payment right now. To prevent a duplicate charge, payment is temporarily disabled. Please refresh this page to check again.</p><button type="button" className="consumer-class-student-link" onClick={() => window.location.reload()}>Retry payment check</button></div> : alreadyEnrolled ? <div className="consumer-class-already-enrolled"><p><FaCheckCircle /> You have already paid and are enrolled in this class. No further payment is required.</p><Link className="consumer-class-student-link" to="/student">Go to Student Dashboard</Link></div> : <button type="button" className="consumer-class-pay-button" onClick={handlePayment} disabled={paying}>
                {paying ? "Processing secure payment…" : "Pay ₹49 and Complete Enrolment"}
              </button>}
            </> : <button type="button" className="consumer-class-google-button" onClick={handleGoogleSignIn} disabled={signingIn}>
              {signingIn ? "Connecting to Google…" : "Enrol with Google"}
            </button>}
            {error && <p className="consumer-class-error" role="alert">{error}</p>}
            <p className="consumer-class-payment-note"><FaLock /> Secure Razorpay payment. After payment verification, the course enrolment is attached to your signed-in Google account.</p>
            <p className="consumer-class-small">By proceeding, you agree to Sanhita360's <Link to="/terms-and-conditions">Terms</Link> and acknowledge the <Link to="/privacy-policy">Privacy Policy</Link>.</p>
          </>}
        </div>
      </div></section>
      <section className="consumer-class-disclaimer"><div className="consumer-class-container">
        <p><strong>Educational disclaimer:</strong> This is a supplementary legal learning session, not an LL.B. degree, professional qualification or individual legal advice. Participants should verify current law and applicable filing requirements before taking legal action.</p>
      </div></section>
    </main>
    <Footer />
    <style>{`
      .consumer-class-page{color:#14243b;background:#fff}.consumer-class-container{width:min(1080px,calc(100% - 36px));margin:0 auto}
      .consumer-class-hero{padding:58px 0 68px;color:#fff;background:radial-gradient(circle at 85% 15%,#245b80,transparent 32%),linear-gradient(135deg,#06182d,#0a2945)}
      .consumer-class-back{display:inline-flex;align-items:center;gap:9px;margin-bottom:35px;color:#f0c16c;font-weight:700;text-decoration:none}
      .consumer-class-eyebrow,.consumer-class-kicker{display:flex;align-items:center;gap:9px;color:#dca64e;font-size:.78rem;font-weight:800;letter-spacing:.12em;text-transform:uppercase}
      .consumer-class-hero-grid{display:grid;grid-template-columns:1.05fr .95fr;gap:38px;align-items:center}
      .consumer-class-hero h1{max-width:700px;margin:16px 0;font-size:clamp(2.3rem,5vw,4.1rem);line-height:1.08}
      .consumer-class-hero p{max-width:680px;color:#dce7f0;font-size:1.1rem;line-height:1.8}
      .consumer-class-thumbnail{display:flex;min-height:300px;width:100%;flex-direction:column;align-items:center;justify-content:center;gap:18px;border:2px solid #dca64e;border-radius:16px;color:#fff;background:radial-gradient(circle at 75% 20%,#28628a,transparent 35%),linear-gradient(135deg,#071a32,#174d70);box-shadow:0 18px 42px #0004;text-align:center}.moot-course-art strong{font-size:clamp(2rem,4vw,3.4rem);line-height:1.1}.moot-course-art span{color:#f4cb79;font-weight:800;letter-spacing:.16em;text-transform:uppercase}
      .consumer-class-price{display:flex;align-items:baseline;gap:12px;margin:24px 0 18px}.consumer-class-price strong{color:#ffd98a;font-size:2.5rem}.consumer-class-price small,.consumer-class-price span{color:#dce7f0}
      .consumer-class-cta{display:inline-block;padding:14px 22px;border-radius:10px;color:#10243e;background:#ffd98a;font-weight:900;text-decoration:none}
      .consumer-class-trust{display:flex;flex-wrap:wrap;gap:18px;margin-top:18px;color:#dce7f0;font-size:.88rem}
      .consumer-class-content{padding:66px 0 52px}.consumer-class-content h2,.consumer-class-checkout h2{margin:10px 0 28px;color:#0b1d35;font-size:clamp(1.8rem,3vw,2.5rem)}
      .consumer-class-topics{display:grid;gap:16px}.consumer-class-topic{display:grid;grid-template-columns:54px 1fr 24px;gap:18px;align-items:start;padding:23px;border:1px solid #dce5ef;border-radius:14px;background:#fff;box-shadow:0 8px 24px #07182f0d}
      .consumer-class-number{display:grid;width:46px;height:46px;place-items:center;border-radius:12px;color:#87540e;background:#fff3d9;font-weight:900}
      .consumer-class-topic h3{margin:2px 0 8px;color:#10243e;font-size:1.13rem}.consumer-class-topic p,.consumer-class-note p{margin:0;color:#5d6d82;line-height:1.7}
      .consumer-class-check{margin-top:5px;color:#25945a}.consumer-class-note{margin-top:28px;padding:24px;border:1px solid #e5c47e;border-radius:14px;background:#fff9ec}.consumer-class-note h3{margin:0 0 8px;color:#70490d}
      .consumer-class-act-resource{display:flex;align-items:center;justify-content:space-between;gap:20px;margin-top:28px;padding:24px;border:1px solid #bfdbfe;border-radius:14px;background:#eff6ff}.consumer-class-act-resource h3{margin:8px 0;color:#10243e}.consumer-class-act-resource p{margin:0;color:#52657b;line-height:1.65}.consumer-class-act-resource a{flex-shrink:0;padding:13px 17px;border-radius:9px;color:#fff;background:#1453a3;font-weight:800;text-decoration:none;text-align:center}
      .consumer-class-enrol{padding:48px 0 72px;background:#f2f6fb}.consumer-class-checkout{max-width:650px;margin:auto;padding:clamp(24px,5vw,42px);border:1px solid #dce5ef;border-radius:20px;background:#fff;box-shadow:0 18px 48px #07182f17}
      .consumer-class-intro{color:#5d6d82;line-height:1.7}.consumer-class-total{display:flex;justify-content:space-between;align-items:center;margin:22px 0;padding:16px 18px;border-radius:12px;color:#70490d;background:#fff8e9;font-weight:800}.consumer-class-total strong{font-size:2rem}
      .consumer-class-form{display:grid;gap:16px}.consumer-class-form label{display:grid;gap:7px;color:#20344e;font-weight:700}.consumer-class-form input{box-sizing:border-box;width:100%;padding:14px;border:1px solid #cbd5e1;border-radius:9px;color:#10243e;background:#fff;font:inherit}
      .consumer-class-form input:focus{outline:3px solid #bfdbfe;border-color:#2563eb}.consumer-class-form button{padding:16px;border:0;border-radius:10px;color:#fff;background:#1453a3;font:inherit;font-weight:900;cursor:pointer}.consumer-class-form button:disabled{opacity:.65;cursor:wait}
      .consumer-class-google-user{display:flex;align-items:center;gap:12px;margin:18px 0;padding:14px;border:1px solid #dbe5ef;border-radius:12px;background:#f8fafc}
      .consumer-class-google-user img{width:42px;height:42px;border-radius:50%;object-fit:cover}
      .consumer-class-google-user div{display:grid;gap:3px;min-width:0;flex:1}
      .consumer-class-google-user div strong{color:#172b45}
      .consumer-class-google-user div span{overflow-wrap:anywhere;color:#64748b;font-size:.86rem}
      .consumer-class-signed-in{display:inline-flex;align-items:center;gap:5px;color:#15803d;font-size:.78rem;font-weight:800}
      .consumer-class-google-button,.consumer-class-pay-button{display:flex;justify-content:center;width:100%;padding:16px;border:0;border-radius:10px;color:#fff;background:#1453a3;font:inherit;font-weight:900;cursor:pointer}
      .consumer-class-google-button:disabled,.consumer-class-pay-button:disabled{opacity:.65;cursor:wait}
      .consumer-class-already-enrolled{margin:16px 0;padding:16px;border:1px solid #86efac;border-radius:12px;background:#f0fdf4}.consumer-class-already-enrolled p{display:flex;align-items:center;gap:8px;color:#166534;font-weight:700;line-height:1.6}.consumer-class-student-link{display:inline-block;margin-top:10px;padding:12px 18px;border-radius:9px;color:#fff;background:#1453a3;font-weight:800;text-decoration:none}
      .consumer-class-payment-note{display:flex;gap:9px;margin:18px 0 8px;color:#42607e;font-size:.9rem;line-height:1.6}.consumer-class-small{color:#64748b;font-size:.85rem;line-height:1.6}.consumer-class-small a{color:#1d4ed8}
      .consumer-class-error{padding:12px;border-radius:8px;color:#991b1b;background:#fef2f2;line-height:1.5}.consumer-class-success{text-align:center}.consumer-class-success-icon{display:block;margin:0 auto 16px;color:#15803d;font-size:3rem}
      .consumer-class-success .consumer-class-kicker{justify-content:center}.consumer-class-success p{color:#52657b;line-height:1.7}
      .consumer-class-reference{display:grid;gap:10px;margin:22px 0;padding:18px;border:1px dashed #94a3b8;border-radius:12px;background:#f8fafc}.consumer-class-reference span{color:#64748b;font-size:.8rem;font-weight:800;text-transform:uppercase}
      .consumer-class-reference code{overflow-wrap:anywhere;color:#0f172a;font-size:.85rem}.consumer-class-reference button{justify-self:center;padding:9px 14px;border:0;border-radius:8px;color:#fff;background:#1453a3;font-weight:700;cursor:pointer}
      .consumer-class-disclaimer{padding:20px 0;background:#eaf0f7}.consumer-class-disclaimer p{margin:0;color:#52657b;font-size:.88rem;line-height:1.7}
      @media(max-width:760px){.consumer-class-act-resource{align-items:stretch;flex-direction:column}.consumer-class-hero-grid{grid-template-columns:1fr}.consumer-class-thumbnail{max-width:620px}}
      @media(max-width:600px){.consumer-class-hero{padding:42px 0 50px}.consumer-class-topic{grid-template-columns:42px 1fr;gap:12px;padding:17px}.consumer-class-number{width:38px;height:38px}.consumer-class-check{display:none}.consumer-class-trust{display:grid;gap:8px}}
    `}</style>
  </>;
}
