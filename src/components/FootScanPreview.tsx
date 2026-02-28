import { useEffect, useState } from "react";

const FootScanPreview = () => {
  const [labelsVisible, setLabelsVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLabelsVisible(true), 1000);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="relative flex-shrink-0" style={{ width: 108, height: 148 }}>
      {/* SVG Foot Silhouette */}
      <svg
        viewBox="0 0 108 148"
        width="108"
        height="148"
        className="absolute inset-0"
        style={{ filter: "drop-shadow(0 0 8px rgba(91,110,225,0.5))" }}
      >
        <defs>
          <clipPath id="footBodyClip">
            <path d="M 30 42 C 30 16 42 6 54 6 C 66 6 78 16 78 42 L 78 108 C 78 128 68 140 54 140 C 40 140 30 128 30 108 Z" />
          </clipPath>
        </defs>

        {/* Main foot body */}
        <path
          d="M 30 42 C 30 16 42 6 54 6 C 66 6 78 16 78 42 L 78 108 C 78 128 68 140 54 140 C 40 140 30 128 30 108 Z"
          fill="rgba(91,110,225,0.08)"
          stroke="#5B6EE1"
          strokeWidth="1.5"
          strokeOpacity="0.55"
        />

        {/* Inner arch dashed curve */}
        <path
          d="M 30 65 C 23 82 23 102 30 116"
          fill="none"
          stroke="#8A7BFF"
          strokeWidth="0.8"
          strokeOpacity="0.4"
          strokeDasharray="3 3"
        />

        {/* Toes: big toe (left) → pinky (right) */}
        <ellipse cx="37" cy="13" rx="6" ry="9"   fill="rgba(91,110,225,0.08)" stroke="#5B6EE1" strokeWidth="1.4" strokeOpacity="0.55" />
        <ellipse cx="46" cy="7"  rx="5.5" ry="8" fill="rgba(91,110,225,0.08)" stroke="#5B6EE1" strokeWidth="1.4" strokeOpacity="0.55" />
        <ellipse cx="55" cy="5"  rx="5.5" ry="8" fill="rgba(91,110,225,0.08)" stroke="#5B6EE1" strokeWidth="1.4" strokeOpacity="0.55" />
        <ellipse cx="64" cy="7"  rx="5" ry="7.5" fill="rgba(91,110,225,0.08)" stroke="#5B6EE1" strokeWidth="1.4" strokeOpacity="0.55" />
        <ellipse cx="72" cy="13" rx="4.5" ry="6.5" fill="rgba(91,110,225,0.08)" stroke="#5B6EE1" strokeWidth="1.4" strokeOpacity="0.55" />

        {/* Grid overlay clipped to foot body */}
        <g clipPath="url(#footBodyClip)" opacity="0.18">
          {[35, 55, 75, 95, 115, 135].map((y) => (
            <line key={y} x1="20" y1={y} x2="90" y2={y} stroke="#8A7BFF" strokeWidth="0.5" />
          ))}
          {[38, 54, 70].map((x) => (
            <line key={x} x1={x} y1="0" x2={x} y2="148" stroke="#8A7BFF" strokeWidth="0.5" />
          ))}
        </g>
      </svg>

      {/* Animated horizontal scan line */}
      <div
        className="animate-foot-scan absolute left-1 right-1"
        style={{
          height: 2,
          background: "linear-gradient(90deg, transparent, #8A7BFF 30%, #5B6EE1 70%, transparent)",
          boxShadow: "0 0 10px #8A7BFF, 0 0 20px rgba(91,110,225,0.6)",
          borderRadius: 1,
        }}
      />

      {/* Dot: Toe tip (middle toe) */}
      <div className="absolute" style={{ top: 5, left: 55, transform: "translate(-50%, -50%)" }}>
        <div
          className="animate-pulse-dot w-2.5 h-2.5 rounded-full bg-primary"
          style={{ boxShadow: "0 0 8px #8A7BFF" }}
        />
        {labelsVisible && (
          <span
            className="animate-label-fade absolute text-[7.5px] font-mono whitespace-nowrap"
            style={{ color: "#8A7BFF", left: 14, top: -2 }}
          >
            27.3cm
          </span>
        )}
      </div>

      {/* Dot: Arch midpoint (inner arch) */}
      <div className="absolute" style={{ top: 90, left: 24, transform: "translate(-50%, -50%)" }}>
        <div
          className="animate-pulse-dot w-2.5 h-2.5 rounded-full"
          style={{ backgroundColor: "#7C82D9", boxShadow: "0 0 8px #5B6EE1", animationDelay: "0.5s" }}
        />
        {labelsVisible && (
          <span
            className="animate-label-fade absolute text-[7.5px] font-mono whitespace-nowrap"
            style={{ color: "#8A7BFF", left: 14, top: -2 }}
          >
            Med Arch
          </span>
        )}
      </div>

      {/* Dot: Heel center */}
      <div className="absolute" style={{ top: 138, left: 54, transform: "translate(-50%, -50%)" }}>
        <div
          className="animate-pulse-dot w-2.5 h-2.5 rounded-full bg-primary"
          style={{ boxShadow: "0 0 8px #8A7BFF", animationDelay: "1s" }}
        />
        {labelsVisible && (
          <span
            className="animate-label-fade absolute text-[7.5px] font-mono whitespace-nowrap"
            style={{ color: "#8A7BFF", left: 14, top: -2 }}
          >
            Wide
          </span>
        )}
      </div>
    </div>
  );
};

export default FootScanPreview;
