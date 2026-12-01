---
title: "Python中如何定义一个抽象类？如何定义一个抽象方法？什么场景下需要将一个方法定义为抽象方法"
difficulty: 中等
tags: [面向对象, Python]
order: 0
---

## 回答重点

首先要导入abc模块：from abc import ABC, abstractmethod
1. abc → 内置模块
2. ABC → 类（抽象基类）
3. abstractmethod → 装饰器
---
定义抽象方法：在方法上加装饰器 `@abstractmethod`，方法里一般写 `pass`

---
子类必须重写父类的方法的时候
