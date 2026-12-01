---
title: "请描述一下 IP 地址、域名、端口号，这三部分的作用是什么"
difficulty: 简单
tags: [网络基础, 计算机网络]
order: 0
---

## 回答重点

- **IP**：唯一定位互联网上的一台设备。IPv4 是 32 位二进制，日常写成四段十进制，每段 0~255，如 `132.12.86.125`；`127.0.0.1` 是<mark style="background:#d3f8b6">本机回环地址</mark>。
- **域名**：IP 不好记，所以用一串点分隔的英文代替，<mark style="background:#d3f8b6">通过 DNS 把域名解析成 IP</mark>。`localhost` 是<font color="#d83931">本机域名</font>，等同 `127.0.0.1`。
- **端口**：取值 0~65535，用来标识设备上运行的程序。HTTP 默认 80，HTTPS 默认 443。
