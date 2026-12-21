import { Link } from "react-router-dom";
import { FaArrowLeft, FaBookOpen, FaCheckCircle } from "react-icons/fa";
import Header from "../../../home/components/Header";
import Footer from "../../../home/components/Footer";
import SEO from "../../../../shared/seo/SEO";

const topics = [
  {
    title: "Which cases may get a remedy from a Consumer Commission?",
    description: "Understand the kinds of consumer disputes in which a consumer may seek relief, including issues involving defective goods, deficient services, unfair trade practices and other matters covered by consumer protection law.",
  },
  {
    title: "Where to file a consumer case",
    description: "Learn how to identify the appropriate District, State or National Consumer Disputes Redressal Commission and understand the applicable jurisdiction before filing.",
  },
  {
    title: "How to file a consumer case",
    description: "Understand the filing process, the documents and information generally required, and the steps involved in presenting a consumer complaint before the appropriate Commission.",
  },
  {
    title: "What to draft for the case",
    description: "Learn the structure of a consumer complaint, including the parties, facts, cause of action, grounds, supporting documents and the reliefs claimed.",
  },
  {
    title: "How to plead for admission",
    description: "Understand how to organise and present the material facts, explain the grounds for the complaint and address the Commission at the admission stage.",
  },
];

export default function ConsumerCaseDraftingClassPage() {
  return (
    <>
      <SEO
        title="How to Draft and File a Consumer Case | Sanhita360"
        description="Learn the basics of consumer remedies, where and how to file a consumer case, complaint drafting and pleading for admission."
        image="/images/online-classes/how-to-file-a-case-in-consumer-forum-50kb.jpeg"
        canonical="/online-classes/draft-and-file-consumer-case"
        keywords={["consumer case drafting", "how to file consumer complaint", "consumer commission", "consumer case admission"]}
      />
      <Header />
      <main className="consumer-class-page">
        <section className="consumer-class-hero">
          <div className="consumer-class-container">
            <Link to="/live-online-classes" className="consumer-class-back"><FaArrowLeft /> Back to Online Classes</Link>
            <span className="consumer-class-eyebrow"><FaBookOpen /> Sanhita360 Online Class</span>
            <h1>How to Draft and File a Consumer Case</h1>
            <p>A practical learning session on consumer remedies, filing before the appropriate Consumer Commission, drafting a complaint and presenting the matter for admission.</p>
            <img className="consumer-class-thumbnail" src="/images/online-classes/how-to-file-a-case-in-consumer-forum-50kb.jpeg" alt="How to Draft and File a Consumer Case - Sanhita360 online class" />
          </div>
        </section>
        <section className="consumer-class-content">
          <div className="consumer-class-container">
            <span className="consumer-class-kicker">Course Details</span>
            <h2>What You Will Learn</h2>
            <div className="consumer-class-topics">
              {topics.map((topic, index) => (
                <article className="consumer-class-topic" key={topic.title}>
                  <span className="consumer-class-number">{String(index + 1).padStart(2, "0")}</span>
                  <div><h3>{topic.title}</h3><p>{topic.description}</p></div>
                  <FaCheckCircle className="consumer-class-check" />
                </article>
              ))}
            </div>
            <div className="consumer-class-note">
              <h3>Class Schedule and Joining Details</h3>
              <p>The session date, time and online joining instructions will be announced by Sanhita360. Please check the Online Class page and official class announcements for updates.</p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <style>{`
        .consumer-class-page { color: #14243b; background: #fff; }
        .consumer-class-container { width: min(1080px, calc(100% - 36px)); margin: 0 auto; }
        .consumer-class-hero { padding: 70px 0 76px; color: #fff; background: radial-gradient(circle at 85% 15%, #245b80, transparent 32%), linear-gradient(135deg, #06182d, #0a2945); }
        .consumer-class-back { display: inline-flex; align-items: center; gap: 9px; margin-bottom: 35px; color: #f0c16c; font-weight: 700; text-decoration: none; }
        .consumer-class-eyebrow, .consumer-class-kicker { display: flex; align-items: center; gap: 9px; color: #dca64e; font-size: .78rem; font-weight: 800; letter-spacing: .12em; text-transform: uppercase; }
        .consumer-class-hero h1 { max-width: 850px; margin: 16px 0; font-size: clamp(2.3rem, 5vw, 4.1rem); line-height: 1.08; }
        .consumer-class-hero p { max-width: 780px; color: #dce7f0; font-size: 1.1rem; line-height: 1.8; }
        .consumer-class-thumbnail { display: block; width: min(900px, 100%); height: auto; margin-top: 30px; border: 2px solid rgba(220,166,78,.75); border-radius: 16px; box-shadow: 0 18px 42px rgba(0,0,0,.28); }
        .consumer-class-content { padding: 66px 0 78px; }
        .consumer-class-content h2 { margin: 10px 0 28px; color: #0b1d35; font-size: clamp(1.8rem, 3vw, 2.5rem); }
        .consumer-class-topics { display: grid; gap: 16px; }
        .consumer-class-topic { display: grid; grid-template-columns: 54px 1fr 24px; gap: 18px; align-items: start; padding: 23px; border: 1px solid #dce5ef; border-radius: 14px; background: #fff; box-shadow: 0 8px 24px rgba(7,24,47,.05); }
        .consumer-class-number { display: grid; width: 46px; height: 46px; place-items: center; border-radius: 12px; color: #87540e; background: #fff3d9; font-weight: 900; }
        .consumer-class-topic h3 { margin: 2px 0 8px; color: #10243e; font-size: 1.13rem; }
        .consumer-class-topic p, .consumer-class-note p { margin: 0; color: #5d6d82; line-height: 1.7; }
        .consumer-class-check { margin-top: 5px; color: #25945a; }
        .consumer-class-note { margin-top: 28px; padding: 24px; border: 1px solid #e5c47e; border-radius: 14px; background: #fff9ec; }
        .consumer-class-note h3 { margin: 0 0 8px; color: #70490d; }
        @media (max-width: 600px) { .consumer-class-hero { padding: 48px 0 55px; } .consumer-class-topic { grid-template-columns: 42px 1fr; gap: 12px; padding: 17px; } .consumer-class-number { width: 38px; height: 38px; } .consumer-class-check { display: none; } }
      `}</style>
    </>
  );
}
