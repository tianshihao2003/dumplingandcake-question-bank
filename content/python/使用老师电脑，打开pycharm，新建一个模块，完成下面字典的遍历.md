---
title: "使用老师电脑，打开pycharm，新建一个模块，完成下面字典的遍历"
difficulty: 简单
tags: [容器, Python]
order: 0
---

## 回答重点

student_score = {
            "何锦涛":{"chinese":90,"math":80,"english":90},
            "马富强":{"chinese":98,"math":77,"english":80},
            "姚森":{"chinese":80,"math":88,"english":85}
     }
    要求：可以单独获取每一位学生的姓名，以及各科成绩
    输出示例：姓名为：何锦涛,成绩为：90,80,90


```py
student_score = {
    "何锦涛": {"chinese": 90, "math": 80, "english": 90},
    "马富强": {"chinese": 98, "math": 77, "english": 80},
    "姚森": {"chinese": 80, "math": 88, "english": 85}
}
for name in student_score:
   s = student_score[name]
    print(f"姓名为：{name},成绩为：{s['chinese']},{s['math']},{s['english']}") 
```
