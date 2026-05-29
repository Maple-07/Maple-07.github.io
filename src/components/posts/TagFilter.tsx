"use client";

interface TagFilterProps {
  tags: string[];
  selected: string | null;
  onSelect: (tag: string | null) => void;
}

export default function TagFilter({ tags, selected, onSelect }: TagFilterProps) {
  if (tags.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-2">
      <button
        onClick={() => onSelect(null)}
        className={`text-xs px-3 py-1.5 rounded-full transition-colors ${
          selected === null
            ? "bg-ink text-cream dark:bg-dark-text dark:text-dark-bg"
            : "bg-surface dark:bg-dark-surface border border-border text-muted hover:text-ink"
        }`}
      >
        全部
      </button>
      {tags.map((tag) => (
        <button
          key={tag}
          onClick={() => onSelect(selected === tag ? null : tag)}
          className={`text-xs px-3 py-1.5 rounded-full transition-colors ${
            selected === tag
              ? "bg-ink text-cream dark:bg-dark-text dark:text-dark-bg"
              : "bg-surface dark:bg-dark-surface border border-border text-muted hover:text-ink"
          }`}
        >
          {tag}
        </button>
      ))}
    </div>
  );
}
