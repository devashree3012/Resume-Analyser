import { Link, useNavigate, useParams } from "react-router";
import { useEffect, useState } from "react";
import { usePuterStore } from "~/lib/puter";
import Summary from "~/components/Summary";
import ATS from "~/components/ATS";
import Details from "~/components/Details";

export const meta = () => ([
  { title: "Resumind | Review" },
  { name: "description", content: "Detailed overview of your resume" },
]);

const Resume = () => {
  const { auth, isLoading, fs, kv } = usePuterStore();
  const { id } = useParams();
  const [imageUrl, setImageUrl] = useState("");
  const [resumeUrl, setResumeUrl] = useState("");
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!isLoading && !auth.isAuthenticated) navigate(`/auth?next=/resume/${id}`);
  }, [isLoading]);

  useEffect(() => {
    const loadResume = async () => {
      const resume = await kv.get(`resume:${id}`);
      if (!resume) return;

      const data = JSON.parse(resume);

      const resumeBlob = await fs.read(data.resumePath);
      if (!resumeBlob) return;
      const pdfBlob = new Blob([resumeBlob], { type: "application/pdf" });
      const resumeUrl = URL.createObjectURL(pdfBlob);
      setResumeUrl(resumeUrl);

      const imageBlob = await fs.read(data.imagePath);
      if (!imageBlob) return;
      const imageUrl = URL.createObjectURL(imageBlob);
      setImageUrl(imageUrl);

      setFeedback(data.feedback);
    };

    loadResume();
  }, [id]);

  // If your navbar height changes, update NAV_HEIGHT accordingly.
  const NAV_HEIGHT = 72; // px

  return (
    <main
      style={{
        backgroundImage: "url('/images/bg-main.jpeg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
        backgroundColor: "#0B0E2A",
        minHeight: "100vh",
        color: "#E8EAF6",
        overflowX: "hidden",
      }}
    >
      {/* translucent overlay for contrast */}
      <div
        style={{
          background: "rgba(11,14,42,0.7)",
          minHeight: "100vh",
          width: "100%",
        }}
      >
        {/* Top Nav */}
        <nav
          className="resume-nav"
          style={{
            background: "rgba(11,14,42,0.8)",
            backdropFilter: "blur(8px)",
            WebkitBackdropFilter: "blur(8px)",
            borderBottom: "1px solid rgba(255,255,255,0.05)",
            padding: "16px 32px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <Link
            to="/"
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              color: "#A6ACD9",
              textDecoration: "none",
              fontSize: 14,
              transition: "color 0.25s ease",
            }}
            onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "#C056FF")}
            onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "#A6ACD9")}
          >
            <img src="/icons/back.svg" alt="back" style={{ width: 12, height: 12 }} />
            Back to Homepage
          </Link>
        </nav>

        {/* Main: two-column layout */}
        <div
          style={{
            display: "flex",
            flexDirection: "row",
            width: "100%",
            alignItems: "stretch",
            // ensure container height is viewport minus nav so the right column can scroll
            minHeight: `calc(100vh - ${NAV_HEIGHT}px)`,
          }}
          className="max-lg:flex-col-reverse"
        >
          {/* Left: Resume Preview (sticky under the navbar) */}
          <section
            className="feedback-section"
            style={{
              flex: "1 1 50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              position: "sticky",
              top: NAV_HEIGHT, // sits right under the top nav
              alignSelf: "flex-start", // ensure it doesn't stretch taller than content
              height: `calc(100vh - ${NAV_HEIGHT}px)`,
              overflow: "hidden",
              paddingTop: 24,
              paddingBottom: 24,
            }}
          >
            {imageUrl && resumeUrl && (
              <div
                className="gradient-border animate-in fade-in duration-1000"
                style={{
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  boxShadow: "0 0 28px rgba(192,86,255,0.15)",
                  padding: "8px",
                  transition: "all 0.25s ease",
                  width: "70%", // you can tweak width to taste (e.g. 60% / 80%)
                  maxWidth: 560,
                }}
                onMouseEnter={(e) =>
                  ((e.currentTarget as HTMLElement).style.boxShadow =
                    "0 0 45px rgba(192,86,255,0.25)")
                }
                onMouseLeave={(e) =>
                  ((e.currentTarget as HTMLElement).style.boxShadow =
                    "0 0 28px rgba(192,86,255,0.15)")
                }
              >
                <a href={resumeUrl} target="_blank" rel="noopener noreferrer">
                  <img
                    src={imageUrl}
                    alt="Resume"
                    style={{
                      width: "100%",
                      height: "auto",
                      maxHeight: `calc(100vh - ${NAV_HEIGHT + 48}px)`,
                      objectFit: "contain",
                      borderRadius: 0,
                      display: "block",
                    }}
                  />
                </a>
              </div>
            )}
          </section>

          {/* Right: Feedback (scrollable) */}
          <section
            className="feedback-section"
            style={{
              flex: "1 1 50%",
              padding: "48px 64px",
              display: "flex",
              flexDirection: "column",
              gap: 32,
              backgroundColor: "rgba(11,14,42,0.6)",
              borderLeft: "1px solid rgba(255,255,255,0.06)",
              // allow this column to scroll independently
              maxHeight: `calc(100vh - ${NAV_HEIGHT}px)`,
              overflowY: "auto",
              WebkitOverflowScrolling: "touch",
            }}
          >
            <h2
              style={{
                fontSize: "42px",
                fontWeight: 800,
                lineHeight: 1.1,
                background:
                  "linear-gradient(90deg, #9B5CF6 0%, #FF6AC1 50%, #FFB86C 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Resume Review
            </h2>

            {feedback ? (
              <div className="flex flex-col gap-8 animate-in fade-in duration-1000">
                <Summary feedback={feedback} />
                <ATS
                  score={feedback.ATS.score || 0}
                  suggestions={feedback.ATS.tips || []}
                />
                <Details feedback={feedback} />
              </div>
            ) : (
              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  height: "300px",
                }}
              >
                <img
                  src="/images/resume-scan-2.gif"
                  alt="Analyzing..."
                  style={{ width: "200px", opacity: 0.8 }}
                />
              </div>
            )}
          </section>
        </div>
      </div>
    </main>
  );
};

export default Resume;
