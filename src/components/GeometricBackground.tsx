import { motion } from "framer-motion";

const GeometricBackground = () => (
  <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
    <div className="ambient-blob w-[350px] h-[350px] bg-primary -top-24 -right-24 absolute" />
    <div className="ambient-blob w-[400px] h-[400px] bg-secondary -bottom-48 -left-48 absolute" />
    <div className="ambient-blob w-[250px] h-[250px] bg-accent top-1/3 right-1/3 absolute" />
    {/* Geometric rings */}
    <motion.div
      className="absolute top-24 right-12 w-24 h-24 rounded-full border border-primary/10"
      animate={{ rotate: 360 }}
      transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
    />
    <motion.div
      className="absolute bottom-32 left-6 w-16 h-16 rounded-full border border-secondary/10"
      animate={{ rotate: -360 }}
      transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
    />
    <motion.div
      className="absolute top-1/2 right-4 w-8 h-8 rounded-full border border-accent/15"
      animate={{ rotate: 360, scale: [1, 1.2, 1] }}
      transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
    />
  </div>
);

export default GeometricBackground;
