# 部署指南 - 玩具乐园项目

恭喜你完成了项目的开发！以下是几种将 Next.js 项目部署到公网的常见方案，以及它们的优缺点对比，你可以根据需求选择最适合的一种。

## 方案一：Vercel (官方推荐，最简单)

Vercel 是 Next.js 的开发团队，提供了对 Next.js 的零配置部署支持。

### 部署步骤
1.  将你的代码推送到 GitHub、GitLab 或 Bitbucket。
2.  注册 [Vercel](https://vercel.com) 账号。
3.  在 Vercel 面板点击 "Add New..." -> "Project"，导入你的 Git 仓库。
4.  Vercel 会自动检测是 Next.js 项目，点击 "Deploy" 即可。

### 优缺点
*   **优点**：
    *   **零配置**：自动识别构建命令，无需手动设置。
    *   **自动化 CI/CD**：每次推送到 Git 自动重新部署。
    *   **功能完整**：完美支持 App Router、SSR (服务端渲染)、API Routes 等所有 Next.js 特性。
    *   **免费额度大**：个人非商业用途通常免费。
*   **缺点**：
    *   **国内访问速度**：Vercel 的默认节点在海外，国内访问速度可能不稳定，且默认分配的 `.vercel.app` 域名在某些网络环境下可能被拦截。
    *   **Serverless 冷启动**：如果长时间无人访问，再次访问时可能需要几秒钟唤醒。

---

## 方案二：Docker + 云服务器 (适合国内商业部署)

如果你拥有一台云服务器（如阿里云、腾讯云），或者因为业务需要必须部署在国内服务器上（以便备案），使用 Docker 是最标准的选择。

### 部署步骤
1.  在项目根目录创建 `Dockerfile`（Next.js 官方提供了[示例](https://github.com/vercel/next.js/tree/canary/examples/with-docker)）。
2.  构建 Docker 镜像：`docker build -t nextjs-docker .`
3.  运行容器：`docker run -p 3000:3000 nextjs-docker`
4.  使用 Nginx 做反向代理指向 3000 端口。

### 优缺点
*   **优点**：
    *   **自主可控**：数据和服务器完全掌握在自己手中。
    *   **国内优化**：部署在国内服务器上，配合 CDN，国内访问速度最快。
    *   **无厂商锁定**：可以在任何支持 Docker 的云平台上迁移。
*   **缺点**：
    *   **门槛较高**：需要懂 Linux、Docker、Nginx 等运维知识。
    *   **成本**：需要购买云服务器。
    *   **维护**：需要自己负责服务器的安全更新和维护。
    *   **备案**：如果使用国内服务器绑定域名，必须进行 ICP 备案。

---

## 方案三：Netlify (类似 Vercel 的替代者)

Netlify 是另一个非常流行的前端部署平台，操作体验和 Vercel 非常相似。

### 部署步骤
1.  注册 Netlify，关联 GitHub 仓库。
2.  Netlify 通常能自动检测并安装 Next.js 插件进行构建。

### 优缺点
*   **优点**：
    *   **简单易用**：拖拽上传或 Git 绑定均可。
    *   **全球 CDN**：静态资源分发很快。
*   **缺点**：
    *   **Next.js 支持**：虽然支持很好，但毕竟不是 Next.js 亲爹，最新特性的适配速度偶尔略慢于 Vercel。
    *   **国内网络**：同样面临国内访问不稳定的问题。

---

## 方案四：静态导出 (Static Export) + GitHub Pages

如果你的网站不需要服务端渲染（SSR）或 API 路由，纯粹是展示内容，可以将其导出为静态 HTML/CSS/JS 文件。

### 部署步骤
1.  修改 `next.config.ts` (或 .js)，添加 `output: 'export'`。
2.  运行 `npm run build`，会生成 `out` 文件夹。
3.  将 `out` 文件夹的内容上传到 GitHub Pages 或任何静态文件托管服务。

### 优缺点
*   **优点**：
    *   **成本极低**：完全免费的静态托管到处都是 (GitHub Pages, Cloudflare Pages)。
    *   **极其安全**：没有后端服务器，不存在数据库被黑等风险。
*   **缺点**：
    *   **功能受限**：不支持动态路由（需预渲染）、不支持 API Routes、不支持 `headers()` / `cookies()` 等服务端功能。
    *   **图片优化受限**：Next.js 自带的 `<Image>` 优化组件默认依懒服务端，静态导出需要配置第三方 loader。

---

## 总结建议

1.  **个人展示 / 快速上线 / 测试**：首选 **Vercel**。体验最好，几分钟搞定。
2.  **面向国内用户的正式产品**：首选 **Docker + 阿里云/腾讯云**。速度快，稳定，合规（ICP备案）。
3.  **极简静态站**：**静态导出 + GitHub Pages/Cloudflare Pages**。完全免费且无需维护。
