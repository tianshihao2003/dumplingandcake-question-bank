---
title: "date 和 datetime 有什么区别"
difficulty: 中等
tags: [数据类型, MySQL]
order: 6
---

## 回答重点

- `date` 存日期，格式 `YYYY-MM-DD`，只到年月日，占 3 字节，比如生日。
- `datetime` 存日期和时间，格式 `YYYY-MM-DD HH:MM:SS`，精确到秒，占 8 字节，比如创建时间。
- 区别就在于精度：只要年月日用 `date`，要时分秒用 `datetime`。
