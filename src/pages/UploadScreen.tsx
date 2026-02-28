import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Upload, ScanLine } from "lucide-react";
import MobileLayout from "@/components/MobileLayout";
import GeometricBackground from "@/components/GeometricBackground";
import FootScanViewer from "@/components/FootScanViewer";
import shoebyteLogo from "@/assets/shoebyte-logo.png";

type Phase = "select" | "preview" | "processing";

// ── Foot outline SVG for the upload zone ──────────────────────────────────────
const FootOutlineIcon = () => (
  <svg width="60" height="80" viewBox="0 0 60 80" fill="none" className="mb-4">
    <path
      d="M 17 24 C 17 10 24 5 30 5 C 36 5 43 10 43 24 L 43 58 C 43 70 37 76 30 76 C 23 76 17 70 17 58 Z"
      stroke="#06B6D4" strokeWidth="1.5" fill="rgba(6,182,212,0.06)" strokeOpacity="0.7"
    />
    <ellipse cx="22" cy="8"  rx="4" ry="6" stroke="#06B6D4" strokeWidth="1.4" fill="rgba(6,182,212,0.06)" strokeOpacity="0.7" />
    <ellipse cx="27" cy="4"  rx="3.5" ry="5.5" stroke="#06B6D4" strokeWidth="1.4" fill="rgba(6,182,212,0.06)" strokeOpacity="0.7" />
    <ellipse cx="32" cy="3"  rx="3.5" ry="5.5" stroke="#06B6D4" strokeWidth="1.4" fill="rgba(6,182,212,0.06)" strokeOpacity="0.7" />
    <ellipse cx="37" cy="5"  rx="3" ry="5" stroke="#06B6D4" strokeWidth="1.4" fill="rgba(6,182,212,0.06)" strokeOpacity="0.7" />
    <ellipse cx="41" cy="9"  rx="2.5" ry="4" stroke="#06B6D4" strokeWidth="1.4" fill="rgba(6,182,212,0.06)" strokeOpacity="0.7" />
  </svg>
);

// ── Cycling status messages ───────────────────────────────────────────────────
const MSGS = [
  "Detecting foot outline...",
  "Measuring length & width...",
  "Analysing arch profile...",
  "Calculating fit geometry...",
  "Finalising measurements...",
];

const StatusCycler = () => {
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    const iv = setInterval(() => setIdx((i) => Math.min(i + 1, MSGS.length - 1)), 800);
    return () => clearInterval(iv);
  }, []);
  return (
    <AnimatePresence mode="wait">
      <motion.p
        key={idx}
        className="text-xs text-muted-foreground text-center"
        initial={{ opacity: 0, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -4 }}
        transition={{ duration: 0.25 }}
      >
        {MSGS[idx]}
      </motion.p>
    </AnimatePresence>
  );
};

// ── Upload Screen ─────────────────────────────────────────────────────────────
const UploadScreen = () => {
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [phase, setPhase] = useState<Phase>("select");
  const [preview, setPreview] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);

  // Measurement label state
  const [heelVisible, setHeelVisible] = useState(false);
  const [archVisible, setArchVisible] = useState(false);
  const [toeVisible,  setToeVisible]  = useState(false);

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setPreview(URL.createObjectURL(file));
    setPhase("preview");
  };

  const handleAnalyse = () => {
    setPhase("processing");
    setHeelVisible(false);
    setArchVisible(false);
    setToeVisible(false);
    setProgress(0);
    // Navigate to results after 4 s
    setTimeout(() => navigate("/results", { replace: true }), 4200);
  };

  // Animate progress bar
  useEffect(() => {
    if (phase !== "processing") return;
    const start = performance.now();
    const dur = 4000;
    let id: number;
    const tick = () => {
      const pct = Math.min(((performance.now() - start) / dur) * 100, 100);
      setProgress(pct);
      if (pct < 100) id = requestAnimationFrame(tick);
    };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [phase]);

  const handleMeasurement = (zone: "heel" | "arch" | "toe") => {
    if (zone === "heel") setHeelVisible(true);
    if (zone === "arch") setArchVisible(true);
    if (zone === "toe")  setToeVisible(true);
  };

  return (
    <MobileLayout>
      <GeometricBackground />

      {/* ── Processing screen (fullscreen overlay) ────────────────────── */}
      <AnimatePresence>
        {phase === "processing" && (
          <motion.div
            className="fixed inset-0 z-50 flex flex-col"
            style={{ background: "#0A0A0F", maxWidth: "448px", margin: "0 auto" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Dimmed uploaded photo as backdrop */}
            {preview && (
              <div className="absolute inset-0">
                <img src={preview} alt="" className="w-full h-full object-cover" style={{ opacity: 0.12 }} />
                <div className="absolute inset-0" style={{ background: "rgba(10,10,15,0.7)" }} />
              </div>
            )}

            {/* Header */}
            <div className="relative z-10 flex items-center justify-center pt-14 pb-2">
              <img src={shoebyteLogo} alt="ShoeByte" className="w-8 h-8 rounded-xl mr-2"
                style={{ border: "1.5px solid #4F46E5" }} />
              <span className="font-display font-bold text-white text-base">ShoeByte</span>
            </div>

            {/* Three.js canvas */}
            <div className="relative z-10 flex-1" style={{ minHeight: 0 }}>
              <FootScanViewer
                mode="scanning"
                onMeasurement={handleMeasurement}
                style={{ width: "100%", height: "100%" }}
              />

              {/* Measurement labels */}
              <AnimatePresence>
                {toeVisible && (
                  <motion.div
                    className="absolute top-6 left-5 animate-ping-in"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    style={{
                      background: "rgba(0,0,0,0.65)",
                      backdropFilter: "blur(6px)",
                      border: "1px solid rgba(6,182,212,0.6)",
                      borderRadius: 20,
                      padding: "6px 12px",
                    }}
                  >
                    <span className="text-xs font-mono" style={{ color: "#06B6D4" }}>● 27.3 cm</span>
                  </motion.div>
                )}
                {archVisible && (
                  <motion.div
                    className="absolute left-5 animate-ping-in"
                    style={{
                      top: "46%",
                      background: "rgba(0,0,0,0.65)",
                      backdropFilter: "blur(6px)",
                      border: "1px solid rgba(79,70,229,0.6)",
                      borderRadius: 20,
                      padding: "6px 12px",
                    }}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    <span className="text-xs font-mono" style={{ color: "#818CF8" }}>● Med Arch</span>
                  </motion.div>
                )}
                {heelVisible && (
                  <motion.div
                    className="absolute bottom-6 left-5 animate-ping-in"
                    style={{
                      background: "rgba(0,0,0,0.65)",
                      backdropFilter: "blur(6px)",
                      border: "1px solid rgba(6,182,212,0.6)",
                      borderRadius: 20,
                      padding: "6px 12px",
                    }}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    <span className="text-xs font-mono" style={{ color: "#06B6D4" }}>● Wide Fit</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Progress panel */}
            <div className="relative z-10 px-6 pt-3 pb-10 safe-area-bottom">
              <p className="font-display font-semibold text-white text-center text-sm mb-2">
                Analyzing foot geometry...
              </p>
              <StatusCycler />
              <div className="mt-3 h-2 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.1)" }}>
                <div
                  className="h-full rounded-full"
                  style={{
                    width: `${progress}%`,
                    background: "linear-gradient(90deg, #4F46E5, #06B6D4)",
                    transition: "width 0.1s linear",
                  }}
                />
              </div>
              <p className="text-[10px] text-muted-foreground text-center mt-1.5">
                {Math.round(progress)}%
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Normal flow (select / preview) ──────────────────────────────── */}
      <div className="relative z-10 px-6 pt-14 pb-8 safe-area-top safe-area-bottom min-h-screen flex flex-col">
        {/* Back + brand */}
        <div className="flex items-center justify-between mb-8">
          <motion.button
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            onClick={() => navigate("/new-scan")}
            className="flex items-center gap-2 text-muted-foreground"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="text-sm">Back</span>
          </motion.button>
          <div className="flex items-center gap-1.5">
            <img src={shoebyteLogo} alt="ShoeByte" className="w-7 h-7 rounded-xl"
              style={{ border: "1.5px solid #4F46E5", boxShadow: "0 0 8px rgba(79,70,229,0.45)" }} />
            <div>
              <p className="font-display font-bold text-foreground text-xs leading-none">ShoeByte</p>
              <p className="text-[9px] italic leading-none mt-0.5" style={{ color: "#06B6D4" }}>No Size Fits All</p>
            </div>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {/* ── Select phase ─────────────────────────────────────────── */}
          {phase === "select" && (
            <motion.div
              key="select"
              className="flex-1 flex flex-col items-center justify-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <h1 className="text-xl font-display font-bold text-foreground mb-2 text-center">
                Upload Your Foot Photo
              </h1>
              <p className="text-xs text-muted-foreground mb-7 text-center">
                For the most accurate fit analysis
              </p>

              {/* Upload zone with breathing border */}
              <div
                className="w-full rounded-3xl p-8 flex flex-col items-center justify-center text-center mb-6 animate-border-breathe"
                style={{
                  border: "2px dashed rgba(6,182,212,0.45)",
                  minHeight: 240,
                }}
              >
                <FootOutlineIcon />
                <p className="text-sm text-foreground font-medium mb-2 leading-snug">
                  Place your foot on an A4 sheet<br />of paper and take a photo<br />from directly above
                </p>
                <div
                  className="flex items-center gap-2 mt-4 px-3 py-2 rounded-xl"
                  style={{ background: "rgba(6,182,212,0.08)" }}
                >
                  <span className="text-sm">💡</span>
                  <p className="text-xs" style={{ color: "#06B6D4" }}>Good lighting = better results</p>
                </div>
              </div>

              <input ref={fileInputRef} type="file" accept="image/*" capture="environment" onChange={handleFile} className="hidden" />
              <motion.button
                whileTap={{ scale: 0.97 }}
                onClick={() => fileInputRef.current?.click()}
                className="w-full px-8 py-4 rounded-2xl text-white font-display font-semibold flex items-center justify-center gap-3"
                style={{ background: "linear-gradient(135deg, #4F46E5, #06B6D4)", boxShadow: "0 0 20px rgba(79,70,229,0.4)" }}
              >
                <Upload className="w-5 h-5" />
                Upload Photo
              </motion.button>
            </motion.div>
          )}

          {/* ── Preview phase ─────────────────────────────────────────── */}
          {phase === "preview" && preview && (
            <motion.div
              key="preview"
              className="flex-1 flex flex-col items-center justify-center"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
            >
              <h2 className="text-lg font-display font-bold text-foreground mb-5">Looking good!</h2>
              <div className="relative rounded-3xl overflow-hidden mb-6 geometric-border">
                <img src={preview} alt="Upload preview" className="w-64 h-64 object-cover" />
                <div className="absolute inset-0 border-2 border-primary/20 rounded-3xl" />
              </div>
              <motion.button
                whileTap={{ scale: 0.97 }}
                onClick={handleAnalyse}
                className="w-full px-8 py-4 rounded-2xl text-white font-display font-semibold flex items-center justify-center gap-3"
                style={{ background: "linear-gradient(135deg, #4F46E5, #06B6D4)", boxShadow: "0 0 20px rgba(79,70,229,0.4)" }}
              >
                <ScanLine className="w-5 h-5" />
                Analyse My Foot
              </motion.button>
              <button
                onClick={() => { setPhase("select"); setPreview(null); }}
                className="mt-3 text-sm text-muted-foreground"
              >
                Choose a different photo
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MobileLayout>
  );
};

export default UploadScreen;
