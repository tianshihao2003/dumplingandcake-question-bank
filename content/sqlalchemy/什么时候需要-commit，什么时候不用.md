---
title: "什么时候需要 commit，什么时候不用"
difficulty: 中等
tags: [事务, SQLAlchemy]
order: 6
---

## 回答重点

-<mark style="background:#d3f8b6"> 新增、修改、删除</mark>都需要 `session.commit()`，不提交的话数据不会真正写进数据库。
- 具体就是：`session.add()` 之后、`session.execute(update(...))` 之后、`session.execute(delete(...))` 之后、或者改了对象属性之后，都要提交。
- 查询不需要提交，`select()` 只是读数据，不改变任何东西。
- 注意 `with Session(engine)` <mark style="background:#d3f8b6">只</mark>负责用完自动关闭会话，**不会自动提交**，所以写操作还是得手动 `commit()`。
