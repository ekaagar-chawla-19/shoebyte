import { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate, useSearchParams } from "react-router-dom";
import { ArrowLeft, Heart, Star } from "lucide-react";
import MobileLayout from "@/components/MobileLayout";
import GeometricBackground from "@/components/GeometricBackground";

const categories = ["All", "Running", "Casual", "Training", "Walking", "Basketball"];

const shoes = [
  { id: 1, name: "AeroStride Pro", brand: "ShoeByte", price: 189, rating: 4.8, fit: 96, category: "Running", color: "hsl(258, 87%, 51%)" },
  { id: 2, name: "CloudWalk Elite", brand: "ShoeByte", price: 159, rating: 4.6, fit: 92, category: "Casual", color: "hsl(220, 90%, 56%)" },
  { id: 3, name: "FlexMotion X", brand: "ShoeByte", price: 219, rating: 4.9, fit: 94, category: "Training", color: "hsl(258, 87%, 51%)" },
  { id: 4, name: "UrbanGlide", brand: "ShoeByte", price: 129, rating: 4.5, fit: 89, category: "Walking", color: "hsl(220, 90%, 56%)" },
  { id: 5, name: "CourtBlaze", brand: "ShoeByte", price: 199, rating: 4.7, fit: 91, category: "Basketball", color: "hsl(258, 87%, 51%)" },
  { id: 6, name: "TrailRunner Max", brand: "ShoeByte", price: 175, rating: 4.4, fit: 87, category: "Running", color: "hsl(220, 90%, 56%)" },
];

const BrowseScreen = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const isRecommendations = searchParams.get("mode") === "recommendations";
  const [activeCategory, setActiveCategory] = useState("All");
  const [liked, setLiked] = useState<Set<number>>(new Set());

  const filtered = activeCategory === "All" ? shoes : shoes.filter((s) => s.category === activeCategory);

  return (
    <MobileLayout>
      <GeometricBackground />
      <div className="relative z-10 px-6 pt-14 pb-8 safe-area-top safe-area-bottom min-h-screen">
        {/* Header */}
        <motion.div
          className="flex items-center gap-3 mb-6"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <button
            onClick={() => navigate(isRecommendations ? "/results" : "/dashboard")}
            className="w-10 h-10 rounded-full bg-muted flex items-center justify-center"
          >
            <ArrowLeft className="w-5 h-5 text-foreground" />
          </button>
          <div>
            <h1 className="text-xl font-display font-bold text-foreground">
              {isRecommendations ? "Recommended" : "Browse Shoes"}
            </h1>
            <p className="text-xs text-muted-foreground">
              {isRecommendations ? "Based on your fit profile" : "Explore our collection"}
            </p>
          </div>
        </motion.div>

        {/* Geometric accent */}
        <motion.div
          className="rounded-2xl gradient-primary p-4 mb-6 relative overflow-hidden"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <div className="absolute top-2 right-2 w-16 h-16 rounded-full border border-primary-foreground/10" />
          <div className="absolute -bottom-2 -right-2 w-20 h-20 rounded-full border border-primary-foreground/10" />
          <p className="font-display font-bold text-primary-foreground text-lg relative z-10">
            {isRecommendations ? "96% Match" : "New Arrivals"}
          </p>
          <p className="text-primary-foreground/70 text-xs relative z-10">
            {isRecommendations ? "We found 6 shoes perfect for your feet" : "Fresh styles just dropped"}
          </p>
        </motion.div>

        {/* Categories */}
        <motion.div
          className="flex gap-2 mb-6 overflow-x-auto pb-2 scrollbar-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                activeCategory === cat
                  ? "gradient-primary text-primary-foreground glow-primary"
                  : "bg-muted text-muted-foreground"
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Products */}
        <div className="space-y-3">
          {filtered.map((shoe, i) => (
            <motion.div
              key={shoe.id}
              className="rounded-2xl gradient-card geometric-border p-4 flex gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + i * 0.08 }}
            >
              {/* Shoe visual placeholder */}
              <div
                className="w-20 h-20 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: `linear-gradient(135deg, ${shoe.color}, hsl(230, 20%, 12%))` }}
              >
                <span className="text-2xl">👟</span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-display font-semibold text-foreground text-sm">{shoe.name}</p>
                    <p className="text-xs text-muted-foreground">{shoe.brand}</p>
                  </div>
                  <button
                    onClick={() => setLiked((prev) => {
                      const next = new Set(prev);
                      next.has(shoe.id) ? next.delete(shoe.id) : next.add(shoe.id);
                      return next;
                    })}
                  >
                    <Heart className={`w-4 h-4 ${liked.has(shoe.id) ? "fill-primary text-primary" : "text-muted-foreground"}`} />
                  </button>
                </div>
                <div className="flex items-center gap-3 mt-2">
                  <span className="text-sm font-bold text-foreground">${shoe.price}</span>
                  <span className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                    {shoe.rating}
                  </span>
                  {isRecommendations && (
                    <span className="text-xs font-semibold text-primary">{shoe.fit}% fit</span>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </MobileLayout>
  );
};

export default BrowseScreen;
