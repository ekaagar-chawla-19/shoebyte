import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { X, AlertCircle, Footprints } from "lucide-react";
import MobileLayout from "@/components/MobileLayout";

type ScanStatus = "initializing" | "detecting" | "scanning" | "complete" | "error";

const ScannerScreen = () => {
  const navigate = useNavigate();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [status, setStatus] = useState<ScanStatus>("initializing");
  const [errorMsg, setErrorMsg] = useState("");
  const streamRef = useRef<MediaStream | null>(null);
  const [scanProgress, setScanProgress] = useState(0);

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
        setTimeout(() => setStatus("scanning"), 2000);
        setTimeout(() => setStatus("complete"), 6000);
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

  // Animate scan progress
  useEffect(() => {
    if (status === "scanning") {
      const interval = setInterval(() => {
        setScanProgress((prev) => Math.min(prev + 2, 95));
      }, 100);
      return () => clearInterval(interval);
    }
    if (status === "complete") {
      setScanProgress(100);
    }
  }, [status]);

  useEffect(() => {
    if (status === "complete") {
      const timer = setTimeout(() => navigate("/results", { replace: true }), 1500);
      return () => clearTimeout(timer);
    }
  }, [status, navigate]);

  const statusLabels: Record<ScanStatus, string> = {
    initializing: "Starting camera...",
    detecting: "Positioning...",
    scanning: "Scanning feet...",
    complete: "Scan complete!",
    error: "Error",
  };

  const isActive = status === "detecting" || status === "scanning";

  return (
    <MobileLayout>
      <div className="relative min-h-screen bg-background">
        {/* Camera Feed */}
        <div className="absolute inset-0">
          <video ref={videoRef} className="w-full h-full object-cover" playsInline muted />
          <div className="absolute inset-0 bg-background/30" />

          {/* Scanner overlay */}
          {(isActive || status === "complete") && (
            <div className="absolute inset-0 flex items-center justify-center">
              {/* Scanner frame */}
              <div className="relative w-72 h-80">
                {/* Corner brackets */}
                {[
                  "top-0 left-0 border-t-2 border-l-2 rounded-tl-2xl",
                  "top-0 right-0 border-t-2 border-r-2 rounded-tr-2xl",
                  "bottom-0 left-0 border-b-2 border-l-2 rounded-bl-2xl",
                  "bottom-0 right-0 border-b-2 border-r-2 rounded-br-2xl",
                ].map((pos, i) => (
                  <div
                    key={i}
                    className={`absolute w-12 h-12 ${pos} animate-corner-pulse`}
                    style={{
                      borderColor: status === "complete" ? "hsl(150, 80%, 50%)" : "hsl(var(--primary))",
                      animationDelay: `${i * 0.2}s`,
                    }}
                  />
                ))}

                {/* Scan line */}
                {status === "scanning" && (
                  <div className="absolute left-2 right-2 h-0.5 animate-scan-line" style={{ filter: "blur(0.5px)" }}>
                    <div className="w-full h-full bg-gradient-to-r from-transparent via-primary to-transparent" />
                    <div className="w-full h-8 -mt-4 bg-gradient-to-b from-primary/20 to-transparent" />
                  </div>
                )}

                {/* Pulsing rings */}
                {isActive && (
                  <>
                    <motion.div
                      className="absolute inset-0 rounded-3xl border border-primary/20 animate-scanner-ring"
                    />
                    <motion.div
                      className="absolute -inset-4 rounded-3xl border border-secondary/10 animate-scanner-ring"
                      style={{ animationDelay: "0.5s" }}
                    />
                    <motion.div
                      className="absolute -inset-8 rounded-3xl border border-accent/10 animate-scanner-ring"
                      style={{ animationDelay: "1s" }}
                    />
                  </>
                )}

                {/* Grid overlay during scanning */}
                {status === "scanning" && (
                  <div className="absolute inset-4 overflow-hidden rounded-2xl opacity-20">
                    <div className="w-full h-[200%] animate-grid-sweep"
                      style={{
                        backgroundImage: `
                          linear-gradient(to right, hsl(var(--primary) / 0.3) 1px, transparent 1px),
                          linear-gradient(to bottom, hsl(var(--primary) / 0.3) 1px, transparent 1px)
                        `,
                        backgroundSize: "20px 20px",
                      }}
                    />
                  </div>
                )}

                {/* Center icon */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.div
                    animate={status === "complete" ? { scale: [1, 1.2, 1] } : { opacity: [0.4, 0.8, 0.4] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    <Footprints
                      className="w-12 h-12"
                      style={{ color: status === "complete" ? "hsl(150, 80%, 50%)" : "hsl(var(--primary))" }}
                    />
                  </motion.div>
                </div>

                {/* Completion flash */}
                {status === "complete" && (
                  <motion.div
                    className="absolute inset-0 rounded-3xl"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: [0, 0.4, 0] }}
                    transition={{ duration: 0.8 }}
                    style={{ background: "radial-gradient(circle, hsl(150, 80%, 50%, 0.3), transparent)" }}
                  />
                )}
              </div>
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
            className="w-10 h-10 rounded-full bg-background/60 backdrop-blur-md flex items-center justify-center geometric-border"
          >
            <X className="w-5 h-5 text-foreground" />
          </motion.button>
          {isActive && (
            <motion.div
              className="px-3 py-1.5 rounded-full bg-background/60 backdrop-blur-md geometric-border"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <span className="text-xs font-display font-semibold text-primary">{scanProgress}%</span>
            </motion.div>
          )}
        </div>

        {/* Status panel */}
        <div className="absolute bottom-0 left-0 right-0 z-20 p-5 safe-area-bottom">
          <motion.div
            className="rounded-3xl bg-background/85 backdrop-blur-2xl p-5 geometric-border-bright"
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
                      className="px-5 py-2.5 rounded-2xl gradient-primary text-primary-foreground text-sm font-semibold"
                    >
                      Upload Photo Instead
                    </button>
                  </>
                ) : (
                  <>
                    <p className={`font-display font-semibold text-base ${
                      status === "complete" ? "text-green-400" : "gradient-vivid-text"
                    }`}>
                      {statusLabels[status]}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {status === "initializing" && "Preparing your camera..."}
                      {status === "detecting" && "Place both feet in the frame"}
                      {status === "scanning" && "Hold still — measuring dimensions"}
                      {status === "complete" && "Redirecting to results..."}
                    </p>
                    {status !== "complete" && (
                      <div className="mt-4 h-2 rounded-full bg-muted overflow-hidden">
                        <motion.div
                          className="h-full rounded-full gradient-vivid"
                          style={{ width: `${scanProgress}%` }}
                          transition={{ duration: 0.3 }}
                        />
                      </div>
                    )}
                    {status === "detecting" && (
                      <button
                        onClick={() => setStatus("scanning")}
                        className="mt-3 px-4 py-2 rounded-xl bg-muted text-xs text-muted-foreground font-semibold"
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
