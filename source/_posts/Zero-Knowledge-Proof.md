---
categories: Math
cover: https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/covers/Zero-Knowledge-Proof.png
date: 2025-07-15 00:23:32
description: 从算术电路、R1CS 与 QAP 出发，结合 KEA 与双线性配对拆解 zk-SNARK 的数学核心，并梳理 Groth16、PLONK 与 zk-STARK 的演进脉络。
series: 密码学与安全协议
tags: [Digest, Cryptography]
title: 零知识证明
updated: 2026-12-16
---

**零知识证明**（**Z**ero-**K**nowledge **P**roof，ZKP）由 Goldwasser、Micali 和 Rackoff 在 1985 年提出：证明者（Prover）在不泄露任何额外秘密信息的前提下，向验证者（Verifier）证明某个陈述为真。一个合法的零知识证明系统需要同时满足三个核心性质：

+ **完备性**（Completeness）：如果陈述为真且 Prover 诚实执行协议，Verifier 一定接受。
+ **可靠性**（Soundness / Knowledge Soundness）：如果陈述为假（或 Prover 并不真正掌握秘密见证 witness），任何作弊 Prover 能骗过 Verifier 的概率可忽略不计。
+ **零知识性**（Zero-Knowledge）：Verifier 除了知道“陈述为真”外，无法从交互记录中提取出任何关于秘密 witness 的信息（形式化定义为存在不接触 witness 的模拟器 Simulator，能生成与真实交互不可区分的视图）。

最简单的交互式 ZKP 案例（如 Schnorr 协议及 Fiat-Shamir 启发式）与常被混淆的姐妹方向——安全多方计算（MPC，如匿名求平均工资、姚期智百万富翁问题）均整理在姊妹篇 [《多方计算之 ECDSA 门限签名》](/Multi-Party-ECDSA-Threshold-Signatures/) 中。简言之，**ZKP 聚焦于单方在不暴露秘密见证 $w$ 的前提下证明命题为真**，而 **MPC 聚焦于多方各自持有私有输入联合计算函数输出**。在深入通用型 zk-SNARK 的代数构造前，先通过几个由浅入深的经典模型建立对“零知识”的准确直觉。

## 经典直觉案例

#### 环形洞穴模型

Quisquater 等人在 1990 年提出的经典入门模型：一座环形洞穴有左右两条岔路 $A, B$，深处有一道需要咒语才能打开的魔法门将两条路连通。Prover 想向 Verifier 证明自己知道咒语，但绝不能念出来。

1. Verifier 站在洞口背对通道，Prover 独自随机选 $A$ 或 $B$ 走到门前；
2. Verifier 走进洞口，随机大喊要求 Prover 从“$A$”或“$B$”出来；
3. 若 Prover 真懂咒语，无论刚才进哪侧都能按指令走出；若不懂咒语，只能赌自己进来的方向恰好被叫到，单轮蒙混过关的概率为 $\frac{1}{2}$。

重复独立执行 $k$ 轮后，不懂咒语的作弊者全部通过的概率骤降至 $2^{-k}$（例如 $k=40$ 时不足万亿分之一）。更关键的是 **不可传递性（零知识的本质）**：即便 Verifier 把全程录像给第三方看，第三方也无法相信 Prover 真的懂咒语——因为 Verifier 完全可以提前和不懂咒语的 Prover 串通好每一轮要喊的方向，伪造出一段与真实录像分布完全一致的画面。这正是形式化定义中 **模拟器（Simulator）** 的直觉来源。

#### 数独卡片混洗协议（Gradwohl–Naor 等, 2006）

对于公开的 $9 \times 9$ 数独，Prover 想证明自己有解但不泄露任意空格数字。准备背面完全相同的 $1 \sim 9$ 卡片：原题已知格**正面朝上**放牌，空格由 Prover 按解**背面朝上**每格放 $1$ 张牌锁定；随后 Verifier 随机指定查「全部 9 行 / 全部 9 列 / 全部 9 宫」之一，把对应的 $9$ 组牌分别装袋**彻底混洗**后翻开，校验每袋是否恰好为 $\{1, \dots, 9\}$。

+ **零知识性**：每袋混洗彻底抹除了数字与具体格子的位置对应，Verifier 看到的恒为 $9$ 组无序集合 $\{1, \dots, 9\}$；
+ **可靠性**：每格仅落 $1$ 牌，非法填法在行、列、宫中至少有一类冲突，重复 $k$ 轮作弊通过概率 $\le \left(\frac{2}{3}\right)^k$。

#### 哈密顿回路（Blum, 1986）

给定公开图 $G = (V, E)$（$|V| = n$），Prover 掌握一条经过每个顶点恰好一次的闭合回路（哈密顿回路 $H \subset E$），想在不泄露 $H$ 的前提下证明 $G$ 存在哈密顿回路。这一构造引入了**随机同构 + 选择性打开承诺**的核心技巧：

1. **随机重标并逐格承诺**：Prover 均匀随机选取顶点置换 $\pi \in S_n$，得到与 $G$ 同构的新图 $G' = \pi(G)$，随后将 $G'$ 的 $n \times n$ 邻接矩阵中**每个元素单独做密码学承诺**（共 $n^2$ 个封闭承诺）发给 Verifier；
2. **二选一挑战**：Verifier 随机抛出比特 $b \in \{0, 1\}$：
   + 若 $b = 0$（**查同构**）：Prover 公开置换 $\pi$ 并打开 $G'$ 的**全部 $n^2$ 个承诺**，Verifier 校验 $G' \stackrel{?}{=} \pi(G)$；
   + 若 $b = 1$（**查回路**）：Prover **不公开 $\pi$**，仅打开 $G'$ 中对应于 $\pi(H)$ 的 **$n$ 条边**的承诺，Verifier 校验这 $n$ 个位置均为 `1` 且恰好串成一条长度为 $n$ 的单环。

+ **零知识性**：若 $b = 0$，Verifier 仅看到公开图 $G$ 的一次随机重排，毫无新信息；若 $b = 1$，由于 $\pi$ 保密，Verifier 仅看到一条随机标号的 $n$ 阶纯环，无法对应回原图 $G$ 的具体顶点；
+ **可靠性**：若 $G$ 不存在哈密顿回路，Prover 构造的 $G'$ 不可能同时满足“与 $G$ 同构”且“内含已知 $n$ 阶单环”，因此必在 $b = 0$ 或 $b = 1$ 之一露馅。单轮作弊概率 $\le \frac{1}{2}$，重复 $k$ 轮即降至 $2^{-k}$。

#### 图三染色与 NP 完全性（GMW, 1986）

与哈密顿回路同年，Goldreich、Micali 和 Wigderson（1986）提出了 **图三染色零知识协议**；二者均借助 NP 完全性证明了密码学中的一条基石定理——**只要存在单向函数，任意 NP 问题都存在零知识证明**（任何 NP 问题均可在多项式时间内归约到图三染色或哈密顿回路）。

设有一张公开的无向图 $G = (V, E)$，Prover 手里握有一套合法的红/黄/蓝三染色方案（任意相邻顶点不同色），想在不泄露染色方案的前提下证明 $G$ 可三染色：

1. **随机置换并承诺**：每一轮中，Prover 先从 $3! = 6$ 种颜色排列中均匀随机选一个置换 $\pi$，把原染色方案全局重排（例如红$\to$蓝、黄$\to$红、蓝$\to$黄），再用密封信封（密码学承诺）把每个顶点的新颜色逐一盖住交给 Verifier；
2. **随机抽查单边**：Verifier 从边集 $E$ 中均匀随机挑一条边 $(u, v)$，要求 Prover 只打开 $u, v$ 两个顶点的信封；
3. **验证与重复**：Verifier 检查 $u, v$ 的颜色是否不同。

+ **零知识性**：因为每一轮的颜色标签都被重新随机打乱，Verifier 每次看到的不过是“从 $\{红, 黄, 蓝\}$ 中均匀抽取的一对互异颜色”，完全不包含关于原方案的丝毫信息；
+ **可靠性**：若图 $G$ 根本不存在合法三染色，那么无论 Prover 怎么作假，每轮提交的方案中至少有 $1$ 条边两端同色，被抽中抓包的概率至少为 $\frac{1}{|E|}$。独立重复 $k|E|$ 轮后，作弊者侥幸逃脱的概率满足：
  $$
  \Pr[\text{作弊通过}] \le \left(1 - \frac{1}{|E|}\right)^{k|E|} \le e^{-k}
  $$
  随着 $k$ 线性增长，欺骗概率呈指数级衰减至可忽略。

## zk-SNARK

**zk-SNARK** 是 **Z**ero-**K**nowledge **S**uccinct **N**on-Interactive **AR**gument of **K**nowledge 的缩写，每个词都有明确含义：

+ **Succinct（简洁性）**：证明体积极小（通常只有几百字节，甚至常量级群元素），且验证时间远小于 Verifier 自己重新运行一遍计算的时间。
+ **Non-Interactive（非交互式）**：无需多轮你来我往的挑战-响应，Prover 一次性生成单个证明 $\pi$，任何人随时可以公开验证。
+ **Argument of Knowledge（知识论证）**：基于计算复杂性假设（而非信息论安全）保证 Prover 确实“知道”合法的秘密见证 $w$。

早期极具里程碑意义的通用 SNARK 系统是 2013 年 Parno、Howell、Gentry 和 Raykova 提出的 **Pinocchio**：[*Pinocchio: Nearly Practical Verifiable Computation*](https://eprint.iacr.org/2013/279.pdf)（以及同年 Ben-Sasson 等人提出的 GGPR/SCIPR 路线）。其核心转化流程最经典的入门材料是 Vitalik Buterin 的 [Quadratic Arithmetic Programs: from Zero to Hero](https://medium.com/@VitalikButerin/quadratic-arithmetic-programs-from-zero-to-hero-f6d558cea649)。

#### 用一个案例看转化原理

zk-SNARK 的目标是将一个待证明的任务通过数学运算电路最终转化成多项式，并基于多项式给出证明（核心路径为 **算术电路 $\to$ R1CS $\to$ QAP $\to$ 多项式整除**）。

以经典案例为例：Prover 想在不泄露秘密值 $x$ 的情况下，证明他知道某个 $x$ 满足三次方程：
$$
x^3 + x + 5 = 35
$$
（诚实 Prover 手里的秘密是 $x = 3$。）

**第一步：拍平（Flattening）为算术电路**

将原始表达式拆解为只包含单次加法或乘法的基本门（Gate），引入中间变量 $sym_1, y, sym_2$ 与输出 $out$：
$$
\begin{aligned}
sym_1 &= x \times x \\
y &= sym_1 \times x \\
sym_2 &= y + x \\
out &= sym_2 + 5
\end{aligned}
$$
每个等式都可以看作算术电路中的一道约束门，如果 Prover 拥有满足上述全部 4 个等式的变量赋值，就等价于他掌握了原方程的解。

**第二步：转化为 R1CS（Rank-1 Constraint System，一阶约束系统）**

R1CS 用统一的三元组向量 $(\mathbf{a}_i, \mathbf{b}_i, \mathbf{c}_i)$ 来表达每一道门，要求见证向量（Witness）$\mathbf{w}$ 满足：
$$
\langle \mathbf{w}, \mathbf{a}_i \rangle \cdot \langle \mathbf{w}, \mathbf{b}_i \rangle = \langle \mathbf{w}, \mathbf{c}_i \rangle
$$
注意这里把常数 `1` 也放入见证向量的第 0 维，以便用内积轻松表达加法和常数项。定义 6 维见证向量：
$$
\mathbf{w} = [1,\ x,\ out,\ sym_1,\ y,\ sym_2]
$$
对于秘密 $x = 3$，合法见证为 $\mathbf{w} = [1,\ 3,\ 35,\ 9,\ 27,\ 30]$。4 道约束门对应的矩阵 $(A, B, C)$ 如下（每一行对应一道门）：

| 约束门 | $\mathbf{a}_i$（左输入） | $\mathbf{b}_i$（右输入） | $\mathbf{c}_i$（输出） | 代入 $\mathbf{w}$ 验证 |
| :---: | :---: | :---: | :---: | :---: |
| 1. $x \cdot x = sym_1$ | $[0,1,0,0,0,0]$ | $[0,1,0,0,0,0]$ | $[0,0,0,1,0,0]$ | $3 \times 3 = 9$ |
| 2. $sym_1 \cdot x = y$ | $[0,0,0,1,0,0]$ | $[0,1,0,0,0,0]$ | $[0,0,0,0,1,0]$ | $9 \times 3 = 27$ |
| 3. $(y + x) \cdot 1 = sym_2$ | $[0,1,0,0,1,0]$ | $[1,0,0,0,0,0]$ | $[0,0,0,0,0,1]$ | $(27 + 3) \times 1 = 30$ |
| 4. $(sym_2 + 5) \cdot 1 = out$ | $[5,0,0,0,0,1]$ | $[1,0,0,0,0,0]$ | $[0,0,1,0,0,0]$ | $(30 + 5) \times 1 = 35$ |

到此，任意复杂的程序逻辑（只要能展开为有限步算术运算）都被规范化为 $m$ 条形如 $(\mathbf{w}\cdot \mathbf{a}_i)(\mathbf{w}\cdot \mathbf{b}_i) = \mathbf{w}\cdot \mathbf{c}_i$ 的矩阵约束。

**第三步：R1CS $\to$ QAP（Quadratic Arithmetic Program）**

如果 Verifier 逐条检查 $m$ 道约束门（实际电路可能有数百万道门），根本谈不上“简洁性”。QAP 的神来之笔在于：**利用拉格朗日插值，把 $m$ 条离散的约束压缩成一条多项式恒等式**。

为第 $1, 2, \dots, m$ 道门分别指定横坐标 $x = 1, 2, \dots, m$（本例中 $m = 4$）。构造标准拉格朗日插值基 $L_i(x) = \prod_{j \ne i} \frac{x - j}{i - j}$（满足 $L_i(i) = 1$ 且 $j \ne i$ 时 $L_i(j) = 0$），即可把矩阵 $A, B, C$ 的每一列（对应变量 $w_k$）插值为次数 $\le m - 1$ 的多项式：
$$
A_k(x) = \sum_{i=1}^{m} A_{i,k} L_i(x), \qquad B_k(x) = \sum_{i=1}^{m} B_{i,k} L_i(x), \qquad C_k(x) = \sum_{i=1}^{m} C_{i,k} L_i(x)
$$
随后用见证向量 $\mathbf{w}$ 对这些基多项式做线性组合：
$$
A(x) = \sum_{k} w_k A_k(x), \qquad B(x) = \sum_{k} w_k B_k(x), \qquad C(x) = \sum_{k} w_k C_k(x)
$$
容易验证，在每个门坐标 $i \in \{1, 2, \dots, m\}$ 处都有 $A(i) = \langle \mathbf{w}, \mathbf{a}_i \rangle$、$B(i) = \langle \mathbf{w}, \mathbf{b}_i \rangle$、$C(i) = \langle \mathbf{w}, \mathbf{c}_i \rangle$。因此，“$\mathbf{w}$ 满足全部 $m$ 道约束门”严格等价于多项式 $p(x) = A(x)B(x) - C(x)$ 在 $x = 1, 2, \dots, m$ 处全为 $0$，即目标多项式 $t(x) = \prod_{i=1}^m (x - i)$ 整除 $p(x)$：
$$
p(x) = A(x)B(x) - C(x) = t(x)h(x)
$$

#### 基于多项式进行零知识证明

回顾转化后的多项式问题：

+ Prover 拥有由合法见证 $\mathbf{w}$ 线性组合出的多项式 $A(x), B(x), C(x)$ 以及 $p(x)=A(x)B(x)-C(x)$、$h(x) = p(x)/t(x)$ 的完整系数。
+ Prover 和 Verifier 共同约定了由电路结构决定的基多项式 $\{A_k, B_k, C_k\}$ 以及目标多项式 $t(x)=(x-1) \cdot (x-2)\cdot \dots \cdot (x-m)$。
+ Prover 要在不透露 $\mathbf{w}$、$p(x)$ 和 $h(x)$ 的情况下，向 Verifier 证明 $p(x)=t(x)h(x)$。

从“明文多项式整除”走到“非交互简洁零知识证明”，需要依次叠加上四个精巧的密码学积木：

**1. 随机点抽查（Schwartz-Zippel 引理）**

直接对比两个 $d$ 次多项式的系数需要 $O(d)$ 通信量。但由 **Schwartz-Zippel 引理**：有限域 $\mathbb{F}_q$ 上两个不相等的 $d$ 次多项式最多只有 $d$ 个交点。如果 Verifier 随机抽取一个秘密挑战点 $s \in \mathbb{F}_q$，只要检查 $p(s) \stackrel{?}{=} t(s)h(s)$：
+ 若 $p(x) = t(x)h(x)$ 恒成立，等式必然成立；
+ 若不恒成立，Prover 碰巧蒙对的概率不超过 $d / q$（当 $q \approx 2^{256}$、$d \approx 2^{20}$ 时，误差概率 $< 2^{-236}$，可忽略不计）。

**2. 同态隐藏（Homomorphic Hiding）与公共参考串（CRS）**

上述抽查有两个漏洞：一是如果把 $s$ 明文告诉 Prover，Prover 可以直接反推一个假多项式 $p^*(x)$ 在 $s$ 处碰巧等于 $t(s)h^*(s)$；二是如果把 $p(s)$ 明文发给 Verifier，可能泄露系数信息。

解法是把挑战点 $s$ 藏进椭圆曲线群 $\mathbb{G}$ 的指数里（记 $E(v) = g^v$，满足加法同态 $E(a) \cdot E(b) = E(a+b)$ 与数乘同态 $E(a)^c = E(ca)$）。在初始化阶段，由可信设置生成一组加密幂次（称为 **CRS**，Common Reference String）：
$$
\text{CRS} = \left\{ g^{s^0},\ g^{s^1},\ g^{s^2},\ \dots,\ g^{s^d} \right\}
$$
随后立刻销毁原始秘密 $s$。由于 Prover 知道多项式 $p(x) = \sum_{j=0}^d c_j x^j$ 的明文系数 $c_j$，他根本不需要知道 $s$，就能直接用 CRS 同态拼出加密求值：
$$
E(p(s)) = \prod_{j=0}^{d} \left(g^{s^j}\right)^{c_j} = g^{\sum c_j s^j} = g^{p(s)}
$$
同理算出 $E(h(s)) = g^{h(s)}$。

**3. 指数知识假设（KEA）限制 Prover 必须按规矩组合多项式**

光有 $\{g^{s^j}\}$ 仍然防不住狡猾的 Prover：他完全可以不按电路基多项式组合，而是随便挑一个随机数 $r$，构造 $g^r$ 和 $(g^{t(s)})^{r'}$ 来硬凑等式。因此必须强制 Prover 只能对 CRS 做**合法的线性组合**。

**K**nowledge-of-**E**xponent **A**ssumption（KEA）工具：假设 Alice 有个值 $a$，Alice 希望 Bob 能以某个任意指数 $e$ 计算 $a^e \mod n$ 并将值返回。如何保证 Bob 确实知道指数 $e$ 并执行了指数运算（而非凭空凑出一个群元素）？Alice 可以随机选取 $0 \le \alpha < n$ 并计算 $a'=a^\alpha$，把 $(a,a')$ 一起传递给 Bob 让其计算 $(b=a^e \mod n,\ b'=(a')^{e} \mod n)$，验证 $b^{\alpha} \stackrel{?}{=} b' \mod n$ 即可。KEA 假设认为：在离散对数困难的群上，Bob 想通过这一验证，唯一可行的办法就是用自己已知的同一个指数 $e$ 同时作用在 $a$ 和 $a'$ 上。

把 KEA 扩展到多项式：在 CRS 中额外附带一份乘以秘密 $\alpha$ 后的偏移版本：
$$
\left\{ g^{s^0}, g^{s^1}, \dots, g^{s^d} \right\}, \qquad \left\{ g^{\alpha s^0}, g^{\alpha s^1}, \dots, g^{\alpha s^d} \right\}
$$
要求 Prover 同时提交 $g_p = g^{p(s)}$ 和 $g_p' = g^{\alpha p(s)}$。由于 Prover 不知道 $\alpha$，他唯一能同时算出满足 $(g_p)^\alpha = g_p'$ 的办法，就是用同一组明文系数 $\{c_j\}$ 分别对两组 CRS 做线性组合，从而严格证明他确实“知道”一个合法的 $d$ 次多项式 $p(x)$！（同理，通过加入另一组与电路绑定的偏移参数，还能保证 $A(x), B(x), C(x)$ 使用的是同一份合法见证 $\mathbf{w}$，且公开输入与私有见证正确分离。）

**4. 零知识盲化（Blinding）与双线性配对（Bilinear Pairing）**

+ **零知识盲化**：Prover 任取随机数 $\delta_1, \delta_2 \in \mathbb{F}_q$，对多项式做不破坏整除性的随机平移：
  $$
  A'(x) = A(x) + \delta_1 t(x), \qquad B'(x) = B(x) + \delta_2 t(x)
  $$
  展开可知 $A'(x)B'(x) - C(x) = t(x)\big(h(x) + \delta_2 A(x) + \delta_1 B(x) + \delta_1\delta_2 t(x)\big)$，仍被 $t(x)$ 整除，但公开的群元素 $g^{A'(s)}, g^{B'(s)}$ 在群上呈均匀随机分布，实现统计零知识。
+ **双线性配对**：普通椭圆曲线群只支持加法同态，无法验证两个未知指数的乘积 $A(s)B(s)$。引入双线性映射 $e: \mathbb{G}_1 \times \mathbb{G}_2 \to \mathbb{G}_T$，满足核心双线性性质：
  $$
  e(g_1^a,\ g_2^b) = e(g_1,\ g_2)^{ab}
  $$
  CRS 只需公开 $g_2^{\alpha}$ 与 $g_2^{t(s)}$，任何 Verifier 在完全不知道 $s, \alpha$ 的情况下，通过常数次配对即可完成非交互公开验证：
  $$
  \begin{aligned}
  e(g_1^{A'(s)},\ g_2^{B'(s)}) &\stackrel{?}{=} e(g_1^{C(s)},\ g_2) \cdot e(g_1^{h'(s)},\ g_2^{t(s)}) \\
  e(g_1^{p(s)},\ g_2^{\alpha}) &\stackrel{?}{=} e(g_1^{\alpha p(s)},\ g_2)
  \end{aligned}
  $$

#### 标准转化过程

将上述所有环节串联起来，就是经典 zk-SNARK（如 Pinocchio / Groth16）的完整工程管线：

1. **前端编译（Arithmetization）**：
   $$\text{高级程序 / 业务约束} \xrightarrow{\text{拍平}} \text{算术电路} \xrightarrow{\text{矩阵化}} \text{R1CS } (A, B, C) \xrightarrow{\text{拉格朗日插值}} \text{QAP } (\{A_k, B_k, C_k\}, t(x))$$
   实际工程中借助 Circom、Halo2、Noir 等 DSL 自动完成电路编译与见证生成。
2. **可信初始化（Trusted Setup）**：
   采样秘密随机数（常被称为 **Toxic Waste**，如 $\tau, \alpha, \beta, \gamma, \delta$），结合电路 QAP 生成 **证明密钥（Proving Key, PK）** 和 **验证密钥（Verifying Key, VK）**，随后彻底销毁有毒废料。一旦有毒废料泄露，持有者就能伪造任意假证明（破坏 Soundness，但不破坏 Zero-Knowledge）。工业界通常采用 **MPC（Powers of Tau 仪式）** 由成百上千个参与者联合生成 CRS——只要其中**至少有 1 个人**诚实销毁了自己的随机数份额，整个初始化就是安全的。
3. **生成证明（Prove）**：
   Prover 输入公开输入 $x_{\text{pub}}$ 与私有见证 $w_{\text{priv}}$，先执行一次电路算出完整见证向量 $\mathbf{w}$，再通过 **FFT（快速傅里叶变换）** 在 $O(m \log m)$ 时间内求出商多项式 $h(x) = (A(x)B(x)-C(x))/t(x)$（这正是 [《复数的宇宙》](/Universe-of-Complex/) 中卷积优化的直接应用），最后用 PK 做多标量乘法（MSM）并加入随机盲化因子，输出极短的证明 $\pi$。
4. **公开验证（Verify）**：
   Verifier 仅凭 VK、公开输入 $x_{\text{pub}}$ 和证明 $\pi$，做常数次椭圆曲线配对检查，毫秒级返回 `true / false`。

## 现代 ZKP 的演进脉络

Pinocchio 奠定了 QAP + 配对的经典范式，此后十年 ZKP 领域围绕三个核心目标持续演进：**更短的证明、去掉针对单电路的 Trusted Setup、以及更高的电路表达力与抗量子性**。

#### Groth16（2016）

Groth16 将配对型 QAP zk-SNARK 推向了理论简洁度极限：整个证明只需 **3 个椭圆曲线群元素（约 192 字节）**，验证只需 **3 次配对**，至今仍是链上验证成本最低的方案（Zcash、Filecoin 等均采用）。其主要局限在于每个不同的电路都需要重新执行一次独立的 Trusted Setup。

#### PLONK 与 KZG 多项式承诺（2019）

PLONK 带来了现代 ZKP 最关键的架构范式转移——将证明系统清晰解耦为 **Polynomial IOP（多项式交互式预言机证明）+ PCS（多项式承诺方案）** 两层：

+ 底层采用 **KZG（Kate-Zaverucha-Goldberg）多项式承诺**：CRS 只需结构化的幂次 $\{g_1^{s^0}, \dots, g_1^{s^d}\}$ 与 $g_2^s$，与具体电路解耦，因此一次 **通用初始化（Universal Setup）** 即可通用于任意不超过规模 $d$ 的电路。其求值证明极为简洁：Prover 想证明承诺 $C_f = g_1^{f(s)}$ 满足 $f(z) = y$，由因式定理 $(x - z) \mid (f(x) - y)$，计算商多项式 $q(x) = \frac{f(x)-y}{x-z}$ 并提交 $\pi = g_1^{q(s)}$，Verifier 只需检查一次配对：
  $$
  e\!\left(C_f \cdot g_1^{-y},\ g_2\right) \stackrel{?}{=} e\!\left(\pi,\ g_2^{s} \cdot g_2^{-z}\right)
  $$
+ 上层抛弃固定形式的 R1CS，改用 **PLONKish 表格约束 + 置换检验（Grand Product Permutation Check）**，原生支持自定义高次门与 **查找表（Lookup Arguments，如 Plookup）**，显著降低位运算与哈希的电路规模。

#### Halo2 / IPA 与 Folding（Nova）

为彻底去掉对可信初始化的依赖，Halo2 用基于离散对数的 **内积论证（IPA）** 替代 KZG 实现透明设置，并支持高效的递归证明聚合；而 **折叠方案（Folding Scheme，如 Nova）** 进一步在生成最终证明前将多步增量计算不断“折叠”累加为单个实例，大幅提升了 zkVM（如 RISC Zero、SP1）的证明吞吐。

#### zk-STARK 与 FRI（2018）

zk-STARK（**S**calable **T**ransparent **AR**gument of **K**nowledge）走的是完全不同的对称密码学路线，用纯哈希函数 + Reed-Solomon 纠错码 + **FRI（低度测试协议）** 取代椭圆曲线与双线性配对：

+ **Transparent（完全透明）**：零 Trusted Setup，不需要任何有毒废料或仪式；
+ **抗量子计算**：不依赖离散对数假设，仅依赖抗碰撞哈希；
+ **权衡**：证明体量较大（通常数十至上百 KB，远大于 Groth16 的 ~192 B），但 Prover 生成速度极快且适合大规模批量计算（Starknet、主流 zkVM 广泛采用）。

| 代表方案 | Trusted Setup | 证明大小 | 验证复杂度 | 抗量子性 | 核心特征 |
| :---: | :---: | :---: | :---: | :---: | :--- |
| **Pinocchio (2013)** | 每电路独立 | ~288 B | $O(1)$ 配对 | 否 | 首个接近实用的通用 QAP zk-SNARK |
| **Groth16 (2016)** | 每电路独立 | ~192 B（3 群元素） | $O(1)$（3 配对） | 否 | 链上验证极致简洁，工业界标杆 |
| **PLONK + KZG (2019)** | 通用一次（Universal） | ~400–800 B | $O(1)$ 配对 | 否 | Polynomial IOP + PCS 解耦，支持自定义门与 Lookup |
| **Halo2 (IPA)** | 无需（Transparent） | 数 KB | $O(N)$（可递归摊销） | 否 | 无可信设置，原生支持高效递归聚合 |
| **zk-STARK (FRI)** | 无需（Transparent） | 数十 KB | $O(\log^2 N)$ | **是** | 纯哈希构造，Prover 极快，免配对、抗量子 |
