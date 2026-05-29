import Link from "next/link";

interface TagBadgeProps {
  tag: string;
  clickable?: boolean;
}

export default function TagBadge({ tag, clickable = false }: TagBadgeProps) {
  const base =
    "inline-block text-xs px-2.5 py-1 rounded-full bg-white/8 text-white/50 font-medium transition-colors";

  if (clickable) {
    return (
      <Link href={`/posts?tag=${encodeURIComponent(tag)}`} className={`${base} hover:bg-white/15 hover:text-white/80`}>
        {tag}
      </Link>
    );
  }

  return <span className={base}>{tag}</span>;
}
