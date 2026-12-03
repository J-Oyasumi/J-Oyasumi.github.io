# hanjiang.site

蒋涵（Han Jiang）的个人主页。基于 [PRISM](https://github.com/xyjoey/PRISM)（MIT 协议）改造，采用"方格纸笔记本"风格。

**日常更新只需要改 `content/` 里的文件，不需要碰代码。**

---

## 本地预览

```bash
npm install      # 第一次运行，或依赖变了之后
npm run dev      # 打开 http://localhost:3000，改 content/ 后刷新即可看到
```

## 上线

推送到 `main` 分支后，Vercel 会从 GitHub 仓库自动构建并部署。
生产地址：[hanjiang.site](https://hanjiang.site/)，备用地址：[hanjiang-homepage.vercel.app](https://hanjiang-homepage.vercel.app/)。

Vercel 项目为 `hanjiang-homepage`，使用 Next.js 预设、Node.js 22 和构建命令 `npm run build`。
构建仍采用静态导出；部署状态和日志可在 Vercel 项目的 Deployments 页面查看。
仓库仅使用 Vercel 自动部署，不再保留 GitHub Pages 工作流。

---

## 内容编辑

所有日常内容都在 `content/` 的 Markdown 文件里。完整路径表、填写示例和新增论文说明见 [内容编辑指南](content/README.md)。

- About 正文：`content/bio.md`
- Education / Experience / Misc / Awards：对应同名 `.md`
- 每篇论文：`content/publications/` 中的独立 `.md`，正文是 TL;DR
- Life 文字与照片资料：`content/life/` 中的 `.md`
- 姓名、联系方式、导航：`content/config.md`
- 首页顺序、研究兴趣：`content/about.md`

文件顶部 `---` 之间是标题、日期、链接等字段，下面直接写 Markdown 正文。图片、视频放在 `public/`，样式仍在 `src/app/globals.css`。

## 外观与目录

字体：英文名 Dancing Script，中文名鸿雷行书简体，正文 Inter，导航和章节标题 JetBrains Mono；日期使用 Inter。
修改中文名时，需要重新生成 `public/fonts/` 下的字体子集。

```text
content/            Markdown 内容与编辑指南
  publications/     每篇论文的资料与 TL;DR
  life/             各相册的介绍与照片资料
public/             图片、视频、图标、字体
src/app/            页面入口与全局样式
src/components/     页面组件
src/lib/            内容读取、日期和论文解析
src/types/          共用数据类型
docs/assets/        素材来源、处理记录与地图说明
scripts/            地点导入、底图生成等维护工具
```

站点固定使用英文、多页导航和 Markdown 内容，不再包含模板的中文资料、TOML/BibTeX 兼容层或单页模式。
论文由 `src/lib/publications.ts` 直接读取 `content/publications/*.md`；图片和视频的来源记录见 [素材说明](docs/assets/README.md)。

`node_modules/`、`.next/`、`out/` 均为自动生成的本地文件，不纳入 Git。`.impeccable/` 和 `DESIGN.md` 是保留在本机的设计资料，不参与页面构建。
