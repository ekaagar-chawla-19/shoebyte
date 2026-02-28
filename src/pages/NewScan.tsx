import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Camera, Upload, ArrowLeft } from "lucide-react";
import MobileLayout from "@/components/MobileLayout";
import GeometricBackground from "@/components/GeometricBackground";
import shoebyteLogo from "@/assets/shoebyte-logo.png";

const NewScan = () => {
  const navigate = useNavigate();

  return (
    <MobileLayout>
      <GeometricBackground />
      <div className="relative z-10 px-6 pt-14 pb-8 safe-area-top safe-area-bottom min-h-screen flex flex-col">
        {/* Header */}
        <motion.div
          className="flex items-center justify-between mb-8"
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <button
            onClick={() => navigate("/dashboard")}
            className="flex items-center gap-2 text-muted-foreground"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="text-sm">Back</span>
          </button>
          {/* ShoeByte mini brand */}
          <div className="flex items-center gap-1.5">
            <img
              src={shoebyteLogo}
              alt="ShoeByte"
              className="w-7 h-7 rounded-xl"
              style={{ border: "1.5px solid #5B6EE1", boxShadow: "0 0 8px rgba(91,110,225,0.45)" }}
            />
            <div>
              <p className="font-display font-bold text-foreground text-xs leading-none">ShoeByte</p>
              <p className="text-[9px] italic leading-none mt-0.5" style={{ color: "#8A7BFF" }}>No Size Fits All</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="flex-1 flex flex-col items-center justify-center text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {/* Geometric visual */}
          <div className="relative w-48 h-48 mb-8">
            <motion.div
              className="absolute inset-0 rounded-full border-2 border-primary/30"
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 3, repeat: Infinity }}
            />
            <motion.div
              className="absolute inset-4 rounded-full border-2 border-secondary/30"
              animate={{ scale: [1, 1.15, 1] }}
              transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
            />
            <div className="absolute inset-8 rounded-full gradient-primary flex items-center justify-center glow-primary">
              <ScanIcon className="w-16 h-16 text-primary-foreground" />
            </div>
          </div>

          <h1 className="text-2xl font-display font-bold text-foreground mb-2">
            Start Your Fit Journey
          </h1>
          <p className="text-sm text-muted-foreground mb-10 max-w-xs">
            Choose how you'd like to measure your feet for the perfect shoe recommendation.
          </p>

          {/* CTAs */}
          <div className="w-full space-y-3">
            <motion.button
              whileTap={{ scale: 0.97 }}
              onClick={() => navigate("/scanner")}
              className="w-full rounded-2xl gradient-primary glow-primary p-4 flex items-center gap-4"
            >
              <div className="w-12 h-12 rounded-xl bg-primary-foreground/20 flex items-center justify-center">
                <Camera className="w-6 h-6 text-primary-foreground" />
              </div>
              <div className="text-left">
                <p className="font-display font-semibold text-primary-foreground">Live Scan</p>
                <p className="text-xs text-primary-foreground/70">Use your camera for real-time scanning</p>
              </div>
            </motion.button>

            <motion.button
              whileTap={{ scale: 0.97 }}
              onClick={() => navigate("/upload")}
              className="w-full rounded-2xl gradient-card geometric-border p-4 flex items-center gap-4"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/15 flex items-center justify-center">
                <Upload className="w-6 h-6 text-primary" />
              </div>
              <div className="text-left">
                <p className="font-display font-semibold text-foreground">Upload Photo</p>
                <p className="text-xs text-muted-foreground">Select a photo of your feet</p>
              </div>
            </motion.button>
          </div>
        </motion.div>
      </div>
    </MobileLayout>
  );
};

// Simple scan icon component
const ScanIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2" />
    <path d="M7 12h10" strokeDasharray="2 2" />
  </svg>
);

export default NewScan;
