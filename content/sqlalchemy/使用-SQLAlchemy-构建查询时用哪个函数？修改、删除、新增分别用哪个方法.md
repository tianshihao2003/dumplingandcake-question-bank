---
title: "使用 SQLAlchemy 构建查询时用哪个函数？修改、删除、新增分别用哪个方法"
difficulty: 简单
tags: [CRUD, SQLAlchemy]
order: 0
---

## 回答重点

- 查询：`select()`，比如 `select(AiMessage)` 相当于 `select * from ai_message`。
- 修改：`update()`，配合 `where()` 和 `values()`，比如 `update(AiMessage).where(AiMessage.id == 1).values(content="你好")`。
- 删除：`delete()`，配合 `where()`，比如 `delete(AiMessage).where(AiMessage.id == 10)`。
- 新增：`session.add()`，把模型对象丢进去，比如 `session.add(AiMessage(...))`。
- 构建好语句以后统一用 `session.execute()` 执行。
