# 团子的面试题库

把自己的面试题用 Markdown 存下来，自动生成一个可浏览、可检索的刷题站。

- 首页：分类卡片
- 分类页：题目表格，可按难度/标签筛选、搜索
- 题目页：左侧题目列表 + 正文 + 右侧目录，支持「测试一下」自评和本地笔记

## 加一道题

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

加完跑一下 `npm run check`，字段写错会直接告诉你哪个文件哪一行。

## 加一个分类

1. 建目录 `content/<分类id>/`，往里放 md。
2. 在 `content/categories.json` 里加一条：

```json
{
  "id": "jvm",
  "title": "JVM 面试题",
  "desc": "一句话介绍，首页卡片上显示。",
  "icon": "🧠",
  "color": "#f0f5ff"
}
```

`id` 必须和目录名一致。

## 命令

```bash
npm install
npm run dev     # 本地开发，http://localhost:5173
npm run check   # 检查所有 md 的 frontmatter
npm run build   # 打包到 dist/
```

## 部署

推到 GitHub 的 `main` 分支就会自动构建并发布到 GitHub Pages（见 `.github/workflows/deploy.yml`）。

首次需要在仓库 Settings → Pages → Source 里选 **GitHub Actions**。

项目用的是 hash 路由 + 相对路径资源，所以部署在 `用户名.github.io/仓库名/` 这种子路径下也不需要改配置。

## 数据存在哪

- 题目：`content/`，纯 Markdown，跟着 git 走。
- 笔记和「会/不会」的标记：浏览器 localStorage，只在本机，换设备不同步。
