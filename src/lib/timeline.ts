import fs from "fs";
import path from "path";
import matter from "gray-matter";

export interface TimelineMeta {
  slug: string;
  year: string;
  title: string;
  description: string;
}

export interface TimelineItem extends TimelineMeta {
  content: string;
}

const timelineDirectory = path.join(process.cwd(), "src", "content", "timeline");

export function getAllTimeline(): TimelineMeta[] {
  if (!fs.existsSync(timelineDirectory)) return [];
  const filenames = fs.readdirSync(timelineDirectory).filter((f) => f.endsWith(".mdx"));
  return filenames.map((filename) => {
    const filePath = path.join(timelineDirectory, filename);
    const raw = fs.readFileSync(filePath, "utf-8");
    const { data } = matter(raw);
    return { slug: filename.replace(/\.mdx$/, ""), year: data.year ?? "", title: data.title ?? filename, description: data.description ?? "" };
  });
}

export function getTimelineBySlug(slug: string): TimelineItem | null {
  const filePath = path.join(timelineDirectory, `${slug}.mdx`);
  if (!fs.existsSync(filePath)) return null;
  const raw = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(raw);
  return { slug, year: data.year ?? "", title: data.title ?? slug, description: data.description ?? "", content };
}
