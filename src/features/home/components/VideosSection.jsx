import {
  Link,
} from "react-router-dom";

import {
  FaArrowRight,
  FaPlayCircle,
  FaYoutube,
} from "react-icons/fa";

const videos = [
  {
    id: 1,
    title:
      "Can Property Be Transferred to an Unborn Child? Section 13 of Transfer of Property Act Explained",
    description:
      "Watch this Sanhita360 learning session on YouTube. The video opens at 09:24, the timestamp provided, so you can continue directly from the selected segment.",
    duration:
      "Watch on YouTube",
    category:
      "Law Learning",
    url:
      "https://www.youtube.com/watch?v=W0rcmNiKLbg&t=564s",
    thumbnail:
      "https://i.ytimg.com/vi/W0rcmNiKLbg/hqdefault.jpg",
  },
  {
    id: 2,
    title:
      "Can a Landlord Evict a Tenant? Legal Grounds of Eviction of a Tenant Under WBPTA, 1997 #eviction",
    description:
      "Understand the legal grounds on which a landlord may seek eviction of a tenant under the West Bengal Premises Tenancy Act, 1997 (WBPTA).",
    duration:
      "Watch on YouTube",
    category:
      "Tenancy & Property Law",
    url:
      "https://www.youtube.com/watch?v=j8YjO_T1m1o",
    thumbnail:
      "https://i.ytimg.com/vi/j8YjO_T1m1o/hqdefault.jpg",
  },
  {
    id: 3,
    title:
      "Res Sub Judice vs Res Judicata: Section 10 vs Section 11 CPC | Daryao v. State of U.P. | LL.B Exam Question",
    description:
      "Understand the difference between res sub judice under Section 10 CPC, which stays the trial of a subsequently instituted suit in specified circumstances, and res judicata under Section 11 CPC, which bars re-litigation of an issue already finally decided. This Sanhita360 learning session also discusses the landmark decision in Daryao v. State of Uttar Pradesh and its relevance for LL.B examinations.",
    duration:
      "Watch on YouTube",
    category:
      "Civil Procedure Code (CPC)",
    url:
      "https://www.youtube.com/watch?v=HozC147TWLw&t=365s",
    thumbnail:
      "https://i.ytimg.com/vi/HozC147TWLw/hqdefault.jpg",
  },
];

const VideosSection = () => {
  return (
    <section
      id="latest-videos"
      style={{
        scrollMarginTop:
          "88px",
        padding:
          "90px 20px",
        background:
          "#f8fafc",
      }}
    >
      <div
        style={{
          maxWidth:
            "1280px",
          margin:
            "0 auto",
        }}
      >
        <div
          style={{
            display:
              "flex",
            justifyContent:
              "space-between",
            alignItems:
              "center",
            flexWrap:
              "wrap",
            gap:
              "20px",
            marginBottom:
              "50px",
          }}
        >
          <div>
            <h2
              style={{
                fontSize:
                  "42px",
                color:
                  "#0f172a",
                marginBottom:
                  "10px",
              }}
            >
              Latest Learning
              Videos
            </h2>

            <p
              style={{
                color:
                  "#64748b",
                fontSize:
                  "18px",
                margin:
                  0,
              }}
            >
              Learn legal
              concepts through
              high-quality video
              lectures.
            </p>
          </div>

          <Link
            to="/videos"
            style={{
              display:
                "flex",
              alignItems:
                "center",
              gap:
                "8px",
              color:
                "#2563eb",
              textDecoration:
                "none",
              fontWeight:
                600,
            }}
          >
            View All Learning Videos

            <FaArrowRight />
          </Link>
        </div>

        <div
          style={{
            display:
              "grid",
            gridTemplateColumns:
              "repeat(auto-fit,minmax(300px,1fr))",
            gap:
              "30px",
          }}
        >
          {videos.map(
            (video) => (
              <div
                key={
                  video.id
                }
                style={{
                  background:
                    "#ffffff",
                  borderRadius:
                    "18px",
                  overflow:
                    "hidden",
                  boxShadow:
                    "0 10px 25px rgba(0,0,0,.08)",
                }}
              >
                <a
                  href={video.url || "/videos"}
                  target={video.url ? "_blank" : undefined}
                  rel={video.url ? "noopener noreferrer" : undefined}
                  aria-label={`Watch ${video.title}`}
                  style={{
                    height: "220px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    position: "relative",
                    overflow: "hidden",
                    background: "linear-gradient(135deg,#0f172a,#1d4ed8,#2563eb)",
                    color: "#ffffff",
                    textDecoration: "none",
                  }}
                >
                  {video.thumbnail && (
                    <img
                      src={video.thumbnail}
                      alt={video.title}
                      loading="lazy"
                      style={{ width: "100%", height: "100%", objectFit: "cover", position: "absolute", inset: 0 }}
                    />
                  )}
                  <FaPlayCircle
                    size={70}
                    style={{ position: "relative", zIndex: 1, filter: "drop-shadow(0 2px 8px rgba(0,0,0,.7))" }}
                  />
                </a>

                <div
                  style={{
                    padding:
                      "25px",
                  }}
                >
                  <span
                    style={{
                      background:
                        "#fee2e2",

                      color:
                        "#dc2626",

                      padding:
                        "6px 14px",

                      borderRadius:
                        "30px",

                      fontSize:
                        "13px",

                      fontWeight:
                        600,
                    }}
                  >
                    {
                      video.category
                    }
                  </span>

                  <h3
                    style={{
                      marginTop:
                        "18px",

                      color:
                        "#0f172a",

                      lineHeight:
                        "1.5",
                    }}
                  >
                    {
                      video.title
                    }
                  </h3>

                  {video.description && (
                    <p style={{ color: "#475569", lineHeight: 1.65, marginTop: "10px" }}>
                      {video.description}
                    </p>
                  )}

                  <p
                    style={{
                      color: "#64748b",
                      marginBottom: "25px",
                    }}
                  >
                    {video.url ? video.duration : `Duration : ${video.duration}`}
                  </p>

                  {video.url ? (
                    <a
                      href={video.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        background: "#dc2626",
                        color: "#ffffff",
                        textDecoration: "none",
                        padding: "12px 22px",
                        borderRadius: "8px",
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "10px",
                        fontWeight: 600,
                      }}
                    >
                      <FaYoutube />
                      Watch on YouTube
                    </a>
                  ) : (
                    <Link
                      to="/videos"
                      style={{
                        background: "#dc2626",
                        color: "#ffffff",
                        textDecoration: "none",
                        padding: "12px 22px",
                        borderRadius: "8px",
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "10px",
                        fontWeight: 600,
                      }}
                    >
                      <FaYoutube />
                      Watch Video
                    </Link>
                  )}
                </div>
              </div>
            ),
          )}
        </div>
      </div>
    </section>
  );
};

export default VideosSection;
