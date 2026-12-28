import {
  useEffect,
  useState,
} from "react";

import {
  FaArrowRight,
  FaCalendarAlt,
  FaGavel,
  FaNewspaper,
  FaTag,
  FaTwitter,
} from "react-icons/fa";

import {
  Link,
  useLocation,
} from "react-router-dom";

import {
  getPublishedPosts,
} from "../../../services/postService";

import {
  getPostDisplayCategory,
  isFreedomFighterPost,
  POST_CATEGORIES,
} from "../../../utils/postCategories";

const formatDate = (
  value,
) => {
  if (!value) {
    return "";
  }

  try {
    let date;

    if (
      typeof value?.toDate ===
      "function"
    ) {
      date =
        value.toDate();
    } else if (
      value?.seconds
    ) {
      date =
        new Date(
          value.seconds *
            1000,
        );
    } else {
      date =
        new Date(value);
    }

    if (
      Number.isNaN(
        date.getTime(),
      )
    ) {
      return "";
    }

    return new Intl.DateTimeFormat(
      "en-IN",
      {
        day: "2-digit",
        month: "short",
        year: "numeric",
      },
    ).format(date);
  } catch {
    return "";
  }
};

const LEGAL_ARTICLE_THUMBNAILS = [
  { terms: ["institutional-liability", "negligent-home-loan", "criminal-prosecution", "home-loan-sanctions"], image: "/images/legal-articles/Institutional-Liability-and-Criminal-Prosecution-for-Negligent-Home-Loan-Sanctions.jpeg" },
  { terms: ["digital-defamation", "online-defamation", "defamation"], image: "/images/legal-articles/digital-defamation.jpg" },
  { terms: ["how-bank-verify-property", "bank-verify-property", "property-before-sanctioning-loan"], image: "/images/legal-articles/how-bank-verify-property-before-sanctioning-loan.jpeg" },
  { terms: ["sarfaesi", "sarfesia", "sarfaesi-act"], image: "/images/legal-articles/sarfesia-act-2002.jpeg" },
  { terms: ["section-302-crpc", "section-302", "murder-case-procedure"], image: "/images/legal-articles/section-302-CRPC.jpeg" },
  { terms: ["verify-before-you-buy-property", "property-title-verification", "verify-property"], image: "/images/legal-articles/verify-before-you-buy-property.jpeg" },
  { terms: ["importance-of-rti", "right-to-information", "what-is-rti", "rti"], image: "/images/legal-articles/what-is-importance-of-RTI.jpeg" },
  { terms: ["what-is-media-law", "media-law"], image: "/images/legal-articles/what-is-media-law.jpeg" },
];

const getLegalArticleThumbnail = (post) => {
  const identity = [post?.slug, post?.title].filter(Boolean).join(" ").toLowerCase();
  return LEGAL_ARTICLE_THUMBNAILS.find(({ terms }) =>
    terms.some((term) => identity.includes(term)),
  )?.image || "";
};

const PostCard = ({ post }) => {
  const imageUrl =
    getLegalArticleThumbnail(post) ||
    post?.media?.desktop?.url ||
    post?.media?.mobile?.url ||
    "";

  const date = formatDate(
    post.publishedAt || post.createdAt,
  );

  return (
    <article className="ns-post-card">
      <Link
        to={`/posts/${post.slug}`}
        className="ns-post-image-link"
      >
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={post.title || "Sanhita360 article"}
            loading="lazy"
          />
        ) : (
          <div className="ns-post-placeholder">
            <FaNewspaper />
          </div>
        )}
      </Link>

      <div className="ns-post-card-body">
        <div className="ns-post-meta">
          <span>
            <FaTag />
            {getPostDisplayCategory(post)}
          </span>

          {date && (
            <span>
              <FaCalendarAlt />
              {date}
            </span>
          )}
        </div>

        <h3>
          <Link to={`/posts/${post.slug}`}>
            {post.title}
          </Link>
        </h3>

        {post.excerpt && <p>{post.excerpt}</p>}

        <div className="ns-case-card-actions">
          <Link
            to={`/posts/${post.slug}`}
            className="ns-post-read-more"
          >
            Read Full Article
            <FaArrowRight />
          </Link>
          <a
            className="ns-case-tweet"
            href={`https://twitter.com/intent/tweet?text=${encodeURIComponent((post.title || "Sanhita360 article") + " — Sanhita360")}&url=${encodeURIComponent("https://www.sanhita360.com/posts/" + post.slug)}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Tweet about: ${post.title || "Sanhita360 article"}`}
          >
            <FaTwitter aria-hidden="true" /> Tweet
          </a>
        </div>
      </div>
    </article>
  );
};

const WestBengalBungalowNoConstructionCaseStudyCard = () => (
  <article className="ns-post-card">
    <Link to="/case-studies/west-bengal-bungalow-no-construction-refund" className="ns-post-image-link" aria-label="Read West Bengal bungalow non-construction case study">
      <img src="/images/case-study/kolkata-bungalow-consumer-case.jpeg" alt="West Bengal bungalow construction delay and homebuyer refund consumer case study" loading="lazy" />
    </Link>
    <div className="ns-post-card-body">
      <div className="ns-post-meta"><span><FaTag />Case Study</span><span><FaCalendarAlt />20 Dec 2026</span></div>
      <h3><Link to="/case-studies/west-bengal-bungalow-no-construction-refund">No Bungalow After Four Years: Bengal Consumer Commission Orders ₹5.20 Lakh Refund with 9% Interest</Link></h3>
      <p>A couple paid ₹5.20 lakh towards a ₹26 lakh bungalow, but construction had not begun even after four years. The reported order directs refund with 9% interest, ₹50,000 compensation and ₹10,000 costs.</p>
      <div className="ns-case-card-actions">
        <Link to="/case-studies/west-bengal-bungalow-no-construction-refund" className="ns-post-read-more">Read Case Study <FaArrowRight /></Link>
        <a className="ns-case-tweet" href={`https://twitter.com/intent/tweet?text=${encodeURIComponent("No Bungalow After Four Years: Bengal Consumer Commission Orders Refund with 9% Interest — Sanhita360")}&url=${encodeURIComponent("https://www.sanhita360.com/case-studies/west-bengal-bungalow-no-construction-refund")}`} target="_blank" rel="noopener noreferrer" aria-label="Share West Bengal bungalow refund case study on X"><FaTwitter aria-hidden="true" /> Tweet</a>
      </div>
    </div>
  </article>
);

const KolkataDelayedFlatPossessionCaseStudyCard = () => (
  <article className="ns-post-card">
    <Link to="/case-studies/kolkata-builder-delayed-flat-possession-refund" className="ns-post-image-link" aria-label="Read Kolkata delayed flat possession case study">
      <img src="/images/case-study/kolkata-builder-consumer-case.jpeg" alt="Kolkata builder delayed flat possession and homebuyer refund consumer case study" loading="lazy" />
    </Link>
    <div className="ns-post-card-body">
      <div className="ns-post-meta"><span><FaTag />Case Study</span><span><FaCalendarAlt />20 Dec 2026</span></div>
      <h3><Link to="/case-studies/kolkata-builder-delayed-flat-possession-refund">Kolkata Builder Ordered to Refund Homebuyers After Failing to Complete Flat for Years</Link></h3>
      <p>A developer’s failure to complete a booked Kolkata apartment within the agreed and extended deadline led to a reported refund order, compensation and litigation costs.</p>
      <div className="ns-case-card-actions">
        <Link to="/case-studies/kolkata-builder-delayed-flat-possession-refund" className="ns-post-read-more">Read Case Study <FaArrowRight /></Link>
        <a className="ns-case-tweet" href={`https://twitter.com/intent/tweet?text=${encodeURIComponent("Kolkata Builder Ordered to Refund Homebuyers After Failing to Complete Flat for Years — Sanhita360")}&url=${encodeURIComponent("https://www.sanhita360.com/case-studies/kolkata-builder-delayed-flat-possession-refund")}`} target="_blank" rel="noopener noreferrer" aria-label="Share Kolkata delayed flat possession case study on X"><FaTwitter aria-hidden="true" /> Tweet</a>
      </div>
    </div>
  </article>
);

const PnbAuctionPropertyNoPossessionCaseStudyCard = () => (
  <article className="ns-post-card">
    <Link to="/case-studies/pnb-auction-property-no-possession-refund" className="ns-post-image-link" aria-label="Read PNB auction property possession case study">
      <img src="/images/case-study/Paid%2074.5%20Lakh%20in%20PNB%20Auction%20But%20No%20Possession.jpg" alt="Paid ₹74.5 lakh in PNB auction but no possession — consumer commission case study" loading="lazy" />
    </Link>
    <div className="ns-post-card-body">
      <div className="ns-post-meta"><span><FaTag />Case Study</span><span><FaCalendarAlt />30 Nov 2026</span></div>
      <h3><Link to="/case-studies/pnb-auction-property-no-possession-refund">Paid ₹74.5 Lakh in PNB Auction, But No Possession: Consumer Commission Orders Handover or Refund</Link></h3>
      <p>Chhattisgarh State Consumer Commission reportedly directs PNB to deliver a Korba property or refund ₹74.5 lakh with interest, ₹2 lakh compensation and costs.</p>
      <div className="ns-case-card-actions">
        <Link to="/case-studies/pnb-auction-property-no-possession-refund" className="ns-post-read-more">Read Case Study <FaArrowRight /></Link>
        <a className="ns-case-tweet" href={`https://twitter.com/intent/tweet?text=${encodeURIComponent("Paid ₹74.5 Lakh in PNB Auction, But No Possession — Sanhita360")}&url=${encodeURIComponent("https://www.sanhita360.com/case-studies/pnb-auction-property-no-possession-refund")}`} target="_blank" rel="noopener noreferrer" aria-label="Share PNB auction property case study on X"><FaTwitter aria-hidden="true" /> Tweet</a>
      </div>
    </div>
  </article>
);

const GwaliorOlaElectricBatteryWarrantyCaseStudyCard = () => (
  <article className="ns-post-card">
    <Link to="/case-studies/gwalior-ola-electric-scooter-battery-warranty" className="ns-post-image-link" aria-label="Read Gwalior Ola Electric battery warranty case study">
      <img src="/images/case-study/ola-electric-scooter-battery-fails.jpeg?v=20261221" alt="Illustrative image of an electric scooter battery warranty consumer dispute" loading="lazy" />
    </Link>
    <div className="ns-post-card-body">
      <div className="ns-post-meta"><span><FaTag />Case Study</span><span><FaCalendarAlt />12 Dec 2026</span></div>
      <h3><Link to="/case-studies/gwalior-ola-electric-scooter-battery-warranty">Ola Scooter Battery Fails Within 16 Months: Consumer Commission Orders Replacement</Link></h3>
      <p>Gwalior Consumer Commission reportedly directs Ola to replace a faulty battery within 45 days and pay ₹5,500 after a six-month service-centre delay.</p>
      <div className="ns-case-card-actions">
        <Link to="/case-studies/gwalior-ola-electric-scooter-battery-warranty" className="ns-post-read-more">Read Case Study <FaArrowRight /></Link>
        <a className="ns-case-tweet" href={`https://twitter.com/intent/tweet?text=${encodeURIComponent("Ola Scooter Battery Fails Within 16 Months — Sanhita360")}&url=${encodeURIComponent("https://www.sanhita360.com/case-studies/gwalior-ola-electric-scooter-battery-warranty")}`} target="_blank" rel="noopener noreferrer" aria-label="Share Gwalior Ola Electric battery case study on X"><FaTwitter aria-hidden="true" /> Tweet</a>
      </div>
    </div>
  </article>
);

const RohtakCourierDelayedCanadaShipmentCaseStudyCard = () => (
  <article className="ns-post-card">
    <Link to="/case-studies/rohtak-courier-delayed-canada-shipment-58400" className="ns-post-image-link" aria-label="Read Rohtak delayed courier delivery case study">
      <img src="/images/case-study/10-kg-desi-ghee-laddus.jpeg?v=20261221" alt="Desi ghee laddus sent to Canada in a delayed courier shipment" loading="lazy" />
    </Link>
    <div className="ns-post-card-body">
      <div className="ns-post-meta"><span><FaTag />Case Study</span><span><FaCalendarAlt />12 Dec 2026</span></div>
      <h3><Link to="/case-studies/rohtak-courier-delayed-canada-shipment-58400">10 Kg Desi Ghee Laddus Reach Canada After 28 Days: Courier Firm Ordered to Pay ₹58,400</Link></h3>
      <p>Rohtak Consumer Commission reportedly holds Brand House liable after a Canada-bound parcel missed its promised 10–12-day delivery window.</p>
      <div className="ns-case-card-actions">
        <Link to="/case-studies/rohtak-courier-delayed-canada-shipment-58400" className="ns-post-read-more">Read Case Study <FaArrowRight /></Link>
        <a className="ns-case-tweet" href={`https://twitter.com/intent/tweet?text=${encodeURIComponent("10 Kg Desi Ghee Laddus Reach Canada After 28 Days — Sanhita360")}&url=${encodeURIComponent("https://www.sanhita360.com/case-studies/rohtak-courier-delayed-canada-shipment-58400")}`} target="_blank" rel="noopener noreferrer" aria-label="Share Rohtak courier delay case study on X"><FaTwitter aria-hidden="true" /> Tweet</a>
      </div>
    </div>
  </article>
);

const HyderabadAmazonDelayedRefundCaseStudyCard = () => (
  <article className="ns-post-card">
    <Link to="/case-studies/hyderabad-amazon-delayed-refund-nine-months" className="ns-post-image-link" aria-label="Read Hyderabad Amazon delayed refund case study">
      <img src="/images/case-study/Amazon%20refund%20took%209%20months%20-%20consumer%20awards%205K.jpeg" alt="Amazon refund took nine months — Hyderabad consumer commission awards ₹5,000" loading="lazy" />
    </Link>
    <div className="ns-post-card-body">
      <div className="ns-post-meta"><span><FaTag />Case Study</span><span><FaCalendarAlt />19 Nov 2026</span></div>
      <h3><Link to="/case-studies/hyderabad-amazon-delayed-refund-nine-months">Amazon Takes 9 Months to Refund ₹7,499: Hyderabad Consumer Commission Awards ₹5,000</Link></h3>
      <p>Ranga Reddy Commission calls the prolonged refund delay an unfair trade practice and awards ₹3,000 compensation plus ₹2,000 costs.</p>
      <div className="ns-case-card-actions">
        <Link to="/case-studies/hyderabad-amazon-delayed-refund-nine-months" className="ns-post-read-more">Read Case Study <FaArrowRight /></Link>
        <a className="ns-case-tweet" href="https://twitter.com/intent/tweet?text=Amazon%20Takes%209%20Months%20to%20Refund%20%E2%82%B97%2C499%20%E2%80%94%20Sanhita360&url=https%3A%2F%2Fwww.sanhita360.com%2Fcase-studies%2Fhyderabad-amazon-delayed-refund-nine-months" target="_blank" rel="noopener noreferrer" aria-label="Share Hyderabad Amazon refund case study on X"><FaTwitter aria-hidden="true" /> Tweet</a>
      </div>
    </div>
  </article>
);

const DevchandDedhiaGiftDeedCaseStudyCard = () => (
  <article className="ns-post-card">
    <Link to="/case-studies/devchand-dedhia-father-gift-deed-revoked" className="ns-post-image-link" aria-label="Read Bombay High Court senior citizen gift deed case study">
      <img src="/images/case-study/86-Year-Old%20Father%20Gifts%20Malad%20Flat%20to%20Son%20Bombay%20High%20Court%20Revokes%20Gift%20Deed.jpeg" alt="86-year-old father gifts Malad flat to son — Bombay High Court revokes gift deed" loading="lazy" />
    </Link>
    <div className="ns-post-card-body">
      <div className="ns-post-meta"><span><FaTag />Case Study</span><span><FaCalendarAlt />26 Nov 2026</span></div>
      <h3><Link to="/case-studies/devchand-dedhia-father-gift-deed-revoked">Bombay HC Revokes Gift Deed: Son Must Return 86-Year-Old Father Flat</Link></h3>
      <p>High Court holds that a lifetime right of residence in a gift deed carries a corresponding right to maintenance under the Senior Citizens Act.</p>
      <div className="ns-case-card-actions">
        <Link to="/case-studies/devchand-dedhia-father-gift-deed-revoked" className="ns-post-read-more">Read Case Study <FaArrowRight /></Link>
        <a className="ns-case-tweet" href="https://twitter.com/intent/tweet?text=Bombay%20HC%20Revokes%20Gift%20Deed%20%E2%80%94%20Sanhita360&url=https%3A%2F%2Fwww.sanhita360.com%2Fcase-studies%2Fdevchand-dedhia-father-gift-deed-revoked" target="_blank" rel="noopener noreferrer" aria-label="Share Bombay High Court gift deed case study on X"><FaTwitter aria-hidden="true" /> Tweet</a>
      </div>
    </div>
  </article>
);

const GwaliorMemoryCardWarrantyCaseStudyCard = () => (
  <article className="ns-post-card">
    <Link to="/case-studies/gwalior-memory-card-five-year-warranty" className="ns-post-image-link" aria-label="Read Gwalior memory card warranty case study">
      <img src="/images/case-study/1499%20Memory%20Card%20Failed%20Despite%20Five-Year%20Warranty.jpeg" alt="₹1,499 memory card failed despite five-year warranty — Gwalior consumer case study" loading="lazy" />
    </Link>
    <div className="ns-post-card-body">
      <div className="ns-post-meta"><span><FaTag />Case Study</span><span><FaCalendarAlt />26 Nov 2026</span></div>
      <h3><Link to="/case-studies/gwalior-memory-card-five-year-warranty">₹1,499 Memory Card Failed Despite 5-Year Warranty: Consumer Commission Orders Replacement or Refund</Link></h3>
      <p>Gwalior Consumer Commission reportedly directs Consistent Infosystems to replace the defective 256GB card or refund ₹1,499, plus ₹2,000.</p>
      <div className="ns-case-card-actions">
        <Link to="/case-studies/gwalior-memory-card-five-year-warranty" className="ns-post-read-more">Read Case Study <FaArrowRight /></Link>
        <a className="ns-case-tweet" href={`https://twitter.com/intent/tweet?text=${encodeURIComponent("₹1,499 Memory Card Failed Despite 5-Year Warranty — Sanhita360")}&url=${encodeURIComponent("https://www.sanhita360.com/case-studies/gwalior-memory-card-five-year-warranty")}`} target="_blank" rel="noopener noreferrer" aria-label="Share Gwalior memory card warranty case study on X"><FaTwitter aria-hidden="true" /> Tweet</a>
      </div>
    </div>
  </article>
);

const SeniorCitizenGiftDeedMaintenanceCaseStudyCard = () => (
  <article className="ns-post-card">
    <Link to="/case-studies/karnataka-senior-citizen-gift-deed-cancellation" className="ns-post-image-link" aria-label="Read Karnataka High Court senior citizen gift deed case study">
      <img src="/images/case-study/mother-gifts-flats-to-her-daughters.jpeg?v=20261221" alt="Mother gifts three flats worth ₹45 lakh each — Karnataka High Court senior citizen gift deed case study" loading="lazy" />
    </Link>
    <div className="ns-post-card-body">
      <div className="ns-post-meta"><span><FaTag />Case Study</span><span><FaCalendarAlt />30 Nov 2026</span></div>
      <h3><Link to="/case-studies/karnataka-senior-citizen-gift-deed-cancellation">Gifted Flats Cancelled: Karnataka High Court Says Pension Does Not Remove Children’s Duty to Maintain Mother</Link></h3>
      <p>High Court upholds cancellation of gift deeds under Section 23 of the Senior Citizens Act after donee daughters failed to show they cared for their mother.</p>
      <div className="ns-case-card-actions">
        <Link to="/case-studies/karnataka-senior-citizen-gift-deed-cancellation" className="ns-post-read-more">Read Case Study <FaArrowRight /></Link>
        <a className="ns-case-tweet" href={`https://twitter.com/intent/tweet?text=${encodeURIComponent("Karnataka High Court: Gift Deeds Cancelled for Failure to Maintain Mother — Sanhita360")}&url=${encodeURIComponent("https://www.sanhita360.com/case-studies/karnataka-senior-citizen-gift-deed-cancellation")}`} target="_blank" rel="noopener noreferrer" aria-label="Share senior citizen gift deed case study on X"><FaTwitter aria-hidden="true" /> Tweet</a>
      </div>
    </div>
  </article>
);

const AmazonIphoneSoapDeliveryCaseStudyCard = () => (
  <article className="ns-post-card">
    <Link to="/case-studies/amazon-iphone-15-soap-delivery-refund" className="ns-post-image-link" aria-label="Read Amazon iPhone 15 soap delivery consumer case study">
      <img src="/images/case-study/hyderabad-man-orders-rs-79900-apple-iphone-15-on-amazon.jpeg?v=20261221" alt="Amazon iPhone 15 delivery dispute consumer case study" loading="lazy" />
    </Link>
    <div className="ns-post-card-body">
      <div className="ns-post-meta"><span><FaTag />Case Study</span><span><FaCalendarAlt />04 Dec 2026</span></div>
      <h3><Link to="/case-studies/amazon-iphone-15-soap-delivery-refund">Ordered iPhone 15, Received Soap Bars: Amazon and Appario Directed to Refund ₹79,900</Link></h3>
      <p>Ranga Reddy Consumer Commission reportedly rejects OTP and X-ray scan defence and orders a joint refund with 9% interest and litigation costs.</p>
      <div className="ns-case-card-actions">
        <Link to="/case-studies/amazon-iphone-15-soap-delivery-refund" className="ns-post-read-more">Read Case Study <FaArrowRight /></Link>
        <a className="ns-case-tweet" href={`https://twitter.com/intent/tweet?text=${encodeURIComponent("Ordered iPhone 15, Received Soap Bars: Amazon and Appario Directed to Refund ₹79,900 — Sanhita360")}&url=${encodeURIComponent("https://www.sanhita360.com/case-studies/amazon-iphone-15-soap-delivery-refund")}`} target="_blank" rel="noopener noreferrer" aria-label="Tweet about Amazon iPhone 15 soap delivery case study"><FaTwitter aria-hidden="true" /> Tweet</a>
      </div>
    </div>
  </article>
);

const CaseStudyCard = () => (
  <article className="ns-post-card">
    <Link to="/case-studies/royal-enfield-interceptor-650-leh-breakdown" className="ns-post-image-link" aria-label="Read Royal Enfield Interceptor 650 consumer case study">
      <img src="/images/case-study/royal-enfield-consumer-case.jpeg" alt="Royal Enfield Interceptor 650 Leh breakdown consumer case study" loading="lazy" />
    </Link>
    <div className="ns-post-card-body">
      <div className="ns-post-meta"><span><FaTag />Case Study</span><span><FaCalendarAlt />14 Nov 2026</span></div>
      <h3><Link to="/case-studies/royal-enfield-interceptor-650-leh-breakdown">Royal Enfield Interceptor 650 Lost Power at High Altitude: A Consumer Dispute</Link></h3>
      <p>A reported Leh breakdown, an allegedly unperformed ECU update and the consumer commission's reported ₹1 lakh compensation order.</p>
      <div className="ns-case-card-actions">
        <Link to="/case-studies/royal-enfield-interceptor-650-leh-breakdown" className="ns-post-read-more">Read Case Study <FaArrowRight /></Link>
        <a className="ns-case-tweet" href={`https://twitter.com/intent/tweet?text=${encodeURIComponent("Royal Enfield Interceptor 650 Lost Power at High Altitude: A Consumer Dispute — Sanhita360")}&url=${encodeURIComponent("https://www.sanhita360.com/case-studies/royal-enfield-interceptor-650-leh-breakdown")}`} target="_blank" rel="noopener noreferrer" aria-label={`Tweet about Royal Enfield Interceptor 650 Lost Power at High Altitude: A Consumer Dispute`}><FaTwitter aria-hidden="true" /> Tweet</a>
      </div>
    </div>
  </article>
);

const MakeMyTripOyoCaseStudyCard = () => (
  <article className="ns-post-card">
    <Link to="/case-studies/makemytrip-oyo-goa-hotel-cancellation" className="ns-post-image-link" aria-label="Read MakeMyTrip and OYO Goa hotel cancellation case study">
      <img src="/images/case-study/makemytrip-oyo-consumer-case.jpeg" alt="MakeMyTrip and OYO Goa hotel cancellation consumer case study" loading="lazy" />
    </Link>
    <div className="ns-post-card-body">
      <div className="ns-post-meta"><span><FaTag />Case Study</span><span><FaCalendarAlt />03 Nov 2023</span></div>
      <h3><Link to="/case-studies/makemytrip-oyo-goa-hotel-cancellation">MakeMyTrip and OYO Ordered to Pay ₹42,000 for Last-Minute Goa Hotel Cancellation</Link></h3>
      <p>A prepaid family hotel booking was reportedly cancelled three days before check-in, followed by the same room being offered at a much higher price.</p>
      <div className="ns-case-card-actions">
        <Link to="/case-studies/makemytrip-oyo-goa-hotel-cancellation" className="ns-post-read-more">Read Case Study <FaArrowRight /></Link>
        <a className="ns-case-tweet" href={`https://twitter.com/intent/tweet?text=${encodeURIComponent("MakeMyTrip and OYO Ordered to Pay ₹42,000 for Last-Minute Goa Hotel Cancellation — Sanhita360")}&url=${encodeURIComponent("https://www.sanhita360.com/case-studies/makemytrip-oyo-goa-hotel-cancellation")}`} target="_blank" rel="noopener noreferrer" aria-label={`Tweet about MakeMyTrip and OYO Ordered to Pay ₹42,000 for Last-Minute Goa Hotel Cancellation`}><FaTwitter aria-hidden="true" /> Tweet</a>
      </div>
    </div>
  </article>
);


const CountryClubNoRefundCaseStudyCard = () => (
  <article className="ns-post-card">
    <Link to="/case-studies/country-club-no-refund-clause-ncdrc-90000-refund" className="ns-post-image-link" aria-label="Read Country Club no-refund clause consumer case study">
      <img src="/images/case-study/country-club-consumer-case.jpeg" alt="Country Club no-refund clause NCDRC consumer case study" loading="lazy" />
    </Link>
    <div className="ns-post-card-body">
      <div className="ns-post-meta"><span><FaTag />Case Study</span><span><FaCalendarAlt />10 Nov 2026</span></div>
      <h3><Link to="/case-studies/country-club-no-refund-clause-ncdrc-90000-refund">Country Club’s No-Refund Clause Held Unfair: NCDRC Upholds ₹90,000 Refund</Link></h3>
      <p>NCDRC upholds refund for a consumer who sought early cancellation of an unused long-term holiday membership.</p>
      <div className="ns-case-card-actions">
        <Link to="/case-studies/country-club-no-refund-clause-ncdrc-90000-refund" className="ns-post-read-more">Read Case Study <FaArrowRight /></Link>
        <a className="ns-case-tweet" href={`https://twitter.com/intent/tweet?text=${encodeURIComponent("Country Club’s No-Refund Clause Held Unfair: NCDRC Upholds ₹90,000 Refund — Sanhita360")}&url=${encodeURIComponent("https://www.sanhita360.com/case-studies/country-club-no-refund-clause-ncdrc-90000-refund")}`} target="_blank" rel="noopener noreferrer" aria-label={`Tweet about Country Club’s No-Refund Clause Held Unfair: NCDRC Upholds ₹90,000 Refund`}><FaTwitter aria-hidden="true" /> Tweet</a>
      </div>
    </div>
  </article>
);

const KashmirFloodInsuranceCaseStudyCard = () => (
  <article className="ns-post-card">
    <Link to="/case-studies/kashmir-flood-vehicle-insurance-claim-national-insurance" className="ns-post-image-link" aria-label="Read Kashmir flood vehicle insurance consumer case study">
      <img src="/images/case-study/vehicle-washed-away-in-kashmir-floods.jpeg" alt="Vehicle washed away in Kashmir floods consumer case study" loading="lazy" />
    </Link>
    <div className="ns-post-card-body">
      <div className="ns-post-meta"><span><FaTag />Case Study</span><span><FaCalendarAlt />11 Nov 2026</span></div>
      <h3><Link to="/case-studies/kashmir-flood-vehicle-insurance-claim-national-insurance">Vehicle Washed Away in Kashmir Floods: National Insurance Ordered to Pay ₹7.85 Lakh</Link></h3>
      <p>J&amp;K State Consumer Commission reportedly rejected the insurer's non-registration defence after the owner had initiated registration before the flood loss.</p>
      <div className="ns-case-card-actions">
        <Link to="/case-studies/kashmir-flood-vehicle-insurance-claim-national-insurance" className="ns-post-read-more">Read Case Study <FaArrowRight /></Link>
        <a className="ns-case-tweet" href={`https://twitter.com/intent/tweet?text=${encodeURIComponent("Vehicle Washed Away in Kashmir Floods: National Insurance Ordered to Pay ₹7.85 Lakh — Sanhita360")}&url=${encodeURIComponent("https://www.sanhita360.com/case-studies/kashmir-flood-vehicle-insurance-claim-national-insurance")}`} target="_blank" rel="noopener noreferrer" aria-label={`Tweet about Vehicle Washed Away in Kashmir Floods: National Insurance Ordered to Pay ₹7.85 Lakh`}><FaTwitter aria-hidden="true" /> Tweet</a>
      </div>
    </div>
  </article>
);

const BsnlLandlineCaseStudyCard = () => (
  <article className="ns-post-card">
    <Link to="/case-studies/bsnl-landline-non-functional-18-days-thrissur" className="ns-post-image-link" aria-label="Read BSNL landline deficiency consumer case study">
      <img src="/images/case-study/bsnl-liable-deficiancy-in-service.jpeg" alt="BSNL held liable for landline service failure for 18 days" loading="lazy" />
    </Link>
    <div className="ns-post-card-body">
      <div className="ns-post-meta"><span><FaTag />Case Study</span><span><FaCalendarAlt />9 Nov 2026</span></div>
      <h3><Link to="/case-studies/bsnl-landline-non-functional-18-days-thrissur">BSNL Landline Down for 18 Days: Thrissur Consumer Commission Awards ₹10,000</Link></h3>
      <p>BSNL was held liable after a subscriber's landline remained non-functional for approximately 18 days. The Commission awarded compensation and litigation costs.</p>
      <div className="ns-case-card-actions">
        <Link to="/case-studies/bsnl-landline-non-functional-18-days-thrissur" className="ns-post-read-more">Read Case Study <FaArrowRight /></Link>
        <a className="ns-case-tweet" href={`https://twitter.com/intent/tweet?text=${encodeURIComponent("BSNL Landline Down for 18 Days: Thrissur Consumer Commission Awards ₹10,000 — Sanhita360")}&url=${encodeURIComponent("https://www.sanhita360.com/case-studies/bsnl-landline-non-functional-18-days-thrissur")}`} target="_blank" rel="noopener noreferrer" aria-label={`Tweet about BSNL Landline Down for 18 Days: Thrissur Consumer Commission Awards ₹10,000`}><FaTwitter aria-hidden="true" /> Tweet</a>
      </div>
    </div>
  </article>
);

const TrainWashroomWaterCaseStudyCard = () => (
  <article className="ns-post-card">
    <Link to="/case-studies/railway-washroom-water-shortage-shivamogga" className="ns-post-image-link" aria-label="Read Shivamogga train washroom water shortage consumer case study">
      <img src="/images/case-study/no-water-in-train-consumer-case.jpeg" alt="No water in train washrooms case study" loading="lazy" />
    </Link>
    <div className="ns-post-card-body">
      <div className="ns-post-meta"><span><FaTag />Case Study</span><span><FaCalendarAlt />10 Nov 2026</span></div>
      <h3><Link to="/case-studies/railway-washroom-water-shortage-shivamogga">No Water in Train Washrooms: Railways Held Liable by Shivamogga Consumer Commission</Link></h3>
      <p>A family of 24 reportedly abandoned its journey after finding no water in coach washrooms. The Commission awarded compensation and costs.</p>
      <div className="ns-case-card-actions">
        <Link to="/case-studies/railway-washroom-water-shortage-shivamogga" className="ns-post-read-more">Read Case Study <FaArrowRight /></Link>
        <a className="ns-case-tweet" href={`https://twitter.com/intent/tweet?text=${encodeURIComponent("No Water in Train Washrooms: Railways Held Liable by Shivamogga Consumer Commission — Sanhita360")}&url=${encodeURIComponent("https://www.sanhita360.com/case-studies/railway-washroom-water-shortage-shivamogga")}`} target="_blank" rel="noopener noreferrer" aria-label={`Tweet about No Water in Train Washrooms: Railways Held Liable by Shivamogga Consumer Commission`}><FaTwitter aria-hidden="true" /> Tweet</a>
      </div>
    </div>
  </article>
);

const RailwaysCaseStudyCard = () => (
  <article className="ns-post-card">
    <Link to="/case-studies/railways-denied-confirmed-berths-compensation" className="ns-post-image-link" aria-label="Read Indian Railways confirmed berth denial consumer case study">
      <img src="/images/case-study/reservation-confirmation.jpeg" alt="Indian Railways confirmed ticket but passengers denied reserved berths consumer case study" loading="lazy" />
    </Link>
    <div className="ns-post-card-body">
      <div className="ns-post-meta"><span><FaTag />Case Study</span><span><FaCalendarAlt />12 May 2026</span></div>
      <h3><Link to="/case-studies/railways-denied-confirmed-berths-compensation">Confirmed Train Tickets, But No Seats: Railways Ordered to Pay ₹20,000</Link></h3>
      <p>Four passengers were reportedly forced to travel standing despite confirmed berths on the LTT–Patna Express. The Bhojpur Consumer Commission awarded compensation and costs.</p>
      <div className="ns-case-card-actions">
        <Link to="/case-studies/railways-denied-confirmed-berths-compensation" className="ns-post-read-more">Read Case Study <FaArrowRight /></Link>
        <a className="ns-case-tweet" href={`https://twitter.com/intent/tweet?text=${encodeURIComponent("Confirmed Train Tickets, But No Seats: Railways Ordered to Pay ₹20,000 — Sanhita360")}&url=${encodeURIComponent("https://www.sanhita360.com/case-studies/railways-denied-confirmed-berths-compensation")}`} target="_blank" rel="noopener noreferrer" aria-label={`Tweet about Confirmed Train Tickets, But No Seats: Railways Ordered to Pay ₹20,000`}><FaTwitter aria-hidden="true" /> Tweet</a>
      </div>
    </div>
  </article>
);


const FiitjeeCoachingFeeRefundCaseStudyCard = () => (
  <article className="ns-post-card">
    <Link to="/case-studies/fiitjee-coaching-fee-refund-faculty-exit" className="ns-post-image-link" aria-label="Read FIITJEE coaching fee refund case study">
      <img src="/images/case-study/hyderabad-man-pays-rs-3-25-lakh-to-fiitjee.jpeg?v=20261221" alt="FIITJEE coaching fee refund consumer case study" loading="lazy" style={{width:"100%",height:"100%",objectFit:"cover",display:"block"}} />
    </Link>
    <div className="ns-post-card-body">
      <div className="ns-post-meta"><span><FaTag />Case Study</span><span><FaCalendarAlt />19 Nov 2026</span></div>
      <h3><Link to="/case-studies/fiitjee-coaching-fee-refund-faculty-exit">FIITJEE Ordered to Refund ₹3.25 Lakh After Promised Faculty Leave</Link></h3>
      <p>Ranga Reddy Consumer Commission reportedly orders refund of advance coaching fees with 12% interest, ₹25,000 compensation and ₹10,000 litigation costs.</p>
      <div className="ns-case-card-actions">
        <Link to="/case-studies/fiitjee-coaching-fee-refund-faculty-exit" className="ns-post-read-more">Read Case Study <FaArrowRight /></Link>
        <a className="ns-case-tweet" href={`https://twitter.com/intent/tweet?text=${encodeURIComponent("FIITJEE Ordered to Refund ₹3.25 Lakh After Promised Faculty Leave — Sanhita360")}&url=${encodeURIComponent("https://www.sanhita360.com/case-studies/fiitjee-coaching-fee-refund-faculty-exit?share=20261205")}`} target="_blank" rel="noopener noreferrer" aria-label="Share FIITJEE coaching fee refund case study on X"><FaTwitter aria-hidden="true" /> Tweet</a>
      </div>
    </div>
  </article>
);

const AmritsarDelhiBusDelayCaseStudyCard = () => (
  <article className="ns-post-card">
    <Link to="/case-studies/amritsar-delhi-bus-delay-missed-canada-flight-compensation" className="ns-post-image-link" aria-label="Read Amritsar Delhi bus delay consumer case study">
      <img src="/images/case-study/amritsar-delhi-bus-delay-missed-canada-flight-compensation.jpeg" alt="Three passengers miss Canada flight after Amritsar to Delhi bus delay — consumer commission awards ₹2.33 lakh" loading="lazy" style={{width:"100%",height:"100%",objectFit:"cover",display:"block"}} />
    </Link>
    <div className="ns-post-card-body">
      <div className="ns-post-meta"><span><FaTag />Case Study</span><span><FaCalendarAlt />26 Nov 2026</span></div>
      <h3><Link to="/case-studies/amritsar-delhi-bus-delay-missed-canada-flight-compensation">Three Passengers Miss Canada Flight After Bus Delay: ₹2.33 Lakh Consumer Award</Link></h3>
      <p>A delayed Amritsar–Delhi bus caused three passengers to miss their international flight. The consumer commission reportedly awarded ₹2.03 lakh for replacement airfare, ₹20,000 compensation and ₹10,000 costs.</p>
      <div className="ns-case-card-actions">
        <Link to="/case-studies/amritsar-delhi-bus-delay-missed-canada-flight-compensation" className="ns-post-read-more">Read Case Study <FaArrowRight /></Link>
        <a className="ns-case-tweet" href={`https://twitter.com/intent/tweet?text=${encodeURIComponent("Three Passengers Miss Canada Flight After Bus Delay: ₹2.33 Lakh Consumer Award — Sanhita360")}&url=${encodeURIComponent("https://www.sanhita360.com/case-studies/amritsar-delhi-bus-delay-missed-canada-flight-compensation?share=20261202")}`} target="_blank" rel="noopener noreferrer" aria-label="Share Amritsar Delhi bus delay case study on X"><FaTwitter aria-hidden="true" /> Tweet</a>
      </div>
    </div>
  </article>
);

const NidhiDeviMishraCaseStudyCard = () => (
  <article className="ns-post-card">
    <Link to="/case-studies/nidhi-devi-mishra-v-union-of-india-railway-barrier-compensation" className="ns-post-image-link" aria-label="Read Nidhi Devi Mishra railway barrier negligence case study">
      <img src="/images/case-study/railway-barrier-negligence-case-study.jpeg" alt="Nidhi Devi Mishra railway barrier negligence case study – Allahabad High Court awards ₹26.70 lakh compensation" loading="lazy" style={{width:"100%",height:"100%",objectFit:"cover",display:"block"}} />
    </Link>
    <div className="ns-post-card-body">
      <div className="ns-post-meta"><span><FaTag />Case Study</span><span><FaCalendarAlt />27 Nov 2026</span></div>
      <h3><Link to="/case-studies/nidhi-devi-mishra-v-union-of-india-railway-barrier-compensation">Nidhi Devi Mishra v. Union of India: ₹26.70 Lakh for Railway Barrier Negligence</Link></h3>
      <p>Allahabad High Court examines Article 226 compensation, Article 21, sovereign immunity and the Railways' duty to maintain safe level-crossing barriers.</p>
      <div className="ns-case-card-actions">
        <Link to="/case-studies/nidhi-devi-mishra-v-union-of-india-railway-barrier-compensation" className="ns-post-read-more">Read Case Study <FaArrowRight /></Link>
        <a className="ns-case-tweet" href={`https://twitter.com/intent/tweet?text=${encodeURIComponent("Nidhi Devi Mishra v. Union of India: ₹26.70 Lakh for Railway Barrier Negligence — Sanhita360")}&url=${encodeURIComponent("https://www.sanhita360.com/case-studies/nidhi-devi-mishra-v-union-of-india-railway-barrier-compensation?share=20261130")}`} target="_blank" rel="noopener noreferrer" aria-label="Share Nidhi Devi Mishra railway negligence case study on X"><FaTwitter aria-hidden="true" /> Tweet</a>
      </div>
    </div>
  </article>
);

const OdishaAutoFareOverchargeCaseStudyCard = () => (
  <article className="ns-post-card">
    <Link to="/case-studies/odisha-auto-fare-overcharge-platform-liability" className="ns-post-image-link" aria-label="Read Odisha auto fare overcharge consumer case study">
      <img src="/images/case-study/odisha-auto-fare-overcharge-platform-liability.jpeg" alt="Odisha auto fare overcharge case study: app fare ₹77.18, ₹100 charged and ₹20,000 consumer award" loading="lazy" style={{width:"100%",height:"100%",objectFit:"cover",display:"block"}} />
    </Link>
    <div className="ns-post-card-body">
      <div className="ns-post-meta"><span><FaTag />Case Study</span><span><FaCalendarAlt />26 Nov 2026</span></div>
      <h3><Link to="/case-studies/odisha-auto-fare-overcharge-platform-liability">₹22.82 Extra Auto Fare Costs Aggregator ₹20,000: Kalahandi Consumer Commission Holds Platform Liable</Link></h3>
      <p>A reported consumer commission order on app-based fare overcharging, platform responsibility and grievance redressal.</p>
      <div className="ns-case-card-actions">
        <Link to="/case-studies/odisha-auto-fare-overcharge-platform-liability" className="ns-post-read-more">Read Case Study <FaArrowRight /></Link>
        <a className="ns-case-tweet" href={`https://twitter.com/intent/tweet?text=${encodeURIComponent("₹22.82 Extra Auto Fare Costs Aggregator ₹20,000 — Sanhita360")}&url=${encodeURIComponent("https://www.sanhita360.com/case-studies/odisha-auto-fare-overcharge-platform-liability?share=20261202")}`} target="_blank" rel="noopener noreferrer" aria-label="Share Odisha auto fare overcharge case study on X"><FaTwitter aria-hidden="true" /> Tweet</a>
      </div>
    </div>
  </article>
);

const ChandigarhCafeSodaMrpCaseStudyCard = () => (
  <article className="ns-post-card">
    <Link to="/case-studies/chandigarh-cafe-soda-over-mrp-consumer-case" className="ns-post-image-link" aria-label="Read Chandigarh cafe soda MRP consumer case study">
      <img src="/images/case-study/chandigarh-cafe-soda-over-mrp-consumer-case-study.jpeg" alt="Chandigarh cafe soda MRP case study: ₹49 charged for ₹20 soda and ₹20,000 consumer award" loading="lazy" style={{width:"100%",height:"100%",objectFit:"cover",display:"block"}} />
    </Link>
    <div className="ns-post-card-body">
      <div className="ns-post-meta"><span><FaTag />Case Study</span><span><FaCalendarAlt />23 Nov 2026</span></div>
      <h3><Link to="/case-studies/chandigarh-cafe-soda-over-mrp-consumer-case">₹49 Charged for a ₹20 Soda: Chandigarh Consumer Commission Orders Cafe to Pay ₹20,000</Link></h3>
      <p>Vikas Sangar's consumer complaint over two sealed soda bottles, an excess MRP charge of ₹58 and the Commission's reported compensation order.</p>
      <div className="ns-case-card-actions">
        <Link to="/case-studies/chandigarh-cafe-soda-over-mrp-consumer-case" className="ns-post-read-more">Read Case Study <FaArrowRight /></Link>
        <a className="ns-case-tweet" href={`https://twitter.com/intent/tweet?text=${encodeURIComponent("₹49 Charged for a ₹20 Soda: Chandigarh Consumer Commission Orders Cafe to Pay ₹20,000 — Sanhita360")}&url=${encodeURIComponent("https://www.sanhita360.com/case-studies/chandigarh-cafe-soda-over-mrp-consumer-case?share=20261202")}`} target="_blank" rel="noopener noreferrer" aria-label="Share Chandigarh cafe soda MRP case study on X"><FaTwitter aria-hidden="true" /> Tweet</a>
      </div>
    </div>
  </article>
);

const LatestPosts = () => {
  const [
    posts,
    setPosts,
  ] = useState([]);

  const [
    loading,
    setLoading,
  ] = useState(true);

  const [
    error,
    setError,
  ] = useState("");

  useEffect(() => {
    let active = true;

    const loadPosts =
      async () => {
        try {
          setLoading(
            true,
          );

          setError("");

          const data =
            await getPublishedPosts(
              {
                pageSize:
                  50,
              },
            );

          if (!active) {
            return;
          }

          setPosts(
            Array.isArray(
              data,
            )
              ? data
              : [],
          );
        } catch (
          loadError
        ) {
          console.error(
            "Unable to load homepage posts:",
            loadError,
          );

          if (active) {
            setError(
              "Unable to load latest posts.",
            );
          }
        } finally {
          if (active) {
            setLoading(
              false,
            );
          }
        }
      };

    loadPosts();

    return () => {
      active = false;
    };
  }, []);

  const { hash } = useLocation();
  useEffect(() => {
    if (loading || !["#legal-article", "#case-studies"].includes(hash)) return undefined;
    const frame = window.requestAnimationFrame(() => {
      document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [loading, hash, posts.length]);

  const contentGroups = [
    {
      title: POST_CATEGORIES.FREEDOM_FIGHTER,
      description:
        "Stories of the courageous people who shaped India’s independence movement.",
      posts: posts.filter(isFreedomFighterPost),
    },
    {
      title: POST_CATEGORIES.LEGAL_ARTICLE,
      description:
        "Legal awareness, court decisions and practical explanations of Indian law.",
      posts: posts.filter((post) => !isFreedomFighterPost(post)),
    },
  ];

  return (
    <section className="ns-latest-posts">
      <div className="ns-latest-posts-container">
        <div className="ns-latest-posts-heading">
          <div>
            <span className="ns-latest-posts-label">
              <FaNewspaper />
              Knowledge &
              Awareness
            </span>

            <h2>
              Featured Reading
            </h2>

            <p>
              Explore Indian freedom
              fighters separately from
              legal articles and public
              legal education.
            </p>
          </div>

          <Link
            to="/posts"
            className="ns-posts-view-all"
          >
            View All Articles
            <FaArrowRight />
          </Link>
        </div>

        {loading && (
          <div className="ns-post-status">
            Loading latest
            articles...
          </div>
        )}

        {!loading &&
          error && (
            <div className="ns-post-status error">
              {error}
            </div>
          )}

        {!loading &&
          !error &&
          posts.length ===
            0 && (
            <div className="ns-post-status">
              No published articles
              are available yet.
            </div>
          )}

        {!loading &&
          !error && (
            <div className="ns-post-groups">
              {contentGroups.filter((group) => group.posts.length > 0).map((group) => (
                <section
                  className="ns-post-group"
                  key={group.title}
                  id={
                    group.title === POST_CATEGORIES.FREEDOM_FIGHTER
                      ? "indian-freedom-fighter"
                      : "legal-article"
                  }
                >
                  <div className="ns-post-group-heading">
                    <h3>{group.title}</h3>
                    <p>{group.description}</p>
                  </div>

                  {group.posts.length > 0 ? (
                    <div className="ns-post-grid">
                      {group.posts.map((post) => (
                        <PostCard key={post.id} post={post} />
                      ))}
                    </div>
                  ) : (
                    <div className="ns-post-status">
                      No {group.title.toLowerCase()} articles are available yet.
                    </div>
                  )}
                </section>
              ))}
            </div>
          )}

        <section id="case-studies" className="ns-post-group">
          <div className="ns-post-group-heading">
            <h3>Case Studies</h3>
            <p>Real-world disputes and reported decisions, with practical legal lessons and consumer-awareness insights.</p>
            <Link to="/case-studies" className="ns-posts-view-all">View All Case Studies <FaArrowRight /></Link>
          </div>
        </section>
      </div>

      <style>
        {`
          .ns-latest-posts,
          .ns-latest-posts * {
            box-sizing: border-box;
          }

          .ns-latest-posts {
            width: 100%;
            padding: 80px 20px;
            background: #ffffff;
          }

          .ns-latest-posts-container {
            width: 100%;
            max-width: 1280px;
            margin: 0 auto;
          }

          .ns-post-groups {
            display: grid;
            gap: 64px;
          }

          .ns-post-group {
            scroll-margin-top: 96px;
          }

          .ns-post-group-heading {
            margin-bottom: 24px;
          }

          .ns-post-group-heading h3 {
            margin: 0 0 8px;
            color: #0f172a;
            font-size: clamp(26px, 3vw, 34px);
            line-height: 1.2;
          }

          .ns-post-group-heading p {
            margin: 0;
            color: #64748b;
            font-size: 15px;
            line-height: 1.7;
          }

          .ns-latest-posts-heading {
            display: flex;
            justify-content: space-between;
            align-items: flex-end;
            gap: 25px;
            margin-bottom: 38px;
          }

          .ns-latest-posts-label {
            display: inline-flex;
            align-items: center;
            gap: 7px;

            margin-bottom: 10px;

            color: #2563eb;

            font-size: 13px;
            font-weight: 800;
            text-transform: uppercase;
            letter-spacing: .05em;
          }

          .ns-latest-posts-heading h2 {
            margin: 0 0 10px;

            color: #0f172a;

            font-size: clamp(
              30px,
              4vw,
              42px
            );
          }

          .ns-latest-posts-heading p {
            max-width: 700px;

            margin: 0;

            color: #64748b;

            font-size: 16px;
            line-height: 1.7;
          }

          .ns-posts-view-all {
            display: inline-flex;
            flex-shrink: 0;
            align-items: center;
            gap: 8px;

            color: #2563eb;

            text-decoration: none;
            font-weight: 700;
          }

          .ns-post-grid {
            display: grid;
            grid-template-columns:
              repeat(
                4,
                minmax(0, 1fr)
              );

            gap: 24px;
          }

          .ns-post-card {
            display: flex;
            min-width: 0;
            overflow: hidden;
            flex-direction: column;

            border: 1px solid #e2e8f0;
            border-radius: 16px;

            background: #ffffff;

            box-shadow:
              0 8px 25px
              rgba(15,23,42,.07);

            transition:
              transform .2s ease,
              box-shadow .2s ease;
          }

          .ns-post-card:hover {
            transform: translateY(-4px);

            box-shadow:
              0 15px 35px
              rgba(15,23,42,.12);
          }

          .ns-post-image-link {
            display: block;
            width: 100%;
            height: 190px;
            overflow: hidden;

            background: #eff6ff;
          }

          .ns-post-image-link img {
            width: 100%;
            height: 100%;
            display: block;

            object-fit: cover;

            transition:
              transform .3s ease;
          }

          .ns-post-card:hover
          .ns-post-image-link img {
            transform: scale(1.04);
          }

          .ns-post-placeholder {
            display: flex;
            width: 100%;
            height: 100%;
            align-items: center;
            justify-content: center;

            background:
              linear-gradient(
                135deg,
                #0f172a,
                #1d4ed8
              );

            color: #ffffff;

            font-size: 50px;
          }

          .ns-post-card-body {
            display: flex;
            flex: 1;
            flex-direction: column;

            padding: 20px;
          }

          .ns-post-meta {
            display: flex;
            flex-wrap: wrap;
            gap: 8px 13px;

            margin-bottom: 12px;
          }

          .ns-post-meta span {
            display: inline-flex;
            align-items: center;
            gap: 5px;

            color: #64748b;

            font-size: 11px;
            font-weight: 600;
          }

          .ns-post-meta svg {
            color: #2563eb;
          }

          .ns-post-card h3 {
            margin: 0 0 11px;

            font-size: 19px;
            line-height: 1.4;
          }

          .ns-post-card h3 a {
            color: #0f172a;

            text-decoration: none;
          }

          .ns-post-card h3 a:hover {
            color: #2563eb;
          }

          .ns-post-card p {
            display: -webkit-box;
            overflow: hidden;

            margin: 0 0 18px;

            color: #64748b;

            font-size: 13px;
            line-height: 1.65;

            -webkit-line-clamp: 3;
            -webkit-box-orient: vertical;
          }

          .ns-case-card-actions {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 10px;
            margin-top: auto;
            padding-top: 4px;
          }

          .ns-case-card-actions .ns-post-read-more {
            margin-top: 0;
          }

          .ns-case-tweet {
            display: inline-flex;
            flex-shrink: 0;
            align-items: center;
            justify-content: center;
            gap: 6px;
            padding: 8px 11px;
            border-radius: 7px;
            background: #17202b;
            color: #ffffff;
            text-decoration: none;
            font-size: 12px;
            font-weight: 800;
            white-space: nowrap;
            transition: background .2s ease;
          }

          .ns-case-tweet:hover {
            background: #000000;
          }

          .ns-case-tweet:focus-visible {
            outline: 3px solid #2563eb;
            outline-offset: 3px;
          }

          .ns-post-read-more {
            display: inline-flex;
            width: fit-content;
            align-items: center;
            gap: 7px;

            margin-top: auto;

            color: #2563eb;

            text-decoration: none;

            font-size: 12px;
            font-weight: 800;
          }

          .ns-post-status {
            padding: 45px 20px;

            border: 1px solid #e2e8f0;
            border-radius: 14px;

            background: #f8fafc;
            color: #64748b;

            text-align: center;
          }

          .ns-post-status.error {
            border-color: #fecaca;
            background: #fef2f2;
            color: #b91c1c;
          }

          @media (max-width: 1050px) {
            .ns-post-grid {
              grid-template-columns:
                repeat(
                  2,
                  minmax(0,1fr)
                );
            }
          }

          @media (max-width: 700px) {
            .ns-latest-posts {
              padding: 55px 15px;
            }

            .ns-latest-posts-heading {
              align-items: flex-start;
              flex-direction: column;
            }

            .ns-post-grid {
              grid-template-columns:
                1fr;
            }

            .ns-post-image-link {
              height: 220px;
            }
          }
        `}
      </style>
    </section>
  );
};


const FiitjeeChennai92ParentsCaseStudyCard = () => (
  <article className="ns-post-card">
    <Link to="/case-studies/fiitjee-chennai-92-parents-92-lakh-refund" className="ns-post-image-link" aria-label="Read FIITJEE Chennai 92 parents refund case study">
      <img src="/images/case-study/fiitjee-chennai-92-parents.jpeg?v=20261224" alt="Illustrative FIITJEE coaching consumer dispute" loading="lazy" />
    </Link>
    <div className="ns-post-card-body">
      <div className="ns-post-meta"><span><FaTag />Case Study</span><span><FaCalendarAlt />24 Dec 2026</span></div>
      <h3><Link to="/case-studies/fiitjee-chennai-92-parents-92-lakh-refund">FIITJEE Ordered to Refund ₹92 Lakh to 92 Chennai Parents with 12% Interest</Link></h3>
      <p>Chennai North District Consumer Commission reportedly directs refund of ₹1 lakh caution deposits to 92 parents after coaching stopped during the final phase of a two-year programme.</p>
      <div className="ns-case-card-actions">
        <Link to="/case-studies/fiitjee-chennai-92-parents-92-lakh-refund" className="ns-post-read-more">Read Case Study <FaArrowRight /></Link>
        <a className="ns-case-tweet" href={`https://twitter.com/intent/tweet?text=${encodeURIComponent("FIITJEE Ordered to Refund ₹92 Lakh to 92 Chennai Parents — Sanhita360")}&url=${encodeURIComponent("https://www.sanhita360.com/case-studies/fiitjee-chennai-92-parents-92-lakh-refund")}`} target="_blank" rel="noopener noreferrer" aria-label="Share FIITJEE Chennai case study on X"><FaTwitter aria-hidden="true" /> Tweet</a>
      </div>
    </div>
  </article>
);

export const CaseStudiesIndexPage = () => (
  <main className="ns-latest-posts">
    <div className="ns-latest-posts-container">
      <div className="ns-latest-posts-heading">
        <div>
          <span className="ns-latest-posts-label"><FaGavel /> Consumer & Legal Case Studies</span>
          <h1>Case Studies</h1>
          <p>Explore reported disputes, court and consumer commission decisions, and practical legal lessons.</p>
        </div>
        <Link to="/#case-studies" className="ns-posts-view-all">Back to Homepage <FaArrowRight /></Link>
      </div>
      <section className="ns-post-group" aria-label="All case studies">
        <div className="ns-post-grid">
          <WestBengalBungalowNoConstructionCaseStudyCard />
          <KolkataDelayedFlatPossessionCaseStudyCard />
          <GwaliorOlaElectricBatteryWarrantyCaseStudyCard />
          <RohtakCourierDelayedCanadaShipmentCaseStudyCard />
          <HyderabadAmazonDelayedRefundCaseStudyCard />
          <DevchandDedhiaGiftDeedCaseStudyCard />
          <GwaliorMemoryCardWarrantyCaseStudyCard />
          <SeniorCitizenGiftDeedMaintenanceCaseStudyCard />
          <PnbAuctionPropertyNoPossessionCaseStudyCard />
          <AmazonIphoneSoapDeliveryCaseStudyCard />
          <FiitjeeCoachingFeeRefundCaseStudyCard />
          <FiitjeeChennai92ParentsCaseStudyCard />
          <AmritsarDelhiBusDelayCaseStudyCard />
          <NidhiDeviMishraCaseStudyCard />
          <OdishaAutoFareOverchargeCaseStudyCard />
          <ChandigarhCafeSodaMrpCaseStudyCard />
          <CaseStudyCard />
          <MakeMyTripOyoCaseStudyCard />
          <RailwaysCaseStudyCard />
          <TrainWashroomWaterCaseStudyCard />
          <BsnlLandlineCaseStudyCard />
          <CountryClubNoRefundCaseStudyCard />
          <KashmirFloodInsuranceCaseStudyCard />
        </div>
      </section>
    </div>
    <style>{`
      .ns-latest-posts,.ns-latest-posts *{box-sizing:border-box}
      .ns-latest-posts{width:100%;min-height:70vh;padding:80px 20px;background:#fff}
      .ns-latest-posts-container{width:100%;max-width:1280px;margin:0 auto}
      .ns-latest-posts-heading{display:flex;justify-content:space-between;align-items:flex-end;gap:25px;margin-bottom:38px}
      .ns-latest-posts-label{display:inline-flex;align-items:center;gap:7px;margin-bottom:10px;color:#2563eb;font-size:13px;font-weight:800;text-transform:uppercase;letter-spacing:.05em}
      .ns-latest-posts-heading h1{margin:0 0 10px;color:#0f172a;font-size:clamp(30px,4vw,42px)}
      .ns-latest-posts-heading p{max-width:700px;margin:0;color:#64748b;font-size:16px;line-height:1.7}
      .ns-posts-view-all{display:inline-flex;flex-shrink:0;align-items:center;gap:8px;color:#2563eb;text-decoration:none;font-weight:700}
      .ns-post-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:24px}
      .ns-post-group{scroll-margin-top:96px}
      .ns-post-card{display:flex;min-width:0;overflow:hidden;flex-direction:column;border:1px solid #e2e8f0;border-radius:16px;background:#fff;box-shadow:0 8px 25px rgba(15,23,42,.07)}
      .ns-post-image-link{display:block;width:100%;height:190px;overflow:hidden;background:#eff6ff}
      .ns-post-image-link img{width:100%;height:100%;display:block;object-fit:cover}
      .ns-post-placeholder{display:flex;width:100%;height:100%;align-items:center;justify-content:center;background:linear-gradient(135deg,#0f172a,#1d4ed8);color:#fff;font-size:50px}
      .ns-post-card-body{display:flex;flex:1;flex-direction:column;padding:20px}
      .ns-post-meta{display:flex;flex-wrap:wrap;gap:8px 13px;margin-bottom:12px}
      .ns-post-meta span{display:inline-flex;align-items:center;gap:5px;color:#64748b;font-size:11px;font-weight:600}
      .ns-post-meta svg{color:#2563eb}
      .ns-post-card h3{margin:0 0 11px;font-size:19px;line-height:1.4}
      .ns-post-card h3 a{color:#0f172a;text-decoration:none}
      .ns-post-card p{display:-webkit-box;overflow:hidden;margin:0 0 18px;color:#64748b;font-size:13px;line-height:1.65;-webkit-line-clamp:3;-webkit-box-orient:vertical}
      .ns-case-card-actions{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:auto;padding-top:4px}
      .ns-post-read-more{display:inline-flex;width:fit-content;align-items:center;gap:7px;margin-top:auto;color:#2563eb;text-decoration:none;font-size:12px;font-weight:800}
      .ns-case-tweet{display:inline-flex;align-items:center;gap:6px;padding:8px 11px;border-radius:7px;background:#17202b;color:#fff;text-decoration:none;font-size:12px;font-weight:800}
      @media(max-width:1050px){.ns-post-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
      @media(max-width:700px){.ns-latest-posts{padding:55px 15px}.ns-latest-posts-heading{align-items:flex-start;flex-direction:column}.ns-post-grid{grid-template-columns:1fr}.ns-post-image-link{height:220px}}
    `}</style>
  </main>
);

export default LatestPosts;
