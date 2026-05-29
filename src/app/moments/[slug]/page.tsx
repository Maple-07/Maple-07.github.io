import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Container from "@/components/layout/Container";
import GlassCard from "@/components/effects/GlassCard";
import BackLink from "@/components/posts/BackLink";
import CommentSection from "@/components/posts/CommentSection";

const MOMENTS = [
  { slug: "sunset", title: "某个黄昏的天空", date: "2025-05-20", time: "18:30", weekday: "星期二", feeling: "那天晚霞特别美，橙色的光洒满了整个房间。站在窗前看了很久，觉得生活真好。", image: "/images/moments/placeholder-1.svg" },
  { slug: "cafe", title: "街角的咖啡馆", date: "2025-05-15", time: "14:00", weekday: "星期四", feeling: "下午的咖啡馆很安静，只有我和老板两个人。点了一杯手冲，看了一下午书。", image: "/images/moments/placeholder-2.svg" },
  { slug: "bookshelf", title: "书架的一角", date: "2025-05-10", time: "10:00", weekday: "星期六", feeling: "周末整理书架，发现很多被遗忘的书。每本都有一段回忆。", image: "/images/moments/placeholder-3.svg" },
  { slug: "rain", title: "雨后的街道", date: "2025-05-05", time: "19:00", weekday: "星期一", feeling: "刚下过雨，空气里有泥土的味道。路灯倒映在湿润的地面上，很安静。", image: "/images/moments/placeholder-4.svg" },
  { slug: "cat", title: "路边的野猫", date: "2025-04-28", time: "16:30", weekday: "星期日", feeling: "在巷子里遇到一只橘猫，它蹲在墙头看了我一眼，然后就走了。", image: "/images/moments/placeholder-5.svg" },
  { slug: "sunset-window", title: "窗外的晚霞", date: "2025-04-20", time: "18:00", weekday: "星期三", feeling: "工作到一半抬头，正好看到窗外天空变成粉色。这样的时刻值得被记住。", image: "/images/moments/placeholder-6.svg" },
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
