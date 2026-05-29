import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { evaluate } from "@mdx-js/mdx";
import * as runtime from "react/jsx-runtime";

export async function compileMdxFile(filePath: string): Promise<React.ComponentType | null> {
  try {
    if (!fs.existsSync(filePath)) return null;
    const raw = fs.readFileSync(filePath, "utf-8");
    const { content } = matter(raw);
    const { default: MDXContent } = await evaluate(content, runtime);
    return MDXContent as React.ComponentType;
  } catch {
    return null;
  }
}

export function getMdxFilePath(dir: string, slug: string): string {
  return path.join(process.cwd(), "src", "content", dir, `${slug}.mdx`);
}
