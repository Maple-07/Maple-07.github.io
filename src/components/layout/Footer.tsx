import Container from "@/components/layout/Container";
import { SITE } from "@/lib/constants";

export default function Footer() {
  return (
    <footer className="mt-32 pb-12 relative z-10">
      <Container>
        <hr className="border-white/10 mb-8" />
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-white/50">
          <p>&copy; {new Date().getFullYear()} {SITE.name}. 保留一些权利。</p>
          <div className="flex items-center gap-4">
            <a href="/rss.xml" className="hover:text-white/80 transition-colors">
              RSS
            </a>
            <span>&middot;</span>
            <span>Built with care</span>
          </div>
        </div>
      </Container>
    </footer>
  );
}
