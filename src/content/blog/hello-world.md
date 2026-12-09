---
title: "Hello, world：这个博客怎么写"
date: 2026-12-09
description: 示例文章，演示 Markdown、公式和代码。写好第一篇后可以删掉。
tags: [meta]
draft: true
---

这是一篇示例文章。每篇博客就是 `src/content/blog/` 下的一个 `.md` 文件，文件名就是网址，比如这篇是 `/blog/hello-world/`。

## 支持公式

行内公式 $s_{t+1} = f_\theta(s_t, a_t)$，独立公式：

$$
\mathcal{L} = \sum_{k=1}^{H} \left\| \hat{s}_{t+k} - s_{t+k} \right\|^2
$$

## 支持代码

```python
def rollout(model, s, actions):
    for a in actions:
        s = model(s, a)
    return s
```

## 支持图片

图片放到 `public/images/` 下，用 `![说明](/images/xxx.png)` 引用。

> 不想公开的草稿，把开头的 `draft` 改成 `true` 就不会出现在网站上。
