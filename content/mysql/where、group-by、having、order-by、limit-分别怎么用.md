---
title: "where、group by、having、order by、limit 分别怎么用"
difficulty: 简单
tags: [SQL 语法, MySQL]
order: 9
---

## 回答重点

- 普通条件用 `where`。
- 分组用 `group by`。
- 分组后的条件用 `having`。
- 排序用 `order by`，`asc` 升序、`desc` 降序，默认升序。
- 分页用 `limit 起始索引, 查询记录数`；查第一页可以省略起始索引，直接写 `limit 条数`。
- 补充一句常考的：`where` 是分组前过滤，不能判断聚合函数；`having` 是分组后过滤，可以判断聚合函数，执行顺序是 where → 聚合函数 → having。
