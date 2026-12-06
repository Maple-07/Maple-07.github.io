import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Container from "@/components/layout/Container";
import GlassCard from "@/components/effects/GlassCard";
import BackLink from "@/components/posts/BackLink";
import CommentSection from "@/components/posts/CommentSection";

const MOMENTS = [
  { slug: "bg1", title: "背景图1-庄周", date: "2025-06-03", time: "21:00", weekday: "星期二", feeling: "庄周梦蝶", image: "/images/backgrounds/home.jpg" },
  { slug: "bg2", title: "背景图2-苏轼", date: "2025-06-03", time: "21:00", weekday: "星期二", feeling: "且将新火试新茶。诗酒趁年华。", image: "/images/backgrounds/about.jpg" },
  { slug: "bg3", title: "背景图3-李商隐", date: "2025-06-03", time: "21:00", weekday: "星期二", feeling: "留得残荷听雨声。", image: "/images/backgrounds/posts.jpg" },
  { slug: "bg4", title: "背景图4-落日", date: "2025-06-03", time: "21:00", weekday: "星期二", feeling: "待补充", image: "/images/backgrounds/moments.jpg" },
  { slug: "photo1", title: "西安广仁寺", date: "2025-06-03", time: "21:00", weekday: "星期二", feeling: "待补充", image: "/images/moments/1.jpg" },
  { slug: "photo2", title: "学校落叶", date: "2025-06-03", time: "21:00", weekday: "星期二", feeling: "待补充", image: "/images/moments/2.jpg" },
  { slug: "photo3", title: "大唐不夜城", date: "2025-06-03", time: "21:00", weekday: "星期二", feeling: "待补充", image: "/images/moments/3.jpg" },
  { slug: "photo4", title: "学校花花1", date: "2025-06-03", time: "21:00", weekday: "星期二", feeling: "待补充", image: "/images/moments/4.jpg" },
  { slug: "photo5", title: "学校花花2", date: "2025-06-03", time: "21:00", weekday: "星期二", feeling: "待补充", image: "/images/moments/5.jpg" },
];

interface PageParams { slug: string; }

export function generateStaticParams(): PageParams[] {
  return MOMENTS.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({ params }: { params: Promise<PageParams> }): Promise<Metadata> {
  const { slug } = await params;
  const m = MOMENTS.find((x) => x.slug === slug);
  if (!m) return {};
  return { title: m.title, description: m.feeling.slice(0, 100) };
}

export default async function MomentPage({ params }: { params: Promise<PageParams> }) {
  const { slug } = await params;
  const m = MOMENTS.find((x) => x.slug === slug);
  if (!m) notFound();

  return (
    <Container>
      <div className="py-16">
        <BackLink />
        <GlassCard className="overflow-hidden">
          <div className="aspect-[16/9] relative bg-black">
            <img src={m.image} alt={m.title} className="w-full h-full object-cover" />
          </div>
          <div className="p-6 sm:p-10">
            <div className="flex flex-wrap items-center gap-3 text-sm text-white/40 mb-4">
              <span>{m.date}</span>
              <span>&middot;</span>
              <span>{m.weekday}</span>
              <span>&middot;</span>
              <span>{m.time}</span>
            </div>
            <h1 className="font-serif text-3xl md:text-4xl font-bold text-white mb-6">{m.title}</h1>
            <p className="text-white/70 leading-relaxed text-base">{m.feeling}</p>
          </div>
        </GlassCard>
        <div className="mt-10">
          <CommentSection />
        </div>
      </div>
    </Container>
  );
}
