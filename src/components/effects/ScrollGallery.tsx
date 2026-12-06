"use client";

import { useRef } from "react";

interface GalleryImage {
  src: string;
  alt: string;
  caption?: string;
}

const defaultImages: GalleryImage[] = [
  { src: "/images/moments/1.jpg", alt: "作品 1", caption: "西安广仁寺" },
  { src: "/images/moments/2.jpg", alt: "作品 2", caption: "学校落叶" },
  { src: "/images/moments/3.jpg", alt: "作品 3", caption: "大唐不夜城" },
  { src: "/images/moments/4.jpg", alt: "作品 4", caption: "学校花花1" },
  { src: "/images/moments/5.jpg", alt: "作品 5", caption: "学校花花2" },
];

export default function ScrollGallery({ images = defaultImages, title = "作品集" }: { images?: GalleryImage[]; title?: string }) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: "left" | "right") => {
    if (!scrollRef.current) return;
    const w = scrollRef.current.clientWidth * 0.8;
    scrollRef.current.scrollBy({ left: dir === "left" ? -w : w, behavior: "smooth" });
  };

  return (
    <div className="mt-12">
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-serif text-xl font-semibold text-white">{title}</h3>
        <div className="flex gap-2">
          <button onClick={() => scroll("left")} className="w-8 h-8 rounded-full glass flex items-center justify-center hover:bg-white/15 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="white" className="w-4 h-4"><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" /></svg>
          </button>
          <button onClick={() => scroll("right")} className="w-8 h-8 rounded-full glass flex items-center justify-center hover:bg-white/15 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="white" className="w-4 h-4"><path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" /></svg>
          </button>
        </div>
      </div>
      <div ref={scrollRef} className="flex gap-4 overflow-x-auto scrollbar-hide snap-x snap-mandatory pb-4">
        {images.map((img, i) => (
          <div key={i} className="flex-shrink-0 w-64 sm:w-80 snap-center">
            <div className="aspect-[4/3] rounded-xl overflow-hidden bg-black/40">
              <img src={img.src} alt={img.alt} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
            </div>
            {img.caption && <p className="text-white/50 text-sm mt-2 text-center">{img.caption}</p>}
          </div>
        ))}
      </div>
    </div>
  );
}
