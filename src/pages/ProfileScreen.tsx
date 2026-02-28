import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, User, Ruler, Footprints, Activity, Calendar } from "lucide-react";
import MobileLayout from "@/components/MobileLayout";
import GeometricBackground from "@/components/GeometricBackground";
import shoebyteLogo from "@/assets/shoebyte-logo.png";

const ProfileScreen = () => {
  const navigate = useNavigate();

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
            <h1 className="text-xl font-display font-bold text-foreground">Profile</h1>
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

        {/* Avatar + Name */}
        <motion.div
          className="text-center mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <div className="w-20 h-20 rounded-full gradient-primary mx-auto mb-3 flex items-center justify-center glow-primary">
            <User className="w-10 h-10 text-primary-foreground" />
          </div>
          <h2 className="font-display font-bold text-lg text-foreground">Alex Johnson</h2>
          <p className="text-xs text-muted-foreground">Member since 2025</p>
        </motion.div>

        {/* Profile Fields */}
        <motion.div
          className="rounded-2xl gradient-card geometric-border p-4 mb-6 space-y-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h2 className="text-sm font-display font-semibold text-muted-foreground uppercase tracking-wider">Personal Info</h2>
          {[
            { label: "Name", value: "Alex Johnson" },
            { label: "Email", value: "alex@example.com" },
            { label: "Preferred Unit", value: "US" },
          ].map(({ label, value }) => (
            <div key={label} className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">{label}</span>
              <span className="text-sm font-semibold text-foreground">{value}</span>
            </div>
          ))}
        </motion.div>

        {/* Fit Profile */}
        <motion.div
          className="rounded-2xl gradient-card geometric-border p-4 mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h2 className="text-sm font-display font-semibold text-muted-foreground uppercase tracking-wider mb-4">Fit Profile</h2>
          <div className="grid grid-cols-2 gap-3">
            {[
              { icon: Ruler, label: "Size", value: "US 10" },
              { icon: Footprints, label: "Width", value: "Medium" },
              { icon: Activity, label: "Arch", value: "Neutral" },
              { icon: Calendar, label: "Last Scan", value: "Today" },
            ].map(({ icon: Icon, label, value }) => (
              <div key={label} className="rounded-xl bg-muted/50 p-3">
                <Icon className="w-4 h-4 text-primary mb-1" />
                <p className="text-xs text-muted-foreground">{label}</p>
                <p className="text-sm font-display font-bold text-foreground">{value}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Activity Timeline */}
        <motion.div
          className="rounded-2xl gradient-card geometric-border p-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <h2 className="text-sm font-display font-semibold text-muted-foreground uppercase tracking-wider mb-4">Activity</h2>
          <div className="space-y-4">
            {[
              { action: "Completed foot scan", time: "Just now", dot: "bg-primary" },
              { action: "Created account", time: "Today", dot: "bg-secondary" },
              { action: "Browsed Running shoes", time: "Today", dot: "bg-muted-foreground" },
            ].map(({ action, time, dot }, i) => (
              <div key={i} className="flex items-start gap-3">
                <div className="flex flex-col items-center">
                  <div className={`w-2.5 h-2.5 rounded-full ${dot}`} />
                  {i < 2 && <div className="w-px h-8 bg-border" />}
                </div>
                <div>
                  <p className="text-sm text-foreground">{action}</p>
                  <p className="text-xs text-muted-foreground">{time}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </MobileLayout>
  );
};

export default ProfileScreen;
