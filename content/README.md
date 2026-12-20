# 内容编辑指南

日常内容都在这个文件夹的 `.md` 文件里。图片、视频仍放在 `public/` 中，在文字文件里填路径。

| 要修改的内容 | 文件 |
| --- | --- |
| 顶部姓名、身份、头像路径、联系方式、导航 | [config.md](config.md) |
| About 简介正文 | [bio.md](bio.md) |
| Research Interests、黄色提示语、首页各部分顺序 | [about.md](about.md) |
| Research 页的主线、问题、论文分组、长期愿景 | [research.md](research.md) |
| 学历、学位、日期、学校图标 | [education.md](education.md) |
| 经历、角色、日期、导师、机构图标 | [experience.md](experience.md) |
| Misc | [misc.md](misc.md) |
| Awards | [awards.md](awards.md) |
| 首页 News（Education 上方） | [news.md](news.md) |
| Publications 页说明、研究领域顺序 | [publications.md](publications.md) |
| 每篇论文的标题、作者、链接、配图、TL;DR | [publications/](publications/) 中对应的 `.md` |
| Cooking 介绍、标题、照片、图注 | [life/cooking.md](life/cooking.md) |
| Outdoor 介绍、标题、照片、图注 | [life/outdoor.md](life/outdoor.md) |
| Wandering 介绍、地图地点与区域 | [life/wandering.md](life/wandering.md) |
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

- 顶部编辑标题、作者、年份、venue、链接和配图；`---` 后的正文就是 TL;DR。标题直接写普通文字，无需 BibTeX 或 LaTeX 转义。
- `author` 中用 `and` 分隔作者，名字后的 `*` 表示共同一作；姓名高亮自动处理。
- `selected: true` 表示进入首页 Selected Publications，目前首页最多显示两篇。
- `url` 是 Paper，`code` 是 Code，`website` 是 Project Page；没有链接就删除相应字段。
- `preview`、`preview_video` 只填 `public/papers/` 下的文件名。
- `research_area` 选择 `humanoid-loco-manipulation`、`learning-from-human-video` 或 `robotic-foundation-model`。
- 新增论文时复制一份文件，改成唯一的 `id`。先按年份、月份排序，同一年月份相同时按文件名前的数字排序。
- 保留当前公开状态和链接设置；投稿进度变化后再按实际情况更新。

## Research 怎么编辑

`research.md` 的 `landscape` 是页面最下方的领域图：`regions` 编辑领域名称及标签位置；`papers` 填论文 `id` 与点的位置，论文简称和链接自动读取 Publications。`current` 编辑空心点的文字与位置。坐标基于 1000 × 440；区域轮廓和配色在 `ResearchLandscape.tsx` 中定义。区域重叠表示研究兴趣交集，位置、面积和距离不表示定量关系或时间顺序。手机可横向滑动领域图。

[research.md](research.md) 的 `---` 下方是页面开场介绍；`roadmap_title` 是路线图的居中标题。`threads` 按研究经历顺序排列：AC-DiT → PointAction → C2Dex → CoLM → Heave-Ho。每篇的 `title` 是核心研究问题，`motivation` 用一句说明为什么做，`description` 用一句概括工作，`obstacle` 是地图下方关键词；`next_question` 用短语引出下一阶段。

`papers` 填对应论文 Markdown 的 `id`，地图上的论文简称和详情链接自动读取现有 Publications 资料；点击链接会跳到对应条目。`current` 编辑地图中 Sharpa 节点的标题、图标与当前探索介绍；`vision` 编辑 Physical AGI 的长期愿景。`game` 编辑地图提示、按钮和详情栏目文字。点击地图项目或使用左右方向键均可切换，手机可横向滑动地图。

地图展示研究兴趣的演变，不表示各论文之间存在直接方法依赖；Physical AGI 是长期目标。

## Life 照片怎么换

Cooking 当前采用独立照片贴纸排版（`layout: stickers`）：每张有自己的白边、轻微旋转和上下错位，照片大小与比例有变化；桌面四列、平板三列、手机两列。调整列表顺序即可交换位置，也可以直接增减照片。删掉 `layout` 或改成 `spread` 可恢复普通相册布局。介绍文字直接写在下方正文中，会占满内容宽度。页面从 Cooking 开始，不显示额外的开场说明或分类导航。

把照片放进 `public/life/`，在对应相册文件顶部的 `photos` 列表里填写路径、标题、描述和原始宽高。
当前 Cooking 和 Outdoor 均使用自己的照片。未来如果使用示例图，需保留 `sample`、`credit`、`source` 标注；替换为自己的照片后再删除这些字段。

## Wandering 地图怎么编辑

[life/wandering.md](life/wandering.md) 的 `---` 下方直接写旅行介绍；上方每个地点填写 `id`、`name`、`latitude`、`longitude` 和可选的 `region`。经纬度顺序与字段名对应。`region` 显示在选中地点的名称旁，不再生成区域筛选按钮。

新增地点可以复制现有条目，改成唯一的 `id`。地图只展示去过的地点，不根据列表顺序推断旅行路线或日期。

从 My Maps 重新导入时，请导出包含地点的 KML / KMZ，取消 Network Link 选项，然后在仓库根目录执行：

```bash
python3 scripts/import-wandering.py "/path/to/places.kmz"
```

导入会更新地点列表并保留介绍正文。区域标签可在导入后编辑。地图底图和地点都随网站构建，不需要访客登录 Google，也不需要地图 API Key。

## 怎么预览和上线

运行 `npm run dev` 后，保存文字文件并刷新 [本地页面](http://localhost:3000/) 即可查看。
`npm run build` 用于检查生产构建并生成 `out/`；不要和开发服务器同时在同一目录构建，以免共用 `.next/` 产生冲突。
推送到 `main` 后，Vercel 会自动重新构建并发布。

素材来源和图片处理记录在仓库的 `docs/assets/`，不需要编辑它们来更新页面。
