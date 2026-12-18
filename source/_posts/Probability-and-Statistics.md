---
categories: Math
cover: https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/covers/Probability-and-Statistics.jpg
date: 2023-09-03 23:46:36
description: 系统整理概率论与数理统计的核心框架：公理化定义、常见分布、统计三大分布、概率不等式、大数定律、中心极限定理与参数估计。
tags: [Digest, Probability]
title: 概率论和数理统计
updated: 2026-12-16
---

本文将对概率论和数理统计的经典知识点做一个简要的总结和归纳。

相关传送门：[线性代数复习](/Review-of-Linear-Algebra/)，[趣题摘记-概率和期望](/Interesting-Problems-Probability/)，[复数的宇宙](/Universe-of-Complex/)。

## 概率相关的定义

#### 概率空间与基本公式

现代概率论建立在柯尔莫哥洛夫公理化体系之上，由 **概率空间** $(\Omega, \mathcal{F}, P)$ 描述：$\Omega$ 为样本空间，$\mathcal{F}$ 为事件域（$\sigma$-代数），概率测度 $P: \mathcal{F} \to [0, 1]$ 满足非负性、规范性 $P(\Omega) = 1$ 与可列可加性（两两互斥事件 $A_i$ 满足 $P(\bigcup_i A_i) = \sum_i P(A_i)$）。

+ **条件概率**：当 $P(B) > 0$ 时，定义 $P(A \mid B) = \frac{P(AB)}{P(B)}$。若 $P(AB) = P(A)P(B)$，称事件 $A, B$ **相互独立**。
+ **全概率公式与贝叶斯公式**：设 $\{B_i\}$ 为样本空间 $\Omega$ 的一个完备划分（两两互斥且并集为 $\Omega$），则：
$$
P(A) = \sum_{i} P(B_i)P(A \mid B_i), \qquad P(B_k \mid A) = \frac{P(B_k)P(A \mid B_k)}{\sum_{i} P(B_i)P(A \mid B_i)}
$$

#### 随机变量与数字特征

**随机变量** $X: \Omega \to \mathbb{R}$ 将样本点映射为实数，由累积分布函数 $F_X(x) = P(X \le x)$ 唯一刻画；离散情形对应概率质量函数 $p_X(x) = P(X = x)$，连续情形对应概率密度函数 $f_X(x) = F_X'(x)$。

+ **数学期望** $\mathbb{E}[X]$：具有无条件线性性 $\mathbb{E}[aX + bY] = a\mathbb{E}[X] + b\mathbb{E}[Y]$（**不要求 $X, Y$ 独立**）。
+ **方差** $\mathbb{D}[X]$（或 $\text{Var}(X)$）：刻画随机变量偏离期望的离散程度：
  $$
  \mathbb{D}[X] = \mathbb{E}\!\left[(X - \mathbb{E}[X])^2\right] = \mathbb{E}[X^2] - (\mathbb{E}[X])^2
  $$
+ **协方差与相关系数**：衡量两随机变量的线性相关程度：
  $$
  \text{Cov}(X, Y) = \mathbb{E}[XY] - \mathbb{E}[X]\mathbb{E}[Y], \qquad \rho_{XY} = \frac{\text{Cov}(X, Y)}{\sqrt{\mathbb{D}[X]\mathbb{D}[Y]}} \in [-1, 1]
  $$
  由展开式可知 $\mathbb{D}[X + Y] = \mathbb{D}[X] + \mathbb{D}[Y] + 2\,\text{Cov}(X, Y)$。注意：**独立 $\implies \text{Cov}(X, Y) = 0$（不相关）**，但逆命题一般不成立（二元正态分布是重要特例，不相关等价于独立）。
+ **条件期望与全期望/全方差公式**：
  $$
  \mathbb{E}[X] = \mathbb{E}\big[\mathbb{E}[X \mid Y]\big], \qquad \mathbb{D}[X] = \mathbb{E}\big[\mathbb{D}[X \mid Y]\big] + \mathbb{D}\big[\mathbb{E}[X \mid Y]\big]
  $$
+ **矩母函数与特征函数**：定义 $M_X(t) = \mathbb{E}[e^{tX}]$（在 $0$ 的邻域存在时）和特征函数 $\varphi_X(t) = \mathbb{E}[e^{itX}]$（总存在，本质即概率密度函数的傅里叶变换，见 [《复数的宇宙》](/Universe-of-Complex/)）。二者将独立随机变量之和的密度卷积直接转化为函数乘积：
  $$
  X \perp Y \implies \varphi_{X+Y}(t) = \varphi_X(t)\,\varphi_Y(t)
  $$
  这也是证明正态分布可加性与中心极限定理的标准工具。

#### 常见分布速查

| 分布 | 记号 | 概率分布（PMF / PDF） | 期望 $\mathbb{E}[X]$ | 方差 $\mathbb{D}[X]$ | 核心特征 |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **二项分布** | $B(n, p)$ | $\binom{n}{k}p^k(1-p)^{n-k}$ | $np$ | $np(1-p)$ | $n$ 次独立伯努利试验成功次数 |
| **泊松分布** | $P(\lambda)$ | $\frac{\lambda^k}{k!}e^{-\lambda}$ | $\lambda$ | $\lambda$ | $n\to\infty, np=\lambda$ 时二项分布极限；独立可加 |
| **几何分布** | $\text{Geom}(p)$ | $(1-p)^{k-1}p\ (k \ge 1)$ | $\frac{1}{p}$ | $\frac{1-p}{p^2}$ | 首次成功所需试验次数；离散无记忆性 |
| **均匀分布** | $U(a, b)$ | $\frac{1}{b-a}\ (a \le x \le b)$ | $\frac{a+b}{2}$ | $\frac{(b-a)^2}{12}$ | 区间内等可能 |
| **指数分布** | $\text{Exp}(\lambda)$ | $\lambda e^{-\lambda x}\ (x \ge 0)$ | $\frac{1}{\lambda}$ | $\frac{1}{\lambda^2}$ | 泊松过程相邻事件间隔；连续无记忆性 |
| **正态分布** | $N(\mu, \sigma^2)$ | $\frac{1}{\sqrt{2\pi}\sigma}\exp\!\left(-\frac{(x-\mu)^2}{2\sigma^2}\right)$ | $\mu$ | $\sigma^2$ | 线性变换与独立求和仍服从正态分布 |

## 统计三大分布

在数理统计中，设样本 $X_1, X_2, \dots, X_n \stackrel{\text{i.i.d.}}{\sim} N(\mu, \sigma^2)$。定义样本均值 $\overline{X} = \frac{1}{n}\sum_{i=1}^n X_i$ 与样本方差：
$$
S^2 = \frac{1}{n-1}\sum_{i=1}^{n}(X_i - \overline{X})^2
$$
为什么样本方差分母是 $n-1$ 而非 $n$？利用恒等式 $\sum_{i=1}^n (X_i - \overline{X})^2 = \sum_{i=1}^n (X_i - \mu)^2 - n(\overline{X} - \mu)^2$ 两边取期望：
$$
\mathbb{E}\!\left[\sum_{i=1}^n (X_i - \overline{X})^2\right] = n\sigma^2 - n \cdot \frac{\sigma^2}{n} = (n-1)\sigma^2
$$
因为估算 $\overline{X}$ 消耗了 $1$ 个自由度，除以 $n-1$ 才使得 $\mathbb{E}[S^2] = \sigma^2$（无偏估计）。围绕正态总体的抽样分布，衍生出数理统计中著名的 **三大分布**：

#### 卡方分布（χ² 分布）

设 $Z_1, Z_2, \dots, Z_n \stackrel{\text{i.i.d.}}{\sim} N(0, 1)$，则它们的平方和服从自由度为 $n$ 的卡方分布：
$$
Y = \sum_{i=1}^{n} Z_i^2 \sim \chi^2(n)
$$
+ **数字特征**：由 $\mathbb{E}[Z_i^2] = 1$、$\mathbb{E}[Z_i^4] = 3$ 易得 $\mathbb{E}[Y] = n$，$\mathbb{D}[Y] = 2n$。
+ **可加性**：若 $Y_1 \sim \chi^2(n_1)$ 与 $Y_2 \sim \chi^2(n_2)$ 独立，则 $Y_1 + Y_2 \sim \chi^2(n_1 + n_2)$。
+ **核心抽样定理（Cochran 定理）**：对于正态样本 $X_1, \dots, X_n \stackrel{\text{i.i.d.}}{\sim} N(\mu, \sigma^2)$，样本均值 $\overline{X}$ 与样本方差 $S^2$ **相互独立**，且：
  $$
  \frac{(n-1)S^2}{\sigma^2} \sim \chi^2(n-1)
  $$
  这构成了对总体方差 $\sigma^2$ 做区间估计与假设检验的基石。

#### t 分布（学生分布）

设 $Z \sim N(0, 1)$，$Y \sim \chi^2(n)$，且 $Z$ 与 $Y$ 相互独立，则随机变量：
$$
T = \frac{Z}{\sqrt{Y / n}} \sim t(n)
$$
+ **形态特征**：密度函数关于 $0$ 对称，相比标准正态分布具有更厚的尾部（反映了估计方差带来的额外不确定性）；当自由度 $n \to \infty$ 时，由大数定律 $Y/n \overset{P}{\longrightarrow} 1$，$t(n)$ 渐近收敛于 $N(0, 1)$。
+ **核心用途**：当总体方差 $\sigma^2$ 未知时，无法直接构造 $Z = \frac{\overline{X}-\mu}{\sigma/\sqrt{n}}$；利用 Cochran 定理中 $\overline{X} \perp S^2$，将 $\frac{\overline{X}-\mu}{\sigma/\sqrt{n}} \sim N(0,1)$ 与 $\frac{(n-1)S^2}{\sigma^2} \sim \chi^2(n-1)$ 代入定义，未知参数 $\sigma$ 恰好约去：
  $$
  \frac{\overline{X} - \mu}{S / \sqrt{n}} \sim t(n - 1)
  $$
  这是小样本均值区间估计与 $t$-检验的直接依据。

#### F 分布

设 $U \sim \chi^2(n_1)$，$V \sim \chi^2(n_2)$，且 $U$ 与 $V$ 相互独立，则随机变量：
$$
F = \frac{U / n_1}{V / n_2} \sim F(n_1, n_2)
$$
+ **基本性质**：倒数对称性 $F \sim F(n_1, n_2) \iff \frac{1}{F} \sim F(n_2, n_1)$；与 $t$ 分布的联系：$T \sim t(n) \implies T^2 \sim F(1, n)$。
+ **核心用途**：比较两个独立正态总体的方差比 $\frac{S_1^2 / \sigma_1^2}{S_2^2 / \sigma_2^2} \sim F(n_1 - 1, n_2 - 1)$，以及方差分析（ANOVA）中检验多组均值是否存在显著差异。

## 基础不等式

**马尔科夫不等式 Markov inequality**：对于非负随机变量 $X$ 和定值 $a > 0$：
$$
P(X \ge a) \le \frac{\mu}{a}
$$
证明：对 $X$ 的概率密度函数积分即可（$\mathbb{E}[X] = \int_0^\infty x f(x)dx \ge \int_a^\infty a f(x)dx = a P(X \ge a)$）。

**切比雪夫不等式 Chebyshev Inequality**：假设随机变量 $X$ 总体均值为 $\mu$，总体方差为 $\sigma^2$：
$$
P(|X-\mu| \ge c) \le \frac{\sigma^2}{c^2}
$$
证明：取 $X'=(X-\mu)^2,a'=c^2$ 代入马尔科夫不等式即得证。

取 $c=k\sigma$ 立得推论：
$$
P(|X-\mu| \ge k\sigma) \le \frac{1}{k^2}
$$
相比于马尔科夫不等式，切比雪夫不等式额外利用了方差的信息，得到了更准确的界。

**琴生不等式 Jensen's Inequality**：若 $\varphi(x)$ 为凸函数（二阶可导时即 $\varphi''(x) \ge 0$），则：
$$
\varphi\big(\mathbb{E}[X]\big) \le \mathbb{E}\big[\varphi(X)\big]
$$
证明：在 $\mu = \mathbb{E}[X]$ 处取 $\varphi$ 的切线 $L(x) = \varphi(\mu) + \varphi'(\mu)(x - \mu)$，由凸性恒有 $\varphi(x) \ge L(x)$，两边取期望即得。直接推论：取 $\varphi(t) = -\ln t$，立得信息论中 **KL 散度非负性** $D_{\text{KL}}(P \| Q) = \mathbb{E}_{x\sim P}\!\left[-\ln\frac{Q(x)}{P(x)}\right] \ge -\ln\mathbb{E}_{x\sim P}\!\left[\frac{Q(x)}{P(x)}\right] = 0$。

**切尔诺夫界与霍夫丁不等式 Chernoff & Hoeffding Bound**：切比雪夫不等式给出的尾部概率仅按多项式 $O(1/k^2)$ 衰减；若随机变量具有矩母函数，对任意 $t > 0$ 将 $e^{tX}$ 代入马尔科夫不等式即得 **切尔诺夫界**：
$$
P(X \ge a) = P(e^{tX} \ge e^{ta}) \le \inf_{t > 0} \frac{\mathbb{E}[e^{tX}]}{e^{ta}}
$$
将其用于独立有界随机变量 $X_i \in [a_i, b_i]$ 之和，可导出机器学习与随机算法中最常用的 **霍夫丁不等式**（指数级尾部衰减）：
$$
P\left(\overline{X}_n - \mathbb{E}[\overline{X}_n] \ge \varepsilon\right) \le \exp\!\left(-\frac{2n^2\varepsilon^2}{\sum_{i=1}^n (b_i - a_i)^2}\right)
$$

## 大数定律

| 大数定理         | 条件                                      | 效果                     |
| ---------------- | ----------------------------------------- | ------------------------ |
| 弱大数定律       | 期望存在（定义）                          | 样本均值依概率收敛于期望 |
| 强大数定律       | 期望存在（定义）                          | 样本均值几乎必然收敛于期望 |
| 马尔科夫大数定律 | 期望存在，和的方差是关于 $n^2$ 的无穷小量 | 样本均值依概率收敛于期望 |
| 切比雪夫大数定律 | 期望存在，两两不相关且方差有共同上界      | 样本均值依概率收敛于期望 |
| 辛钦大数定律     | 期望存在，独立同分布                      | 样本均值依概率收敛于期望 |

定义 $\{X_1,X_2,\dots,X_n\}$ 是随机变量序列。若 $\mathbb E(X)$ 存在则记为 $\mu$，如果 $\mathbb D(X)$ 存在则记为 $\sigma^2$。

**弱大数定律 weak law of large numbers**：若 $\{X_n\}$ 的数学期望存在，则样本均值 $\overline X_n$ 依概率收敛于 $\mu$，记作 $\overline X_n \overset{P}{\longrightarrow} \mu$。即：
$$
\forall\varepsilon>0: \lim_{n\rightarrow\infty}P\left\{ \left| \overline X_n-\mu \right| < \varepsilon \right\} = 1
$$
**强大数定律 strong law of large numbers**：若 $\{X_n\}$ 的数学期望存在，则样本均值 $\overline X_n$ 几乎必然趋向于 $\mu$。即：
$$
P\left\{ \lim_{n\rightarrow\infty} \overline X_n=\mu \right\} =1
$$
需要注意的是，（强弱）大数定律的表达式是 $P=1$，即允许极少数测度为零的离群点；强大数定律要求几乎每条样本轨道最终稳定收敛，弱大数定律只要求当 $n$ 增大时偏离 $\mu$ 的概率趋于 $0$（强推弱，弱不推强）。

**马尔科夫大数定律**：若 $\{X_n\}$ 满足以下性质，则其服从弱大数定律。
$$
\lim_{n\to\infty}\frac1{n^2}\mathbb D\left(\sum_{i=1}^nX_i\right)=0
$$

**切比雪夫大数定律**：若 $\{X_n\}$ 独立且方差有共同的上界，则其服从弱大数定律。

证明：因为 $\{X_n\}$ 独立，将马尔科夫大数定律的方差项各自拆开并替换成上界 $C$ 即可得证。

**辛钦大数定律 Khinchin's Law of Large numbers**：若 $\{X_n\}$ 独立同分布且数学期望存在（无需方差存在），则其服从弱大数定律。

**中心极限定理 Central Limit Theorem**：若 $\{X_1,X_2,\dots,X_n\}$ 是独立同分布的随机变量序列，且 $\mathbb E(X)=\mu$，$\mathbb D(X)=\sigma^2>0$，则 $n$ 足够大时 $\overline X_n$ 近似服从正态分布 $N\left(\mu,\frac{\sigma^2}n\right)$，即
$$
\lim_{n\to\infty}P\left(\frac{\overline X_n-\mu}{\sigma/\sqrt n}<a\right)=\Phi(a)=\int_{-\infty}^a\frac1{\sqrt{2\pi}}e^{-t^2/2}dt
$$
上述定理全称是林德伯格-勒维 Lindeberg-Levy 中心极限定理，是最常见的中心极限定理。此外还有：

+ 棣莫弗-拉普拉斯 De Moivre-Laplace 中心极限定理（二项分布中心极限定理），讨论了二项分布特例。
+ 林德伯格-费勒 Lindeberg-Feller 中心极限定理，不再要求独立同分布，是一个条件较弱的中心极限定理。
+ 李雅普诺夫 Lyapunov 中心极限定理，是林德伯格中心极限定理的强化版本（或者说是推论）。

## 参数估计与假设检验

#### 点估计：MLE、MAP 与 Cramér–Rao 下界

设样本 $x_1, \dots, x_n$ 独立抽自含未知参数 $\theta$ 的分布 $p(x; \theta)$：

+ **极大似然估计（MLE）**：寻找使当前样本出现概率最大的参数，通常转为对数似然求和：
  $$
  \hat{\theta}_{\text{MLE}} = \arg\max_{\theta} \sum_{i=1}^{n} \ln p(x_i; \theta)
  $$
+ **最大后验估计（MAP）**：在贝叶斯框架下为 $\theta$ 引入先验分布 $p(\theta)$，最大化后验概率 $p(\theta \mid x_1, \dots, x_n) \propto p(\theta)\prod_i p(x_i \mid \theta)$：
  $$
  \hat{\theta}_{\text{MAP}} = \arg\max_{\theta} \left(\sum_{i=1}^{n} \ln p(x_i \mid \theta) + \ln p(\theta)\right)
  $$
  例如当先验取高斯分布 $N(0, \tau^2)$ 时，$\ln p(\theta)$ 对应 $L_2$ 正则项；取拉普拉斯先验时对应 $L_1$ 正则项。
+ **估计量的评价与 Cramér–Rao 下界**：常用无偏性（$\mathbb{E}[\hat{\theta}] = \theta$）、一致性（$\hat{\theta}_n \overset{P}{\longrightarrow} \theta$）与有效性（方差最小）衡量。对任意无偏估计量 $\hat{\theta}$，其方差受限于 **费雪信息量**（Fisher Information）的倒数：
  $$
  \mathbb{D}[\hat{\theta}] \ge \frac{1}{I_n(\theta)}, \qquad I_n(\theta) = \mathbb{E}\!\left[\left(\frac{\partial}{\partial \theta}\ln L(\theta)\right)^2\right] = -\mathbb{E}\!\left[\frac{\partial^2}{\partial \theta^2}\ln L(\theta)\right]
  $$

#### 假设检验与 p-value

在零假设 $H_0$ 与备择假设 $H_1$ 之间做统计决策时，存在两类错误：
+ **第一类错误（弃真，$\alpha$）**：$H_0$ 实际为真却错误地拒绝了 $H_0$，控制其上限即显著性水平 $\alpha$；
+ **第二类错误（取伪，$\beta$）**：$H_0$ 实际为假却未能拒绝 $H_0$，$1 - \beta$ 称为检验功效（Power）。

**$p$-value 的严格定义**：在 **零假设 $H_0$ 成立** 的前提下，观测到当前样本统计量或更极端情况的概率。注意 $p$-value 刻画的是 $P(\text{数据或更极端} \mid H_0)$，而**不是** $P(H_0\text{ 为真} \mid \text{数据})$；当 $p < \alpha$ 时，表明在 $H_0$ 下当前观测属于小概率事件，从而在显著性水平 $\alpha$ 下拒绝 $H_0$。
