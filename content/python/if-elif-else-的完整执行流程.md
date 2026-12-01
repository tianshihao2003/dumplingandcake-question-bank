---
title: "if / elif / else 的完整执行流程"
difficulty: 简单
tags: [流程控制, Python]
order: 6
---

## 回答重点

`if-elif-else` 是多分支条件判断结构。程序会从上到下依次判断每个条件，一旦某个条件为 True，就执行该条件对应的代码块，执行完后直接跳出整个结构，后面的 `elif` 和 `else` 不再判断。如果所有 `if` 和 `elif` 条件都为 False，则执行 `else` 分支。

它的特点是顺序判断、短路执行，并且整个结构最多只会执行一个分支。
