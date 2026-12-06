# 枫咊的个人博客

Next.js 16 + MDX 的纯静态个人博客，无服务端依赖，构建产物直接部署到 GitHub Pages。

- 在线地址：https://maple-07.github.io/
- 文章目录：`src/content/`

## 技术栈

| 能力 | 实现 |
| --- | --- |
| 框架 | Next.js 16 App Router，`output: "export"` 静态导出 |
| 内容 | MDX（`@next/mdx` + `gray-matter` 解析 frontmatter） |
| 样式 | Tailwind CSS v4 |
| 动效 | framer-motion |
| 主题 | next-themes（跟随系统 / 手动切换） |

## 本地开发

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # 生成静态站点到 out/
```

## 写文章

在 `src/content/posts/` 下新建 `.mdx` 文件，字段由 `src/lib/posts.ts` 解析。
`draft: true` 的文章只在 `npm run dev` 时可见，不会进构建产物。

## 部署

推送到 `master` 分支后，GitHub Actions（`.github/workflows/deploy.yml`）自动执行
`npm ci && npm run build`，并把 `out/` 发布到 GitHub Pages。

**站点必须部署在域名根路径**（仓库名为 `Maple-07.github.io`）。
页面里的图片、BGM 使用 `/images/...`、`/audio/...` 这类根绝对路径，
部署到 `/<repo>/` 子路径会导致所有图片和音频 404。

## 已知待办

- [ ] 背景图与相册压缩为 WebP（当前 `public/images` 约 11MB，10 张图超过 500KB）
- [ ] `favicon.png` 从 1.42MB 缩到 32×32 / 180×180
- [ ] BGM（9.4MB）迁到对象存储，避免占用 GitHub Pages 的流量额度
- [ ] 补回 RSS 输出（页脚的 RSS 入口已暂时移除）