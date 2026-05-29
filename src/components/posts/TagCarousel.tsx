"use client";

import { useRef } from "react";
import { motion } from "framer-motion";

interface TagWithCount {
  tag: string;
  count: number;
}

interface TagCarouselProps {
  tags: TagWithCount[];
  selected: string | null;
  onSelect: (tag: string | null) => void;
}

export default function TagCarousel({ tags, selected, onSelect }: TagCarouselProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const allTags: (TagWithCount | null)[] = [
    { tag: "全部", count: tags.reduce((s, t) => s + t.count, 0) },
    ...tags,
  ];

  return (
    <div
      ref={scrollRef}
      className="flex gap-3 overflow-x-auto scrollbar-hide snap-x snap-mandatory pb-2"
    >
      {allTags.map((item, i) => {
        if (!item) return null;
        const isAll = item.tag === "全部";
        const isSelected = isAll ? selected === null : selected === item.tag;

        return (
          <motion.button
            key={item.tag}
            onClick={() => onSelect(isAll ? null : item.tag)}
            className={`flex-shrink-0 snap-start min-w-[100px] sm:min-w-[120px] h-[72px] rounded-xl glass flex flex-col items-center justify-center transition-all border ${
              isSelected
                ? "border-accent/60 bg-accent/10"
                : "border-white/10 hover:border-white/20"
            }`}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            <span
              className={`text-sm font-medium ${
                isSelected ? "text-accent" : "text-white/70"
              }`}
            >
              {item.tag}
            </span>
            <span className="text-2xl font-bold text-white/90 mt-1">
              {item.count}
            </span>
          </motion.button>
        );
      })}
    </div>
  );
}
