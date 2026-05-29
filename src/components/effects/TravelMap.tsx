import Link from "next/link";

const CITIES = [
  { slug: "kyoto", name: "京都", description: "安静的古都气质", image: "/images/interests/travel.jpg" },
  { slug: "dali", name: "大理", description: "蓝天白云下无所事事", image: "/images/interests/walking.jpg" },
  { slug: "chiang-mai", name: "清迈", description: "咖啡馆和夜市令人难忘", image: "/images/interests/coffee.jpg" },
  { slug: "taipei", name: "台北", description: "烟火气和文艺感并存", image: "/images/interests/reading.jpg" },
  { slug: "tokyo", name: "东京", description: "秩序与混乱的完美融合", image: "/images/interests/photography.jpg" },
  { slug: "chengdu", name: "成都", description: "慢节奏的生活美学", image: "/images/interests/writing.jpg" },
];

export default function TravelMap() {
  return (
    <div className="mt-12">
      <h3 className="font-serif text-xl font-semibold text-white mb-6">去过的地方</h3>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {CITIES.map((city) => (
          <Link
            key={city.slug}
            href={`/travel/${city.slug}`}
            className="group relative h-32 rounded-xl overflow-hidden cursor-pointer"
          >
            <div
              className="absolute inset-0 bg-cover bg-center group-hover:scale-110 transition-transform duration-500"
              style={{ backgroundImage: `url(${city.image})` }}
            />
            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors" />
            <div className="absolute inset-0 flex flex-col items-center justify-center p-4">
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
