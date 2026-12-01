---
title: "Nginx 在前后端之间是怎么转发的"
difficulty: 困难
tags: [Nginx, 计算机网络]
order: 0
---

## 回答重点

- 不是。浏览器所有请求都先到 88 端口的 Nginx，由 Nginx 再转发给后端，这叫反向代理。
- 第一步：浏览器请求 `http://localhost:88`，Nginx 默认返回 `index.html`。
- 第二步：页面加载完，前端自动请求 `http://localhost:88/api/presets`
- 第三步：`conf/nginx.conf` 里配了规则，`/api` 开头的请求转发给 `http://localhost:8000`。
- 第四步：FastAPI 处理完把结果响应给 Nginx，Nginx 再响应给浏览器，前端拿到数据渲染到页面。
