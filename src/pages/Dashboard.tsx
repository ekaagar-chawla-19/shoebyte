import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  ScanLine, ShoppingBag, Settings, UserCircle,
  Bell, TrendingUp, Target, Heart, Star,
  Footprints, Mail, FileText,
} from "lucide-react";
import MobileLayout from "@/components/MobileLayout";
import GeometricBackground from "@/components/GeometricBackground";
import FootScanPreview from "@/components/FootScanPreview";
import shoebyteLogo from "@/assets/shoebyte-logo.png";

// ── Time-based greeting ──────────────────────────────────────────────────────
const getGreeting = () => {
  const h = new Date().getHours();
  if (h < 12) return "Good morning, Ekaagar";
  if (h < 18) return "Good afternoon, Ekaagar";
  return "Good evening, Ekaagar";
};

// ── Category gradient for trending tiles ─────────────────────────────────────
const CAT_GRADIENT: Record<string, string> = {
  Running: "linear-gradient(135deg, #5B6EE1 0%, #8A7BFF 100%)",
  Casual:  "linear-gradient(135deg, #7C82D9 0%, #5B6EE1 100%)",
  Trail:   "linear-gradient(135deg, #8A7BFF 0%, #7C82D9 100%)",
};

// ── Section heading with left accent ────────────────────────────────────────
const SectionHeading = ({
  label, action, onAction,
}: { label: string; action?: string; onAction?: () => void }) => (
  <div className="flex items-center justify-between mb-3">
    <h3
      className="font-display font-semibold text-sm text-foreground pl-3"
      style={{ borderLeft: "3px solid #5B6EE1" }}
    >
      {label}
    </h3>
    {action && (
      <button onClick={onAction} className="text-xs font-semibold" style={{ color: "#5B6EE1" }}>
        {action}
      </button>
    )}
  </div>
);

// ── Dashboard ────────────────────────────────────────────────────────────────
const Dashboard = () => {
  const navigate = useNavigate();

  const quickActions = [
    { icon: ScanLine,    label: "New Scan",  desc: "Find your fit",   onClick: () => navigate("/new-scan"), primary: true },
    { icon: ShoppingBag, label: "Browse",    desc: "Explore shoes",   onClick: () => navigate("/browse") },
    { icon: Settings,    label: "Settings",  desc: "Preferences",     onClick: () => navigate("/settings") },
    { icon: UserCircle,  label: "Profile",   desc: "Your info",       onClick: () => navigate("/profile") },
  ];

  const trendingShoes = [
    { name: "SB Velocity Pro", category: "Running", rating: 4.9 },
    { name: "SB CloudStride",  category: "Casual",  rating: 4.7 },
    { name: "SB TerraFlex",    category: "Trail",   rating: 4.8 },
  ];

  return (
    <MobileLayout>
      <GeometricBackground />

      {/* ── Sticky frosted-glass header ─────────────────────────────────── */}
      <div
        className="sticky top-0 z-30 px-5 pt-10 pb-3 safe-area-top"
        style={{
          backdropFilter: "blur(12px)",
          WebkitBackdropFilter: "blur(12px)",
          background: "rgba(10,10,15,0.78)",
        }}
      >
        <motion.div
          className="flex items-center justify-between"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-center gap-3">
            <motion.div
              className="relative flex-shrink-0"
              style={{ borderRadius: 16, border: "2px solid #5B6EE1" }}
              animate={{
                boxShadow: [
                  "0 0 0 0 rgba(91,110,225,0.55), 0 0 12px rgba(91,110,225,0.4)",
                  "0 0 0 5px rgba(91,110,225,0.12), 0 0 22px rgba(91,110,225,0.35)",
                  "0 0 0 0 rgba(91,110,225,0.55), 0 0 12px rgba(91,110,225,0.4)",
                ],
              }}
              transition={{ duration: 2.5, repeat: Infinity }}
            >
              <img
                src={shoebyteLogo}
                alt="ShoeByte"
                style={{ width: 52, height: 52, display: "block", borderRadius: 14 }}
              />
            </motion.div>
            <div>
              <h2
                className="font-display font-bold text-white leading-none"
                style={{ fontSize: 22, letterSpacing: "0.5px" }}
              >
                ShoeByte
              </h2>
              <p
                className="text-[12px] italic font-medium leading-none mt-1"
                style={{ color: "#8A7BFF", textShadow: "0 0 10px rgba(138,123,255,0.55)" }}
              >
                No Size Fits All
              </p>
            </div>
          </div>
          <motion.button
            className="w-10 h-10 rounded-full gradient-vivid flex items-center justify-center"
            whileTap={{ scale: 0.9 }}
          >
            <Bell className="w-4 h-4 text-primary-foreground" />
          </motion.button>
        </motion.div>
      </div>

      {/* ── Scrollable content ───────────────────────────────────────────── */}
      <div className="relative z-10 px-5 pb-6 safe-area-bottom">

        {/* Greeting — large and prominent */}
        <motion.div
          className="mt-4 mb-4"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
        >
          <p
            className="font-display font-bold text-foreground"
            style={{ fontSize: 22 }}
          >
            {getGreeting()} 👟
          </p>
          <p className="text-sm text-muted-foreground mt-0.5">
            Ready to find your perfect fit today?
          </p>
        </motion.div>

        {/* ── Hero card ──────────────────────────────────────────────────── */}
        <motion.div
          className="relative rounded-3xl overflow-hidden mb-4"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
        >
          <div className="absolute inset-0 gradient-vivid opacity-90" />
          <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-background/40" />
          <div className="absolute -bottom-6 -left-6 w-36 h-36 rounded-full border border-primary-foreground/10" />
          <motion.div
            className="absolute bottom-3 right-16 w-3 h-3 rounded-full bg-primary-foreground/30"
            animate={{ scale: [1, 1.5, 1], opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 2, repeat: Infinity }}
          />

          <div className="relative z-10 px-5 py-5 flex items-start justify-between gap-2">
            <div className="flex-1">
              <motion.div
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-foreground/15 backdrop-blur-sm mb-3"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <TrendingUp className="w-3 h-3 text-primary-foreground" />
                <span className="text-[10px] font-semibold text-primary-foreground uppercase tracking-wider">AI-Powered Fit</span>
              </motion.div>
              <h1 className="text-[19px] leading-tight font-display font-bold text-primary-foreground mb-1.5">
                Built Around You.<br />Down to the Last<br />Millimeter.
              </h1>
              <p className="text-primary-foreground/70 text-[11px] mb-4 leading-relaxed">
                Most shoes are made for<br />someone else. Yours won't be.
              </p>
              <motion.button
                whileTap={{ scale: 0.97 }}
                onClick={() => navigate("/new-scan")}
                className="px-5 py-2 rounded-2xl bg-primary-foreground/20 backdrop-blur-sm text-primary-foreground font-display font-semibold text-sm border border-primary-foreground/25"
              >
                Start Scanning →
              </motion.button>
            </div>
            <FootScanPreview />
          </div>

          <div className="absolute bottom-2 right-4 z-10" style={{ opacity: 0.18 }}>
            <span className="font-display font-bold text-white text-[10px] tracking-widest">SHOEBYTE</span>
          </div>
        </motion.div>

        {/* ── Trending Now (no images) ────────────────────────────────────── */}
        <motion.div
          className="mb-4"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <SectionHeading label="Trending Now" action="See all" onAction={() => navigate("/browse")} />
          <div className="flex items-center gap-1.5 mb-2.5">
            <Footprints className="w-3 h-3" style={{ color: "#8A7BFF" }} />
            <span className="text-[10px]" style={{ color: "#8A7BFF" }}>Recommended for your foot type</span>
          </div>

          <div className="flex gap-3 overflow-x-auto pb-1 scrollbar-none">
            {trendingShoes.map((shoe, i) => (
              <motion.div
                key={shoe.name}
                className="flex-shrink-0 w-36 rounded-2xl geometric-border p-3"
                style={{ background: "rgba(255,255,255,0.04)" }}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + i * 0.08 }}
              >
                {/* Colour strip instead of image */}
                <div
                  className="w-full h-2 rounded-full mb-3"
                  style={{ background: CAT_GRADIENT[shoe.category] }}
                />
                <p className="text-xs font-bold text-foreground leading-tight mb-1.5">{shoe.name}</p>
                <div className="flex items-center gap-1.5">
                  <span
                    className="text-[9px] px-1.5 py-0.5 rounded-full font-medium"
                    style={{ background: "rgba(91,110,225,0.2)", color: "#7C82D9" }}
                  >
                    {shoe.category}
                  </span>
                  <span className="flex items-center gap-0.5 text-[9px]" style={{ color: "#8A7BFF" }}>
                    <Star className="w-2.5 h-2.5 fill-current" />
                    {shoe.rating}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* ── Quick Actions ──────────────────────────────────────────────── */}
        <motion.div
          className="mb-4"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <SectionHeading label="Quick Actions" />
          <div className="flex gap-3 overflow-x-auto pb-1 scrollbar-none -mx-1 px-1">
            {quickActions.map((action, i) => (
              <motion.button
                key={action.label}
                whileTap={{ scale: 0.97 }}
                onClick={action.onClick}
                className={`flex-shrink-0 w-36 rounded-2xl p-3.5 text-left geometric-border transition-all ${
                  action.primary ? "gradient-primary glow-primary" : "gradient-card"
                }`}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + i * 0.07 }}
              >
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center mb-2.5 ${
                    action.primary ? "bg-primary-foreground/20" : "bg-primary/15"
                  }`}
                >
                  <action.icon className={`w-4 h-4 ${action.primary ? "text-primary-foreground" : "text-primary"}`} />
                </div>
                <p className={`font-display font-semibold text-sm leading-none mb-0.5 ${action.primary ? "text-primary-foreground" : "text-foreground"}`}>
                  {action.label}
                </p>
                <p className={`text-[11px] ${action.primary ? "text-primary-foreground/70" : "text-muted-foreground"}`}>
                  {action.desc}
                </p>
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* ── Stats Bar ─────────────────────────────────────────────────── */}
        <motion.div
          className="flex gap-3 mb-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          {[
            { label: "Scans",     value: "3",  Icon: ScanLine },
            { label: "Fit Score", value: "87", Icon: Target },
            { label: "Saved",     value: "2",  Icon: Heart },
          ].map(({ label, value, Icon }) => (
            <div
              key={label}
              className="flex-1 rounded-2xl p-3 text-center"
              style={{
                background: "linear-gradient(135deg, rgba(91,110,225,0.22), rgba(138,123,255,0.14))",
                border: "1px solid rgba(91,110,225,0.3)",
              }}
            >
              <Icon className="w-4 h-4 text-primary mx-auto mb-1" />
              <p className="text-lg font-display font-bold text-foreground">{value}</p>
              <p className="text-[10px] text-muted-foreground">{label}</p>
            </div>
          ))}
        </motion.div>

        {/* ── Footer ────────────────────────────────────────────────────── */}
        <motion.footer
          className="border-t pt-5 pb-2"
          style={{ borderColor: "rgba(91,110,225,0.2)" }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          {/* Brand row */}
          <div className="flex items-center justify-center gap-2 mb-4">
            <img src={shoebyteLogo} alt="ShoeByte" className="w-6 h-6 rounded-lg" />
            <span className="font-display font-bold text-sm text-foreground">ShoeByte</span>
            <span className="text-xs text-muted-foreground">© 2026</span>
          </div>

          {/* Links row */}
          <div className="flex items-center justify-center gap-4 mb-4">
            <button
              className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              <FileText className="w-3 h-3" />
              Terms &amp; Conditions
            </button>
            <span className="text-muted-foreground/30 text-xs">|</span>
            <button className="text-xs font-medium text-muted-foreground hover:text-foreground transition-colors">
              Privacy Policy
            </button>
          </div>

          {/* Contact */}
          <div className="flex items-center justify-center gap-1.5">
            <Mail className="w-3.5 h-3.5 text-muted-foreground" />
            <a
              href="mailto:hello@shoebyte.no"
              className="text-xs text-muted-foreground hover:text-foreground transition-colors"
            >
              hello@shoebyte.no
            </a>
          </div>

          <p className="text-center text-[10px] text-muted-foreground/50 mt-3">
            AI-powered fit technology · Made in Norway
          </p>
        </motion.footer>
      </div>
    </MobileLayout>
  );
};

export default Dashboard;
