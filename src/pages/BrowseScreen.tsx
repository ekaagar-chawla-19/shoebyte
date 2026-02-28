import { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate, useSearchParams } from "react-router-dom";
import { ArrowLeft, Heart, Star } from "lucide-react";
import MobileLayout from "@/components/MobileLayout";
import GeometricBackground from "@/components/GeometricBackground";

const categories = ["All", "Running", "Casual", "Training", "Walking", "Basketball"];

const shoes = [
  { id: 1, name: "AeroStride Pro", brand: "Nike", price: 189, rating: 4.8, fit: 96, category: "Running", img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=200&h=200&fit=crop" },
  { id: 2, name: "CloudWalk Elite", brand: "Adidas", price: 159, rating: 4.6, fit: 92, category: "Casual", img: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=200&h=200&fit=crop" },
  { id: 3, name: "FlexMotion X", brand: "Nike", price: 219, rating: 4.9, fit: 94, category: "Training", img: "https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=200&h=200&fit=crop" },
  { id: 4, name: "UrbanGlide", brand: "New Balance", price: 129, rating: 4.5, fit: 89, category: "Walking", img: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=200&h=200&fit=crop" },
  { id: 5, name: "CourtBlaze", brand: "Jordan", price: 199, rating: 4.7, fit: 91, category: "Basketball", img: "https://images.unsplash.com/photo-1556906781-9a412961c28c?w=200&h=200&fit=crop" },
  { id: 6, name: "TrailRunner Max", brand: "Asics", price: 175, rating: 4.4, fit: 87, category: "Running", img: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=200&h=200&fit=crop" },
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
      <div className="relative z-10 px-5 pt-14 pb-8 safe-area-top safe-area-bottom min-h-screen">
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

        {/* Banner */}
        <motion.div
          className="rounded-2xl gradient-vivid p-5 mb-6 relative overflow-hidden"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <div className="absolute top-2 right-2 w-20 h-20 rounded-full border border-primary-foreground/10" />
          <div className="absolute -bottom-3 -right-3 w-24 h-24 rounded-full border border-primary-foreground/10" />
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
              className="rounded-2xl gradient-card geometric-border p-3 flex gap-4 items-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + i * 0.08 }}
            >
              <div className="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0 geometric-border-bright">
                <img src={shoe.img} alt={shoe.name} className="w-full h-full object-cover" />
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
                    <Star className="w-3 h-3 fill-secondary text-secondary" />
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
