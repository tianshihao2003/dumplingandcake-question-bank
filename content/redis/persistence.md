---
title: Redis 的 RDB 和 AOF 有什么区别？
difficulty: 中等
tags: [Redis, 持久化]
order: 2
---

## 回答重点

| | RDB | AOF |
| --- | --- | --- |
| 存什么 | 某一时刻的内存快照，二进制 | 每条写命令，文本 |
| 文件大小 | 小 | 大（有 rewrite 会压缩） |
| 恢复速度 | 快 | 慢（要重放命令） |
| 数据安全 | 会丢最后一次快照之后的数据 | 取决于 `appendfsync` 策略 |
| 对性能影响 | fork 子进程写，fork 时短暂阻塞 | 一直有写盘开销 |

`appendfsync` 三档：`always` 每条都刷盘最安全最慢，`everysec` 每秒一次（默认，最多丢 1 秒），`no` 交给操作系统。

Redis 4.0 之后有**混合持久化**（`aof-use-rdb-preamble yes`）：AOF 文件开头是 RDB 格式的全量快照，后面追加增量命令。重启时先加载快照再重放增量，兼顾恢复速度和数据安全。现在生产基本都用这个。

## 追问

- RDB 的 fork 有什么坑？—— 内存越大 fork 越慢（复制页表），大实例上可能卡几百毫秒；另外 COW 期间写入会翻倍占用内存。
- AOF rewrite 会阻塞主线程吗？—— rewrite 本身在子进程做，但 rewrite 期间的新命令要写进 AOF 重写缓冲区，主线程有额外内存和 CPU 开销。
- 只开 AOF 不开 RDB 行不行？—— 行，但建议都开：RDB 用于快速恢复和备份，AOF 兜数据安全。
