// app/components/Summary.tsx
import ScoreGauge from "~/components/ScoreGauge";
import ScoreBadge from "~/components/ScoreBadge";
import React from "react";

const getScoreColor = (score: number) => {
  if (score > 70) return "#34D399"; // green
  if (score > 49) return "#F59E0B"; // amber/yellow
  return "#FB923C"; // orange/red
};

const Category = ({ title, score }: { title: string; score: number }) => {
  const scoreColor = getScoreColor(score);

  return (
    <div
      className="resume-summary"
      style={{
        width: "100%",
        padding: "14px",
        boxSizing: "border-box",
      }}
    >
      <div
        className="category"
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 16,
          padding: "14px",
          background: "rgba(255,255,255,0.02)",
          border: "1px solid rgba(255,255,255,0.04)",
          borderRadius: 12,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <p style={{ margin: 0, fontSize: 20, color: "#E8EAF6", fontWeight: 600 }}>{title}</p>
          <ScoreBadge score={score} />
        </div>

        <p style={{ margin: 0, fontSize: 20, color: scoreColor, fontWeight: 700 }}>
          <span style={{ color: scoreColor }}>{score}</span>
          <span style={{ color: "#A6ACD9", fontWeight: 600 }}>/100</span>
        </p>
      </div>
    </div>
  );
};

const Summary = ({ feedback }: { feedback: Feedback }) => {
  return (
    <div
      style={{
        width: "100%",
        background: "rgba(255,255,255,0.04)",
        border: "1px solid rgba(255,255,255,0.06)",
        borderRadius: 12,
        boxShadow: "0 6px 24px rgba(192,86,255,0.06)",
        overflow: "hidden",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", padding: 16, gap: 20 }}>
        {/* Score gauge (keeps original behaviour) */}
        <div style={{ flex: "0 0 auto" }}>
          <ScoreGauge score={feedback.overallScore} />
        </div>

        {/* Title + subtitle */}
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          <h2 style={{ margin: 0, fontSize: 20, color: "#E8EAF6", fontWeight: 800 }}>
            Your Resume Score
          </h2>
          <p style={{ margin: 0, color: "#A6ACD9", fontSize: 13 }}>
            This score is calculated based on the variables listed below.
          </p>
        </div>
      </div>

      {/* Categories (preserves order and layout) */}
      <Category title="Tone & Style" score={feedback.toneAndStyle.score} />
      <Category title="Content" score={feedback.content.score} />
      <Category title="Structure" score={feedback.structure.score} />
      <Category title="Skills" score={feedback.skills.score} />
    </div>
  );
};

export default Summary;
