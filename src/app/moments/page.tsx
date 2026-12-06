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
  { slug: "bg1", src: "/images/backgrounds/home.jpg", alt: "背景图1", caption: "背景图1" },
  { slug: "bg2", src: "/images/backgrounds/about.jpg", alt: "背景图2", caption: "背景图2" },
  { slug: "bg3", src: "/images/backgrounds/posts.jpg", alt: "背景图3", caption: "背景图3" },
  { slug: "bg4", src: "/images/backgrounds/moments.jpg", alt: "背景图4", caption: "背景图4" },
  { slug: "photo1", src: "/images/moments/1.jpg", alt: "西安广仁寺", caption: "西安广仁寺" },
  { slug: "photo2", src: "/images/moments/2.jpg", alt: "学校落叶", caption: "学校落叶" },
  { slug: "photo3", src: "/images/moments/3.jpg", alt: "大唐不夜城", caption: "大唐不夜城" },
  { slug: "photo4", src: "/images/moments/4.jpg", alt: "学校花花1", caption: "学校花花1" },
  { slug: "photo5", src: "/images/moments/5.jpg", alt: "学校花花2", caption: "学校花花2" },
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
          </GlassCard>
        </AnimatedSection>
        <div className="mt-10">
          <CommentSection />
        </div>
      </div>
    </Container>
  );
}
