import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { ScanLine, ShoppingBag, Settings, UserCircle } from "lucide-react";
import MobileLayout from "@/components/MobileLayout";
import GeometricBackground from "@/components/GeometricBackground";
import ActionCard from "@/components/ActionCard";
import shoebyteLogo from "@/assets/shoebyte-logo.png";

const Dashboard = () => {
  const navigate = useNavigate();

  const actions = [
    { icon: ScanLine, label: "New Scan", description: "Find your perfect fit", onClick: () => navigate("/new-scan"), variant: "primary" as const },
    { icon: ShoppingBag, label: "Browse", description: "Explore shoes", onClick: () => navigate("/browse") },
    { icon: Settings, label: "Settings", description: "App preferences", onClick: () => navigate("/settings") },
    { icon: UserCircle, label: "Profile", description: "Update your info", onClick: () => navigate("/profile") },
  ];

  return (
    <MobileLayout>
      <GeometricBackground />
      <div className="relative z-10 px-6 pt-14 pb-8 safe-area-top safe-area-bottom min-h-screen flex flex-col">
        {/* Header */}
        <motion.div
          className="flex items-center gap-3 mb-8"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <img src={shoebyteLogo} alt="ShoeByte" className="w-10 h-10 rounded-xl" />
          <div>
            <h2 className="font-display font-bold text-lg text-foreground">ShoeByte</h2>
            <p className="text-xs text-muted-foreground">Ready to find your fit</p>
          </div>
        </motion.div>

        {/* Hero Section */}
        <motion.div
          className="relative rounded-3xl overflow-hidden gradient-primary p-6 mb-8 glow-primary"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
        >
          <div className="absolute top-3 right-3 w-24 h-24 rounded-full border-2 border-primary-foreground/10" />
          <div className="absolute -bottom-4 -right-4 w-32 h-32 rounded-full border-2 border-primary-foreground/10" />
          <div className="relative z-10">
            <h1 className="text-2xl font-display font-bold text-primary-foreground mb-2">
              Your Feet,<br />Perfectly Fit
            </h1>
            <p className="text-primary-foreground/70 text-sm mb-4">
              Scan your feet with AI and discover shoes that fit like they were made for you.
            </p>
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate("/new-scan")}
              className="px-5 py-2.5 rounded-xl bg-primary-foreground/20 backdrop-blur-sm text-primary-foreground font-display font-semibold text-sm border border-primary-foreground/20"
            >
              Start Scanning →
            </motion.button>
          </div>
        </motion.div>

        {/* Action Grid */}
        <motion.div
          className="grid grid-cols-2 gap-3 flex-1"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          {actions.map((action, i) => (
            <motion.div
              key={action.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + i * 0.08 }}
            >
              <ActionCard {...action} />
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom Stats */}
        <motion.div
          className="mt-6 flex gap-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          {[
            { label: "Scans", value: "0" },
            { label: "Fit Score", value: "—" },
            { label: "Saved", value: "0" },
          ].map((stat) => (
            <div key={stat.label} className="flex-1 rounded-xl gradient-card geometric-border p-3 text-center">
              <p className="text-lg font-display font-bold text-foreground">{stat.value}</p>
              <p className="text-xs text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </MobileLayout>
  );
};

export default Dashboard;
