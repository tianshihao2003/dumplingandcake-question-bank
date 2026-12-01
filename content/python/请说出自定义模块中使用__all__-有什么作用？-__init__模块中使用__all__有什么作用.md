---
title: "请说出自定义模块中使用__all__ 有什么作用？ __init__模块中使用__all__有什么作用"
difficulty: 中等
tags: [模块与包, Python]
order: 0
---

## 回答重点

- **自定义模块里的 `__all__`
-  `__all__ = ["名字1","名字2"]` 控制 `from 模块名 import *` 导入的时候
- 只会导入列表里面写的变量、函数、类；不在列表里的不会被 `import *` 导入。
- 注意：不影响明确写名字的导入（`import xxx` / `from xxx import yyy`）
- **包的 `__init__.py` 里面的 `__all__`
-  控制 `from 包名 import *` 时，会导入 `__all__` 里面列出的**子模块名**。
- 比如 `__all__ = ["test_mod"]`，执行 `from mypkg import *` 就等价于自动 `import mypkg.test_mod`

---
