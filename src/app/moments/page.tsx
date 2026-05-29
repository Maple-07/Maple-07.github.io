import Link from "next/link";
import type { Metadata } from "next";
import Container from "@/components/layout/Container";
import GlassCard from "@/components/effects/GlassCard";
import AnimatedSection from "@/components/effects/AnimatedSection";
import CommentSection from "@/components/posts/CommentSection";

export const metadata: Metadata = {
  title: "照片墙",
  description: "用照片记录生活中的美好瞬间。",
};

const PHOTOS = [
  { slug: "sunset", src: "/images/moments/placeholder-1.svg", alt: "某个黄昏的天空", caption: "某个黄昏的天空" },
  { slug: "cafe", src: "/images/moments/placeholder-2.svg", alt: "街角的咖啡馆", caption: "街角的咖啡馆" },
  { slug: "bookshelf", src: "/images/moments/placeholder-3.svg", alt: "书架的一角", caption: "书架的一角" },
  { slug: "rain", src: "/images/moments/placeholder-4.svg", alt: "雨后的街道", caption: "雨后的街道" },
  { slug: "cat", src: "/images/moments/placeholder-5.svg", alt: "路边的野猫", caption: "路边的野猫" },
  { slug: "sunset-window", src: "/images/moments/placeholder-6.svg", alt: "窗外的晚霞", caption: "窗外的晚霞" },
];

export default function MomentsPage() {
  return (
    <Container>
      <div className="py-16">
        <AnimatedSection direction="up">
          <GlassCard className="p-6 sm:p-10">
            <h1 className="font-serif text-4xl font-bold text-white mb-2">照片墙</h1>
            <p className="text-white/40">生活中有很多美好的瞬间，用照片把它们留住。</p>
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 bg-black/60 rounded-xl p-4">
              {PHOTOS.map((photo) => (
                <Link key={photo.slug} href={`/moments/${photo.slug}`} className="group relative aspect-[4/3] rounded-xl overflow-hidden cursor-pointer bg-black">
                  <img src={photo.src} alt={photo.alt} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-100" />
                  <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                    <p className="text-white text-sm">{photo.caption}</p>
                  </div>
                </Link>
              ))}
            </div>
            <p className="text-center text-white/30 text-sm mt-12">更多瞬间正在路上...</p>
          </GlassCard>
        </AnimatedSection>
        <div className="mt-10">
          <CommentSection />
        </div>
      </div>
    </Container>
  );
}
