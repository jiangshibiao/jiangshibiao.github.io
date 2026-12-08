---
categories: Study
cover: ../post_images/AI-Benchmarks-Ranking.jpg
date: 2026-11-30 10:30:00
description: 基于 55 项公开评测构建 17 款主流前沿大模型综合能力排名，详述 Huber-IRT 聚合算法与多组敏感性实验。
tags: [Review, LLM, Statistics]
title: 大模型通用能力排名
updated: 2026-12-08
---

本文基于[《大模型 Benchmark 图鉴》](https://jiangshibiao.github.io/AI-Benchmarks/)中覆盖度较高的 55 项公开评测，汇总出一份 17 款主流前沿模型的综合能力排名，并介绍背后的聚合算法与偏差实验。

将几十张彼此独立的评测汇总为单一分数，主要面临四个统计与数据层面的难点：

1. **量纲与方向不统一**：原始指标混杂着百分比、Elo、美元收益，以及越低越好的安全风险分。
2. **高缺测带来的对手池偏差**：17 款模型 × 55 项评测里约 40% 的单元格空缺；不同榜单参评模型强弱不一，直接对已测项求平均会让只打“高手局”的模型吃亏。
3. **单榜离群值**：受环境故障、格式不兼容或极端偏科影响，个别单元格会出现大幅偏离模型常规水准的异常分。
4. **权重难以人工设定**：不同榜单与通用能力的相关度差异很大，手拍权重缺乏客观依据。

下文采用 **带先验收缩的稳健单因子模型（Huber-IRT）** 逐一处理这些问题。

## 总体结果

汇总覆盖 17 款前沿旗舰正式主版本与 55 项公开评测（共 557/935 个实测格）。综合指数按全池均值 50、标准差 15 映射；黑色横线为 1,000 次榜级重采样的 95% 区间；相邻模型在重采样中反超当前并列组首达到 40% 时合并为蓝底并列。右侧八列对应图鉴前八章，括号内为「实测榜数/该领域总榜数」。

![17 款主流前沿大模型综合能力总览与八大领域分布](AI-Benchmarks-Ranking/frontier-overview-v1-dashboard.png)

参与计算的全部 55 项评测原始成绩矩阵详见下图。左侧并排给出厂商采用度星级、算法学得的名义权重与区分度 $\beta$；双排格表示官方榜与技术报告存在非舍入数值差异，上排为最终入算值。

![全部 55 项 Benchmark 原始成绩全景矩阵](AI-Benchmarks-Ranking/frontier-overview-v2-heatmap.png)

---

## 外部参照：AA Intelligence Index

下图为同期 [Artificial Analysis Intelligence Index（v5.0.2）](https://artificialanalysis.ai/evaluations/artificial-analysis-intelligence-index) 官网给出的综合评分分布：

![Artificial Analysis Intelligence Index 同期综合评分分布](AI-Benchmarks-Ranking/aa-intelligence-index.png)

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

**基本规则**：17 款模型均取正式主版本；榜单来自[图鉴](https://jiangshibiao.github.io/AI-Benchmarks/)前八章（不含机器人章节）中覆盖 **至少 4 款** 模型的现役公开主榜，共 **55 项**。如果官方和模型厂商同时提供数值会选取相对合理的一方，主要目的是对齐各模型评测口径。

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
| `AutomationBench` | 仅取 Zapier 官网 657 题私有主榜，剔除公开子集及缺少同题集／同计分流程证据的厂商自报（及 `AutomationBench-AA`）。 |
| `HANDBOOK.md` | 剔除基于早期公开 v1 题集的报告自报，仅保留现行官方同口径成绩。 |
| `PostTrainBench v1.2` | 剔除异构硬件（H20）及更换裁判的厂商自测行。 |
| `ARC-AGI-3 (Provider Adapter)` | 采用 Provider Adapter 轨道并取各模型最佳已测档位，不混入 Standard 轨道。 |
| `SWE-Marathon v1.1` | 仅取 v1.1 口径（不混入新版 v1.2）；官榜保留各模型原 agent（如 Antigravity CLI、Grok Build、Muse Code、Claude Code），官网缺测的 Kimi 与 DeepSeek 补测均使用 Claude Code。 |
| `DesignArena Website` | 保留同一期 12 模型一致快照，避免将后期滚动重算的新 Elo 刻度或 HTML 子榜直接拼入旧榜。 |
| `GPQA Diamond` | 剔除明确标注为 Zero-shot 的跨协议成绩；注：`Kimi K3.1 Pro (94.2%)` 报告未披露是否使用 Kaggle few-shot 提示词。 |
| `GDP.pdf` / `BioMysteryBench` / `FrontierCode 2.0` / `CritPt v2` | 严格区分协议与子集，剔除 `All-Pass`、`Hard`、子集及 `-AA` 变体成绩。 |
| `致知逻辑榜 (2026-12)` | 剔除估算行（`~Estimated`），仅保留实测中位分。 |
| `PRBench` / `HealthBench Professional` / `ZeroBench` | 保留现行官方／报告值并提示边界：`PRBench` 官网对 `Fable 5.2` 仅测 `high` 档（其余多为 `xhigh`）；`HealthBench Pro` 中 Opus `65.6%` 使用官方自测裁判（AA GPT-5.4 裁判为 `59.9%`）；`ZeroBench` 官网为外部提交，跨报告绝对分差宜谨慎解读。 |
| `Vals AI 系列（9 榜，含 Vals Index）` | 托管／自建评测共占 9 项（名义权重合计 13.9%）；其自有商业题库对外付费授权同分布 Private Validation Set（公开榜仅测不外售的 Private Test Set），且 `Vals Index` 与分项存在复计。第四章专设「剔除全部 9 项 Vals 榜」消融检验（全池 17 款 0 互换，$\rho = 1.0000$）。 |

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
| $\theta_i$ | 模型综合潜能力 | $-1.48 \sim +1.47$ | 映射为综合指数 $I_i = 50 + 15\,\theta_i$ |
| $\alpha_b$ | 榜单截距 | $-1.50 \sim +0.81$ | 吸收参评对手池强弱偏移（强对手池 $\alpha_b < 0$，计算 $y_{ib}-\alpha_b$ 自动补分） |
| $\beta_b$ | 榜单区分度（斜率） | $0.64 \sim 1.20$ | 刻画该榜与综合主因子的共变强度；单榜名义权重正比于 $\beta_b^2$ |
| $r_{ib}$ | 拟合残差 $y_{ib}-(\alpha_b+\beta_b\theta_i)$ | $-3.08 \sim +5.16$ | 实际发挥相对全局预期的偏离，交由 Huber 损失判断是否降权 |

低 $\beta_b$ 通常说明该榜衡量的是与通用推理偏正交的垂直能力（例如法律代理 `Harvey LAB v1.1` 的 $\beta = 0.64$，而 `ARC-AGI-2` 的 $\beta = 1.11$）。下图左为这两张榜的拟合直线对比，右为全部 55 榜参评均值与学得截距 $\alpha_b$ 的显著负相关（$r = -0.67$）。

![ARC-AGI-2 与 Harvey LAB 拟合对比及 55 榜对手池均值与截距散点图](AI-Benchmarks-Ranking/fig-irt-alpha.png)

以仅 6 款顶级模型参评的 **`AutomationBench`**（$\bar{\theta}_b = +1.10$）为例，截距纠偏的效果一目了然：

| 参评模型（AutomationBench） | 全局 $\theta_i$ | 原始分 | 标准化 $y_{ib}$ | 截距 $\alpha_b$ | 纠偏后 $y_{ib}-\alpha_b$ | 预测 $\hat{y}_{ib}$ | 残差 $r_{ib}$ |
| :--- | :-: | :-: | :-: | :-: | :-: | :-: | :-: |
| Gemini 4 Neon | +1.47 | 56.3% | +0.68 | -1.50 | **+2.18** | +0.03 | +0.64 |
| Gemini 4 Carbon | +1.33 | 53.9% | +0.30 | -1.50 | **+1.80** | -0.12 | +0.42 |
| GPT-6.2 Astra | +0.97 | 52.4% | +0.07 | -1.50 | **+1.57** | -0.49 | +0.56 |
| **Claude Fable 5.2** | +1.39 | 51.5% | **-0.07** | -1.50 | **+1.43** | -0.06 | -0.01 |
| **Claude Opus 5.5** | +0.96 | 42.5% | **-1.45** | -1.50 | **+0.05** | -0.50 | -0.95 |
| GPT-6.2 Sol | +0.51 | 41.2% | -1.64 | -1.50 | **-0.14** | -0.97 | -0.67 |

`Claude Fable 5.2` 的 51.5% 略低于 6 强中位数 51.9%（$y = -0.07$），`Claude Opus 5.5` 的 42.5% 更是落到 $y = -1.45$；但模型学出强对手池负截距 $\alpha_b = -1.50$ 后，两者的纠偏分 $y - \alpha_b$ 分别回到 `+1.43` 与 `+0.05`，把高手局拉高的基准线补偿了回来。

### Huber 稳健损失与离群压制

普通最小二乘（L2）的影响函数 $\psi(r) = r$ 无界，单个极端异常格即可大幅拉偏结果。改用 **Huber 损失**可在正常区间保留最小二乘效率，并对超阈值残差转为线性惩罚：

$$
\rho_{\delta_H}(r) = \begin{cases} \frac{1}{2}r^2, & |r| \le \delta_H \\ \delta_H\!\left(|r| - \frac{1}{2}\delta_H\right), & |r| > \delta_H \end{cases}
\qquad\Longrightarrow\qquad
w_H(r) = \frac{\rho'_{\delta_H}(r)}{r} = \min\!\left(1,\; \frac{\delta_H}{|r|}\right)
$$

拐点取标准值 $\delta_H = 1.345$（正态误差下保持 95% 渐近效率）。全库 557 个实测格中，**92.1% 满权参与（$w_H = 1$）**，仅 44 格触发柔和降权。

![平方损失与 Huber 损失对比及 IRLS 动态权重落点图](AI-Benchmarks-Ranking/fig-huber-robust.png)

全库残差绝对值最大的 6 个单元格如下：

| 模型 | Benchmark | 原始成绩 | 标准化 $y$ | 预测 $\hat{y}$ | 残差 $r$ | 权重 $w_H$ |
| :--- | :--- | :-: | :-: | :-: | :-: | :-: |
| Grok 4.7 | FORTRESS（风险↓） | 6.3% | +3.17 | -1.99 | **+5.16** | **0.261** |
| GLM-5.3 | AA-LCR (Ext) | 76.8% | +1.47 | -1.93 | **+3.39** | **0.396** |
| Claude Opus 5.5 | FORTRESS（风险↓） | 5.8% | +3.36 | +0.21 | **+3.15** | **0.427** |
| Claude Fable 5.2 | Harvey LAB v1.1 | 5.0% | -1.93 | +1.15 | **-3.08** | **0.437** |
| GPT-6.2 Sol | 致知逻辑榜 (2026-12) | 72.2% | +3.95 | +1.12 | **+2.83** | **0.475** |
| Muse Wonder | PostTrainBench v1.2 | 24.2% | -2.82 | -0.33 | **-2.49** | **0.541** |

这张表直观展示了 Huber 正在拦截的两类极端情况：

- **显著高于全局预期的单榜尖峰**：`Grok 4.7` 在安全榜 `FORTRESS` 风险低至 `6.3%`（残差 `+5.16`），`GLM-5.3` 全局排末位却在长文 `AA-LCR` 拿到 `76.8%`（残差 `+3.39`），`Claude Opus 5.5` 在 `FORTRESS` 与 `GPT-6.2 Sol` 在 `致知逻辑榜` 同理，Huber 将其权重压低至 `0.26–0.48`，防止单点长板过度拉高综合分。
- **垂直领域正交或单榜偏科导致的负残差**：`Claude Fable 5.2` 全局高居第 2，在法律代理 `Harvey LAB v1.1` 上却仅得 `5.0%`（残差 `-3.08`）；`Muse Wonder` 在 `PostTrainBench v1.2`（`-2.49`）亦然，Huber 将其降权至 `0.44–0.54`，避免单个薄弱项过度拖累全局评估。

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

由 $\theta_i$ 的更新式可见，单榜对模型 $i$ 给出的能力推算为 $(y_{ib}-\alpha_b)/\beta_b$，其在加权平均中的名义权重正比于 $\beta_b^2$。主基准取 $\kappa = 20$ 与硬边界 $\beta_b \in [0.60, 1.25]$，最终将 55 榜的名义权重约束在 **`0.86%–3.04%`（3.53 倍跨度）**；迭代约 50 轮收敛至浮点精度，固定运行 90 轮。核心实现如下：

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
| **主基准（$\kappa=20$ · Huber）** | 55 / 17 | 3.53× | 1.0000 | — |
| 放宽先验 $\kappa=6,\;\beta\in[0.25,1.50]$ | 55 / 17 | 18.00× | 0.9975 | 仅 Sol↑Wonder Full |
| 紧缩先验 $\kappa=35,\;\beta\in[0.72,1.18]$ | 55 / 17 | 2.22× | 0.9902 | 仅并列内 Opus↑Astra、M4/Qwen4↑Kimi |
| 固定等权 $\beta \equiv 1$ | 55 / 17 | 1.00× | 0.9877 | 仅并列内微调（=4 与 =9 组） |
| **+1 模型：加入 `Claude Sonnet 5.5`** | 55 / **18** | 3.74× | **0.9951** | Carbon↑Fable、Sol↑Wonder Full |
| **−1 模型：逐一剔除 17 款（重跑 ≥4）** | 52–55 / **16** | ~3.5× | 0.982–1.000 | 删 MiniMax M4 / Qwen4 / Grok / Step 5 均 0 互换 |
| 门槛提至 $\ge 6/17$ | 46 / 17 | 3.54× | 0.9877 | 仅并列内微调（=4 与 =9 组） |
| 门槛提至 $\ge 8/17$ | 38 / 17 | 3.29× | 0.9853 | 并列内微调；DeepSeek↑HY4 |
| 剔除复合指数（AAII + Vals） | 53 / 17 | 3.44× | 0.9951 | 并列内 Qwen4↑M4；尾部 GLM↑Step 5 |
| **剔除全部 9 项 Vals AI 榜** | **46 / 17** | **2.68×** | **1.0000** | **0 互换** |
| 剔除中文私榜（致知逻辑榜） | 54 / 17 | 3.29× | 0.9779 | 并列内微调与低覆盖 Step 5 上移 |
| **关闭 Huber（普通 L2 回归）** | 55 / 17 | 4.21× | 0.9877 | 并列内微调；尾部 GLM↑Step 5 |

### 先验权重强度 κ

下图左展示了四档设定下 55 张榜的名义权重分布，右展示了全池 17 款模型相对主基准的得分偏移：

![先验权重分布与模型得分偏移对比](AI-Benchmarks-Ranking/fig-bias-kappa.png)

- **紧缩至 $\kappa = 35$（2.22 倍跨度）**：17 款模型全部变动仅局限在 `=4` 与 `=9` 两组并列内部（$\rho = 0.9902$），全池最大分差仅 ±0.4 分。
- **放宽至 $\kappa = 6$（18.0 倍跨度）**：少数高权重榜开始放大局部偏移（`Tencent HY4` +1.4、`GLM-5.3` -1.2、`Muse Wonder Full` -1.0、`MiMo-V2.6-Pro` -0.9），引发 `GPT-6.2 Sol` 微超 `Muse Wonder Full`，权重分布过于陡峭。
- **固定等权 $\beta \equiv 1$**：17 款模型的全部互换同样仅发生在 `=4` 与 `=9` 并列组内部（$\rho = 0.9877$），但放弃了对核心推理榜与正交垂直榜的区分度。

### 模型池增删

单因子模型依赖每张榜内部的相对位置与全池归一化，因此检验模型池增减单个模型对既有座次的扰动：

![加入 Claude Sonnet 5.5 偏移与逐一剔除 17 款模型最大分差](AI-Benchmarks-Ranking/fig-bias-pool.png)

**+1 高覆盖模型（`Claude Sonnet 5.5`）**：特意选取覆盖高达 **46/55 榜** 的高密度次旗舰 `Claude Sonnet 5.5` 做压力测试（其中 `Chartography v1.1` 同采用系统卡带工具成绩 `90.2%`）。加入后 `Claude Sonnet 5.5` 落于 **第 7/18 位（`57.6`）**，介于 `Muse Wonder Full` 与 `GPT-6.2 Sol` 之间；原有 17 款模型相关度达 **$\rho = 0.9951$**，同尺重定标后最大分差为 **±1.89 分**（左图），仅在原本极为接近的两对模型间出现微幅顺位交替（`Carbon ↑ Fable`、`Sol ↑ Wonder Full`）。

**−1 模型**：17 组逐一剔除，并重新执行 $\ge 4$ 款覆盖门槛：

- 删去 `MiniMax M4`、`Qwen4-Max`、`Grok 4.7` 或 `Step 5` 中任意一款，剩余 16 款顺位 **0 互换（$\rho = 1.0000$）**；删去低覆盖的 `Step 5` 时全池最大分差仅 **0.52 分**。
- 删去 `Claude Fable 5.2`、`Gemini 4 Carbon`、`GPT-6.2 Astra`、`Claude Opus 5.5`、`Muse Wonder Full`、`Kimi K3.1 Pro`、`Tencent HY4` 或 `GLM-5.3`（共 8 组），变动全部局限在原有 3 组统计并列内部。
- 仅余 5 组出现轻微跨组邻位交替（`Carbon / Fable`、`Sol / Wonder Full`、`MiMo / Grok` 或 `GLM / Step 5`），全池 17 组剔除的秩相关始终维持在 **`0.982–1.000`**。

### 榜单构成敏感性

将四项常见的题库构成变动并排对照：

| 模型（主要变动） | 主基准（55 榜） | 门槛 ≥6/17（46 榜） | 门槛 ≥8/17（38 榜） | 去复合指数（53 榜） | 去全部 Vals（46 榜） | 去致知私榜（54 榜） |
| :--- | :-: | :-: | :-: | :-: | :-: | :-: |
| Gemini 4 Carbon | 69.9 | 68.7（-1.2） | 68.0（-1.9） | 69.8（-0.1） | 69.1（-0.8） | 69.5（-0.4） |
| Muse Wonder Full | 59.3 | 58.8（-0.5） | 62.8（+3.5） | 59.9（+0.6） | 62.1（+2.8） | 59.3（0.0） |
| GPT-6.2 Sol | 57.6 | 58.2（+0.6） | 58.0（+0.4） | 57.4（-0.2） | 58.5（+0.9） | **56.3（-1.3）** |
| Kimi K3.1 Pro | 48.4 | 47.6（-0.8） | 46.7（-1.7） | 48.5（+0.1） | 50.0（+1.6） | 47.6（-0.8） |
| MiniMax M4 | 48.2 | 48.2（0.0） | 46.9（-1.3） | 48.3（+0.1） | **49.5（+1.3）** | 49.3（+1.1） |
| Qwen4-Max | 48.0 | 48.4（+0.4） | 48.6（+0.6） | 48.3（+0.3） | 47.3（-0.7） | 48.3（+0.3） |
| Tencent HY4 / DeepSeek V4.1 | 38.5 / 36.6 | 38.6 / 37.3 | 37.4 / 39.1 | 39.1 / 36.8 | 40.5 / 36.0 | 37.2 / 34.9 |
| MiMo / Step 5 / GLM-5.3 | 30.5 / 28.3 / 27.9 | 30.0 / 28.3 / 26.1 | 29.9 / 27.4 / 25.7 | 31.2 / 26.7 / 27.7 | 29.3 / 29.1 / 26.1 | 29.3 / **34.9** / 27.0 |

1. **提高入选门槛（≥ 6/17 或 ≥ 8/17）**：`≥ 6/17`（46 榜）全部变动局限在 `=4` 与 `=9` 并列组内部（$\rho = 0.9877$）；提至 `≥ 8/17`（38 榜）会删掉 17 张前沿核心榜（含 `GPQA Diamond`、`OSWorld v2.1`、`SWE-bench Verified`、`HealthBench Pro`、`ProgramBench`、`AutomationBench`、`MultiChallenge` 等），导致中后段 `DeepSeek` 微超 `HY4`（$\rho = 0.9853$）。在 $\kappa = 20$ 已压制小榜方差的前提下，保留 ≥ 4/17 的榜单覆盖更完整。
2. **剔除复合综合指数（`AA Intelligence Index` + `Vals Index`）**：两者合计仅占 3.30% 权重，移除后仅 `=9` 组内微调与尾部低覆盖 `Step 5` 回落 1.6 分（$\rho = 0.9951$），其余 16 款最大分差仅 0.7 分，未造成重复计分扭曲。
3. **剔除全部 9 项 Vals AI 托管／自建榜（共占 13.90% 权重）**：考虑到 Vals AI 对外商业授权同分布私有验证集且在职业域占比达 4/9，专设整组消融检验。结果剩余 46 榜的 17 款模型顺位 **0 互换（$\rho = 1.0000$）**；其中 Vals 覆盖占比超过一半的 `MiniMax M4` 剔除后反而小升 **+1.3 分**（`48.2 → 49.5`），说明 Vals 评测集群并未人为抬高其综合名次。
4. **剔除高权重中文私榜（`致知逻辑榜`）**：该榜名义权重 3.04% 居全库首位，移除后常规覆盖模型分差均在 ±1.7 分以内；唯有仅覆盖 7 榜的 `Step 5`（+6.6）受单榜权重占比影响而大幅抬升，再次说明低覆盖模型的点估计需结合置信区间解读。
