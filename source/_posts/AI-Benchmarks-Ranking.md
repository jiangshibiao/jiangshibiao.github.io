---
categories: Study
cover: ../post_images/AI-Benchmarks-Ranking.jpg
date: 2026-11-30 10:30:00
description: 基于 55 项公开评测构建 16 款主流前沿大模型综合能力排名，详述 Huber-IRT 聚合算法与多组敏感性实验。
tags: [Review, LLM, Statistics]
title: 大模型通用能力排名
updated: 2026-11-30
---

本文基于[《大模型 Benchmark 图鉴》](https://jiangshibiao.github.io/AI-Benchmarks/)中覆盖度较高的 55 项公开评测，汇总出一份 16 款主流前沿模型的综合能力排名，并介绍背后的聚合算法与偏差实验。

将几十张彼此独立的评测汇总为单一分数，主要面临四个统计与数据层面的难点：

1. **量纲与方向不统一**：原始指标混杂着百分比、Elo、美元收益，以及越低越好的安全风险分。
2. **高缺测带来的对手池偏差**：16 款模型 × 55 项评测里约 40% 的单元格空缺；不同榜单参评模型强弱不一，直接对已测项求平均会让只打“高手局”的模型吃亏。
3. **单榜离群值**：受环境故障、格式不兼容或极端偏科影响，个别单元格会出现大幅偏离模型常规水准的异常分。
4. **权重难以人工设定**：不同榜单与通用能力的相关度差异很大，手拍权重缺乏客观依据。

下文采用**带先验收缩的稳健单因子模型（Huber-IRT）**逐一处理这些问题。

## 总体结果

汇总覆盖 16 款前沿旗舰正式主版本（含 11/30 发布的 `Step 5` 正式版）与 55 项公开评测（共 532/880 个实测格）。综合指数按全池均值 50、标准差 15 映射；黑色横线为 1,000 次榜级重采样的 95% 区间；相邻模型在重采样中反超比例达到 40% 时合并为蓝底并列。右侧八列对应图鉴前八章，括号内为「实测榜数/该领域总榜数」，各列在有观测的模型内独立定标。

![16 款主流前沿大模型综合能力总览与八大领域分布](AI-Benchmarks-Ranking/frontier-overview-v1-dashboard.png)

作为外部参照，附上同期 [Artificial Analysis Intelligence Index](https://artificialanalysis.ai/evaluations/artificial-analysis-intelligence-index) 的综合评分分布：

![Artificial Analysis Intelligence Index 同期综合评分分布](AI-Benchmarks-Ranking/aa-intelligence-index.png)

下方是参与图 1 计算的全部 55 项评测原始成绩矩阵。左侧并排给出厂商采用度星级、算法学得的名义权重与区分度 $\beta$；双排格表示官方榜与技术报告存在非舍入差异，上排为最终入算值。

![全部 55 项 Benchmark 原始成绩全景矩阵](AI-Benchmarks-Ranking/frontier-overview-v2-heatmap.png)

---

## 数据范围与口径约定

**模型与榜单范围**：16 款模型均取正式主版本（11/30 正式发布的 `Step 5` 按官网与 AA 同步收录 6 项同协议实测：`AA Intelligence Index 40.4`、`AA-Briefcase 1479`、`DeepSWE v1.1 74.8%`、`ExploitGym 19.91%`、`Terminal-Bench-Science 22.9%`、`Terminal-Bench 4.1 44.4%`，排除协议不同的 `FrontierCode-AA`、`AutomationBench-AA`、`GDP.pdf All-Pass`、`CritPt Hard` 与仅 AA 口径的 `HLE-Diamond`）。榜单来自[图鉴](https://jiangshibiao.github.io/AI-Benchmarks/)前八章（第 9 章机器人相关的暂不列入）：对应出 63 个现役公开主榜后，凡在 16 款模型中覆盖 **至少 4 款** 的全部纳入，共 **55 项评测**。

**官方榜与技术报告的取舍**：为保证每张榜单内部所有模型对齐到同一套评测器、框架与实时快照，采用**官方主榜优先**原则：

- **官方主榜已有成绩时一律取官方主榜**：避免将跨评测器或跨时间快照的报告数字混入同一张表（例如 Google 模型卡在 `Terminal-Bench 4.1` 与 `HLE-Diamond` 上引用的是 Artificial Analysis 评测结果，`Vals Index` 为发布日快照，与 `tbench.ai`、`lastexam.ai` 及当前 `vals.ai` 官网主榜存在系统性偏差；同类情形下的 `Vals Index` Carbon、`Harvey LAB` Grok 与 `HLE-Diamond` Kimi 亦统一取官方主榜值，图 2 双排格同时保留报告值供对照）。
- **官方主榜缺测时，仅纳入同协议报告成绩**：剔除存在题集、硬件、裁判或外推估算差异的条目（如 `PostTrainBench` H20 异构硬件与不同裁判自测、`AutomationBench` 600 题公开子集、致知逻辑榜估算行、`GPQA Diamond` 跨 Few-shot／Zero-shot 评测、以及 `GDP.pdf` 与 `BioMysteryBench` 子集成绩）。
- **两处补充说明**：`SWE-Marathon v1.1` 官方榜对 Kimi K3、Opus 5.5、GLM-5.3 使用 `Claude Code`，故纳入 Kimi K3.1 Pro 官方报告中同协议的 `51.7%`；`Chartography` 的 Surge 官网主榜尚未收录 Kimi K3.1 Pro 与 DeepSeek-V4.1-Flash-1017，主表一并纳入两者报告中处于相近分数段的带工具成绩（`90.2%`、`83.0%`）。此外，`PRBench` 官网（Legal）目前对多数模型采用 `xhigh` 档位而 `Claude Fable 5.2` 仅收录 `high` 档位（`48.97%`），读表时需留意这一官方档位差异。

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
| $\theta_i$ | 模型综合潜能力 | $-1.60 \sim +1.49$ | 映射为综合指数 $I_i = 50 + 15\,\theta_i$ |
| $\alpha_b$ | 榜单截距 | $-1.48 \sim +1.10$ | 吸收参评对手池强弱偏移（强对手池 $\alpha_b < 0$，计算 $y_{ib}-\alpha_b$ 自动补分） |
| $\beta_b$ | 榜单区分度（斜率） | $0.63 \sim 1.14$ | 刻画该榜与综合主因子的共变强度；单榜名义权重正比于 $\beta_b^2$ |
| $r_{ib}$ | 拟合残差 $y_{ib}-(\alpha_b+\beta_b\theta_i)$ | $-7.47 \sim +5.18$ | 实际发挥相对全局预期的偏离，交由 Huber 损失判断是否降权 |

低 $\beta_b$ 通常说明该榜衡量的是与通用推理偏正交的垂直能力（例如法律代理 `Harvey LAB v1.1` 的 $\beta = 0.63$，而 `ARC-AGI-2` 的 $\beta = 1.12$）。下图左为这两张榜的拟合直线对比，右为全部 55 榜参评均值与学得截距 $\alpha_b$ 的显著负相关（$r = -0.66$）。

![ARC-AGI-2 与 Harvey LAB 拟合对比及 55 榜对手池均值与截距散点图](AI-Benchmarks-Ranking/fig-irt-alpha.png)

以仅 4 款强模型参评的 **`MultiChallenge`**（$\bar{\theta}_b = +1.00$）为例，截距纠偏的效果一目了然：

| 参评模型（MultiChallenge） | 全局 $\theta_i$ | 原始分 | 标准化 $y_{ib}$ | 截距 $\alpha_b$ | 纠偏后 $y_{ib}-\alpha_b$ | 预测 $\hat{y}_{ib}$ | 残差 $r_{ib}$ |
| :--- | :-: | :-: | :-: | :-: | :-: | :-: | :-: |
| Gemini 4 Carbon | +1.29 | 85.9% | +1.38 | -0.85 | **+2.23** | +0.47 | +0.91 |
| Claude Fable 5.2 | +1.38 | 80.4% | +0.55 | -0.85 | **+1.40** | +0.56 | -0.01 |
| **GPT-6.2 Astra** | +0.96 | 73.2% | **-0.55** | -0.85 | **+0.30** | +0.13 | -0.67 |
| GPT-6.2 Sol | +0.35 | 72.0% | -0.73 | -0.85 | **+0.12** | -0.49 | -0.24 |

`GPT-6.2 Astra` 的 73.2% 低于 4 强中位数 76.8%（$y = -0.55$），但模型学出负截距 $\alpha_b = -0.85$ 后，$y - \alpha_b = +0.30$，将高手局拉高的基准线补偿了回来。

### Huber 稳健损失与离群压制

普通最小二乘（L2）的影响函数 $\psi(r) = r$ 无界，单个极端异常格即可大幅拉偏结果。改用 **Huber 损失**可在正常区间保留最小二乘效率，并对超阈值残差转为线性惩罚：

$$
\rho_{\delta_H}(r) = \begin{cases} \frac{1}{2}r^2, & |r| \le \delta_H \\ \delta_H\!\left(|r| - \frac{1}{2}\delta_H\right), & |r| > \delta_H \end{cases}
\qquad\Longrightarrow\qquad
w_H(r) = \frac{\rho'_{\delta_H}(r)}{r} = \min\!\left(1,\; \frac{\delta_H}{|r|}\right)
$$

拐点取标准值 $\delta_H = 1.345$（正态误差下保持 95% 渐近效率）。全库 532 个实测格中，**91.7% 满权参与（$w_H = 1$）**，仅 44 格触发柔和降权。

![平方损失与 Huber 损失对比及 IRLS 动态权重落点图](AI-Benchmarks-Ranking/fig-huber-robust.png)

全库残差绝对值最大的 6 个单元格如下：

| 模型 | Benchmark | 原始成绩 | 标准化 $y$ | 预测 $\hat{y}$ | 残差 $r$ | 权重 $w_H$ |
| :--- | :--- | :-: | :-: | :-: | :-: | :-: |
| Muse Wonder | OSWorld v2.1 | 72.6%* | -7.08 | +0.39 | **-7.47** | **0.180** |
| Grok 4.7 | FORTRESS（风险↓） | 6.3% | +3.17 | -2.01 | **+5.18** | **0.260** |
| GLM-5.3 | AA-LCR (Ext) | 76.8% | +1.47 | -2.04 | **+3.51** | **0.383** |
| Claude Fable 5.2 | Harvey LAB v1.1 | 5.0% | -1.94 | +1.17 | **-3.11** | **0.432** |
| Claude Opus 5.5 | FORTRESS（风险↓） | 5.8% | +3.36 | +0.27 | **+3.09** | **0.435** |
| GPT-6.2 Sol | 致知逻辑榜 | 74.4% | +4.02 | +0.97 | **+3.04** | **0.442** |

这张表直观展示了 Huber 正在拦截的三类极端情况：

- **小榜分布过窄导致的负向极值**：`OSWorld v2.1` 仅 5 款模型参评，前四名紧贴在 `78.4%–81.8%` 之间，IQR 极小，把 `Muse Wonder` 的 `72.6%` 放大成 $y = -7.08$、残差 $r = -7.47$；Huber 将其权重压到 `0.180`，避免单格数值爆炸拖垮整款模型。
- **显著高于全局预期的单榜尖峰**：`Grok 4.7` 在安全榜 `FORTRESS` 风险低至 `6.3%`（残差 `+5.18`），`GLM-5.3` 全局排末位却在长文 `AA-LCR` 拿到 `76.8%`（残差 `+3.51`），`Claude Opus 5.5` 在 `FORTRESS`、`GPT-6.2 Sol` 在 `致知逻辑榜` 同理，Huber 将其权重降至 `0.26–0.44`，防止单点长板过度拉高综合分。
- **垂直领域正交导致的负残差**：`Claude Fable 5.2` 全局高居第 2，在法律代理 `Harvey LAB v1.1` 上却仅得 `5.0%`（残差 `-3.11`），Huber 将其降权至 `0.432`——结合该榜本身较低的斜率 $\beta = 0.63$，将其影响控制在合理范围内。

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

由 $\theta_i$ 的更新式可见，单榜对模型 $i$ 给出的能力推算为 $(y_{ib}-\alpha_b)/\beta_b$，其在加权平均中的名义权重正比于 $\beta_b^2$。主基准取 $\kappa = 20$ 与硬边界 $\beta_b \in [0.60, 1.25]$，最终将 55 榜的名义权重约束在 **`0.86%–2.79%`（3.24 倍跨度）**；迭代约 50 轮收敛至浮点精度，固定运行 90 轮。核心实现如下：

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

### 交叉验证（LOOCV）与并列判定（Bootstrap）

为了检验这套排名对“未见过的新榜”有多大预测力，我们做了 55 折留一榜交叉验证（LOOCV）：每次完整藏起 1 张榜，仅用其余 54 张榜拟合出综合能力，再去预测被藏起那张榜上的模型胜负。汇总全部 55 折结果：

- **整体胜负预测准确率 77.74%**：在全部 2,659 对非平局模型中判对 2,067 对；单榜平均 Spearman 秩相关 $\rho = 0.668$；按 $p_{ij}=\sigma(1.6(\theta_i-\theta_j))$ 换算胜率后，概率对数损失 $\text{Log-Loss} = 0.5101$（越低越准）。综合分能较稳地抓住跨榜单的主体强弱格局。
- **紧邻名次在单榜上波动明显**：如果只看排名紧挨着的两款模型，领先方在未知新榜上的实际胜率只有 **55.0%**（若按该留出榜参评模型取相邻对，则为 **59.6%**）。仅凭零点几分把极近的模型硬拆出先后并不可靠。

因此最终榜单引入**榜级 Bootstrap 并列机制**：固定随机种子，从 55 张榜中有放回重抽 55 张并重拟合，重复 1,000 次。每个模型在 1,000 次结果里的 2.5%–97.5% 分位即图 1 的 95% 区间；按点估计从高到低依次检查，若当前模型反超**当前并列组首**的比例 $\ge 40\%$（领先方胜率不超过 60%），即合并为统计并列，并按标准竞赛排名（并列占位，如两人并列第 4 则下一位为第 6）编号 1–16。最终 16 款模型合并出 4 组并列（`#4 Opus 5.5 = Astra` 反超率 45.3%、`#9 Qwen4-Max = Kimi K3.1 Pro` 42.2%、`#12 Tencent HY4 = Step 5` 43.3%、`#14 Grok 4.7 = MiMo-V2.6-Pro` 51.8%）；榜首 `Gemini 4 Neon (72.3)` 与 `Claude Fable 5.2 (70.7)` 差距为 1.6 分（Fable 反超率 28.5%，低于 40% 并列线但处于较接近区间）。

---

## 偏差与敏感性实验

下表汇总四类核心对照实验——权重先验 $\kappa$、模型池增删、榜单构成以及异常值鲁棒性消融（全精度 $\theta$ 计算与主基准的 Spearman 秩相关 $\rho$）：

| 实验场景 | 榜数 / 模型数 | 权重跨度 | LOOCV 胜率 | Log-Loss ↓ | 全精度 $\rho$ | 点估计顺位互换 |
| :--- | :-: | :-: | :-: | :-: | :-: | :--- |
| **主基准（$\kappa=20$ · Huber）** | 55 / 16 | 3.24× | 77.74% | 0.5101 | 1.0000 | — |
| 放宽先验 $\kappa=6,\;\beta\in[0.25,1.50]$ | 55 / 16 | 19.12× | 77.85% | 0.5133 | 0.9941 | Sol↑Wonder Full；并列内微调 |
| 紧缩先验 $\kappa=35,\;\beta\in[0.72,1.18]$ | 55 / 16 | 2.05× | 77.81% | 0.5093 | 0.9971 | 仅并列内 MiMo↑Grok |
| 固定等权 $\beta \equiv 1$ | 55 / 16 | 1.00× | 77.92% | 0.5085 | 0.9971 | 仅并列内 MiMo↑Grok |
| **+1 模型：加入 `Claude Sonnet 5.5`** | 55 / **17** | 3.79× | — | — | **0.9941** | Carbon↑Fable；并列内 Kimi↑Qwen |
| **−1 模型：逐一剔除 16 款（重跑 ≥4）** | 52–55 / **15** | ~3.2× | — | — | 0.982–1.000 | 13/16 为 0 互换或并列内微调 |
| 门槛提至 $\ge 6/16$ | 45 / 16 | 3.02× | 78.44% | 0.5016 | 1.0000 | **0 互换** |
| 门槛提至 $\ge 8/16$ | 37 / 16 | 2.96× | 78.29% | 0.5094 | 0.9971 | 仅并列内 Step 5↑HY4 |
| 剔除复合指数（AAII + Vals） | 53 / 16 | 3.19× | 76.34% | 0.5344 | 0.9971 | 仅并列内 MiMo↑Grok |
| 剔除中文私榜（致知逻辑榜） | 54 / 16 | 3.13× | 77.80% | 0.5101 | 1.0000 | **0 互换** |
| **关闭 Huber（普通 L2 回归）** | 55 / 16 | 3.81× | 77.17% | 0.5145 | 0.9971 | 仅并列内微调（但 Muse Wonder 跌 3.6 分并入三方并列） |

### 先验权重强度 κ

下图左展示了四档设定下 55 张榜的名义权重分布，右展示了主要模型相对主基准的得分偏移：

![先验权重分布与模型得分偏移对比](AI-Benchmarks-Ranking/fig-bias-kappa.png)

- **紧缩至 $\kappa = 35$（2.05 倍跨度）**：16 款模型仅在并列第 14 组内 `MiMo` 微超 `Grok`（$\rho = 0.9971$），各模型分差几乎贴零（最大仅 `GPT-6.2 Sol` -0.6 分）。
- **放宽至 $\kappa = 6$（19.1 倍跨度）**：少数高权重榜开始主导局部排序，使 `GPT-6.2 Sol`（+1.5）反超低覆盖的 `Muse Wonder Full`（-1.3），同时 Log-Loss 恶化至 `0.5133`，出现轻度过拟合。
- **固定等权 $\beta \equiv 1$**：点估计顺位同样仅在并列第 14 组内微调（$\rho = 0.9971$），但放弃了对核心推理榜与正交垂直榜的区分度，且重采样并列组由 4 组缩为 3 组。

### 模型池增删

单因子模型依赖每张榜内部的相对位置与全池归一化，因此检验模型池增减单个模型对既有座次的扰动：

![加入 Claude Sonnet 5.5 偏移与逐一剔除 16 款模型最大分差](AI-Benchmarks-Ranking/fig-bias-pool.png)

**+1 高覆盖模型（`Claude Sonnet 5.5`）**：特意选取并非新发布低覆盖样本、而是覆盖高达 **45/55 榜** 的高密度次旗舰 `Claude Sonnet 5.5` 做压力测试（排除 `Chartography` 无工具自报以保持协议一致）。加入后 `Claude Sonnet 5.5` 落于 **第 6/17 位（`57.1`）**，与 `Muse Wonder Full` 相当、略高于 `GPT-6.2 Sol`；原有 16 款模型的相关度仍高达 **$\rho = 0.9941$**，同尺重定标后最大分差为 **±1.35 分**（左图），仅引起极近的 `Carbon ↑ Fable` 与原并列组内 `Kimi ↑ Qwen` 两处小幅顺位交替，整体格局稳固。

**−1 模型**：16 组逐一剔除，并重新执行 $\ge 4$ 款覆盖门槛：

- 删去 `Gemini 4 Neon` 或 `Claude Fable 5.2` 中任意一款，剩余 15 款顺位 **0 互换（$\rho = 1.0000$）**。
- 删去其余 **11 款**（包括新纳入的 `Step 5`，删去它最大仅 0.50 分偏移、$\rho = 0.9964$），变动全部局限在原有 4 组统计并列内部。
- 仅删去 **3 款高覆盖锚点模型**时出现跨组互换：删去全库最高覆盖的 `Claude Opus 5.5`（53/55）引发 `Fable ↑ Neon`；删 `Grok 4.7`（47/55）引发 `HY4/Step 5 ↑ DeepSeek`；删 `MiMo-V2.6-Pro` 引发 `Grok ↑ Step 5`。可见真正起稳定器作用的是跨段位的高覆盖锚点模型，而新加入低覆盖模型（如 `Step 5`）对既有座次几乎零扰动。

### 榜单构成敏感性

将三个常见的题库构成变动并排对照：

| 模型（主要变动） | 主基准（55 榜） | 门槛 ≥6/16（45 榜） | 门槛 ≥8/16（37 榜） | 去复合指数（53 榜） | 去致知私榜（54 榜） |
| :--- | :-: | :-: | :-: | :-: | :-: |
| Gemini 4 Carbon | 69.4 | 67.9（-1.5） | 66.9（-2.5） | 69.4（0.0） | 69.6（+0.2） |
| Muse Wonder Full | 57.1 | 58.1（+1.0） | 60.6（+3.5） | 57.4（+0.3） | 57.2（+0.1） |
| GPT-6.2 Sol | 55.3 | 55.3（0.0） | 54.4（-0.9） | 54.9（-0.4） | **53.9（-1.4）** |
| Qwen4 / Kimi K3.1 | 47.8 / 47.5 | 48.2 / 46.2 | 48.2 / 45.4 | 48.1 / 47.6 | 48.5 / 47.2 |
| DeepSeek V4.1 | 38.0 | 39.7（+1.7） | 40.1（+2.1） | 38.3（+0.3） | 37.9（-0.1） |
| HY4 / Step 5 | 36.2 / 34.9 | 35.5 / 34.6 | 35.2 / 36.1 | 36.5 / 33.8 | 36.0 / 34.7 |

1. **提高入选门槛（≥ 6/16 或 ≥ 8/16）**：`≥ 6/16`（45 榜）与主基准甚至达到 **0 互换（$\rho = 1.0000$）**，`≥ 8/16`（37 榜）也仅在并列第 12 组内微调（$\rho = 0.9971$），但会剔除 `GPQA Diamond`、`OSWorld v2.1`、`SWE-bench Verified`、`HealthBench Pro`、`ProgramBench`、`τ³-Banking` 等前沿核心榜；在 $\kappa = 20$ 已压制小榜方差的前提下，保留 ≥ 4/16 的榜单覆盖更完整。
2. **剔除复合综合指数（`AA Intelligence Index` + `Vals Index`）**：两者合计仅占 3.22% 权重，移除后仅并列第 14 组内 `MiMo` 微超 `Grok`（$\rho = 0.9971$）；仅低覆盖且依赖 AA 指数的 `Step 5` 小幅回落 1.1 分，其余 15 款最大分差仅 0.6 分，未造成重复计分扭曲。
3. **剔除高权重中文私榜（`致知逻辑榜`）**：该榜名义权重 2.68% 居全库第 2，移除后 16 款模型顺位 **0 互换（$\rho = 1.0000$）**，仅 `GPT-6.2 Sol` 回落 1.4 分（仍稳居第 7），其余模型分差全在 ±0.8 分以内。

### 异常值鲁棒性消融（关闭 Huber）

冻结全部 55 榜输入与 $\kappa = 20$，仅令 $\delta_H = \infty$（所有 532 格等权 $w_H \equiv 1$，退化为带先验收缩的普通 L2 回归），结果如下：

![关闭 Huber 损失后的 16 模型得分偏移与 55 折 LOOCV 对比](AI-Benchmarks-Ranking/fig-bias-huber.png)

- **单格极值大幅扭曲分数与梯队**：失去 Huber 限幅后，前文提到的 `OSWorld v2.1` 单格负残差（$r = -7.47$）不再被压缩，直接把 `Muse Wonder` 拉低 **3.6 分**（`51.6 → 48.0`），与 `Kimi K3.1 Pro`（47.8）、`Qwen4-Max`（47.7）挤成三方并列；同时 `Muse Wonder Full`（+1.3）、`Claude Opus 5.5`（+1.0）、`Tencent HY4`（+1.0）等单榜尖峰也失去抑制而偏移。
- **泛化指标全面退化**：如右图所示，关闭 Huber 后 55 折留一榜交叉验证在四项指标上全部变差——全对胜率由 `77.74%` 降至 **`77.17%`**，榜内相邻对由 `59.62%` 降至 **`58.56%`**，全 16 相邻对由 `54.95%` 降至 **`53.56%`**，Log-Loss 由 `0.5101` 恶化至 **`0.5145`**。这直接验证了 Huber 稳健损失在真实非理想评测矩阵中的必要性。
