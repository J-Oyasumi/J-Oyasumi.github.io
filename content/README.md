# 内容编辑指南

日常内容都在这个文件夹的 `.md` 文件里。图片、视频仍放在 `public/` 中，在文字文件里填路径。

| 要修改的内容 | 文件 |
| --- | --- |
| 顶部姓名、身份、头像路径、联系方式、导航 | [config.md](config.md) |
| About 简介正文 | [bio.md](bio.md) |
| Research Interests、黄色提示语、首页各部分顺序 | [about.md](about.md) |
| 学历、学位、日期、学校图标 | [education.md](education.md) |
| 经历、角色、日期、导师、机构图标 | [experience.md](experience.md) |
| Misc | [misc.md](misc.md) |
| Awards | [awards.md](awards.md) |
| News（目前未显示） | [news.md](news.md) |
| Publications 页说明、研究领域顺序 | [publications.md](publications.md) |
| 每篇论文的标题、作者、链接、配图、TL;DR | [publications/](publications/) 中对应的 `.md` |
| Cooking 介绍、标题、照片、图注 | [life/cooking.md](life/cooking.md) |
| Outdoor 介绍、标题、照片、图注 | [life/outdoor.md](life/outdoor.md) |
| Life 各部分的顺序 | [life.md](life.md) |

## Markdown 文件怎么编辑

有些文件顶部有两条 `---`，中间是资料字段（YAML frontmatter），后面是正文：

```markdown
---
title: Cooking
photos:
  - title: Tomato & basil
    image: /life/my-photo.webp
    alt: A bowl of pasta with tomato sauce and basil.
    width: 1600
    height: 1067
---

这里写这一部分的介绍。直接编辑，不需要加引号。

空一行就是下一段，可以用 **加粗**、*斜体* 和 [链接](https://example.com)。
```

编辑正文时不需要动上面的字段。修改标题、日期、链接或图片时，改对应字段的值即可。

导航旁的 emoji 在 `config.md` 对应导航项的 `emoji` 字段中编辑，标题单独写在 `title` 中。

- 缩进使用空格，保留已有的对齐方式；每个 `-` 是一项。
- 日期写 `2026-11`，进行中的结束日期写 `present`。
- 字段里的文字包含 `: ` 或以 `#`、`*` 等符号开头时，用双引号包起来。
- 较长字段可以写成多行，例：

```yaml
misc:
  - content: |-
      I enjoy cooking and photography.
      You can use **Markdown** and [links](https://example.com) here.
```

## 论文怎么编辑

每篇论文一个文件，例如 [publications/01-colm.md](publications/01-colm.md)。

- 顶部编辑标题、作者、年份、venue、链接和配图；`---` 后的正文就是 TL;DR。
- `author` 中用 `and` 分隔作者，名字后的 `*` 表示共同一作；姓名高亮自动处理。
- `selected: true` 表示进入首页 Selected Publications，目前首页最多显示两篇。
- `url` 是 Paper，`code` 是 Code，`website` 是 Project Page；没有链接就删除相应字段。
- `preview`、`preview_video` 只填 `public/papers/` 下的文件名。
- `research_area` 选择 `humanoid-loco-manipulation`、`learning-from-human-video` 或 `robotic-foundation-model`。
- 新增论文时复制一份文件，改成唯一的 `id`。先按年份、月份排序，同一年月份相同时按文件名前的数字排序。
- 保留当前公开状态和链接设置；投稿进度变化后再按实际情况更新。

## Life 照片怎么换

Cooking 当前采用独立照片贴纸排版（`layout: stickers`）：每张有自己的白边、轻微旋转和上下错位，照片大小与比例有变化；桌面四列、平板三列、手机两列。调整列表顺序即可交换位置，也可以直接增减照片。删掉 `layout` 或改成 `spread` 可恢复普通相册布局。介绍文字直接写在下方正文中，会占满内容宽度。页面从 Cooking 开始，不显示额外的开场说明或分类导航。

把照片放进 `public/life/`，在对应相册文件顶部的 `photos` 列表里填写路径、标题、描述和原始宽高。
当前 Cooking 和 Outdoor 均使用自己的照片。未来如果使用示例图，需保留 `sample`、`credit`、`source` 标注；替换为自己的照片后再删除这些字段。

## 怎么预览和上线

开发服务器运行时，保存文字文件后刷新页面即可查看。
当前静态预览需要在仓库根目录重新运行 `npm run build`，再刷新 [本地页面](http://127.0.0.1:3000/)。
推送到 `main` 后，Vercel 会自动重新构建并发布。
