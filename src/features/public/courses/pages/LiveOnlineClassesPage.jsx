import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  FaArrowRight,
  FaBookOpen,
  FaCheckCircle,
  FaClock,
  FaComments,
  FaFacebookF,
  FaLaptop,
  FaLink,
  FaLock,
  FaTwitter,
  FaVideo,
  FaWhatsapp,
} from "react-icons/fa";

import Header from "../../../home/components/Header";
import Footer from "../../../home/components/Footer";
import SEO from "../../../../shared/seo/SEO";
import { getPublishedCourses } from "../../../../services/courseService";

const LIVE_CLASSES_URL =
  "https://www.sanhita360.com/share/live-online-classes-card-v3";

const SHARE_MESSAGE =
  "Join Sanhita360 regular online law classes, generally organised almost every weekend.";

const getCourseImage = (course) =>
  course?.thumbnailUrl ||
  course?.desktopImageUrl ||
  course?.imageUrl ||
  course?.media?.thumbnailUrl ||
  course?.media?.desktopImageUrl ||
  course?.media?.imageUrl ||
  "";

export default function LiveOnlineClassesPage() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(LIVE_CLASSES_URL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error("Unable to copy live-class link:", error);
    }
  };

  useEffect(() => {
    let active = true;

    getPublishedCourses({ pageSize: 100 })
      .then((result) => {
        if (active) setCourses(Array.isArray(result) ? result : []);
      })
      .catch((error) => {
        console.error("Unable to load live-class courses:", error);
        if (active) setCourses([]);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => { active = false; };
  }, []);

  return (
    <>
      <SEO
        title="Practical Legal Training | Sanhita360"
        description="Join Sanhita360 regular online law classes, generally organised almost every weekend, for guided learning and discussion of legal subjects."
        canonical="/live-online-classes"
        image="/live-online-classes-og.jpg"
        keywords={[
          "live online law classes",
          "online legal studies classes",
          "interactive law classes",
          "chapter wise law classes",
          "Sanhita360 live classes",
        ]}
      />

      <Header />

      <main className="ns-live-page">
        <section className="ns-live-hero">
          <div className="ns-live-container">
            <div className="ns-live-hero-copy">
              <span className="ns-live-eyebrow"><FaVideo /> Sanhita360 Legal Learning</span>
              <h1>Practical Legal Training</h1>
              <p>
                Build practical legal skills through guided workshops in consumer case drafting, moot court advocacy and legal drafting.
              </p>
              <div className="ns-live-hero-points">
                <span><FaCheckCircle /> Regular weekend sessions</span>
                <span><FaCheckCircle /> Ongoing legal learning</span>
                <span><FaCheckCircle /> Subject-focused discussions</span>
                <span><FaCheckCircle /> Interactive question and answer</span>
              </div>

              <div className="ns-live-share" aria-label="Share Live Online Classes">
                <strong>Share this page</strong>
                <div>
                  <a className="is-facebook" href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(LIVE_CLASSES_URL)}`} target="_blank" rel="noreferrer" aria-label="Share on Facebook"><FaFacebookF /> Facebook</a>
                  <a className="is-twitter" href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(LIVE_CLASSES_URL)}&text=${encodeURIComponent(SHARE_MESSAGE)}`} target="_blank" rel="noreferrer" aria-label="Share on Twitter"><FaTwitter /> Twitter</a>
                  <a className="is-whatsapp" href={`https://wa.me/?text=${encodeURIComponent(`${SHARE_MESSAGE}\n${LIVE_CLASSES_URL}`)}`} target="_blank" rel="noreferrer" aria-label="Share on WhatsApp"><FaWhatsapp /> WhatsApp</a>
                  <button type="button" onClick={handleCopyLink} aria-label="Copy page link"><FaLink /> {copied ? "Link Copied" : "Copy Link"}</button>
                </div>
              </div>
            </div>

            <img
              className="ns-live-hero-image"
              src="/live-online-classes-og.jpg"
              alt="Live Online Classes at Sanhita360"
            />
          </div>
        </section>

        <section className="ns-live-how">
          <div className="ns-live-container">
            <span className="ns-live-label">Practical Skills Workshops</span>
            <h2>Learn by Practising Real Legal Skills</h2>
            <p className="ns-live-lead">
              Online legal classes are a regular part of Sanhita360’s learning activities. We generally organise a class almost every weekend. The subject, session details and joining instructions are communicated to learners ahead of each class. The exact day and time may vary depending on the weekly schedule.
            </p>

            <div className="ns-live-feature-grid">
              <article><FaBookOpen /><h3>Regular Legal Learning</h3><p>Join our ongoing legal learning sessions organised almost every weekend.</p></article>
              <article><FaClock /><h3>Weekend Schedule</h3><p>Classes are generally planned for weekends. The exact schedule is shared before each session.</p></article>
              <article><FaComments /><h3>Interactive Discussion</h3><p>Discuss legal principles, ask questions and clarify doubts during the class.</p></article>
              <article><FaLaptop /><h3>Attend Online</h3><p>Participate remotely using the online joining details shared for the scheduled class.</p></article>
            </div>

            <div className="ns-live-plan-note">
              <FaLock />
              <div>
                <h3>Class Updates and Joining Details</h3>
                <p>
                  Since these are regular weekend learning sessions, please check the Sanhita360
                  website and official class announcements for the latest topic, date and time.
                  Joining instructions are shared with registered participants before the class.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="ns-live-courses">
          <div className="ns-live-container">
            <div className="ns-live-section-heading">
              <div><span className="ns-live-label">Practical Legal Training Courses</span><h2>Choose a Practical Workshop</h2></div>
              {!loading && <span>{courses.length} courses</span>}
            </div>

            <div className="ns-live-course-grid ns-live-featured-course-grid">
              <article className="ns-live-course-card">
                <img
                  src="/images/online-classes/how-to-file-a-case-in-consumer-forum-50kb.jpeg"
                  alt="How to Draft and File a Consumer Case - Sanhita360 online class"
                  loading="lazy"
                />
                <div className="ns-live-course-body">
                  <span className="ns-live-request-badge"><FaCheckCircle /> Online Class</span>
                  <h3>Practical Consumer Case Drafting and Filing</h3>
                  <p>
                    A practical learning session covering the preparation of a consumer
                    complaint and the process of filing it before the appropriate Consumer
                    Commission.
                  </p>
                  <div className="ns-live-course-meta">
                    <span><FaBookOpen /> Drafting practice</span>
                    <span><FaLaptop /> Filing procedure</span>
                  </div>
                  <div className="ns-live-course-actions">
                    <Link to="/online-classes/draft-and-file-consumer-case" className="ns-live-course-details-toggle">
                      View Course Details <FaArrowRight />
                    </Link>
                    <a
                      className="ns-live-course-x-share"
                      href={`https://twitter.com/intent/tweet?url=${encodeURIComponent("https://www.sanhita360.com/share/consumer-case-class-card-v4")}&text=${encodeURIComponent("Learn how to draft and file a consumer case with Sanhita360. Explore this practical online class: ")}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Share this consumer case online class on X"
                    >
                      <FaTwitter /> Share on X
                    </a>
                  </div>
                  <span className="ns-live-course-announcement">
                    Session date, time and joining details will be announced by Sanhita360.
                  </span>
                </div>
              </article>
              <article className="ns-live-course-card">
                <div className="ns-live-moot-art"><span>MOOT COURT COMPETITION</span><strong>How to Argue</strong><span>Legal Research · Written Submissions · Oral Advocacy</span></div>
                <div className="ns-live-course-body">
                  <span className="ns-live-request-badge"><FaCheckCircle /> Online Class</span>
                  <h3>Moot Court Advocacy: Research, Memorials and Oral Arguments</h3>
                  <p>A practical class for law students covering moot proposition analysis, legal research, written submissions, oral arguments and courtroom advocacy.</p>
                  <div className="ns-live-course-meta"><span><FaBookOpen /> Moot preparation</span><span><FaLaptop /> Oral advocacy</span></div>
                  <div className="ns-live-course-actions">
                    <Link to="/online-classes/how-to-argue-in-moot-court" className="ns-live-course-details-toggle">View Course Details <FaArrowRight /></Link>
                    <a
                      className="ns-live-course-x-share"
                      href={`https://twitter.com/intent/tweet?url=${encodeURIComponent("https://www.sanhita360.com/online-classes/how-to-argue-in-moot-court")}&text=${encodeURIComponent("Learn how to argue in a moot court competition with Sanhita360. Explore this practical online class: ")}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Share How to Argue in a Moot Court Competition on X"
                    >
                      <FaTwitter /> Share on X
                    </a>
                  </div>
                  <span className="ns-live-course-announcement">Session date, time and joining details will be announced by Sanhita360.</span>
                </div>
              </article>
              <article className="ns-live-course-card"><div className="ns-live-moot-art"><span>PRACTICAL LEGAL DRAFTING</span><strong>Draft with Clarity</strong><span>Notices · Applications · Affidavits</span></div><div className="ns-live-course-body"><span className="ns-live-request-badge"><FaCheckCircle /> Practical Workshop</span><h3>Practical Legal Drafting: Notices, Applications and Affidavits</h3><p>Build drafting skills through guided exercises covering legal notices, applications, affidavits, annexures and document review.</p><div className="ns-live-course-meta"><span><FaBookOpen /> Drafting exercises</span><span><FaLaptop /> Document review</span></div><div className="ns-live-course-actions"><Link to="/online-classes/practical-legal-drafting" className="ns-live-course-details-toggle">View Course Details <FaArrowRight /></Link><a className="ns-live-course-x-share" href={`https://twitter.com/intent/tweet?url=${encodeURIComponent("https://www.sanhita360.com/online-classes/practical-legal-drafting")}&text=${encodeURIComponent("Practical Legal Drafting workshop by Sanhita360 — enrol for ₹49: ")}`} target="_blank" rel="noopener noreferrer" aria-label="Share Practical Legal Drafting on X"><FaTwitter /> Share on X</a></div><span className="ns-live-course-announcement">Course fee ₹49 · Batch date and joining details will be announced.</span></div></article>
            </div>

          </div>
        </section>
      </main>

      <Footer />

      <style>{`
        .ns-live-page, .ns-live-page * { box-sizing: border-box; }
        .ns-live-page { color: #13233b; background: #fff; }
        .ns-live-container { width: min(1180px, calc(100% - 40px)); margin: 0 auto; }
        .ns-live-hero { padding: 78px 0; color: #fff; background: radial-gradient(circle at 78% 20%, #174f78 0, transparent 32%), linear-gradient(135deg, #06182d, #0a2945); }
        .ns-live-hero .ns-live-container { display: grid; grid-template-columns: minmax(0, 1.15fr) minmax(360px, .85fr); align-items: center; gap: 46px; }
        .ns-live-hero-copy { min-width: 0; }
        .ns-live-hero-image { display: block; width: 100%; border: 2px solid rgba(223, 165, 69, .78); border-radius: 18px; box-shadow: 0 24px 55px rgba(0, 0, 0, .38); }
        .ns-live-eyebrow, .ns-live-label { color: #dfa545; font-weight: 800; letter-spacing: .11em; text-transform: uppercase; font-size: .78rem; }
        .ns-live-eyebrow { display: flex; gap: 9px; align-items: center; }
        .ns-live-hero h1 { margin: 15px 0 14px; font-size: clamp(2.4rem, 5vw, 4.5rem); line-height: 1.03; }
        .ns-live-hero p { max-width: 760px; color: #dce7f0; font-size: 1.08rem; line-height: 1.8; }
        .ns-live-hero-points { display: flex; flex-wrap: wrap; gap: 12px 24px; margin-top: 26px; }
        .ns-live-hero-points span { display: flex; align-items: center; gap: 7px; font-weight: 700; }
        .ns-live-hero-points svg { color: #dfa545; }
        .ns-live-share {
          display: inline-block;
          margin-top: 30px;
          padding: 16px 18px;
          border: 1px solid #e2b15f;
          border-radius: 14px;
          background: #fff;
          box-shadow: 0 12px 30px rgba(0, 0, 0, .2);
        }
        .ns-live-share > strong { display: block; margin-bottom: 11px; color: #10243e; font-size: .9rem; }
        .ns-live-share > div { display: flex; flex-wrap: wrap; gap: 10px; }
        .ns-live-share a, .ns-live-share button {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          min-height: 40px;
          padding: 9px 14px;
          border: 1px solid transparent;
          border-radius: 9px;
          color: #fff;
          background: #d99a39;
          font: inherit;
          font-size: .84rem;
          font-weight: 800;
          text-decoration: none;
          cursor: pointer;
        }
        .ns-live-share a:hover, .ns-live-share button:hover { transform: translateY(-1px); filter: brightness(1.08); }
        .ns-live-share .is-facebook { background: #1877f2; }
        .ns-live-share .is-twitter { background: #17202a; }
        .ns-live-share .is-whatsapp { background: #198b47; }
        .ns-live-how, .ns-live-courses { padding: 68px 0; }
        .ns-live-how h2, .ns-live-courses h2 { margin: 9px 0 14px; color: #07182f; font-size: clamp(1.8rem, 3vw, 2.6rem); }
        .ns-live-lead { max-width: 880px; color: #52647a; line-height: 1.75; }
        .ns-live-feature-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 18px; margin: 34px 0; }
        .ns-live-feature-grid article { padding: 24px; border: 1px solid #dfe7ef; border-radius: 15px; box-shadow: 0 10px 28px rgba(7, 24, 47, .06); }
        .ns-live-feature-grid article > svg { color: #c98625; font-size: 1.55rem; }
        .ns-live-feature-grid h3 { margin: 15px 0 8px; color: #10243e; font-size: 1.05rem; }
        .ns-live-feature-grid p, .ns-live-plan-note p { margin: 0; color: #607087; line-height: 1.65; }
        .ns-live-plan-note { display: flex; gap: 16px; padding: 24px; border: 1px solid #d9b064; border-radius: 14px; background: #fff8e9; }
        .ns-live-plan-note > svg { flex: 0 0 auto; color: #a76512; font-size: 1.3rem; margin-top: 3px; }
        .ns-live-plan-note h3 { margin: 0 0 7px; color: #6d430b; }
        .ns-live-courses { background: #f5f8fc; }
        .ns-live-section-heading { display: flex; justify-content: space-between; align-items: end; margin-bottom: 28px; }
        .ns-live-section-heading > span { color: #65758b; font-weight: 700; }
        .ns-live-course-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 22px; }
        .ns-live-featured-course-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); align-items: stretch; margin-bottom: 26px; }
        .ns-live-featured-course-art { min-height: 155px; display: flex; flex-direction: column; justify-content: center; align-items: center; gap: 12px; color: #fff; background: radial-gradient(circle at 75% 20%, #28628a, transparent 35%), linear-gradient(135deg, #071a32, #174d70); }
        .ns-live-featured-course-art svg { font-size: 2.5rem; color: #e7b45e; }
        .ns-live-featured-course-art span { font-size: .78rem; font-weight: 800; letter-spacing: .12em; text-transform: uppercase; }
        .ns-live-course-details-toggle { display: inline-flex; text-decoration: none; align-items: center; gap: 9px; margin-top: 5px; padding: 11px 15px; border: 0; border-radius: 9px; color: #fff; background: #1558c8; font: inherit; font-weight: 800; cursor: pointer; }
        .ns-live-course-details-toggle:hover { background: #0e438f; }
        .ns-live-course-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; margin-top: 5px; }
        .ns-live-course-x-share { display: inline-flex; align-items: center; gap: 8px; padding: 11px 15px; border-radius: 9px; color: #fff; background: #17202a; font-size: .9rem; font-weight: 800; text-decoration: none; }
        .ns-live-course-x-share:hover { background: #000; transform: translateY(-1px); }
        .ns-live-course-announcement { display: block; margin-top: 15px; padding: 11px 12px; border-radius: 9px; color: #73500f; background: #fff6df; font-size: .82rem; line-height: 1.5; font-weight: 700; }
        .ns-live-moot-art{min-height:190px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:13px;padding:20px;color:#fff;text-align:center;background:radial-gradient(circle at 75% 20%,#28628a,transparent 35%),linear-gradient(135deg,#071a32,#174d70)}.ns-live-moot-art strong{font-size:2.1rem;line-height:1.1}.ns-live-moot-art span{color:#f4cb79;font-size:.75rem;font-weight:800;letter-spacing:.12em;text-transform:uppercase}.ns-live-course-card { overflow: hidden; border: 1px solid #dce5ef; border-radius: 16px; background: #fff; box-shadow: 0 12px 30px rgba(7, 24, 47, .07); }
        .ns-live-course-card > img { display: block; width: 100%; aspect-ratio: 16 / 9; object-fit: cover; }
        .ns-live-course-body { padding: 21px; }
        .ns-live-request-badge { display: inline-flex; align-items: center; gap: 6px; padding: 6px 10px; color: #1c6339; background: #e3f7ea; border-radius: 999px; font-size: .73rem; font-weight: 800; }
        .ns-live-course-body h3 { margin: 14px 0 9px; color: #0c203b; font-size: 1.18rem; }
        .ns-live-course-body > p { height: 4.7em; overflow: hidden; color: #607087; line-height: 1.58; }
        .ns-live-course-meta { display: flex; flex-wrap: wrap; gap: 9px 14px; margin: 17px 0; color: #44566c; font-size: .82rem; }
        .ns-live-course-meta span, .ns-live-course-body > a { display: flex; align-items: center; gap: 7px; }
        .ns-live-course-body > a { color: #1558c8; font-weight: 800; text-decoration: none; }
        .ns-live-status { padding: 35px; text-align: center; color: #617087; }
        @media (max-width: 980px) {
          .ns-live-hero .ns-live-container { grid-template-columns: 1fr; }
          .ns-live-hero-image { width: min(760px, 100%); }
          .ns-live-feature-grid, .ns-live-course-grid { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 650px) {
          .ns-live-container { width: min(100% - 28px, 1180px); }
          .ns-live-hero { padding: 52px 0; }
          .ns-live-hero .ns-live-container { margin: 0 auto; }
          .ns-live-feature-grid, .ns-live-course-grid { grid-template-columns: 1fr; }
          .ns-live-section-heading { align-items: flex-start; flex-direction: column; gap: 5px; }
          .ns-live-share { display: block; }
          .ns-live-share > div { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); }
          .ns-live-share a, .ns-live-share button { justify-content: center; }
        }
      `}</style>
    </>
  );
}
