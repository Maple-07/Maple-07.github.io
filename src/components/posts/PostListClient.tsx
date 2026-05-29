"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { PostMeta, TagWithCount } from "@/lib/posts";
import PostCard from "@/components/posts/PostCard";
import SearchBar from "@/components/posts/SearchBar";
import TagCarousel from "@/components/posts/TagCarousel";
import GlassCard from "@/components/effects/GlassCard";

interface PostListClientProps {
  posts: PostMeta[];
  tags: TagWithCount[];
}

export default function PostListClient({ posts, tags }: PostListClientProps) {
  const [search, setSearch] = useState("");
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  const filtered = useMemo(() => {
    return posts.filter((post) => {
      const matchesSearch =
        !search ||
        post.title.toLowerCase().includes(search.toLowerCase()) ||
        post.description.toLowerCase().includes(search.toLowerCase());
      const matchesTag = !selectedTag || post.tags.includes(selectedTag);
      return matchesSearch && matchesTag;
    });
  }, [posts, search, selectedTag]);

  return (
    <div>
      <div className="space-y-4 mb-10">
        <SearchBar value={search} onChange={setSearch} />
        <TagCarousel tags={tags} selected={selectedTag} onSelect={setSelectedTag} />
      </div>

      {filtered.length === 0 ? (
        <GlassCard className="p-12 text-center">
          <p className="text-white/50 text-lg">没有找到相关文章</p>
          <p className="text-white/30 text-sm mt-2">试试更换搜索词或清除筛选条件</p>
        </GlassCard>
      ) : (
        <GlassCard className="p-6 sm:p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedTag ?? "all"}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.2 }}
            >
              {filtered.map((post, i) => (
                <motion.div
                  key={post.slug}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05, duration: 0.3 }}
                >
                  <PostCard post={post} />
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </GlassCard>
      )}
    </div>
  );
}
