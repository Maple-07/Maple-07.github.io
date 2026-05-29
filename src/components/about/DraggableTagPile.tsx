"use client";

import { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";

const TAGS = [
  { id: "infj", label: "INFJ", color: "#7c3aed" },
  { id: "reader", label: "读书人", color: "#059669" },
  { id: "night", label: "夜猫子", color: "#6366f1" },
  { id: "introvert", label: "内向型", color: "#0891b2" },
  { id: "dreamer", label: "梦想家", color: "#7eb8da" },
  { id: "minimalist", label: "极简主义", color: "#78716c" },
  { id: "cat-person", label: "爱猫人士", color: "#e11d48" },
  { id: "tea-lover", label: "茶党", color: "#65a30d" },
];

export default function DraggableTagPile() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [positions, setPositions] = useState<{ x: number; y: number; rotate: number }[]>([]);

  useEffect(() => {
    setPositions(
      TAGS.map((_, i) => ({
        x: (Math.random() - 0.5) * 40 + (i % 4) * 15,
        y: (Math.random() - 0.5) * 30 + Math.floor(i / 4) * 15,
        rotate: (Math.random() - 0.5) * 12,
      }))
    );
  }, []);

  return (
    <div ref={containerRef} className="relative min-h-[200px]">
      {TAGS.map((tag, i) => {
        const pos = positions[i];
        if (!pos) return null;
        return (
          <motion.div
            key={tag.id}
            className="absolute inline-block px-4 py-2 rounded-xl text-sm font-medium text-white shadow-lg cursor-grab active:cursor-grabbing select-none"
            style={{ backgroundColor: tag.color, x: pos.x, y: pos.y, rotate: pos.rotate }}
            drag
            dragConstraints={containerRef}
            whileHover={{ scale: 1.08, zIndex: 10 }}
            whileDrag={{ scale: 1.12, zIndex: 20, boxShadow: "0 12px 40px rgba(0,0,0,0.4)" }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
          >
            {tag.label}
          </motion.div>
        );
      })}
    </div>
  );
}
