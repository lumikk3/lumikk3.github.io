# 钟悦 · AI Agent / RAG 工程作品集

浅色极简编辑风格的单页静态作品集：纸白底、墨黑字、衬线强调与细线分隔，重点展示两个项目：

- **review-runtime**：可审计代码评审 Agent Runtime（状态机、四档预算、工具治理、MCP/A2A、trace / replay）
- **cook-rag**：「尝尝咸淡」Agentic RAG 菜谱问答（四路召回、RRF + rerank、Judge 与引用闭环）

站点无构建步骤、无外部 CDN 依赖，字体、截图、OG 图均已本地化。

## 本地预览

推荐在项目目录启动静态服务器（避免浏览器对 `file://` 字体加载的限制）：

```powershell
python -m http.server 8080
```

然后访问 `http://localhost:8080/`。也可以直接双击 `index.html` 预览，交互功能不依赖服务端。

## 目录结构

```text
index.html            单页站点
styles.css            全站样式与响应式
main.js               导航、滚动动效、项目图库与灯箱
404.html              GitHub Pages 404 页
assets/fonts/         本地子集字体
assets/projects/      两个项目的真实截图
assets/og-image.png   1200×630 社交分享图
assets/og.html        OG 分享图源文件
favicon / robots / sitemap / .nojekyll
```

## 部署到 GitHub Pages

本目录已经初始化 Git 仓库并完成首次提交，部署只需要创建远程仓库并推送。

### 1. 创建仓库

登录 GitHub，新建一个 **Public** 仓库，名称必须是：

```text
lumikk3.github.io
```

不要勾选 “Add a README file” 或添加 `.gitignore`，保持空仓库。

也可以直接打开：<https://github.com/new?name=lumikk3.github.io>

### 2. 推送代码

在项目目录执行：

```powershell
git remote add origin https://github.com/lumikk3/lumikk3.github.io.git
git push -u origin main
```

如果之前已经添加过远程地址，改用：

```powershell
git remote set-url origin https://github.com/lumikk3/lumikk3.github.io.git
git push -u origin main
```

推送时会弹出 GitHub 登录窗口，完成授权即可。

### 3. 确认 Pages

仓库推送后，进入 **Settings → Pages**，确认：

- Source：`Deploy from a branch`
- Branch：`main` / `/(root)`

保存后等待 1–3 分钟，访问：

```text
https://lumikk3.github.io/
```

仓库名就是 `lumikk3.github.io` 时，GitHub 通常会自动启用 Pages；若首页仍显示 404，手动确认上述设置即可。

## 后续更新

修改本地文件后执行：

```powershell
git add .
git commit -m "update portfolio"
git push
```

## 已核对的外部链接

- GitHub 主页：<https://github.com/lumikk3>
- review-runtime：<https://github.com/lumikk3/review-runtime>
- cook-rag：<https://github.com/lumikk3/cook-rag>

## 域名一致性说明

当前 canonical、Open Graph URL、`robots.txt` 与 `sitemap.xml` 均假设站点地址为 `https://lumikk3.github.io/`。

如果最终使用其他仓库名，例如 `portfolio`，站点地址会变成 `https://lumikk3.github.io/portfolio/`，需要同步修改：

- `index.html` 中的 canonical 与 `og:url` / `og:image`
- `robots.txt` 中的 Sitemap 地址
- `sitemap.xml` 中的 `<loc>`

如果只改仓库名而暂时不改这些地址，页面主体仍可访问，但搜索引擎规范地址与社交分享图可能失效。
