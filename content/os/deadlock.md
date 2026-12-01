---
title: 死锁的四个必要条件是什么？
difficulty: 中等
tags: [操作系统, 并发]
order: 2
---

## 回答重点

四个条件必须**同时满足**才会死锁：

1. **互斥**：资源同一时刻只能被一个线程占用。
2. **持有并等待**：拿着一个资源，同时还去等另一个资源。
3. **不可剥夺**：资源不能被强行抢走，只能持有者主动释放。
4. **循环等待**：存在一个等待环，A 等 B、B 等 A。

破坏任意一个就能避免死锁，工程上最常用的是破坏**循环等待**：给所有锁规定一个全局顺序，永远按同一顺序加锁。

```java
// 永远先锁 id 小的
int first = Math.min(a.id, b.id), second = Math.max(a.id, b.id);
lock(first);
lock(second);
```

## 追问

- 怎么检测线上死锁？—— `jstack` 会直接打印 "Found one Java-level deadlock"；数据库死锁看 `SHOW ENGINE INNODB STATUS` 的 LATEST DETECTED DEADLOCK。
- `tryLock` 能避免死锁吗？—— 能，拿不到就超时释放已持有的锁，相当于破坏"持有并等待"。代价是要处理失败回滚。
- 银行家算法为什么生产上不用？—— 它需要预先知道每个线程的最大资源需求，实际系统根本给不出这个信息。
