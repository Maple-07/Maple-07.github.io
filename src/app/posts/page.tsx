import type { Metadata } from "next";
import Container from "@/components/layout/Container";
import PostListClient from "@/components/posts/PostListClient";
import AnimatedSection from "@/components/effects/AnimatedSection";
import GlassCard from "@/components/effects/GlassCard";
import { getAllPosts, getTagsWithCount } from "@/lib/posts";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "文章",
  description: `所有文章 — ${SITE.name}`,
};

export default function PostsPage() {
  const posts = getAllPosts();
  const tags = getTagsWithCount();

  return (
    <Container>
      <div className="py-16">
        <AnimatedSection direction="up">
          <GlassCard className="p-6 sm:p-8 mb-8">
            <h1 className="font-serif text-4xl font-bold text-white mb-2">杂文集</h1>
            <p className="text-white/40">共 {posts.length} 篇</p>
          </GlassCard>
        </AnimatedSection>
        <PostListClient posts={posts} tags={tags} />
      </div>
    </Container>
  );
}
