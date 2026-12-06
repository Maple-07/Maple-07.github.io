import Link from "next/link";

const CITIES = [
  { slug: "Beijing", name: "北京", description: "正道的光", image: "/images/interests/travel.jpg" },
  { slug: "Xian", name: "西安", description: "一梦长安", image: "/images/interests/walking.jpg" },
  { slug: "Wuhan", name: "武汉", description: "石楠花香（划去）", image: "/images/interests/coffee.jpg" },
  { slug: "Qingdao", name: "青岛", description: "惬意滨海", image: "/images/interests/reading.jpg" },
  { slug: "Kaifeng", name: "开封", description: "汴京小城", image: "/images/interests/photography.jpg" },
  { slug: "Nanjing", name: "南京", description: "金陵风雨", image: "/images/interests/writing.jpg" },
];

export default function TravelMap() {
  return (
    <div className="mt-12">
      <h3 className="font-serif text-xl font-semibold text-white mb-2">去过的地方</h3>
      <p className="text-white/30 text-xs mb-6">点击卡片查看详情 &darr;</p>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {CITIES.map((city) => (
          <Link
            key={city.slug}
            href={`/travel/${city.slug}`}
            className="group relative h-32 rounded-xl overflow-hidden cursor-pointer block"
          >
            <div
              className="absolute inset-0 bg-cover bg-center group-hover:scale-110 transition-transform duration-500 pointer-events-none"
              style={{ backgroundImage: `url(${city.image})` }}
            />
            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors pointer-events-none" />
            <div className="absolute inset-0 flex flex-col items-center justify-center p-4 pointer-events-none">
              <span className="text-lg md:text-xl font-serif font-bold text-white group-hover:text-accent transition-colors">
                {city.name}
              </span>
              <span className="text-xs text-white/60 mt-1 text-center">
                {city.description}
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
