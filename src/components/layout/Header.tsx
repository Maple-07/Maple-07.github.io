"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import ThemeToggle from "@/components/ui/ThemeToggle";
import Container from "@/components/layout/Container";
import { SITE, AVATAR_PATH } from "@/lib/constants";

const NAV = [
  { href: "/", label: "首页", icon: "M2.25 12l8.954-8.955a1.126 1.126 0 011.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" },
  { href: "/posts", label: "杂文集", icon: "M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" },
  { href: "/moments", label: "照片墙", icon: "M6.827 6.175A2.31 2.31 0 015.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 00-1.134-.175 2.31 2.31 0 01-1.64-1.055l-.822-1.316a2.192 2.192 0 00-1.736-1.039 48.774 48.774 0 00-5.232 0 2.192 2.192 0 00-1.736 1.039l-.821 1.316z M16.5 12a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0z" },
  { href: "/about", label: "关于", icon: "M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" },
];

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 nav-glass !rounded-none !border-t-0 !border-l-0 !border-r-0 border-b border-white/10">
      <Container>
        <div className="flex items-center justify-between h-16">
          {/* Left: theme toggle */}
          <ThemeToggle />

          {/* Center: icon nav */}
          <nav className="absolute left-1/2 -translate-x-1/2 flex items-center gap-1">
            {NAV.map((item) => {
              const isActive = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`p-2 rounded-lg transition-colors ${
                    isActive ? "text-accent bg-accent/10" : "text-white/50 hover:text-white/80 hover:bg-white/5"
                  }`}
                  title={item.label}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                    <path strokeLinecap="round" strokeLinejoin="round" d={item.icon} />
                  </svg>
                </Link>
              );
            })}
          </nav>

          {/* Right: avatar + name */}
          <Link href="/" className="flex items-center gap-2 group">
            <span className="font-serif text-base font-semibold text-white/80 group-hover:text-accent transition-colors hidden sm:inline">
              {SITE.name}
            </span>
            <div className="relative w-9 h-9 rounded-full overflow-hidden ring-2 ring-white/30 group-hover:ring-accent/50 transition-all shadow-lg">
              <Image src={AVATAR_PATH} alt="Avatar" fill sizes="36px" className="object-cover" />
            </div>
          </Link>
        </div>
      </Container>
    </header>
  );
}
