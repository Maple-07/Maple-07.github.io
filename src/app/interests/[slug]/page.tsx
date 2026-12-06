import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Container from "@/components/layout/Container";
import GlassCard from "@/components/effects/GlassCard";
import BackLink from "@/components/posts/BackLink";
import CommentSection from "@/components/posts/CommentSection";
import DonutChart from "@/components/effects/DonutChart";
import ScrollGallery from "@/components/effects/ScrollGallery";
import TravelMap from "@/components/effects/TravelMap";
import { getInterestBySlug, getAllInterests } from "@/lib/interests";

interface PageParams { slug: string; }

export async function generateStaticParams(): Promise<PageParams[]> {
  return getAllInterests().map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: { params: Promise<PageParams> }): Promise<Metadata> {
  const { slug } = await params;
  const i = getInterestBySlug(slug);
  if (!i) return {};
  return { title: i.title, description: i.description };
}

const PHOTO_IMAGES = [
  { src: "/images/moments/1.jpg", alt: "摄影 1", caption: "西安广仁寺" },
  { src: "/images/moments/2.jpg", alt: "摄影 2", caption: "学校落叶" },
  { src: "/images/moments/3.jpg", alt: "摄影 3", caption: "大唐不夜城" },
  { src: "/images/moments/4.jpg", alt: "摄影 4", caption: "学校花花1" },
  { src: "/images/moments/5.jpg", alt: "摄影 5", caption: "学校花花2" },
];

const DRAW_IMAGES = [
  { src: "/images/gallery/1.jpg", alt: "绘画 1", caption: "小狐狸" },
  { src: "/images/gallery/2.jpg", alt: "绘画 2", caption: "星期日1" },
  { src: "/images/gallery/3.jpg", alt: "绘画 3", caption: "椒丘" },
  { src: "/images/gallery/4.jpg", alt: "绘画 3", caption: "小帅哥" },
  { src: "/images/gallery/5.jpg", alt: "绘画 3", caption: "星期日2" },
  { src: "/images/gallery/6.png", alt: "绘画 3", caption: "小帅哥2" },
];

function InterestEffect({ slug }: { slug: string }) {
  switch (slug) {
    case "reading": return <DonutChart />;
    case "photography": return <ScrollGallery title="摄影作品" images={PHOTO_IMAGES} />;
    case "drawwing": return <ScrollGallery title="绘画作品" images={DRAW_IMAGES} />;
    case "travel": return <TravelMap />;
    default: return null;
  }
}

export default async function InterestPage({ params }: { params: Promise<PageParams> }) {
  const { slug } = await params;
  const interest = getInterestBySlug(slug);
  if (!interest) notFound();

  let Content: React.ComponentType | null = null;
  try { const mod = await import(`@/content/interests/${slug}.mdx`); Content = mod.default; } catch { notFound(); }

  return (
    <Container>
      <div className="py-16">
        <BackLink href="/about" />
        <GlassCard className="p-6 sm:p-10">
          <h1 className="font-serif text-4xl font-bold text-white mb-4">{interest.title}</h1>
          <p className="text-white/50 mb-10">{interest.description}</p>
          {Content ? <Content /> : null}
          <InterestEffect slug={slug} />
        </GlassCard>
        <div className="mt-10"><CommentSection /></div>
      </div>
    </Container>
  );
}
