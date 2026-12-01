---
title: "分别说一下range(end),range(start,end)，range(start,end,step) 取值范围"
difficulty: 简单
tags: [流程控制, Python]
order: 0
---

## 回答重点

`range` 的取值范围遵循左闭右开原则。
`range(end)` 等价于 `range(0, end, 1)`，取值是 0 到 end-1；
`range(start, end)` 等价于 `range(start, end, 1)`，从 start 开始到 end-1 结束；
`range(start, end, step)` 从 start 开始，每次增加 step，直到不包含 end 为止。

如果 step 是正数，要求 start 小于 end；
如果 step 是负数，要求 start 大于 end；
step 不能为 0。
它返回的是 range 对象，是惰性序列，不是列表。
