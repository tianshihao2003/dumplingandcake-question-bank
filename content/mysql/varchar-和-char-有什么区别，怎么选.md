---
title: "varchar 和 char 有什么区别，怎么选"
difficulty: 简单
tags: [数据类型, MySQL]
order: 0
---

## 回答重点

- `char` 是**定长**字符串，定义多长就占多长
- `varchar` 是**变长**字符串，定义的长度是**最大**占用长度，实际存几位就占几位。
- 一句话：定长用 char，变长用 varchar。
