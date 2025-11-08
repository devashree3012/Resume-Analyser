// app/components/Navbar.tsx
import { Link } from "react-router";
import { useEffect, useState } from "react";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <style>{`
        @keyframes gradientShift {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        @keyframes magPulse {
          0% { box-shadow: 0 0 0px rgba(192,86,255,0.08); }
          50% { box-shadow: 0 0 18px rgba(192,86,255,0.22); }
          100% { box-shadow: 0 0 0px rgba(192,86,255,0.08); }
        }
        .nav-fade {
          transition: background 220ms ease, backdrop-filter 220ms ease, box-shadow 220ms ease;
        }
        .cta-animate {
          background-size: 200% 200%;
          animation: gradientShift 6s ease infinite;
        }
        .mag-glow { animation: magPulse 2.6s ease-in-out infinite; }
      `}</style>

      <nav
        role="navigation"
        aria-label="Main navigation"
        className={`w-full fixed top-0 left-0 z-50 nav-fade`}
        style={{
          background: scrolled
            ? "linear-gradient(180deg, rgba(11,14,42,0.86), rgba(27,30,71,0.88))"
            : "linear-gradient(180deg, rgba(11,14,42,0.62), rgba(27,30,71,0.6))",
          backdropFilter: "blur(8px)",
          WebkitBackdropFilter: "blur(8px)",
          borderBottom: "1px solid rgba(255,255,255,0.04)",
          height: 80,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 36px",
          gap: 20,
        }}
      >
        {/* Left: Brand */}
        <Link
          to="/"
          className="flex items-center"
          style={{ display: "flex", alignItems: "center", gap: 16, textDecoration: "none" }}
        >
          {/* --- Logo SVG --- */}
          <div
            aria-hidden
            style={{
              width: 48,
              height: 48,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: 6,
            }}
          >
            <svg
              width="38"
              height="38"
              viewBox="0 0 36 36"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              role="img"
              aria-label="Prepwise logo"
            >
              <defs>
                <linearGradient id="g1" x1="0" x2="1" y1="0" y2="1">
                  <stop offset="0" stopColor="#9B5CF6" />
                  <stop offset="0.55" stopColor="#FF6AC1" />
                  <stop offset="1" stopColor="#FFB86C" />
                </linearGradient>
                <linearGradient id="g2" x1="0" x2="1">
                  <stop offset="0" stopColor="#00C2FF" />
                  <stop offset="1" stopColor="#38BDF8" />
                </linearGradient>
                <filter id="soft" x="-50%" y="-50%" width="200%" height="200%">
                  <feGaussianBlur stdDeviation="1.2" result="b" />
                  <feBlend in="SourceGraphic" in2="b" />
                </filter>
              </defs>

              <rect
                x="2.5"
                y="2.5"
                width="18"
                height="22"
                stroke="rgba(232,234,246,0.14)"
                strokeWidth="1.4"
                fill="rgba(232,234,246,0.02)"
              />
              <line
                x1="6"
                y1="8.2"
                x2="18"
                y2="8.2"
                stroke="rgba(232,234,246,0.6)"
                strokeWidth="0.9"
                strokeLinecap="round"
              />
              <line
                x1="6"
                y1="11"
                x2="15"
                y2="11"
                stroke="rgba(232,234,246,0.42)"
                strokeWidth="0.85"
                strokeLinecap="round"
              />
              <line
                x1="6"
                y1="13.8"
                x2="13"
                y2="13.8"
                stroke="rgba(232,234,246,0.42)"
                strokeWidth="0.85"
                strokeLinecap="round"
              />
              <g transform="translate(14,12)">
                <circle cx="7.5" cy="8.5" r="4.2" stroke="url(#g1)" strokeWidth="1.6" fill="rgba(192,86,255,0.06)" />
                <line
                  x1="10.2"
                  y1="11.2"
                  x2="13.8"
                  y2="14.8"
                  stroke="url(#g2)"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
                <circle cx="7.2" cy="7.9" r="1.0" fill="rgba(255,255,255,0.08)" />
              </g>
              <g opacity="0.18" filter="url(#soft)">
                <circle cx="21.5" cy="20.5" r="6.6" fill="url(#g1)" />
              </g>
            </svg>
          </div>

          {/* --- Brand Text (larger now) --- */}
          <div style={{ lineHeight: 1.1 }}>
            <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
              <span
                style={{
                  color: "#E8EAF6",
                  fontWeight: 800,
                  fontSize: 22,
                  letterSpacing: -0.3,
                }}
              >
                PREPWISE
              </span>
              <span style={{ color: "#C056FF", fontWeight: 800, fontSize: 22 }}>AI</span>
            </div>
            <div style={{ color: "#A6ACD9", fontSize: 14, marginTop: 4 }}>Resume Insights</div>
          </div>
        </Link>

        {/* Right: actions */}
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
            <Link
              to="/resumes"
              style={{
                color: "#A6ACD9",
                fontSize: 15,
                textDecoration: "none",
                padding: "6px 10px",
              }}
            >
              Resumes
            </Link>
            <Link
              to="/about"
              style={{
                color: "#A6ACD9",
                fontSize: 15,
                textDecoration: "none",
                padding: "6px 10px",
              }}
            >
              About
            </Link>
          </div>

          {/* CTA: Upload button (animated gradient) */}
          <Link
            to="/upload"
            className="cta-animate"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              padding: "11px 18px",
              fontSize: 15,
              fontWeight: 600,
              color: "#FFF",
              textDecoration: "none",
              backgroundImage: "linear-gradient(90deg, #9B5CF6 0%, #FF6AC1 50%, #FFB86C 100%)",
              border: "1px solid rgba(255,255,255,0.06)",
              boxShadow: "0 10px 30px rgba(192,86,255,0.14)",
              transformOrigin: "center",
              backgroundSize: "200% 200%",
              borderRadius: 0,
              transition: "box-shadow 220ms ease, transform 160ms ease",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.boxShadow = "0 12px 40px rgba(192,86,255,0.26)";
              (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.boxShadow = "0 10px 30px rgba(192,86,255,0.14)";
              (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
            }}
          >
            + Upload Resume
          </Link>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
