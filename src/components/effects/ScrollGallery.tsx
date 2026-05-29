"use client";

import { useRef } from "react";

interface GalleryImage {
  src: string;
  alt: string;
  caption?: string;
}

const defaultImages: GalleryImage[] = [
  { src: "/images/moments/placeholder-1.svg", alt: "作品 1", caption: "某一个黄昏" },
  { src: "/images/moments/placeholder-2.svg", alt: "作品 2", caption: "安静的角落" },
  { src: "/images/moments/placeholder-3.svg", alt: "作品 3", caption: "光影之间" },
  { src: "/images/moments/placeholder-4.svg", alt: "作品 4", caption: "雨后" },
  { src: "/images/moments/placeholder-5.svg", alt: "作品 5", caption: "偶然遇见" },
  { src: "/images/moments/placeholder-6.svg", alt: "作品 6", caption: "日常" },
];

export default function ScrollGallery({ images = defaultImages }: { images?: GalleryImage[] }) {
  const scrollRef = useRef<HTMLDivElement>(null);

  return (
    <div className="mt-12">
      <h3 className="font-serif text-xl font-semibold text-white mb-6">作品集</h3>
      <div ref={scrollRef} className="flex gap-4 overflow-x-auto scrollbar-hide snap-x snap-mandatory pb-4">
        {images.map((img, i) => (
          <div key={i} className="flex-shrink-0 w-64 sm:w-80 snap-center">
            <div className="aspect-[4/3] rounded-xl overflow-hidden glass border-0">
              <img src={img.src} alt={img.alt} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
            </div>
            {img.caption && <p className="text-white/50 text-sm mt-2 text-center">{img.caption}</p>}
          </div>
        ))}
      </div>
    </div>
  );
}
