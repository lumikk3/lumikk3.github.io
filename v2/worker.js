// Cloudflare Workers 静态资源入口：所有请求交给 ASSETS 处理。
// 站点本身是 Astro 构建出的纯静态文件，这里不需要任何业务逻辑。
export default {
  async fetch(request, env) {
    return env.ASSETS.fetch(request);
  },
};