export interface PageConfig {
  backgroundImage: string;
}

export interface GiscusConfig {
  repo: `${string}/${string}`;
  repoId: string;
  category: string;
  categoryId: string;
  mapping: "pathname" | "url" | "title";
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

export const GISCUS_CONFIG: GiscusConfig = {
  repo: "YOUR_USERNAME/YOUR_REPO",
  repoId: "R_kgDOXXXXXXX",
  category: "Comments",
  categoryId: "DIC_kwXXXXXXX",
  mapping: "pathname",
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
