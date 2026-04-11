# Knowledge Tree

静态知识图谱页面，已适配本地 `npm start` 和 Cloudflare Pages 部署。

## 本地启动

```bash
npm start
```

默认访问地址：

```text
http://127.0.0.1:8788/
```

首页 `/` 会直接返回知识图谱首页（`knowledge-tree.html`）。

## Cloudflare 部署

本仓库已包含 `wrangler.toml`，可以直接使用 Pages 部署：

```bash
npm run deploy:cloudflare
```

如果你还没登录 Cloudflare，先执行：

```bash
npx wrangler login
```

### 推荐的 Pages 配置

1. Build command: 留空
2. Build output directory: `.`
3. Node version: 20 或以上

## 文件说明

- `knowledge-tree.html`: 知识图谱页面
- `knowledge-tree-data.js`: 图谱数据
- `index.html`: 入口页（与知识图谱页保持一致）
- `server.js`: 本地启动服务
- `wrangler.toml`: Cloudflare Pages 配置
