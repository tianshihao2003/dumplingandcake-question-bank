---
title: "分别解释一下以下几种请求方式一般对应什么操作【post、put、get、delete】？使用 restful 开发风格有什么优点"
difficulty: 中等
tags: [RESTful, FastAPI]
order: 0
---

## 回答重点

- `GET` 查询、`POST` 新增、`PUT` 修改、`DELETE` 删除。
- REST 风格里 URL 只写<mark style="background:#d3f8b6">资源名</mark>，通常用复数表示一类资源
- 比如 `users`、`books`，操作靠请求方式区分。
- 优点：URL 简洁、规范、统一，一看路径和请求方式就知道在干什么，不用在路径里写 `addUser`、`deleteUser` 这种动词。
