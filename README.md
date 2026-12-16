# ai.tctec.com · 深圳市亚森科技有限公司企业级 AI 解决方案官网

纯静态响应式企业官网（HTML + CSS + 原生 JS），面向深圳及粤港澳大湾区企业展示标准报价方案、七大业务模块、交付形态与商务条款。

## 本地预览

直接用浏览器打开 `index.html`，或运行任意静态服务器：

```powershell
python -m http.server 8080
```

## 部署方式

本项目为纯静态站点，无需构建步骤，可直接部署至：
- **腾讯云 EdgeOne Pages / 静态网站托管**
- **Cloudflare Pages / GitHub Pages**
- **Nginx / Caddy**（指向仓库根目录即可）

域名解析：在 `tctec.com` DNS 中添加 `ai` 子域名的 `CNAME` 记录指向托管平台分配的地址。
