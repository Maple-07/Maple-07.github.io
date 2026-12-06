import type { MDXComponents } from "mdx/types";

const components: MDXComponents = {
  h1: ({ children }) => (
    <h1 className="font-serif text-3xl md:text-4xl font-bold text-white mt-12 mb-6 leading-tight">
      {children}
    </h1>
  ),
  h2: ({ children }) => (
    <h2 className="font-serif text-2xl md:text-3xl font-semibold text-white/90 mt-10 mb-4 leading-tight">
      {children}
    </h2>
  ),
  h3: ({ children }) => (
    <h3 className="font-serif text-xl md:text-2xl font-medium text-white/85 mt-8 mb-3 leading-snug">
      {children}
    </h3>
  ),
  p: ({ children }) => (
    <p className="text-lg text-white/70 leading-relaxed mb-5 font-[SimSun,STSong,宋体,serif]">{children}</p>
  ),
  a: ({ href, children }) => (
    <a
      href={href}
      className="text-accent underline underline-offset-2 decoration-accent/40 hover:decoration-accent transition-colors"
    >
      {children}
    </a>
  ),
  ul: ({ children }) => (
    <ul className="list-disc list-outside ml-5 mb-5 space-y-2 text-white/70">{children}</ul>
  ),
  ol: ({ children }) => (
    <ol className="list-decimal list-outside ml-5 mb-5 space-y-2 text-white/70">{children}</ol>
  ),
  li: ({ children }) => <li className="leading-relaxed pl-1 text-lg font-[SimSun,STSong,宋体,serif]">{children}</li>,
  blockquote: ({ children }) => (
    <blockquote className="border-l-4 border-accent/40 pl-5 italic text-white/50 my-8">
      {children}
    </blockquote>
  ),
  code: ({ children }) => (
    <code className="bg-white/8 text-white/80 rounded px-1.5 py-0.5 text-sm font-mono">
      {children}
    </code>
  ),
  pre: ({ children }) => (
    <pre className="glass text-white/80 rounded-lg p-5 overflow-x-auto my-6 text-sm font-mono leading-relaxed">
      {children}
    </pre>
  ),
  hr: () => <hr className="my-12 border-white/10" />,
  img: ({ src, alt }) => (
    <img src={src} alt={alt ?? ""} className="rounded-lg my-8 w-full" loading="lazy" />
  ),
  strong: ({ children }) => (
    <strong className="font-semibold text-white">{children}</strong>
  ),
  em: ({ children }) => <em className="italic text-white/80">{children}</em>,
};

export function useMDXComponents(): MDXComponents {
  return components;
}
