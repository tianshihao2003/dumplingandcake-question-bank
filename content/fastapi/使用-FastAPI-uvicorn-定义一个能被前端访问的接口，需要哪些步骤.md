---
title: "使用 FastAPI + uvicorn 定义一个能被前端访问的接口，需要哪些步骤"
difficulty: 简单
tags: [入门, FastAPI]
order: 0
---

## 回答重点

- 第一步装包：`uv add fastapi uvicorn`。FastAPI 是 Web 框架，uvicorn 是运行它的服务器。
- 第二步创建实例：`app = FastAPI()`。
- 第三步定义路由：用 `@app.get("/路径")` 或 `@app.post(...)` 装饰器把函数和访问路径绑定，函数里返回 dict 或 Pydantic 模型。
- 第四步启动：命令行 `uvicorn 模块名:app --reload`，或在代码里 `uvicorn.run(app, host="0.0.0.0", port=8000)`。
- host 写 `0.0.0.0` 是为了让本机以外的设备也能访问；启动后浏览器打开 `http://localhost:8000/路径` 就能拿到 JSON。

---
