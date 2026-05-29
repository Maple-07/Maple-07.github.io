import fs from "fs";
import path from "path";
import matter from "gray-matter";

export interface TraitMeta {
  slug: string;
  title: string;
  description: string;
}

export interface Trait extends TraitMeta {
  content: string;
}

const traitsDirectory = path.join(process.cwd(), "src", "content", "traits");

export function getAllTraits(): TraitMeta[] {
  if (!fs.existsSync(traitsDirectory)) return [];
  const filenames = fs.readdirSync(traitsDirectory).filter((f) => f.endsWith(".mdx"));
  return filenames.map((filename) => {
    const filePath = path.join(traitsDirectory, filename);
    const raw = fs.readFileSync(filePath, "utf-8");
    const { data } = matter(raw);
    return { slug: filename.replace(/\.mdx$/, ""), title: data.title ?? filename, description: data.description ?? "" };
  });
}

export function getTraitBySlug(slug: string): Trait | null {
  const filePath = path.join(traitsDirectory, `${slug}.mdx`);
  if (!fs.existsSync(filePath)) return null;
  const raw = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(raw);
  return { slug, title: data.title ?? slug, description: data.description ?? "", content };
}
