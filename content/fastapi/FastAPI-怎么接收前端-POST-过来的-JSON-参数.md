---
title: "FastAPI 怎么接收前端 POST 过来的 JSON 参数"
difficulty: 中等
tags: [请求参数, FastAPI]
order: 2
---

## 回答重点

- 定义一个 **Pydantic 模型**，继承 `BaseModel`，字段名和类型跟前端传的 JSON 一一对应。
- 把模型写在**路由函数的形参**上，FastAPI 看到这个类型就知道要从**请求体**里读 JSON。
- 读完会自动做类型校验和转换，再装成一个对象传进函数，函数里用 `user.name` 这样取值。
