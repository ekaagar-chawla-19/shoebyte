import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { CheckCircle, ShoppingBag, RotateCcw, ArrowRight } from "lucide-react";
import MobileLayout from "@/components/MobileLayout";
import GeometricBackground from "@/components/GeometricBackground";

const ResultsScreen = () => {
  const navigate = useNavigate();

  const fitData = [
    { label: "Length", value: "26.5 cm", score: 95 },
    { label: "Width", value: "9.8 cm", score: 88 },
    { label: "Arch", value: "Medium", score: 92 },
    { label: "Volume", value: "Standard", score: 90 },
  ];

  return (
    <MobileLayout>
      <GeometricBackground />
      <div className="relative z-10 px-6 pt-14 pb-8 safe-area-top safe-area-bottom min-h-screen flex flex-col">
        {/* Header */}
        <motion.div
          className="text-center mb-8"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <motion.div
            className="w-16 h-16 rounded-full gradient-primary mx-auto mb-4 flex items-center justify-center glow-primary"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", delay: 0.2 }}
          >
            <CheckCircle className="w-8 h-8 text-primary-foreground" />
          </motion.div>
          <h1 className="text-2xl font-display font-bold text-foreground">Scan Complete!</h1>
          <p className="text-sm text-muted-foreground mt-1">Here's your foot profile</p>
        </motion.div>

        {/* Overall Score */}
        <motion.div
          className="rounded-2xl gradient-card geometric-border p-6 mb-6 text-center"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
        >
          <p className="text-sm text-muted-foreground mb-2">Recommended Size</p>
          <p className="text-5xl font-display font-bold gradient-primary-text">US 10</p>
          <p className="text-sm text-muted-foreground mt-2">EU 43 · UK 9</p>
        </motion.div>

        {/* Fit Metrics */}
        <motion.div
          className="space-y-3 mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          {fitData.map((item, i) => (
            <motion.div
              key={item.label}
              className="rounded-xl gradient-card geometric-border p-4 flex items-center justify-between"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 + i * 0.1 }}
            >
              <div>
                <p className="text-sm font-semibold text-foreground">{item.label}</p>
                <p className="text-xs text-muted-foreground">{item.value}</p>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-16 h-1.5 rounded-full bg-muted overflow-hidden">
                  <div className="h-full rounded-full gradient-primary" style={{ width: `${item.score}%` }} />
                </div>
                <span className="text-xs font-semibold text-primary">{item.score}%</span>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Actions */}
        <div className="mt-auto space-y-3">
          <motion.button
            whileTap={{ scale: 0.97 }}
            onClick={() => navigate("/browse?mode=recommendations")}
            className="w-full rounded-2xl gradient-primary glow-primary p-4 flex items-center justify-center gap-3 text-primary-foreground font-display font-semibold"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
          >
            <ShoppingBag className="w-5 h-5" />
            Shop Recommendations
            <ArrowRight className="w-4 h-4" />
          </motion.button>
          <motion.button
            whileTap={{ scale: 0.97 }}
            onClick={() => navigate("/new-scan")}
            className="w-full rounded-2xl gradient-card geometric-border p-4 flex items-center justify-center gap-2 text-foreground font-display font-semibold text-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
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
