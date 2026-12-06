import fs from "fs";
import path from "path";
import matter from "gray-matter";

export interface PostMeta {
  slug: string;
  title: string;
  description: string;
  date: string;
  tags: string[];
  draft: boolean;
  pinned?: boolean;
  image?: string;
  readingTime: number;
  wordCount: number;
}

export interface Post extends PostMeta {
  content: string;
}

const postsDirectory = path.join(process.cwd(), "src", "content", "posts");

function computeReadingTime(content: string): { wordCount: number; readingTime: number } {
  const chineseChars = (content.match(/[一-鿿]/g) || []).length;
  const englishWords = content.replace(/[一-鿿]/g, "").split(/\s+/).filter(Boolean).length;
  const wordCount = chineseChars + englishWords;
  const readingTime = Math.max(1, Math.ceil(wordCount / 300));
  return { wordCount, readingTime };
}

export function getAllPosts(): PostMeta[] {
  if (!fs.existsSync(postsDirectory)) return [];

  const filenames = fs.readdirSync(postsDirectory).filter((f) => f.endsWith(".mdx"));

  const posts = filenames
    .map((filename) => {
      const filePath = path.join(postsDirectory, filename);
      const raw = fs.readFileSync(filePath, "utf-8");
      const { data, content } = matter(raw);

      const slug = filename.replace(/\.mdx$/, "");
      const { wordCount, readingTime } = computeReadingTime(content);

      return {
        slug,
        title: data.title ?? slug,
        description: data.description ?? "",
        date: data.date ? new Date(data.date).toISOString().split("T")[0] : "",
        tags: data.tags ?? [],
        draft: data.draft ?? false,
        pinned: data.pinned ?? false,
        image: data.image,
        readingTime,
        wordCount,
      } satisfies PostMeta;
    })
    .filter((p) => !p.draft || process.env.NODE_ENV === "development")
    .sort((a, b) => {
      if (a.pinned && !b.pinned) return -1;
      if (!a.pinned && b.pinned) return 1;
      return b.date.localeCompare(a.date);
    });

  return posts;
}

export function getPostBySlug(slug: string): Post | null {
  const filePath = path.join(postsDirectory, `${slug}.mdx`);
  if (!fs.existsSync(filePath)) return null;

  const raw = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(raw);
  const { wordCount, readingTime } = computeReadingTime(content);

  return {
    slug,
    title: data.title ?? slug,
    description: data.description ?? "",
    date: data.date ? new Date(data.date).toISOString().split("T")[0] : "",
    tags: data.tags ?? [],
    draft: data.draft ?? false,
    image: data.image,
    readingTime,
    wordCount,
    content,
  };
}

export function getAllTags(): string[] {
  const posts = getAllPosts();
  const tagSet = new Set<string>();
  posts.forEach((p) => p.tags.forEach((t) => tagSet.add(t)));
  return Array.from(tagSet).sort();
}

export interface TagWithCount {
  tag: string;
  count: number;
}

export function getTagsWithCount(): TagWithCount[] {
  const posts = getAllPosts();
  const countMap = new Map<string, number>();
  posts.forEach((p) => p.tags.forEach((t) => {
    countMap.set(t, (countMap.get(t) ?? 0) + 1);
  }));
  return Array.from(countMap.entries())
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag));
}
