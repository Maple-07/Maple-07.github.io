"use client";

const BOOKS = [
  { name: "文学小说", percent: 40, color: "#7eb8da" },
  { name: "哲学随笔", percent: 20, color: "#818cf8" },
  { name: "非虚构", percent: 20, color: "#34d399" },
  { name: "诗歌", percent: 10, color: "#fbbf24" },
  { name: "其他", percent: 10, color: "#f472b6" },
];

const BOOKLIST = [
  { title: "百年孤独", author: "加西亚·马尔克斯", url: "#", stars: 5, review: "第三次重读，每次都有新的感受。" },
  { title: "挪威的森林", author: "村上春树", url: "#", stars: 5, review: "青春、爱情与死亡的温柔叙述。" },
  { title: "思考，快与慢", author: "丹尼尔·卡尼曼", url: "#", stars: 4, review: "改变了我对思维方式的理解。" },
  { title: "活着", author: "余华", url: "#", stars: 5, review: "简单却震撼人心的故事。" },
  { title: "小王子", author: "安托万·德·圣-埃克苏佩里", url: "#", stars: 4, review: "每个年龄段读都有不同体会。" },
];

function Stars({ count }: { count: number }) {
  return (
    <span className="inline-flex gap-0.5 ml-1">
      {[1, 2, 3, 4, 5].map((s) => (
        <svg key={s} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill={s <= count ? "#fbbf24" : "none"} stroke={s <= count ? "#fbbf24" : "#6b7280"} className="w-3.5 h-3.5">
          <path fillRule="evenodd" d="M10.868 2.884c-.321-.772-1.415-.772-1.736 0l-1.83 4.401-4.753.381c-.833.067-1.171 1.107-.536 1.651l3.62 3.102-1.106 4.637c-.194.813.691 1.456 1.405 1.02L10 15.591l4.069 2.485c.713.436 1.598-.207 1.404-1.02l-1.106-4.637 3.62-3.102c.635-.544.297-1.584-.536-1.65l-4.752-.382-1.831-4.401z" clipRule="evenodd" />
        </svg>
      ))}
    </span>
  );
}

function polarToCartesian(cx: number, cy: number, r: number, angle: number) {
  const rad = ((angle - 90) * Math.PI) / 180;
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
}

function describeArc(cx: number, cy: number, r: number, startAngle: number, endAngle: number) {
  const start = polarToCartesian(cx, cy, r, endAngle);
  const end = polarToCartesian(cx, cy, r, startAngle);
  const large = endAngle - startAngle > 180 ? 1 : 0;
  return `M ${start.x} ${start.y} A ${r} ${r} 0 ${large} 0 ${end.x} ${end.y} L ${cx} ${cy} Z`;
}

export default function DonutChart() {
  let cumulative = 0;
  const slices = BOOKS.map((b) => {
    const start = cumulative;
    cumulative += b.percent * 3.6;
    return { ...b, start, end: cumulative };
  });

  return (
    <div className="mt-12">
      <h3 className="font-serif text-xl font-semibold text-white mb-6">阅读类型分布</h3>
      <div className="flex flex-col md:flex-row items-center gap-8">
        <svg viewBox="0 0 200 200" className="w-48 h-48 flex-shrink-0">
          {slices.map((s, i) => (
            <path key={i} d={describeArc(100, 100, 80, s.start, s.end)} fill={s.color} opacity={0.85}>
              <title>{s.name}: {s.percent}%</title>
            </path>
          ))}
          <circle cx="100" cy="100" r="45" fill="#1a1a2e" />
          <text x="100" y="96" textAnchor="middle" fill="white" fontSize="18" fontWeight="bold">阅读</text>
          <text x="100" y="116" textAnchor="middle" fill="#94a3b8" fontSize="12">类型分布</text>
        </svg>
        <div className="space-y-2 flex-1">
          {BOOKS.map((b, i) => (
            <div key={i} className="flex items-center gap-2 text-sm">
              <span className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: b.color }} />
              <span className="text-white/70">{b.name}</span>
              <span className="text-white/40 ml-auto">{b.percent}%</span>
            </div>
          ))}
        </div>
      </div>

      <h3 className="font-serif text-xl font-semibold text-white mt-12 mb-6">书单推荐</h3>
      <div className="space-y-3">
        {BOOKLIST.map((book, i) => (
          <div key={i} className="glass p-4 rounded-xl">
            <div className="flex items-center gap-2">
              <a href={book.url} className="font-medium text-accent hover:underline">{book.title}</a>
              <span className="text-white/40 text-sm">— {book.author}</span>
              <Stars count={book.stars} />
            </div>
            <p className="text-white/50 text-sm mt-1">{book.review}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
