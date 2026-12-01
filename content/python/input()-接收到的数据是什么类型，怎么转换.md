---
title: "input() 接收到的数据是什么类型，怎么转换"
difficulty: 简单
tags: [输入输出, Python]
order: 4
---

## 回答重点

- 输入： input("提示语")，返回值为字符串类型
- 类型转换：
  - 转整数：int()
  - 转浮点数：float()
  - 其他：bool()/list()/tuple() 对应类型转换
- 注意事项：如果输入内容和目标类型不匹配（比如把字符串 "abc" 转成整数），会抛出 ValueError 异常
