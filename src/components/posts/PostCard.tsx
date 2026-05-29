"use client";

import Link from "next/link";
import type { PostMeta } from "@/lib/posts";
import TagBadge from "@/components/ui/TagBadge";

interface PostCardProps {
  post: PostMeta;
}

export default function PostCard({ post }: PostCardProps) {
  return (
    <article className="group py-5 border-b border-white/8 last:border-0">
      <Link href={`/posts/${post.slug}`} className="block">
        {post.pinned && (
          <span className="inline-flex items-center gap-1 text-xs text-accent mb-1">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="currentColor" className="w-3 h-3"><path d="M9.828.722a.5.5 0 01.354.146l4.95 4.95a.5.5 0 010 .707c-.48.48-1.072.588-1.503.588-.177 0-.335-.018-.46-.039l-3.134 3.134a5.927 5.927 0 01.16 1.013c.046.702-.032 1.687-.72 2.375a.5.5 0 01-.707 0l-2.829-2.828-3.182 3.182c-.195.195-1.219.902-1.414.707-.195-.195.512-1.219.707-1.414l3.182-3.182-2.828-2.829a.5.5 0 010-.707c.688-.688 1.673-.767 2.375-.72a5.922 5.922 0 011.013.16l3.134-3.133a2.772 2.772 0 01-.04-.461c0-.43.108-1.022.589-1.503a.5.5 0 01.353-.146z"/></svg>
            置顶
          </span>
        )}
        <div className="flex items-center gap-3 text-sm text-white/40 mb-2">
          <time dateTime={post.date}>
            {new Date(post.date).toLocaleDateString("zh-CN", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </time>
          <span>&middot;</span>
          <span>{post.readingTime} 分钟阅读</span>
        </div>
        <h2 className="font-serif text-xl md:text-2xl font-semibold text-white/90 group-hover:text-accent transition-colors leading-snug">
          {post.title}
        </h2>
        <p className="mt-2 text-white/50 text-sm leading-relaxed line-clamp-2">
          {post.description}
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          {post.tags.slice(0, 3).map((tag) => (
            <TagBadge key={tag} tag={tag} />
          ))}
        </div>
      </Link>
    </article>
  );
}
