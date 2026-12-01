---
title: 二分查找的边界怎么写才不出错？
difficulty: 中等
tags: [算法, 二分]
order: 1
---

## 回答重点

出错基本都出在两件事上：**区间定义**不统一，和 **mid 取整方向**搞错。

先固定一个约定：用**左闭右闭** `[left, right]`，全程不改。

```java
int left = 0, right = nums.length - 1;
while (left <= right) {
    int mid = left + (right - left) / 2;   // 防溢出
    if (nums[mid] == target) return mid;
    if (nums[mid] < target) left = mid + 1;
    else right = mid - 1;
}
return -1;
```

三条铁律：

1. `left <= right` 因为区间两端的元素都还有效；如果写成左闭右开 `[left, right)`，循环条件就得是 `left < right`，`right` 初值是 `length`，`right = mid`。**两种写法都对，混着用必错。**
2. `mid` 用 `left + (right - left) / 2`，不要在 `left + right` 可能溢出时用后者。
3. 收缩时一定排除掉 `mid` 本身（`mid + 1` / `mid - 1`），否则区间不缩小，死循环。

复杂度：时间 `O(log n)`，空间 `O(1)`。

## 追问

- 找"第一个大于等于 target 的位置"怎么写？—— 换成 `lower_bound` 模板：循环条件 `left < right`，`mid = (left + right) / 2`，`nums[mid] >= target` 时 `right = mid`，否则 `left = mid + 1`。最后返回 `left`，再单独判断越界。
- 旋转数组怎么二分？—— 先判断 `mid` 落在有序的那一半，再判断 target 在不在这一半里。
- 为什么二分容易写错还这么重要？—— 边界密集，是面试里检验代码严谨性的经典题。
