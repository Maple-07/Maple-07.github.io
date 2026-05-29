import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Container from "@/components/layout/Container";
import GlassCard from "@/components/effects/GlassCard";
import BackLink from "@/components/posts/BackLink";
import CommentSection from "@/components/posts/CommentSection";
import { getTimelineBySlug, getAllTimeline } from "@/lib/timeline";

interface PageParams { slug: string; }

export async function generateStaticParams(): Promise<PageParams[]> {
  return getAllTimeline().map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: { params: Promise<PageParams> }): Promise<Metadata> {
  const { slug } = await params;
  const t = getTimelineBySlug(slug);
  if (!t) return {};
  return { title: t.title, description: t.description };
}

export default async function TimelinePage({ params }: { params: Promise<PageParams> }) {
  const { slug } = await params;
  const item = getTimelineBySlug(slug);
  if (!item) notFound();

  let Content: React.ComponentType | null = null;
  try { const mod = await import(`@/content/timeline/${slug}.mdx`); Content = mod.default; } catch { notFound(); }

  return (
    <Container>
      <div className="py-16">
        <BackLink href="/about" />
        <GlassCard className="p-6 sm:p-10">
          <span className="text-accent text-sm font-medium">{item.year}</span>
          <h1 className="font-serif text-4xl font-bold text-white mt-2 mb-4">{item.title}</h1>
          <p className="text-white/50 mb-10">{item.description}</p>
          {Content ? <Content /> : null}
        </GlassCard>
        <div className="mt-10"><CommentSection /></div>
      </div>
    </Container>
  );
}
