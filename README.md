# lumikk3.github.io

这个仓库现在只承载**新版作品集 `v2/` 的源码**。旧版单页站已于本次提交下架（内容仍完整保留在 git 历史里，见 commit `179e900`，随时可恢复）。

## 新版站点

- 源码：[`v2/`](v2/)，Astro 5 纯静态，中英双语，首页 + 两个项目详情页
- 本地开发：`cd v2 && npm install && npm run dev`
- 部署：EdgeOne Pages / Cloudflare Pages，**Root Directory 填 `v2`**，构建 `npm run build`，输出 `dist`
- 详细说明见 [v2/README.md](v2/README.md)

`lumikk3.github.io` 这个地址随旧站一起停止更新；新站会部署到独立域名（免备案）。

## 旧站恢复办法

```bash
# 只取回旧版文件到工作区（不影响当前分支）
git checkout 179e900 -- .

# 或者直接看当时的完整树
git ls-tree -r 179e900
```