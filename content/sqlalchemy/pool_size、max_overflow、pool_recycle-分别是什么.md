---
title: "pool_size、max_overflow、pool_recycle 分别是什么"
difficulty: 中等
tags: [连接池, SQLAlchemy]
order: 0
---

## 回答重点

- `pool_size = 5`：常驻池子里的核心连接数
- `max_overflow = 10`：溢出连接数，核心连接不够时可以再临时借这么多，**用完就关**
- `pool_recycle = 30`：连接最大存活 30 秒，超过就销毁重建
- 默认值是 `pool_size=5`、`max_overflow=10`、`pool_recycle=-1`（永不过期）
