import React from "react";

interface Suggestion {
  type: "good" | "improve";
  tip: string;
}

interface ATSProps {
  score: number;
  suggestions: Suggestion[];
}

const ATS: React.FC<ATSProps> = ({ score, suggestions }) => {
  // Determine dynamic theme colors based on score
  const gradient =
    score > 69
      ? "linear-gradient(135deg, rgba(0,255,180,0.08), rgba(255,255,255,0.03))"
      : score > 49
      ? "linear-gradient(135deg, rgba(255,184,108,0.08), rgba(255,255,255,0.03))"
      : "linear-gradient(135deg, rgba(255,106,193,0.08), rgba(255,255,255,0.03))";

  const iconSrc =
    score > 69
      ? "/icons/ats-good.svg"
      : score > 49
      ? "/icons/ats-warning.svg"
      : "/icons/ats-bad.svg";

  const subtitle =
    score > 69 ? "Excellent Work!" : score > 49 ? "Good Start" : "Needs Improvement";

  const gradientText = {
    background: "linear-gradient(90deg, #9B5CF6, #FF6AC1, #FFB86C)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
  };

  return (
    <div
      style={{
        background: gradient,
        border: "1px solid rgba(255,255,255,0.06)",
        boxShadow: "0 8px 30px rgba(192,86,255,0.1)",
        borderRadius: 16,
        padding: 24,
        color: "#E8EAF6",
        width: "100%",
        transition: "box-shadow 0.3s ease, transform 0.2s ease",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.boxShadow =
          "0 0 40px rgba(192,86,255,0.25)";
        (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.boxShadow =
          "0 8px 30px rgba(192,86,255,0.1)";
        (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
      }}
    >
      {/* Top Section */}
      <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 20 }}>
        <img src={iconSrc} alt="ATS Icon" style={{ width: 48, height: 48 }} />
        <div>
          <h2
            style={{
              fontSize: 24,
              fontWeight: 800,
              margin: 0,
              color: "#E8EAF6",
            }}
          >
            ATS Score —{" "}
            <span style={gradientText}>
              {score}
              <span style={{ color: "#A6ACD9" }}>/100</span>
            </span>
          </h2>
        </div>
      </div>

      {/* Subtitle + Description */}
      <div style={{ marginBottom: 20 }}>
        <h3 style={{ ...gradientText, fontSize: 18, fontWeight: 700, marginBottom: 8 }}>
          {subtitle}
        </h3>
        <p style={{ color: "#A6ACD9", fontSize: 14, margin: 0, marginBottom: 14 }}>
          This score indicates how well your resume may perform in Applicant Tracking
          Systems (ATS) used by employers.
        </p>

        {/* Suggestions */}
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {suggestions.map((s, i) => (
            <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
              <img
                src={s.type === "good" ? "/icons/check.svg" : "/icons/warning.svg"}
                alt={s.type === "good" ? "Good" : "Warning"}
                style={{
                  width: 18,
                  height: 18,
                  marginTop: 3,
                  filter:
                    s.type === "good"
                      ? "drop-shadow(0 0 6px rgba(0,255,180,0.4))"
                      : "drop-shadow(0 0 6px rgba(255,106,193,0.4))",
                }}
              />
              <p
                style={{
                  color: s.type === "good" ? "#00C2FF" : "#FFB86C",
                  fontSize: 14,
                  margin: 0,
                  lineHeight: 1.5,
                }}
              >
                {s.tip}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Encouragement footer */}
      <p
        style={{
          color: "#A6ACD9",
          fontStyle: "italic",
          fontSize: 13,
          marginTop: 10,
          lineHeight: 1.5,
        }}
      >
        Keep refining your resume to boost your chances of getting past ATS filters and
        into recruiters’ hands.
      </p>
    </div>
  );
};

export default ATS;
