import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import shoebyteLogo from "@/assets/shoebyte-logo.png";

const SplashScreen = () => {
  const navigate = useNavigate();
  const [show, setShow] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShow(false);
      setTimeout(() => navigate("/dashboard", { replace: true }), 400);
    }, 1500);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-background"
          exit={{ opacity: 0, scale: 1.1 }}
          transition={{ duration: 0.5 }}
        >
          {/* Ambient blobs */}
          <div className="ambient-blob w-[300px] h-[300px] bg-primary top-1/4 left-1/4 absolute animate-pulse-glow" />
          <div className="ambient-blob w-[250px] h-[250px] bg-secondary bottom-1/4 right-1/4 absolute animate-pulse-glow" style={{ animationDelay: "1s" }} />

          {/* Logo centerpiece */}
          <div className="relative flex items-center justify-center">
            {/* Orbiting dots */}
            <motion.div
              className="absolute inset-0 flex items-center justify-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              <div className="w-48 h-48 relative">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-2 h-2 rounded-full bg-primary animate-orbit" />
                </div>
                <div className="absolute inset-0 flex items-center justify-center" style={{ animationDelay: "1s" }}>
                  <div className="w-1.5 h-1.5 rounded-full bg-secondary animate-orbit" style={{ animationDuration: "4s", animationDirection: "reverse" }} />
                </div>
              </div>
            </motion.div>

            {/* Pulsing glow ring behind logo */}
            <div
              className="absolute rounded-3xl animate-logo-glow-pulse"
              style={{
                width: 156,
                height: 156,
                background: "linear-gradient(135deg, #4F46E5, #06B6D4)",
                filter: "blur(18px)",
              }}
            />

            {/* Logo — fills the rectangle */}
            <motion.img
              src={shoebyteLogo}
              alt="ShoeByte"
              className="relative z-10"
              style={{ width: 148, height: 148, borderRadius: 32 }}
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 200, damping: 15 }}
            />
          </div>

          <motion.h1
            className="mt-8 text-3xl font-display font-bold gradient-primary-text"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            ShoeByte
          </motion.h1>

          <motion.p
            className="mt-1 text-sm italic font-medium"
            style={{ color: "#06B6D4" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
          >
            No Size Fits All
          </motion.p>

          <motion.p
            className="mt-2 text-xs text-muted-foreground"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
          >
            Your perfect fit, powered by AI
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SplashScreen;
