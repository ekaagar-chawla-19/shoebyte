import { motion } from "framer-motion";

const GeometricBackground = () => (
  <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
    <div className="ambient-blob w-[300px] h-[300px] bg-primary -top-20 -right-20 absolute" />
    <div className="ambient-blob w-[400px] h-[400px] bg-secondary -bottom-40 -left-40 absolute" />
    <div className="ambient-blob w-[200px] h-[200px] bg-primary top-1/2 right-1/4 absolute" />
    {/* Geometric rings */}
    <motion.div
      className="absolute top-20 right-10 w-20 h-20 rounded-full border border-primary/20"
      animate={{ rotate: 360 }}
      transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
    />
    <motion.div
      className="absolute bottom-40 left-8 w-14 h-14 rounded-full border border-secondary/20"
      animate={{ rotate: -360 }}
      transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
    />
  </div>
);

export default GeometricBackground;
