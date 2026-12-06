import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Container from "@/components/layout/Container";
import GlassCard from "@/components/effects/GlassCard";
import BackLink from "@/components/posts/BackLink";
import CommentSection from "@/components/posts/CommentSection";

const CITIES = ["Beijing", "Xian", "Wuhan", "Qingdao", "Kaifeng", "Nanjing"];

interface PageParams { slug: string; }

export function generateStaticParams(): PageParams[] {
  return CITIES.map((s) => ({ slug: s }));
}

export async function generateMetadata({ params }: { params: Promise<PageParams> }): Promise<Metadata> {
  return { title: (await params).slug };
}

export default async function TravelPage({ params }: { params: Promise<PageParams> }) {
  const { slug } = await params;
  if (!CITIES.includes(slug)) notFound();

  let Content: React.ComponentType | null = null;
  try { const mod = await import(`@/content/travel/${slug}.mdx`); Content = mod.default; } catch { notFound(); }

  return (
    <Container>
      <div className="py-16">
        <BackLink />
        <GlassCard className="p-6 sm:p-10">
          {Content ? <Content /> : null}
        </GlassCard>
        <div className="mt-10"><CommentSection /></div>
      </div>
    </Container>
  );
}
