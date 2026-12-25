# AGENTS.md — jiangshibiao.github.io 协作与运维规范

本仓库为个人静态博客（[jiangshibiao.github.io](https://jiangshibiao.github.io/)），基于 **Hexo 8.1.2 + Butterfly 5.7.0**，通过 GitHub Actions（`.github/workflows/pages.yml`）在推送 `master` 分支时自动构建并部署到 GitHub Pages。

---

## 1. 新设备从零初始化（Fresh Clone Bootstrap）

在任何新电脑（macOS / Windows / Linux）上只需 `git clone` 即可接手全部维护与发布：

1. **环境前置要求**：
   - **Node.js 22**（最低 ≥ 20，与 `.github/workflows/pages.yml` CI 环境保持一致）与 **Git**。
   - 若需 `git push` 发布，确保本机已配置 GitHub SSH Key 或 HTTPS Credential。
2. **克隆并安装依赖**（无需全局安装 `hexo-cli`）：
   ```bash
   git clone --filter=blob:none https://github.com/jiangshibiao/jiangshibiao.github.io.git
   cd jiangshibiao.github.io
   npm ci
   ```
   仓库历史包含已迁移的大体积图片，使用 blobless clone 可保留完整提交历史并跳过历史 Blob；后续需要旧文件时，Git 会自动按需拉取。
3. **配置 Cloudflare R2 凭证**（仅在需要上传/管理 R2 媒体资源时必需；纯改文案/代码可跳过）：
   - 复制根目录模板 `.env.r2.example` 为 `.env.r2`（已在 `.gitignore` 中，严禁入库）。
   - Cloudflare 控制台快捷入口（查看 Account ID、Bucket 配置或新建/重置 API Key）：
     - R2 总览与 Bucket 管理：[`https://dash.cloudflare.com/?to=/:account/r2/overview`](https://dash.cloudflare.com/?to=/:account/r2/overview)
     - R2 API Tokens（获取 `Access Key ID` / `Secret Access Key`）：[`https://dash.cloudflare.com/?to=/:account/r2/api-tokens`](https://dash.cloudflare.com/?to=/:account/r2/api-tokens)
   - 模板中已预填非敏感的 `R2_BUCKET=blog-media` 与 `R2_PUBLIC_URL`，请向用户索取并补全：
     - `R2_ENDPOINT`（格式：`https://<Account_ID>.r2.cloudflarestorage.com`）
     - `R2_ACCESS_KEY_ID`
     - `R2_SECRET_ACCESS_KEY`
   - 完成后执行全链路自检与容量确认：
     ```bash
     npm run r2:test
     npm run r2:status
     ```
4. **本地开发预览、写作与发布标准流程**：
   - **写作期配图策略（先本地，发布前再上 R2）**：草稿与迭代修改阶段如需插入新图片，**先在本地目录插入并预览调整**（如暂存至 `source/_posts/<Post-Slug>/`），待图片与排版全部定稿、准备发布上线前，再统一用 `npm run r2:upload -- <本地文件或目录> --prefix posts/<Post-Slug>`（封面图用 `--prefix covers`）上传至 R2 并替换为 R2 URL，随后删除本地图片副本（避免草稿阶段在 R2 产生冗余垃圾文件，也确保不向 Git 提交大图）。脚本会自动校验 9.5 GB 熔断并输出可直接粘贴的 Markdown / `{% video %}`。
   - **编写或修改博文**：编辑 `source/_posts/<Post-Slug>.md`（补齐 `title` / `date` / `updated` / `categories` / `tags` / `cover` / `description`），站内链接一律写根相对路径 `/<Post-Slug>/`。
   - **本地预览与构建自检**：`npx hexo server`（访问 `http://localhost:4000/`）；修改 `scripts/`、`_config*.yml` 或 `source/_data/*.yml` 后若未热更新，执行 `npx hexo clean && npx hexo server`；发布前可用 `npm run build`（即 `npx hexo generate`）确认全站静态生成零报错。
   - **发布上线（仅在用户明确指令后执行）**：`git status` 确认无草稿、无未迁移的本地大图/临时文件 → 精准 `git add` & `git commit` → `git push origin master`，触发 GitHub Actions 自动构建并部署到 GitHub Pages（进度页：[`https://github.com/jiangshibiao/jiangshibiao.github.io/actions`](https://github.com/jiangshibiao/jiangshibiao.github.io/actions)）。

---

## 2. 部署与 Git 铁律

- **严禁未经用户明确指令擅自 `git commit` 或 `git push`**。默认所有修改先在本地预览（`http://localhost:4000/`）确认后再发布。
- **严禁执行 `hexo d` / `npx hexo deploy`**：这会直接覆盖 `master` 分支源码。正式发布一律在用户确认后通过 `git push origin master` 触发 GitHub Actions（`.github/workflows/pages.yml`）自动构建并部署到 GitHub Pages。
- **严禁直接修改 `node_modules/hexo-theme-butterfly/`**：CI 阶段会执行 `npm ci` 重装依赖，任何样式、交互或渲染定制必须放在仓库源码目录（`scripts/`、`source/_data/`、`source/css/custom.css`、`source/js/custom.js`）。
- **精准暂存**：提交前务必检查 `git status`，切勿把未完成的草稿（例如尚未准备发布的博文）或本地临时文件一并提交。

---

## 3. Cloudflare R2 大文件托管与 10 GB 免费红线（硬约束）

本博客所有图片、封面图、缩略图、Live Photo 动图与短视频统一托管在 **Cloudflare R2**（Bucket：`blog-media`，公网前缀：`https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev`），享受永久免费额度：
- 存储空间：**10 GB / 月**
- A 类操作（写入/列出）：**100 万次 / 月**
- B 类操作（读取）：**1000 万次 / 月**
- 出口流量：**永久 $0（Zero Egress）**

### 必须严格遵守的红线
1. **容量硬上限（≤ 9.5 GB 安全线，绝对不可超过 10 GB）**：
   - R2 桶内所有资源总体积**严格不得超过 10 GB**（硬熔断阈值 **9.5 GB**、预警阈值 **8.5 GB**）。
   - 任何批量上传脚本在执行前，**必须先统计当前 R2 桶已用容量 + 本次待上传体积**，若合计超过 `9.5 GB` 必须立即中止并向用户汇报。
2. **严禁向 Git 仓库继续塞入大文件**：
   - 严禁提交 `.mp4` / `.mov` / `.webm` 等视频文件或高清大图到 Git 仓库。
   - 所有博文图片、封面图、缩略图与站点横幅统一上传至 **Cloudflare R2**（默认保持原图原格式 `.jpg`/`.png` 不压缩，确保跨平台兼容与画质一致；macOS 如需可选压缩可显式传 `--format avif|jpg`）。
   - 超过 ~30 秒的较长视频（如游记 Vlog）优先上传 **B 站**，在博文中使用 `{% bilibili BV号 %}` 嵌入，避免挤占 R2 10 GB 免费存储。
3. **凭证安全**：
   - R2 凭证仅存放在本地根目录 `.env.r2`（已写入 `.gitignore`，参考模板 `.env.r2.example`）。
   - **严禁**将 `R2_ACCESS_KEY_ID`、`R2_SECRET_ACCESS_KEY` 写入代码、YAML、Markdown 或 Git 历史，也不要在终端日志或对话中明文输出 `R2_SECRET_ACCESS_KEY`。
4. **R2 桶内目录隔离规范**：
   - 博文配图（按博文 Slug 独立目录隔离）：`posts/<Post-Slug>/<filename>`
   - 博文封面图：`covers/<filename>`
   - 足迹与光影画册缩略图：`thumbs/gallery/<filename>`、`thumbs/footprint/<filename>`
   - 站点通用横幅/头像/打赏码/关于页合影：`site/<filename>`
   - 博文视频 / 实况动图（按博文 Slug 隔离）：`videos/<Post-Slug>/<filename>.mp4`
5. **缓存刷新注意（`immutable`）**：
   - `tools/r2.mjs` 上传对象统一设置 `Cache-Control: public, max-age=31536000, immutable`。如果覆盖上传了**已有同名 key**（例如重新裁剪并覆盖 `site/friends-4.jpg`），务必在引用 URL 末尾追加版本参数（如 `?v=2`）以刷新浏览器缓存。
6. **内置零依赖跨平台 CLI（`tools/r2.mjs`，自带 9.5 GB 硬熔断校验）**：
   - 仅依赖 Node.js 原生模块，默认原图直传在 Windows / macOS / Linux 均可直接运行：
   - 查看用量：`npm run r2:status`
   - 连通性自检：`npm run r2:test`
   - 上传文件或目录（自动打印可直接粘贴的 Markdown / `{% video %}` 引用）：
     `npm run r2:upload -- <本地文件或目录> --prefix posts/<Post-Slug>`
   - 删除单个对象 / 按前缀删除：
     `node tools/r2.mjs delete <object-key>`
     `node tools/r2.mjs delete-prefix <prefix/>`

---

## 4. 站点架构与声明式数据配置

顶部导航精简为 4 个核心入口：**`Home`**（`/`）、**`Explore`**（`/explore/`）、**`Footprint`**（`/footprint/`）、**`About`**（`/about/`）。核心定制代码与数据分布如下：

| 文件 / 目录 | 职责与维护要点 |
| :--- | :--- |
| `_config.yml` / `_config.butterfly.yml` | Hexo 主配置与 Butterfly 主题配置（导航菜单、主题色、Mermaid/Chart.js、站内搜索、注入 `/css/custom.css` & `/js/custom.js`） |
| `source/_data/featured.yml` | 首页 2×2 精选专题；支持 `post: <Slug>` 自动拉取博文 frontmatter，也可覆盖 `title`/`desc`/`cover`；`enabled: false` 可一键关闭 |
| `source/_data/footprint.yml` | `/footprint/` 交互式旅行足迹地图与城市卡片数据源。国外按 **`国家名 · 城市名`**、国内按 **`省份 · 城市名`**（直辖市/特区用 `中国 · 上海/香港`），按大洲分区（中国单列） |
| `source/_data/gallery.yml` | `/footprint/` 各城市多图轮播画册与「沉浸光影展」Fancybox 灯箱数据源（按 `post` Slug 与 `footprint.yml` 自动联动聚合；列表用轻量缩略图，灯箱打开 R2 原图） |
| `scripts/site-showcase.js` | 构建期渲染首页 2×2 精选（`after_render:html`）以及自定义标签 `{% explore_app %}`（分类+标签+年份+搜索+Canvas 知识图谱统一检索台）、`{% footprint_app %}`（地图+城市多图轮播+沉浸光影展） |
| `scripts/media-tags.js` / `scripts/travel-note-tag.js` | 博文多媒体标签（`{% video %}`、`{% livephoto %}`、`{% bilibili %}`、`{% youtube %}`）与折叠完整游记标签（`{% travel_note %}`） |
| `scripts/asset_image.js` / `scripts/sort_updated_tiebreak.js` | 历史相对路径图片兼容与同日 `updated` 稳定排序 |
| `source/explore/index.md` / `source/footprint/index.md` / `source/about/index.md` | 三个核心功能页（`/about/` 整合了个人简介、5 图可翻页合影墙、Background、Links & Friends、Publications、Awards & Honors 与 ICPC Problem Settings） |
| `source/css/custom.css` / `source/js/custom.js` | 全站自定义样式与交互脚本（支持明/暗色主题自适应、分级折叠 TOC、Live Photo 点击控制、折叠游记批量控制） |

全站博文采用 7 个互斥领域 `categories`：**`Travel`**、**`Dev`**、**`AI`**、**`Algo`**、**`Math`**、**`Fun`**、**`Life`**；细分主题与体裁使用 `tags`，强连载文章通过 frontmatter 的 `series:` 字段激活右侧栏系列卡片与知识图谱串联。

### 博文自定义多媒体标签（`scripts/media-tags.js`）
```markdown
{% video https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/videos/<Post-Slug>/demo.mp4 [封面图URL] [标题说明] %}
{% livephoto https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/videos/<Post-Slug>/aurora.mp4 [封面图URL] [标题说明] %}
{% bilibili BV1xxxxxxxxx [分P号] [标题说明] %}
{% youtube <videoId> [标题说明] %}
```

---

## 5. 内容规范与技术避坑备忘

- **站内博文互链**：一律使用根相对路径 `/<Post-Slug>/`（如 `/Board-Game-Light-Fun/`），禁止写死 `https://jiangshibiao.github.io/...`，确保本地 `localhost:4000` 与线上域名均正常跳转。
- **Frontmatter `updated:` 与排序**：`_config.yml` 配置了 `order_by: -updated` 与 `updated_option: 'mtime'`，绝大多数博文已有显式 `updated:` 字段；纯技术/链接维护不要随意修改旧文 `updated:`，避免打乱首页排序。
- **Hexo `lazyload` 过滤器坑**：`_config.butterfly.yml` 开启了 `lazyload`（`field: post`），构建期正则会改写页面内联 `<script>` 模板字符串中的 `<img src=...>`；任何内联脚本动态插入图片时，**必须使用 `document.createElement('img')`**（参见 `scripts/site-showcase.js` 与 `source/about/index.md`）。
- **Butterfly `photofigcaption: true`（`.img-alt`）**：主题会自动在 `#article-container` 下所有 `<img>` 后注入 `<div class="img-alt">`；新增自定义卡片、轮播或地图弹窗时，需在 `source/css/custom.css` 中对对应容器下的 `.img-alt` 显式设置 `display: none !important;`。
- **地图底图服务**：`/footprint/` 使用无需 API Key 的 Esri `World_Light_Gray_Base` / `World_Dark_Gray_Base` + `Reference` 图层并自动跟随深浅主题切换，勿切回需要 Key 的 CARTO。
- **KaTeX 版本对齐**：`_config.butterfly.yml` 固定引用 `katex@0.16.21` CSS，与 `@neilsustc/markdown-it-katex` 构建期版本对齐，勿随意升至 `0.18+`（会导致 `\ne` 等叠加符号错位）。

---

## 6. 定期内容巡检与更新规范（周检 / 月检）

除突发行业大事件由用户即时触发外，本博客的长期维护型“活文档”按**每周**与**每月**两个频度执行联网检索与增量更新（由用户按需触发，**暂不在本地配置定时脚本或 cron**）。

### 每周巡检（Weekly）

| 博文 | 重点追踪维度与核心信源 | 联动与更新注意 |
| :--- | :--- | :--- |
| `source/_posts/AI-Benchmarks.md` & `source/_posts/AI-Benchmarks-Ranking.md` | 主流前沿旗舰正式主版本发布、54 项公开榜成绩与版本换代、Artificial Analysis Intelligence Index 更新、高饱和榜退出与独立第三方新榜准入 | **双篇强联动**：达到显著变动门槛时重跑 Huber-IRT 聚合与重绘图表，同步对齐两篇口径；覆盖既有 R2 图表 key 务必递增 `?v=N` |
| `source/_posts/LLM-Reading-Digest.md` | 一线实验室博客、工程师深度复盘、灵动实验与高信噪比 X/arXiv 原创文章 | 宁缺毋滥，每周择优增补进「模型与原理 / Agent 与应用 / 评测与验证 / 安全与对齐」四大主题 |
| `source/_posts/Coding-Agent-Handbook.md` | **Claude Code**、**Codex**、**Kimi Code** 三家 GitHub Releases 与官方文档（版本号、CLI 参数、Slash Commands、快捷键、审批与沙箱矩阵、Skills/MCP/Hooks 生态） | 同步更新首页对比表的快照版本号与具体特性差异 |
| `source/_posts/AI-proves.md` | `openai/math`、Anthropic / DeepMind / 学术界公布的 AI 辅助数学与 CS 定理证明，以及 Lean 4 形式化补全与第三方独立核查（如 Andrew Sutherland、ProofAtlas 等）进展 | 按时间倒序追加；同步补充旧条目的形式化验收或社区核查状态变化 |
| `source/_posts/Claude-Product-Insights.md` | Anthropic 官博、新模型发布与定价/AA Index 对比、安全治理与可解释性研究、Claude 产品矩阵（Code/Cowork/Ship 等）及一线深度解读 | 注意与 `AI-Benchmarks-Ranking`、`Coding-Agent-Handbook` 中的模型命名、价格和指标口径保持一致 |

### 每月巡检（Monthly）

| 博文 | 重点追踪维度与核心信源 | 备注 |
| :--- | :--- | :--- |
| `source/_posts/Large-Language-Models.md` | 综述级范式演进：新架构/注意力/记忆机制、后训练与 Agentic RL 方法、推理优化、主流芯片算力表（NVIDIA / Google TPU 等）及新出圈的趣味概念 | 保持体系化与客观克制，避免堆砌碎片新闻 |
| `source/_posts/Exploring-DeepSeek.md` | DeepSeek 新模型迭代、arXiv 技术报告、开源算子/推理框架（如 `DeepInfer`）与 Agent 生态工具更新 | 同步更新「模型发布与架构演进全景」时间线与核心机制拆解 |
| `source/_posts/vLLM-meets-Ascend.md` | vLLM V1 架构演进与 `vllm-ascend` 插件版本变化 | 待先补齐文末空章节后转入常规月检 |

### 巡检执行纪律
1. **宁缺毋滥**：若某篇在当期扫描中无实质性新进展，直接跳过并说明“本期无实质更新”，**严禁为刷新 `updated:` 硬凑水文**。
2. **标准闭环**：每次巡检先向用户汇报「本期发现的新动态与拟改动清单」→ 本地修改并更新对应 `updated:` → `npx hexo server` / `npm run build` 核验渲染与链接 → 经用户确认后再执行 R2 图片迁移、`git commit` 与 `git push`。
