import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { X, AlertCircle } from "lucide-react";
import MobileLayout from "@/components/MobileLayout";

type ScanStatus = "initializing" | "detecting" | "scanning" | "complete" | "error";

const ScannerScreen = () => {
  const navigate = useNavigate();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [status, setStatus] = useState<ScanStatus>("initializing");
  const [errorMsg, setErrorMsg] = useState("");
  const streamRef = useRef<MediaStream | null>(null);

  const startCamera = useCallback(async () => {
    const attempts = [
      { video: { facingMode: "environment" } },
      { video: { facingMode: "user" } },
      { video: true },
    ];

    for (const constraints of attempts) {
      try {
        const stream = await navigator.mediaDevices.getUserMedia(constraints);
        streamRef.current = stream;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          await videoRef.current.play();
        }
        setStatus("detecting");
        // Simulate detection progress
        setTimeout(() => setStatus("scanning"), 2000);
        setTimeout(() => setStatus("complete"), 5000);
        return;
      } catch {
        continue;
      }
    }
    setErrorMsg("Camera not available. Please grant permission or try uploading a photo.");
    setStatus("error");
  }, []);

  useEffect(() => {
    startCamera();
    return () => {
      streamRef.current?.getTracks().forEach((t) => t.stop());
    };
  }, [startCamera]);

  useEffect(() => {
    if (status === "complete") {
      const timer = setTimeout(() => navigate("/results", { replace: true }), 1000);
      return () => clearTimeout(timer);
    }
  }, [status, navigate]);

  const statusLabels: Record<ScanStatus, string> = {
    initializing: "Starting camera...",
    detecting: "Detecting feet...",
    scanning: "Scanning in progress...",
    complete: "Scan complete!",
    error: "Error",
  };

  const statusColors: Record<ScanStatus, string> = {
    initializing: "text-muted-foreground",
    detecting: "text-secondary",
    scanning: "text-primary",
    complete: "text-green-400",
    error: "text-destructive",
  };

  return (
    <MobileLayout>
      <div className="relative min-h-screen bg-background">
        {/* Camera Feed */}
        <div className="absolute inset-0">
          <video ref={videoRef} className="w-full h-full object-cover" playsInline muted />
          {/* Scan overlay */}
          {(status === "detecting" || status === "scanning") && (
            <div className="absolute inset-0">
              <div className="absolute inset-8 border-2 border-primary/40 rounded-3xl" />
              <div className="absolute left-8 right-8 h-0.5 bg-gradient-to-r from-transparent via-primary to-transparent animate-scan-line" />
            </div>
          )}
        </div>

        {/* Top bar */}
        <div className="absolute top-0 left-0 right-0 z-20 flex items-center justify-between p-6 safe-area-top">
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => {
              streamRef.current?.getTracks().forEach((t) => t.stop());
              navigate("/new-scan");
            }}
            className="w-10 h-10 rounded-full bg-background/60 backdrop-blur-md flex items-center justify-center"
          >
            <X className="w-5 h-5 text-foreground" />
          </motion.button>
        </div>

        {/* Status */}
        <div className="absolute bottom-0 left-0 right-0 z-20 p-6 safe-area-bottom">
          <motion.div
            className="rounded-2xl bg-background/80 backdrop-blur-xl p-5 geometric-border"
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={status}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                className="text-center"
              >
                {status === "error" ? (
                  <>
                    <AlertCircle className="w-8 h-8 text-destructive mx-auto mb-2" />
                    <p className="text-sm text-destructive mb-3">{errorMsg}</p>
                    <button
                      onClick={() => navigate("/upload")}
                      className="px-4 py-2 rounded-xl gradient-primary text-primary-foreground text-sm font-semibold"
                    >
                      Upload Photo Instead
                    </button>
                  </>
                ) : (
                  <>
                    <p className={`font-display font-semibold ${statusColors[status]}`}>
                      {statusLabels[status]}
                    </p>
                    {status !== "complete" && (
                      <div className="mt-3 h-1.5 rounded-full bg-muted overflow-hidden">
                        <motion.div
                          className="h-full rounded-full gradient-primary"
                          initial={{ width: "0%" }}
                          animate={{
                            width: status === "initializing" ? "20%" : status === "detecting" ? "50%" : "90%",
                          }}
                          transition={{ duration: 1.5 }}
                        />
                      </div>
                    )}
                    {status === "detecting" && (
                      <button
                        onClick={() => setStatus("scanning")}
                        className="mt-3 text-xs text-muted-foreground underline"
                      >
                        Start manually
                      </button>
                    )}
                  </>
                )}
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </MobileLayout>
  );
};

export default ScannerScreen;
