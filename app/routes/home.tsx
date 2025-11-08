// app/routes/home.tsx
import type { Route } from "./+types/home";
import Navbar from "~/components/Navbar";
import ResumeCard from "~/components/ResumeCard";
import { usePuterStore } from "~/lib/puter";
import { Link, useNavigate } from "react-router";
import { useEffect, useState } from "react";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Resumind" },
    { name: "description", content: "Smart feedback for your dream job!" },
  ];
}

export default function Home() {
  const { auth, kv } = usePuterStore();
  const navigate = useNavigate();
  const [resumes, setResumes] = useState<Resume[]>([]);
  const [loadingResumes, setLoadingResumes] = useState(false);

  useEffect(() => {
    if (!auth.isAuthenticated) navigate("/auth?next=/");
  }, [auth.isAuthenticated]);

  useEffect(() => {
    const loadResumes = async () => {
      setLoadingResumes(true);
      const resumes = (await kv.list("resume:*", true)) as KVItem[];
      const parsedResumes = resumes?.map((resume) => JSON.parse(resume.value) as Resume);
      setResumes(parsedResumes || []);
      setLoadingResumes(false);
    };
    loadResumes();
  }, []);

  // CTA gradient base (same as navbar)
  const ctaBase: React.CSSProperties = {
    display: "inline-flex",
    alignItems: "center",
    gap: 8,
    padding: "12px 20px",
    fontSize: 16,
    fontWeight: 600,
    color: "#FFF",
    textDecoration: "none",
    backgroundImage: "linear-gradient(90deg, #9B5CF6 0%, #FF6AC1 50%, #FFB86C 100%)",
    border: "1px solid rgba(255,255,255,0.06)",
    boxShadow: "0 10px 30px rgba(192,86,255,0.14)",
    backgroundSize: "200% 200%",
    borderRadius: 0,
    transition: "box-shadow 220ms ease, transform 160ms ease",
  };

  const mainOffset = { paddingTop: `calc(80px + 16px)` }; // offset for fixed navbar

  return (
    <main
      className="bg-[url('/images/bg-main.jpeg')] bg-cover"
      style={{
        backgroundColor: "#0B0E2A",
        minHeight: "100vh",
        ...mainOffset,
      }}
    >
      <Navbar />

      <section className="main-section" style={{ paddingTop: 24 }}>
        <div
          className="page-heading py-16"
          style={{
            maxWidth: "960px",
            margin: "0 auto",
            textAlign: "center",
          }}
        >
          {/* === Gradient Heading === */}
          <h1
            style={{
              background: "linear-gradient(90deg, #9B5CF6, #FF6AC1, #FFB86C)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              fontSize: "56px",
              fontWeight: 800,
              lineHeight: 1.05,
              letterSpacing: "-0.5px",
              margin: 0,
              filter: "drop-shadow(0 0 12px rgba(192,86,255,0.25))",
            }}
          >
            Monitor Your Job Applications & Resume Performance
          </h1>

          {/* Subtitle / Description */}
          {!loadingResumes && resumes?.length === 0 ? (
            <h2
              style={{
                color: "#A6ACD9",
                fontSize: "20px",
                fontWeight: 500,
                marginTop: 18,
              }}
            >
              No resumes found. Upload your first resume to get feedback.
            </h2>
          ) : (
            <h2
              style={{
                color: "#A6ACD9",
                fontSize: "20px",
                fontWeight: 500,
                marginTop: 18,
              }}
            >
              Evaluate your resumes with data-driven AI insights.
            </h2>
          )}
        </div>

        {/* Loader Animation */}
        {loadingResumes && (
          <div className="flex flex-col items-center justify-center">
            <img src="/images/resume-scan-2.gif" className="w-[200px]" />
          </div>
        )}

        {/* Resume Cards */}
        {!loadingResumes && resumes.length > 0 && (
          <div
            className="resumes-section"
            style={{
              padding: "20px 28px",
              width: "100%",
              maxWidth: 1850,
              margin: "0 auto",
            }}
          >
            {resumes.map((resume) => (
              <ResumeCard key={resume.id} resume={resume} />
            ))}
          </div>
        )}

        {/* Empty State CTA */}
        {!loadingResumes && resumes?.length === 0 && (
          <div className="flex flex-col items-center justify-center mt-10 gap-4">
            <Link
              to="/upload"
              style={{
                ...ctaBase,
                padding: "14px 26px",
                fontSize: 18,
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.boxShadow =
                  "0 12px 40px rgba(192,86,255,0.26)";
                (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.boxShadow =
                  "0 10px 30px rgba(192,86,255,0.14)";
                (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
              }}
            >
              Upload Resume
            </Link>
          </div>
        )}
      </section>
    </main>
  );
}
