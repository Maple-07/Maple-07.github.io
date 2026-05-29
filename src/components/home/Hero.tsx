"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import GlassCard from "@/components/effects/GlassCard";
import AnimatedSection from "@/components/effects/AnimatedSection";
import { SITE } from "@/lib/constants";

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={ref} className="py-24 md:py-40 relative">
      <motion.div style={{ y, opacity }}>
        <GlassCard className="p-8 sm:p-12 max-w-2xl mx-auto text-center">
          <AnimatedSection direction="up">
            <h1 className="font-serif text-4xl md:text-6xl font-bold text-white leading-tight tracking-tight">
              {SITE.name}
            </h1>
          </AnimatedSection>
          <AnimatedSection direction="up" delay={0.15}>
            <p className="mt-3 text-lg text-white/50 font-light">{SITE.enName}</p>
          </AnimatedSection>
          <AnimatedSection direction="up" delay={0.3}>
            <p className="mt-6 text-base text-white/70 leading-relaxed max-w-md mx-auto">
              {SITE.description}
            </p>
          </AnimatedSection>
        </GlassCard>
      </motion.div>
    </section>
  );
}
