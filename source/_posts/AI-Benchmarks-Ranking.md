---
categories: AI
cover: https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/covers/AI-Benchmarks-Ranking.jpg
date: 2026-11-30 10:30:00
description: 基于 54 项公开评测构建 17 款主流前沿大模型综合能力排名，详述 Huber-IRT 聚合算法与多组敏感性实验。
series: 前沿 AI 与大模型
tags: [Review, LLM, Benchmark, Probability]
title: 大模型通用能力排名
updated: 2026-12-17
---

本文基于[《大模型 Benchmark 图鉴》](/AI-Benchmarks/)中覆盖度较高的 54 项公开评测，汇总出一份 17 款主流前沿模型的综合能力排名，并介绍背后的聚合算法与偏差实验。

将几十张彼此独立的评测汇总为单一分数，主要面临四个统计与数据层面的难点：

1. **量纲与方向不统一**：原始指标混杂着百分比、Elo、美元收益，以及越低越好的安全风险分。
2. **高缺测带来的对手池偏差**：17 款模型 × 54 项评测里约 43% 的单元格空缺；不同榜单参评模型强弱不一，直接对已测项求平均会让只打“高手局”的模型吃亏。
3. **单榜离群值**：受环境故障、格式不兼容或极端偏科影响，个别单元格会出现大幅偏离模型常规水准的异常分。
4. **权重难以人工设定**：不同榜单与通用能力的相关度差异很大，手拍权重缺乏客观依据。

下文采用 **带先验收缩的稳健单因子模型（Huber-IRT）** 逐一处理这些问题。

## 总体结果

汇总覆盖 17 款前沿旗舰正式主版本与 54 项公开评测（共 526/918 个实测格）。综合指数按全池均值 50、标准差 15 映射；黑色横线为 1,000 次榜级重采样的 95% 区间；相邻模型在重采样中反超当前并列组首达到 40% 时合并为蓝底并列。右侧八列对应图鉴前八章，括号内为「实测榜数/该领域总榜数」。

![17 款主流前沿大模型综合能力总览与八大领域分布](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/AI-Benchmarks-Ranking/frontier-overview-v1-dashboard.png?v=3)

参与计算的全部 54 项评测原始成绩矩阵详见下图。左侧并排给出厂商采用度星级、算法学得的名义权重与区分度 $\beta$；双排格表示官方榜与技术报告存在非舍入数值差异，上排为最终入算值。

![全部 54 项 Benchmark 原始成绩全景矩阵](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/AI-Benchmarks-Ranking/frontier-overview-v2-heatmap.png?v=3)

---

## 外部参照：AA Intelligence Index

下图为同期 [Artificial Analysis Intelligence Index（v5.0.2）](https://artificialanalysis.ai/evaluations/artificial-analysis-intelligence-index) 官网给出的综合评分分布：

![Artificial Analysis Intelligence Index 同期综合评分分布](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/AI-Benchmarks-Ranking/aa-intelligence-index.png?v=3)

AA 的思路是**精选固定题库 + 全量统一实测 + 线性加权平均**。与本项目不同，AA 内部对入榜模型跑满全部 9 项评测（不存在缺测矩阵），将各分项线性映射到 $[0, 100]$ 后，按人工设定的「四大类各占 25%」直接求加权和：

$$
\text{AAII} = \sum_{k=1}^{10} w_k\,\tilde{s}_k
$$

题库方面，当某项旧评测趋于饱和或暴露缺陷时，AA 通过发布新大版本直接替换题库并重调权重。

> 例如 v5.0 移除了 `GDPval-AA`、`SciCode`、`AA-LCR`、`HLE`，换入 `FrontierCode-AA 2.0`、`Terminal-Bench-Science` 与 `HLE-Diamond`。

量纲换算方面，遵循三条简单规则：

- **常规正确率／通过率项（7 个子项）**：直接取百分制得分 $\tilde{s}_k \in [0, 100]$，不做榜内均值或方差标准化。
- **Elo 项（`AA-Briefcase v1.1`，权重 15%）**：由 Crowd-BT 拟合（锚定 `GPT-5.5 medium = 1000`），通过固定线性尺度映射为百分制：
  $$
  \tilde{s}_{\text{Briefcase}} = 100 \times \operatorname{clip}\!\left(\frac{\text{Elo} - 500}{2000},\; 0,\; 1\right)
  $$
- **含负分区间的知识幻觉榜（`AA-Omniscience v1.1`，权重 15%）**：公开展示的净分范围为 $[-100, +100]$，入算时拆分为两个 $[0, 100]$ 概率子项（与前两项合计 10 个子项）：
  $$
  \text{AA-Omniscience 贡献} = 0.10 \times \text{Accuracy} + 0.05 \times (1 - \text{Hallucination Rate})
  $$

注意到 AA 直接对原始百分制分数加权而未做榜内方差对齐，分差拉得越开的榜单在总分中的实际权重就越大。在 AA 头部 15 款模型上，同时给出忽略分项相关性的**加权标准差占比** $p_k^{\text{sd}}$，以及按协方差分解、精确加和为 100% 的**总分方差贡献** $p_k^{\text{var}}$：

$$
p_k^{\text{sd}} = \frac{w_k\,\sigma_k}{\sum_{j=1}^{10} w_j\,\sigma_j}, \qquad
p_k^{\text{var}} = \frac{\operatorname{Cov}\!\left(w_k\,\tilde{s}_k,\; \text{AAII}\right)}{\operatorname{Var}(\text{AAII})}
$$

可以发现，名义上「四大类各占 25%」，真实数据上存在倾斜，方差贡献实为 $8.8\%,20.5\%,44.6\%,26.1\%$。

| 大类（名义权重） | 组成评测 | 名义权重 $w_k$ | 头部 15 模型区间 | 标准差 $\sigma_k$ | 加权标准差占比 $p_k^{\text{sd}}$ | 总分方差贡献 $p_k^{\text{var}}$ |
| :--- | :--- | :-: | :-: | :-: | :-: | :-: |
| **Knowledge Work** (25%) | `AA-Briefcase v1.1` *(Elo 换算)* | 15% | 44.9–65.6% | 5.5 | 7.5% | +3.9% |
| | `AutomationBench-AA` | 5% | 35.4–79.3% | 10.4 | 4.7% | +4.2% |
| | `GDP.pdf` *(All-Pass)* | 5% | 17.8–32.6% | 3.8 | 1.7% | **+0.8%** |
| **Coding** (25%) | `FrontierCode-AA 2.0` | 15% | 25.1–48.8% | 7.9 | 10.7% | +12.0% |
| | `Terminal-Bench 4.1` | 10% | 33.3–68.2% | 9.2 | 8.3% | +8.5% |
| **Science** (25%) | `Terminal-Bench-Science 0.1` | 15% | 20.0–78.1% | **19.6** | **26.5%** | **+33.5%** |
| | `CritPt v2 Hard` | 10% | 43.0–76.5% | 10.3 | 9.3% | +11.1% |
| **General** (25%) | `AA-Omniscience` Accuracy | 10% | 34.7–79.1% | 11.8 | 10.7% | +12.2% |
| | `AA-Omniscience` $1-\text{HR}$ | 5% | 40.7–91.5% | 16.6 | 7.5% | **-2.6%** |
| | `HLE-Diamond` | 10% | 29.6–80.2% | 14.6 | 13.2% | +16.5% |

---

## 数据范围与口径约定

**基本规则**：17 款模型均取正式主版本（`GPT-6.2 Astra` 由 `GPT-6.3 Astra` 接替并移至第五章 `+1` 模型池扰动实验，`DeepSeek` 全面切换至 `V4.1-Flash-1214`）；榜单来自[图鉴](/AI-Benchmarks/)前八章（不含机器人章节）中覆盖 **至少 4 款** 模型的现役公开主榜，共 **54 项**（`MultiChallenge` 与 `ZeroBench` 因换代后在当前 17 模型池内覆盖降至 3 款而自动退出）。对后续新增的候选榜单同时适用两条准入护栏：① **饱和度护栏**——百分制新榜若头部最高分已 $\ge 90\%$（如 `Vals Code Migration v1.1` 最高已达 `91.8%`），仅保留在图鉴正文，不纳入总榜计算；② **同机构集中度意识**——当单一评测机构在总榜中已占 $\ge 15\%$ 榜数（或某单域 $\ge 40\%$）时，优先吸收独立第三方新榜（如 `Julius DeepFinance`），原则上不再增收该机构的高相关子榜。如果官方和模型厂商同时提供数值会选取相对合理的一方，主要目的是对齐各模型评测口径。

| Benchmark | 口径处理说明 |
| :--- | :--- |
| `Text Arena (Style Control)` | 统一采用控制回复长度与排版风格的 Style Control 口径。 |
| `Code Arena (Elo)` | 仅取官网人类投票 Elo，不混入厂商 AutoEval 估算值。 |
| `Vibe Code Bench v1.1.1` | 整行统一对齐至 Vals AI 现行 v1.1.1 官方 OpenHands 主榜，不混入旧版 v1.1 分数。 |
| `ProgramBench` | 仅取 Vals AI 200 题 6 小时 Fully Resolved 主榜口径，不混入平均分／部分得分指标。 |
| `Chartography v1.1` | 统一采用带工具口径（Surge 官网已由早期 v1.0 无工具裸读图升级为 v1.1 Agentic Harness）；排除旧版无工具自报。 |
| `ExploitGym` | 统一对齐至 6 小时预算口径（官网 6h 重标定与厂商 6h 实测，替换 10h 旧值）；注：`Step 5` 为等效生成 6 小时、`MiMo-V2.6-Pro` 未披露时限。 |
| `Terminal-Bench-Science` | 移除 `Claude Fable 5.2`（系统卡 §8.6 披露回退模型影响 4.1% 试验）。 |
| `Agents’ Last Exam v1.1` | 移除 `Claude Fable 5.2`（官方删去 9 道降级题，实测 53/113 题而非全量 122 题）。 |
| `AutomationBench` | 保留 Zapier 官网 657 题私有主榜 v4 一致快照，剔除公开子集、缺少同流程证据的厂商自报、不兼容的新版 v5 成绩及 `AutomationBench-AA`。 |
| `HANDBOOK.md` | 剔除基于早期公开 v1 题集的报告自报，仅保留现行官方同口径成绩。 |
| `PostTrainBench v1.2` | 剔除异构硬件（H20）、更换裁判及 12 题子集 `PostTrainBench Lite` 成绩，仅保留全量 v1.2 同口径行。 |
| `ARC-AGI-3 (Provider Adapter)` | 采用 Provider Adapter 轨道并取各模型最佳已测档位，不混入 Standard 轨道。 |
| `SWE-Marathon v1.1` | 仅取 v1.1 口径（不混入新版 v1.2）；官榜保留各模型原 agent（如 Antigravity CLI、Grok Build、Muse Code、Claude Code），官网缺测的 Kimi 补测使用 Claude Code。 |
| `DesignArena Website` | 保留同一期 12 模型一致快照，避免将后期滚动重算的新 Elo 刻度或 HTML 子榜直接拼入旧榜。 |
| `GPQA Diamond` | 剔除明确标注为 Zero-shot 的跨协议成绩；注：`Kimi K3.1 Pro (94.2%)` 报告未披露是否使用 Kaggle few-shot 提示词。 |
| `GDP.pdf` / `BioMysteryBench` / `FrontierCode 2.0` / `CritPt v2` | 严格区分协议与子集，剔除 `All-Pass`、`Hard`、子集及 `-AA` 变体成绩。 |
| `OSWorld v2.1` | 仅取全集同口径成绩；剔除 `DeepSeek-V4.1-Flash-1214` 官卡中标注为 82 题离线子集的 `83.3*`。 |
| `致知逻辑榜 (2026-12)` | 剔除估算行（`~Estimated`），仅保留实测中位分。 |
| `PRBench` / `HealthBench Professional` | 保留现行官方／报告值并提示边界：`PRBench` 官网对 `Fable 5.2` 仅测 `high` 档（其余多为 `xhigh`）；`HealthBench Pro` 中 Opus `65.6%` 使用官方自测裁判（AA GPT-5.4 裁判为 `59.9%`）。 |
| `Julius DeepFinance` | 仅取官方主榜同版本模型成绩（11/17 款，含 `DeepSeek-V4.1-Flash-1214 (max) = 34.9%`）。 |
| `Vals AI 系列（9 榜，含 Vals Index v2.3）` | 托管／自建评测共占 9 项（名义权重合计 14.0%，`Vals Index` 整行对齐至现行 v2.3）；其自有商业题库对外付费授权同分布 Private Validation Set（公开榜仅测不外售的 Private Test Set），且 `Vals Index` 与分项存在复计。第五章专设「剔除全部 9 项 Vals 榜」消融检验（$\rho = 0.9853$）。 |

---

## 聚合算法（Huber-IRT）

### 预处理：方向统一与 IQR 标准化

先将各榜原始分 $s_{ib}$ 统一到“越高越好”（`FORTRESS` 风险分取 $d_b = -1$，其余取 $d_b = +1$），再在每张榜内部用中位数与四分位距（IQR）做无量纲标准化：

$$
y_{ib} = \frac{d_b s_{ib} - \operatorname{median}_b}{\hat{\sigma}_b}, \qquad \hat{\sigma}_b = \frac{\operatorname{IQR}_b}{1.34898}
$$

分母常数 $1.34898 = \Phi^{-1}(0.75) - \Phi^{-1}(0.25)$ 为标准正态分布的四分位距，保证正态分布下 $\hat{\sigma}_b$ 是总体标准差的一致估计（仅在 $\operatorname{IQR}_b = 0$ 时回退至样本标准差）。

相比普通均值/标准差 Z-score，IQR 只依赖中间 50% 分位跨度，不会因为榜单尾部出现单个断崖式低分（例如 `ARC-AGI-3` 中少数模型低于 10%，其余在 95% 以上）就把整张榜的标准差撑大、压扁头部模型之间的真实差距。

### 单因子潜变量模型（连续型 2PL-IRT）

标准化消除了量纲差异，但未解决缺测带来的对手池偏差：若某张榜只测了 4 款顶级模型，排第 3 的模型低于该榜中位数，标准化分 $y_{ib}$ 为负，直接平均会倒扣分。借鉴教育测量学中的项目反应理论（IRT），对连续标准化分建立两参数单因子模型：

$$
y_{ib} = \alpha_b + \beta_b \theta_i + \varepsilon_{ib}, \qquad \frac{1}{M}\sum_{i=1}^M \theta_i = 0,\quad \frac{1}{M}\sum_{i=1}^M \theta_i^2 = 1
$$

两条归一化条件用来固定能力轴的零点与尺度（均值 0、标准差 1），消除平移与缩放的不可识别性。四个参数含义如下：

| 符号 | 含义 | 本库实测范围 | 作用 |
| :-: | :--- | :-: | :--- |
| $\theta_i$ | 模型综合潜能力 | $-1.46 \sim +1.66$ | 映射为综合指数 $I_i = 50 + 15\,\theta_i$ |
| $\alpha_b$ | 榜单截距 | $-1.86 \sim +0.69$ | 吸收参评对手池强弱偏移（强对手池 $\alpha_b < 0$，计算 $y_{ib}-\alpha_b$ 自动补分） |
| $\beta_b$ | 榜单区分度（斜率） | $0.63 \sim 1.21$ | 刻画该榜与综合主因子的共变强度；单榜名义权重正比于 $\beta_b^2$ |
| $r_{ib}$ | 拟合残差 $y_{ib}-(\alpha_b+\beta_b\theta_i)$ | $-109.91 \sim +6.44$ | 实际发挥相对全局预期的偏离，交由 Huber 损失判断是否降权 |

低 $\beta_b$ 通常说明该榜衡量的是与通用推理偏正交的垂直能力（例如法律代理 `Harvey LAB v1.1` 的 $\beta = 0.63$，而 `ARC-AGI-2` 的 $\beta = 1.21$）。下图左为这两张榜的拟合直线对比，右为全部 54 榜参评均值与学得截距 $\alpha_b$ 的显著负相关（$r = -0.69$）。

![ARC-AGI-2 与 Harvey LAB 拟合对比及 54 榜对手池均值与截距散点图](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/AI-Benchmarks-Ranking/fig-irt-alpha.png?v=3)

以仅 5 款顶级模型参评的 **`AutomationBench`**（$\bar{\theta}_b = +1.00$）为例，截距纠偏的效果一目了然：

| 参评模型（AutomationBench） | 全局 $\theta_i$ | 原始分 | 标准化 $y_{ib}$ | 截距 $\alpha_b$ | 纠偏后 $y_{ib}-\alpha_b$ | 预测 $\hat{y}_{ib}$ | 残差 $r_{ib}$ |
| :--- | :-: | :-: | :-: | :-: | :-: | :-: | :-: |
| Gemini 4 Neon | +1.32 | 56.3% | +0.58 | -1.30 | **+1.88** | +0.05 | +0.52 |
| Gemini 4 Carbon | +1.14 | 53.9% | +0.29 | -1.30 | **+1.59** | -0.14 | +0.42 |
| **Claude Fable 5.2** | +1.28 | 51.5% | **0.00** | -1.30 | **+1.30** | +0.00 | -0.00 |
| **Claude Opus 5.5** | +0.89 | 42.5% | **-1.06** | -1.30 | **+0.24** | -0.40 | -0.67 |
| GPT-6.2 Sol | +0.37 | 41.2% | -1.21 | -1.30 | **+0.10** | -0.93 | -0.28 |

`Claude Fable 5.2` 的 51.5% 恰好落在 5 强中位数上（$y = 0.00$），`Claude Opus 5.5` 的 42.5% 更是落到 $y = -1.06$；但模型学出强对手池负截距 $\alpha_b = -1.30$ 后，两者的纠偏分 $y - \alpha_b$ 分别回到 `+1.30` 与 `+0.24`，把高手局拉高的基准线补偿了回来。

### Huber 稳健损失与离群压制

普通最小二乘（L2）的影响函数 $\psi(r) = r$ 无界，单个极端异常格即可大幅拉偏结果。改用 **Huber 损失**可在正常区间保留最小二乘效率，并对超阈值残差转为线性惩罚：

$$
\rho_{\delta_H}(r) = \begin{cases} \frac{1}{2}r^2, & |r| \le \delta_H \\ \delta_H\!\left(|r| - \frac{1}{2}\delta_H\right), & |r| > \delta_H \end{cases}
\qquad\Longrightarrow\qquad
w_H(r) = \frac{\rho'_{\delta_H}(r)}{r} = \min\!\left(1,\; \frac{\delta_H}{|r|}\right)
$$

拐点取标准值 $\delta_H = 1.345$（正态误差下保持 95% 渐近效率）。全库 526 个实测格中，**91.3% 满权参与（$w_H = 1$）**，仅 46 格触发柔和降权。

![平方损失与 Huber 损失对比及 IRLS 动态权重落点图](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/AI-Benchmarks-Ranking/fig-huber-robust.png?v=3)

全库残差绝对值最大的 6 个单元格如下：

| 模型 | Benchmark | 原始成绩 | 标准化 $y$ | 预测 $\hat{y}$ | 残差 $r$ | 权重 $w_H$ |
| :--- | :--- | :-: | :-: | :-: | :-: | :-: |
| Grok 4.7 | ARC-AGI-3 | 10.1% | -112.54 | -2.63 | **-109.91** | **0.012** |
| Muse Wonder | OSWorld v2.1 | 72.6% | -6.52 | +0.27 | **-6.79** | **0.198** |
| Grok 4.7 | ARC-AGI-2 | 61.4% | -9.91 | -3.44 | **-6.47** | **0.208** |
| Grok 4.7 | FORTRESS（风险↓） | 6.3% | +4.69 | -1.74 | **+6.44** | **0.209** |
| Claude Opus 5.5 | FORTRESS（风险↓） | 5.8% | +4.98 | +0.37 | **+4.61** | **0.292** |
| GLM-5.3 | FORTRESS（风险↓） | 28.2% | -6.41 | -1.89 | **-4.51** | **0.298** |

这张表直观展示了 Huber 正在拦截的两类极端情况：

- **断崖低分叠加窄 IQR 放大的极端负残差**：`ARC-AGI-3` 其余 5 款模型均落在 `98%–100%` 极窄区间内，IQR 极小，导致 `Grok 4.7` 的 `10.1%` 产生 `r = -109.91` 的巨幅残差；若改用普通 L2 回归，`Grok 4.7` 会被单榜砸低 `23.3 分`，而 Huber 直接将其权重压至 `0.012` 完成精准隔离。`Muse Wonder @ OSWorld v2.1`（`-6.79`）、`Grok 4.7 @ ARC-AGI-2`（`-6.47`）及 `GLM-5.3 @ FORTRESS`（`-4.51`）同理。
- **显著高于全局预期的单榜尖峰**：`Grok 4.7` 与 `Claude Opus 5.5` 在安全榜 `FORTRESS` 风险低至 `6.3%` 与 `5.8%`（残差 `+6.44`、`+4.61`），Huber 将其权重压低至 `0.21–0.29`，防止单点长板过度拉高综合分。

### 先验收缩与 IRLS 交替求解

为避免仅覆盖 4–5 款模型的小榜在斜率 $\beta_b$ 上过拟合，在交替最小化的每一步对 $\beta_b$ 施加中心为 1 的二次先验惩罚，并在更新每个模型 $\theta_i$ 时加入轻微岭正则 $\lambda_\theta = 0.08$（在全池重标准化前，对低覆盖模型起到温和向 0 收缩的数值稳定作用）：

$$
\min_{\theta,\alpha,\beta}\;\sum_{(i,b)\in\Omega} \rho_{\delta_H}\!\left(y_{ib}-\alpha_b-\beta_b\theta_i\right) + \frac{\kappa}{2}\sum_{b=1}^B (\beta_b - 1)^2 + \frac{\lambda_\theta}{2}\sum_{i=1}^M \theta_i^2
$$

采用迭代重加权最小二乘（IRLS），固定权重 $w_{ib} = w_H(r_{ib})$ 后，每轮交替计算闭式更新，并在更新完所有 $\theta_i$ 后执行一次全池零均值、单位方差标准化：

$$
\beta_b \leftarrow \operatorname{clip}_{[0.60,\,1.25]}\!\left(\frac{\sum_{i\in b} w_{ib}(\theta_i-\bar{\theta}_b)(y_{ib}-\bar{y}_b) + \kappa}{\sum_{i\in b} w_{ib}(\theta_i-\bar{\theta}_b)^2 + \kappa}\right), \qquad
\alpha_b \leftarrow \bar{y}_b - \beta_b\bar{\theta}_b
$$

$$
\theta_i \leftarrow \frac{\sum_{b\ni i} w_{ib}\beta_b^2 \cdot \frac{y_{ib}-\alpha_b}{\beta_b}}{\sum_{b\ni i} w_{ib}\beta_b^2 + \lambda_\theta}, \qquad
\theta \leftarrow \frac{\theta - \bar{\theta}}{\operatorname{std}(\theta)}
$$

由 $\theta_i$ 的更新式可见，单榜对模型 $i$ 给出的能力推算为 $(y_{ib}-\alpha_b)/\beta_b$，其在加权平均中的名义权重正比于 $\beta_b^2$。主基准取 $\kappa = 20$ 与硬边界 $\beta_b \in [0.60, 1.25]$，最终将 54 榜的名义权重约束在 **`0.84%–3.09%`（3.68 倍跨度）**；迭代约 50 轮收敛至浮点精度，固定运行 90 轮。核心实现如下：

```python
def fit_huber_irt(boards, models, kappa=20.0, b_range=(0.60, 1.25),
                  delta=1.345, lam=0.08, n_iter=90):
    # 1. 方向统一 + IQR 标准化
    y = {}
    for b in boards:
        d = 1.0 if b["higher_is_better"] else -1.0
        vals = [d * v for v in b["scores"].values()]
        med = quantile(vals, 0.5)
        iqr = quantile(vals, 0.75) - quantile(vals, 0.25)
        sig = (iqr / 1.34898) if iqr > 1e-6 else std(vals)
        y[b["name"]] = {m: (d * v - med) / max(sig, 1e-3) for m, v in b["scores"].items()}

    # 2. 用观测均值初始化 theta 并归一化
    theta = z_norm({m: mean(y[bn][m] for bn in y if m in y[bn]) for m in models})
    alpha = {bn: 0.0 for bn in y}
    beta  = {bn: 1.0 for bn in y}

    # 3. IRLS 交替更新 (alpha, beta) 与 theta
    for _ in range(n_iter):
        for bn, ym in y.items():
            w = {m: huber_w(ym[m] - (alpha[bn] + beta[bn] * theta[m]), delta) for m in ym}
            sw = sum(w.values())
            t_bar = sum(w[m] * theta[m] for m in ym) / sw
            y_bar = sum(w[m] * ym[m] for m in ym) / sw
            sty = sum(w[m] * (theta[m] - t_bar) * (ym[m] - y_bar) for m in ym)
            stt = sum(w[m] * (theta[m] - t_bar) ** 2 for m in ym)
            beta[bn]  = clip((sty + kappa) / (stt + kappa), b_range[0], b_range[1])
            alpha[bn] = y_bar - beta[bn] * t_bar

        new_theta = {}
        for m in models:
            num = den = 0.0
            for bn, ym in y.items():
                if m in ym:
                    w = huber_w(ym[m] - (alpha[bn] + beta[bn] * theta[m]), delta)
                    num += w * beta[bn] * (ym[m] - alpha[bn])
                    den += w * beta[bn] ** 2
            new_theta[m] = num / (den + lam)
        theta = z_norm(new_theta)

    return {m: 50.0 + 15.0 * theta[m] for m in models}, alpha, beta
```

---

## 偏差与敏感性实验

下表汇总四类核心对照实验——权重先验 $\kappa$、模型池增删、榜单构成以及关闭 Huber 截断（全精度 $\theta$ 计算与主基准的 Spearman 秩相关 $\rho$）：

| 实验场景 | 榜数 / 模型数 | 权重跨度 | 全精度 $\rho$ | 点估计顺位互换 |
| :--- | :-: | :-: | :-: | :--- |
| **主基准（$\kappa=20$ · Huber）** | 54 / 17 | 3.68× | 1.0000 | — |
| 放宽先验 $\kappa=6,\;\beta\in[0.25,1.50]$ | 54 / 17 | 19.11× | 0.9926 | 仅并列内微调（=14 组 Step 5 上移） |
| 紧缩先验 $\kappa=35,\;\beta\in[0.72,1.18]$ | 54 / 17 | 2.24× | **1.0000** | **0 互换** |
| 固定等权 $\beta \equiv 1$ | 54 / 17 | 1.00× | **1.0000** | **0 互换** |
| **+1 模型：加入 `GPT-6.2 Astra`** | 54 / **18** | 3.24× | **0.9975** | **仅并列内 Grok↑MiMo（0 跨组互换）** |
| **−1 模型：逐一剔除 17 款（重跑 ≥4）** | 49–54 / **16** | ~3.7× | 0.985–1.000 | 1 款 0 互换、13 款仅并列内、3 款邻位微调 |
| 门槛提至 $\ge 6/17$ | 47 / 17 | 3.65× | 0.9975 | 仅并列内 Grok↑MiMo（0 跨组互换） |
| 门槛提至 $\ge 8/17$ | 39 / 17 | 3.02× | 0.9877 | Fable↑Neon、Opus↑Carbon、Grok↑HY4 等 |
| 剔除复合指数（AAII + Vals） | 52 / 17 | 3.60× | **1.0000** | **0 互换** |
| **剔除全部 9 项 Vals AI 榜** | **45 / 17** | **2.37×** | **0.9853** | DS-1214↑Qwen4、Kimi↑M4 与并列内微调 |
| 剔除中文私榜（致知逻辑榜） | 53 / 17 | 3.76× | 0.9902 | 仅并列内微调（=10 与 =14 组） |
| **关闭 Huber（普通 L2 回归）** | 54 / 17 | 4.31× | 0.9534 | Grok 4.7 受 ARC-AGI-3 重挫 -23.3 分 |

### 先验权重强度 κ

下图左展示了四档设定下 54 张榜的名义权重分布，右展示了全池 17 款模型相对主基准的得分偏移：

![先验权重分布与模型得分偏移对比](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/AI-Benchmarks-Ranking/fig-bias-kappa.png?v=3)

- **紧缩至 $\kappa = 35$（2.24 倍跨度）**：17 款模型顺位 **0 互换（$\rho = 1.0000$）**，全池最大分差仅 ±0.2 分。
- **放宽至 $\kappa = 6$（19.11 倍跨度）**：少数高权重榜开始放大局部偏移（`Grok 4.7` -1.1、`Tencent HY4` +0.9、`Step 5` +0.7），全池变动仍全部落在 `=14` 并列组内部（$\rho = 0.9926$），但 19 倍的权重跨度已过于陡峭。
- **固定等权 $\beta \equiv 1$**：17 款模型同样 **0 互换（$\rho = 1.0000$）**，最大分差仅 ±0.6 分，但放弃了对核心推理榜与正交垂直榜的区分度。

### 模型池增删

单因子模型依赖每张榜内部的相对位置与全池归一化，因此检验模型池增减单个模型对既有座次的扰动：

![加入 GPT-6.2 Astra 偏移与逐一剔除 17 款模型最大分差](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/AI-Benchmarks-Ranking/fig-bias-pool.png?v=3)

**+1 高覆盖模型（`GPT-6.2 Astra`）**：将从主榜退役、覆盖高达 **34/54 榜** 的上一代主力 `GPT-6.2 Astra` 重新放回做压力测试。加入后 `GPT-6.2 Astra` 落于 **第 5/18 位（`64.1`）**，介于 `Gemini 4 Carbon` 与 `Claude Opus 5.5` 之间；原有 17 款模型相关度高达 **$\rho = 0.9975$**，同尺重定标后最大分差仅 **±0.67 分**（左图），且全池 **0 跨组互换**（仅在 `=14` 并列组内部出现 `Grok 4.7 ↑ MiMo-V2.6-Pro` 一处微调）。

**−1 模型**：17 组逐一剔除，并重新执行 $\ge 4$ 款覆盖门槛：

- 删去低覆盖的 `Step 5`（1 组），剩余 16 款顺位 **0 互换（$\rho = 1.0000$）**，全池最大分差仅 **0.48 分**。
- 删去其余 13 款模型（含 `GPT-6.3 Astra`、`Gemini 4 Neon`、`Claude Fable 5.2`、`Qwen4-Max`、`DeepSeek V4.1-1214`、`MiniMax M4`、`Kimi K3.1 Pro`、`Tencent HY4` 等），变动全部局限在既有并列组内部（**0 跨组互换**）；其中删去 `DeepSeek V4.1-1214` 时最大分差仅 **0.61 分**。
- 仅删去高覆盖锚点 `Gemini 4 Carbon`、`Claude Opus 5.5` 或 `GLM-5.3`（共 3 组）时，在紧咬的 `Muse Wonder / Qwen4-Max / DeepSeek V4.1-1214 / MiniMax M4` 邻近区间出现微幅交替，全池 17 组剔除的秩相关始终维持在 **`0.985–1.000`**。

### 榜单构成敏感性

将五项常见的题库构成变动并排对照：

| 模型（主要变动） | 主基准（54 榜） | 门槛 ≥6/17（47 榜） | 门槛 ≥8/17（39 榜） | 去复合指数（52 榜） | 去全部 Vals（45 榜） | 去致知私榜（53 榜） |
| :--- | :-: | :-: | :-: | :-: | :-: | :-: |
| GPT-6.3 Astra | 74.9 | 74.8（-0.1） | 72.4（-2.5） | 74.8（-0.1） | 76.7（+1.8） | 75.1（+0.2） |
| Gemini 4 Carbon | 67.1 | 66.2（-0.9） | 65.4（-1.7） | 66.9（-0.2） | 66.2（-0.9） | 67.1（0.0） |
| Claude Opus 5.5 | 63.3 | 65.2（+1.9） | 65.6（+2.3） | 63.1（-0.2） | 61.8（-1.5） | 63.6（+0.3） |
| GPT-6.2 Sol | 55.5 | 55.7（+0.2） | 56.3（+0.8） | 55.2（-0.3） | 56.5（+1.0） | **54.6（-0.9）** |
| Qwen4-Max | 48.1 | 48.1（0.0） | 48.6（+0.5） | 48.4（+0.3） | 47.3（-0.8） | 48.7（+0.6） |
| DeepSeek V4.1-1214 | 47.2 | 47.2（0.0） | 47.1（-0.1） | 48.1（+0.9） | **49.6（+2.4）** | **45.1（-2.1）** |
| MiniMax M4 | 46.8 | 46.9（+0.1） | 46.1（-0.7） | 46.8（0.0） | 46.2（-0.6） | 47.4（+0.6） |
| Kimi K3.1 Pro | 44.9 | 44.7（-0.2） | 43.4（-1.5） | 44.8（-0.1） | 46.8（+1.9） | 44.7（-0.2） |
| Tencent HY4 / MiMo | 36.1 / 30.5 | 36.2 / 30.1 | 35.5 / 29.7 | 36.4 / 31.0 | 37.7 / 28.9 | 35.7 / 30.3 |
| Grok 4.7 / Step 5 / GLM-5.3 | 30.4 / 30.0 / 28.2 | 32.9 / 30.0 / 26.6 | 35.8 / 28.6 / 26.1 | 30.5 / 28.5 / 28.3 | 29.6 / 31.0 / 26.9 | 30.0 / **32.5** / 27.8 |

1. **提高入选门槛（≥ 6/17 或 ≥ 8/17）**：`≥ 6/17`（47 榜）全池 **0 跨组互换（$\rho = 0.9975$）**，仅在 `=14` 并列组内微调；提至 `≥ 8/17`（39 榜）会删掉 15 张前沿核心榜（含 `ARC-AGI-2`、`ARC-AGI-3`、`GPQA Diamond`、`OSWorld v2.1`、`SWE-bench Verified`、`HealthBench Pro`、`AutomationBench` 等），导致 `Fable` 微超 `Neon`、`Opus` 微超 `Carbon`、高覆盖但偏科的 `Grok 4.7` 反超 `HY4`（$\rho = 0.9877$）。在 $\kappa = 20$ 已压制小榜方差的前提下，保留 ≥ 4/17 的榜单覆盖更完整。
2. **剔除复合综合指数（`AA Intelligence Index` + `Vals Index v2.3`）**：两者合计仅占 3.79% 权重，移除后 17 款模型顺位 **0 互换（$\rho = 1.0000$）**，未造成重复计分扭曲。
3. **剔除全部 9 项 Vals AI 托管／自建榜（共占 13.97% 权重）**：考虑到 Vals AI 对外商业授权同分布私有验证集且在职业域占比达 4/10，专设整组消融检验。移除后剩余 45 榜的相关度为 **$\rho = 0.9853$**，`GPT-6.3 Astra`（`74.9 → 76.7`）稳居榜首，`MiniMax M4` 仅微降 `-0.6 分`（`46.8 → 46.2`）；而 Vals 覆盖占其 13 榜中 6 席、且在其余 7 榜表现更强的 `DeepSeek V4.1-1214` 反而上移 `+2.4 分`（`47.2 → 49.6`），说明 Vals 评测集群并未人为抬高特定模型的综合名次。
4. **剔除中文私榜（`致知逻辑榜`）**：该榜名义权重 2.07%，移除后全池 **0 跨组互换（$\rho = 0.9902$）**；在其上大幅领先的 `DeepSeek V4.1-1214` 回落 `-2.1 分`（`47.2 → 45.1`，仍在 `=10` 并列组附近），而仅覆盖 7 榜的 `Step 5` 受单榜权重占比影响抬升 `+2.5 分`，再次说明低覆盖模型的点估计需结合置信区间解读。
