import Link from "next/link";
import Container from "@/components/layout/Container";

export default function NotFound() {
  return (
    <Container>
      <div className="flex flex-col items-center justify-center py-32 text-center">
        <h1 className="font-serif text-8xl font-bold text-accent/30">404</h1>
        <h2 className="font-serif text-2xl font-semibold text-ink mt-4">页面不见了</h2>
        <p className="text-muted mt-3 max-w-sm">
          你正在寻找的页面可能已经被移动、删除，或者从来没有存在过。
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex items-center gap-2 text-accent hover:underline underline-offset-2 font-medium"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="w-4 h-4"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18" />
          </svg>
          回到首页
        </Link>
      </div>
    </Container>
  );
}
