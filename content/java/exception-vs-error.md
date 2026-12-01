---
title: Java 中 Exception 和 Error 有什么区别？
difficulty: 中等
tags: [Java 基础, Java]
order: 2
---

## 回答重点

两者都继承自 `Throwable`，但定位完全不同：

- **Error**：JVM 层面的严重问题，程序自己不该去 catch。比如 `OutOfMemoryError`、`StackOverflowError`。catch 住也没用，因为恢复不了。
- **Exception**：程序可以处理的问题。往下再分两支：
  - **受检异常**（`IOException`、`SQLException`）：编译器强制你处理，要么 try-catch，要么方法上 `throws`。
  - **非受检异常**（`RuntimeException` 及其子类，如 NPE、`IllegalArgumentException`）：编译器不管，通常是代码写错了。

一句话记法：Error 是"环境塌了"，受检异常是"外部条件出问题，调用方应该有个预案"，运行时异常是"bug"。

## 追问

- 为什么要有受检异常？—— 强制调用方对可恢复的失败做处理，比如文件不存在。但实践里它污染方法签名，很多框架（Spring）把它包成 RuntimeException，现代 Java 更倾向不滥用。
- `finally` 和 `return` 谁先执行？—— `finally` 先，除非 `System.exit()` 或 JVM 挂了。
- `try-with-resources` 相比 `finally` 好在哪？—— 自动 close、自动抑制异常（suppressed），代码短且不会漏。
