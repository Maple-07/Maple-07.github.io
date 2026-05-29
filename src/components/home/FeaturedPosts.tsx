"use client";

import Link from "next/link";
import type { PostMeta } from "@/lib/posts";
import PostCard from "@/components/posts/PostCard";
import AnimatedSection from "@/components/effects/AnimatedSection";
import GlassCard from "@/components/effects/GlassCard";

interface FeaturedPostsProps {
  posts: PostMeta[];
}

export default function FeaturedPosts({ posts }: FeaturedPostsProps) {
  if (posts.length === 0) {
    return (
      <AnimatedSection>
        <GlassCard className="p-8">
          <h2 className="font-serif text-2xl font-semibold text-white mb-4">最新文章</h2>
          <p className="text-white/50">还没有文章，敬请期待。</p>
        </GlassCard>
      </AnimatedSection>
    );
  }

  return (
    <AnimatedSection direction="up">
      <GlassCard className="p-6 sm:p-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-serif text-2xl font-semibold text-white">最新文章</h2>
          <Link
            href="/posts"
            className="text-sm text-accent hover:underline underline-offset-2"
          >
            查看全部 &rarr;
          </Link>
        </div>
        <div>
          {posts.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      </GlassCard>
    </AnimatedSection>
  );
}
