# AGENTS.md

个人主页，Astro 7 + Tailwind CSS 4 纯静态站，部署到 https://dairycode.github.io 。

## 约定

- 只做中文，风格为极简留白：中性灰配色、大量留白、不加花哨动效。
- 内容全部维护在 `src/data/profile.ts`，组件只负责展示；改内容不要改组件。
- 每个页面区块是 `src/components/` 下的一个组件，统一用 `Section.astro` 包裹。
- 样式优先使用 Tailwind 工具类；明暗主题用 `dark:` 变体（基于 `html.dark` class）。
- 静态资源（头像、照片、简历 PDF）放 `public/`。
- 不要自动 git commit / push：改动验证后留在工作区，由用户自行提交。

## 命令

- `npm run dev`：本地开发
- `npm run build`：类型检查（astro check）+ 构建，改动后必须通过
- `npm run preview`：预览构建产物

## 部署

推送 `master` 后由 `.github/workflows/deploy.yml` 自动部署。仓库 Settings → Pages 的 Source 需设为 GitHub Actions。
