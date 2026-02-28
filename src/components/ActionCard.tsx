import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";

interface ActionCardProps {
  icon: LucideIcon;
  label: string;
  description: string;
  onClick: () => void;
  variant?: "primary" | "default";
}

const ActionCard = ({ icon: Icon, label, description, onClick, variant = "default" }: ActionCardProps) => (
  <motion.button
    whileTap={{ scale: 0.97 }}
    whileHover={{ scale: 1.02 }}
    onClick={onClick}
    className={`relative overflow-hidden rounded-2xl p-5 text-left w-full geometric-border transition-all duration-200 ${
      variant === "primary"
        ? "gradient-primary glow-primary"
        : "gradient-card hover:glow-primary"
    }`}
  >
    <div className={`inline-flex items-center justify-center w-10 h-10 rounded-xl mb-3 ${
      variant === "primary" ? "bg-primary-foreground/20" : "bg-primary/15"
    }`}>
      <Icon className={`w-5 h-5 ${variant === "primary" ? "text-primary-foreground" : "text-primary"}`} />
    </div>
    <h3 className={`font-display font-semibold text-sm mb-0.5 ${
      variant === "primary" ? "text-primary-foreground" : "text-foreground"
    }`}>{label}</h3>
    <p className={`text-xs ${
      variant === "primary" ? "text-primary-foreground/70" : "text-muted-foreground"
    }`}>{description}</p>
  </motion.button>
);

export default ActionCard;
