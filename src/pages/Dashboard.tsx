import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { ScanLine, ShoppingBag, Settings, UserCircle, Sparkles, TrendingUp } from "lucide-react";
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

  const trendingShoes = [
    { name: "Air Max", img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=200&h=200&fit=crop" },
    { name: "Ultra Boost", img: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=200&h=200&fit=crop" },
    { name: "Jordan 1", img: "https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=200&h=200&fit=crop" },
  ];

  return (
    <MobileLayout>
      <GeometricBackground />
      <div className="relative z-10 px-5 pt-12 pb-10 safe-area-top safe-area-bottom min-h-screen flex flex-col">
        {/* Header */}
        <motion.div
          className="flex items-center justify-between mb-7"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-center gap-3">
            <img src={shoebyteLogo} alt="ShoeByte" className="w-11 h-11 rounded-2xl border border-border" />
            <div>
              <h2 className="font-display font-bold text-lg text-foreground">ShoeByte</h2>
              <p className="text-xs text-muted-foreground">Hey there 👋</p>
            </div>
          </div>
          <motion.div
            className="w-9 h-9 rounded-full gradient-vivid flex items-center justify-center"
            whileTap={{ scale: 0.9 }}
          >
            <Sparkles className="w-4 h-4 text-primary-foreground" />
          </motion.div>
        </motion.div>

        {/* Hero Section */}
        <motion.div
          className="relative rounded-3xl overflow-hidden mb-7"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
        >
          {/* Multi-layer gradient bg */}
          <div className="absolute inset-0 gradient-vivid opacity-90" />
          <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-background/40" />
          
          {/* Decorative elements */}
          <div className="absolute top-4 right-4 w-28 h-28 rounded-full border border-primary-foreground/10" />
          <div className="absolute top-6 right-6 w-20 h-20 rounded-full border border-primary-foreground/8" />
          <div className="absolute -bottom-6 -left-6 w-36 h-36 rounded-full border border-primary-foreground/10" />
          <motion.div
            className="absolute bottom-3 right-3 w-3 h-3 rounded-full bg-primary-foreground/30"
            animate={{ scale: [1, 1.5, 1], opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          <motion.div
            className="absolute top-8 right-20 w-2 h-2 rounded-full bg-primary-foreground/20"
            animate={{ scale: [1, 2, 1], opacity: [0.2, 0.5, 0.2] }}
            transition={{ duration: 3, repeat: Infinity }}
          />

          <div className="relative z-10 p-6 py-8">
            <motion.div
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-foreground/15 backdrop-blur-sm mb-4"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <TrendingUp className="w-3 h-3 text-primary-foreground" />
              <span className="text-[10px] font-semibold text-primary-foreground uppercase tracking-wider">AI-Powered Fit</span>
            </motion.div>
            <h1 className="text-[26px] leading-tight font-display font-bold text-primary-foreground mb-2">
              Your Feet,<br />Perfectly Fit
            </h1>
            <p className="text-primary-foreground/70 text-sm mb-5 max-w-[220px]">
              Scan your feet with AI and discover shoes made for you.
            </p>
            <motion.button
              whileTap={{ scale: 0.95 }}
              whileHover={{ scale: 1.02 }}
              onClick={() => navigate("/new-scan")}
              className="px-6 py-3 rounded-2xl bg-primary-foreground/20 backdrop-blur-sm text-primary-foreground font-display font-semibold text-sm border border-primary-foreground/25 transition-all"
            >
              Start Scanning →
            </motion.button>
          </div>
        </motion.div>

        {/* Trending Shoes Row */}
        <motion.div
          className="mb-7"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-display font-semibold text-sm text-foreground">Trending Now</h3>
            <button onClick={() => navigate("/browse")} className="text-xs text-primary font-semibold">See all</button>
          </div>
          <div className="flex gap-3 overflow-x-auto pb-1 scrollbar-none">
            {trendingShoes.map((shoe, i) => (
              <motion.div
                key={shoe.name}
                className="flex-shrink-0 w-28"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + i * 0.1 }}
              >
                <div className="w-28 h-28 rounded-2xl overflow-hidden geometric-border-bright mb-2 relative group">
                  <img src={shoe.img} alt={shoe.name} className="w-full h-full object-cover transition-transform group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
                </div>
                <p className="text-xs font-semibold text-foreground text-center">{shoe.name}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Action Grid */}
        <motion.div
          className="grid grid-cols-2 gap-3"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          {actions.map((action, i) => (
            <motion.div
              key={action.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + i * 0.08 }}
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
          transition={{ delay: 0.7 }}
        >
          {[
            { label: "Scans", value: "0", icon: "📸" },
            { label: "Fit Score", value: "—", icon: "🎯" },
            { label: "Saved", value: "0", icon: "💜" },
          ].map((stat) => (
            <div key={stat.label} className="flex-1 rounded-2xl gradient-card geometric-border p-3 text-center">
              <p className="text-base mb-0.5">{stat.icon}</p>
              <p className="text-lg font-display font-bold text-foreground">{stat.value}</p>
              <p className="text-[10px] text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </MobileLayout>
  );
};

export default Dashboard;
