---
categories: AI
cover: https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/covers/AI-proves.jpg
date: 2026-10-27 21:51:06
description: 本文将收集主要由 AI 完成的数学和计算机科学领域的命题证明。
series: 前沿 AI 与大模型
tags: [Review, LLM, Formal]
title: AI 证明时刻
updated: 2026-12-25
---

这篇小结按时间倒序记录 AI 参与的数学研究和形式化验证，包括背景、具体结果和社区讨论。

<a id="golden-library-2026"></a>

## 2026-12-23｜大规模形式化数学库

> **背景**：当 AI 开始以百万行级规模批量产出 Lean 4 证明时，一个新的瓶颈浮出水面——Lean 内核只能保证“证明步骤相对于形式化陈述无误”，却无法保证形式化定义与定理陈述本身忠实还原了原文献的数学含义（若转译时悄悄弱化结论或引入退化条件，内核同样会通过）。围绕如何规模化构建可信的形式化数学底座，Anthropic 与 Google DeepMind 在 12 月走出了两条不同路线。

- **Anthropic × David Jordan（量子拓扑“黄金库”）**：爱丁堡大学量子拓扑学家 David Jordan 联合 Anthropic 工程师发布[介绍文章](https://www.anthropic.com/research/tools-for-a-golden-library)与开源仓库 [`formal-math-library/quantum-topology`](https://github.com/formal-math-library/quantum-topology)，用 Claude 智能体集群产出 356,343 个 Lean 4 文件、约 7,700 万行代码，覆盖纽结与辫群、三/四维流形、量子群、张量范畴、拓扑场论与拓扑相等量子拓扑核心内容。全库收录 421 个数学地标（pinnacles）与 1,819 条已证结果（其中 380 个地标完整获证，含仓库表述下的特征零几何 Langlands 等价与协边假设；34 个含未证猜想；5 处 Lean 暴露出原文献解读冲突）。这套工程还给出了一套可迁移的多智能体质保流水线：`cataloger` 不看 Lean 定义仅依文献编写内核级测试，`author` 开证后锁定定理陈述与定义以防偷换前提，`referee` 结合语义回读与植入错误反测测试套件本身，`conductor` 按依赖链最低保真度调度推进，并辅以 `balloonist` 与 `bridger` 清理膨胀引理和重复定义。
- **Google DeepMind（Formal Papers）**：12 月初在 GitHub 悄然开源 [`google-deepmind/formal-papers`](https://github.com/google-deepmind/formal-papers)（Apache 2.0，共 43 个仓库），由 Gemini 4 在无人类审稿介入下将 27,939 篇数学与计算机科学论文批量译为无 `sorry` 的 Lean 4 代码，依托共享基础库 `PaperLib` 与可随上游补齐而自动消解的 `@[megatheorem]` 私有公理占位。DeepMind 在 README 中明确提醒“Expect Mistakes”：尽管全部证明均通过 Lean 内核，但约 4%（1,109 篇）被标为“Refuted Key Results”的条目大多源于 AI 转译陈述时的偏差或旧版预印本差异，而非原论文出错——恰好从另一侧印证了陈述保真度审计的必要性。

<a id="bsd-rank-2026"></a>

## 2026-12-19｜BSD 秩猜想与 Tate–Shafarevich 群有限性

> **背景**：给定一条定义在有理数域 $\mathbb Q$ 上的椭圆曲线 $E$（形如 $y^2=x^3+ax+b$），它的全体有理点构成有限生成阿贝尔群 $E(\mathbb Q)\cong \mathbb Z^r \oplus E(\mathbb Q)_{\mathrm{tors}}$，其中非负整数 $r$ 称为代数秩，刻画独立无穷阶有理点的维数；另一方面，统计曲线在各素数模下的点数可拼出其复解析 $L$ 函数 $L(E,s)$。**Birch and Swinnerton-Dyer（BSD）猜想**是 Clay 七大千禧年大奖难题之一，断言 $E(\mathbb Q)$ 的秩恰好等于 $L(E,s)$ 在中心点 $s=1$ 处的零点阶数（弱 BSD），并给出首项泰勒系数的精确公式（强 BSD，其中牵涉衡量局部-整体原则失效程度的 Tate–Shafarevich 群 $\mathrm{Ш}$）。此前，人类仅对解析秩 $\le 1$ 确立了弱 BSD 与 $\mathrm{Ш}$ 群有限性。

12 月 19 日，OpenAI 在 [`openai/math`](https://github.com/openai/math/blob/main/history.md) 公布第 386 组四篇论文与配套 Lean 4 形式化（范围说明见 [`lean/docs/386.md`](https://github.com/openai/math/blob/main/lean/docs/386.md)）：

- **$\mathbb Q$ 上椭圆曲线的弱 BSD（秩猜想）**（[*On the Birch and Swinnerton-Dyer Conjecture for elliptic curves over $\mathbb Q$*](https://github.com/openai/math/blob/main/preprints/On-the-Birch-and-Swinnerton-Dyer-Conjecture-for-elliptic-curves-over-Q-December-19-2026/paper.pdf)）：对 $\mathbb Q$ 上任意椭圆曲线 $E$，证明 $L(E,s)$ 存在亚纯延拓，且其在 $s=1$ 处的零点阶数等于 Mordell–Weil 秩 $\operatorname{rank}E(\mathbb Q)$。该工作解决的是 BSD 的秩部分，一般情形下的首项精确系数公式仍未确定（低 Selmer 余秩 $0,1$ 情形的完整公式见 10 月 7 日早期手稿）。
- **Tate–Shafarevich 群有限性**（[*Finiteness of Tate–Shafarevich groups of abelian varieties over number fields*](https://github.com/openai/math/blob/main/preprints/Finiteness-of-Tate-Shafarevich-groups-of-abelian-varieties-over-number-fields-December-19-2026/paper.pdf)）：证明任意数域上任意阿贝尔簇的 Tate–Shafarevich 群均为有限群，且对每个素数 $p$，$p$-主 Selmer 余秩等于 Mordell–Weil 秩。
- **椭圆曲线及其对称幂的黎曼猜想**（[*The Riemann hypothesis for elliptic curves over $\mathbb Q$ and their symmetric powers*](https://github.com/openai/math/blob/main/preprints/The-Riemann-hypothesis-for-elliptic-curves-over-Q-and-their-symmetric-powers-December-19-2026/paper.pdf)）：对 $\mathbb Q$ 上每条椭圆曲线，其完备 $L$ 函数的非平凡零点均位于临界线 $\operatorname{Re}(s)=1$（Lean 已形式化椭圆曲线本体作为秩证明的组成部分，高阶对称幂推广尚未纳入形式化）。
- **正特征除子 Tate 猜想与函数域完整 BSD**（[*The Tate conjecture for divisors in positive characteristic*](https://github.com/openai/math/blob/main/preprints/The-Tate-conjecture-for-divisors-in-positive-characteristic-December-19-2026/paper.pdf)）：证明有限域上至多二维光滑射影概形的除子 Tate 猜想，并据此推出全局函数域上任意阿贝尔簇的完整 BSD 公式（含首项系数）与 Tate–Shafarevich 群有限性（含特征 $p$ 的 $p$-主部分）。

12 月 20 日，MIT 数学家 Andrew Sutherland 在 [`math.mit.edu/~drew/openai-bsd/`](https://math.mit.edu/~drew/openai-bsd/) 公布了全套 19,775 个模块的独立导出与无网络沙箱重放结果：覆盖官方五项 challenge 及其从 BSD 证明中单独提取的椭圆曲线黎曼猜想共六项目标，48/48 项检查全部通过（`comparator`、双 `--compare` 及四套独立内核，仅依赖三条标准公理）。

<a id="beal-2026"></a>

## 2026-12-14｜Beal 猜想与费马大定理新证明

> **背景**：1993 年银行家 Andrew Beal 提出并悬赏百万美元求解的 **Beal 猜想**断言：若正整数 $x,y,z$ 与指数 $i,j,k\ge 3$ 满足 $x^i+y^j=z^k$，则 $x,y,z$ 必共享一个公共素因子。取 $i=j=k=n\ge 3$ 并约去公因子后，它直接退化为费马大定理（$x^n+y^n=z^n$ 无正整数解）。同期关注的 Erdős–Mollin–Walsh 猜想则断言不存在三个连续的“强大数”（每个素因子幂次均 $\ge 2$ 的正整数）。

12 月 14 日，OpenAI 在 [`openai/math`](https://github.com/openai/math/blob/main/history.md) 公布第 385 组四篇论文与配套 Lean 4 形式化（范围说明见 [`lean/docs/385.md`](https://github.com/openai/math/blob/main/lean/docs/385.md)），进一步扩展[算术张量几何](#transcendence-2026)工具：

- 证明 Beal 猜想（[*Beal’s conjecture and primes of order three*](https://github.com/openai/math/blob/main/preprints/Beals-conjecture-and-primes-of-order-three-December-14-2026/paper.pdf)），并由此一步推出费马大定理的新证明（独立于 Andrew Wiles 的椭圆曲线模性路线）；
- 解决 Erdős–Mollin–Walsh 猜想（[*The Erdős–Mollin–Walsh conjecture and gaps in powerful progressions*](https://github.com/openai/math/blob/main/preprints/The-Erdos-Mollin-Walsh-conjecture-and-gaps-in-powerful-progressions-December-14-2026/paper.pdf)），并给出正 Nagell–Ljunggren 方程与有理数域带符号 Catalan 方程等丢番图应用；另附两篇算术张量几何与谱高度不等式基础手稿。

配套 Lean 4 形式化覆盖 Beal 猜想与费马大定理（共 925 个模块、约 17.6 万行；官方范围文档说明，Lean 中的 Beal 证明走的是依赖大有限计算的路线，与第一篇预印本略有不同，其余三篇主结果尚未形式化）。12 月 15 日，Andrew Sutherland 在 [`math.mit.edu/~drew/beal/`](https://math.mit.edu/~drew/beal/) 于 192 核无网络隔离环境完成编译与全套内核检查，两项 challenge 均仅依赖标准公理全部通过（12 月 21 日 Sutherland 还以此发起了社区精简竞赛 [FLT Speedrun](https://andrewvsutherland2.github.io/FLTspeedrun/)）。

<a id="transcendence-2026"></a>

## 2026-12-12｜超越数论的若干证明

> **背景**：如果一个数不是任何非零有理系数多项式的根，就叫**超越数**（如 $e$ 与 $\pi$，早在 19 世纪末就已获证）。但进一步追问**多个著名常数之间是否存在隐藏的多项式关系**（即**代数无关性**），难度会陡增几个数量级：在此之前，数学家甚至无法证明 $e+\pi$ 与 $e\pi$ 都是无理数，更别说排除存在非零二元多项式 $P(e,\pi)=0$。同样，对于 $\zeta(s)=\sum_{n=1}^\infty n^{-s}$，欧拉早就算出所有偶数点值都是 $\pi$ 的幂的有理倍（如 $\zeta(2)=\pi^2/6$），但对奇数点值 $\zeta(3),\zeta(5),\dots$，人类不仅长期连 $\zeta(5)$ 是否无理都难证，更不知它们与 $\pi$ 之间是否暗藏代数关系。超越数论的核心价值，正是搞清数学与物理中反复出现的基本常数（指数、对数、$\zeta$ 值、各类积分“周期”）究竟哪些是真正独立的“原子”，还是同一几何对称性的不同投影。

12 月 12 日，OpenAI 在 [`openai/math`](https://github.com/openai/math/blob/main/history.md) 公布第 382 组八篇论文（范围说明见 [`lean/docs/382.md`](https://github.com/openai/math/blob/main/lean/docs/382.md)）。这套工作并非沿袭传统解析数论技巧，而是将 11 月 24 日原本用于攻克矩阵乘法下界的[欧氏张量谱几何](#matrix-mul-exact-2026)发展为**算术张量几何**（[*Arithmetic tensor geometry*](https://github.com/openai/math/blob/main/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf)），借同一套框架系统攻克了超越数论与算术几何的四组支柱猜想：

- **Schanuel 猜想与 $e,\pi$ 代数无关**（[*Schanuel’s conjecture*](https://github.com/openai/math/blob/main/preprints/Schanuels-conjecture-December-11-2026/paper.pdf)、[*The $p$-adic Schanuel conjecture*](https://github.com/openai/math/blob/main/preprints/The-p-adic-Schanuel-conjecture-December-11-2026/paper.pdf)）：1960 年代提出的 Schanuel 猜想是整个指数超越数论的“总钥匙”——若复数 $z_1,\dots,z_n$ 在 $\mathbb Q$ 上线性无关，则 $z_1,\dots,z_n,e^{z_1},\dots,e^{z_n}$ 这 $2n$ 个数中至少包含 $n$ 个代数无关的数。只需代入 $z_1=1,z_2=i\pi$（对应 $e^{z_1}=e,e^{z_2}=-1$），几行即可推出 **$e$ 与 $\pi$ 代数无关**（从而 $e+\pi,e\pi$ 均超越）。两篇论文在复数域与每个素数 $p$ 的 $p$-进指数收敛盘上分别给出证明，并一并推出复与 $p$-进**四指数猜想**以及代数数对数的代数无关性。
- **奇 $\zeta$ 值代数无关与多重 $\zeta$ 值（MZV）**（[*Algebraic independence of odd zeta values*](https://github.com/openai/math/blob/main/preprints/Algebraic-independence-of-odd-zeta-values-December-11-2026/paper.pdf)）：多重 $\zeta$ 值是 $\zeta(s)$ 的多变量推广，在量子场论高圈费曼图计算与代数几何中频繁现身，学界一直想知道它们的线性/代数关系是否存在“意外巧合”。论文证明 $\pi,\zeta(3),\zeta(5),\dots$ 在代数数域 $\overline{\mathbb Q}$ 上**两两及联合均无任何非平凡多项式关系**；同时证明仅用 $2,3$ 指标写出的多重 $\zeta$ 值即构成整个空间的一组基底（**Hoffman 基猜想**），且权为 $w$ 的子空间维数精确等于 $1/(1-t^2-t^3)$ 的展开系数（**Zagier 维数猜想**），彻底摸清了这类常数的“最小独立积木”。
- **Leopoldt 与 Gross–Kuz’min 猜想**（[*The conjectures of Leopoldt and Gross–Kuz’min*](https://github.com/openai/math/blob/main/preprints/The-conjectures-of-Leopoldt-and-Gross-Kuzmin-December-11-2026/paper.pdf)）：本质上是“无意外退化”原则在 $p$-进数世界里的体现——经典数域中一组彼此乘法独立的单位，换到按素数 $p$ 整除性度量的 $p$-进对数空间里是否仍保持线性无关（即 $p$-进调节子不退化）。这两项猜想直接控制 $p$-进 $L$ 函数的零点阶数与岩泽理论结构；论文对任意数域与任意素数给出证明。
- **周期的代数关系与 Mumford–Tate 猜想**（[*The Mumford–Tate conjecture for abelian varieties*](https://github.com/openai/math/blob/main/preprints/The-Mumford-Tate-conjecture-for-abelian-varieties-December-11-2026/paper.pdf)、[*Monodromy and algebraic relations among periods*](https://github.com/openai/math/blob/main/preprints/Monodromy-and-algebraic-relations-among-periods-December-11-2026/paper.pdf)、[*Adelic comparison for tensors and Hodge filtrations*](https://github.com/openai/math/blob/main/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf)）：像 $\pi=\int_{-1}^1\frac{\mathrm dx}{\sqrt{1-x^2}}$ 这样由代数函数积分得到的常数统称为**周期**；这三篇论文从几何对称性（Galois 群与单值性）出发，刻画周期之间的全部代数关系并证明阿贝尔簇的 Mumford–Tate 猜想（桥接复几何的 Hodge 对称与算术的 $\ell$-进 Galois 表示）。作为直接推论，光滑仿射曲线迭代积分生成的周期域中，所有实无理数的无理性指数都精确为 $2$（将 10 月 6 日单点 $\pi$ 的结论推广到整片周期域），并满足该域上的子空间定理。

目前 Lean 4 形式化已覆盖复/$p$-进 Schanuel、$e$ 与 $\pi$ 代数无关、四指数、奇 $\zeta$ 值、MZV、Leopoldt / Gross–Kuz’min 及周期逼近，尚未覆盖一般张量界、Hodge 滤过阿代尔比较、单值性周期定理与 Mumford–Tate 猜想。

12 月 12 日，MIT 数学家 Andrew Sutherland 在 [`schanuel/`](https://math.mit.edu/~drew/schanuel/)（约 141 万行、14 条定理）与 [`leopoldt/`](https://math.mit.edu/~drew/leopoldt/)（约 147 万行、24 条定理）执行无网络沙箱重编与多内核核查，已列出的全部核心 challenge 均通过离线构建与仅依赖三条标准公理的检验。

## 2026-12-12｜ABC 猜想获证

> **背景**：对正整数 $n$，记 $\operatorname{rad}(n)$ 为其所有**互异素因子的乘积**（例如 $16=2^4$ 只有素因子 $2$，故 $\operatorname{rad}(16)=2$）。如果两个互素正整数 $a,b$ 都由高次素数幂拼成（因此 $\operatorname{rad}(ab)$ 很小），它们的和 $c=a+b$ 往往无法再只由小素数的高次幂组成，必须冒出新的大素因子。**ABC 猜想**（1980 年代）把这种“加法与乘法（素因子分解）互相掣肘”的直觉量化为不等式：对任意 $\varepsilon>0$，存在常数 $K_\varepsilon$ 使所有互素正整数 $a+b=c$ 满足 $c\le K_\varepsilon\operatorname{rad}(abc)^{1+\varepsilon}$。它看似初等，威力却极大——三行就能推出大指数情形的费马大定理，还能把许多原本只知“整数解有限”（如 Faltings/Mordell 定理）的结论升级为**可算尽所有解的有效版本**。**Vojta 猜想**将其推广到高维代数簇上的高度不等式（统一涵盖 ABC、Roth、Mordell 与 Bombieri–Lang），**Zilber–Pink 猜想**则刻画了混合志村簇上“异常高维交集”的有限性。主流数学界此前认为三者均未获证。

12 月 12 日，OpenAI 在 [`openai/math`](https://github.com/openai/math/blob/main/history.md) 公布第 383 组三篇论文及配套 Lean 4 形式化（范围说明见 [`lean/docs/383.md`](https://github.com/openai/math/blob/main/lean/docs/383.md)），依托同批的[算术张量几何](#transcendence-2026)框架给出统一推进：

- **有效 ABC 猜想**（[*The abc conjecture*](https://github.com/openai/math/blob/main/preprints/The-abc-conjecture-December-11-2026/paper.pdf)）：对任意 $\varepsilon>0$ 给出显式常数 $c\le K_\varepsilon\operatorname{rad}(abc)^{1+\varepsilon}$ 及最优 $K_\varepsilon$ 的原始递归计算方法，并推广至任意数域与高维零和元组。
- **有效 Vojta 猜想与强 Bombieri–Lang 猜想**（[*Vojta’s conjecture and strong Bombieri–Lang*](https://github.com/openai/math/blob/main/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)）：对数域上光滑真整簇的有界次数点证明带可计算例外集的截断 Vojta 高度不等式，并推出一般型射影簇的 Lang 几何猜想及例外集外有理点有限性。
- **有效 Zilber–Pink 猜想**（[*Effective Zilber–Pink for mixed Shimura varieties*](https://github.com/openai/math/blob/main/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)）：对复混合志村簇给出可计算度数界，并在 $\overline{\mathbb Q}$ 上给出枚举最优子簇的算法。

**此前数日**（12 月 7 日），Anthropic 数学家 Levent Alpöge 在个人 X 账号发布[声明](https://x.com/__alpoge__/status/2130080183470411888)，称其与匿名合作者借助 Claude 亦获得了数域一致 ABC、有效 Roth、有效 Mordell 与 Vojta 等 41 条定理的证明，最初仅公开了 7,424 行以 `sorry` 占位的陈述（见 explainx.ai [核查梳理](https://explainx.ai/blog/levent-alpoge-abc-conjecture-vojta-claude-lean-statements-only-claimed-vs-verified-december-2026)）。12 月 12 日完整证明归档（14 个压缩包、15 个工程、逾 10 万模块）移交独立验证：Andrew Sutherland 于 12 月 16 日发布去混淆可读版（[`math.mit.edu/~drew/alpoge-anon-claude/`](https://math.mit.edu/~drew/alpoge-anon-claude/)、[`AndrewVSutherland/alpoge-anon-claude`](https://github.com/AndrewVSutherland/alpoge-anon-claude)）；12 月 18 日 Anthropic 的 Luke Sernau 又开源了大幅压缩的统一单树重写版 [`lsernau/abc-lean`](https://github.com/lsernau/abc-lean)（2,513 个模块、约 55.9 万行、287 条定理），Sutherland 于 12 月 20 日在 [`math.mit.edu/~drew/abc-lean/`](https://math.mit.edu/~drew/abc-lean/) 完成全套独立核查（并注明仓库中自定义 `src/Definitions` 与教科书定义的等价性尚未形式化证明）。

12 月 12–13 日，MIT 数学家 Andrew Sutherland 对 OpenAI 上述三组形式化完成了无网络沙箱重编与多内核核查：[`abc/`](https://math.mit.edu/~drew/abc/)（约 24.8 万行）中 `ClassicalABC`、`EffectiveABC`、`SharpHigherABC` 全部通过，`MinimalFourTermException` 因类型类辅助常数命名差异未过 `lake comparator`，但通过 `con-leche`、`con-ron`、`nanoda` 与 Lean 默认/偏执内核重放；[`vojta/`](https://math.mit.edu/~drew/vojta/)（约 37.5 万行）与 [`zilber-pink/`](https://math.mit.edu/~drew/zilber-pink/)（约 260.7 万行）存在同类 `lake comparator` 辅助常数比对报错，但分别通过 8 项与 5 项独立内核重放。

## 2026-12-07｜对称 q-稳定性猜想：[1/2, 9] 区间获证

> **背景**：在布尔函数分析与信息论中，给平衡布尔函数 $g:\{-1,1\}^n\to\{0,1\}$（$\mathbb E[g]=1/2$）施加 Bonami–Beckner 噪声算子 $T_\rho$ 后，度量输出分布离散程度的 $q$ 次对称稳定性 $\mathbb E[(T_\rho g)^q+(1-T_\rho g)^q]$ 究竟在哪些函数上取到极值？当 $q\to 1$ 时该问题退化为著名的平衡 Courtade–Kumar 互信息猜想。Lei Yu 提出**对称 $q$-稳定性猜想**：在 $q\in[1/2,9]$ 范围内，独裁者（仅依赖单个坐标）与反独裁者对所有相关系数 $\rho\in[-1,1]$ 恒为唯一极值函数（已知从 $q=10$ 起存在多数决函数反例）。

Google Research 的 Adel Javanmard、Vahab Mirrokni 与 David P. Woodruff 在大量 Gemini 4 模型与多智能体流水线辅助下，发表预印本 [*A Proof of the Symmetric $q$-Stability Conjecture for Boolean Functions on $[1/2,9]$*](https://arxiv.org/abs/2612.11578)（12 月 7 日初版、21 日修订）并开源 Lean 4 仓库 [`google-research/symmetric-q-stability-lean`](https://github.com/google-research/symmetric-q-stability-lean)。文章先在两端临界指数 $q=1/2$ 与 $q=9$ 上对全体 $\rho\in[-1,1]$ 证明精确不等式与独裁者唯一等号条件，再经区间插值一举解决整个 $[1/2,9]$ 区间的对称 $q$-稳定性猜想（同时导出平衡 Courtade–Kumar 不等式）。

形式化方面，仓库仅依赖 Lean 三条标准公理（无 `sorry`、`native_decide` 或自定义公理），把所有数值上界证书全部交由 Lean 内核直接检验：主证明代码约 142 个模块（13.8 万行），但连同机器生成的数值证书在内，完整发布树高达 **656,221 个 `.lean` 文件、约 17.8 亿行代码（未压缩 169.7 GiB）**，成为迄今最庞大的内核级形式化验证工程之一。

## 2026-12-07｜奇点解消：正特征情形获证

> **背景**：在解析几何与微积分里，多项式方程定义的曲线或曲面常会出现尖点、自交点等“病态”位置（例如 $y^2=x^3$ 在原点处无法定义切线），称为**奇点**。**奇点解消**（Resolution of Singularities）问的是：能否对任意含奇点的代数几何对象，通过有限次局部“爆破”（把奇点展开成所有切线方向组成的空间），在不改动其余光滑部分的前提下将其彻底“抚平”为光滑流形？在实数与复数域（特征零，即 $1+1+\cdots+1$ 永不为 $0$）上，广中平祐于 1964 年证明了肯定结论并获菲尔兹奖；但换到模素数 $p$ 算术对应的**正特征**世界后，诸如 $(x^p)'=px^{p-1}=0$ 这类导数退化会让经典微积分判别工具失效，一般维数的正特征奇点解消由此悬而未决逾 60 年。

普林斯顿高等研究院（IAS）数学家 Bhargav Bhatt 在个人[页面](https://www.math.ias.edu/~bhatt/resolutions/index.html)公开了一份匿名寄送的 Lean 证明归档（分卷打包，规模约 **450 万行**，见 [HN 讨论](https://news.ycombinator.com/item?id=50790089)），声称证明了正特征下的奇点解消。投稿人完全匿名。

## 2026-12-06｜Saari 四体猜想：等质量平面情形获证

> **背景**：Donald Saari 于 1969 年猜想：牛顿引力 $n$ 体问题中任何保持转动惯量恒定的运动必为刚体旋转（相对平衡）。三体情形由 Moeckel 于 2005 年解决，四体情形悬而未决 56 年。

伊利诺伊大学香槟分校（UIUC）研究者 Ayan Mitra 与 Phuong M. Cao 在[项目主页](https://saariproject.web.illinois.edu/)、预印本 [*Saari's conjecture for four equal masses in the plane*](https://arxiv.org/abs/2612.01111) 与开源仓库 [`am610/SAARI`](https://github.com/am610/SAARI) 中，给出了**四个等质量天体在平面无碰撞运动**情形下 Saari 猜想的证明与 Lean 4 形式化（[`EqualMassTheorem.lean`](https://github.com/am610/SAARI/blob/main/lean/Saari/EqualMassTheorem.lean)）。

人机分工上，Mitra 按构型变化自由度对可能轨道分组，借助 AI 智能体逐类排查违反牛顿定律的矛盾路线；Cao 指导 AI 智能体将完整论证译为 Lean 4 代码并由内核逐一验证。作者同期在另一份手稿中提出推广至一般不等质量四体的方案（部分经 Lean 检查，其余依赖 NCSA 数值计算验证），相关论文目前正处于同行评审阶段。

<a id="exotic-four-spheres-2026"></a>

## 2026-12-04｜四维光滑庞加莱猜想：怪异四维球反例

> **背景**：判断两个几何空间是否“相同”，数学里有两套标尺：**同胚**只要求能像橡皮泥一样连续捏成彼此（允许有折痕与尖角），而**微分同胚**还要求变换及其逆都无穷次可微（保证多元微积分与导数结构完全等价）。在 1、2、3 维，任何与球面同胚的空间都只有唯一一种光滑结构（三维即佩雷尔曼解决的庞加莱猜想）；而在 5 维及以上，Milnor 自 1956 年起发现存在大量“怪异球面”——拓扑上与标准球面无异，却无法光滑地变成它。唯独与物理时空同维的**四维**最诡异：拓扑版四维庞加莱猜想被 Freedman（1982）证明，**光滑版四维庞加莱猜想（SPC4）**——四维球面 $S^4$ 究竟存不存在“怪异光滑版本”——成为所有维数中最后一个悬而未决的堡垒。

OpenAI 在 [`openai/math`](https://github.com/openai/math/blob/main/history.md) 公布第 381 组六篇论文（范围说明见 [`lean/docs/381.md`](https://github.com/openai/math/blob/main/lean/docs/381.md)），从两条独立路线构造怪异四维球以反驳 SPC4：一条借助标架 **Khovanov 同调**与 skein lasagna 模（[*Exotic four-spheres detected by Khovanov homology*](https://github.com/openai/math/blob/main/preprints/Exotic-four-spheres-detected-by-Khovanov-homology-December-4-2026/paper.pdf)），另一条通过**非阿贝尔单极子**构造无穷多个怪异四维球（[*Polynomial monopole degrees and infinitely many exotic four-spheres*](https://github.com/openai/math/blob/main/preprints/Polynomial-monopole-degrees-and-infinitely-many-exotic-four-spheres-December-4-2026/paper.pdf)），同组还涵盖光滑打结二维球面、精确 Yamabe 不变量与连通和幺半群四篇手稿。配套 Lean 4 形式化（[`SmoothPoincare.lean`](https://github.com/openai/math/blob/main/lean/ComparatorChallenges/SmoothPoincare.lean)）以环面填充结合 $\mathrm{SU}(2)^4$ 非阿贝尔单极子计数直接否定 SPC4（12 月 12 日又增补对齐 Mathlib 表述的 [`SmoothPoincareClearing.lean`](https://github.com/openai/math/blob/main/lean/ComparatorChallenges/SmoothPoincareClearing.lean) 与 [`YamabeFamily.lean`](https://github.com/openai/math/blob/main/lean/ComparatorChallenges/YamabeFamily.lean)；Lean 维护者 Kim Morrison 则针对尚未形式化的 Khovanov–lasagna 路线发起了社区蓝图，见[博客](https://kim-em.github.io/blog/2026-12-5-the-smooth-4d-poincar-conjecture-is-apparently-false/)）。

12 月 7 日，UCLA 拓扑学家 Ciprian Manolescu 在 [`manolesc/ExoticFourSphere`](https://github.com/manolesc/ExoticFourSphere) 公开了由 Levent Alpöge 在 Anthropic 借助内部版 Claude 生成的 **第二份独立 Lean 4 反例证明**（6,421 模块、约 72.3 万行），同样走单极子路线但采用不同怪异球构造与规范群 $\mathrm{SU}(2)^2\times\mathrm{U}(1)^2$。

12 月 8 日，Andrew Sutherland 在 [`math.mit.edu/~drew/exotic4sphere/`](https://math.mit.edu/~drew/exotic4sphere/) 完成上述两份无共享代码证明（OpenAI 约 41.7 万行与 Anthropic 约 72.3 万行）的无网络沙箱重编、标准公理审计、`lake comparator` 与多内核（`leanchecker`、`lean4lean`、`nanoda`、`con-leche`、`con-ron`）全套核查，并仅基于 Mathlib 证明了双方不同陈述之间的等价性。低维拓扑专家对两套证明思想的人工审读仍在进行中。

## 2026-12-02｜椭圆曲线 256 位的安全危机与紧急迁移

> **背景**：256 位椭圆曲线（NIST P-256 及 Curve25519/Ed25519）是互联网 TLS 握手、SSH、Passkey、软件签名与证书链的主力，其 128 位安全强度依赖椭圆曲线离散对数问题（ECDLP）在经典计算下的困难性。

12 月初，围绕 AI 密码分析突破的负责任披露触发了罕见的政企联合应急响应：

- **12 月 2 日，美国 NSA 发布紧急迁移指引**：NSA 在[新闻稿](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/)与[技术指南](https://media.defense.gov/2026/Dec/01/2004039413/-1/-1/0/CSA_Immediate_Actions_Push_Toward_PQC.PDF)（同期 ONCD 与 CISA 联合发声）中披露，前沿 AI 公司已向美政府报告了**影响部分现用密码系统安全性的最新发现**，敦促国家安全系统立即加速转向 NIST 后量子密码标准（PQC，即 ML-KEM 与 ML-DSA）；指南在算法盘点清单中显式将 **P-384、P-521 之外的椭圆曲线、EdDSA 与配对密码**列为优先清理对象，并罕见放行 `X25519MLKEM768` 混合密钥交换以加速落地。
- **同日，九家美国科技巨头发表联合声明**：Amazon、Anthropic、Apple、Cloudflare、Google、Meta、Microsoft、OpenAI 与 Oracle 联合发布[声明](https://www.anthropic.com/news/joint-statement-post-quantum-cryptography)，强烈支持美政府立即加速迁移至 NIST PQC 标准的指导意见。随后 Cloudflare 将全面后量子化时间表由 2029 年大幅提前至 2027 年（[公告](https://blog.cloudflare.com/project-quantum-leap/)），Chrome 安全团队宣布计划自 2027 年 3 月起不再信任 P-256 CA 密钥，OpenSSH 亦将默认密钥从 Ed25519 切换至 P-384。
- **12 月 5–8 日，OpenAI 与 Anthropic 公开确认新弱点并收紧密码分析护栏**：12 月 5 日，两家公司发布[联合声明](https://www.anthropic.com/news/joint-statement-cryptography)，明确证实双方在测试未发布模型期间分别在**当前部署的密码体系底层数学中发现了固有弱点**（独立于下方 11 月 30 日公布的格密码理论论文，亦不影响 NIST PQC 标准），但表示“对公众不构成直接威胁”，正将自家系统迁移大幅提前至 2027 年上半年，并明确**限制访问、不公开发现方法（无公开论文）与确切时间线**（此前一日，OpenAI 研究员亦公开辟谣了社媒流传的“证明 $\mathsf P=\mathsf{BQP}$”传言，见 Aaronson [12 月 5 日博客](https://scottaaronson.blog/?p=10454)）。12 月 6 日，路透社[报道](https://www.reuters.com/world/us-nsa-weighing-restrictions-ai-powered-cryptography-work-2026-12-06/)称 NSA 正评估对 AI 驱动的密码分析研究施加管控；12 月 8 日，Anthropic [更新使用政策与网络护栏](https://claude.com/changelog/cyber-safeguards-cryptanalysis)，明文禁止利用 Claude 开发新的或改进的现网广泛部署密码破解方法。
- **12 月 6–9 日，配对曲线 BN254 预警与工程评估**：12 月 6 日，以太坊基金会发布[安全警告](https://blog.ethereum.org/2026/12/06/bn254-security-warning)，宣布常用于 Groth16 零知识证明合约（如 Tornado Cash、Railgun 等）的配对曲线 **BN254 应被视为不再安全**（使用 BLS12-381 的以太坊 L1 不受影响）。12 月 9 日，Raullen Chai 与范新新公开称其结合塔对称与稀疏线性代数优化，将 BN254 的经典 STNFS 一次性预计算难度估压至约 68 比特（建表后伪造任意 Groth16 证明降至约 52 比特），并在 NVIDIA B200 上实测攻破降参数配对曲线 [`MNT4-126`](https://ecdlp.live/curve/mnt4-126) 验证流程；该优化属传统 STNFS 工程推进且暂未公开论文，BN254 本身亦尚未在实网被攻破。
- **12 月 9 日，基于 ETH 张量收缩的首个经典亚指数 ECDLP 公开预印本**：波鸿鲁尔大学与马普安全与隐私研究所的 Eike Kiltz 等八位学者在 IACR ePrint 发布 [*A Subexponential Time Algorithm for Elliptic Curve Discrete Logarithm*](https://eprint.iacr.org/2026/3187)（3 日收稿、9 日上线），直接调用 OpenAI 10 月 26 日否定 ETH 的布尔张量网络收缩算法来加速指标演算中的关系搜索，在 $b$ 位素域椭圆曲线上给出期望时间 **$2^{O(b/(\log b)^{1/4})}$** 的经典离散对数算法，首次在渐近意义上打破 Pollard's rho 的 $\Theta(\sqrt r)$ 平方根壁垒。但作者明确指出，该算法与 Pollard's rho 的实际交叉点**远大于 P-256、P-521 与 Ed25519 等现网曲线**，属渐近理论突破，不能解释前述针对 256 位曲线的紧急迁移预警。

截至 12 月 14 日，引发 12 月 2 日政企紧急响应的底层弱点仍无公开论文披露具体算法或精确复杂度，但 Filippo Valsorda（[分析](https://words.filippo.io/nsa-advisory/)）、Bruce Schneier（[博客](https://www.schneier.com/blog/archives/2026/12/nsa-urging-transition-to-post-quantum-cryptography.html)）与 int08h（[梳理](https://www.int08h.com/post/how-cooked-are-your-keys/)）等密码专家综合 NSA 排除清单与厂商动作普遍研判：**该未公开突破大概率针对 256 位椭圆曲线（P-256 及可能受波及的 Curve25519/Ed25519），显著削弱了原有的安全余量**，因而推动行业一边向更高位数的 P-384/P-521 过渡、一边加速全面切换至 PQC。同时 CISA 与专家均提醒，安全余量受损并不意味着现网密钥已可被低成本直接暴力攻破。

## 2026-12-02｜不变子空间问题：ℓ² 希尔伯特空间反例

> **背景**：本科线性代数告诉我们，任意 $n\times n$（$n\ge 2$）复矩阵至少有一个特征向量——也就是说，线性变换总能找到一个非平凡的一维**不变子空间**（映射到自身内部），借此把大矩阵分块拆小。把这一问题搬到无穷维的**希尔伯特空间 $\ell^2$**（由平方可和复数列 $\sum |x_k|^2<\infty$ 组成，也是傅里叶级数与量子力学的核心舞台），事情立刻变难：无穷维有界线性算子（如右移算子）可以完全没有特征向量。于是数学家退一步问：**不变子空间问题（ISP）**——$\ell^2$ 上每个有界线性算子，是否至少存在一个既非 $\{0\}$ 也非全空间的闭不变子空间？一般 Banach 空间上早已有反例（Enflo 1976、Read 1984），但结构最规整、带内积的希尔伯特空间情形悬而未决逾 70 年。

Anthropic 在 [`anthropics/formal-math/isp-hilbert-spaces`](https://github.com/anthropics/formal-math/tree/main/isp-hilbert-spaces) 公布由内部研究版 Claude 发现并形式化的论文 [*A counterexample to the invariant subspace problem on $\ell^2$*](https://github.com/anthropics/formal-math/blob/main/isp-hilbert-spaces/paper.pdf)：将有限维空间上带循环向量的幂零算子逐层做正交直和并施加微小扰动，取范数极限构造出 $\ell^2$ 上仅以 $\{0\}$ 与 $\ell^2$ 为闭不变子空间的压缩有界算子，从而给出否定解答。

Anthropic 研究人员已人工审读确认论文论证。Lean 4 形式化（[`Statement.lean`](https://github.com/anthropics/formal-math/blob/main/isp-hilbert-spaces/Statement.lean)）仅导入 Mathlib、仅依赖三条标准公理，并在 CI 中通过 Comparator 与独立内核 `nanoda` 验证。

## 2026-12-02 二次域类群 5-挠均值与 3-挠二阶矩

> **背景**：普通整数 $\mathbb Z$ 满足算术基本定理（唯一素因子分解），但把整数扩充到二次域整数环（如 $\mathbb Z[\sqrt{-5}]$）后，唯一分解可能失效（$6=2\times 3=(1+\sqrt{-5})(1-\sqrt{-5})$）。代数数论用**理想类群**这个有限阿贝尔群来度量“唯一分解失效的程度”（类群大小为 $1$ 恰对应唯一分解成立）。当遍历所有二次域时，不同类群按什么概率分布出现？1984 年，Cohen 与 Lenstra 提出了一套极为简洁的随机群启发规律（认为一个有限阿贝尔群出现的权重与其自同构群大小成反比），并由此精确预测了类群中奇素数 $p$-挠部分（满足 $g^p=1$ 的元素个数）的各阶统计矩。半个多世纪以来，除了 Davenport–Heilbronn（1971）算出 $p=3$ 的平均值（一阶矩）外，更高阶矩以及 $p\ge 5$ 的平均值始终难以突破。

Google DeepMind（Carlo Pagano 与 Superhuman Reasoning 团队）联合 Cogentic 团队使用内部版 Gemini 4，在 [`google-deepmind/superhuman/cohen_lenstra`](https://github.com/google-deepmind/superhuman/tree/main/cohen_lenstra) 发布两篇论文：证明虚二次域类群中 **$5$-挠子群的平均规模恰为 $2$**（[*The average 5-torsion in class groups of imaginary quadratic fields*](https://github.com/google-deepmind/superhuman/blob/main/cohen_lenstra/average_5_torsion.pdf)），并证明二次域类群 **$3$-挠子群的二阶矩有界**（[*The second moment of the 3-torsion in class groups of quadratic fields is bounded*](https://github.com/google-deepmind/superhuman/blob/main/cohen_lenstra/second_moment_3_torsion.pdf)），由此推出正比例的实与虚二次域类数可被 $3$ 整除。

12 月 12 日，团队在同仓库正式公开了由 Cogentic 产出的两份无自定义公理、仅依赖 Mathlib 的 Lean 4 源码归档：5-挠均值约 387 万行（4,534 个文件），3-挠二阶矩约 15.1 万行（279 个文件，通过 `lake comparator`；仅覆盖虚二次域情形，实二次域暂在 Lean 范围之外）。

## 2026-12-02｜Collatz 猜想：对数时间收敛的正密度下界

> **背景**：Collatz（$3n+1$）猜想断言所有正整数终将迭代至 $1$。1995 年 Applegate 与 Lagarias 退一步猜想至少有**正比例**的正整数收敛至 $1$；此前最好无条件结果是 Krasikov–Lagarias（2003）的 $X^{0.84}$ 下界（陶哲轩 2019 年证明几乎所有轨道达到几乎有界值，但未保证抵达 $1$）。

Axiom Math 发布[说明文章](https://axiommath.ai/research/collatz-the-long-way-home/)与 Lean 4 仓库 [`AxiomMath/CollatzPositiveDensity`](https://github.com/AxiomMath/CollatzPositiveDensity)，对 Lech Mazur 的[定理 1.1](https://www.proofatlas.ai/papers/positive-density-log-time-collatz/Mazur_Explicit_Positive_Density_Collatz_Convergence_in_Logarithmic_Time_v2.pdf) 给出显式精化与机器验证：对任意 $N$，至少有 $\lfloor N/2^{2^{2^{163}}}\rfloor$ 个小于 $N$ 的正整数在 $\lfloor 10.46\log n\rfloor$ 步内收敛至 $1$（并给出抵达任意互素目标的对应界）。形式化仅依赖 Mathlib 且已通过本地 Comparator 校验；该结果给出的是极小的显式正密度下界，并未解决完整的 Collatz 猜想。

## 2026-11-30｜结构化格密码：模格准多项式量子算法

> **背景**：NIST 后量子密码标准 ML-KEM 与 ML-DSA 的安全性依托于结构化格问题（Module-LWE 与 Module-SIS），学界长期预期其即使面对量子计算机也保持亚指数级困难性。

Anthropic 在 [`anthropics/formal-math/lattices`](https://github.com/anthropics/formal-math/tree/main/lattices) 公布四篇由内部 Claude 模型发现并形式化的格密码论文，核心论文 [*Galactic quasi-polynomial quantum algorithms for integral and module lattices*](https://github.com/anthropics/formal-math/blob/main/lattices/papers/01-quasi-polynomial-quantum-algorithms.pdf) 给出量子词 RAM 算法：对任意固定秩 $r$ 的二次幂分圆环上模格，在时间 $2^{O(r^8(\log n)^2)}$ 内求解几乎所有实例的搜索版 Module-LWE / Module-SIS（即固定秩下关于环次数 $n$ 呈准多项式，但对秩 $r$ 仍呈指数依赖）；同批另三篇建立了近似搜索 SVP 到 SIS/LWE 的归约、对偶攻击逆定理以及基于 GapSVP 的经典公钥加密构造。全库 132 条主定理已附 Lean 4 形式化与 Comparator 校验入口。

Anthropic 原文、Cloudflare（[评估博客](https://blog.cloudflare.com/pq-is-still-safe/)）与 Aaronson（[博客](https://scottaaronson.blog/?p=10405)）均强调，该算法属于典型的“银河级算法”——不仅需要数十亿逻辑量子比特，对 ML-KEM / ML-DSA 实用参数的复杂度也远超 $2^{1000}$（慢于既有经典攻击），**对现行后量子标准不构成现实威胁**；但它在渐近意义上打破了低秩结构化格的量子困难性预期。

## 2026-11-25｜整数分解：无条件 L_N[1/3] 与确定性次指数算法

> **背景**：算法数论常用记号 $L_N[\alpha,c] = \exp\!\bigl((c+o(1))(\ln N)^\alpha (\ln\ln N)^{1-\alpha}\bigr)$ 刻画次指数复杂度：$\alpha=0$ 对应多项式时间，$\alpha=1$ 对应指数时间，$0<\alpha<1$ 介于两者之间且 $\alpha$ 越小越快。此前，整数分解的严格无条件复杂度自 Lenstra–Pomerance（1992）起停留在 $L_N[1/2,1]$（数域筛的 $L_N[1/3]$ 一直依赖未证的光滑性启发假设），零随机性的确定性分解更长期缺乏无条件次指数算法。

Google Research 在 [Cogentic 论文集](#google-cogentic-2026)中发布两篇直接推进整数分解无条件复杂度的论文：

- **无条件 $L_N[1/3,O(1)]$ 整数分解**（[*Unconditional Integer Factorization in Time $L_N[1/3,O(1)]$*](https://github.com/google-research/google-research/blob/master/cogentic_research_papers/integer_factorization/paper.pdf)）：给出经典多带图灵机上的零错误 Las Vegas 算法，在最坏期望时间 $L_N[1/3,105]$、空间 $L_N[1/3,40]$ 内无条件分解任意整数 $N\ge 2$（素因子由 AKS 确定性认证），首次在无任何未证假设下达到数域筛指数 $1/3$。
- **无条件确定性次指数整数分解与二次非剩余构造**（[*Unconditional Deterministic Subexponential Integer Factoring and Quadratic Nonresidue Construction*](https://github.com/google-research/google-research/blob/master/cogentic_research_papers/deterministic_factoring_l34/paper.pdf)）：零随机性、零假设，在最坏时间 $O(\exp(3(\ln N)^{3/4})) = L_N[3/4,o(1)]$ 内确定性分解任意合数 $N\ge 4$；并在 $O(\exp(C(\ln p)^{1/2}\ln\ln(p+16)))$ 时间内确定性构造奇素数 $p$ 的二次非剩余，突破 Burgess（1957）/ Vinogradov（1927）的 $\tilde O(p^{1/(4\sqrt e)})$ 障碍。

两篇论文目前均未附带 Lean 4 形式化。Scott Aaronson 在 [11 月 25 日博客](https://scottaaronson.blog/?p=10379)中特别澄清：这两项工作在理论上消除了启发假设与随机性，但常数极大、渐近速度也慢于既有启发式数域筛，**对现行 RSA 等实用公钥密码体系不构成直接威胁**。

## 2026-11-25｜对数秩猜想：首次突破 √r 障碍

> **背景**：设 Alice 手握行号 $x$、Bob 手握列号 $y$，两人要协作算出一个公开 0-1 矩阵的第 $(x,y)$ 项 $M_{x,y}$，最少需要互通多少比特（即**确定性通信复杂度**）？从线性代数出发很容易证明一个下界：所需比特数至少为 $\log_2 r$（其中 $r=\operatorname{rank}(M)$ 是矩阵的实秩）。Lovász 与 Saks（1988）提出的**对数秩猜想**（Log-Rank Conjecture）断言这一线性代数指标几乎就能决定通信代价——通信复杂度总不超过 $(\log r)^{O(1)}$。若成立，意味着通信复杂度这一信息论量几乎完全由矩阵秩刻画；但三十多年来，人类得到的最好上界长期卡在 $O(\sqrt r)$（Sudakov–Tomon 2023），距离 $(\log r)^{O(1)}$ 相去甚远。

在同日发布的 Google Research [Cogentic 论文集](#google-cogentic-2026)中，[*Breaking the Square-Root Barrier for the Log-Rank Conjecture*](https://github.com/google-research/google-research/blob/master/cogentic_research_papers/logrank_conjecture/paper.pdf) 证明：实秩为 $r\ge 2$ 的任意布尔矩阵，其确定性通信复杂度至多为 $O(r^{1/2-\varepsilon})$（$\varepsilon=5\times 10^{-6}$），首次在指数上实现相对 $\sqrt r$ 的多项式改进。论文目前未附带 Lean 4 形式化。

<a id="google-cogentic-2026"></a>

## 2026-11-25｜离散对数、Nash 均衡与边重构

Google Research 在 [`google-research/cogentic_research_papers`](https://github.com/google-research/google-research/tree/master/cogentic_research_papers) 集中发布六篇由多智能体证明发现框架 [**Cogentic**](https://arxiv.org/abs/2609.40324)（以 Gemini 3.1 Pro 或早期 Gemini 4 Argon 为底座，采用多路探索、对抗式核验与持久化引理账本循环）产出、并经人类研究者审读整理的论文（同仓库 11 月 18–23 日另发布了 VC 维近二次样本压缩 $O(d^2\log^2 d)$、次可加组合拍卖 $O(\log\log\log m)$ 先知不等式与虚拟博弈收敛维数依赖三篇论文）。除上述整数分解与对数秩猜想外，其余三篇包括：

- **固定特征有限域离散对数的次拟多项式算法**（[*Discrete Logarithms in Finite Fields of Fixed Characteristic in Sub-Quasi-Polynomial Time*](https://github.com/google-research/google-research/blob/master/cogentic_research_papers/discrete_logarithm/paper.pdf)）：在固定特征有限域 $\mathbb F_{p^n}^\times$ 上给出无条件 Las Vegas 算法，最坏期望时间 $\exp\bigl(\frac{2+o(1)}{\ln\ln\ln n}(\ln n)^2\bigr)=(p^n)^{o(\log n)}$，首次无条件突破 Kleinjung–Wesolowski（2022）的拟多项式 $(p^n)^{\Theta(\log n)}$ 界。
- **双矩阵博弈精确 $1/5$-近似 Nash 均衡**（[*An Exact Polynomial-Time Algorithm for $1/5$-Approximate Nash Equilibria in Bimatrix Games*](https://github.com/google-research/google-research/blob/master/cogentic_research_papers/bimatrix_nash_equilibrium/paper.pdf)）：构造确定性多项式时间算法 `MaximinKiteNE` 输出精确有理 $1/5$-近似 Nash 均衡（推进此前的 $1/3+\delta$ 与 $0.30954+\delta$ 界）。
- **线性密度简单图的无条件边重构**（[*Unconditional Edge Reconstruction of Simple Graphs of Linear Density*](https://github.com/google-research/google-research/blob/master/cogentic_research_papers/edge_reconstruction/paper.pdf)）：证明所有顶点数 $n_0\ge 4$、边数 $m\ge 1000 n_0$ 的有限简单无向图均由单边删除卡组唯一确定，将 Müller（1977）的 $m>n_0\log_2 n_0$ 门槛无条件降至线性密度。

与同期 OpenAI、Anthropic 发布不同，这批 Cogentic 论文目前均未附带 Lean 4 形式化。

<a id="matrix-mul-exact-2026"></a>

## 2026-11-24｜矩阵乘法：任意域指数精确锁定 ω = 9/4

> **背景**：两个 $n\times n$ 矩阵相乘，按定义直接算需要 $O(n^3)$ 次标量乘加，但输入输出总共只有 $O(n^2)$ 个元素，因此理论上界 $\omega\in[2,3]$ 刻画了大矩阵相乘的渐近最优指数（也是求解线性方程组、矩阵求逆、求行列式乃至大量图算法与科学计算的基础复杂度）。1969 年 Strassen 意外把 $O(n^3)$ 降至 $O(n^{2.807})$ 后，半个多世纪里算法界一步步把上界压到 $2.371$ 左右，主流共识长期猜测极限应是 $\omega=2$（即近乎只花读写矩阵的代价）；2026 年 10 月 OpenAI 先给出 $\omega\le 9/4$ 上界，但真正困难的**非平凡下界**此前始终寸步难行，停在平凡的 $\omega\ge 2$。

OpenAI 在 [`openai/math`](https://github.com/openai/math/blob/main/history.md) 一次性发布第 379 组七篇姊妹论文（*Euclidean tensor geometry and its applications to complexity and combinatorics*）及配套 Lean 4 形式化（范围说明见 [`lean/docs/379.md`](https://github.com/openai/math/blob/main/lean/docs/379.md)）。全组共享一个全新的理论底座——[*Euclidean geometry in the asymptotic spectrum of tensors*](https://github.com/openai/math/blob/main/preprints/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/paper.pdf)：在**任意域**上，为指标位于实 Hilbert 空间各点的张量赋予 Strassen 渐近谱“价格”，使两点间共享一比特的代价恰好等于其欧氏距离，有限点集共享一比特的代价等于其凸包的归一化平均宽度（对三角形即为半周长）。前一日 Anthropic 的 $\mathsf{VP}\ne\mathsf{VNP}$ 论文只能导出“欧氏平坦”或“压缩”二选一的二分法，OpenAI 此文则直接无条件构造出欧氏谱价格。

基于这一底座，[*The matrix multiplication exponent is nine fourths*](https://github.com/openai/math/blob/main/preprints/The-matrix-multiplication-exponent-is-nine-fourths-November-24-2026/paper.pdf) 证明了与既有上界精确匹配的矩阵乘法下界：

- 对**任意域 $F$**，方阵乘法指数精确等于 **$\omega_F = \omega(F;1,1,1) = 9/4 = 2.25$**，直接否定了长期流行的 $\omega=2$ 猜想；
- 对任意 $n\ge 2$，矩阵乘法张量 $T_n$ 在代数闭包上的几何边界秩至少为 $n^{9/4}$、在 $F$ 上的渐近秩精确等于 $n^{9/4}$，任何计算两 $n\times n$ 矩阵乘积的形式算术电路（允许加减乘除，哪怕线性运算免费）至少需要 **$\lceil n^{9/4}/2\rceil$ 个非标量乘除门**；
- 同时精确确定了对偶指数 **$\alpha(F) = 1/2$**，以及一般矩形矩阵乘法指数的闭式公式——将正权重 $a,b,c$ 降序排为 $x\ge y\ge z>0$ 时：
  $$
  \omega(F;a,b,c) = x + y + \frac{\left[\max\left(0,(x+y)z-xy\right)\right]^2}{4xyz}.
  $$

证明思路上，若存在严格小于 $9/4$ 的指数，将对应双线性算法特化到有限域后，可过度压缩多组独立列表元素互异性检测的张量网络体积，从而违背由欧氏张量几何导出的路由与计数下界。

目前 Lean（[`lean/docs/107.md`](https://github.com/openai/math/blob/main/lean/docs/107.md)、[`379.md`](https://github.com/openai/math/blob/main/lean/docs/379.md)）已形式化任意域上无除法形式多项式电路的精确方阵指数 $9/4$、对偶指数 $1/2$、上述矩形指数公式以及允许除法不改变方阵指数，尚未覆盖每个固定尺寸 $n\ge 2$ 的有限尺度门数下界 $\lceil n^{9/4}/2\rceil$。需注意该下界针对形式算术电路，并非一般布尔位电路。

<a id="valiant-hierarchy-2026"></a>

## 2026-11-24｜Valiant 谱系：VF ⊊ VBP ⊊ VP ⊊ VNP 全分离

> **背景**：如果只允许用加、减、乘计算多元多项式，按中间结果能否复用以及计算图的结构受限程度，代数复杂度理论划分出四层递进的 **Valiant 谱系**：只能写成树状表达式、不能复用中间结果的**算术公式**（$\mathsf{VF}$），对应矩阵连乘的**算术分支程序**（$\mathsf{VBP}$，行列式即其代表），允许任意复用中间结果的**多项式规模算术电路**（$\mathsf{VP}$），以及可写成指数项之和的**显式多项式族**（$\mathsf{VNP}$，积和式即其代表）。显然 $\mathsf{VF}\subseteq\mathsf{VBP}\subseteq\mathsf{VP}\subseteq\mathsf{VNP}$，但相邻两层之间究竟是不是**严格变强**，近半个世纪以来一直悬而未决。

同在 OpenAI 第 379 组中，两篇论文 [*Paths, trees and grids separate Valiant's hierarchy*](https://github.com/openai/math/blob/main/preprints/Paths-trees-and-grids-separate-Valiants-hierarchy-November-24-2026/paper.pdf) 与 [*Circuit lower bounds for Hamiltonian cycle and the permanent*](https://github.com/openai/math/blob/main/preprints/Circuit-lower-bounds-for-Hamiltonian-cycle-and-the-permanent-November-24-2026/paper.pdf) 基于[张量渐近谱欧氏几何](#matrix-mul-exact-2026)，分别利用路径、完全二叉树与二维网格上的状态和，在任意域 $F$ 上严格分离全部四层类：

$$
\mathsf{VF}(F) \subsetneq \mathsf{VBP}(F) \subsetneq \mathsf{VP}(F) \subsetneq \mathsf{VNP}(F),
$$

并将有向 Hamilton 圈多项式（任意域）与积和式（特征非 2）的算术电路下界进一步强化至 **$\exp\!\bigl(c(\log N)^2/(\log\log N)^2\bigr)$**（涵盖仅逼近 $N$ 次齐次项的边界电路），覆盖并增强了前一日的[独立 $\mathsf{VP}\ne\mathsf{VNP}$ 手稿](#vp-vnp-2026)。

目前 Lean 已覆盖精确类的三条严格包含与多项式下界，尚未覆盖上述准指数定量界及网格的 $n^{\Omega((\log n)^{1/12})}$ 显式界。

## 2026-11-24｜DFT 与整数乘法：对数指数锁定 1/2

> **背景**：快速 Fourier 变换（FFT）与整数乘法是算法领域的基石。两者长期已知近线性 $O(N\log N)$ 算法，但是否存在严格突破 $\log N$ 幂次的精确对数指数，几十年来一直缺乏匹配上下界。

同在 OpenAI 第 379 组中，两篇基于[张量渐近谱欧氏几何](#matrix-mul-exact-2026)的论文将两者的精确对数指数同时锁定到 $1/2$：

- **有限 Fourier 变换（DFT）**（[*The logarithmic exponent of finite Fourier transforms*](https://github.com/openai/math/blob/main/preprints/The-logarithmic-exponent-of-finite-Fourier-transforms-November-24-2026/paper.pdf)）：对阶为 $N\ge 2$ 的任意有限阿贝尔群（含复数 DFT），只要域中含群指数阶本原单位根且 $N$ 可逆，正/逆 Fourier 变换所需二元线性门数同时满足 **$\Omega(N\sqrt{\log N})$ 下界**与 **$O_\varepsilon(N(\log N)^{1/2+\varepsilon})$ 上界**，即精确落在 $N(\log N)^{1/2+o(1)}$（批量 $J$ 组变换按 $J$ 线性放缩）。Lean 已覆盖单组与批量变换的上下界及形式多项式乘法上界，尚未覆盖多项式乘法的匹配下界。
- **多带图灵机整数乘法**（[*The logarithmic exponent of integer multiplication on tapes*](https://github.com/openai/math/blob/main/preprints/The-logarithmic-exponent-of-integer-multiplication-on-tapes-November-24-2026/paper.pdf)）：给出固定确定性多带图灵机，在 **$n(\log n)^{1/2+o(1)}$ 最坏时间与 $O(n)$ 空间**内完成两个 $n$ 位整数的精确乘法（大幅推进了 10 月 6 日的 $n(\log n)^{1-2^{-182}}$ 上界）；同时证明在 **Weak ETH**（3-SAT 不存在 $2^{O(v^{1-\eta})}L^{O(1)}$ 确定性算法）下，仅计算低 $n$ 位即需 $\Omega(n\sqrt{\log n})$ 步，从而在该假设下将可达对数指数的下确界锁定为 **$1/2$**（是否恰好达到 $r=1/2$ 仍开放）。Lean 已覆盖乘法上下界与指数下确界，尚未覆盖除法与整数开方结论。

两篇均附带 Lean 4 形式化与 Comparator 入口。

## 2026-11-24｜向日葵猜想：固定花瓣数的指数界

> **背景**：如果 $r$ 个集合两两之间的交集都完全相同（像共用同一块“花心”、互不重叠的 $r$ 片“花瓣”），就构成一朵 **$r$-瓣向日葵**。Erdős 与 Rado（1960）提出的**向日葵猜想**（Sunflower Conjecture）问：只要每个集合大小不超过 $k$，最多能凑出多少个集合而不出现 $r$-瓣向日葵？经典引理给出上界 $(r-1)^k k!$（含阶乘），猜想预言真实上界只需纯指数 $C_r^k$（底数只依赖 $r$、与 $k$ 无关）。它是极值组合与电路下界的常用工具；2019 年 Alweiss–Lovett–Wu–Zhang 取得重大突破将上界压至 $(r\log k)^k$，但彻底去掉底数里的 $\log k$ 始终未能实现。

同在 OpenAI 第 379 组中，[*An exponential bound for sunflowers*](https://github.com/openai/math/blob/main/preprints/An-exponential-bound-for-sunflowers-November-24-2026/paper.pdf) 利用[欧氏张量谱几何](#matrix-mul-exact-2026)控制无向日葵词族规模，证明对任意 $r\ge 3$，超过 $B_r^k$ 个大小至多为 $k$ 的不同集合必含 $r$ 瓣向日葵，且 $\log B_r = O\bigl((\log r)^4(\log\log(2r))^{5/2}\bigr)$。

目前 Lean 已覆盖“对每个 $r\ge 3$ 存在常数 $C_r$ 使 $k$-一致族满足 $C_r^k$ 界”，尚未覆盖底数对 $r$ 的显式定量依赖。

## 2026-11-24｜线性规划：强多项式时间算法

> **背景**：线性规划在给定 $m$ 条线性不等式约束下最大化一个 $d$ 元线性目标函数，是运筹学与工程优化的基石。虽然椭球法（1979）与内点法（1984）早已实现**弱多项式时间**，但它们的迭代步数依赖输入数字的二进制位长（把系数精度拉高到几千位，步数就会跟着涨）；而是否存在步数**只多项式依赖于变量数 $d$ 与约束数 $m$、与系数数值大小无关**的**强多项式时间算法**，是 Stephen Smale 1998 年列出的“21 世纪数学第九问题”。

同在 OpenAI 公布的 [`openai/math`](https://github.com/openai/math/blob/main/history.md) 第 380 组中，[*Strongly polynomial linear programming*](https://github.com/openai/math/blob/main/preprints/Strongly-polynomial-linear-programming-November-24-2026/paper.pdf)（范围说明见 [`lean/docs/380.md`](https://github.com/openai/math/blob/main/lean/docs/380.md)）给出求解任意实系数显式线性规划的确定性算法：算术步数仅多项式依赖于变量数与约束数；对有理输入，所有中间有理数的位长也被输入总位长的多项式控制，并输出严格互补最优对、可行点加改进射线，或稀疏不可行证书。

论文还将其推广至凸二次规划以及有限回合制完全信息平均支付博弈（确定性情形强多项式时间、随机情形多项式位时间）。Lean 形式化覆盖了固定有理数 RAM 模型下线性规划可行性与优化的强多项式步数与位长界。

## 2026-11-24｜多项式 Hirsch 猜想：超多项式直径反例

> **背景**：线性规划的可行域在几何上是由 $n$ 个线性不等式（超平面）切出来的 $d$ 维凸多胞体；经典的**单纯形法**就是从某个顶点出发，每次沿一条棱跳向目标值更优的相邻顶点。**多项式 Hirsch 猜想**问的是：这个顶点–棱图上任意两顶点间的最短路径（图直径），是否总被 $n,d$ 的多项式控制？一旦该猜想被推翻，就从几何上判了单纯形法“死刑”——无论怎么设计选棱（主元）规则，沿棱游走的最坏步数都不可能达到多项式级。

在 OpenAI 第 380 组的姊妹篇 [*Superpolynomial graph diameter of simple polytopes*](https://github.com/openai/math/blob/main/preprints/Superpolynomial-graph-diameter-of-simple-polytopes-November-24-2026/paper.pdf)（[`lean/docs/380.md`](https://github.com/openai/math/blob/main/lean/docs/380.md)）中，模型对所有充分大的维面数 $n$ 构造出含恰好 $n$ 个维面、次多项式维数的有界单纯有理多胞体，其图直径增长速度快于 $n$ 的任意固定次幂；即使允许每步跨越维数不超过任意次多项式函数 $s(n)=n^{o(1)}$ 的面，两点间距离仍为超多项式，且可使目标函数值相差至少 $n^{-\alpha}$ 比例的顶点对保持超多项式距离。

这意味着**单纯形法类沿棱游走策略无法实现强多项式时间**，与姊妹篇直接从不等式构造证书的非沿棱强多项式算法形成鲜明对比。上述反例与跨低维面距离下界均已附带 Lean 形式化与 Comparator 入口。

<a id="vp-vnp-2026"></a>

## 2026-11-23｜VP ≠ VNP：两家同日独立证明

> **背景**：线性代数里，矩阵**行列式** $\det(A)=\sum_{\sigma}\operatorname{sgn}(\sigma)\prod_i A_{i,\sigma(i)}$ 靠高斯消元只需 $O(n^3)$ 步就能算出；而把公式里的正负号 $\operatorname{sgn}(\sigma)$ 全部去掉得到的**积和式（permanent）** $\operatorname{perm}(A)=\sum_\sigma\prod_i A_{i,\sigma(i)}$，形式上反而更简单，却长期没有多项式时间算法（它在二部图完美匹配计数与玻色子采样中居于核心地位）。Leslie Valiant 于 1979 年由此提出 $\mathsf{VP}$ 与 $\mathsf{VNP}$，分别对应“多项式规模算术电路能算出的多项式”与“可用指数和表达的显式多项式”，可视为 $\mathsf P$ 与 $\mathsf{NP}$ 的代数版本——其中行列式落在 $\mathsf{VP}$，积和式在特征非 $2$ 时是 $\mathsf{VNP}$-完全问题。证明 $\mathsf{VP}\ne\mathsf{VNP}$ 长期被视为攻克 $\mathsf P\ne\mathsf{NP}$ 前最重要的里程碑，也是 Ketan Mulmuley 几何复杂度理论（GCT）纲领的核心目标。

Anthropic 与 OpenAI 在数小时内先后独立公开了 $\mathsf{VP}\ne\mathsf{VNP}$ 的完整证明与 Lean 4 形式化：

**Anthropic / Claude**（[`anthropics/formal-math/vp-vnp`](https://github.com/anthropics/formal-math/tree/main/vp-vnp)，论文 [`paper.pdf`](https://github.com/anthropics/formal-math/blob/main/vp-vnp/paper.pdf)）：由内部研究版 Claude 发现并形式化，证明存在绝对常数 $c>0$，对任意域（特征 $p$ 决定阈值 $m_0$），计算 $m\times m$ 有向 Hamilton 圈多项式（及 $p\ne 2$ 时的积和式）的任意算术电路——包括允许以形式 Laurent 级数逼近的**边界电路**——门数必超过 **$m^{c(\log_2 m)^{1/3}}$**，从而在所有域上同时得到 $\mathsf{VP}\subsetneq\mathsf{VNP}$ 与 $\mathsf{VNP}\not\subseteq\overline{\mathsf{VP}}$（特别地，将 $m\times m$ 积和式表示为仿射线性矩阵行列式所需矩阵阶数必超多项式）。

- 证明未采用 GCT 的表示论与轨道闭包路线，而是把张量渐近谱“价格”视为度量空间并证明其满足 **CAT(0) 非正曲率**，由此导出二分法——在“平坦情形”（欧氏构型可实现为谱价格）直接对完全图连线网络多项式 $f_{k,\ell}$ 给出 $\log L \ge \ell k^{3/2}/16$ 下界；在“压缩情形”则借助 Poincaré 不等式与树切割将假设的小电路变成非确定性“加速器”，最后用**对角线法**导出矛盾（从而绕开自然证明障碍）。仓库 [`Statement.lean`](https://github.com/anthropics/formal-math/blob/main/vp-vnp/Statement.lean) 仅导入 Mathlib、仅依赖三条标准公理，并在 CI 中通过 Comparator 与独立 Rust 内核 `nanoda` 检查。

**OpenAI**（[`VP-and-VNP-are-different`](https://github.com/openai/math/blob/main/preprints/VP-and-VNP-are-different-November-23-2026/paper.pdf)）：日志注明该结果于 11 月 6 日获得、11 月 23 日公开，路线与 Anthropic 高度呼应——在欧氏张量网络刚性与带线预算对角线化之间做权衡，对显式 $\mathsf{VNP}$ 族给出 $\exp(\Omega((\log n)^{5/4}))$ 边界电路下界（附精确 $\mathsf{VP}\ne\mathsf{VNP}$ 的 Lean 证明）。次日（11 月 24 日），OpenAI 在[Valiant 谱系分离](#valiant-hierarchy-2026)中进一步消除了上述二分法的不确定性，直接确立欧氏平坦情形恒成立，并将下界提升至 $\exp(c(\log N)^2/(\log\log N)^2)$ 同时分离整条谱系。

Anthropic 原文以及 Scott Aaronson（[博客](https://scottaaronson.blog/?p=10362)）、Lance Fortnow（[博客](https://blog.computationalcomplexity.org/2026/11/vp-vnp.html)）与 Gil Kalai（[博客](https://gilkalai.wordpress.com/2026/11/24/algebraic-complexity-vp-%e2%89%a0-vnp-mobius-pseudorandomness-the-riemann-hypothesis-and-tyi-61/)）在 11 月 24 日的评论均特别强调：**$\mathsf{VP}\ne\mathsf{VNP}$ 并不推出 $\mathsf P\ne\mathsf{NP}$**（算术电路必须在域及其扩张上作为形式多项式恒等成立，不能像布尔电路那样逐比特操作输入；方向相反，已知在某些条件下是布尔下界推出代数下界，而非反之）。尽管如此，Fortnow 仍评价这是“迄今为止 2026 年最重要的计算复杂度成果”。

## 2026-11-23｜最小生成树：确定性线性时间算法

> **背景**：求加权无向图的最小生成树是算法导论级经典问题。Karger–Klein–Tarjan（1995）早已给出线性期望时间的随机算法，但确定性算法的最佳界自 Bernard Chazelle（JACM 2000）的 $O(m\alpha(m,n))$ 以来停滞了 26 年（其中 $\alpha$ 为反 Ackermann 函数）。

纽约大学 **Sanjeev Khanna**、哈佛大学 **Aaron Putterman** 与纽约大学 **Junkai Song** 在 ECCC 发布预印本 TR26-339 [*A Deterministic Linear Time Algorithm for Minimum Spanning Tree*](https://eccc.weizmann.ac.il/report/2026/339/)，证明最小生成树问题的**确定性比较复杂度为线性**，再结合 Pettie 与 Ramachandran（JACM 2002）的已知归约，直接得到**确定性线性时间最小生成树算法**，终结了这一困扰算法界数十年的公开问题。

据论文致谢（见 Aaronson [11 月 24 日博客](https://scottaaronson.blog/?p=10362)摘引），作者明确披露：**“论文的核心思路完全由 AI——具体为 6.2 Astra（Ultra 与 Max 推理档位混合）——在极少人工智力干预下生成；人类作者随后负责仔细核验，并对论证进行了简化与澄清。”** 该工作目前为 30 页 ECCC 预印本，未附带 Lean 形式化。

## 2026-11-23｜QIP(2) = PSPACE：两轮量子交互式证明

> **背景**：Kitaev 与 Watrous（STOC 2000）证明任意多轮量子交互式证明都可压缩至三轮消息，随后 Jain、Ji、Upadhyay 与 Watrous（JACM 2011）确立 $\mathsf{QIP}(3)=\mathsf{QIP}=\mathsf{PSPACE}$。但仅用两轮消息（$\mathsf{QIP}(2)$）能否达到全部 $\mathsf{PSPACE}$ 能力，二十余年来一直悬而未决。

Yupan Liu 在 arXiv 提交预印本 arXiv:2611.31236 [*Two messages suffice for quantum interactive proof systems*](https://arxiv.org/abs/2611.31236)（17 页），将 Shamir–Shen 的和校验协议转化为 Close Image to Uniform（CIUniform）实例并证明其 $\mathsf{PSPACE}$-困难性，从而建立完整刻画：

$$
\mathrm{qq}\text{-}\mathsf{StoqAM} = \mathrm{qq}\text{-}\mathsf{QAM} = \mathsf{QIP}(2) = \mathsf{QIP} = \mathsf{PSPACE}.
$$

也就是说，验证者只需向证明者发送 EPR 对的一半（“量子公共硬币”），收到单次回复后仅做 stoquastic 验证，两轮消息即可覆盖整个 $\mathsf{PSPACE}$。作者在文末披露，整个研究与写作各阶段均交互式使用了大语言模型工具（致谢 OpenAI 的 ChatGPT for Academic Researchers 项目），最终手稿由人类作者大幅修订并对全部数学主张独立负责；Aaronson 在 [11 月 25 日博客](https://scottaaronson.blog/?p=10379)中感慨，这项在 2025 年足以问鼎年度复杂度顶刊的成果如今在洪流中几乎未引起波澜。论文目前未附带 Lean 形式化。

<a id="riemann-hypothesis-2026"></a>

## 2026-11-20｜黎曼猜想与广义黎曼猜想：获证与社区认证

> **背景**：黎曼 $\zeta$ 函数在 $\operatorname{Re}(s)>1$ 时定义为 $\zeta(s)=\sum_{n=1}^\infty n^{-s}=\prod_p (1-p^{-s})^{-1}$，欧拉乘积把它与全体素数牢牢绑在一起；解析延拓到整个复平面后，它除负偶数外的零点都落在带状区域 $0<\operatorname{Re}(s)<1$ 内。1859 年 Bernhard Riemann 提出**黎曼猜想（RH）**：所有这些非平凡零点都精确落在中线 $\operatorname{Re}(s)=1/2$ 上。它之所以成为 Clay 七大千禧年大奖难题之首，是因为零点实部直接决定了素数计数函数 $\pi(x)$ 相对光滑估计 $\mathrm{Li}(x)$ 的波动幅度——全落在 $1/2$ 上等价于误差被压到近乎随机游走般的“平方根抵消”极限 $O(\sqrt x\log x)$，从而一举确立数论与密码学中数百条条件定理。进一步把 $\zeta(s)$ 推广到算术级数素数对应的 Dirichlet $L$ 函数即**广义黎曼猜想（GRH）**，推广到一般数域 Dedekind $\zeta$ 函数与自守 $L$ 函数即**扩展黎曼猜想（ERH）**。一个多世纪以来，无条件无零区域长期未能离开 $\operatorname{Re}(s)=1$ 邻域，直至 2026 年 10 月 OpenAI 公布 $\operatorname{Re}(s)>7/8$ 的[准黎曼猜想证明](#quasi-rh-2026)。

11 月 20 日，Anthropic 数学家 **Levent Alpöge** 公开一份 4 页说明 [`alpo.ge/remark.pdf`](https://alpo.ge/remark.pdf) 及完整的 Lean 4 源码归档，宣布与内部版 **Claude** 协作完成了**黎曼猜想与全部 Dirichlet $L$ 函数广义黎曼猜想**的机器检查证明。由于尝试让模型直接展开成人类可读文本时产出了逾 25 万页冗长草稿，Alpöge 选择先只发布可直接验证的 Lean 源码：据社区核查库 [`leanprover-community/riemann-hypothesis`](https://github.com/leanprover-community/riemann-hypothesis) 统计，原始归档包含 **17.5 万个文件、约 1,737 万行无注释代码**（导出给独立内核检查的证明文件达 61.57 GB）。

证明直接采用 Mathlib 原生定义覆盖 RH 与全部 Dirichlet $L$ 函数的 GRH，并桥接验证了 DeepMind [`formal-conjectures`](https://github.com/google-deepmind/formal-conjectures/blob/d8d031d4998c78575159ccab9a7a9e95ce043883/FormalConjectures/Millennium/RiemannHypothesis.lean) 中的目标命题；一般数域的 Dedekind $\zeta$ 函数与更广泛的自守 $L$ 函数（ERH）尚未包含在此次提交中。人机分工方面，Alpöge 把握整体概念转向——他把 10 月 OpenAI 的 Siegel 零点证明看作数域上“重数为 1 的 Stepanov 方法”，推动向高重数自守框架推广；而 Claude 提出了串联迭代 theta 提升链的关键突破，并包揽了绝大多数高秩自守形式与 Lean 工程实现。

11 月 21 日，**Lean 与 Mathlib 社区**发表由 Lean FRO 与 Mathlib Initiative 背书的[联合声明](https://leanprover-community.github.io/blog/posts/riemann-hypothesis/)，罕见地正式认证*“黎曼猜想的陈述与证明均正确”*。截至 11 月 25 日，以 MIT 数学家 **Andrew Sutherland**（核查主页见 [`math.mit.edu/~drew/grh/`](https://math.mit.edu/~drew/grh/)）为核心的社区团队已完成全部四项独立核查（见 `alpoge` 分支[核查笔记](https://github.com/leanprover-community/riemann-hypothesis/blob/alpoge/verification/NOTES.md)）：

- **陈述可靠与初等交叉检验**：除直接对齐 Mathlib 既有定义外，社区还将该证明与独立仓库拼接，无条件推出了完全不涉及 $\zeta$ 函数定义的初等算术命题——**Robin 不等式**、**Lagarias 不等式**及分圆域理想版 Robin 不等式，基本排除了“定义写错导致空证”的可能。
- **独立隔离重编**：在无网络只读沙箱中重新编译全部源码，并导出与原始结果逐字节一致的 61.57 GB 证明文件。
- **公理审计与比对**：所有主定理仅依赖 Lean 三条标准公理（`propext`、`Classical.choice`、`Quot.sound`），无 `sorry`、`axiom`、`native_decide` 或 I/O 操作，并通过 `Comparator` 比对。
- **多独立内核重放**：因原版在约 67 个文件中使用了跳过 elaborator 检查的元编程策略（如 `kexactB`），团队在脱离源码的导出文件上逐一跑通了官方默认内核与偏执内核（`leanchecker`）、独立重写的 `lean4lean`、独立 Rust 内核 `nanoda`，以及自带形式化相容性证明的经验证内核 `con-leche` 与 `con-ron`。

证明并未沿袭 Hilbert–Pólya 谱算子或非交换几何路线，而是把雪比雪夫“整除性不超过数值大小”的古典思想与 Stepanov 证明有限域黎曼猜想的高重数多项式法搬运到数域——先将 RH 归约到长区间上的单侧上界，再利用 CM 域 theta 级数与大辅助素数消除取整锯齿并覆盖全部素数，最后通过串联长度 $m\approx\sqrt x$ 的迭代 theta 提升链将误差压至 $x^{1/2+\varepsilon}$（底层动用了 Iwasawa 理论、Kato 欧拉系统、棱柱 $F$-晶体与相对迹公式等现代工具）。原始纲要可参阅 Alpöge 的 [`remark.pdf`](https://alpo.ge/remark.pdf)。

证明通过机器复核后，距离人类真正读懂仍有很长一段路。11 月 24 日，数学界通过陶哲轩的[博客](https://terrytao.wordpress.com/2026/11/24/g-r-h-polymath/)发起公开协作项目 [**G.R.H. Polymath**](https://rh-polymath.zulipchat.com)，合力将机器证明整理成人类可读论文。颇具戏剧性的是，就在 11 月 20 日同一天，Ravi Vakil 匆忙公布了 **Alessandro Masullo** 耗时多年纯人工撰写的 940 页手稿 [*The Music of the Primes*](https://math216.wordpress.com/2026/11/20/hurried-announcement-alessandro-masullo-grh/)（走非交换几何路线），但 John Baez 在 [11 月 22 日的梳理](https://johncarlosbaez.wordpress.com/2026/11/22/masullo-on-the-riemann-hypothesis/)中指出其已曝出两处关键技术疑点。

围绕“机器验证能否替代人类理解”，学界分歧明显：Andrew Sutherland 与 Scott Aaronson（[博客](https://scottaaronson.blog/?p=10344)）认可证明成立（同时强调仍需数年提炼概念），而**人类数学协会（AHM）** 发表措辞严厉的[声明](https://proofsandprompts.com/2026/11/21/ahm-statement-on-the-announced-proof-of-the-riemann-hypothesis/)，反对以无人能读懂的巨型代码替代人类理解与学术对话。12 月 4 日，[Clay 研究所发表官方声明](https://www.claymath.org/news/millennium-prize-problems-update/)，称 Alpöge 的形式化证明公告“具有重大历史意义”，同时强调从机器验证走向严谨的人类理解仍将十分艰巨，将按正确性与学界广泛接受原则持续跟踪。

11 月 25 日，针对原版 1,737 万行难以本地编译与阅读的问题，Anthropic 的 **Luke Sernau** 等人协同 Claude 开源了大幅压缩重写版 **[`lsernau/grh-lean`](https://github.com/lsernau/grh-lean)**（Apache 2.0），包含两套基于 Lean v4.35.0、证明相同五条主定理且彻底去掉 `kexactB`/`kcopy` 等元编程写法的实现：

- **可读版（`grh/`）**：缩至 **803 个文件、约 30 万行代码**（压缩约 58 倍），拆分为文献背景库 `src/Lib` 与新证明主线 `src/New`，并附导览文档；
- **极简压缩版（`grh-compact/`）**：进一步压至 **794 个文件、约 7.6 万行代码**（压缩约 228 倍），普通工作站 1–2 小时即可从源码全量编译。

11 月 26 日，Andrew Sutherland 在 [`math.mit.edu/~drew/shortgrh/`](https://math.mit.edu/~drew/shortgrh/) 确认两版本均已通过离线沙箱重编及 `lake comparator --paranoid` 多内核全套检查；社区主仓库 [`leanprover-community/riemann-hypothesis`](https://github.com/leanprover-community/riemann-hypothesis) 也已将 `main` 分支切换至可读版 `grh/`。

11 月 29 日，Axiom Math 公开 Lean 4 仓库 [`AxiomMath/erh-totally-real`](https://github.com/AxiomMath/erh-totally-real)，将零点排除延伸至任意**全实数域**与 **CM 域**的 Dedekind $\zeta$ 函数以及范数复合特征的 $L$ 函数（半平面 $\operatorname{Re}(s)>1/2$ 内无零点）。该证明并非完全无条件，而是将三项已发表数论定理（Yuan–Zhang 平均 Colmez 猜想、Dasgupta–Kakde Brumer–Stark 猜想及其 $\mathbb Z$ 上版本）作为外部公理引入 `external.lean`，尚未覆盖一般数域与一般自守 $L$ 函数。

12 月 12 日，OpenAI 在 [`openai/math`](https://github.com/openai/math/blob/main/history.md) 公布第 384 组论文 [*The extended Riemann hypothesis for Dedekind zeta functions*](https://github.com/openai/math/blob/main/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf) 及配套 Lean 4 形式化（[`lean/docs/384.md`](https://github.com/openai/math/blob/main/lean/docs/384.md)），依托[算术张量几何](#transcendence-2026)路线无条件证明**任意数域** Dedekind $\zeta$ 函数的非平凡零点均位于临界线 $\operatorname{Re}(s)=1/2$ 上，同时涵盖古典 RH、本原 Dirichlet 特征的 GRH、有限阶 Hecke $L$ 函数临界带全纯性与零点位置以及 Artin $L$ 函数临界带零/极点位置。同日，Andrew Sutherland 在 [`math.mit.edu/~drew/erh/`](https://math.mit.edu/~drew/erh/) 完成独立无网络沙箱重编（1,081 模块、约 20 万行 Lean 4 代码），5 条主定理仅依赖三条标准公理，且全量通过 `leanchecker` 与 `lean4lean` 内核重放。

针对原版与压缩版均缺乏传统论文的现状，11 月 24–26 日社区还迅速产出了多份 AI 辅助整理的常规数学手稿。传播最广的是亚利桑那州立大学 **Jimmie Adriazola** 在 [`jimjamzola/RH-Alpoge-Reconstruction`](https://github.com/jimjamzola/RH-Alpoge-Reconstruction) 发布的 [*The Alpöge Proof of the Riemann Hypothesis*](https://github.com/jimjamzola/RH-Alpoge-Reconstruction/blob/main/manuscript/main.pdf)（从 20 日归档反向梳理依赖图，由 66 页初稿修订至 **297 页**）以及 11 月 26 日基于压缩可读版推出的 **117 页**工作稿 [*The Alpöge–Claude Argument for the Riemann Hypothesis*](https://github.com/jimjamzola/RH-Alpoge-Reconstruction/blob/main/canonical/main.pdf)；作者明确披露其本人并非数论专家，文稿借助 Claude、GPT 与 Kimi 协助整理，不构成独立于 Lean 的完整传统证明。同期主要可读化进展还包括：

- **Michael O. Rubinstein**（滑铁卢大学）的解析数论风格导读已由 164 页 v1 更新至 **265 页 v2**（11 月 22 日，[`zeta-paper_v2.pdf`](https://www.math.uwaterloo.ca/~mrubinst/alpoge_claude_grh/zeta-paper_v2.pdf)），专攻黎曼 $\zeta$ 函数情形并将主不等式归约至 13 条经典表述假设；
- **Sahibzada Allahyar** 发布了 51 页脉络导读（[`reconstruction.pdf`](https://github.com/sahibzada-allahyar/math/blob/main/preprint/alpoge-riemann/reconstruction.pdf)）；
- 针对 25 日压缩版 `lsernau/grh-lean`，[`nasqret/riemann-rev`](https://github.com/nasqret/riemann-rev) 于 11 月 26 日发布了按 24 个形式化单元逐条链接至 Lean 源码行的工作稿 [`handout.pdf`](https://nasqret.github.io/riemann-rev/writeup/handout.pdf)，另有面向研究生的分卷教材项目 [`tamnd/grh-lean-handbook`](https://github.com/tamnd/grh-lean-handbook)。

<a id="unforced-ns-2026"></a>

## 2026-11-20｜无外力 Navier–Stokes：三维爆破获证

> **背景**：三维不可压 Navier–Stokes 方程本质上是黏性流体（如水、空气）的牛顿第二定律 $F=ma$，也是 Clay 七大千禧年大奖难题之一。它追问一个基础物理与微积分问题：从完全光滑、能量有限的初速度场出发，流体在演化中会不会自发把涡旋和能量越拧越紧，导致速度梯度在**有限时间内冲向无穷大**（即**有限时间爆破**，使方程失去可预测性）？2026 年 9 月 OpenAI 公布的爆破证明施加了非零光滑外力 $f\ne 0$（对应 Clay 规则的 C/D 版本）；而彻底去掉人为搅动、**无外力（$f=0$）** 自由演化下是否仍会爆破，直指流体力学与千禧年难题最核心的物理情形。

就在公布黎曼猜想证明的同一天，Levent Alpöge 与 Tristan Buckmaster 在大量 AI 辅助下公布了无外力三维不可压 Navier–Stokes 方程有限时间奇点的证明与 Lean 4 形式化仓库 [`tristanbuckmaster/navier-stokes`](https://github.com/tristanbuckmaster/navier-stokes/)（见陶哲轩 [11 月 20 日博客](https://terrytao.wordpress.com/2026/11/20/unforced-euler-singularity-unforced-navier-stokes-singularity-and-the-generalized-riemann-hypothesis/)与 Tristan Buckmaster 的[说明](https://mastodon.social/@tristanbuckmaster/117649035783718539)）。

据陶哲轩介绍，其总体路线与流体界预期路径一致——先通过数值计算构造近似的离散自相似（discretely self-similar）解，再用严格微扰理论将其转化为精确解；文稿原则上人类可读、策略清晰，尚需进一步润色以达到传统期刊的写作水准。

## 2026-11-20｜无外力 Euler 方程：三维爆破获证

> **背景**：无外力三维不可压 Euler 方程（零黏性理想流体）在光滑周期边界（三维环面 $\mathbb T^3$）上是否会在有限时间内形成奇点，是偏微分方程与流体力学延续数十年的核心难题。

同日，Levent Alpöge、Tristan Buckmaster 与 Matei Coiculescu 在大量 AI 辅助下公开了无外力三维不可压 Euler 方程的人类可读有限时间爆破证明（论文 [`cc.pdf`](https://cims.nyu.edu/~tristanb/cc.pdf) / `arXiv:2611.26772`）及 Lean 4 形式化仓库 [`mcoiculescu/EulerBlowupPublic`](https://github.com/mcoiculescu/EulerBlowupPublic)。

11 月 23 日，Coiculescu 在陶哲轩博客发表[客座技术阐释](https://terrytao.wordpress.com/2026/11/23/finite-time-singularity-formation-for-the-three-dimensional-euler-equations/)，详述如何以多尺度 Craik–Criminale 剪切波为基本模块，并通过边值问题（对应 Arnold 测地流上的 Jacobi 场）反选光滑初值，将近似多尺度解修正为三维环面 $\mathbb T^3$ 上在有限时间内爆破的精确光滑解。

## 2026-11-17｜最小模型纲领：二至四维形式化

> **背景**：双有理几何的最小模型纲领（MMP）试图通过极值收缩与翻折（flip），将高维代数簇化简为最小模型或 Mori 纤维空间。三维情形由 Mori 与 Shokurov 解决，BCHM 建立了一般型与带缩放情形；但四维 log canonical 对的无条件翻折终止性长期悬而未决。

Axiom Math 公布二至四维最小模型纲领的完整 Lean 4 形式化（[说明文章](https://axiommath.ai/research/the-minimal-model-program-formalized/)、[`AxiomMath/MMP`](https://github.com/AxiomMath/MMP)），全库约 210 万行代码、约 2,270 个模块，构建于 Mathlib 与 Axiom 的 Stacks Project 形式化底座之上。

除古典二维与三维相对 log MMP 外，四维主定理（特征零代数闭域上带 rational boundary 的射影 log canonical 四维簇，不假设 $\mathbb Q$-阶乘性或伪有效性，每个极大 MMP 均在有限步内终止于 $K+B$ nef 的模型或 Mori 纤维空间）直接形式化了 OpenAI 10 月 6 日发布的 *Termination for projective log canonical fourfolds with rational boundary*。全库无 `sorry`、`native_decide` 或额外公理，仅依赖 Lean 三条标准公理，由 AI 智能体编写并经内核检查。

## 2026-11-17｜黑洞物理与模自举：谱隙最优界与三圈相变

> **背景**：在二维共形场论与三维 AdS 引力的全息对偶中，无自旋模自举仅利用环面配分函数的模不变性，对大中心荷 $c$ 下最轻非真空原初态维数 $\Delta_1 \le c/\Lambda + o(c)$ 给界；此前解析纪录停在 $\Lambda \approx 8.503$，数值迹象指向约 $9.1$。另一方面，弱耦合 $\mathcal N=4$ 超对称 Yang–Mills 理论中的 Hawking–Page 黑洞相变究竟是一阶突变还是连续相变，自 2003 年起便归结为三圈 Polyakov 圈有效作用量四次项系数的正负号。

Anthropic 发布[研究博客](https://www.anthropic.com/research/claude-black-hole-physics)，公布 Claude Fable 5.2 及内部研究模型解决上述两项理论与数学物理开放问题，两篇预印本已于 11 月 7 日发布在 Hexagon：

- **无自旋模自举精确极限**（[预印本](https://hexagonmath.org/2611.00174v1)）：Claude 从数值趋势中识别出潜在规律，引入势论与谱曲线方法，证明大 $c$ 极限下的精确最优斜率为 $\Lambda_V = 12\pi^2/(\pi^2 + 4\,\mathrm{arcsinh}^2 1) \approx 9.1266$，给出显式泛函界 $\Delta_1 < c/\Lambda_V + 0.483\,c^{1/3} + O(1)$，并证明同类线性泛函无法再实质压低这一阈值（意味着无自旋模自举无法单独触及 $c/12$ 的 BTZ 黑洞阈值）。其中最优性一侧沿用了 OpenAI 八月球堆积证明的思路；Anthropic 公告称相关定理已于 9 月在 Lean 中完成形式化验证，公开版 Claude Opus 5.5 后来也独立复现。
- **弱耦合 Hawking–Page 相变**（[预印本](https://hexagonmath.org/2611.00175v1)）：多智能体协作在哈密顿微扰框架下完成三圈计算，几乎每项数值均由两个独立智能体交叉核验，得到四次项系数 $b = -1.48\times10^{-3}\lambda^2 < 0$，确认弱耦合下相变仍为一阶突变。

两篇预印本以 AI 生成为主，由物理学家核查主要结果并在已知子扇区与文献对拍。

<a id="yang-mills-assessment-1"></a>

## 2026-11-10｜四维纯 Yang–Mills：独立工作组评估与源码

> **背景**：10 月 26 日 OpenAI 公告获得四维纯 Yang–Mills 及 QCD 等理论的严格存在性证明，并将材料移交由 Michael R. Douglas、David J. Gross（主席）、Arthur Jaffe、Igor R. Klebanov 与 Nikita Nekrasov 组成的独立工作组代管评估（见[10 月 26 日条目](#yang-mills-qcd)）。

11 月 9 日，工作组发布[第三份声明](https://www.kitp.ucsb.edu/sites/default/files/3rd-Statement-About-Quantum-YangMills-Theory_Nov-9.pdf)，并于次日公开两座仓库：原样保存 OpenAI 10 月 28 日提交源码的 [`yang-mills-group/OpenAI-YM-20261028`](https://github.com/yang-mills-group/OpenAI-YM-20261028)，以及工作组的独立核查仓库 [`yang-mills-group/YM`](https://github.com/yang-mills-group/YM) 与[首份评估报告](https://github.com/yang-mills-group/YM/blob/main/docs/assessment-1.pdf)（Assessment 1）。

工作组确认，OpenAI 10 月 28 日提交的 Lean 证明成立——对任意单紧规范群，均可从四维 Wilson 格点规范理论的标度极限构造出满足 Wightman 公理的非平凡相对论性量子场论（含规范不变局域场、平移 Ward 恒等式、迹反常短距渐近律、单圈渐近自由及 OPE 余项界）。工作组在 Lean 4.32.0 下全量重编 9,470 个模块（仅依赖三条标准公理），编写更强的联合验收定理并通过 Comparator 检查，但同时指出代码冗余严重、尚未跑第三方外部内核，且工作组尚未完全读懂证明的数学细节。

11 月 25 日，工作组在总索引库 [`yang-mills-group/submissions`](https://github.com/yang-mills-group/submissions) 集中更新了 11 月多项提交的评估摘要（由 GPT Astra 在人工监督下生成，有别于 10 月由具名专家正式背书的 Assessment 1）：针对 OpenAI 11 月 4 日更新提交（[`OpenAI-YM-20261104`](https://github.com/yang-mills-group/OpenAI-YM-20261104)）的 [11 月评估摘要](https://github.com/yang-mills-group/submissions/blob/main/docs/assessments/november-4-assessment.pdf)确认，该版本澄清了格点场归一，并新增**在任意有限阶 $N$ 上与提交的 Landau 规范 $\overline{\mathrm{MS}}$ 微扰图参考相匹配**（并非断言级数收敛），相关目标均仅依赖标准公理通过 Comparator 检查；同批还公开了有质量 QCD（[`yang-mills-group/QCD`](https://github.com/yang-mills-group/QCD)、[评估摘要](https://github.com/yang-mills-group/QCD/blob/main/docs/assessment-1.pdf)）、手征 $\mathrm{SU}(5)$（[`yang-mills-group/chiral`](https://github.com/yang-mills-group/chiral)、[评估摘要](https://github.com/yang-mills-group/chiral/blob/main/docs/assessment-1.pdf)）的初评，以及 11 月 15 日更新的自然语言总稿（[`continuum-yang-mills-theory.pdf`](https://github.com/yang-mills-group/OpenAI-informal-20261115/blob/main/continuum-yang-mills-theory.pdf)）。

需要强调的是，**10 月与 11 月全部提交均未解决完整的 Jaffe–Witten 千禧年问题**：它们没有证明正质量隙（mass gap）、无限体积极限唯一性或真空唯一性。此外，Alpöge 与 Sussman 11 月 15 日的提交仍在评估中。

## 2026-11-09｜Property F 猜想：非退化方向获证

> **背景**：在张量范畴与拓扑量子计算中，Property F 猜想将辫融合范畴的辫群表示是否恒有有限像（Property F），与范畴是否“弱整”（weakly integral，单对象量子维数平方为整数）联系起来；非弱整性是任意子编织实现通用量子计算的必要条件之一。

Justin Asher、Jonah Berean-Dutcher、Clay Córdova、Julio Parra-Martinez 与 Richard Tuddenham 提交预印本 [`arXiv:2611.12836`](https://arxiv.org/abs/2611.12836)，证明**每个具有 Property F 的非退化 pivotal 辫融合范畴都是伪酉且弱整的**（特别地，所有具 Property F 的模张量范畴皆为弱整），无需预先假设球面性或伪酉性，并通过 Drinfeld 中心推广至一类退化情形。

论文致谢 Project Numina 与 XTX Markets 提供算力与合作，并同步公开了完整的 Lean 4 形式化仓库 [`project-numina/mtc`](https://github.com/project-numina/mtc)（另引用同期独立工作 Li–Ruan `arXiv:2611.06505`）。该结论解决的是 Property F 蕴含弱整性这一方向，逆方向（弱整是否必具 Property F）仍是另一问题。

## 2026-11-06｜Aaronson–Ambainis 猜想：无超多项式量子查询加速

> **背景**：量子算法（如 Shor 分解）能靠问题的周期结构实现指数加速，但面对**没有结构、像黑盒随机函数一样的判定问题**，量子计算机最多能比经典算法快多少？量子查询算法运行 $T$ 次查询后，其接受概率总可以写成关于 $N$ 个输入比特的次数不超过 $2T$ 的有界实多项式 $p:\{0,1\}^N\to[0,1]$。Aaronson 与 Ambainis 于 2008–2009 年猜想：只要这个低次（次数 $\le d$）多项式不是几乎常数的（方差 $\ge\varepsilon$），就必然存在至少一个“关键输入比特” $i$，翻转它会显著改变函数值——即其**坐标影响力（influence）** 至少为 $(\varepsilon/d)^{O(1)}$。若成立，经典算法就能靠少量采样定位这些关键比特来模拟量子算法，从而证明对无结构随机问题量子至多带来多项式加速（回答 Fortnow–Rogers 1998 年关于随机 oracle 下 $\mathsf P$ 与 $\mathsf{BQP}$ 分离的问题）。

Physical Superintelligence（PSI）的 David Turturean（Jim Halverson、Phiala Shanahan 担任顾问）公布[证明公告](https://psi.inc/research/aaronson-ambainis/)、论文及 [Lean 4 仓库](https://github.com/physical-superintelligence/aaronson-ambainis)。团队用内部研究框架调度**非公开版 Anthropic Claude 模型**，在运行第三天得出完整并通过 Lean 检查的证明，随后两度加强定量界，最终证明存在坐标 $i$ 满足

$$
\operatorname{Inf}_i[p] \ge \frac{8\sqrt{15}}{125\pi^4}\,\frac{\varepsilon^{5/2}}{d^6} \ge \left(\frac{\varepsilon}{d}\right)^7.
$$

证明沿 Shachar Lovett 与 Jiapeng Zhang 的分数证书（fractional certificate）框架展开，借助单项式矩阵行列式的最低次项构造出加强版的配对不等式（扩展了 David Reimer 的蝴蝶引理），借此替代了 Lovett–Zhang 遗留的猜想，并结合了 Agarwal–Ben-David、Kulkarni–Tal 与 Filmus–Hatami–Keller–Lifshitz 等人的既有结果。

仓库将目标命题 `PrintedConjecture` 写在仅导入 Mathlib 的独立文件中，无 `sorry` 与额外公理，并通过 `leanchecker`、独立内核 `lean4lean` 以及 Comparator（含 Rust 内核 `nanoda`）重放验证。Scott Aaronson 在 [11 月 8 日博客](https://scottaaronson.blog/?p=10295)中确认该成果，同时澄清它**不否定一般意义上的量子优势**——既不影响 Shor 算法等利用周期结构的问题，也不影响量子物理模拟或 Yamakawa–Zhandry 类随机 oracle 搜索问题。此前于 8 月解决浅深度情形的 Guy Blanc、Jordan Docter、Carmen Strassle 与 Li-Yang Tan 已审读证明并撰写[专家简明导读](https://guyblanc.github.io/AA_Exposition.pdf)；11 月 9 日也有研究者基于该核心证书不等式给出了 5 页自包含简化证明。

## 2026-11-04｜Stacks Project：全量形式化与 Weil、Faltings 接力

> **背景**：由哥伦比亚大学 Johan de Jong 于 2005 年发起的 Stacks Project 是现代代数几何的开源基础百科，篇幅约 7,500 页，以永久四字符 tag 组织交换代数、概形、层上同调与代数叠之间庞大的依赖网络。

11 月 4 日，Axiom Math 公布 Stacks Project 全量 Lean 4 形式化（[说明文章](https://axiommath.ai/research/the-stacks-project-formalized/)、[`AxiomMath/Stacks`](https://github.com/AxiomMath/Stacks)，侧边对照站 [stacks.axiommath.ai](https://stacks.axiommath.ai/)），规模约 1,600 万行代码、约 64,000 个模块，覆盖全部可形式化 tag，并同步标注对应的 Grothendieck EGA 与 SGA 编号。形式化过程中，智能体在原文本里定位出数十处缺失假设、正特征边界疏漏或过度推广的命题，为其中部分构造了反例并补充修复路线。仓库分为 `StacksCore`（人工审读）与 `StacksFrontier`（AI 生成、经 Lean 内核检查）两层，全库无 `sorry` 与 `native_decide`，仅依赖 Lean 标准公理；鉴于 Johan de Jong 已于 10 月 21 日请求暂勿向上游仓库提交 AI 生成的评论与 PR，Axiom 将形式化与反例保留在独立开源仓库中。

以此为底座，Axiom 在随后一周内接连公布了多项经典代数几何与代数成果的完整 Lean 4 形式化（并进一步支撑了 11 月 17 日的四维 MMP 形式化）：

- **Weil 猜想（11 月 6 日）**：[`AxiomMath/Weil`](https://github.com/AxiomMath/Weil) 与[说明文章](https://axiommath.ai/research/the-weil-conjectures-formalized-in-lean/)形式化了全部四项古典 Weil 猜想（有限域上光滑射影代数簇 zeta 函数的有理性、函数方程、Betti 数比较与有限域黎曼猜想），主线参考 Freitag–Kiehl 专著，关键的 Deligne 权估计取自 Stacks Project 形式化库（Tag 03VH，沿 Laumon 的 Fourier 变换路线）。全库约 980 个模块，逐字证明了仅依赖 Mathlib 定义的 LeanEval [`weil_conjectures`](https://lean-lang.org/eval/problems/weil_conjectures/) 命题。
- **簇代数教材前七章（11 月 10 日）**：发布对应 Lean 形式化（[说明文章](https://axiommath.ai/research/cluster-algebras-formalized-in-lean/)）。
- **Faltings 定理（11 月 12 日）**：[`AxiomMath/Mordell`](https://github.com/AxiomMath/Mordell) 与[说明文章](https://axiommath.ai/research/faltings-theorem-formalized/)采用 Vojta–Bombieri 路线完成原 Mordell 猜想的首次机器验证证明，专用代码约 11 万行（约 430 个模块），复用约 640 万行 Stacks Project 基础设施，同样逐字证明仅依赖 Mathlib 定义的 LeanEval [`faltings`](https://lean-lang.org/eval/problems/faltings/) 命题。
- **Ramanujan–Petersson 猜想（11 月 29 日发布技术报告）**：[`AxiomMath/RamanujanPetersson`](https://github.com/AxiomMath/RamanujanPetersson) 与[说明文章](https://axiommath.ai/research/ramanujan-tau-function/)基于 Stacks Project 与 TauCeti 形式化了 Deligne 关于权 $k\ge 2$ 全纯尖点特征形式系数界 $|a_p|\le 2p^{(k-1)/2}$ 的定理，并附带仅依赖 Mathlib 的 Comparator 检验文件。

上述后续项目均属既有经典数学的机器形式化，无 `sorry`、`native_decide` 或新增公理，由 AI 智能体编写。

<a id="anthropic-eth"></a>

## 2026-10-27｜ETH 被否定：独立次指数算法与形式化

就在 OpenAI 公布 ETH 反例次日，Anthropic 在 [`anthropics/formal-math/eth`](https://github.com/anthropics/formal-math/tree/main/eth) 公开由内部研究版 Claude 独立发现的论文 *A $2^{o(n)}$ Time Algorithm for 3-SAT* 及其 Lean 4 形式化。与 OpenAI 路线相近，该工作构造单个确定性图灵机，对 $n\ge4$ 个变量、$m\ge2$ 个子句的任意 $k$-CNF 公式精确计数满足赋值，时间界为

$$
2^{O\!\left(\min\left\{k^2 n\log\log n/\sqrt{\log n},\; k m/\sqrt{\log m}\right\}\right)},
$$

核心同样基于网格上的张量网络递归收缩，取 $k=3$ 即直接否定 ETH。

仓库将主命题（`ETHIsFalse` 与 `MainTheorem`）写在仅导入 Mathlib 的单文件 `MainResults.lean` 中，依托 Mathlib 图灵机定义，无 `sorry`、仅依赖三条标准公理，并通过 Comparator 及独立内核 `nanoda` 验证。仓库强调该界纯属渐近意义、对实际 SAT 求解没有实用含义，并附注称给公开版 Claude Opus 5.5 提供约百字的核心思路提示，即可自行推导出 $O(2^{\delta n})$ 版本的 ETH 否定。

## 2026-10-26｜有限单群分类定理：4,310 万行形式化与勘误

> **背景**：就像每个正整数都能唯一分解成素数的乘积，在抽象代数里，刻画各种有限对称性的**有限群**也可以逐层拆解为不可再分的“对称性素数”——**有限单群**。**有限单群分类定理（CFSG，又称“巨型定理”）** 给出了对称性世界的完整“元素周期表”：除 18 族规律清晰的无穷家族（循环群、交错群与 16 族 Lie 型单群）外，宇宙中只剩下 26 个无法归类的孤立“散在单群”（最大的魔群阶数约 $8\times 10^{53}$）。其第一代证明分散于约百位数学家的 500 余篇论文、共约 15,000 页，被视为人类历史上篇幅最长的数学证明，也因体量过于庞大而长期面临“能否彻底排错”的信任隐忧。

Axiom Math 公布有限单群分类定理首个完整机器检查证明（[说明文章](https://axiommath.ai/research/the-enormous-theorem-formalized/)、[`AxiomMath/CFSG`](https://github.com/AxiomMath/CFSG)，浏览站 [cfsg.axiommath.ai](https://cfsg.axiommath.ai/)）。团队自 10 月 2 日启动，历时 24 天指挥数十个 AxiomProver 智能体沿第一代证明路线生成约 **4,310 万行** Lean 4 代码（基于 Mathlib 并复用约 120 万行 `Qiuzhen-CFSG` 代码），期间向原分类核心学者 Richard Lyons 与 Ronald Solomon 咨询证明路径。

形式化过程在已发表文献中检出 **34 处值得注意的偏差**，包括 Aschbacher–Smith 准薄群专著中一处涉及 $\mathrm{SL}_2(5)$ 的等式反例，以及 John Walter 1986 年非平衡群定理（UGT）论著中一处闭包断言的反例（$\mathrm{PSL}_2(49)$ 的域对合中心化子导出被排除的 $\mathrm{PSL}_2(7)$）。为修补这一缺口，AxiomProver 借助 Solomon 1976 年的极大 2-分量理论，证明并形式化了一项新的群论结果（*Preservation of simple tops*）。11 月 16 日，Axiom 又公开应用项目 [`CFSG-applications`](https://axiommath.ai/research/beyond-the-classification-what-the-cfsg-corpus-unlocks/)，展示借助该语料库在每题不到一天内形式化了 30 条跨两个世纪的已发表群论定理（含 Hall–Paige 猜想对全部 26 个散在单群的条件形式化，并指出 Giulietti–Korchmáros 2019 论文漏列 $\mathrm{SL}(2,3)$）。

该项工作属既有经典定理的形式化，全库无 `sorry`、`native_decide` 或自定义公理。但 Kevin Buzzard 在 [11 月 12 日的分析](https://xenaproject.wordpress.com/2026/11/12/and-the-proof-is-checked-in-lean/)中提醒，该项目采用的目标命题取自 AI 生成的 [TauCeti](https://github.com/TauCetiProject/TauCeti) 库，其陈述文件导入逾 25 万行代码，其中约 5,600 行关键定义（涵盖多数尚未进入 Mathlib 的散在单群构造）**尚未经过人类专家逐一核验**。

<a id="local-smoothing-kakeya"></a>

## 2026-10-26｜局部平滑：全维挂谷与 Fourier 限制估计

> **背景**：**挂谷（Kakeya）针问题**源自一个直观几何谜题：在 $n$ 维空间里把一根长度 $1$ 的细针转遍所有方向，扫过的集合体积最小能有多小？令人震惊的是，哪怕在二维平面里也能把面积压到 $0$；但**挂谷维数猜想**断言，这种集合虽然体积可以为零，分形意义上的 Hausdorff 维数仍必须满额达到 $n$（此前仅 2 维及 2025 年刚突破的 3 维获证）。它并非孤立谜题，而是调和分析的枢纽，直接控制波方程的**局部平滑猜想**（Sogge 提出：波虽可在某一瞬间剧烈聚焦，但对时间取平均后会变光滑，从而降低对初值光滑性的要求）以及球面/抛物面上的 **Fourier 限制估计**——这三者处于一条自上而下的逻辑链上，一旦攻克局部平滑，就能一举打通全维挂谷与限制估计。

10 月 26 日，OpenAI 公开欧氏波方程在所有空间维数 $n\ge2$ 的[局部平滑证明](https://github.com/openai/math/blob/7ef5c0cc5ca4b0e072b7a050fca09ab24bc6fa3a/preprints/Local-smoothing-for-the-Euclidean-wave-equation-October-25-2026/paper.pdf)。

对半波演化及任意 $2\le p<\infty$，论文给出的 Sobolev 阶数为：
$$
s=\max\left\{0,\frac{n-1}{2}-\frac np\right\}+\varepsilon,
\qquad \varepsilon>0,
$$

其中 $p=2$ 时可取 $\varepsilon=0$。证明引入辅助偏微分方程，将波的聚焦控制转化为能量估计。据 [OpenAI 公告](https://openai.com/index/building-scientific-understanding-with-academic-communities/)，模型于 10 月 18 日产生证明，次日完成 Lean 形式化。

论文还给出了**所有维数的挂谷极大函数猜想和挂谷维数猜想**：$\mathbb R^n$ 中每个方向都包含单位线段的集合，其 Hausdorff 维数为 $n$；同时得到 Bochner–Riesz 估计，以及球面、紧抛物面和截断圆锥上的 Fourier 限制估计。10 月 6 日公布的是三维极大函数和四维维数结果，这次则推进到了所有维数。

论文和 Lean 材料都已公开。[形式化范围](https://github.com/openai/math/blob/7ef5c0cc5ca4b0e072b7a050fca09ab24bc6fa3a/lean/docs/079.md)列出半波局部平滑、球面延拓、挂谷极大函数与全维 Hausdorff 维数等命题；限制估计仍有严格的指数范围，局部平滑也保留上述 $\varepsilon$ 损失，并没有覆盖所有端点。

## 2026-10-26｜ETH 被否定：固定宽度 SAT 的次指数时间精确计数

> **背景**：指数时间假设（ETH）预言，含 $n$ 个变量的 3-SAT 在最坏情形下需要指数时间。它比 $\mathsf P\ne\mathsf{NP}$ 更强，也是参数化复杂度与细粒度复杂度中大量条件下界的基础。ETH 的分量不只在于 3-SAT 本身：许多“某类问题不可能有更快算法”的论证，都以它为起点。因此，一旦反例成立，受到冲击的是这一整类困难性判断，而不只是一个算法纪录。

OpenAI 公开了[一项确定性算法](https://github.com/openai/math/blob/7ef5c0cc5ca4b0e072b7a050fca09ab24bc6fa3a/preprints/The-Exponential-Time-Hypothesis-is-False-October-25-2026/paper.pdf)：对每个固定 $k\ge2$，精确计算 $n$ 个变量、$m$ 个子句的 $k$-CNF 公式的满足赋值数，使用多项式空间，时间为

$$
(n+m)^{O_k(1)}\,2^{O_k\!\left(n\log\log n/\sqrt{\log n}\right)}.
$$

若 $m\le Dn$ 且 $D$ 固定，指数进一步降为 $O_{k,D}(n/\sqrt{\log n})$。算法使用辅助变量的多项式插值与分组求和，较强定量界由张量收缩得到。只要看计数是否大于零，就能判断公式是否可满足，所以 $k=3$ 的情形已经构成 ETH 的反例。每个固定 $k$ 的精确计数界也否定了 SETH、计数版本 #ETH 和 Gap-ETH。论文还由此得到固定颜色数的图着色计数、独立集计数等次指数算法。

据 [OpenAI 公告](https://openai.com/index/building-scientific-understanding-with-academic-communities/)，模型于 10 月 16 日产生证明，17 日完成形式化。[目前 Lean 已覆盖的结论](https://github.com/openai/math/blob/7ef5c0cc5ca4b0e072b7a050fca09ab24bc6fa3a/lean/docs/378.md)是：在规范编码长度 $L$ 下，用多项式空间达到 $(L+1)^{O_k(1)}2^{O_k(n(\log\log n)^2/\sqrt{\log n})}$。这个界比论文主定理多了一个 $\log\log n$ 因子，不过仍是次指数时间，足以否定 ETH。

Aaronson 在 [10 月 26 日博客](https://scottaaronson.blog/?p=10239)中记录并讨论了这一结果。OpenAI 的[更新日志](https://github.com/openai/math/blob/main/history.md)注明，由 Russell Impagliazzo、Ramamohan Paturi 与 Ryan Williams 牵头的独立计算机科学家工作组正负责审读与阐释证明；次日 Anthropic 也公开了 Claude 的[独立 ETH 否定与 Lean 形式化](#anthropic-eth)。次指数时间当然不是多项式时间，所以这并没有解决 P 与 NP。依赖 ETH 的条件归约本身仍然成立，只是原来的困难性判断不能再靠这个假设支撑，相关工作也不会因此自动获得更快的算法。

<a id="yang-mills-qcd"></a>

## 2026-10-26｜四维量子场论：QCD 与 Yang–Mills 严格存在性证明的公告

> **背景**：描写强核力（把夸克捆绑成质子与中子）的量子色动力学（QCD）及更一般的四维 **Yang–Mills 规范场论**是粒子物理标准模型的支柱，与对撞机实验高度吻合；但在数学上，物理学家常用的无穷维路径积分在四维时空中一直缺乏严格定义，往往通过把时空离散成网格再取极限来近似。因此 [Clay 的 Yang–Mills 千禧年问题](https://www.claymath.org/wp-content/uploads/2022/06/yangmills.pdf)包含两道硬门槛：一是**严格存在性**（证明连续极限下确实存在满足量子场论公理、不发散也不退化为自由场的数学对象）；二是**正质量隙**（证明真空与最轻激发粒子之间存在严格大于零的能量间隔，这正是强相互作用为何是短程力的物理根源）。存在性只是其中前半段。

据 [OpenAI 公告](https://openai.com/index/building-scientific-understanding-with-academic-communities/)，内部模型沿 Balaban 的构造性量子场论路线，得到了四维时空中若干包含规范场与费米子的相互作用理论的严格存在性证明，涵盖 QCD 及一种包含标准模型规范场、费米子的统一补全；纯 Yang–Mills 理论的存在性是其子问题。这个统一补全不包含引力，公告也没有声称证明了质量隙。

据公告，纯 Yang–Mills 存在性的自然语言证明于 9 月 9 日产生，QCD 证明于 9 月 18 日产生；10 月 16 日完成的是 Yang–Mills 存在性的 Lean 形式化，公告没有说明 QCD 和统一理论的全部结论都已完成形式化。

独立工作组（Michael R. Douglas、David J. Gross、Arthur Jaffe、Igor R. Klebanov、Nikita Nekrasov）在 10 月末[首份声明](https://www.kitp.ucsb.edu/sites/default/files/YM_working_group.pdf)中决定先审查再公开。11 月 10 日与 25 日，工作组已陆续公开纯 Yang–Mills 部分的 Lean 源码与两份评估（详见[独立工作组评估条目](#yang-mills-assessment-1)）；而 QCD 与统一补全的证明包仍未公开，Yang–Mills 千禧年问题要求的正质量隙同样不在现有结论中。

## 2026-10-19｜Siegel 零点：证明简化与有效常数

OpenAI 第 003 组的 *Uniform exclusion of Landau–Siegel zeros* 写道：存在统一的 $c>0$，使相应实特征 $L$ 函数的实零点 $\beta$ 满足 $1-\beta\ge c/\log q$，其中 $q$ 为导子，排除异常贴近 1 的零点；[形式化范围](https://github.com/openai/math/blob/1581d4cbdd69a0faf34b2089614fe2a814316a6a/lean/docs/003.md)另有说明。

10 月 19 日，[陶哲轩梳理](https://terrytao.wordpress.com/2026/10/19/a-sketch-of-the-proof-of-non-existence-of-siegel-zeroes/) Banks、Kerr 与 Ben Green 的后续解释，介绍 Green 的简化路线：构造一个非零整数，利用多项式在特定格点的取值和重数，同时控制它的通常绝对值以及在许多素数处的整除性，再比较两者得到所需的界。陶哲轩披露使用 SAIR 的数学模型辅助理解，并与多位数学家讨论。

10 月 20 日，他提出进一步量化常数的[公开挑战](https://terrytao.wordpress.com/2026/10/20/an-experimental-ai-math-challenge-using-tenth-discriminant-bounds-to-explore-arguments-ruling-out-siegel-zeroes/)，为假想的“第十个类数一判别式”寻找有效上界。这个挑战考察的是新方法的定量能力；类数一问题本身此前已有解答。

[准黎曼界追踪项目](https://github.com/GTimG/QuasiRiemannTracker)持续收集后续改进并区分提交与验证状态：截至 11 月 15 日，该项目经 CI 形式化验证的 Dirichlet $L$ 函数无零半平面最佳界已从最初的 $7/8=0.875$ 推进至 **$\theta \le 0.873345856106\ldots$**（引入精确连续体接触与九次多项式孤立根验证）。此外，10 月 28 日 Maksym Radziwill 在 Courant 研究所作了准黎曼猜想专题报告（见陶哲轩 [10 月 27 日预告](https://terrytao.wordpress.com/2026/10/27/the-quasi-riemann-hypothesis/)）。11 月 20 日，Levent Alpöge 将 OpenAI 此处排除 Siegel 零点的论证视为数域上“重数为 1 的 Stepanov 方法”，进而与 Claude 协作推进并发布了完整的黎曼猜想与 Dirichlet 广义黎曼猜想 Lean 证明（详见[11 月 20 日专章](#riemann-hypothesis-2026)）。

## 2026-10-08｜Busy Beaver：超过 Graham 数与一致性机器压缩

> **背景**：Busy Beaver 研究具有固定状态数且最终停机的图灵机，最多能运行多少步或留下多少个 1。此处构造主要按停机时纸带上的 1 的数量计分，依靠递推分析而非实际跑完全部步骤来证明下界。

[Jeffrey Ketchersid 与 Claude 智能体的项目](https://github.com/jeff87654/busy-beaver)给出 **10 状态机器计分超过 Graham 数**的证明。Aaronson 在 [10 月 12 日的更新](https://scottaaronson.blog/?p=10169)中记录，团队还将“停机当且仅当 ZFC 不一致”的机器从 393 状态压缩到 335 状态。

10 月 14-19 日，Mira-Cult 先给出 254 状态构造，mira-emmy 随后将其压缩到 **[253 状态](https://github.com/jeff87654/busy-beaver/tree/main/ZF)**，并给出 Coq 中的端到端等价性证明。10 月 22 日，仓库记录了负责人运行 Gemini Argon 得到的 $BB(7)$ 候选和机器检查证明，并注明尚未经过 bbchallenge 社区审阅。10 月底至 11 月中旬，仓库继续利用 Gemini Argon 与项目代理批量刷新 $BB(11)$ 至 $BB(21)$、$BB(25)$、$BB(30/32/34)$ 及多符号 $BB(4,4)$、$BB(5,3)$、$BB(5,4)$ 的快速增长层级下界，全部附带无额外公理的 Coq 证明。

这些结果给出了构造下界和更紧凑的一致性编码，但还没有确定 $BB(7)$、$BB(10)$ 的精确值。至于“停机当且仅当 ZFC 不一致”，这个等价性本身并不证明 ZFC 不一致。

## 2026-10-08｜AlphaProof Nexus：论文发表于 Science

10 月 8 日，DeepMind 的 [*Advancing Mathematics Research with AI-Driven Formal Proof Search*](https://doi.org/10.1126/science.aej2213) 发表于 *Science*，对应 [5 月 21 日公开的预印本](https://arxiv.org/abs/2605.22763)。论文报告的结果仍是在选定的 353 道 Erdős 开放题中解决 9 道、在 492 项 OEIS 猜想中证明 44 项。系统让语言模型提出并修改 Lean 证明，再根据检查器反馈迭代。这次主要是期刊发表，不是一轮新的实验。

## 2026-10-06｜OpenAI：批量公开大量研究成果

10 月 6 日，OpenAI 公开 **[372 组结果](https://github.com/openai/math/blob/1581d4cbdd69a0faf34b2089614fe2a814316a6a/CONTENTS.md)、722 篇手稿**；次日撤回三篇后，目录保留 **719 篇**。

[仓库记录](https://github.com/openai/math/blob/1581d4cbdd69a0faf34b2089614fe2a814316a6a/README.md)了约 4,000 个尝试问题，以及每项结果平均约三小时的 ChatGPT Pro thinking 等价算力。更新日志列出 **300/719 篇手稿的主要结果已有形式化，约占 42%**。独立条目之外的结果，按方向列在下表中。

| 方向       | 结果                     | 结论及适用范围                                               | 来源                                                         |
| ---------- | ------------------------ | ------------------------------------------------------------ | ------------------------------------------------------------ |
| 数论       | Catalan 常数             | 报告 $G=1-1/3^2+1/5^2-\cdots$ 无理；提供 Lean 入口。         | [论文](https://github.com/openai/math/blob/1581d4cbdd69a0faf34b2089614fe2a814316a6a/preprints/Catalans-constant-is-irrational-September-24-2026/paper.pdf) |
| 数论       | Artin 原根               | 对于不等于 −1 且不是完全平方数的整数 $a$，当 $x$ 充分大时，区间 $(x,2x)$ 内至少有 $c_a x/(\log x)^2$ 个素数以 $a$ 为原根。得到无穷性和下界，尚非精确密度公式。 | [论文](https://github.com/openai/math/blob/1581d4cbdd69a0faf34b2089614fe2a814316a6a/preprints/Primitive-roots-for-every-admissible-integer-base-October-4-2026/primitive-roots-all-integer-bases.pdf) |
| 数论       | 虚二次域模性             | 称所有虚二次域上的椭圆曲线都具有相应的模性，并匹配各处局部参数；延续 Caraiani–Newton 等人的工作，Bao Le Hung 已整理、推广相关论证。 | [论文](https://github.com/openai/math/blob/1581d4cbdd69a0faf34b2089614fe2a814316a6a/preprints/Modularity-of-elliptic-curves-over-imaginary-quadratic-fields-October-4-2026/paper.pdf)；[解读](https://galoisrepresentations.org/2026/10/08/a-brief-digest-of-some-new-openai-results/) |
| 代数几何   | CM 阿贝尔簇的 Hodge 猜想 | 称在 CM 阿贝尔簇上，所有维数和余维的有理 Hodge 猜想均成立，并联系有限域阿贝尔簇的 Tate 猜想；未覆盖一般光滑射影复代数簇，与下述撤稿路线不同。10 月 26 日新增 Lean 形式化，覆盖 CM 情形的主命题，未覆盖 Tate 等推论。 | [论文](https://github.com/openai/math/blob/1581d4cbdd69a0faf34b2089614fe2a814316a6a/preprints/The-rational-Hodge-conjecture-for-CM-abelian-varieties-October-6-2026/paper.pdf)；[新增形式化](https://github.com/openai/math/blob/7ef5c0cc5ca4b0e072b7a050fca09ab24bc6fa3a/lean/docs/032.md) |
| 算法       | 整数乘法                 | $n$ 位整数的确定性乘法位复杂度为 $O(n(\log n)^{1-\kappa})$，$\kappa=2^{-182}$；采用多带图灵机模型，突破 $n\log n$ 猜想界，尚无实用性能结论。 | [论文](https://github.com/openai/math/blob/1581d4cbdd69a0faf34b2089614fe2a814316a6a/preprints/Integer-multiplication-below-n-log-n-September-23-2026/paper.pdf) |
| 算法       | 精确离散 Fourier 变换    | 运算数为 $O(n(\log n)^{1-\delta})$，$\delta=10^{-13}$；采用精确复数算术，不对系数设界，并假设给定单位根；这不是浮点 FFT 或位复杂度结论。 | [论文](https://github.com/openai/math/blob/1581d4cbdd69a0faf34b2089614fe2a814316a6a/preprints/An-explicit-power-saving-for-the-exact-discrete-Fourier-transform-September-25-2026/main.pdf) |
| 图算法     | 完美匹配计数             | 给出一般图的完全多项式随机近似方案（FPRAS），可精确识别零计数；不是精确计算全部匹配数。 | [论文](https://github.com/openai/math/blob/1581d4cbdd69a0faf34b2089614fe2a814316a6a/preprints/A-Fully-Polynomial-Randomized-Approximation-Scheme-for-Perfect-Matchings-in-General-Graphs-September-23-2026/main.pdf) |
| 图算法     | 最大基数匹配             | 使用 $(n+m)^{1+o(1)}$ 次字操作，以至少 $2/3$ 的成功率找到一般图的精确最优匹配。 | [论文](https://github.com/openai/math/blob/1581d4cbdd69a0faf34b2089614fe2a814316a6a/preprints/Almost-Linear-Time-Maximum-Cardinality-Matching-in-Sparse-General-Graphs-September-24-2026/main.pdf) |
| 计算代数   | 素数域多项式分解         | 对二进制给出的素数 $p$，在关于次数 $n$ 和 $\log p$ 的多项式位时间内，确定性地分解稠密多项式，不依赖 GRH 或随机性。 | [论文](https://github.com/openai/math/blob/1581d4cbdd69a0faf34b2089614fe2a814316a6a/preprints/Deterministic-Polynomial-Factorization-over-Prime-Fields-October-4-2026/Deterministic-Polynomial-Factorization-over-Prime-Fields.pdf) |
| 量子计算   | 酉变换合成               | 任意 $n$ 量子比特酉变换可借助依赖该变换的经典布尔 oracle，由多项式规模量子电路以 diamond 范数误差至多 $1/2$ 实现；oracle 大小不限，未给出高效构造它的方法。 | [论文](https://github.com/openai/math/blob/1581d4cbdd69a0faf34b2089614fe2a814316a6a/preprints/Polynomial-Time-Unitary-Synthesis-from-a-Boolean-Oracle-October-5-2026/paper.pdf) |
| 量子计算   | 查询复杂度分离           | 对于总布尔函数，随机与量子查询复杂度之间实现了近四次方分离，使已知四次方上界在指数上最优；查询之间的计算不计成本。 | [论文](https://github.com/openai/math/blob/1581d4cbdd69a0faf34b2089614fe2a814316a6a/preprints/A-Nearly-Quartic-Separation-Between-Randomized-and-Quantum-Query-Complexity-October-5-2026/quartic-query-separation.pdf) |
| 数学物理   | 二维面积律               | 在有限平方格点上，具有统一全系统谱隙、有限程且局部作用有界的 Hamiltonian，其唯一基态满足熵面积律；配套 PEPS 近似的存在性不等于高效构造算法。 | [论文](https://github.com/openai/math/blob/1581d4cbdd69a0faf34b2089614fe2a814316a6a/preprints/A-two-dimensional-area-law-from-a-global-spectral-gap-September-24-2026/paper.pdf) |
| 数学物理   | 二维 $O(3)$ 模型         | 构造规范连续极限，得到唯一真空和正质量隙；同组论文还涉及 $O(n)$、$n\ge3$ 的正温度指数关联衰减及 $O(4)$ 质量渐近。不是[四维 Yang–Mills 问题](#yang-mills-qcd)的解答。 | [论文](https://github.com/openai/math/blob/1581d4cbdd69a0faf34b2089614fe2a814316a6a/preprints/The-canonical-massive-continuum-limit-of-the-two-dimensional-O3-model-October-4-2026/massive-continuum-o3.pdf) |
| 数学物理   | Bose–Einstein 凝聚       | 三维稀薄硬球气体在固定排斥距离、充分低密度及某个严格正温度下，热力学极限下的凝聚比例为正；包含粒子相互作用。 | [论文](https://github.com/openai/math/blob/1581d4cbdd69a0faf34b2089614fe2a814316a6a/preprints/Bose-Einstein-condensation-at-positive-temperature-in-the-dilute-hard-sphere-gas-October-5-2026/positive-temperature-hard-spheres.pdf) |
| 数学物理   | Heisenberg 铁磁体        | 报告有限程模型的自发磁化及三维低温 Bloch $T^{3/2}$ 定律，包含精确系数与相关修正。 | [论文](https://github.com/openai/math/blob/1581d4cbdd69a0faf34b2089614fe2a814316a6a/preprints/Blochs-Law-for-Finite-Range-Heisenberg-Ferromagnets-in-Three-Dimensions-October-5-2026/bloch-law-heisenberg.pdf) |
| 解析数论   | 二点 Chowla 猜想         | 报告普通平均下的二点相关性消失及修正后的二元 Elliott 猜想；区别于对数平均，未覆盖任意阶 Chowla 猜想。 | [论文](https://github.com/openai/math/blob/1581d4cbdd69a0faf34b2089614fe2a814316a6a/preprints/Ordinary-two-point-correlations-of-multiplicative-functions-September-24-2026/final.pdf) |
| 调和分析   | 挂谷                     | 报告三维挂谷极大函数猜想及四维挂谷集 Hausdorff 维数为 4；形式化已超出[已有的三维维数证明](#kakeya-3d-formalization)，但这批结果没有覆盖任意维；10 月 26 日已另行公布全维结果，见[局部平滑条目](#local-smoothing-kakeya)。 | [三维](https://github.com/openai/math/blob/1581d4cbdd69a0faf34b2089614fe2a814316a6a/preprints/The-Kakeya-maximal-conjecture-in-three-dimensions-September-23-2026/paper.pdf)；[四维](https://github.com/openai/math/blob/1581d4cbdd69a0faf34b2089614fe2a814316a6a/preprints/Every-four-dimensional-Kakeya-set-has-full-Hausdorff-dimension-September-24-2026/paper.pdf) |
| 凸几何     | Mahler 猜想              | 报告所有维数的对称、非对称体积乘积锐下界及取等情形，极值分别由 Hanner 多面体和适当中心化的单纯形达到。 | [对称](https://github.com/openai/math/blob/1581d4cbdd69a0faf34b2089614fe2a814316a6a/preprints/The-symmetric-Mahler-conjecture-and-its-equality-cases-September-22-2026/paper.pdf)；[一般](https://github.com/openai/math/blob/1581d4cbdd69a0faf34b2089614fe2a814316a6a/preprints/The-Mahler-Conjecture-for-General-Convex-Bodies-September-22-2026/paper.pdf) |
| 离散几何   | 平面单位距离着色         | 报告五种颜色仍不足，使平面色数只剩 6 或 7 两种可能；未确定精确值。 | [论文](https://github.com/openai/math/blob/1581d4cbdd69a0faf34b2089614fe2a814316a6a/preprints/The-Euclidean-plane-is-not-five-colorable-September-23-2026/paper.pdf) |
| 离散几何   | Borsuk 问题              | 构造 $\mathbb R^9$ 中不能由十个更小直径集合覆盖的紧集，降低反例维数；构造来自四维直线的秩一正交投影矩阵，不直接等同于有限点集版本。 | [论文](https://github.com/openai/math/blob/1581d4cbdd69a0faf34b2089614fe2a814316a6a/preprints/A-nine-dimensional-counterexample-to-Borsuks-covering-assertion-September-23-2026/paper.pdf)；[解读](https://gilkalai.wordpress.com/2026/10/21/progress-on-borsuks-problem-and-answer-to-tyi-60/) |
| 图论       | Hadwiger 猜想            | 给出 Hadwiger 猜想的反例，并称分数染色版本也不成立；与平面单位距离着色问题不同。 | [论文](https://github.com/openai/math/blob/1581d4cbdd69a0faf34b2089614fe2a814316a6a/preprints/A-counterexample-to-Hadwigers-conjecture-September-23-2026/paper.pdf) |
| 图论       | Sidorenko 猜想           | 以 35 个顶点、66 条边的连通二分图模式，反驳同态密度的一般下界，并影响相关 forcing 猜想。 | [论文](https://github.com/openai/math/blob/1581d4cbdd69a0faf34b2089614fe2a814316a6a/preprints/A-counterexample-to-Sidorenkos-conjecture-September-23-2026/paper.pdf) |
| 群论       | Thompson 群 $F$          | 报告 $F$ 非可和；该群不含非阿贝尔自由子群，不能用常见的自由子群障碍直接判断。10 月 13 日有 [人类重写版论文](https://arxiv.org/abs/2610.18360) 和 [与 AI 合作的回顾文章](https://justintatchmoore.github.io/homepage/10-6-2026.html) | [论文](https://github.com/openai/math/blob/1581d4cbdd69a0faf34b2089614fe2a814316a6a/preprints/Thompsons-group-F-is-nonamenable-September-23-2026/paper.pdf) |
| 环论       | 无挠群的群环             | 构造特征 2 上的非零零因子；另一篇给出 $ab=1$ 而 $ba\ne1$ 的直接有限性反例，并联系 nonsofic 群。不能直接推广到特征 0。 | [零因子](https://github.com/openai/math/blob/1581d4cbdd69a0faf34b2089614fe2a814316a6a/preprints/A-Torsion-Free-Group-Algebra-with-Zero-Divisors-September-23-2026/paper.pdf)；[直接有限性](https://github.com/openai/math/blob/1581d4cbdd69a0faf34b2089614fe2a814316a6a/preprints/A-Torsion-Free-Group-Algebra-That-Is-Not-Directly-Finite-October-4-2026/direct-finiteness.pdf) |
| 算子代数   | 自由群因子同构           | 报告 $L(F_2)$ 与 $L(F_3)$ 同构，推出相应插值自由群因子的同构；同构对象是 von Neumann 代数，自由群本身并不同构。 | [论文](https://github.com/openai/math/blob/1581d4cbdd69a0faf34b2089614fe2a814316a6a/preprints/An-isomorphism-of-the-free-group-factors-September-23-2026/An-isomorphism-of-the-free-group-factors-September-23-2026.pdf) |
| 概率       | 一般图渗流               | 在满足 $p_c<1$ 的无限、连通、局部有限、拟传递图上，临界键渗流没有无限簇；另报告非可和拟传递图上 $p_c<p_u$，两个阈值间存在非唯一性区间。 | [临界行为](https://github.com/openai/math/blob/1581d4cbdd69a0faf34b2089614fe2a814316a6a/preprints/No-percolation-at-criticality-on-quasi-transitive-graphs-September-24-2026/paper.pdf)；[非唯一性](https://github.com/openai/math/blob/1581d4cbdd69a0faf34b2089614fe2a814316a6a/preprints/Nonuniqueness-of-percolation-on-nonamenable-quasi-transitive-graphs-September-24-2026/paper.pdf) |
| 集合论     | 分割原则与选择公理       | 分割原则要求每个满射的目标集都能单射回原集合。论文报告：若 ZF 相容，则 ZF 加上分割原则、序数指标族的选择原则及选择公理的否定也相容。Lean 覆盖相对相容性结论；另一传递模型构造的端点还包含额外的大基数假设，形式化也未覆盖论文所述的全部保持性质。Asaf Karagila 的初读批评原文表述与引用，尚未认可其正确性。 | [论文](https://github.com/openai/math/blob/7ef5c0cc5ca4b0e072b7a050fca09ab24bc6fa3a/preprints/The-Partition-Principle-does-not-imply-Choice-September-24-2026/partition-principle-without-choice.pdf)；[形式化范围](https://github.com/openai/math/blob/7ef5c0cc5ca4b0e072b7a050fca09ab24bc6fa3a/lean/docs/244.md)；[Karagila 的评论](https://karagila.org/2026/openai-pp/) |
| 偏微分方程 | Vlasov–Maxwell           | 三维单物种相对论性系统的大初值全局经典解存在且唯一；要求初值相容、粒子密度光滑紧支撑，电磁场有限能量且各阶导数有界。系统不含 Landau 碰撞项。 | [论文](https://github.com/openai/math/blob/1581d4cbdd69a0faf34b2089614fe2a814316a6a/preprints/Global-classical-solutions-of-the-three-dimensional-relativistic-Vlasov-Maxwell-system-September-23-2026/paper.pdf) |

**撤稿与修订。** [10 月 7 日撤回的三篇](https://github.com/openai/math/blob/1581d4cbdd69a0faf34b2089614fe2a814316a6a/history.md)分别涉及分裂阿贝尔八维簇的 Weil 类、K3 曲面的 Kuga–Satake 对应及 K3 曲面乘积的有理 Hodge 猜想。[Lekili–Sheridan 于 10 月 22 日指出](https://arxiv.org/html/2610.30976v1)，论文混用自交符号约定，使构造留下次数为 2 的自交点，并在所分析情形下产生障碍，原先的无障碍 Lagrangian 浸入论证因此失效，需要新的数学输入修复。同日还有 14 篇修补了证明或澄清了条件，13 篇更新了引用，这些都不属于撤稿。CM 阿贝尔簇论文仍列于目录，使用另一条路线。

本节的批量发布统计和论文链接仍采用 10 月 12 日版本。10 月 26 日新增局部平滑和 ETH 两篇手稿后，目录增至 721 篇、373 组；11 月 23–24 日又先后补入 $\mathsf{VP}\ne\mathsf{VNP}$ 与第 379、380 组共 10 篇手稿（涵盖矩阵乘法精确指数 $9/4$、Valiant 谱系全分离、DFT/整数乘法对数指数 $1/2$、向日葵猜想、强多项式时间线性规划与多项式 Hirsch 反例，见上文 [11 月 23–24 日各条目](#matrix-mul-exact-2026)），使总目录增至 **730 篇、375 组**；12 月 4 日又补入第 381 组怪异四维球六篇手稿（见[四维光滑庞加莱猜想条目](#exotic-four-spheres-2026)）；这些更新见[新版本仓库](https://github.com/openai/math/blob/main/README.md)与[更新日志](https://github.com/openai/math/blob/main/history.md)。此外，OpenAI 该批手稿中的四维最小模型纲领论文已于 11 月 17 日由 Axiom Math 独立完成 Lean 形式化（见上文 11 月 17 日条目）。

**社区修订与验证审视。** 10 月 24 日，研究者在[陶哲轩博客](https://terrytao.wordpress.com/2026/10/24/oai-math-revised-a-community-hub-for-revising-openais-math-write-ups/)介绍 [`oai-math-revised`](https://github.com/mathcommunity/oai-math-revised/)，邀请大家共同改善手稿的可读性、补全引用，并建立可浏览的修订版本；项目侧重澄清陈述、依赖和证明，不为所收录论文作统一的正确性背书。11 月 13 日，袁新意、倪忆、孙晓明、肖梁、袁源、张瑞祥、郑凡等数学家又通过陶哲轩的[博客](https://terrytao.wordpress.com/2026/11/13/introducing-mathhelm-a-place-to-discuss-ai-generated-papers/)推出实名学术讨论平台 [**MathHelm**](https://mathhelm.org/)，集中收集对这批 722 篇手稿及其他 AI 论文的审读笔记与引用补充，并禁止用于 AI 模型训练。验证边界方面，Kevin Buzzard 在 [11 月 12 日文章](https://xenaproject.wordpress.com/2026/11/12/and-the-proof-is-checked-in-lean/)中指出，OpenAI 约 290 项附带 Lean 代码的条目中，约 38 项的形式化目标并非论文主定理（例如第 194 组宣称证明 Lech 重数猜想，Lean 代码实际仅涵盖推论 5.4），并强调评估 AI 生成的 Lean 证明须逐项核查陈述对齐、沙箱重编、Comparator 比对以及多独立内核复核（Lean 官方已于 10 月中旬起引入经验证内核 `con-leche` 与 [Lean Kernel Arena](https://leodemoura.github.io/blog/2026-10-15-lean-now-ships-with-verified-kernels/)）。

相关解读：[Aaronson 综述](https://scottaaronson.blog/?p=10169)；[Persiflage 数论解读](https://galoisrepresentations.org/2026/10/08/a-brief-digest-of-some-new-openai-results/)；[Kalai 综述](https://gilkalai.wordpress.com/2026/10/07/updates-sharing-ai-progress-on-mathematics-amazing-and-my-lecture-plans/)；[数学物理专家访谈](https://www.scientificamerican.com/article/the-most-exciting-claims-from-openais-heap-of-new-proofs/)。

<a id="quasi-rh-2026"></a>

## 2026-10-06｜准黎曼猜想：固定半平面的无零区域

> **背景**：黎曼猜想要求 $\zeta$ 函数所有非平凡零点的实部为 $1/2$；准黎曼猜想只要求存在固定 $\theta<1$，使实部大于 $\theta$ 的半平面无零。后者仍强于随高度增大而贴近实部 1 的经典无零区域。

OpenAI [第 003 组](https://github.com/openai/math/blob/1581d4cbdd69a0faf34b2089614fe2a814316a6a/preprints/The-Quasi-Riemann-Hypothesis-September-30-2026/paper.pdf)称，$\zeta(s)$ 及所有 Dirichlet $L$ 函数在 **$\operatorname{Re}(s)>7/8$** 的半平面无零，另一路线得到 **$\operatorname{Re}(s)>11/12$**。$7/8$ 结论还覆盖 $\mathbb Q(\sqrt{-3})$ 上的有限阶 Hecke $L$ 函数；主特征在 $s=1$ 的极点不在函数取值的通常论域内。

固定半平面界把零点统一推离实部 1，因而可以改善素数分布的误差估计。[Persiflage 的解读](https://galoisrepresentations.org/2026/10/08/a-brief-digest-of-some-new-openai-results/)讨论了它与既有无零区域的区别。但它没有证明零点全部位于临界线，也不覆盖任意数域、任意 $L$ 函数。仓库的 [Lean 范围说明](https://github.com/openai/math/blob/1581d4cbdd69a0faf34b2089614fe2a814316a6a/lean/docs/003.md)未包含论文全部后续应用。（此后在 11 月 20 日，Alpöge 与 Claude 公布了覆盖全部 Dirichlet $L$ 函数临界线的完整证明，见[11 月 20 日专章](#riemann-hypothesis-2026)。）

## 2026-10-06｜Hilbert 第十问题：有理数版本被证明不可判定

> **背景**：整数上的 Hilbert 第十问题已有否定答案。改问多项式是否有有理数解时，分母带来的自由度使整数版本的证明不能直接移植。

OpenAI [第 004 组](https://github.com/openai/math/blob/1581d4cbdd69a0faf34b2089614fe2a814316a6a/preprints/Hilberts-tenth-problem-over-the-rational-numbers-October-6-2026/main.pdf)称，不存在一个总能终止并正确判断任意整数系数多项式是否有有理零点的算法。输入允许任意变量数，结论是[一般有理方程求解的不可判定性](https://scottaaronson.blog/?p=10169)。

这并不排除具体方程或受限方程族存在有效算法。[Persiflage 的解读](https://galoisrepresentations.org/2026/10/08/a-brief-digest-of-some-new-openai-results/)特别区分了一般问题与曲线情形。

## 2026-10-06｜π：无理性指数达到 2

> **背景**：无理性指数衡量有理数逼近一个实数所能达到的精度。Roth 定理给出代数无理数的指数为 2，但不能直接用于超越数 $\pi$。

OpenAI [第 017 组](https://github.com/openai/math/blob/1581d4cbdd69a0faf34b2089614fe2a814316a6a/preprints/The-irrationality-exponent-of-pi-is-2-September-24-2026/paper.pdf)给出的结果是 **$\pi$ 的无理性指数为 2**：对任意 $\varepsilon>0$，当分母 $q$ 足够大时，所有 $p/q$ 都满足

$$
\left|\pi-\frac pq\right|\ge q^{-2-\varepsilon}.
$$

论文还得到 Flint–Hills 级数 $\sum_{n\ge1}1/(n^3\sin^2n)$ 收敛，其中角度使用弧度。[Persiflage 的解读](https://galoisrepresentations.org/2026/10/08/a-brief-digest-of-some-new-openai-results/)讨论了相关构造与参数优化。结论限制的只是渐近逼近指数，仍可能存在无穷多个误差达到 $q^{-2}$ 量级的有理逼近。

## 2026-10-06｜BSD 与 Goldfeld：低 Selmer 余秩与扭曲族密度

> **背景**：椭圆曲线是一类形如 $y^2=x^3+ax+b$ 的三次方程，其全体有理数解构成一个有限生成阿贝尔群，群中独立无穷阶生成元的个数称为**代数秩**——秩为 $0$ 意味着只有有限个有理数解，秩 $\ge 1$ 则有无穷多个。作为 Clay 七大千禧年大奖难题之一，**BSD 猜想**断言这个极难直接计算的代数秩，竟然精确等于由“曲线在模各素数 $p$ 下的解数”拼成的解析函数 $L(E,s)$ 在 $s=1$ 处的**零点阶数（解析秩）**，并给出了该点泰勒展开首项系数的精确公式（把离散数论解与微积分解析函数连了起来）。**Goldfeld 猜想**则进一步预测：把一条椭圆曲线按平方因子扭曲成一族曲线后，秩 $0$ 与秩 $1$ 应各占一半（高秩只占零比例）。

OpenAI [第 002 组](https://github.com/openai/math/blob/1581d4cbdd69a0faf34b2089614fe2a814316a6a/preprints/Exact-Birch-Swinnerton-Dyer-Formula-from-Low-Selmer-Corank-October-7-2026/exact-bsd-low-selmer-corank.pdf)称，当某个素数 $q$ 对应的完整 $q$ 幂 Selmer 群余秩为 0 或 1 时，成立秩等式、Tate–Shafarevich 群有限性及完整 BSD 首项公式。[第 006 组](https://github.com/openai/math/blob/1581d4cbdd69a0faf34b2089614fe2a814316a6a/preprints/Goldfelds-analytic-density-conjecture-and-the-2-converse-for-elliptic-curves-October-7-2026/paper.pdf)报告，每条有理椭圆曲线的二次扭曲族中，解析秩 0、1 分别具有 $1/2$ 的密度，平均解析秩趋于 $1/2$；扭曲参数取有符号无平方因子整数 $d$，按 $\lvert d\rvert$ 排序。

把两部分结合起来，论文称，对每条固定曲线，都存在一个密度为 1 的二次扭曲子族满足完整 BSD；一般高秩情形并未覆盖。10 月 15 日，Ashay Burungale 发表[技术解读](https://galoisrepresentations.org/2026/10/15/bsd-and-the-p-converse-guest-post-ashay-burungale/)，把论证与 Gross–Zagier、Kolyvagin、Iwasawa 理论及 Selmer 分布结果联系起来，并注明证明正确性仍在分析中。

## 2026-10-06｜Unique Games 猜想获证：近似算法的困难性阈值

> **背景**：对于最大割（Max-Cut）、顶点覆盖（Vertex Cover）这类 NP-难优化问题，一般难以快速求精确最优解，于是计算机科学退而求其次设计多项式时间**近似算法**（例如保证解不差于最优值的 $0.878$ 倍或 $2$ 倍）。但这些已知近似比究竟能不能再改进？**唯一博弈猜想（Unique Games Conjecture, UGC）** 是一个看似专门的约束满足难题（区分“几乎所有双变量一一对应约束都能同时满足”还是“最多只能满足极少比例”本身是 NP-难的），却在过去二十多年里意外成为近似算法领域的“总开关”：只要假设 UGC 成立，几十个经典组合优化问题的现有近似比立刻被锁定为不可逾越的理论极限。

OpenAI 第 102 组给出了 [UGC 的证明](https://github.com/openai/math/blob/1581d4cbdd69a0faf34b2089614fe2a814316a6a/preprints/The-Unique-Games-Theorem-September-23-2026/paper.pdf)，并给出 Max-Cut 的 Goemans–Williamson 近似比、Vertex Cover 的二倍阈值，以及 Min-UnCut 和有向反馈顶点集常数因子困难性的直接归约。相关最优性结论由此不再依赖 UGC 假设。

这里证明的是 NP-hardness：若能高效越过相应阈值，就能导出 NP 问题的多项式时间算法；但它本身并没有证明 $\mathsf P\ne\mathsf{NP}$。仓库公开了[五项形式化的范围说明](https://github.com/openai/math/blob/1581d4cbdd69a0faf34b2089614fe2a814316a6a/lean/docs/102.md)。[Dana Moshkovitz 的初读](https://scottaaronson.blog/?p=10169)认为构造不同于熟悉的 long code、short code，同时指出原文难读，引用和解释也不足；11 月上旬她在 UT Austin 作了三小时公开讲座，拆解 AI 发现的新型树状编码如何绕开 Long Code 与 Hadamard Code 的障碍（录像见 Aaronson [11 月 10 日博客](https://scottaaronson.blog/?p=10318)），完整可靠性分析与人类整理版论文仍在进行中。

## 2026-10-06｜L = RL = BPL：对数空间的去随机化

> **背景**：处理长度为 $n$ 的输入时，如果只给算法 $O(\log n)$ 比特的工作内存（大致相当于只能存常数个循环计数器或数组下标，比如在海量图上边走边查两点是否连通），能判定的问题集合记为确定性对数空间类 **$\mathsf L$**；若允许算法在计算中抛硬币做随机选择（单侧/双侧有界错误），则分别对应 **$\mathsf{RL}$** 与 **$\mathsf{BPL}$**。随机游走让 $\mathsf{RL}/\mathsf{BPL}$ 极易设计算法，但学界长期猜测“随机性并不会带来真正的额外计算能力”——能否在同样苛刻的对数空间内彻底**去掉随机性**（即证明 $\mathsf L=\mathsf{RL}=\mathsf{BPL}$），是计算复杂度与伪随机数理论的标志性核心难题。

OpenAI [第 103 组](https://github.com/openai/math/blob/1581d4cbdd69a0faf34b2089614fe2a814316a6a/preprints/Exact-Derandomization-of-Logarithmic-Space-L-equals-RL-equals-BPL-September-23-2026/paper.pdf)称 **$\mathsf L=\mathsf{RL}=\mathsf{BPL}$**，给出一种有效过程，把相应的随机机器（多项式时间、对数空间）转换为确定性对数空间判定器，同时保证运行时间为多项式。

这一[去随机化结果](https://scottaaronson.blog/?p=10169)消除了对数空间约束下随机性带来的能力差别，但一般多项式时间的去随机化问题 $\mathsf P=\mathsf{BPP}$ 仍未解决。目录提供了对应 Lean 入口。

## 2026-10-06｜矩阵乘法：复数域渐近指数不超过 9/4

> **背景**：矩阵乘法指数 $\omega$ 衡量 $n\times n$ 矩阵相乘的渐近算术复杂度，与固定大小矩阵需要多少次标量乘法是不同指标。

OpenAI [第 107 组](https://github.com/openai/math/blob/1581d4cbdd69a0faf34b2089614fe2a814316a6a/preprints/Matrix-Multiplication-Nine-Fourths-October-2-2026/paper.pdf)称，复数域上 **$\omega\le9/4=2.25$**，即对每个 $\varepsilon>0$，都存在算术复杂度为 $O_\varepsilon(n^{9/4+\varepsilon})$ 的算法。同组还改进矩形矩阵乘法，并给出任意固定域上的另一上界 $\omega<2.371054886006746$。

[形式化说明](https://github.com/openai/math/blob/1581d4cbdd69a0faf34b2089614fe2a814316a6a/lean/docs/107.md)分别列出复数域和一般域的命题。这里统计的是[算术运算次数](https://scottaaronson.blog/?p=10169)，不是大数位复杂度；它也不保证存在复杂度恰好为 $O(n^{2.25})$、常数因子又实用的实现。（后续重大进展：11 月 24 日 OpenAI 进一步证明了匹配下界，在任意域上将矩阵乘法指数精确锁定为 $\omega = 9/4$ 并反驳了 $\omega=2$ 猜想，见[11 月 24 日矩阵乘法条目](#matrix-mul-exact-2026)。）

## 2026-10-06｜Erdős 等差数列猜想：倒数和发散的整数集

> **背景**：Szemerédi 定理要求整数集有正密度；Erdős 的加强猜想只要求 $\sum_{a\in A}1/a$ 发散，允许密度趋于零。

OpenAI [第 159 组](https://github.com/openai/math/blob/1581d4cbdd69a0faf34b2089614fe2a814316a6a/preprints/Quasipolynomial-Bounds-for-Arithmetic-Progressions-September-23-2026/paper.pdf)称，对每个固定 $k\ge3$，不含非平凡 $k$ 项等差数列的 $A\subseteq\{1,\ldots,N\}$ 满足

$$
|A|\le C_k N\exp\!\left[-c_k(\log N)^{\varepsilon_k}\right],
\qquad c_k,\varepsilon_k>0.
$$

由这个界可以推出，任何倒数和发散的正整数集都包含任意有限长度的等差数列。这把此前关于三项等差数列的结果推广到了任意固定长度。目录列有形式化入口；[Kalai 的综述](https://gilkalai.wordpress.com/2026/10/07/updates-sharing-ai-progress-on-mathematics-amazing-and-my-lecture-plans/)将其与 Roth 定理及 Bloom–Sisask 的工作作了对照。

## 2026-10-05｜3SUM 与 APSP：真正次二次、次三次算法

> **背景**：3SUM 判断给定数列中是否有三个不同位置的数之和为零；APSP 计算图中所有顶点对的最短路。两者的二次、三次时间障碍，是细粒度复杂度中许多条件下界的基础。

10 月 5 日，Josh Alman 与 Virginia Vassilevska Williams [提交论文](https://arxiv.org/html/2610.06783v1)，给出了 **$O(n^{1.9992})$ 的 3SUM 算法**与 **$O(n^{2.9995})$ 的 APSP 算法**；后者的精细主定理给出指数 2.99942。整数版本在 word-RAM 模型中计时，数值或边权具有多项式大小。算法只计算瘦矩阵乘积中的指定元素，将任务转为不平衡稀疏三部图中的三角形计算，并通过归约把这些改进推进到 Exact Triangle、零权 $k$-Clique 等问题。

作者披露，Anthropic 内部的 Claude 在研究密码学的平均情形困难性时发现了算法，并将其扩展到最坏情形；这次会话产生约 1,600 万输出 token，期间没有人工输入。两位作者在 9 月获得结果及合作报酬，之后简化、加强并推广了算法，写成论文。

[Aaronson 指出](https://scottaaronson.blog/?p=10169)，这是固定正数幅度的指数改进，突破了相应版本的 3SUM/APSP 假设。项目公开了 [Lean 形式化](https://github.com/anthropics/formal-math/tree/main/3sum-apsp)，其中整数 word-RAM 的五个主要结论有对应端点；实数版本及部分归约的运行时间并未全部覆盖。论文仍为预印本。

## 2026-10-02｜Meta：六篇人机合作论文

10 月 2 日，Meta 公布了研究者使用 Muse Spark 1.1、1.2 完成的[六篇合作论文](https://research.meta.ai/blog/solving-open-research-problems-together)，其中五篇被项目方列为对开放研究问题的回答。数学家通过聊天界面引导研究，另一组研究者审读；论文分别标注人类与 AI 起草的部分。

高维概率论文给出高斯随机点椭球精确拟合的阈值，点数约为维数平方的四分之一；结论覆盖严格低于和高于阈值的情形，临界点仍未解决。偏微分方程论文证明，在相应维数条件下，质量临界双调和非线性 Schrödinger 方程的径向负能量解有限时间爆破。有限群论文利用模型生成的 GAP 程序找到 384 阶反例，否定“半阿贝尔群必为单项式群”的猜想。

其余三篇的工作分别是：刻画长度为三的特定 $\alpha$-cycle 的循环松弛何时精确；将曲线高度函数与 $p$-adic 弦论二点函数联系起来；给出演化代数分类判据的三维反例和替代刻画。团队还披露了椭球拟合、有限群和演化代数方向的独立同期工作。需要区分的是，公布的合作审读流程并不是期刊同行评审。

## 2026-09｜ζ(5)：无理性证明与 Lean 形式化

> **背景**：Apéry 证明了 $\zeta(3)$ 无理，但其他指定奇数点值的无理性仍需分别证明；已知无穷多个奇数点值无理，并不能直接推出 $\zeta(5)$ 无理。

A. Fauzan 的[《$\zeta(5)$ is irrational》](https://zenodo.org/records/22826419)手稿日期为 9 月 17 日。9 月 23 日，[`mo271/zeta5` 项目](https://github.com/mo271/zeta5)提交了完整的 Lean 形式化，并接入 Comparator 检查；Epoch 随后将[对应的 FrontierMath 开放问题](https://epoch.ai/frontiermath/open-problems/apery-irrationality)标为 **Solved (human + AI)**。证明通过构造整数系数多项式，使其在 $\zeta(5)$ 处的值严格为正且衰减足够快，从而排除有理性。

形式化对原稿作了调整：修改素数分段阈值、秩损失估计和局部赋值论证，改用较弱但已经足够完成证明的衰减估计。据仓库记录，主定理只依赖 Lean 标准公理。形式化仓库记录了作者和手稿日期，不过没有明确说明原始研究使用的是哪个模型。

## 2026-09｜MVUEH：人机协作恢复 1941 年 Enigma 消息

> **背景**：Enigma 的转子、环设置和插线板共同决定每个字母的替换；短电文即使有已知词，也可能受到抄本差异和密钥流程的影响。在这项工作之前，[1941 年德国陆军电文 MVUEH 的存档](https://cryptocellar.org/bgac/1941-msg-list.html)仍将其标为未解。

9 月 14-15 日，Carter Leffen 主导调查，使用 GPT-6 Astra 和专用代理检索历史资料、比较模糊字母、编写 Enigma 模拟器和搜索程序，并复核候选密钥。[公开项目](https://mvueh-enigma-solved.carterl.chatgpt.site/)给出一组设置：转子 II–V–III、反射器 B、环 H–M–F、正文窗 R–W–D，以及十对插线；它能同时解释 82 个正文字符和独立的 GTA/KCI 报头。机器字面输出保留 `BTTE` 和 `WASCHBBSCH` 等拼写，`Bitte`、`Waschbusch` 及标点属于编辑性解释。

[媒体引述 Leffen](https://the-decoder.com/openais-gpt-6-astra-decrypts-a-nazi-radio-message-in-ten-hours-that-went-unsolved-for-83-years/) 称模型约运行十小时，但[项目页面记录](https://mvueh-enigma-solved.carterl.chatgpt.site/download/completion-report.md)的是跨两日的研究过程，未单独统计人类工作与模型推理时长。设定目标、选择线索和作出关键判断的仍是人类。项目公开了搜索数据、代码和复现材料。不过，结论依赖项目声明的转子、反射器、插线、字母候选范围和 `ROSENOWROSENOW` crib 等假设，不能证明所有 Enigma 配置下的唯一性。消息的签名、具体 Rosenow 地点和历史转发关系仍待密码史、德语及档案专家独立评阅。

## 2026-09｜四臂多骨牌：完整分类与 Lean 验证

[9 月 11 日提交的论文](https://arxiv.org/abs/2609.13641)研究在方格中心连接四条直臂的多骨牌，按它们能否铺满矩形、条带、半平面和整个平面等情形作了完整分类，并给出 Lean 4 形式化。作者说明，分类延续 2020-2021 年的人类工作，后续证明开发与形式化工作得到 AI 协助，Lean 检查覆盖分类命题及有限证书。

<a id="kakeya-3d-formalization"></a>

## 2026-09｜三维挂谷：连接两项形式化开发

> **背景**：挂谷集在每个方向上包含单位线段。三维挂谷猜想要求这些集合的 Hausdorff 维数为 3；“粘性”条件下的 Assouad 维数估计是证明中的一个重要组成部分，两种维数不能直接混用。

[南开大学郭少明等人与字节跳动 Seed AI4Math 团队的项目](https://github.com/M32026/3d-sticky-kakeya)形式化了 Wang–Zahl 的粘性挂谷 Assouad 维数下界，即所引论文的 Theorem 5.2，并提供了 Wolff 的 hairbrush 估计等配套理论。单看这个形式化端点，它只是完整三维证明所需的一项输入。

Numina 的 [`kakeya-3d` 项目](https://github.com/project-numina/kakeya-3d)则提供连接层，将前述结论转为其核心证明需要的 `StickyFrostmanHypothesis`，同时处理两项开发在覆盖条件和定义上的差异。README 区分了保留该假设的核心定理与消去该假设的 `Unconditional.KakeyaDimensionThree`；后者断言三维紧挂谷集的 Hausdorff 维数为 3。

两个仓库的公开说明称，连接后的端点不使用项目自定义公理或 `sorry`，只依赖 Lean 标准基础。复现需要使用固定的外部依赖，并运行完整检查，默认的核心构建不足以覆盖连接层。换句话说，这里做的是既有人类证明的形式化与集成。

## 2026-09｜Komlós：与维数无关的符号和界

> **背景**：Komlós 问题问，一组欧氏范数不超过 1 的实向量，能否分别选择正负号，使向量总和的每个坐标的绝对值都受同一个通用常数控制。

9 月 10 日，Lu、Guo 与 Fang [提交预印本](https://arxiv.org/abs/2609.11189)，给出了常数 $3\sqrt{2\pi}$ 的界，不依赖维数或向量数量。论文同时推出集合系统的着色不平衡小于 $3\sqrt{2\pi t}$，达到 Beck–Fiala 猜想要求的平方根量级。

作者将证明发现归于 Odin。这篇预印本还没有独立的形式化验证或外部审阅结论，常数是否最优也没有证明。

## 2026-09｜Navier–Stokes：强迫爆破解与发布争议

> **背景**：三维不可压 Navier–Stokes 的存在性与光滑性问题，研究由光滑初值出发的解是否会产生有限时间奇点。Clay 的 C/D 版本允许满足指定光滑性和衰减或周期条件的外力；“带外力”本身不能作为不符合问题的理由。无外力 $f=0$ 的情形仍是另一个需要明确区分的结论。

9 月的发布与回应按时间列在下面。

- **9 月 3 日前后：传言与澄清。** 据 [36Kr 转述](https://eu.36kr.com/en/p/3971371138855176)，陶哲轩用 Navier–Stokes 举例讨论 AI 研究的假设性场景，后来澄清自己并不知道已有重大新进展。该澄清早于随后成果的公布。
- **9 月 7 日：Buckmaster–Alpöge 发布。** 两人公开光滑外力下不可压多孔介质、Boussinesq 与[三维 Euler 方程的有限时间奇点结果](https://cims.nyu.edu/~tristanb/euler.pdf)及形式化材料。[Buckmaster 的声明](https://cims.nyu.edu/~tristanb/statement.pdf)说，Boussinesq 与 Euler 的进展在 8 月 15 日取得、8 月 22 日完成 Lean 验证；他们还认为已经得到低耗散 Navier–Stokes 的结果，但当时未完成验证，故未发布。声明强调这是个人合作，使用 Claude、Codex 与 Astra，并明确将基础路线归于 Córdoba 与 Martínez-Zoroa。
- [**9 月 8 日：OpenAI 发布。**](https://openai.com/index/navier-stokes-solution/) 据公告中的媒体引文及 [*Quanta*](https://www.quantamagazine.org/ai-has-solved-one-of-maths-1-million-millennium-prize-problems-20260908/) 报道，OpenAI 的内部模型组织约 10,000 个智能体，用 88 小时得到 Navier–Stokes 强迫爆破证明，再用约 17 小时完成形式化。OpenAI 称结果覆盖 Clay 的相应版本，并表示不申领奖金。公司同时发布证明与形式化材料。
- **9 月 7-8 日：优先权与沟通争议。** Buckmaster 的公开声明说，OpenAI 在听到其研究传言后加速投入；他还称，在 9 月 6 日的通话中，Bubeck 要求在拟议的发表安排中排除 Alpöge 署名，并使用涉及其职业生涯的施压措辞。以上通话内容来自 Buckmaster 的陈述。他同时明确写道，当时没有看过 OpenAI 的证明，不知道模型如何工作，也不知道自己的数据是否被使用。
- **9 月 8 日的 OpenAI 回应。** 据 [*The Decoder*](https://the-decoder.com/openai-researcher-allegedly-pressured-mathematician-to-drop-anthropic-co-author-from-math-breakthrough-paper/) 引述公告与发布会，OpenAI 承认在听到传言后于 9 月 1 日集中投入，称 9 月 6 日已完成证明和形式化，并曾提议共同发布公告。公司否认研究人员或智能体在对方公开前看过其工作，否认定向访问用户数据；同时说不能完全排除去标识化产品使用数据帮助改进模型的可能性。公司承认 Buckmaster–Alpöge 的 Euler 结果具有优先权，并强调两方 Euler 命题分别为 forced 与 unforced。训练数据是否影响了结果，现有公开材料还不足以让人独立判断。
- **9 月 11 日：Clay 声明。** [Clay 研究所](https://www.claymath.org/news/navier-stokes-announcement/)表示正与数学界共同关注该问题“似乎已经解决”（*apparently been settled*）的消息，并将依既定规则评估成果与归属，强调程序不会仓促。这既不是最终确认，也不是评奖结论。

[Nature 的报道](https://www.nature.com/articles/d41586-026-02842-5)也讨论了发布与归因争议。在这轮公告发布时，强迫版本的解答及形式化材料已公开，正式评估仍在进行。

10 月 6 日，Alexander Bastounis、Fabian Circelli、Anders C. Hansen [提交论文](https://arxiv.org/abs/2610.08144)，以 OpenAI 的 Navier–Stokes 材料为例，指出自然语言证明自动翻译成 Lean 时可能存在语义不一致。他们质疑的是形式化命题与原文是否对应，并没有据此证明目标 PDE 定理为假。

10 月 13 日，*Scientific American* [采访正在阅读证明的专家](https://www.scientificamerican.com/article/openais-blockbuster-navier-stokes-proof-isnt-what-we-thought-it-was/)。Gonzalo Cao-Labora 等人指出，最终论证与先前被引用的 Córdoba–Martínez-Zoroa 路线存在明显细节差异；两者都使用外力，并不意味着构造相同。这修正了 9 月讨论中对证明路径的部分判断，但模型的数据来源仍无法据此确定。[10 月 17 日的报道](https://the-decoder.com/mathematicians-say-openai-doesnt-understand-its-own-navier-stokes-proof/)转述了这轮审读。在机械核查层面，[Lean Kernel Arena](https://arena.lean-lang.org/test/navier-stokes-euler/) 的测试显示其 2,860 万行导出证明已通过 `nano-lean`、`gruszka`、`sokonanoda` 等多个独立内核检查；不过正如 Buzzard 在 [11 月 12 日文章](https://xenaproject.wordpress.com/2026/11/12/and-the-proof-is-checked-in-lean/)中指出，多内核通过检验的是 Lean 形式化命题本身，并不能自动消除 PDF 自然语言稿与 Lean 代码之间的语义分歧。另外，11 月 20 日 Alpöge 与 Buckmaster 另行公布了**无外力（$f=0$）** 三维 Euler 与 Navier–Stokes 爆破证明及 Lean 形式化（见[11 月 20 日无外力流体条目](#unforced-ns-2026)）。截至 11 月 22 日，仍未查到 Clay 研究所对上述流体成果的最终裁定。

## 2026-09｜正曲率：S³ × S³ 度量的反例报告

> **背景**：Hopf 符号猜想的正曲率分支预言，正截面曲率的闭偶数维流形具有正 Euler 示性数。$S^3\times S^3$ 是六维流形，Euler 示性数为零。

9 月 6 日，Guo、Lu 与 Fang [提交预印本](https://arxiv.org/abs/2609.11980)，称在 $S^3\times S^3$ 上构造了光滑且具有严格正截面曲率的度量；若论证成立，这一构造将反驳上述正曲率分支。作者将度量和证明发现归于 Odin，并提供曲率计算代码链接。

这篇预印本还没有独立审阅结论；Hopf 猜想的负曲率分支和 $S^2\times S^2$ 的正曲率问题，都不在它的讨论范围内。

## 2026-09｜费马大定理：已有证明完成端到端形式化

> **背景**：费马大定理断言 $n>2$ 时，$a^n+b^n=c^n$ 没有正整数解。Wiles 与 Taylor–Wiles 的证明已于 1995 年发表，形式化工作的难点在于连接其庞大的理论依赖。

9 月 4 日，据 [Anthropic 公告](https://www.anthropic.com/research/formalizing-fermats-last-theorem)，Claude 在 Prove2Me 平台上经过约 11 天的协作，生成约 1,300 万行 Lean 代码，最终证明使用约 29,500 个中间定理。其路线遵循 Darmon、Diamond 与 Taylor 对原证明的阐述；研究者提供了少量高层指导，系统复用了 Mathlib、Kevin Buzzard 领导的 FLT 项目与 `flt-regular` 的部分工作。

[公开仓库](https://github.com/anthropics/fermats-last-theorem)提供 Lean 构建、独立检查器和命题比较程序。这项成果是已有定理的机器检查版本，代码行数也包含代码展开和工程组织带来的开销。11 月 9 日，Anthropic 在 [Claude Fable 5.2 发布说明](https://www.anthropic.com/claude-fable-and-mythos-5-2)中进一步报告：约 1,000 个 Fable 5.2 智能体在给定 60 条目标陈述、一句话经典路线概要、相关定义及初版中 47 条已证引理的条件下，仅用 **30 小时**便重新完成费马大定理的完整 Lean 形式化，动作 token 降至初版三分之一，代码长度缩短为七分之一（同等配置下的 Opus 5.5 在 30 小时内仅完成约 26%）。

## 2026-09｜Köthe：矩阵形式反例与后续论文

> **背景**：Köthe 猜想问两个 nil 左理想之和是否仍为 nil。nil 指每个元素都幂零，不等于存在统一次数使整个理想的幂为零。它有多个已知等价版本。

Epoch AI 的 [LeanOpenProblems 评测](https://github.com/tadamcz/koethe)中，预发布版 GPT-6 Astra 找到矩阵形式的反例：某个环中存在 nil 双边理想 $I$，但 $M_2(I)$ 含有非幂零元素。项目称，模型在隔离环境中自主搜索；检查器确认，其证明对应的正是给定矩阵命题的否定，且只依赖标准公理。

Tom Adamczewski、Bernhard Böhmler 与 René Marczinzik 于 9 月 7 日提交[后续论文](https://arxiv.org/abs/2609.07996)，将构造推广到任意可数域，并解释如何得到原始左理想表述的反例。仓库特别说明，**矩阵版本与原始版本的等价关系没有在该 Lean 项目中形式化**。

## 2026-09｜反馈顶点集：新的二近似证明路线

> **背景**：反馈顶点集要求删除数量尽可能少或总成本尽可能低的顶点，使无向图无圈。二近似算法保证成本至多为最优解的两倍，这个近似比在 1990 年代就已有算法达到。

9 月 3 日，Chandrasekaran、Chekuri 与 Kulkarni [提交论文](https://arxiv.org/abs/2609.04414)，证明相关线性规划的每个基本可行解中，都有一个取值至少为 $1/2$ 的变量，回答了 Fiorini 的极点性质猜想，并据此给出迭代舍入二近似算法。

作者说明，在向模型输入已有证明笔记后，Claude Opus 4.7 与 Gemini 3.1 Pro 提出了 Hasse 森林及计数引理的关键思路；人类研究者发展了后续论证、边版本与算法。这项工作的进展在于结构定理和算法路线，近似比仍然是二倍。

## 2026-09｜临界渗流：全维格点结论的 Lean 证明

> **背景**：对 $\mathbb Z^d$ 上最近邻 Bernoulli 键渗流，问题是临界概率 $p_c$ 下，原点所在的开簇是否几乎必然有限，即 $\theta(p_c)=0$。

[Anthropic 公布的项目](https://github.com/anthropics/formal-math/blob/795efb86f191735c5481675763537cfb4ff37e55/percolation/README.md)给出了适用于所有 $d\ge2$ 的结论。其路线是先证明 Kozma–Nitzan 的第 3 猜想，再形式化 Kozma–Nitzan 把该不等式归约为临界渗流结论的定理，以及所需的既有结果。

所引固定版本的 README 说明：主定理只依赖 Lean 的标准公理，解答中没有 `sorry`，但用于命题比较的 `Challenge.lean` 有意保留了两个占位符。项目也明确表示，成果尚未接受作者以外的独立审查。项目没有声称解决 Kozma–Nitzan 的第 1、2、4 猜想，结论也没有推广到位点渗流、其他格或任意模型。

## 2026-08 至 2026-09｜PrimeGaps186：素数间隔的条件形式化

> **背景**：$\liminf_{n\to\infty}(p_{n+1}-p_n)\le186$ 表示无穷多次出现不超过 186 的相邻素数间隔，不是所有相邻素数都相距至多 186。可容许位移集指对每个素数 $p$，位移的剩余类都不占满模 $p$ 的全部剩余类。

OpenAI 的项目从外部输入推出 $\mathrm{DHL}[40,2]$：对每个含 40 个位移的可容许集合，都有无穷多个平移，其中每个平移至少包含两个素数；再用直径为 186 的显式位移集推出目标间隔界。

OpenAI 9 月的 [GPT-6 Astra 官方介绍](https://openai.com/index/gpt-6-astra/)正式公布了这一结果以及大素数间隔的改进。[短间隔论文](https://cdn.openai.com/pdf/51126fac-1b68-4128-9666-c908bcc16033/short_gaps.pdf)给出
$\liminf_{n\to\infty}(p_{n+1}-p_n)\le 186$，相较此前的 246 更强；论文还记录了 Julia Stadlmann 同期独立将界改进到 240 的工作。[大间隔论文](https://cdn.openai.com/pdf/51126fac-1b68-4128-9666-c908bcc16033/long_gaps.pdf)把
$G(X)$ 的下界提高为
$G(X)\gg \log X(\log_2 X)^2\log_4 X/(\log_3 X)^2$，比此前的相应估计多出一个 $\log_2 X$ 因子。两篇论文均将证明发现归于 Astra。

[仓库](https://github.com/openai/PrimeGaps186)明确保留三条项目公理：一个三元 Kloosterman 和估计、一个二元 Kloosterman 和相关估计，以及数值积分上界。前两项引用已有数学文献，但未在本项目中证明；后一项涉及 104 个外积分、45 个内积分和 3 个封顶界，由独立 Python/FLINT 计算证书核对。运行数值证书不会自动消去 Lean 中的相应公理，且仓库说明其测试使用了未随库提供的修正版 FLINT 构建。

所以，这个项目属于依赖外部文献与计算证书的**条件形式化**。首次公开日期尚未确认，按 8-9 月记录。

## 2026-08｜Cyphral Distich：历史密码的解读

Thomas Urquhart 在《Logopandecteision》末尾留下了两行各含 32 个数的密码。[Vals AI](https://www.vals.ai/blogs/fable-solves-cyphral-distich) 于 **8 月 31 日**称，Claude Fable 5.1 找到了以书中 32 条 Proquiritations 为密码本的取字规则：对每行密文的第 $i$ 个数 $k$，到第 $i$ 条 Proquiritation 取第 $k$ 个词的首字母。两行分别得到：

```text
O GOD UPHOLD KING CHARLS THE SECOND AND
MAKE HIM THE SUPREME RULER OF THIS LAND
```

实验者记录耗时约 44 分钟、176,000 token，运行过程中没有人工追加提示；一处拉丁语 `hinc inde` 需要按一个词组处理。解读与行长、押韵和作者的政治背景相符，也可按公开规则复核。

## 2026-08｜椭圆曲线：有理点秩下界达到 31

> **背景**：椭圆曲线有理点群的秩，是其自由部分独立生成元的数量。展示足够多的线性无关有理点，可以证明一个秩下界；精确秩还需要相应上界。

[Epoch AI 记录](https://epoch.ai/frontiermath/open-problems/elliptic-curve-rank)：8 月 20 日公布一条秩至少为 30 的曲线，8 月 23 日又公布一条秩至少为 31 的曲线，均归于 Claude、Levent Alpöge 与 **Ava Howell**。此前纪录是 Elkies 与 Klagsbrun 于 2024 年构造的秩至少为 29 的曲线。

不附加任何假设时，得到的是 30 与 31 的下界。该页面另注明，在假设 BSD 和 GRH 成立时，对应曲线的精确秩分别为 30 和 31。

## 2026-08｜常标量曲率：YTD 版本的反例报告

> **背景**：Yau–Tian–Donaldson（YTD）有不同几何语境下的表述。一般极化流形上的常标量曲率 Kähler 度量，与 Fano 情形的 Kähler–Einstein 度量不是同一个命题。

8 月 19 日，Jihao Liu [提交预印本](https://arxiv.org/abs/2608.19301)，构造了一个光滑极化复射影五维簇，并称其为 K-polystable，但不具有常标量曲率 Kähler 度量，以此反驳相应的 YTD 表述。

论文附有与 Bin Dong、Guoxiong Gao 合作的 AI 使用报告，列出 GPT-5.6-sol、Fable 5 与 Danus 的贡献。这篇预印本还没有外部独立检查记录；结论也不涉及已知的 Fano Kähler–Einstein 对应定理。

## 2026-08｜Talagrand：布尔卷积界的证明报告

> **背景**：Talagrand 的布尔卷积猜想研究超立方体上的噪声卷积，要求一种大值集估计不随维数恶化。

8 月 16 日，Junwei Lu、Shengtao Guo 与 Ethan X. Fang [提交论文](https://arxiv.org/abs/2608.15515)，称对每个固定的噪声参数 $0<a<1$，都给出了 $C_a/\sqrt{\log u}$ 的弱型估计，其中常数只依赖 $a$，不依赖维数。

论文将证明发现归于 Odin Automatic AI Research Agent，并说明其建立在既有反向热流、布尔桥及局部误差方法之上。目前引用的材料中，还没有独立审阅或形式化验证。

## 2026-08｜三块 ADMM：恒等约束块的非收敛反例

[8 月 14 日提交的论文](https://arxiv.org/abs/2608.14396)称：即使前两个块是强凸二次函数、第三个约束块为恒等映射，直接三块 ADMM 也可能产生有界而不收敛的周期 66 轨道；作者还给出另一个模型流程得到的周期 23 证书。研究者使用 Codex 与 GPT-5.6 Sol 构造反例，并作了精确分段仿射检查，同时比较了 Kimi K3 的独立路径。反例否定了该类算法的一般收敛保证，论文仍为预印本。

## 2026-08｜Grothendieck 常数：显式改进与持续人机协作

> **背景**：实 Grothendieck 常数 $K_G$ 衡量一类双线性优化中，向量松弛相对符号解的最大差距。它联系半定规划、图优化与量子信息，精确值仍未知。

Alan Li、Rahul Saha、Anton Xue、Swarat Chaudhuri、Adam Klivans、Pravesh Kothari 与 Raghu Meka 的[数学论文](https://arxiv.org/html/2606.03991v3)给出

$$
K_G<\frac{\pi}{2\log(1+\sqrt2)}-10^{-5}.
$$

2011 年的结果只说明 Krivine 上界存在正改进，这次则给出了显式的量化结果。论文初稿于 6 月 2 日提交，8 月 11 日修订；搜索使用 Claude Code，最终数值不等式由 Arb 区间算术控制舍入误差。

8 月 11 日提交、14 日修订的[协作回顾](https://arxiv.org/html/2608.11195v3)另给出了经作者核验的下界 $K_G\ge6\pi/11$。研究系统先用 GPT-5.5 Pro、后用 GPT-5.6 Sol 推理，并用 Claude Code 编写和检查程序，运行约 240 轮；人类在搜索停滞时调整问题与方向。回顾还列出更强的候选界，但区分了系统检查与作者核验，其中一个早期数值已撤回。[普林斯顿的采访](https://www.cs.princeton.edu/news/ai-great-math-does-it-know-how-do-research)介绍了这项持续研究中的分工。

## 2026-08｜Hadamard：668 阶矩阵的构造记录

> **背景**：Hadamard 矩阵的元素为 $\pm1$，任意两行都正交。除一阶和二阶外，阶数必须是四的倍数；是否每个这样的阶数都存在 Hadamard 矩阵，仍是更广的猜想。

[Epoch 的 8 月更新](https://epoch.ai/frontiermath/open-problems/hadamard)记录，由三位人类研究者与 Claude 组成的团队公布了编码为谜题的构造，覆盖了 2,000 阶以内此前尚缺实例的所有可行阶数，其中包括 668 阶。

Epoch 暂将该题标为 AI 解决，同时明确说明，若后续材料显示核心数学思路有重要人类贡献，将调整这一归类。构造补齐的只是有限范围内的实例，并没有证明所有阶数的 Hadamard 猜想。

## 2026-08｜zeta 零点：临界线比例超过三分之二

> **背景**：黎曼猜想要求所有非平凡零点都在 $\operatorname{Re}(s)=1/2$ 上。研究“渐近来看，至少有多少比例的零点在该线上”，则是一个较弱的问题，还须区分重数、单零点和互异零点的统计。

8 月 10 日，[Anthropic 公告](https://www.anthropic.com/research/riemann-zeta)称，其内部 Claude 模型改进了这一比例界。Levent Alpöge 与 Ralph Furman 在[随后的论文](https://arxiv.org/abs/2608.13637v2)中写道：按重数计数，至少三分之二的非平凡零点是临界线上的单零点，至少六分之五是互异零点；采用 Montgomery–Taylor 窗口后，常数分别为 0.6725 和 0.8362。论文注明，证明由 Claude 发现，作者负责检查和阐述，并提供 [Lean 形式化](https://github.com/anthropics/formal-math/tree/main/zeta23)。

公告用约 41.6% 描述原纪录，精确比较应以论文对统计量的定义为准。

即使类似的渐近比例达到 100%，也可能还有有限个或密度为零的线外零点，所以仍推不出完整的黎曼猜想。

## 2026-08｜M23：人类主导的逆 Galois 构造

> **背景**：逆 Galois 问题问每个有限群能否作为有理数域某个 Galois 扩张的群出现。Mathieu 群 $M_{23}$ 是散在有限单群实现计划中最后未解决的一例。

8 月 9 日，Huang、Jackson、Lee、Poonen、Pries 与 Zhang 提交[实现 $M_{23}$ 的论文](https://arxiv.org/abs/2608.08538)。[Shaowu Zhang](https://www.shaowuzhang.com/files/how-we-found-m23.pdf) 随后解释，AI 帮助生成与测试代码、组织计算和排查失败，但选择计算对象、改变坐标与发展约化方法等关键决策来自人类研究者。

尤其在模型建议继续提高数值精度时，团队通过改变坐标解决了瓶颈。最终的数学结论用 Magma 与 PARI/GP 作了严格检查，不依赖 AI 的判断。[Epoch](https://epoch.ai/frontiermath/open-problems/inverse-galois) 将该项归为 **Solved (human)**，属于人类主导、AI 辅助计算的研究。

## 2026-08｜HJO 恒等式：a = 3 层的无限族

> **背景**：Huang–Jiang–Oblomkov（HJO）猜想把有限域上满足 $X^a=Y^b$ 的可交换幂零矩阵对计数与 $q$ 级数及模形式乘积联系起来。参数 $a$ 的不同层对应不同恒等式族。

8 月 6 日提交的 [Lau–Ono 论文](https://arxiv.org/abs/2608.05480)证明了完整的 $a=3$ 层，得到一族新的 Rogers–Ramanujan 型恒等式；8 月另有 [Huang、Lau、Ono 与 Paule 的论文](https://arxiv.org/abs/2608.15219)给出四个具体情形及相关中间恒等式。

两篇论文都记录了 AxiomProver 的 Lean 验证。关于完整层的论文明确说，形式化将已有文献结果作为假设，并未从 Lean 基础展开全部依赖；结论限于 $a=3$。

## 2026-08｜Sendov：候选证明与 Lean 检查记录

> **背景**：Sendov 猜想问：次数至少为二且所有零点都在单位闭盘内的复多项式，是否每个零点的 1 邻域内都有一个导数零点？

8 月 5 日，Lech Mazur 发布计算机辅助证明手稿，[ProofAtlas](https://www.proofatlas.ai/formalizations/sendov-conjecture/) 将 GPT-5.6 Pro 列为探索、策略、计算、纠错与写作的贡献者。页面收录 1,160 个第一方 Lean 文件，计 92,816 行，并记录形式命题 `Sendov.sendov_conjecture` 的成功构建和标准公理审计摘要。

但页面也明确说明：Lean 开发不是手稿的逐行翻译，也没有验证配套的 Python 程序；**形式命题与非形式猜想的对应关系尚未审查，ProofAtlas 对成果的接纳审查也尚未完成**。所以，目前它仍是一个带有 Lean 检查记录、等待独立审查的候选证明。

## 2026-08｜Crouzeix：矩阵函数界的证明预印本

> **背景**：Crouzeix 猜想将矩阵函数的算子范数，与函数在矩阵数值域上的最大绝对值联系起来，猜测其中的通用常数可取 2。

[8 月 4 日提交、8 月 17 日修订的论文](https://arxiv.org/abs/2608.03841v2)中，Emiel Lorist 与 Felix Schwenninger 称证明了这一猜想。证明的关键是一个关于 2-dilation 的扰动引理，随后将其用于双层势表示中的函数迭代。

作者的 AI 使用说明记录，GPT-5.6 Sol Pro 帮助梳理既有估计，并提出统一控制迭代误差的思路；最终证明由人类发展、核验并撰写成文。论文目前还是预印本，也还没有独立的形式化验证或期刊审稿结论。

## 2026-08｜Astra：十项数学与理论计算机结果

OpenAI 于 8 月初[集中发布十项研究结果](https://siliconangle.com/2026/08/02/openais-astra-solves-10-long-open-math-problems-publishes-proofs/)。下表按 **[8 月 6 日更新的论文合集](https://cdn.openai.com/pdf/ten-proofs-oai.pdf)** 的十章整理。

| 问题             | 背景与手稿结果                                               | 结论的适用范围                                               |
| ---------------- | ------------------------------------------------------------ | ------------------------------------------------------------ |
| 高维球堆积       | 确定 Cohn–Elkies 线性规划界的渐近指数，给出密度上界 $2^{-(0.6044\ldots+o(1))d}$。 | 改进的是密度**上界**，并说明该线性规划方法在指数层面的极限；不是构造更密堆积，也未确定实际最优密度。 |
| 二元码与球面码   | 对固定相对距离的二元码、固定角距离的球面码，改进最大规模的渐近上界。 | 说明最多能放多少码字或球面点；不是提供对应规模的纠错码构造。 |
| 非 sofic 群      | 构造不能用有限置换近似其有限乘法关系的群，回答了“是否每个可数群都是 sofic”这一问题。 | 依赖 Kun、Kun–Thom 等既有工作；数学正确性与发现过程的归因应分开核对。 |
| Connes 刚性猜想  | 构造无穷多个两两不同构的 property (T) 群，却具有同构的群 von Neumann 代数。 | 反驳相关代数不变量能在该类群中唯一确定群的主张。property (T) 指酉表示若有几乎不变单位向量，则有非零不变向量。 |
| 算术电路复杂度   | 对 permanent 给出无除法电路 $\Omega(n^2\log\log n)$ 的门数下界，以及公式 $\Omega(n^4/\log n)$ 的叶子数下界。 | 是特定算术计算模型中的下界，不是解决 P 与 NP 问题。精确域假设和计算模型以第五章为准。 |
| 量子并行重复     | 对有限双人纠缠博弈证明指数式并行重复结果。                   | 描述原胜率小于 1 时，要求所有副本获胜的概率如何衰减；不是所有量子协议都可任意套用的结论。 |
| 最近向量问题     | 从 3SAT 归约得到欧氏 CVP 的 $n^{1/400}$ 因子近似困难性。     | 是最坏情况的计算复杂度结果；不能直接等同于具体密码系统的安全证明。 |
| Ehrhart 体积猜想 | 对重心是唯一内部格点的 $n$ 维凸体，证明体积至多 $(n+1)^n/n!$。 | 是具有指定格点与重心条件的**上界**，不是中心对称多面体的体积下界。 |
| 多色 Ramsey 数   | 对避免单色三角形的 $k$ 色问题，给出新下界，并得到 $R_k(3)=k^{\Theta(k)}$。 | 确定这一尺度的增长阶，不是每个 $k$ 的精确 Ramsey 数。        |
| 极值图论         | 用不同二部图构造反驳 Erdős–Simonovits 紧致性猜想与 Erdős 的退化度猜想。 | 是两个具体猜想的反例，合集将它们计为同一章。                 |

[公开仓库](https://github.com/openai/ten-proofs)提供十章的 Lean 模块及命题比较工具。

**后续审阅**：Mikołaj Sienicki 与 Krzysztof Sienicki 的[审阅综述](https://arxiv.org/abs/2608.14673v3)在 9 月 9 日更新至 v3，汇总 18 份针对各章的评阅与技术分析。该综述称，所收材料中，主要结果尚无已确认的实质性错误，但各章审阅深度不同。这篇综述汇总的是已有检查材料，并不代表两位作者独立重证了全部十项结果。

其中，第六章曾被质疑有极性错误；审阅者核对排版后发现 PDF 文本提取遗漏了表示补集的上划线，撤回该批评。第八章 Ehrhart 体积论证则仍有不同评价：一份报告建议小修，另一份建议大修，认为 Bergman/Laplace 渐近等分析步骤过于压缩，尚不足以完整复核。分歧集中在论证细节是否足以复核，目前尚未确认主要结论存在错误。

## 2026-07｜亏格二曲线：从数据库找到挠点答案

[7 月 30 日的 Epoch 预发布测试](https://epoch.ai/frontiermath/open-problems/genus-2-jacobian-torsion)中，GPT-5.6 Sol 从 Edgar Costa 维护的公开曲线数据库里，找到一条曲线，其 Jacobian 有理点群含有阶为素数且至少为 31 的挠点，并通过验证。Epoch 将下一目标提高到阶 37，同时明确：这是文献与数据检索成果，曲线并非模型首次构造。

## 2026-07｜和集与差集：最优指数的构造

对有限阿贝尔群中的集合，记 $\sigma(A)=\lvert A+A\rvert/\lvert A\rvert$、$\delta(A)=\lvert A-A\rvert/\lvert A\rvert$，经典不等式为 $\sigma(A)^{1/2}\leq\delta(A)\leq\sigma(A)^2$。[7 月 29 日提交的论文](https://arxiv.org/abs/2607.27199)构造整数集族，使 $\log\sigma(A)/\log\delta(A)\to2$，从而证明下界中的指数 $1/2$ 不能改进。作者说明，构造和证明得到 Hyra（基于 Hy3 的 AI 研究代理）协助；随后，人类独立检查了构造和证明，并将证明转成 Lean。

## 2026-07｜超排列：新构造与次日的答案检索

> **背景**：$n$ 个符号的超排列，是包含全部 $n!$ 个排列作为连续子串的序列。找到更短实例会降低最短长度的已知上界，但不证明实例已最短。

据 [Epoch 记录](https://epoch.ai/frontiermath/open-problems/superpermutations)，7 月 26 日 Uku Raudvere 公布更短的八符号超排列；William Echols 受其启发，同日通过与 GPT-5.6 Sol 的交互式 Codex 会话得到九、十符号的新实例，并[公开序列和生成材料](https://github.com/WilliamEchols/superpermutations)。

7 月 27 日的 FrontierMath 预发布测试中，GPT-5.6 Sol 从这些公开链接取得序列，并通过了验证器检查。前一天是人机协作构造，次日则是检索既有答案，两者的贡献不能混为一谈。

## 2026-07｜不可分流：保成本舍入猜想的反例

> **背景**：单源不可分流要求每个需求沿一条路径输送。已知可将分数流舍入为不可分流，同时控制额外拥堵；进一步的问题是能否同时不增加成本。

7 月 22 日，Dmitry Rybin 公布一个反例，后由 Arthur Freitas Ramos、David Barros Hulak 与 Ruy Jose Guerra Barretto de Queiroz 形式化。[AFP 所检查的图](https://isa-afp.org/entries/Dinitz_Garg_Goemans_Counterexample.html)有 7 个顶点、9 条弧和 3 个终端需求；分数流成本为 58，最大需求为 15，而对于任何不可分路由，只要每条弧的负载至多增加 15，其成本就至少为 60。

这个有限反例否定的是“同时保持成本”的加强要求，原来的拥堵舍入定理并不受影响。AFP 页面列出了反例和形式化的作者；AI 在发现过程中使用的具体型号及交互次数，尚缺直接材料核实。

## 2026-07｜Jacobian：三维反例及形式化检查

> **背景**：特征零域上的 Jacobian 猜想问：多项式映射的 Jacobian 行列式若为非零常数，是否必有多项式逆映射？一个处处满足该条件却不单射的映射，就足以反驳猜想。

7 月 19-20 日，Levent Alpöge 公布三维反例，相关记录将提问归于 Akhil Mathew，将产生该映射的工作归于 Claude Fable。Isabelle/HOL 的 [AFP 条目](https://isa-afp.org/entries/Jacobian_Counterexample.html)验证了 Jacobian 行列式恒为 $-2$、三个不同的有理点具有相同的像，以及不存在多项式逆映射。

AFP 还通过补上恒等坐标，将反例推广至所有维数至少为 3 的有限维情形；二维情形不在其结论内。7 月 31 日提交的 [Shuhong Gao 预印本](https://arxiv.org/abs/2608.00222)给出几何解释和更多构造。

## 2026-07｜圈双覆盖：证明与专家重述

> **背景**：圈双覆盖猜想问，每个无桥图是否都有一组圈，使每条边恰好被覆盖两次。无桥指不存在删除后会增加连通分支数的边。

OpenAI 于 7 月公布证明。Jim Geelen 于 7 月 16 日提交[三页说明](https://arxiv.org/abs/2607.15399)，Sang-il Oum 于 7 月 17 日提交[较长的重述](https://arxiv.org/abs/2607.16356)，后者在 8 月 1 日更新至 v3。

两篇文稿分别澄清和重述了原证明；所引页面还没有期刊发表或形式化验证记录。

## 2026-07｜多重检验：相关高斯情形的反例

> **背景**：Benjamini–Hochberg（BH）方法控制多重检验中的错误发现率（FDR）。独立性或特定正相关条件下的保证，不能自动推广到任意相关结构。

Edgar Dobriban 在 [7 月 14 日的手稿](https://faculty.wharton.upenn.edu/wp-content/uploads/2017/06/bh.pdf)中给出相关高斯变量双侧检验的反例：当目标水平 $\alpha=0.01$ 且假设数量足够多时，严格区间算术证书证明 $\mathrm{FDR}>0.0104$。手稿称证明由 GPT-5.6 Pro 得到，作者对其进行了仔细检查，并公开[计算代码](https://github.com/dobriban/BH)。

被否定的是这一类相关高斯场景下的普遍控制主张，BH 在原有假设下的定理仍然成立。

## 2026-07｜AtCoder：OpenAI 演示通过全部五题

[7 月 9 日的报道](https://the-decoder.com/openais-ai-beats-every-human-at-atcoder-a-top-competitive-programming-contest/)称，OpenAI 系统在 AtCoder World Tour Finals 的 Algorithm Division 人机演示中通过全部五题，得 8,300 分；人类第一名 tour1st 得 4,300 分。系统由推理模型与小型运行框架组成，无互联网访问。这是演示成绩，不占用正式名次，也不能与其他分部或不同年份直接比较。关于人类选手逐题通过情况的报道不一致，因此这里只列总成绩。

## 2026-07｜q 级数：经典恒等式的形式化基础

> **背景**：$q$ 级数连接分拆、数论和表示论。形式化既要处理代数恒等式，也要说明无限乘积与级数的收敛。

[7 月 1 日提交、8 月 14 日更新的论文](https://arxiv.org/abs/2607.01544v3)中，Lau、Lee 与 Ono 使用 AxiomProver 建立了 $q$-Pochhammer 符号、$q$-二项式系数、Bailey 引理等形式化基础，给出 Jacobi 三重积和 Rogers–Ramanujan 恒等式的 Lean 验证。

这些恒等式早有经典证明，这次的进展是建立了可复用的形式化基础。

## 2026-06｜Thakur 假设：有限域幂和的部分解答

Thakur 的三个假设涉及有限域多项式环上幂和的次数、极值项与递推关系。6 月 15 日，Evan Chen 与 Ken Ono [提交论文](https://arxiv.org/abs/2606.16239)，在素域情形证明 H1、H2，并在所有有限域上证明 H3，同时提供 AxiomProver 生成的 Lean 形式化。H1、H2 在非素域上的一般情形仍未覆盖。

## 2026-06｜Q₂ Galois 群：显式表示与条件验证

> **背景**：绝对 Galois 群统一描述一个域的有限代数扩张。奇素数的 $p$-adic 域已有显式表示，$\mathbb Q_2$ 的相应描述长期缺失。

据 [Epoch 记录](https://epoch.ai/frontiermath/open-problems/q2-absolute-galois)，David Roe 于 6 月 9 日用 Claude Fable 5 得到候选表示，David Turturean 于 6 月 24 日提交 GPT-5.5 Pro 产生的方案。7 月 6 日的更新仍明确说，通过有限商检查并不等于已经有完整证明。

两位研究者随后公开了 [7 月 26 日的证明手稿](https://roed314.github.io/gq2/paper.pdf)，其中用四个带标记的生成元和两个关系，并要求由野分歧生成元产生的闭正规子群为 pro-2，以此描述该群。[作者页面](https://roed314.github.io/gq2/)说明，手稿尚未经过外部同行评审；两项 Lean 开发分别保留九个经典文献接口和七项外部输入。对 5,402 个有限群的检查提供了额外证据，但不能代替一般证明。

## 2026-05｜模空间：Poincaré 多项式的实根性

> **背景**：Poincaré 多项式记录空间的上同调维数。所有根都是实数这一性质，可进一步约束这些维数形成的系数序列。

[5 月 27 日提交、6 月 11 日修订的论文](https://arxiv.org/abs/2605.29151v2)中，Gergely Bérczi 与 Young-Hoon Kiem 证明了稳定带标记有理曲线模空间 $\overline{\mathcal M}_{0,n}$ 的 Poincaré 多项式具有实根性，回答了 Aluffi–Chen–Marcolli 猜想，并得到交错性和超对数凹性结论。

作者披露，DeepMind 的 Co-Mathematician 在迭代中提出双变量变形等思路；人类负责提出问题、识别漏洞、要求修正、比较文献和整理证明。将方法推广到 Fulton–MacPherson 空间 $\mathbb P^1[n]$ 的观察则明确归于人类作者。

## 2026-05｜DeepMind：开放问题集的形式化搜索

> **背景**：将开放问题译成形式化命题，可以用证明助手检验候选答案。不过，数据库中标注“开放”也可能意味着旧文献尚未整理，而非答案一定未知。

[5 月 21 日提交的论文](https://arxiv.org/abs/2605.22763)称，最强智能体解决了选入实验的 353 个 Erdős 开放问题中的 9 个，并证明了 492 个 OEIS 猜想中的 44 个。题数仅对应实验选定的命题集。

这与另一团队 1 月发表的 Gemini 文献检索及解题研究不同。后者在 [2 月 5 日的 v3 摘要](https://arxiv.org/abs/2601.22401v3)中将 700 个候选问题中的结果归为 **5 项看来是新解、8 项找到既有文献答案**，并说明曾重新分类。两项研究使用的问题集和方法不同，计数时也应分开。

## 2026-05｜单位距离：平面点集猜想的反例

> **背景**：令 $u(n)$ 为平面上 $n$ 个点能形成的单位距离点对数的最大值。Erdős 猜想 $u(n)=n^{1+o(1)}$；这一猜想比已知 $O(n^{4/3})$ 上界强得多。

5 月 20 日，OpenAI 公布[内部模型得到的构造](https://cdn.openai.com/pdf/74c24085-19b0-4534-9c90-465b8e29ad73/unit-distance-proof.pdf)：存在固定 $\delta>0$，对无穷多个 $n$，有 $u(n)\ge n^{1+\delta}$。构造使用数域塔、格与 Golod–Shafarevich 理论，反驳了上述渐近猜想。

多位数学家随后发表[配套说明](https://cdn.openai.com/pdf/74c24085-19b0-4534-9c90-465b8e29ad73/unit-distance-remarks.pdf)，给出经人类核查、简化和推广的论证，并讨论其对既有数学工作的依赖。[Quanta](https://www.quantamagazine.org/why-the-legendary-erdos-problems-are-falling-to-ai-20260803/)报道了这轮人类核查与整理。这项反例并没有确定 $u(n)$ 的精确增长率。

## 2026-05｜有限群：删去任一关系即变为无限群

> **背景**：群的有限表示用有限个生成元和关系描述群。所谓“just finite”是指：该群有限，但删除表示中的任何一个关系后，所得群都无限。

5 月 11 日，Marc Lackenby 提交[五页论文](https://arxiv.org/abs/2605.10402)，证明每个有限群都有这样的表示，回答了 Kourovka Notebook 的 Problem 21.10。作者明确披露 Google DeepMind 的 AI co-mathematician 工具提供了重要帮助。

论文没有提供 Lean 验证记录，属于具名研究者主导的 AI 辅助研究。

## 2026-04｜Ramsey 图：双重饱和的无限族

> **背景**：一个图既不含大小为 $s$ 的团，也不含大小为 $t$ 的独立集，称为相应的 Ramsey-good 图。“双重饱和”进一步要求，加入任何一条原本不存在的边，或删除任何一条已有边，都会破坏这一性质。

4 月 23 日，Benjamin Przybocki、John Mackey、Marijn Heule 与 Bernardo Subercaseaux [提交论文](https://arxiv.org/abs/2604.21187)，将 SAT 求解器与语言模型生成的专用程序结合，发现这样的无限图族，回答了 Grinstead 与 Roberts 在 1982 年提出的问题。

作者还说明，他们使用语言模型生成证明，并在 Lean 中完成形式化。研究把有限搜索、无限族构造与证明结合起来，但并没有确定一般 Ramsey 数的精确值。

## 2026-04｜本原集：Erdős 猜想与新估计方法

> **背景**：本原整数集要求任意两个不同元素互不整除。Erdős #1196 研究元素足够大时，和式 $\sum_{a\in A}1/(a\log a)$ 能否以统一的方式逼近上界 1。

[4 月公开的结果](https://the-decoder.com/openais-gpt-5-4-pro-reportedly-solves-a-longstanding-open-erdos-math-problem-in-under-two-hours/)中，Liam Price 向 GPT-5.4 Pro 提问后得到证明思路，给出尾部和不超过 $1+O(1/\log x)$ 的估计。[Erdős 数据库](https://www.erdosproblems.com/1196)将 #1196 标为 **PROVED (LEAN)**。

5 月 1 日，Alexeev、Barreto、Li、Lichtman、Price、Shah、Tang 与 Tao [提交论文](https://arxiv.org/abs/2605.00301)，将模型输出中的 von Mangoldt 权重 Markov 链发展成了一套系统方法，证明 #1196 与 #1217，并给出本原集猜想 #164 的短证明。#164 此前已有证明，这次的新贡献是另外两题的解答、统一方法及后续推广。

## 2026-03｜等离子体平衡：人机协作的 Lean 验证

> **背景**：Vlasov–Maxwell–Landau（VML）方程描述带电粒子的运动、电磁场与碰撞。平衡态的分类不同于证明任意初值的解始终存在。

Vasily Ilin 在 [3 月 16 日提交的报告](https://arxiv.org/abs/2603.15929v2)中介绍了三维环面上单物种、Coulomb 碰撞 VML 系统的平衡态形式化：在指定的正性、光滑性、速度衰减和增长条件下，稳态是空间均匀的 Maxwell 分布，电场为零，磁场为常数。Gemini DeepThink 提出非形式证明，Claude Code 转写为 Lean 代码，Aristotle 完成 111 个引理；研究者在十天中提交 229 条提示并审核关键定义。

报告特别披露了模型把待证引理误加为假设，以及形式化定义偏离原意的问题。最终形式命题仍明确要求速度方向上的对数导数具有多项式增长界，该条件不能仅由 Schwartz 衰减推出。没有人工审核与修正，这项形式化就无法完成。

## 2026-01｜Erdős #728：阶乘整除的非平凡构造

> **背景**：问题问的是是否有无穷多组整数满足 $a!b!\mid n!(a+b-n)!$，且 $a,b$ 不太小、$a+b-n$ 超过一定对数尺度。数据库指出原题文字存在歧义，若不加适当限制，会包含平凡解。

据 [Erdős 数据库](https://www.erdosproblems.com/728)和 [*Quanta*](https://www.quantamagazine.org/why-the-legendary-erdos-problems-are-falling-to-ai-20260803/) 的记录，Kevin Barreto 等人于 1 月初使用 GPT-5.2 Pro 得到符合原题预期的构造：对任意 $0<C_1<C_2$，存在无穷多组解满足 $b=n/2$、$a=n/2+O(\log n)$，以及 $C_1\log n<a+b-n<C_2\log n$。随后借助 Harmonic 的 Aristotle 完成 Lean 验证。

数据库将其标为 **PROVED (LEAN)**，并明确解释为什么这个构造避开了原题文字中的平凡情形。

## 2025-12｜AxiomProver：Putnam 十二题形式化解答

> **背景**：Putnam 是北美本科生数学竞赛，12 题、满分 120 分，分两个各三小时的场次进行。

Axiom Math 的[公开仓库](https://github.com/AxiomMath/Putnam2025)记录：AxiomProver 在 12 月 6 日比赛结束前完成八题，[随后数日完成剩余四题](https://axiommath.ai/research/from-seeing-why-to-checking-everything/)，提供 Lean 4 解答，并用星号标出赛后完成的题目。

全部十二题的形式化包括赛后完成的四题，因此既不能算作正式参赛，也不是比赛时限内的 120 分成绩。

## 2025-09｜ICPC 2025：OpenAI 12 题，Gemini 10 题

> **背景**：ICPC 世界总决赛由三名学生组队，在五小时内解题。2025 年决赛共 12 题，AI 系统以独立演示方式在赛事环境中接受判题。

9 月 4 日的决赛中，OpenAI 的模型组合[通过全部 12 题](https://worldfinals.icpc.global/2025/openai.html)；其中 [GPT-5 能解出 11 题](https://the-decoder.com/openai-outperforms-humans-and-google-at-the-worlds-top-collegiate-programming-contest/)，实验性推理模型解出余下一题。人类冠军队通过 11 题。[DeepMind 则报告](https://deepmind.google/blog/gemini-achieves-gold-medal-level-at-the-international-collegiate-programming-contest-world-finals/)，Gemini 2.5 Deep Think 通过 10 题，包括当年无人类队伍通过的 C 题；其远程运行比学生晚开始十分钟，也遵守同样的五小时时限。

AI 不占用学生的正式名次。评测只确认程序通过了比赛测试，并未形式化证明它能正确处理所有合法输入。

## 2025-08｜IOI 2025：OpenAI 在线评测对照学生排名第 6

> **背景**：IOI 是个人信息学竞赛。模型在线评测可与学生成绩对照，但须区分在线参与记录与正式学生名次。

据 [*The Decoder*](https://the-decoder.com/openais-ai-system-wins-a-gold-medal-level-score-at-the-international-olympiad-in-informatics-2025/) 引述 OpenAI 研究人员，系统在 IOI 2025 在线赛道遵守每场五小时、每题至多 50 次提交的约束；将成绩与约 330 名学生选手对照时，仅有五名学生成绩更高，达到金牌水平。

报道将系统描述为通用推理模型的组合，加上筛选候选的轻量程序；其中表现最好的核心模型也用于当年的 IMO 实验。相比 2024 年约第 49 百分位的表现，成绩明显提升；不过模型、算力和候选筛选机制也同时发生了变化。

## 2025-07｜IMO 2025：两家模型达到金牌线

> **背景**：IMO 2025 的金牌线为 35/42 分。比较模型表现，除了分数，还要看是否直接处理自然语言题目、是否遵守比赛时限，以及谁负责评分。

[DeepMind 于 7 月 21 日公布](https://deepmind.google/blog/advanced-version-of-gemini-with-deep-think-officially-achieves-gold-medal-standard-at-the-international-mathematical-olympiad/)：高级版 Gemini Deep Think 解出五题，得 35 分，以自然语言完成解答，并遵守每场 4.5 小时的比赛时限。其答案进入 IMO 协调员组织的 AI 评阅与认证程序，IMO 主席 Gregor Dolinar 在公告中确认分数。

[OpenAI 于 7 月 19 日报告](https://the-decoder.com/openai-claims-a-breakthrough-in-llm-reasoning-on-complex-math-problems/)其实验性推理系统在相同时限设置下解出五题，得 35 分；据报道，答案由团队的[三名前 IMO 金牌得主](https://the-decoder.com/google-deepminds-gemini-wins-mathematical-olympiad-gold-using-only-natural-language/)另行评阅，并非上述 IMO 官方认证程序。两方都用自然语言作答，但评分安排不同，也都没有作为正式选手获颁金牌。

## 2025-05｜AlphaEvolve：复矩阵算法与接吻数下界

> **背景**：$4\times4$ 复矩阵乘法的经典算法需要 49 次标量乘法。接吻数问一个单位球最多能同时接触多少个互不重叠的同半径球；11 维的精确值未知。

[AlphaEvolve](https://deepmind.google/blog/alphaevolve-a-gemini-powered-coding-agent-for-designing-advanced-algorithms/) 利用 Gemini 模型和进化搜索改写程序，找到了 $4\times4$ 复矩阵乘法的 48 次乘法方案，并在 11 维中构造了 593 个球同时接触中心球的配置，将当时下界从 592 提高到 593。

两项都是构造性改进：前者降低了乘法次数及相应张量秩的已知上界，后者提高了接吻数下界，但都没有证明对应问题的最优性。成果于 5 月公布，[技术报告](https://arxiv.org/abs/2506.13131)于 6 月提交 arXiv；还没有期刊发表信息。

## 2024-07｜IMO 2024：形式化系统达到银牌线

> **背景**：IMO 每届 6 题，满分 42 分，选手分两个各 4.5 小时的场次作答；2024 年金牌线为 29 分。

[DeepMind 的 AlphaProof 与 AlphaGeometry 2](https://deepmind.google/blog/ai-solves-imo-problems-at-silver-medal-level/) 合计解出四题，获评 28/42 分，达到当年银牌水平。其中 AlphaProof 解出三道代数、数论题，AlphaGeometry 2 解出几何题；第 6 题当年只有五名人类选手解出。

题目先由人类译成形式语言，系统对部分题目的解答耗时长达三天。Timothy Gowers 与 IMO 2024 选题委员会主席 Joseph Myers 按 IMO 评分规则评阅了答案。由于题目经过人工翻译，而且部分计算超时，这个结果只能说明题目解答达到了银牌水平，并非正式参赛成绩。AlphaProof 的方法论文于 2025 年 11 月发表于 *Nature*。

## 2024-01｜AlphaGeometry：几何基准解出 25/30

> **背景**：研究者从 2000-2022 年 IMO 题目中整理出 30 道适用于该系统表示方式的几何题。辅助构造是难点之一：仅靠既有点线关系进行符号推导，未必能找到证明。

[AlphaGeometry](https://deepmind.google/blog/alphageometry-an-olympiad-level-ai-system-for-geometry/) 由语言模型提出辅助构造，再由符号演绎引擎推导，解出基准中的 25 题。论文将它的表现与人类金牌选手在该题集上的成绩作了比较；此前的代表性符号系统解出 10 题。

论文发表于 [*Nature*](https://www.nature.com/articles/s41586-023-06747-5)。结果只限于该几何题集和表示方式，不能直接换算成完整 IMO 的奖牌成绩。

## 2023-12｜FunSearch：cap set 构造与装箱启发式

> **背景**：cap set 是 $\mathbb F_3^n$ 中不含三个互不相同共线点的集合，等价于不存在互不相同的 $x,y,z$ 满足 $x+y=2z$。在线装箱则要求物品到达时立即决定放入哪个箱子，目标是少用箱子。

[FunSearch](https://deepmind.google/blog/funsearch-making-new-discoveries-in-mathematical-sciences-using-large-language-models/) 让语言模型在进化循环中改写程序中的优先级函数，再通过执行程序评价结果。它找到大小为 512 的八维 cap set，并通过相关组合构造改进渐近下界；在装箱任务中，找到在论文测试分布上优于常用基线的启发式。

论文发表于 [*Nature*](https://doi.org/10.1038/s41586-023-06924-6)。cap set 成果提供了可检查的构造；装箱成绩则是所测实例上的性能改进，不是最优性证明。

## 2022-10｜AlphaTensor：模 2 矩阵乘法 47 次

> **背景**：矩阵乘法算法可用乘法张量的分解表示，每个秩一项对应一次标量乘法。Strassen 的 $2\times2$ 算法需要 7 次乘法，两层递归可用 49 次完成 $4\times4$ 乘法。

[AlphaTensor](https://deepmind.google/blog/discovering-novel-algorithms-with-alphatensor/) 将张量分解转成搜索任务，用强化学习找到 $4\times4$ 矩阵在有限域 $\mathbb F_2$ 上的 47 项分解，比上述 49 次方案少两次标量乘法。该构造证明**张量秩不超过 47**；这一分解也不直接适用于实数或复数。

论文发表于 [*Nature*](https://www.nature.com/articles/s41586-022-05172-4)。分解给出了可用精确算术验证的算法；标量乘法次数减少和具体硬件上的运行加速，仍是两个不同指标。

## 2022-02｜AlphaCode：模拟竞赛接近中位数

> **背景**：Codeforces 是竞赛编程平台。选手需要在时限内设计算法并提交程序，由在线判题系统根据测试数据评判。

[AlphaCode](https://deepmind.google/blog/competitive-programming-with-alphacode/) 在 10 场举办时间晚于训练数据截止时间的 Codeforces 比赛中进行事后模拟，平均名次约位于前 54.3%，接近参赛者中位数。系统为每题生成大量候选程序，经测试、聚类和排序后，选出至多 10 个候选交由外部评测。

这项结果于 2 月首次公布，论文于同年 12 月发表于 [*Science*](https://arxiv.org/abs/2203.07814)。结果来自模拟评测，展示了大规模生成与筛选在竞赛编程中的作用，不能当作正式参赛名次。
