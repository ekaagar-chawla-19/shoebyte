import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Upload, Image, ScanLine } from "lucide-react";
import MobileLayout from "@/components/MobileLayout";
import GeometricBackground from "@/components/GeometricBackground";

type Phase = "select" | "preview" | "processing" | "transition";

const UploadScreen = () => {
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [phase, setPhase] = useState<Phase>("select");
  const [preview, setPreview] = useState<string | null>(null);

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setPreview(url);
    setPhase("preview");
  };

  const handleScan = () => {
    setPhase("processing");
    setTimeout(() => setPhase("transition"), 2000);
    setTimeout(() => navigate("/results", { replace: true }), 4000);
  };

  return (
    <MobileLayout>
      <GeometricBackground />
      <div className="relative z-10 px-6 pt-14 pb-8 safe-area-top safe-area-bottom min-h-screen flex flex-col">
        <motion.button
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={() => navigate("/new-scan")}
          className="flex items-center gap-2 text-muted-foreground mb-8"
        >
          <ArrowLeft className="w-5 h-5" />
          <span className="text-sm">Back</span>
        </motion.button>

        <AnimatePresence mode="wait">
          {phase === "select" && (
            <motion.div
              key="select"
              className="flex-1 flex flex-col items-center justify-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <div className="w-32 h-32 rounded-full gradient-card geometric-border flex items-center justify-center mb-6">
                <Image className="w-12 h-12 text-primary" />
              </div>
              <h1 className="text-xl font-display font-bold text-foreground mb-2">Upload Your Photo</h1>
              <p className="text-sm text-muted-foreground mb-8 text-center max-w-xs">
                Take a photo of both feet from above, standing on a flat surface.
              </p>
              <input ref={fileInputRef} type="file" accept="image/*" onChange={handleFile} className="hidden" />
              <motion.button
                whileTap={{ scale: 0.97 }}
                onClick={() => fileInputRef.current?.click()}
                className="px-8 py-4 rounded-2xl gradient-primary glow-primary text-primary-foreground font-display font-semibold flex items-center gap-3"
              >
                <Upload className="w-5 h-5" />
                Choose Photo
              </motion.button>
            </motion.div>
          )}

          {phase === "preview" && preview && (
            <motion.div
              key="preview"
              className="flex-1 flex flex-col items-center justify-center"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
            >
              <div className="relative rounded-3xl overflow-hidden mb-6 geometric-border">
                <img src={preview} alt="Upload preview" className="w-64 h-64 object-cover" />
                <div className="absolute inset-0 border-2 border-primary/20 rounded-3xl" />
              </div>
              <motion.button
                whileTap={{ scale: 0.97 }}
                onClick={handleScan}
                className="px-8 py-4 rounded-2xl gradient-primary glow-primary text-primary-foreground font-display font-semibold flex items-center gap-3"
              >
                <ScanLine className="w-5 h-5" />
                Scan Image
              </motion.button>
              <button
                onClick={() => { setPhase("select"); setPreview(null); }}
                className="mt-3 text-sm text-muted-foreground"
              >
                Choose different photo
              </button>
            </motion.div>
          )}

          {(phase === "processing" || phase === "transition") && (
            <motion.div
              key="processing"
              className="flex-1 flex flex-col items-center justify-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <div className="relative w-40 h-40 mb-8">
                <motion.div
                  className="absolute inset-0 rounded-full border-2 border-primary/40"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                />
                <motion.div
                  className="absolute inset-4 rounded-full border-2 border-secondary/40"
                  animate={{ rotate: -360 }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                />
                <div className="absolute inset-8 rounded-full gradient-primary glow-primary flex items-center justify-center">
                  <ScanLine className="w-10 h-10 text-primary-foreground" />
                </div>
              </div>
              <h2 className="text-lg font-display font-bold text-foreground mb-2">
                {phase === "processing" ? "Analyzing your photo..." : "Almost there..."}
              </h2>
              <div className="w-48 h-1.5 rounded-full bg-muted overflow-hidden">
                <motion.div
                  className="h-full rounded-full gradient-primary"
                  initial={{ width: "0%" }}
                  animate={{ width: phase === "processing" ? "60%" : "95%" }}
                  transition={{ duration: 1.5 }}
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MobileLayout>
  );
};

export default UploadScreen;
