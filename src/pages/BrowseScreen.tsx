import { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Star, ShoppingCart } from "lucide-react";
import MobileLayout from "@/components/MobileLayout";
import GeometricBackground from "@/components/GeometricBackground";
import shoebyteLogo from "@/assets/shoebyte-logo.png";

// ── Shoe SVG silhouette (right side profile) ──────────────────────────────────
const ShoeSilhouette = () => (
  <svg width="110" height="60" viewBox="0 0 110 60" fill="none" className="opacity-65">
    {/* Sole */}
    <path
      d="M 6 46 C 6 46 24 49 54 49 C 74 49 90 47 102 44 L 102 48 C 90 51 74 53 54 53 C 24 53 6 50 6 50 Z"
      fill="white" fillOpacity="0.35"
    />
    {/* Upper body */}
    <path
      d="M 10 46 C 16 42 20 33 20 28 C 20 20 24 13 38 11 C 52 9 64 11 74 16 C 84 21 92 28 94 36 C 96 40 97 44 97 44 L 10 46 Z"
      fill="white" fillOpacity="0.18"
    />
    {/* Upper outline */}
    <path
      d="M 10 46 C 16 42 20 33 20 28 C 20 20 24 13 38 11 C 52 9 64 11 74 16 C 84 21 92 28 94 36 C 96 40 97 44 97 44"
      stroke="white" strokeWidth="1.5" strokeLinecap="round" fill="none" opacity="0.65"
    />
    {/* Toe cap */}
    <path
      d="M 10 46 C 8 41 7 37 8 32 C 9 26 13 19 20 28"
      stroke="white" strokeWidth="1.2" fill="none" opacity="0.5"
    />
    {/* Lace lines */}
    <line x1="37" y1="20" x2="58" y2="20" stroke="white" strokeWidth="1" opacity="0.4" />
    <line x1="35" y1="25" x2="56" y2="25" stroke="white" strokeWidth="1" opacity="0.4" />
    <line x1="33" y1="30" x2="54" y2="30" stroke="white" strokeWidth="1" opacity="0.4" />
    {/* SB logo circle */}
    <circle cx="78" cy="32" r="6" stroke="white" strokeWidth="0.8" fill="none" opacity="0.45" />
    <text x="78" y="35.5" textAnchor="middle" fontSize="5.5" fill="white" opacity="0.5" fontFamily="sans-serif" fontWeight="bold">SB</text>
  </svg>
);

// ── Category gradient map ─────────────────────────────────────────────────────
const CAT_GRADIENT: Record<string, string> = {
  Running:  "linear-gradient(135deg, #5B6EE1 0%, #8A7BFF 100%)",
  Casual:   "linear-gradient(135deg, #7C82D9 0%, #5B6EE1 100%)",
  Sport:    "linear-gradient(135deg, #8A7BFF 0%, #7C82D9 100%)",
  Training: "linear-gradient(135deg, #5B6EE1 0%, #7C82D9 100%)",
};

// ── Product catalog ───────────────────────────────────────────────────────────
const SHOES = [
  { id:  1, name: "SB Velocity Pro",    category: "Running",  price: 1899, rating: 4.9 },
  { id:  2, name: "SB PaceRunner X",    category: "Running",  price: 1749, rating: 4.7 },
  { id:  3, name: "SB Marathon Elite",  category: "Running",  price: 2099, rating: 4.8 },
  { id:  4, name: "SB CloudStride",     category: "Casual",   price: 1599, rating: 4.7 },
  { id:  5, name: "SB UrbanStep",       category: "Casual",   price: 1449, rating: 4.6 },
  { id:  6, name: "SB DailyComfort",    category: "Casual",   price: 1299, rating: 4.5 },
  { id:  7, name: "SB TerraFlex",       category: "Sport",    price: 1799, rating: 4.8 },
  { id:  8, name: "SB CourtPro",        category: "Sport",    price: 1699, rating: 4.7 },
  { id:  9, name: "SB AgileX",          category: "Sport",    price: 1849, rating: 4.9 },
  { id: 10, name: "SB FlexTrainer",     category: "Training", price: 1549, rating: 4.6 },
  { id: 11, name: "SB PowerLift Pro",   category: "Training", price: 1649, rating: 4.7 },
  { id: 12, name: "SB CoreDrive",       category: "Training", price: 1499, rating: 4.5 },
];

const CATEGORIES = ["All", "Running", "Casual", "Sport", "Training"];

// ── Shoe card ─────────────────────────────────────────────────────────────────
const ShoeCard = ({ shoe, idx }: { shoe: typeof SHOES[0]; idx: number }) => {
  const [added, setAdded] = useState(false);

  return (
    <motion.div
      className="rounded-2xl overflow-hidden geometric-border flex flex-col"
      style={{ background: "hsl(var(--card))" }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.05 * idx }}
    >
      {/* Gradient header with shoe silhouette */}
      <div
        className="h-[110px] flex items-center justify-center relative overflow-hidden"
        style={{ background: CAT_GRADIENT[shoe.category] }}
      >
        <ShoeSilhouette />
        {/* SB watermark */}
        <div className="absolute bottom-2 right-2 opacity-30">
          <span className="text-[9px] font-bold text-white tracking-widest">SHOEBYTE</span>
        </div>
      </div>

      {/* Details */}
      <div className="p-3 flex flex-col gap-1.5 flex-1">
        <p className="font-display font-semibold text-sm text-foreground leading-tight">{shoe.name}</p>

        <div className="flex items-center gap-2">
          <span
            className="text-[9px] px-1.5 py-0.5 rounded-full font-semibold"
            style={{ background: "rgba(91,110,225,0.18)", color: "#7C82D9" }}
          >
            {shoe.category}
          </span>
          <span className="flex items-center gap-0.5 text-[9px]" style={{ color: "#8A7BFF" }}>
            <Star className="w-2.5 h-2.5 fill-current" />
            {shoe.rating}
          </span>
        </div>

        <div className="flex items-center justify-between mt-auto pt-1">
          <span className="text-sm font-bold text-foreground">
            {shoe.price.toLocaleString("no-NO")} NOK
          </span>
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => setAdded(true)}
            className="flex items-center gap-1 text-[10px] font-semibold px-2.5 py-1.5 rounded-lg"
            style={{
              background: added ? "rgba(138,123,255,0.2)" : "linear-gradient(135deg, #5B6EE1, #8A7BFF)",
              color: added ? "#8A7BFF" : "white",
            }}
          >
            <ShoppingCart className="w-3 h-3" />
            {added ? "Added" : "Add"}
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

// ── Browse Screen ─────────────────────────────────────────────────────────────
const BrowseScreen = () => {
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered = activeCategory === "All"
    ? SHOES
    : SHOES.filter((s) => s.category === activeCategory);

  return (
    <MobileLayout>
      <GeometricBackground />
      <div className="relative z-10 px-5 pt-14 pb-8 safe-area-top safe-area-bottom min-h-screen">

        {/* Header */}
        <motion.div
          className="flex items-center justify-between mb-6"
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
            <div>
              <h1 className="text-xl font-display font-bold text-foreground">Browse Shoes</h1>
              <p className="text-xs text-muted-foreground">ShoeByte original collection</p>
            </div>
          </div>
          {/* Mini brand */}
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

        {/* Banner */}
        <motion.div
          className="rounded-2xl gradient-vivid p-5 mb-5 relative overflow-hidden"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <div className="absolute top-2 right-2 w-20 h-20 rounded-full border border-primary-foreground/10" />
          <p className="font-display font-bold text-primary-foreground text-lg relative z-10">
            Original Collection
          </p>
          <p className="text-primary-foreground/70 text-xs relative z-10">
            {SHOES.length} styles — engineered for your exact fit
          </p>
        </motion.div>

        {/* Category filter */}
        <motion.div
          className="flex gap-2 mb-5 overflow-x-auto pb-1 scrollbar-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.15 }}
        >
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className="px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all"
              style={
                activeCategory === cat
                  ? { background: "linear-gradient(135deg, #5B6EE1, #8A7BFF)", color: "white", boxShadow: "0 0 14px rgba(91,110,225,0.4)" }
                  : { background: "hsl(var(--muted))", color: "hsl(var(--muted-foreground))" }
              }
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Products grid */}
        <motion.div
          className="grid grid-cols-2 gap-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          {filtered.map((shoe, i) => (
            <ShoeCard key={shoe.id} shoe={shoe} idx={i} />
          ))}
        </motion.div>
      </div>
    </MobileLayout>
  );
};

export default BrowseScreen;
