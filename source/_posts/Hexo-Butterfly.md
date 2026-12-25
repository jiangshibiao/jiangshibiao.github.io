---
categories: Dev
cover: https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/covers/Hexo-Butterfly.png
date: 2021-09-01 08:01:07
description: 记录本博客从 2020 年搭建 Hexo 与 Butterfly 3.x/5.x，到 2026 年升级至 Hexo 8、引入 GitHub Actions、Cloudflare R2 图床与各类定制页面及交互功能的完整配置演进。
tags: [Guide, Web, DevTools]
title: Hexo-Butterfly 博客搭建与演进
updated: 2026-12-24
---

这篇博文记录了本博客从 2020 年起步至今的搭建配置与功能演进，按 **2026 年引入 Coding Agent 协助改造** 为分界，分为前后两个阶段：前半部分保留早期手动搭环境、升主题与排错的原始记录，后半部分梳理 2026 年在部署、图床、定制页面与阅读交互上的工程化升级。

---

# AI 接管前：手动搭建与踩坑演进（2020 – 2025）

## 背景介绍

2020 年 6 月，我入坑 Hexo + GitHub Pages 托管的懒人模式。Hexo 主张用 Markdown 写博文，借助丰富的主题生态一键配置样式；而 GitHub Pages 能免费提供静态托管（尽管国内访问偶有波动）。我最初选择的主题是 Hiker。

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Hexo-Butterfly/blog1.png)

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Hexo-Butterfly/blog2.png)

随着时间的推移，我不再满足于 Hiker 的风格和基础功能，于是决定从头重新配置 Hexo，并随手记下每一步踩过的坑。

## 搭建 Hexo 与切换 Butterfly 3.x

### 初始化项目

首先安装 Node.js（附带 npm 包管理器），然后按 [Hexo 官网](https://hexo.io/) 的指引在本地初始化 `blog` 文件夹：

```shell
npm install hexo-cli -g
hexo init blog
cd blog
npm install
```

在终端运行 `hexo server` 后，即可在 `localhost:4000` 实时预览页面效果。如果打开网页时直接渲染出 Pug/Jade 模板源码报错：

```text
extends includes/layout.pug block content #recent-posts.recent-posts include includes/recent-posts.pug include includes/pagination.pug
```

需要补装渲染器与基础生成器插件：

```shell
npm install --save hexo-renderer-jade hexo-generator-feed hexo-generator-sitemap hexo-browsersync hexo-generator-archive
```

此时访问 `localhost:4000`，就能看到默认 `landscape` 主题下的 Hello World 页面。

### 换装 Butterfly 主题

Hexo 提供了 [官方主题库](https://hexo.io/themes/)。此前使用的 Hiker 早已停止维护，综合视觉表现、可扩展性、内置功能与社区活跃度后，我换成了 [Butterfly 主题](https://github.com/jerryc127/hexo-theme-butterfly)：

```shell
git clone -b master https://github.com/jerryc127/hexo-theme-butterfly.git themes/butterfly
npm install hexo-renderer-pug hexo-renderer-stylus --save
```

根目录的 `_config.yml` 是站点全局配置，将 `theme` 从 `landscape` 改为 `butterfly`；主题相关配置早期位于 `themes/butterfly/_config.yml`，具体项可查阅 [Butterfly 官方文档](https://butterfly.js.org/)。

## 早期常见踩坑记录

### 相对路径图片显示

早期写博文时，我习惯用 `![](<title>/<image>.png)` 引用图片（`<title>.md` 为博文源文件，同名 `<title>/` 文件夹存放该文配图）。重装环境切换到 Butterfly 后，无论是本地预览还是部署上线，图片一度全部裂开。

按 [CSDN 上的排查方案](https://blog.csdn.net/xjm850552586/article/details/84101345)，在 `_config.yml` 中开启 `post_asset_folder: true`，安装 `hexo-asset-image` 插件并手动修补其 `node_modules/hexo-asset-image/index.js` 中的路径拼接 Bug 后，图片恢复正常显示。

### 数学公式渲染（KaTeX）

作为重度 LaTeX 用户，多行公式和复杂符号的渲染是硬需求。Butterfly 同时支持 MathJax 与 KaTeX，实测早期 MathJax 在多行公式与花括号转义上问题频发，因此切到构建期渲染更快、排版更锐利的 KaTeX：

```shell
npm un hexo-renderer-marked --save
npm un hexo-renderer-kramed --save
npm i hexo-renderer-markdown-it --save
npm install @neilsustc/markdown-it-katex --save
```

在主题配置中启用 KaTeX，并在 `_config.yml` 中注册 `markdown-it` 插件：

```yaml
markdown:
  plugins:
    - plugin:
      name: '@neilsustc/markdown-it-katex'
      options:
        strict: false
```

### 推送至 GitHub Pages

早期采用 `hexo-deployer-git` 插件直接从本地推送静态产物：

```shell
npm install hexo-deployer-git --save
```

在 `_config.yml` 中配置 `deploy` 目标仓库与 `master` 分支，每次写完运行 `hexo deploy` 即可覆盖线上静态页面——代价是 Git 仓库里只存编译后的 HTML，Markdown 源码全靠本地保存。

## Butterfly 5.3.2 大版本升级（2025.03）

### 独立配置迁移与 Breaking Changes

2025 年 3 月，我将本地 Hexo 升至 7.3.0、Butterfly 升至 5.3.2，并把主题配置从 `themes/butterfly/_config.yml` 独立迁移至根目录的 `_config.butterfly.yml`，这样升级主题时不必反复合并配置冲突。大版本跨度带来几项主要变化：

+ `subtitle.sub` 从字符串改为数组，沿用旧格式会直接报错（参见 [issue #741](https://github.com/jerryc127/hexo-theme-butterfly/issues/741)）；
+ 侧边栏新增公告卡片（`aside.card_announcement`）；
+ 全局默认字体变更，若想保持旧观感需显式声明 `font.font_family: Helvetica Neue`。

### 站内搜索（`local_search`）

Butterfly 支持 `algolia_search`、`local_search` 和 `docsearch`。为免除外部索引依赖，我选用了开箱即用的 `local_search`：安装 `hexo-generator-search`，在 `_config.yml` 中生成 `search.xml`，并在 `_config.butterfly.yml` 里启用 `search.use: local_search`。

### 顶部封面图 404 修复

升级后所有博文的顶部横幅图（`top_img`，缺省时回退到 `cover`）全部 404。旧写法 `cover: /post_images/<image_name>` 在新版路径解析下被拼接成了 `/<post_name>/post_images/<image_name>`。当时通过将存量博文的 `cover` 批量改为 `../post_images/<image_name>` 临时绕过了该问题。

### 修改时间倒序（`updated` 字段化）

升级后 `_config.yml` 里的 `index_generator.order_by: -updated` 终于正常生效。但批量修改存量博文 `cover` 路径时，所有 Markdown 文件的系统 `mtime` 都被刷成了当天，打乱了首页顺序。于是我写了段脚本，将原有 `mtime` 固化为每篇 Frontmatter 里的显式 `updated: YYYY-MM-DD` 字段，以便后续精准控制首页排序。

## 2GB 提交上限事故与图片压缩

2025 年 3 月 4 日深夜更新博客时，旧版 Node.js 遇上可选链语法报错：

```text
const dec = options?.decode || decode;
                        ^
SyntaxError: Unexpected token '.'
```

升级 Node.js 后本以为问题解决，没想到出错那次 `hexo d` 已经把空产物推进了远端；紧接着重新部署全站静态文件时，由于单次提交差异过大，撞上了 GitHub 的 2 GiB pack 上限：

```text
remote: fatal: pack exceeds maximum allowed size (2.00 GiB)
fatal: sha1 file '<stdout>' write error: Broken pipe
error: remote unpack failed: index-pack failed
```

当时采取了两个措施：一是重建仓库清空历史 commit，二是给占了全站 85% 体积的游记高清照片瘦身。借助 [TinyPNG](https://tinypng.com/) 的 `tinify` Python API（平均压缩比约 $4:1$），批量压缩旅游照片后才恢复推送：

```python
import tinify
import os

tinify.key = ''
for path in ["<path-to-image-folders>"]:
    for dirpath, dirs, files in os.walk(path):
        for file in files:
            imgpath = os.path.join(dirpath, file)
            print("compressing ..." + imgpath)
            tinify.from_file(imgpath).to_file(imgpath)
```

---

# AI 接管后：工程化重构与功能扩展（2026）

2026 年 8 月起，开始全面引入 Coding Agent 协助维护与开发博客。这一阶段的核心变化是将部署、图床、自定义页面与阅读交互全部工程化，同时避免修改 `node_modules/hexo-theme-butterfly/` 源码，所有扩展都收敛在仓内 `scripts/`、`source/_data/`、`source/css/custom.css` 和 `source/js/custom.js` 中。

## 基础底座升级与 GitHub Actions 自动部署

### Hexo 8.1.2 + Butterfly 5.7.0 与 CI/CD

将 Hexo 升级至 **8.1.2**、Butterfly 升级至 **5.7.0**（改为 npm 依赖并由 `package-lock.json` 锁版本，移除 `hexo-deployer-git` 与默认 `landscape` 主题）。仓库 `master` 分支改为只存放 Markdown 源码与配置，推送后由 `.github/workflows/pages.yml` 自动构建并发布至 GitHub Pages：

{% mermaid %}
flowchart LR
    A["本地编辑源码与配置"] --> B["npx hexo server 预览 / npm run build 校验"]
    B --> C["git push origin master"]
    C --> D["GitHub Actions (Node 22 + npm ci)"]
    D --> E["npx hexo generate 生成静态站"]
    E --> F["actions/deploy-pages@v4 部署上线"]
{% endmermaid %}

### 仓内插件与兼容性修复

+ **替代废弃图片插件（`scripts/asset_image.js`）**：用仓内过滤器替代年久失修的 `hexo-asset-image`，兼容早期相对路径图片引用，不再手工修补 `node_modules`。
+ **同日更新稳定排序（`scripts/sort_updated_tiebreak.js`）**：当多篇博文在同一天更新（`updated` 仅精确到日）时，在配置的 `Asia/Shanghai` 时区下按创建时间 `date` 做稳定次级排序，消除了本地预览与 GitHub Actions（UTC 时区）因 +8 小时偏移导致的顺序差异。
+ **KaTeX CSS 版本对齐**：构建期 `@neilsustc/markdown-it-katex` 内置的是 `katex@0.16.21`，而 CDN 默认拉取的 `0.18+` 样式变更会导致 `\ne` 等叠加符号错位；在 `_config.butterfly.yml` 的 `CDN.option` 中显式锁定 `katex@0.16.21` 样式与 `copy-tex` 脚本。
+ **内联脚本与 `lazyload` / `.img-alt` 兼容**：开启 `lazyload`（`field: post`）后，构建期正则会误改内联 `<script>` 模板字符串中的 `<img src=...>`，所有动态插入图片的代码统一改用 `document.createElement('img')`；针对 `photofigcaption: true` 自动注入的 `.img-alt` 元素，在自定义卡片、轮播和地图弹窗中显式隐藏。

## Cloudflare R2 图床迁移

2026 年 12 月，将全站存量约 **3.55 GB** 本地图片迁出 Git，统一托管到 **Cloudflare R2**（免费额度上限为每月 10 GB 存储空间、零出口流量费），新设备拉取仓库时配合 `git clone --filter=blob:none` 即可跳过历史图片体积。

+ **桶内目录隔离**：按资源用途划分前缀——博文配图 `posts/<Post-Slug>/`、封面图 `covers/`、足迹与画册轻量缩略图 `thumbs/gallery/` 与 `thumbs/footprint/`、站点素材 `site/`、短视频与实况动图 `videos/<Post-Slug>/`（较长视频则上传 B 站并通过标签嵌入）。
+ **零依赖上传脚本（`tools/r2.mjs`）**：基于 Node.js 原生模块实现 S3v4 签名，跨平台支持 `r2:status`（用量统计）、`r2:test`（连通性自检）、`r2:upload`（上传前自动校验剩余容量，支持可选压缩并直接打印 Markdown / `{% video %}` 引用）以及 `delete` / `delete-prefix`。
+ **长缓存刷新**：上传对象默认设置 `Cache-Control: public, max-age=31536000, immutable`；若覆盖上传同名文件（如重绘图表），在引用链接末尾追加 `?v=2` 等版本参数刷新浏览器缓存。

## 声明式数据驱动与自定义页面

顶部导航精简为 **Home、Explore、Footprint、About** 四个核心入口，通过 `source/_data/*.yml` 与 `scripts/site-showcase.js` 实现数据与页面解耦：

### 首页 2×2 精选专题与彩色分类徽章

+ **精选专题墙（`source/_data/featured.yml`）**：通过 `after_render:html` 过滤器在构建期注入首页顶部，支持关联博文 slug 自动拉取元数据、自定义链接以及单格 50/50 双入口分栏卡，并支持 `{{post_count}}`、`{{footprint_cities}}`、`{{gallery_photos}}`、`{{table_rows}}` 等构建期动态占位符。
+ **首页文章列表优化**：通过 `after_render:html` 将文章的分类标签从 `Created / Updated` 之后提升至标题左侧，统一使用彩色胶囊徽章，提升视觉区分度。

### 全站探索台与知识图谱（`/explore/`）

自定义标签 `{% explore_app %}` 在构建期聚合全站文章元数据，替代分散的分类/标签/归档页：

+ **多维实时筛选**：支持分类、年份、多选标签与关键词（支持 `/` 快捷键聚焦）交叉过滤，并动态刷新各维度计数；提供「卡片」与「时间轴目录」两种视图，卡片视图采用「分类 + 标题」首行与「标签 + 创建日期」底栏的紧凑布局。
+ **Canvas 交互式知识图谱（`?view=graph`）**：构建期自动扫描正文提取有向站内互链（实线箭头）与同系列串联（虚线），零外部依赖实现力导向排布、2D 标签防重叠避让与静止休眠；支持拖拽、缩放、全屏、隐藏孤立节点，以及单击锁定右侧文章详情卡并沿关联节点跳转。

### 交互式足迹地图与沉浸光影展（`/footprint/`）

由 `source/_data/footprint.yml` 与 `source/_data/gallery.yml` 联动驱动：

+ 地图基于 Leaflet 与免 API Key 的 Esri `World_Light_Gray_Base` / `World_Dark_Gray_Base` + `Reference` 图层，自动跟随深浅主题切换底图；
+ 顶部地理筛选条（全球 / 中国 / 欧洲 / 亚洲海外）同步联动地图视野、城市多图轮播卡与 Fancybox 全屏灯箱（列表用轻量缩略图，灯箱查看 R2 原图）。

### 个人主页整合（`/about/`）

将个人简介、可翻页 5 图合影墙、教育与工作履历、友链、学术论文、竞赛荣誉与 ICPC 命题记录统一整合到 `/about/` 页面。

## 阅读体验与扩展标签

### 长文分级折叠目录（TOC）

针对上百个子标题的超长归档文，在 `source/css/custom.css` 与 `source/js/custom.js` 中覆盖了 Butterfly `expand: false` 模式下自动展开所有深层子目录的行为：

+ 仅对包含深层标题的文章生效，默认展示前两级目录、收敛更深层子项；
+ 支持点击单节右侧 `▸` 单独展开/收回、点击顶部「展开子项 / 收起子项」全局切换，以及显式点击带子项的父级标题时自动展开其下级条目；在非「全部展开」状态下，切换点击其他同级标题或上级标题时会自动互斥收起此前展开的分支。

### 自定义多媒体与折叠标签

+ **影音与实况标签（`scripts/media-tags.js`）**：提供 `{% video %}`、`{% livephoto %}`（静音循环播放、带 `LIVE` 角标、点击暂停/恢复）、`{% bilibili %}` 与 `{% youtube %}` 统一卡片容器。
+ **折叠完整游记标签（`scripts/travel-note-tag.js`）**：为 [《旅行记录总录》](/Travel-Notes-of-All/) 提供 `{% travel_note %}`，构建期自动统计每篇折叠内容的字数与图片数量，前端由 `custom.js` 自动注入「全部展开 / 全部收起」工具条并动态调整折叠内图片的加载优先级。

### Butterfly 原生能力启用

在 `_config.butterfly.yml` 与博文中全面启用了此前闲置的主题原生能力：

+ **`series` 系列联动**：在侧边栏自动渲染同系列文章目录，按创建时间正序排列，并与知识图谱联动；
+ **KaTeX 源码复制与 RSS**：开启 `math.katex.copy_tex: true`（框选公式可直接复制原始 LaTeX），并在社交栏透出 `/atom.xml` 订阅入口；
+ **交互写作组件**：按需在博文中引入 `{% hideToggle %}`（折叠解答）、`{% tabs %}`（多方案切换对比）、`{% note %}`（高亮提示块）、`{% mermaid %}`（自动适配深浅色的流程图/时序图）与 `{% chartjs %}`（交互式数据图表），同时在主题配置中预留了 Giscus 评论接入参数。
