# 团子的面试题库

把自己的面试题用 Markdown 存下来，自动生成一个可浏览、可检索的刷题站。

- 首页：分类卡片
- 分类页：题目表格，可按难度/标签筛选、搜索
- 题目页：左侧题目列表 + 正文 + 右侧目录，支持「测试一下」自评和本地笔记

## 内容从哪来

**推荐：写在 Obsidian 库里**，然后跑一次同步。

```
B:\Obsidian Vault Collection\Obsidian Vault content\题库\<分类>\<题目>.md
        ↓  npm run sync
E:\GithubProgect\MyRunProject\dumplingandcake-question-bank\content\<分类>\<题目>.md
```

- **文件夹 = 分类**，新建一个文件夹就是一个新分类，不用改代码。
- 文件名就是题目 id，改名等于改 URL。
- 也可以在 `content/` 里直接手写 md，同步只负责删**它自己上次写过**的文件，手写的不动。

### 分类的标题和图标（可选）

在分类文件夹里放一个 `_index.md`，只写 frontmatter：

```md
---
title: Docker 面试题
desc: 容器、镜像、网络、编排，面试基本围绕这四块。
icon: 🐳
color: #e6f7ff
---
```

不写就用默认值（`<文件夹名>面试题` / 📘 / 浅灰）。`title/desc/icon/color` 只有显式写了才会覆盖 `content/categories.json` 里已有的条目。

### 题目 frontmatter

全部可选：

| 字段 | 默认值 |
| --- | --- |
| `title` | 正文第一个 `# 标题`，再没有就用文件名 |
| `difficulty` | `中等`，只认 `简单` / `中等` / `困难` |
| `tags` | 分类名 |
| `order` | `0`，越小越靠前 |

### 图片

Obsidian 的双链写法会被自动处理：

```md
![[架构图.png]]        ->  ![](q-assets/mysql/架构图.png)
![[架构图.png|300]]    ->  同上，丢掉宽度
![[架构图.png|时序图]] ->  ![时序图](q-assets/mysql/架构图.png)
```

文件从库根 `assets/`（或分类目录里）找到，复制到本站 `public/q-assets/<分类>/`。找不到会在终端 warn。

---

## 也可以直接手写

在 `content/<分类>/` 下新建一个 `.md`，就这么简单：

```md
---
title: 为什么 MySQL 索引用 B+ 树？
difficulty: 中等
tags: [MySQL, 索引]
order: 1
---

## 回答重点

正文……

## 追问

- 面试官可能接着问什么？
```

字段说明：

| 字段 | 必填 | 说明 |
| --- | --- | --- |
| `title` | 是 | 题目，会显示在列表和标题上 |
| `difficulty` | 是 | 只能是 `简单` / `中等` / `困难` |
| `tags` | 是 | 写成 `[标签1, 标签2]`，分类页的筛选项由它自动生成 |
| `order` | 否 | 排序，越小越靠前；不写按标题排 |

加完跑一下 `npm run check`，字段写错会直接告诉你哪个文件。

## 加一个分类

直接建文件夹，同步时会自动往 `content/categories.json` 补一条：

```
题库/JVM/          ->  { "id": "jvm", "title": "JVM 面试题", "desc": "JVM 相关的面试题。", ... }
```

想自己定标题/介绍/图标，就写一个 `_index.md`（见上面）。`categories.json` 只增不删，想调顺序或删掉空分类，直接改这个文件。

## 命令

```bash
npm install
npm run sync    # 从 Obsidian 题库同步到 content/
npm run dev     # 先同步再启动，http://localhost:5173
npm run check   # 检查所有 md 的 frontmatter
npm run build   # 打包到 dist/
```

**一键发布**：双击 `C:\Users\dumplingandcake\Desktop\脚本列表\题库站-一键发布.bat`
（同步 → 提交 → 推送 → 开本地预览；加 `--no-dev` 则不预览）。

## 部署

推到 GitHub 的 `main` 分支就会自动构建并发布到 GitHub Pages（见 `.github/workflows/deploy.yml`）。

首次需要在仓库 Settings → Pages → Source 里选 **GitHub Actions**。

项目用的是 hash 路由 + 相对路径资源，所以部署在 `用户名.github.io/仓库名/` 这种子路径下也不需要改配置。

CI 上没有 B 盘，同步脚本会自己跳过（打印 `[skip]`），用的是 git 里已提交的 `content/`。

## 数据存在哪

- 题目：`content/`，纯 Markdown，跟着 git 走。
- 同步台账：`.sync-manifest.json`，记录上一次同步写了哪些文件，删题靠它，别手动改。
- 笔记和「会/不会」的标记：浏览器 localStorage，只在本机，换设备不同步。
