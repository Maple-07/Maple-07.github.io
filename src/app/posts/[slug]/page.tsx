import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Container from "@/components/layout/Container";
import BackLink from "@/components/posts/BackLink";
import TagBadge from "@/components/ui/TagBadge";
import Divider from "@/components/ui/Divider";
import GlassCard from "@/components/effects/GlassCard";
import CommentSection from "@/components/posts/CommentSection";
import { getPostBySlug, getAllPosts } from "@/lib/posts";
import { SITE } from "@/lib/constants";

interface PageParams { slug: string; }

export async function generateStaticParams(): Promise<PageParams[]> {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<PageParams> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};
  return { title: post.title, description: post.description, openGraph: { title: post.title, description: post.description, type: "article", publishedTime: post.date, tags: post.tags } };
}

export default async function PostPage({ params }: { params: Promise<PageParams> }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  let PostContent: React.ComponentType | null = null;
  try { const mod = await import(`@/content/posts/${slug}.mdx`); PostContent = mod.default; } catch { notFound(); }

  return (
    <Container>
      <article className="py-16">
        <BackLink />
        <GlassCard className="p-6 sm:p-10">
          <header className="mb-10">
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-white leading-tight">{post.title}</h1>
            <div className="flex flex-wrap items-center gap-3 mt-4 text-sm text-white/40">
              <time dateTime={post.date}>{new Date(post.date).toLocaleDateString("zh-CN", { year: "numeric", month: "long", day: "numeric" })}</time>
              <span>&middot;</span>
              <span>{post.readingTime} 分钟阅读</span>
            </div>
            <div className="flex flex-wrap gap-2 mt-4">{post.tags.map((tag) => (<TagBadge key={tag} tag={tag} clickable />))}</div>
          </header>
          {PostContent ? <PostContent /> : null}
        </GlassCard>
        <Divider />
        <CommentSection />
      </article>
    </Container>
  );
}
