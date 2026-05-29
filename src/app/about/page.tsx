"use client";

import Container from "@/components/layout/Container";
import GlassCard from "@/components/effects/GlassCard";
import AnimatedSection from "@/components/effects/AnimatedSection";
import Divider from "@/components/ui/Divider";
import { SITE } from "@/lib/constants";

const TIMELINE = [
  { slug: "earlier-days", year: "更早以前", title: "在路上的日子", description: "去了很多地方，遇见了很多有趣的人。" },
  { slug: "start-reading", year: "2020", title: "开始认真阅读", description: "养成了每年读 30 本书的习惯。" },
  { slug: "new-city", year: "2023", title: "换了一座城市生活", description: "新的环境，新的节奏，新的发现。" },
  { slug: "start-blogging", year: "2025", title: "开始写博客", description: "决定用文字记录生活的点滴。" },
];

const INTERESTS = [
  { slug: "reading", name: "阅读", description: "偏爱文学、哲学和好故事", image: "/images/interests/reading.jpg" },
  { slug: "walking", name: "散步", description: "每天傍晚的必修课", image: "/images/interests/walking.jpg" },
  { slug: "photography", name: "摄影", description: "用镜头捕捉生活中的光", image: "/images/interests/photography.jpg" },
  { slug: "coffee", name: "咖啡", description: "手冲咖啡爱好者", image: "/images/interests/coffee.jpg" },
  { slug: "travel", name: "旅行", description: "喜欢慢旅行，不赶景点", image: "/images/interests/travel.jpg" },
  { slug: "writing", name: "写字", description: "享受笔尖划过纸面的触感", image: "/images/interests/writing.jpg" },
];

const TRAITS = [
  { slug: "personality", title: "INFJ", description: "提倡者型人格" },
  { slug: "minimalism", title: "极简主义", description: "少即是多的生活哲学" },
  { slug: "night-owl", title: "夜猫子", description: "深夜的灵感最旺盛" },
  { slug: "introvert", title: "内向型", description: "在独处中汲取能量" },
  { slug: "dreamer", title: "梦想家", description: "相信理想主义的力量" },
  { slug: "cat-lover", title: "爱猫人士", description: "猫是世界上最完美的生物" },
];

export default function AboutPage() {
  return (
    <Container>
      <div className="py-16">
        <AnimatedSection direction="up">
          <GlassCard className="p-6 sm:p-10 mb-10">
            <h1 className="font-serif text-4xl font-bold text-white mb-6">关于我</h1>
            <p className="text-white/70 leading-relaxed text-base">{SITE.bio}</p>
          </GlassCard>
        </AnimatedSection>

        <Divider />

        <AnimatedSection direction="left">
          <GlassCard className="p-6 sm:p-10 mb-10">
            <h2 className="font-serif text-2xl font-semibold text-white mb-8">人生时间线</h2>
            <div className="space-y-0">
              {TIMELINE.map((item, i) => (
                <div key={i} className="flex gap-6 group">
                  <div className="flex flex-col items-center">
                    <div className="w-3 h-3 rounded-full bg-accent group-hover:scale-125 transition-transform" />
                    {i < TIMELINE.length - 1 && (
                      <div className="w-px flex-1 bg-white/10 mt-1" />
                    )}
                  </div>
                  <div className="pb-10">
                    <span className="text-xs font-medium text-accent bg-accent/10 px-2 py-0.5 rounded-full">
                      {item.year}
                    </span>
                    <a
                      href={`/timeline/${item.slug}`}
                      className="block font-serif text-lg font-semibold text-white/90 mt-2 hover:text-accent transition-colors"
                    >
                      {item.title}
                    </a>
                    <p className="text-sm text-white/50 mt-1">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        </AnimatedSection>

        <Divider />

        <AnimatedSection direction="up">
          <GlassCard className="p-6 sm:p-10 mb-10">
            <h2 className="font-serif text-2xl font-semibold text-white mb-8">喜欢的事</h2>
            <p className="text-white/40 text-sm mb-6">点击卡片探索每个主题 &rarr;</p>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {INTERESTS.map((interest) => (
                <a
                  key={interest.slug}
                  href={`/interests/${interest.slug}`}
                  className="group relative h-40 rounded-xl overflow-hidden cursor-pointer"
                >
                  <div
                    className="absolute inset-0 bg-cover bg-center group-hover:scale-110 transition-transform duration-500"
                    style={{ backgroundImage: `url(${interest.image})` }}
                  />
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors" />
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-4">
                    <span className="text-xl md:text-2xl font-serif font-bold text-white group-hover:text-accent transition-colors">
                      {interest.name}
                    </span>
                    <span className="text-xs md:text-sm text-white/60 mt-2 text-center">
                      {interest.description}
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </GlassCard>
        </AnimatedSection>

        <Divider />

        <AnimatedSection direction="up">
          <GlassCard className="p-6 sm:p-10">
            <h2 className="font-serif text-2xl font-semibold text-white mb-8">个性特质</h2>
            <p className="text-white/40 text-sm mb-6">点击卡片了解更多 &rarr;</p>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {TRAITS.map((trait) => (
                <a
                  key={trait.slug}
                  href={`/traits/${trait.slug}`}
                  className="group relative h-32 rounded-xl overflow-hidden cursor-pointer glass hover:border-accent/40 hover:bg-white/10 transition-all duration-300"
                >
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-4">
                    <span className="text-lg md:text-xl font-serif font-bold text-white group-hover:text-accent transition-colors">
                      {trait.title}
                    </span>
                    <span className="text-xs text-white/50 mt-2 text-center">
                      {trait.description}
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </GlassCard>
        </AnimatedSection>
      </div>
    </Container>
  );
}
