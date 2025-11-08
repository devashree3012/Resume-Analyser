import { Link } from "react-router";
import ScoreCircle from "~/components/ScoreCircle";
import { useEffect, useState } from "react";
import { usePuterStore } from "~/lib/puter";

const ResumeCard = ({
  resume: { id, companyName, jobTitle, feedback, imagePath },
}: {
  resume: Resume;
}) => {
  const { fs } = usePuterStore();
  const [resumeUrl, setResumeUrl] = useState("");

  useEffect(() => {
    const loadResume = async () => {
      const blob = await fs.read(imagePath);
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      setResumeUrl(url);
    };
    loadResume();
  }, [imagePath]);

  return (
    <Link
      to={`/resume/${id}`}
      className="resume-card animate-in fade-in duration-1000"
      style={{
        // main card style
        background: "rgba(255,255,255,0.05)",
        border: "1px solid rgba(255,255,255,0.08)",
        boxShadow: "0 0 20px rgba(192,86,255,0.1)",
        transition: "transform 0.2s ease, box-shadow 0.3s ease",
        cursor: "pointer",
        textDecoration: "none",
        borderRadius: "0px",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.boxShadow =
          "0 0 28px rgba(192,86,255,0.25)";
        (e.currentTarget as HTMLElement).style.transform = "translateY(-4px)";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.boxShadow =
          "0 0 20px rgba(192,86,255,0.1)";
        (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
      }}
    >
      <div
        className="resume-card-header"
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          paddingBottom: "10px",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
        }}
      >
        <div className="flex flex-col gap-1">
          {companyName && (
            <h2
              style={{
                fontSize: "20px",
                fontWeight: 700,
                background: "linear-gradient(90deg, #9B5CF6, #FF6AC1, #FFB86C)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                margin: 0,
              }}
            >
              {companyName}
            </h2>
          )}
          {jobTitle && (
            <h3
              style={{
                fontSize: "16px",
                color: "#A6ACD9",
                fontWeight: 500,
                margin: 0,
              }}
            >
              {jobTitle}
            </h3>
          )}
          {!companyName && !jobTitle && (
            <h2
              style={{
                color: "#E8EAF6",
                fontWeight: 700,
                fontSize: "20px",
                margin: 0,
              }}
            >
              Resume
            </h2>
          )}
        </div>

        <div className="flex-shrink-0">
          <ScoreCircle score={feedback.overallScore} />
        </div>
      </div>

      {resumeUrl && (
        <div
          className="gradient-border animate-in fade-in duration-1000"
          style={{
            marginTop: "14px",
            border: "1px solid rgba(255,255,255,0.05)",
            borderRadius: "0px",
            overflow: "hidden",
          }}
        >
          <div className="w-full h-full">
            <img
              src={resumeUrl}
              alt="resume"
              className="w-full h-[350px] max-sm:h-[200px] object-cover object-top"
              style={{
                filter: "brightness(0.9) contrast(1.05)",
                transition: "filter 0.3s ease",
              }}
              onMouseEnter={(e) =>
                ((e.currentTarget as HTMLImageElement).style.filter =
                  "brightness(1) contrast(1.1)")
              }
              onMouseLeave={(e) =>
                ((e.currentTarget as HTMLImageElement).style.filter =
                  "brightness(0.9) contrast(1.05)")
              }
            />
          </div>
        </div>
      )}
    </Link>
  );
};

export default ResumeCard;
