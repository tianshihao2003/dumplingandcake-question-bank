---
title: "使用 SQLAlchemy 查询时，排序用哪个方法？分页用哪个？有条件用哪个方法？`or_()`、`one()`、`all()`、`in_()`、`like()` 分别是什么作用"
difficulty: 中等
tags: [查询, SQLAlchemy]
order: 0
---

## 回答重点

- 排序用 `order_by()`，`字段.desc()` 降序、`字段.asc()` 升序，多个条件用逗号隔开。
- 分页用 `limit()` 指定取几条，`offset()` 指定从哪个索引开始。
- 条件用 `where()`，多个条件默认是 and；要 or 就套 `or_()`。
- `or_()`：多个条件之间是"或者"的关系，需要 `from sqlalchemy import or_`。
- `one()`：结果只有一条时用，返回单个对象；结果不是一条会报错。
- `all()`：结果有多条时用，返回一个<mark style="background:#d3f8b6">列表。</mark>
- `in_()`：字段值在某个列表里，等价于 SQL 的 `IN`，比如 `AiMessage.id.in_([7, 11])`。
- `like()`：模糊查询，`%` 是通配符，比如 `content.like('%好%')` 表示内容里包含"好"。
