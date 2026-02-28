import { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Bell, Moon, Vibrate, Globe, Shield, HelpCircle, Info, Trash2, Download } from "lucide-react";
import MobileLayout from "@/components/MobileLayout";
import GeometricBackground from "@/components/GeometricBackground";
import shoebyteLogo from "@/assets/shoebyte-logo.png";

const SettingsScreen = () => {
  const navigate = useNavigate();
  const [toggles, setToggles] = useState({
    notifications: true,
    darkMode: true,
    haptics: true,
    reducedMotion: false,
  });

  const toggle = (key: keyof typeof toggles) =>
    setToggles((prev) => ({ ...prev, [key]: !prev[key] }));

  return (
    <MobileLayout>
      <GeometricBackground />
      <div className="relative z-10 px-6 pt-14 pb-8 safe-area-top safe-area-bottom min-h-screen">
        <motion.div
          className="flex items-center justify-between mb-8"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate("/dashboard")}
              className="w-10 h-10 rounded-full bg-muted flex items-center justify-center"
            >
              <ArrowLeft className="w-5 h-5 text-foreground" />
            </button>
            <h1 className="text-xl font-display font-bold text-foreground">Settings</h1>
          </div>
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

        {/* Quick Toggles */}
        <motion.div
          className="rounded-2xl gradient-card geometric-border p-4 mb-6 space-y-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <h2 className="text-sm font-display font-semibold text-muted-foreground uppercase tracking-wider">Quick Settings</h2>
          {([
            { key: "notifications" as const, icon: Bell, label: "Notifications" },
            { key: "darkMode" as const, icon: Moon, label: "Dark Mode" },
            { key: "haptics" as const, icon: Vibrate, label: "Haptic Feedback" },
            { key: "reducedMotion" as const, icon: Globe, label: "Reduced Motion" },
          ]).map(({ key, icon: Icon, label }) => (
            <div key={key} className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-primary/15 flex items-center justify-center">
                  <Icon className="w-4 h-4 text-primary" />
                </div>
                <span className="text-sm text-foreground">{label}</span>
              </div>
              <button
                onClick={() => toggle(key)}
                className={`w-11 h-6 rounded-full transition-colors relative ${
                  toggles[key] ? "bg-primary" : "bg-muted"
                }`}
              >
                <div className={`w-5 h-5 rounded-full bg-primary-foreground absolute top-0.5 transition-transform ${
                  toggles[key] ? "translate-x-[22px]" : "translate-x-0.5"
                }`} />
              </button>
            </div>
          ))}
        </motion.div>

        {/* General */}
        <motion.div
          className="rounded-2xl gradient-card geometric-border p-4 mb-6 space-y-1"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h2 className="text-sm font-display font-semibold text-muted-foreground uppercase tracking-wider mb-3">General</h2>
          {[
            { icon: Globe, label: "Language", value: "English" },
            { icon: Shield, label: "Privacy", value: "" },
            { icon: Download, label: "Export Data", value: "" },
          ].map(({ icon: Icon, label, value }) => (
            <button key={label} className="flex items-center justify-between w-full py-3">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-primary/15 flex items-center justify-center">
                  <Icon className="w-4 h-4 text-primary" />
                </div>
                <span className="text-sm text-foreground">{label}</span>
              </div>
              <span className="text-xs text-muted-foreground">{value}</span>
            </button>
          ))}
        </motion.div>

        {/* Advanced */}
        <motion.div
          className="rounded-2xl gradient-card geometric-border p-4 space-y-1"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h2 className="text-sm font-display font-semibold text-muted-foreground uppercase tracking-wider mb-3">Advanced</h2>
          {[
            { icon: HelpCircle, label: "Help & Support", destructive: false },
            { icon: Info, label: "About ShoeByte", destructive: false },
            { icon: Trash2, label: "Clear All Data", destructive: true },
          ].map(({ icon: Icon, label, destructive }) => (
            <button key={label} className="flex items-center gap-3 w-full py-3">
              <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${destructive ? "bg-destructive/15" : "bg-primary/15"}`}>
                <Icon className={`w-4 h-4 ${destructive ? "text-destructive" : "text-primary"}`} />
              </div>
              <span className={`text-sm ${destructive ? "text-destructive" : "text-foreground"}`}>{label}</span>
            </button>
          ))}
        </motion.div>

        <p className="text-center text-xs text-muted-foreground mt-8">ShoeByte v1.0.0</p>
      </div>
    </MobileLayout>
  );
};

export default SettingsScreen;
