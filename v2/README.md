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

仓库根目录是旧版单页站，新站在 `v2/` 子目录 —— 所以构建时**必须把根目录指向 `v2`**，否则会去读根目录那套旧文件。

产物是 `dist/`，两家都免备案、免费用、自动 HTTPS。

### 通用设置（两家一样）

| 项 | 值 |
|---|---|
| 仓库 | `lumikk3/lumikk3.github.io`，分支 `main` |
| Root Directory / 根目录 | **`v2`** |
| Framework preset | Astro（或 Static / None） |
| Build command | `npm run build` |
| Output directory | `dist` |
| Node 版本 | **≥ 22.19**（Astro 5 的依赖硬要求，平台默认的 18/20 会构建失败） |

环境变量里加一条：

```text
NODE_VERSION=22.19.0
```

### 方案一：EdgeOne Pages（国内访问优先推荐）

1. <https://edgeone.ai/products/pages>，微信/QQ 登录并实名
2. 「创建项目」→ 连接 GitHub → 选 `lumikk3/lumikk3.github.io`
3. 按上表填（重点是根目录 `v2` 和 `NODE_VERSION`）
4. 部署完成后拿到 `xxx.edgeone.app` 域名

### 方案二：Cloudflare Pages（备选 / 海外）

1. <https://dash.cloudflare.com> → Workers & Pages → Create → Pages → 连接 Git
2. 同样按上表填；Root directory 在 Advanced 里，环境变量加 `NODE_VERSION=22.19.0`
3. 拿到 `xxx.pages.dev`

> 建议两边都部署同一份代码：国内用 EdgeOne 的域名做二维码指向，Cloudflare 作为备份与海外访问。
> 两个平台都支持绑定自己的域名（免费），自定义域只需要改 DNS，不用改代码。

### 换域名后要改三处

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