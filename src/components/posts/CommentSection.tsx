"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import Giscus from "@giscus/react";
import GlassCard from "@/components/effects/GlassCard";
import { GISCUS_CONFIG } from "@/lib/site-config";

interface CommentSectionProps {
  term?: string;
}

export default function CommentSection({ term }: CommentSectionProps) {
  const { theme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const currentTheme = resolvedTheme ?? theme ?? "light";

  if (!mounted) {
    return (
      <GlassCard className="p-8">
        <h3 className="font-serif text-xl font-semibold text-white mb-4">留言</h3>
        <div className="animate-pulse space-y-3">
          <div className="h-4 bg-white/5 rounded w-3/4" />
          <div className="h-4 bg-white/5 rounded w-1/2" />
          <div className="h-20 bg-white/5 rounded mt-4" />
        </div>
      </GlassCard>
    );
  }

  return (
    <GlassCard className="p-6 sm:p-8">
      <h3 className="font-serif text-xl font-semibold text-white mb-6">留言</h3>
      <Giscus
        repo={GISCUS_CONFIG.repo}
        repoId={GISCUS_CONFIG.repoId}
        category={GISCUS_CONFIG.category}
        categoryId={GISCUS_CONFIG.categoryId}
        mapping="pathname"
        term={term}
        reactionsEnabled="1"
        emitMetadata="0"
        inputPosition="top"
        theme={currentTheme === "dark" ? "dark_dimmed" : "light_tritanopia"}
        lang="zh-CN"
        loading="lazy"
      />
    </GlassCard>
  );
}
