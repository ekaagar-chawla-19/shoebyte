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
      setTimeout(() => navigate("/dashboard", { replace: true }), 500);
    }, 2500);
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

          {/* Orbiting dots */}
          <div className="relative">
            <motion.div
              className="absolute inset-0 flex items-center justify-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              <div className="w-40 h-40 relative">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-2 h-2 rounded-full bg-primary animate-orbit" />
                </div>
                <div className="absolute inset-0 flex items-center justify-center" style={{ animationDelay: "1s" }}>
                  <div className="w-1.5 h-1.5 rounded-full bg-secondary animate-orbit" style={{ animationDuration: "4s", animationDirection: "reverse" }} />
                </div>
              </div>
            </motion.div>

            <motion.img
              src={shoebyteLogo}
              alt="ShoeByte"
              className="w-32 h-32 relative z-10 rounded-3xl"
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 200, damping: 15 }}
            />
          </div>

          <motion.h1
            className="mt-6 text-3xl font-display font-bold gradient-primary-text"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            ShoeByte
          </motion.h1>

          <motion.p
            className="mt-2 text-sm text-muted-foreground"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            Your perfect fit, powered by AI
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SplashScreen;
