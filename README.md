# zephyrgan — 个人主页

Astro 静态站，部署在 GitHub Pages。

## 本地预览
```bash
npm install
npm run dev      # 打开 http://localhost:4321
```

## 改内容（基本只动这几个文件）
| 想改什么 | 文件 |
|---|---|
| 名字、邮箱、链接、研究方向、首页 News | `src/data/profile.ts` |
| 首页简介那段话 | `src/pages/index.astro` |
| 论文、专利 | `src/data/publications.ts` |
| 实习、教育、获奖 | `src/data/experience.ts` |
| 头像 | 把照片放到 `public/`，改 `profile.ts` 里的 `avatar` |
| Logo / 校徽 | `public/logos/` |
| 写博客 | 在 `src/content/blog/` 新建 `xxx.md`（参考 hello-world.md） |

## 部署到 GitHub Pages
1. 在 GitHub 新建仓库。仓库名叫 `<用户名>.github.io` 时网址最短；否则网址是 `<用户名>.github.io/<仓库名>`，需要把 `astro.config.mjs` 的 `base` 改成 `'/<仓库名>'`。
2. 同时把 `astro.config.mjs` 的 `site` 改成实际网址。
3. 仓库 Settings → Pages → Source 选 **GitHub Actions**。
4. `git push` 到 main 分支，Actions 会自动构建并发布（约 1 分钟）。

Logo 和校徽来自 Wikimedia Commons。
