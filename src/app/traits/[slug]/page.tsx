import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Container from "@/components/layout/Container";
import GlassCard from "@/components/effects/GlassCard";
import BackLink from "@/components/posts/BackLink";
import CommentSection from "@/components/posts/CommentSection";
import { getTraitBySlug, getAllTraits } from "@/lib/traits";

interface PageParams { slug: string; }

export async function generateStaticParams(): Promise<PageParams[]> {
  return getAllTraits().map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: { params: Promise<PageParams> }): Promise<Metadata> {
  const { slug } = await params;
  const t = getTraitBySlug(slug);
  if (!t) return {};
  return { title: t.title, description: t.description };
}

export default async function TraitPage({ params }: { params: Promise<PageParams> }) {
  const { slug } = await params;
  const trait = getTraitBySlug(slug);
  if (!trait) notFound();

  let Content: React.ComponentType | null = null;
  try { const mod = await import(`@/content/traits/${slug}.mdx`); Content = mod.default; } catch { notFound(); }

  return (
    <Container>
      <div className="py-16">
        <BackLink href="/about" />
        <GlassCard className="p-6 sm:p-10">
          <h1 className="font-serif text-4xl font-bold text-white mb-4">{trait.title}</h1>
          <p className="text-white/50 mb-10">{trait.description}</p>
          {Content ? <Content /> : null}
        </GlassCard>
        <div className="mt-10"><CommentSection /></div>
      </div>
    </Container>
  );
}
