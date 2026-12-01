---
title: "SQLAlchemy 里排序、分页、加条件分别用什么方法"
difficulty: 中等
tags: [查询, SQLAlchemy]
order: 4
---

## 回答重点

- 排序用 `order_by()`，`字段.desc()` 降序、`字段.asc()` 升序，多个条件用逗号隔开。
- 分页用 `limit()` 指定取几条，`offset()` 指定从哪个索引开始。
- 条件用 `where()`，多个条件默认是 and；要 or 就套 `or_()`。
