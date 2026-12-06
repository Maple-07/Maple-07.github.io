"use client";

import Link from "next/link";
import Container from "@/components/layout/Container";
import GlassCard from "@/components/effects/GlassCard";
import AnimatedSection from "@/components/effects/AnimatedSection";
import Divider from "@/components/ui/Divider";
import { SITE } from "@/lib/constants";

const TIMELINE = [
  { slug: "birth", year: "2007.06.20", title: "夏荷初降", description: "天赐我这几般歹症候，尚兀自不肯休。" },
  { slug: "primary-school", year: "2012-2018", title: "蒙以养正", description: "卧榻窗前，何羡神仙。" },
  { slug: "junior-high-school", year: "2018-2021", title: "浴火拔节", description: "与谁同坐？明月清风我。" },
  { slug: "senior-high-school", year: "2021-2024", title: "伏案寒窗", description: "莫负我，三更火、五更鸡。" },
  { slug: "university", year: "2024-至今", title: "四顾茫然", description: "欲将心事付瑶琴。知音少，弦断有谁听？" },
];

const INTERESTS = [
  { slug: "reading", name: "阅读", description: "假装自己很有文化", image: "/images/interests/reading.jpg" },
  { slug: "photography", name: "摄影", description: "假装自己很有审美", image: "/images/interests/photography.jpg" },
  { slug: "music", name: "音乐", description: "假装自己很有品味", image: "/images/interests/music.jpg" },
  { slug: "travel", name: "旅行", description: "假装自己很有见识", image: "/images/interests/travel.jpg" },
  { slug: "writing", name: "写作", description: "假装自己很有修养", image: "/images/interests/writing.jpg" },
  { slug: "drawwing", name: "绘画", description: "假装自己很有水平", image: "/images/interests/drawwing.jpg" },
];

const TRAITS = [
  { slug: "personality", title: "INFJ", description: "提倡者型人格" },
  { slug: "history", title: "文史", description: "不懂哲" },
  { slug: "night-owl", title: "夜猫子", description: "究极熬夜选手" },
  { slug: "introvert", title: "内向型", description: "其实是懒得外交" },
  { slug: "thinker", title: "思考者", description: "琢磨一堆没用的" },
  { slug: "student", title: "计算机生", description: "就俩字，绝望" },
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
            <h2 className="font-serif text-2xl font-semibold text-white mb-8">此生行迹</h2>
            <p className="text-white/40 text-sm mb-6">点击题目了解更多 &rarr;</p>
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
                    <Link
                      href={`/timeline/${item.slug}`}
                      className="block font-serif text-lg font-semibold text-white/90 mt-2 hover:text-accent transition-colors"
                    >
                      {item.title}
                    </Link>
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
            <h2 className="font-serif text-2xl font-semibold text-white mb-4">爱好</h2>
            <p className="text-white/50 text-sm mb-2 leading-relaxed">上天似乎为我点了很多天赋，以至于许多领域都略有涉猎，且上手不难，搞出来的东西能大概看得过去眼。奈何我生来倦惰，从来只是浅尝辄止，学艺不精。惭愧惭愧。</p>
            <p className="text-white/30 text-xs mb-6">点击卡片查看详情 &rarr;</p>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {INTERESTS.map((interest) => (
                <Link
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
                </Link>
              ))}
            </div>
          </GlassCard>
        </AnimatedSection>

        <Divider />

        <AnimatedSection direction="up">
          <GlassCard className="p-6 sm:p-10">
            <h2 className="font-serif text-2xl font-semibold text-white mb-8">个性特质</h2>
            <p className="text-white/30 text-xs mb-6">点击卡片查看详情 &darr;</p>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {TRAITS.map((trait) => (
                <Link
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
                </Link>
              ))}
            </div>
          </GlassCard>
        </AnimatedSection>
      </div>
    </Container>
  );
}
