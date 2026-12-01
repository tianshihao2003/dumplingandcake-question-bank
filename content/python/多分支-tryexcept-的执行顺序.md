---
title: "多分支 try/except 的执行顺序"
difficulty: 中等
tags: [异常处理, Python]
order: 29
---

## 回答重点

```py
  try:
   num = input("请输入取款金额: ")
   print(f"您的银行卡余额为: {total - int(num)}")
   print("请取出您的银行卡, 欢迎您下次光临")

   except KeyError as k:
		print("字典中不存在该key")
   except IndexError as i:
	   print("你输入的索引不存在")
	   print(i)
	# 如果输入不能转数字：抛出 `ValueErro`
   except ValueError:
	   print("你输入的金额必须为数值类型")
   except Exception:
	  print("出现异常了")
# 都会执行
 print("执行结束")
```
