"use client";

import { useEffect, useRef } from "react";
import GlassCard from "@/components/effects/GlassCard";
import { LIVERE_UID } from "@/lib/constants";

export default function CommentSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const loadedRef = useRef(false);

  useEffect(() => {
    if (loadedRef.current || !containerRef.current) return;
    loadedRef.current = true;

    const el = document.createElement("livere-comment");
    el.setAttribute("client-id", LIVERE_UID);
    containerRef.current.appendChild(el);

    const script = document.createElement("script");
    script.type = "module";
    script.src = "https://www.livere.org/livere-widget.js";
    document.body.appendChild(script);
  }, []);

  return (
    <GlassCard className="p-6 sm:p-8">
      <h3 className="font-serif text-xl font-semibold text-white mb-6">留言</h3>
      <div ref={containerRef} />
    </GlassCard>
  );
}
