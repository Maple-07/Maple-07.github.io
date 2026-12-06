export interface PageConfig {
  backgroundImage: string;
}

export const PAGE_CONFIGS: Record<string, PageConfig> = {
  "/": { backgroundImage: "home.jpg" },
  "/posts": { backgroundImage: "posts.jpg" },
  "/about": { backgroundImage: "about.jpg" },
  "/interests": { backgroundImage: "about.jpg" },
  "/traits": { backgroundImage: "about.jpg" },
  "/timeline": { backgroundImage: "about.jpg" },
  "/travel": { backgroundImage: "about.jpg" },
  "/moments": { backgroundImage: "moments.jpg" },
};

export const DEFAULT_PAGE_CONFIG: PageConfig = {
  backgroundImage: "default.jpg",
};

export function getPageConfig(pathname: string): PageConfig {
  const keys = Object.keys(PAGE_CONFIGS).sort((a, b) => b.length - a.length);
  for (const key of keys) {
    if (pathname === key || (key !== "/" && pathname.startsWith(key))) {
      return PAGE_CONFIGS[key];
    }
  }
  return DEFAULT_PAGE_CONFIG;
}
