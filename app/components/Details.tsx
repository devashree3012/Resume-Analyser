import { cn } from "~/lib/utils";
import {
  Accordion,
  AccordionContent,
  AccordionHeader,
  AccordionItem,
} from "./Accordion";
import React from "react";

/* ---------- ScoreBadge (themed) ---------- */
const ScoreBadge = ({ score }: { score: number }) => {
  const bg =
    score > 69
      ? "rgba(0,194,255,0.08)"
      : score > 39
      ? "rgba(255,184,108,0.06)"
      : "rgba(255,106,193,0.06)";

  const textColor = score > 69 ? "#00C2FF" : score > 39 ? "#FFB86C" : "#FF6AC1";
  const iconSrc = score > 69 ? "/icons/check.svg" : "/icons/warning.svg";

  return (
    <div
      style={{
        display: "inline-flex",
        gap: 8,
        alignItems: "center",
        padding: "6px 10px",
        borderRadius: 96,
        background: bg,
        border: "1px solid rgba(255,255,255,0.03)",
        boxShadow: "inset 0 1px 0 rgba(255,255,255,0.02)",
      }}
    >
      <img
        src={iconSrc}
        alt="score"
        style={{
          width: 16,
          height: 16,
          filter:
            score > 69
              ? "drop-shadow(0 3px 8px rgba(0,194,255,0.18))"
              : score > 39
              ? "drop-shadow(0 3px 8px rgba(255,184,108,0.14))"
              : "drop-shadow(0 3px 8px rgba(255,106,193,0.14))",
        }}
      />
      <p style={{ margin: 0, fontSize: 13, fontWeight: 600, color: textColor }}>{score}/100</p>
    </div>
  );
};

/* ---------- CategoryHeader (themed) ---------- */
const CategoryHeader = ({
  title,
  categoryScore,
}: {
  title: string;
  categoryScore: number;
}) => {
  return (
    <div style={{ display: "flex", gap: 16, alignItems: "center", paddingTop: 4, paddingBottom: 4 }}>
      <p style={{ margin: 0, fontSize: 20, fontWeight: 700, color: "#E8EAF6" }}>{title}</p>
      <ScoreBadge score={categoryScore} />
    </div>
  );
};

/* ---------- CategoryContent (themed) ---------- */
const CategoryContent = ({
  tips,
}: {
  tips: { type: "good" | "improve"; tip: string; explanation: string }[];
}) => {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14, width: "100%" }}>
      {/* Top quick list: compact tiles */}
      <div
        style={{
          width: "100%",
          borderRadius: 10,
          padding: 12,
          display: "grid",
          gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
          gap: 12,
          background: "rgba(255,255,255,0.02)",
          border: "1px solid rgba(255,255,255,0.03)",
        }}
      >
        {tips.map((tip, index) => (
          <div
            key={index}
            style={{ display: "flex", gap: 12, alignItems: "center" }}
          >
            <img
              src={tip.type === "good" ? "/icons/check.svg" : "/icons/warning.svg"}
              alt={tip.type === "good" ? "good" : "improve"}
              style={{
                width: 20,
                height: 20,
                marginTop: 2,
                filter:
                  tip.type === "good"
                    ? "drop-shadow(0 4px 14px rgba(0,194,255,0.14))"
                    : "drop-shadow(0 4px 14px rgba(255,106,193,0.12))",
              }}
            />
            <p style={{ margin: 0, fontSize: 16, color: "#A6ACD9" }}>{tip.tip}</p>
          </div>
        ))}
      </div>

      {/* Detailed tips (cards) */}
      <div style={{ display: "flex", flexDirection: "column", gap: 12, width: "100%" }}>
        {tips.map((tip, index) => {
          const isGood = tip.type === "good";
          const panelBg = isGood ? "rgba(0,194,255,0.03)" : "rgba(255,184,108,0.03)";
          const borderColor = isGood ? "rgba(0,194,255,0.08)" : "rgba(255,184,108,0.08)";
          const textColor = isGood ? "#00C2FF" : "#FFB86C";

          return (
            <div
              key={index + tip.tip}
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 10,
                borderRadius: 12,
                padding: 14,
                background: panelBg,
                border: `1px solid ${borderColor}`,
                color: "#E8EAF6",
              }}
            >
              <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                <img
                  src={isGood ? "/icons/check.svg" : "/icons/warning.svg"}
                  alt="score"
                  style={{
                    width: 20,
                    height: 20,
                    filter: isGood
                      ? "drop-shadow(0 6px 18px rgba(0,194,255,0.15))"
                      : "drop-shadow(0 6px 18px rgba(255,106,193,0.12))",
                  }}
                />
                <p style={{ margin: 0, fontSize: 18, fontWeight: 700, color: textColor }}>
                  {tip.tip}
                </p>
              </div>

              <p style={{ margin: 0, color: "#A6ACD9", lineHeight: 1.45 }}>{tip.explanation}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/* ---------- Details (main) ---------- */
const Details = ({ feedback }: { feedback: Feedback }) => {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12, width: "100%" }}>
      <Accordion>
        <AccordionItem id="tone-style">
          <AccordionHeader itemId="tone-style">
            <CategoryHeader title="Tone & Style" categoryScore={feedback.toneAndStyle.score} />
          </AccordionHeader>
          <AccordionContent itemId="tone-style">
            <CategoryContent tips={feedback.toneAndStyle.tips} />
          </AccordionContent>
        </AccordionItem>

        <AccordionItem id="content">
          <AccordionHeader itemId="content">
            <CategoryHeader title="Content" categoryScore={feedback.content.score} />
          </AccordionHeader>
          <AccordionContent itemId="content">
            <CategoryContent tips={feedback.content.tips} />
          </AccordionContent>
        </AccordionItem>

        <AccordionItem id="structure">
          <AccordionHeader itemId="structure">
            <CategoryHeader title="Structure" categoryScore={feedback.structure.score} />
          </AccordionHeader>
          <AccordionContent itemId="structure">
            <CategoryContent tips={feedback.structure.tips} />
          </AccordionContent>
        </AccordionItem>

        <AccordionItem id="skills">
          <AccordionHeader itemId="skills">
            <CategoryHeader title="Skills" categoryScore={feedback.skills.score} />
          </AccordionHeader>
          <AccordionContent itemId="skills">
            <CategoryContent tips={feedback.skills.tips} />
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
};

export default Details;
