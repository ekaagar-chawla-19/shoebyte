import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { ShoppingBag, RotateCcw, ArrowRight } from "lucide-react";
import MobileLayout from "@/components/MobileLayout";
import GeometricBackground from "@/components/GeometricBackground";
import FootScanViewer from "@/components/FootScanViewer";
import shoebyteLogo from "@/assets/shoebyte-logo.png";

const ResultsScreen = () => {
  const navigate = useNavigate();

  const measurements = [
    { label: "Right foot",   value: "27.3 cm" },
    { label: "Left foot",    value: "26.9 cm" },
    { label: "Width",        value: "Wide" },
    { label: "Arch",         value: "Medium" },
    { label: "Fit profile",  value: "Athletic Wide" },
  ];

  return (
    <MobileLayout>
      <GeometricBackground />
      <div className="relative z-10 px-6 pt-12 pb-8 safe-area-top safe-area-bottom min-h-screen flex flex-col">

        {/* Header */}
        <motion.div
          className="flex items-center justify-between mb-4"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div>
            <h1 className="text-xl font-display font-bold text-foreground">Your Fit Profile</h1>
            <p className="text-xs text-muted-foreground">Scan complete — results below</p>
          </div>
          <div className="flex items-center gap-1.5">
            <img src={shoebyteLogo} alt="ShoeByte" className="w-7 h-7 rounded-xl"
              style={{ border: "1.5px solid #5B6EE1", boxShadow: "0 0 8px rgba(91,110,225,0.45)" }} />
            <div>
              <p className="font-display font-bold text-foreground text-xs leading-none">ShoeByte</p>
              <p className="text-[9px] italic leading-none mt-0.5" style={{ color: "#8A7BFF" }}>No Size Fits All</p>
            </div>
          </div>
        </motion.div>

        {/* Rotating 3D foot model */}
        <motion.div
          className="relative rounded-2xl overflow-hidden mb-5"
          style={{ height: 210, background: "rgba(10,10,20,0.6)", border: "1px solid rgba(91,110,225,0.2)" }}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.15 }}
        >
          {/* Ambient glow corners */}
          <div className="absolute top-0 left-0 w-24 h-24 rounded-full"
            style={{ background: "rgba(91,110,225,0.12)", filter: "blur(24px)" }} />
          <div className="absolute bottom-0 right-0 w-24 h-24 rounded-full"
            style={{ background: "rgba(138,123,255,0.1)", filter: "blur(24px)" }} />

          <FootScanViewer mode="results" style={{ width: "100%", height: "100%" }} />

          {/* "Scan complete" chip */}
          <div
            className="absolute top-3 right-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full"
            style={{ background: "rgba(22,24,56,0.62)", backdropFilter: "blur(6px)", border: "1px solid rgba(138,123,255,0.4)" }}
          >
            <div className="w-1.5 h-1.5 rounded-full bg-primary" style={{ boxShadow: "0 0 6px #8A7BFF" }} />
            <span className="text-[9px] font-mono" style={{ color: "#8A7BFF" }}>Scan complete</span>
          </div>
        </motion.div>

        {/* Results card — gradient border */}
        <motion.div
          className="rounded-2xl mb-6"
          style={{ padding: "1.5px", background: "linear-gradient(135deg, #5B6EE1, #8A7BFF, #7C82D9)" }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className="rounded-2xl p-5" style={{ background: "hsl(var(--card))" }}>
            <h2 className="text-sm font-display font-semibold text-muted-foreground uppercase tracking-wider mb-4">
              Measurements
            </h2>
            <div className="space-y-3">
              {measurements.map(({ label, value }, i) => (
                <motion.div
                  key={label}
                  className="flex items-center justify-between"
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 + i * 0.08 }}
                >
                  <span className="text-sm text-muted-foreground">{label}</span>
                  <span
                    className="text-sm font-display font-bold"
                    style={
                      label === "Fit profile"
                        ? { background: "linear-gradient(135deg, #5B6EE1, #8A7BFF)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }
                        : { color: "hsl(var(--foreground))" }
                    }
                  >
                    {value}
                  </span>
                </motion.div>
              ))}
            </div>

            {/* Fit score bar */}
            <div className="mt-4 pt-4 border-t border-border">
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-xs text-muted-foreground">Overall Fit Score</span>
                <span className="text-sm font-bold" style={{ color: "#8A7BFF" }}>87 / 100</span>
              </div>
              <div className="h-2 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.08)" }}>
                <motion.div
                  className="h-full rounded-full"
                  style={{ background: "linear-gradient(90deg, #5B6EE1, #8A7BFF)" }}
                  initial={{ width: "0%" }}
                  animate={{ width: "87%" }}
                  transition={{ delay: 0.8, duration: 1, ease: "easeOut" }}
                />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Actions */}
        <div className="mt-auto space-y-3">
          <motion.button
            whileTap={{ scale: 0.97 }}
            onClick={() => navigate("/browse?mode=recommendations")}
            className="w-full rounded-2xl p-4 flex items-center justify-center gap-3 text-white font-display font-semibold"
            style={{ background: "linear-gradient(135deg, #5B6EE1, #8A7BFF)", boxShadow: "0 0 20px rgba(91,110,225,0.35)" }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.85 }}
          >
            <ShoppingBag className="w-5 h-5" />
            Find My Shoes
            <ArrowRight className="w-4 h-4" />
          </motion.button>

          <motion.button
            whileTap={{ scale: 0.97 }}
            onClick={() => navigate("/new-scan")}
            className="w-full rounded-2xl gradient-card geometric-border p-4 flex items-center justify-center gap-2 text-foreground font-display font-semibold text-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.95 }}
          >
            <RotateCcw className="w-4 h-4" />
            Scan Again
          </motion.button>
        </div>
      </div>
    </MobileLayout>
  );
};

export default ResultsScreen;
