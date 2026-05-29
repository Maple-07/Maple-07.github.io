import type { ElementType } from "react";

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  as?: ElementType;
}

export default function GlassCard({
  children,
  className = "",
  as: Tag = "div",
}: GlassCardProps) {
  return (
    <Tag className={`glass ${className}`}>
      {children}
    </Tag>
  );
}
