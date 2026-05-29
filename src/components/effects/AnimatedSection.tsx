"use client";

import { motion, type Variants } from "framer-motion";
import type { ElementType } from "react";

interface AnimatedSectionProps {
  children: React.ReactNode;
  direction?: "up" | "left" | "right" | "fade";
  delay?: number;
  className?: string;
  as?: ElementType;
  stagger?: boolean;
}

const variants: Record<string, Variants> = {
  up: {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
  },
  left: {
    hidden: { opacity: 0, x: -40 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.5, ease: "easeOut" } },
  },
  right: {
    hidden: { opacity: 0, x: 40 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.5, ease: "easeOut" } },
  },
  fade: {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.5, ease: "easeOut" } },
  },
};

export default function AnimatedSection({
  children,
  direction = "up",
  delay = 0,
  className = "",
  as: Tag = "div",
  stagger = false,
}: AnimatedSectionProps) {
  const MotionTag = motion.create(Tag);
  const v = variants[direction] ?? variants.up;

  if (stagger) {
    const staggerVariants: Variants = {
      hidden: {},
      visible: {
        transition: { staggerChildren: 0.1, delayChildren: delay },
      },
    };
    return (
      <MotionTag
        className={className}
        variants={staggerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
      >
        {children}
      </MotionTag>
    );
  }

  return (
    <MotionTag
      className={className}
      variants={v}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      transition={{ delay }}
    >
      {children}
    </MotionTag>
  );
}
