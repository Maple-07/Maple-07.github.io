import fs from "fs";
import path from "path";
import matter from "gray-matter";

export interface InterestMeta {
  slug: string;
  title: string;
  emoji: string;
  description: string;
  order: number;
}

export interface Interest extends InterestMeta {
  content: string;
}

const interestsDirectory = path.join(process.cwd(), "src", "content", "interests");

export function getAllInterests(): InterestMeta[] {
  if (!fs.existsSync(interestsDirectory)) return [];

  const filenames = fs.readdirSync(interestsDirectory).filter((f) => f.endsWith(".mdx"));

  return filenames
    .map((filename) => {
      const filePath = path.join(interestsDirectory, filename);
      const raw = fs.readFileSync(filePath, "utf-8");
      const { data } = matter(raw);

      return {
        slug: filename.replace(/\.mdx$/, ""),
        title: data.title ?? filename,
        emoji: data.emoji ?? "📄",
        description: data.description ?? "",
        order: data.order ?? 99,
      } satisfies InterestMeta;
    })
    .sort((a, b) => a.order - b.order);
}

export function getInterestBySlug(slug: string): Interest | null {
  const filePath = path.join(interestsDirectory, `${slug}.mdx`);
  if (!fs.existsSync(filePath)) return null;

  const raw = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(raw);

  return {
    slug,
    title: data.title ?? slug,
    emoji: data.emoji ?? "📄",
    description: data.description ?? "",
    order: data.order ?? 99,
    content,
  };
}
