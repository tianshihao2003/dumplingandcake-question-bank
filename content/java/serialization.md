---
title: Java 中的序列化和反序列化是什么？
difficulty: 简单
tags: [Java 基础, Java]
order: 1
---

## 回答重点

序列化就是把内存中的 Java 对象转成二进制字节流，这样才能存到硬盘或者通过网络发给别的机器。反序列化就是反过来，把字节流还原成 Java 对象。硬盘和网络只认 0 和 1，不认 Java 对象，所以必须有这么一层转换。

面试官最爱的 3 个细节：

1. **怎么做**：类必须实现 `Serializable` 接口，它是个空接口，只起标记作用。然后用 `ObjectOutputStream.writeObject()` 写、`ObjectInputStream.readObject()` 读。
2. **怎么防**：敏感字段比如密码，加 `transient` 关键字，序列化时会被跳过；也可以用 `writeObject` / `readObject` 自己控制。
3. **怎么保证兼容**：显式声明 `serialVersionUID`。不写的话 JVM 会根据类的结构自动算一个，你以后加个字段，算出来的值就变了，反序列化直接抛 `InvalidClassException`。

## 追问

- `static` 字段会被序列化吗？—— 不会。序列化的是对象状态，静态变量属于类。
- 为什么推荐的序列化方式不是原生的 `Serializable`？—— 二进制格式不可读、跨语言不通、反序列化有反序列化漏洞（gadget chain）。生产上一般用 JSON（Jackson）或 protobuf。
- 深拷贝能不能用序列化做？—— 可以，序列化再反序列化就是一份全新对象，但性能差，大对象不推荐。
