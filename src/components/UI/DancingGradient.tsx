"use client";
import { motion, useMotionValue, useTransform, animate } from "motion/react";
import { useEffect } from "react";

interface DancingGradientProps {
  className?: string;
  colors?: string[];
  duration?: number;
}

export default function DancingGradient({
  className = "w-full h-64",
  colors = ["#6B4423", "#C9A227", "#2D4A3E"],
  duration = 8,
}: DancingGradientProps) {
  const angle = useMotionValue(0);
  const background = useTransform(angle, (a) => `linear-gradient(${a}deg, ${colors.join(", ")})`);

  useEffect(() => {
    const controls = animate(angle, 360, {
      duration,
      repeat: Infinity,
      ease: "linear",
    });
    return controls.stop;
  }, [angle, duration]);

  return <motion.div style={{ background }} className={className} />;
}
