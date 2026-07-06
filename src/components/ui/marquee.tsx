"use client";

import { cn } from "../../lib/utils";
import { motion } from "framer-motion";

export const Marquee = ({
  items,
  className,
  reverse = false,
}: {
  items: string[];
  className?: string;
  reverse?: boolean;
}) => {
  return (
    <div
      className={cn(
        "relative flex overflow-hidden border-y border-mazza-lime/20 bg-mazza-lime py-4",
        className
      )}
    >
      <motion.div
        className="flex shrink-0 gap-8 whitespace-nowrap"
        animate={{
          x: reverse ? ["0%", "-50%"] : ["-50%", "0%"],
        }}
        transition={{
          x: {
            repeat: Infinity,
            repeatType: "loop",
            duration: 20,
            ease: "linear",
          },
        }}
      >
        {[...items, ...items, ...items, ...items].map((item, idx) => (
          <span
            key={idx}
            className="flex items-center gap-8 text-lg font-bold tracking-widest text-mazza-dark uppercase md:text-xl"
          >
            {item}
            <span className="text-mazza-dark/60">•</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
};
