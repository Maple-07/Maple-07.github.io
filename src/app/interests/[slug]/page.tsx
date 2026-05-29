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

function InterestEffect({ slug }: { slug: string }) {
  switch (slug) {
    case "reading": return <DonutChart />;
    case "photography": return <ScrollGallery />;
    case "writing": return <ScrollGallery />;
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
