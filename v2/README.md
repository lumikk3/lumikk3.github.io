# 钟悦 · 作品集站 v2

> 本目录位于 `lumikk3.github.io` 仓库的 `v2/` 子目录。仓库根目录是上一版单页站点（仍发布在 GitHub Pages），这里是可以独立部署的新版本。

一个纯静态的个人作品集：首页 + 两个项目详情页，中英双语，扫码/输入网址即可打开。

- 技术栈：Astro 5（输出纯静态 HTML），零运行时依赖
- 页面：`/`、`/en/`、`/work/cook-rag`、`/work/ai-interview` 及其英文版，另含 404
- 资源：截图已转 webp，架构图 PNG 2x，音量视频 3 段（共 ~1.1MB）

---

## 本地开发

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # 产物在 dist/
npm run preview  # 预览 dist
```

Node 需要 ≥ 22.12（Astro 5）。构建耗时约 1 秒。

---

## 改内容改哪里

| 要改的东西 | 文件 |
|---|---|
| 姓名 / 学校 / 邮箱 / GitHub | `src/data/content.ts` 顶部的 `profile` |
| 页面文案（按钮、标题、联系方式等） | `src/data/content.ts` 的 `ui`（zh / en 两套） |
| 项目内容（简介、设计决策、指标表、边界） | `src/data/content.ts` 的 `projects`（每个项目 zh / en 两套） |
| 技能标签 | `src/data/content.ts` 的 `skills` |
| 截图 / 视频 | `public/assets/<slug>/` |
| 简历 PDF | `public/resume.pdf`（直接覆盖同名文件） |
| 微信二维码 | `public/assets/wechat-qr.png`（覆盖占位图，建议 1:1、≥300px） |
| 站点二维码 | 重新生成：见下方 |

配色与排版统一在 `src/styles/global.css` 顶部的 CSS 变量里（`--accent` 等）。

---

## 部署

**线上地址：<https://lumikk3.github.io/>**

发布走 GitHub Pages + Actions，`.github/workflows/deploy.yml` 会在 push 到 `main` 时自动构建 `v2/` 并部署到 Pages 根目录。**不需要本地构建，也不需要任何平台账号配置。**

### 为什么是 GitHub Pages

| 方案 | 国内可用性 | 备注 |
|---|---|---|
| **GitHub Pages** | ✅ 基本都能直连 | 当前方案，免费免备案 |
| Cloudflare Workers（`*.workers.dev`） | ❌ 域名被 DNS 污染 | 项目还留着，可作海外备份 |
| EdgeOne Makers | ⚠️ 绑域名必须 ICP 备案 | 项目还留着，备案后可用 |
| 自购域名 + 任意托管 | ✅ | 约 70 元/年，唯一好处是地址短、换托管不用重印二维码 |

仓库 `Settings → Pages → Source` 必须是 **GitHub Actions**（选 `Deploy from a branch` 会读到空目录）。

### 日常更新流程

```bash
# 改内容
vim v2/src/data/content.ts
git add -A && git commit -m "update"
git push origin main          # 需要时加代理：git -c http.proxy=http://127.0.0.1:7897 push
```

推上去后 1–2 分钟自动发布，可以在 Actions 页看进度。

### 换域名后要改三处

1. `astro.config.mjs` 里的 `site`
2. `public/robots.txt` 里的 Sitemap 行
3. 重新生成二维码（下）

```bash
# 在 v2/ 目录下
python ../../_tools/make_qr.py https://新域名/
# 产物：public/assets/qr-site.png 与 qr-site.svg
```

### 附：Cloudflare Workers 部署（备用，海外）

仓库里保留了 `wrangler.jsonc` + `worker.js`。若要在 Cloudflare 上再挂一份：
项目 `zhongyue` → Build command `npm run build`，Deploy `npx wrangler deploy`，Advanced → Path 填 `v2`，环境变量 `NODE_VERSION=22.19.0`。地址是 `https://zhongyue.3634466429.workers.dev`（国内打不开，仅作备份）。

1. `astro.config.mjs` 里的 `site`
2. `public/robots.txt` 里的 Sitemap 行
3. 重新生成站点二维码（下）

```bash
# 在 v2/ 目录下
python ../../_tools/make_qr.py https://你的域名
# 产物：public/assets/qr-site.png 与 qr-site.svg
npm run build
```

---

## 目录结构

```text
portfolio/
├─ src/
│  ├─ components/     Header / Footer / Home / ProjectPage
│  ├─ data/content.ts 全站内容（改字都在这里）
│  ├─ layouts/Base.astro
│  ├─ pages/          首页、详情页、英文版、404
│  └─ styles/global.css
├─ public/
│  ├─ assets/
│  │  ├─ cook-rag/     截图 + 架构图 + 封面 + og
│  │  ├─ ai-interview/ 截图 + 视频 + 架构图 + 封面 + og
│  │  ├─ wechat-qr.png  ← 换成你自己的微信码
│  │  └─ qr-site.png/svg 站点二维码
│  ├─ resume.pdf
│  ├─ og.png         首页分享卡片
│  ├─ favicon.svg
│  └─ robots.txt
└─ astro.config.mjs
```

---

## 已知限制

- `cook-rag` 的四张截图原生宽度只有 800px，页面里没有放大展示，避免发虚。
- AI 面试平台的界面截图属于上游开源实现，页面上已明确标注归属，不要删掉那段说明。
- 视频用 `<video muted playsinline>` 才能自动播放；iOS 上首次可能仍需点一下。