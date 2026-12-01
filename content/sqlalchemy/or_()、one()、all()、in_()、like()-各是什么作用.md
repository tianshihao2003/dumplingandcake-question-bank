---
title: "or_()、one()、all()、in_()、like() 各是什么作用"
difficulty: 中等
tags: [查询, SQLAlchemy]
order: 5
---

## 回答重点

- `or_()`：多个条件之间是"或者"的关系，需要 `from sqlalchemy import or_`。
- `one()`：结果只有一条时用，返回单个对象；结果不是一条会报错。
- `all()`：结果有多条时用，返回一个<mark style="background:#d3f8b6">列表。</mark>
- `in_()`：字段值在某个列表里，等价于 SQL 的 `IN`，比如 `AiMessage.id.in_([7, 11])`。
- `like()`：模糊查询，`%` 是通配符，比如 `content.like('%好%')` 表示内容里包含"好"。
