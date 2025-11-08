import { useEffect, useState } from "react";

const ScoreCircle = ({ score = 75 }: { score: number }) => {
  const radius = 40;
  const stroke = 8;
  const normalizedRadius = radius - stroke / 2;
  const circumference = 2 * Math.PI * normalizedRadius;
  const progress = Math.max(0, Math.min(1, score / 100));

  // animated progress from 0 -> progress
  const [animProgress, setAnimProgress] = useState(0);
  useEffect(() => {
    // animate to target value on mount
    const raf = requestAnimationFrame(() => setAnimProgress(progress));
    return () => cancelAnimationFrame(raf);
  }, [progress]);

  const strokeDashoffset = circumference * (1 - animProgress);

  return (
    <div
      className="relative w-[100px] h-[100px]"
      style={{
        display: "inline-block",
        filter: "drop-shadow(0 6px 18px rgba(192,86,255,0.12))",
      }}
      role="img"
      aria-label={`Score ${score} out of 100`}
    >
      <svg
        height="100%"
        width="100%"
        viewBox="0 0 100 100"
        className="transform -rotate-90"
        style={{ overflow: "visible" }}
      >
        <defs>
          {/* gradient for progress stroke */}
          <linearGradient id="score-grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#9B5CF6" />
            <stop offset="50%" stopColor="#FF6AC1" />
            <stop offset="100%" stopColor="#FFB86C" />
          </linearGradient>

          {/* subtle inner glow for progress */}
          <filter id="soft-glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* background track */}
        <circle
          cx="50"
          cy="50"
          r={normalizedRadius}
          stroke="rgba(255,255,255,0.06)"
          strokeWidth={stroke}
          fill="transparent"
        />

        {/* animated progress arc */}
        <circle
          cx="50"
          cy="50"
          r={normalizedRadius}
          stroke="url(#score-grad)"
          strokeWidth={stroke}
          fill="transparent"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          style={{
            transition: "stroke-dashoffset 800ms cubic-bezier(0.2,0.9,0.2,1)",
            filter: "url(#soft-glow)",
          }}
        />
      </svg>

      {/* Centered score number */}
      <div
        className="absolute inset-0 flex flex-col items-center justify-center"
        style={{ lineHeight: 1 }}
      >
        <span
          style={{
            fontWeight: 800,
            fontSize: 18,
            color: "#E8EAF6",
            letterSpacing: "-0.4px",
          }}
        >
          {`${score}`}
        </span>
        <span style={{ fontSize: 11, color: "#A6ACD9", marginTop: 2 }}>/ 100</span>
      </div>
    </div>
  );
};

export default ScoreCircle;
