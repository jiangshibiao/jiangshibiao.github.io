---
categories: Math
cover: https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/covers/Multi-Party-ECDSA-Threshold-Signatures.png
date: 2025-07-14 23:53:32
description: 从秘密分享、DKG 与 MtA 出发，系统梳理 ECDSA 门限签名的核心原理，以及 GG18、GG20、CMP20 到 CGCMP 的协议演进与安全攻防。
series: 密码学与安全协议
tags: [Digest, Cryptography]
title: 多方计算之 ECDSA 门限签名
updated: 2026-12-16
---

本文会重点基于 ECDSA 的场景介绍安全多方计算框架下的门限签名：

+ **安全多方计算**（Secure **M**ulti-**P**arty **C**omputation）是一种隐私计算技术，用于多方在不泄露私有输入的情况下计算任意函数。常见概念包括：秘密分享、不经意传输、混淆电路、同态加密等。
+ **门限签名**（**T**hreshold **S**ignature **S**cheme）是一种加密数字签名协议，是安全多方计算的实际应用场景。通常用 $(t,n)$ 表达：密钥散布在 $n$ 个人手里，$< t$ 个人一定无法签名成功，但任意 $\ge t$ 个人一定能签名成功。

与 MPC 关系密切的另一支柱是 **零知识证明（ZKP）**（详见姊妹篇 [《零知识证明》](/Zero-Knowledge-Proof/)）：前者解决“多方各自持有私有输入、共同计算联合函数 $f(x_1, \dots, x_n)$”，后者解决“单方持有秘密见证、向验证者证明某命题为真”。在恶意敌手模型下的现代 MPC 门限签名协议（如后文的 GG18/GG20/CMP20）中，ZKP 也是防止参与者作弊的核心子组件。

## 经典 MPC 模型与 ZKP 辨析

+ **匿名求平均工资（加法秘密分享直觉）**：$n$ 个人想计算各自工资 $x_1, \dots, x_n$ 的平均值却不想暴露隐私。第 $1$ 个人把 $x_1$ 加上一个极大随机数 $r$ 传给第 $2$ 个人，后续每人依次加上自己的 $x_i$ 向后传递，最后回到第 $1$ 个人手里减去 $r$ 再除以 $n$，即可得到精确均值 $\frac{1}{n}\sum x_i$（注：该朴素协议仅防半诚实且不合谋的参与者）。
+ **姚期智的百万富翁问题（1982）与混淆电路（1986）**：图灵奖得主姚期智（Andrew Yao）在 1982 年提出了奠定 MPC 学科基石的问题——两位百万富翁 Alice（资产 $a$）和 Bob（资产 $b$）想在不透露各自具体财产的前提下比较谁更富有，即安全计算指示函数 $f(a, b) = \mathbb{I}[a > b]$。1986 年姚期智进一步提出 **混淆电路（Garbled Circuits）**，将任意布尔电路的真值表用对称密钥逐层加密打乱，配合 **不经意传输（Oblivious Transfer, OT）** 证明了任意二方函数都可以实现安全计算。
+ **MPC 与 ZKP 的反向融合（MPC-in-the-Head）**：不仅 MPC 依赖 ZKP 防作弊，2007 年 Ishai 等人提出的 **MPC-in-the-Head** 范式还反过来用 MPC 构造 ZKP——Prover 在本地模拟一场 $n$ 方 MPC 验证秘密 $w$ 的合法性，对各模拟参与方的视图做承诺后，由 Verifier 随机抽查其中 $n-1$ 方的状态（足以检测作弊又达不到泄露秘密的门限），催生了 ZKBoo、Ligero 等免可信设置的证明系统。

## 前置知识

#### Shamir's Secret Sharing

1979 年 Shamir 在 [How to share a secret](http://web.mit.edu/6.857/OldStuff/Fall03/ref/Shamir-HowToShareASecret.pdf) 中提出。

目标：在门限 $(t,n)$ 中分享秘密，即 $n$ 个人各自持有部分秘密，任意 $t$ 个人能还原出完整秘密。

原理：秘密是多项式 $f(x)=a_0+a_1x+\dots+a_{t-1}x^{t-1}$ 中的 $a_0$，每次还原时利用拉格朗日插值。

注意：初始时依赖可信赖第三方（Dealer）生成多项式并分发 $(x,f(x))$。

#### Fiat-Shamir Heuristic

1986 年 Fiat 和 Shamir 在 [How to Prove Yourself: Practical Solutions to Identification and Signature Problems](https://dl.acm.org/doi/10.5555/36664.36676) 中提出。

目标：零知识证明（**Z**ero-**K**nowledge **P**roof）转为非交互式版本（**N**on-**I**nteractive **Z**ero-**K**nowledge Proof）。

原理：把交互式协议中 Verifier 的挑战通过哈希函数来自行生成。

#### Schnorr Identification Protocol

1989 年 Schnorr 在 [Efficient Identification and Signatures for Smart Cards](https://dl.acm.org/doi/10.5555/646754.705037) 中提出。

目标：设有限域 $\mathbb{Z}_q$ 下的生成元是 $g$，Prover 想在不泄露 $\alpha$ 的情况下证明他知道 $\alpha$ 满足 $y=g^{\alpha} \mod p$。

原理：

1. 承诺（Commit）：Prover 随机选择 $k \in \mathbb{Z}_q$，计算 $r=g^k \mod p$ 发送给 Verifier。
2. 挑战（Challenge）：Verifier 随机选择 $e \in \mathbb{Z}_q$ 并发送给 Prover。
3. 响应（Response）：Prover 计算 $z=k+e \cdot \alpha \mod q$ 并发送给 Verifier。
4. 验证（Verify）：Verifier 检查 $g^z \stackrel{?}{=} r \cdot y^e$ 是否成立。

#### Feldman Verifiable Secret Sharing

1987 年 Feldman 在 [A Practical Scheme for Non-interactive Verifiable Secret Sharing](https://www.cs.umd.edu/~gasarch/TOPICS/secretsharing/feldmanVSS.pdf) 中提出。

目标：在门限 $(t,n)$ 分享秘密的基础上，保证了 Dealer 在分发 $(x,f(x))$ 时无法恶意替换。

原理：

+ Dealer 在分发的同时声明 $c_0=g^{a_0},c_1=g^{a_1},\dots,c_{t-1}=g^{a_{t-1}}$。
+ 每个成员收到 $(x,f(x))$ 后验证 $g^{f(x)}=\prod_i c_i^{x^i}$ 是否成立。

#### Pedersen Commitment & Pedersen Verifiable Secret Sharing

1991 年 Pedersen 在 [Non-Interactive and Information-Theoretic Secure Verifiable Secret Sharing](https://link.springer.com/content/pdf/10.1007%2F3-540-46766-1_9.pdf) 中提出。

Pedersen Commitment 目标：Prover 想针对事先不公开的值 $\alpha$ 提交承诺，使得公开后可验证不可篡改。

Pedersen Commitment 原理：

+ 承诺（Commit）：Prover 随机选择盲化因子 $r \in \mathbb{Z}_q$，计算承诺 $C=g^{\alpha}h^r \mod p$ 并发送给 Verifier。
+ 打开（Open）：Prover 公开 $(\alpha,r)$，Verifier 验证 $C \stackrel{?}{=} g^{\alpha}h^r$。

Pedersen Commitment 评价：

+ 完美隐藏性：满足信息论安全（Information-Theoretic Secure），即不依赖于计算复杂性假设。
+ 计算绑定性：在离散对数困难性下，敌手无法找到 $(\alpha',r')$ 使得 $(\alpha,r),(\alpha',r')$ 能生成同样的 $C$。
+ （加）同态性：注意到 $C_1 \cdot C_2=g^{m_1+m_2}h^{r_1+r_2}$。

Pedersen Verifiable Secret Sharing 原理：

+ 新增 $g(x)=b_0+b_1x+\dots+b_{t-1}x^{t-1}$ 这个陪跑多项式，分发时发送 $(x,f(x),g(x))$。
+ Dealer 分发后公布 $c_i=s^{a_i}t^{b_i}$  作为承诺，成员验证 $s^{f(x)}t^{g(x)}=\prod_i c_i^{x^i}$。

#### Distributed Key Generation

VSS 协议中不依赖 Dealer 的密钥分享算法被称为分布式密钥生成技术（**D**istributed **K**ey **G**eneration）。

1991 年 Pedersen 在 [A Threshold Cryptosystem without a Trusted Party](https://allquantor.at/blockchainbib/pdf/pedersen1991threshold.pdf) 中提出 **Pedersen's DKG**。

+ $n$ 个人各自随机选择一个秘密 $u_i$，密钥 $x=\sum_i u_i$。
+ 每位参与者把 $u_i$ 通过 Feldman VSS $t-1$ 阶多项式分发给其他参与者。记 $f_j(x)$ 为表示第 $j$ 位参与者秘密的多项式，那么第 $i$ 位参与者最终会收到 $f_0(i),f_1(i),\dots,f_{n-1}(i)$，并计算 $x_i=\sum_j f_{j}(i)$。
+ 当 $t$ 个参与者想要还原私钥时，用他们的 $(id_i,x_{id_i})$ 拼成的多项式在 $0$ 处的值即为密钥 $x$。 

1999 年 Gennaro 在 [Secure distributed key generation for discrete-log based cryptosystems](https://dl.acm.org/doi/10.5555/1756123.1756153) 中提出恶意参与者可能通过特殊构造的贡献值使得 Pedersen's DKG 协议泄露共享私钥的信息，并初步给了个新方案。

2006 年，Gennaro 在 [Secure Distributed Key Generation for Discrete-Log Based Cryptosystems](https://link.springer.com/article/10.1007/s00145-006-0347-3) 中正式提出可证明安全的非交互式的 **Gennaro's DKG**，引入了零知识证明、双重验证机制和适应性安全。

#### Multiplicative-to-Additive

目标：乘法到加法的转换协议。假设 Alice 和 Bob 各自有个秘密值 $a \in \mathbb{Z}_q,b \in \mathbb{Z}_q$，MtA 能在不泄露各自秘密的情况下，让他们各自得到 $\alpha \in \mathbb{Z}_q,\beta \in \mathbb{Z}_q$ 使得 $ab=\alpha+\beta \mod q$。

MtA 通常使用 Paillier 工具，其具有同态加的特性，详见 [《密码学导论》](/Introduction-to-Cryptography/)。

## ECDSA 多方签名原理

#### 目标

设 $\mathbb{G}$ 是有限域下阶为 $q$ 的椭圆曲线，$g$ 是其生成元。私钥是 $x$，公钥是 $y=g^x \in \mathbb{G}$。

+ 签名：将待签字符串表示成字符串 $m \in \mathbb{Z}_q$，取随机数 $k \in \mathbb{Z}_q$，计算 $R=g^{k^{-1}} \in \mathbb{G}$，设 $r$ 是 $R$ 点在椭圆上的横坐标，计算 $s=k(m+xr) \mod q$，称 $(R,s)$ 是一组对 $m$ 的签名。
+ 验签：计算 $R'=g^{ms^{-1} \mod q} y^{rs^{-1} \mod q} \in \mathbb{G}$，判断是否满足 $r$ 是 $R'$ 的横坐标。 

上述签名方式与标准流程略有区别（$R$ 处从 $g^{k}$ 改为 $g^{k^{-1}}$，$s$ 处从 $k^{-1}$ 改为 $k$），这是因为 $k$ 与 $k^{-1}$ 在 $\mathbb{Z}_q^*$ 上同分布，将逆元放到指数计算 $R$ 上可以避免在求解 $s$ 时直接对共享的 $k$ 做分布式求逆。 

现在假设私钥是被 $n$ 个参与者各自维护（即 $x=\sum x_i$），他们想基于门限 $t$ 对 $m$ 进行签名但不泄露私钥。 

#### 原理

密钥生成时每位参与者各自准备 $x_i$，认为全局私钥为 $x=\sum x_i$。

每次签名时每位参与者各自取随机数 $k_i$，认为全局随机数 $k=\sum k_i$。

求 $r=g^{k^{-1}}$ 时引入辅助随机数 $\gamma=\sum \gamma_i$，同样由每个参与者各自生成： 

$$
\begin{aligned} g^{k^{-1}}&=g^{\gamma k^{-1} \gamma^{-1}} \\ &=\left(g^{\sum \gamma_i} \right)^{(k\gamma)^{-1}} \\ &=\left(\prod g^{\gamma_i} \right)^{(k\gamma)^{-1}} \end{aligned} 
$$

注意到各自公开 $g^{\gamma_i}$ 不影响 $\gamma_i$ 的安全性，只需优雅计算出 $k \gamma$ 即可。为了求出 $k\gamma$，每一组参与者 $(i,j)$ 需要用 MtA 协议将 $k_i\gamma_j$ 拆解为 $k_i\gamma_j=\alpha_{i,j}+\beta_{i,j}$，即双方各自持有 $\alpha_{i,j}$ 和 $\beta_{i,j}$。最后每个参与者求出 $\delta_i$：

$$
\begin{aligned} k\gamma&=\left(\sum k_i\right)\left(\sum \gamma_i \right) \\ &=\sum\limits_{i \ne j}k_i \gamma_j+\sum \limits_i k_i \gamma_i \\ &=\sum\limits_{i \ne j}(\alpha_{i,j}+\beta_{i,j})+\sum \limits_i k_i\gamma_i \\ &=\sum \limits_i \left(\delta_i=k_i\gamma_i+\sum_{j \ne i} \alpha_{i,j} +\sum_{j \ne i} \beta_{j, i}\right) \end{aligned}
$$

计算 $s$ 时，每一组参与者 $(i,j)$ 同样用 MtA 将 $k_ix_j$ 拆解为 $k_ix_j=\mu_{i,j}+\nu_{i,j}$，最后每个参与者求出 $\sigma_i$ 和 $s_i$：

$$
s=k(m+xr)=\left(\sum \limits_i mk_i\right)+\left(\sum \limits_i k_i\right)\left(\sum \limits_i x_i\right)r=\sum \limits_i (s_i=mk_i+r\sigma_i) \\
\sigma_i=k_ix_i+\sum \limits_{j \ne i}\mu_{i,j}+\sum \limits_{j \ne i}\nu_{i,j}
$$

## GG18 & GG20

原论文：[Fast Multiparty Threshold ECDSA with Fast Trustless Setup](https://eprint.iacr.org/2019/114)，鸣谢 cig01 的 [讲解](https://aandds.com/blog/multiparty-threshold-ecdsa.html)。

#### 协议流程

**密钥生成阶段**

1. 每个参与者 $i$ 生成 $u_i \in \mathbb{Z}_q$，生成承诺 $(KGC_i,KGD_i)=\text{Com}(g^{u_i})$ 并广播 $KGC_i$ 和 Paillier 公钥 $E_i$。
2. 参与者进行 DKG，即每个参与者基于自身的秘密 $u_i$ 进行 $(t,n)$ 的 Feldman-VSS，点对点广播结束后计算出属于自己的 Shamir 私钥分片 $x_i$。同时每个参与者广播 $KGD_i$，未来签名的私钥是 $x=\sum_i u_i$，公钥是 $y=g^x=\prod_i g^{u_i}$。
3. 每位参与者 $i$ 用 ZKP 证明他们知道 $x_i$（因为 $g^{x_i}$ 是公开的）且同态加密的 $N_i=p_iq_i$ 中无平方因子。

**参与者集合 $S$（$|S| = t$）对消息 $m$ 的签名阶段**

进入签名时，每位参与者 $i \in S$ 先用拉格朗日插值系数 $\lambda_i$ 将 Shamir 分片 $x_i$ 转为加法分片 $w_i = \lambda_i x_i \mod q$，满足 $\sum_{i \in S} w_i = x$（对应的公开验证值为 $W_i = g^{w_i}$）。

1. 签名参与者 $i \in S$ 生成 $k_i,\gamma_i \in \mathbb{Z}_q$，计算 $[C_i,D_i]=\text{Com}(g^{\gamma_i})$ 并广播 $C_i$。
2. 每一组签名参与者 $(i,j) \in S$ 进行两个 MtA 子协议：
   + MtA：计算 $k_i\gamma_j=\alpha_{i,j}+\beta_{i,j}$。每个签名参与者 $i \in S$ 生成 $\delta_i=k_i\gamma_i+\sum_{j \ne i}\alpha_{i,j}+\sum_{j \ne i}\beta_{j,i}$。
   + MtAwc（带校验的 MtA，绑定公开的 $W_j = g^{w_j}$）：计算 $k_iw_j=\mu_{i,j}+\nu_{i,j}$。每个签名参与者 $i \in S$ 生成 $\sigma_i=k_iw_i+\sum_{j \ne i}\mu_{i,j}+\sum_{j \ne i}\nu_{j,i}$。
3. 签名参与者 $i \in S$ 广播 $\delta_i$，大家可以共同还原出 $\delta=\sum_{i \in S}\delta_i=k\gamma$，并计算 $\delta^{-1}$。
4. 签名参与者 $i \in S$ 广播 $D_i$，大家可以共同还原出 $R=g^{(\sum_{i \in S}\gamma_i)\delta^{-1}}=g^{k^{-1}}$ 并计算 $r=H'(R)$。
5. 签名参与者 $i \in S$ 计算 $s_i=mk_i+r\sigma_i$，则签名值满足 $s=\sum_{i \in S} s_i$。为了防止恶意方在拿到诚实方的 $s_i$ 后构造不一致的签名分片导致信息泄露，GG18 增加了 5 轮盲化一致性校验：
   1. 签名参与者 $i \in S$ 生成 $\ell_i,\rho_i \in \mathbb{Z}_q$，计算 $V_i=R^{s_i}g^{\ell_i},A_i=g^{\rho_i},[\hat{C}_i,\hat{D}_i]=\text{Com}(V_i,A_i)$ 并广播 $\hat{C}_i$。
   2. 签名参与者 $i \in S$ 广播 $\hat{D}_i$，并用 ZKP 证明他知道 $(s_i,\ell_i,\rho_i)$ 使得 $V_i=R^{s_i}g^{\ell_i},A_i=g^{\rho_i}$（如果证明失败则流程结束）。设 $\rho=\sum_{i \in S}\rho_i,\ell=\sum_{i\in S}\ell_i,A=\prod_{i \in S}A_i$，那么当所有人的 $s_i$ 合法（即 $R^{\sum s_i} = g^m y^r$）时，$V=g^{-m}y^{-r}\prod_{i \in S}V_i$ 必然满足 $V=g^\ell$。
   3. 签名参与者 $i \in S$ 计算 $U_i=V^{\rho_i},T_i=A^{\ell_i},[\tilde{C}_i,\tilde{D}_i]=\text{Com}(U_i,T_i)$ 并广播 $\tilde{C}_i$。
   4. 签名参与者 $i \in S$ 广播 $\tilde{D}_i$。大家验证 $\prod_{i\in S}U_i \stackrel{?}{=} \prod_{i\in S}T_i$（等价于校验 $V^{\rho} \stackrel{?}{=} g^{\ell \rho}$），若失败则协议终止。
   5. 经过上述步骤验证后，签名参与者 $i \in S$ 就可以安全广播 $s_i$ 了，签名值满足 $s=\sum_{i \in S}s_i$。

#### Range Proof

GG18 在签名过程中需要对 MtA 子协议进行 Range Proof：利用 Paillier 加密算法来实现 MtA 协议，Bob 计算得到的 $\alpha=ab-\beta \mod N$ 是基于 Paillier 的公钥取模的，而我们希望这个结果能在模 $q$ 域下保持正确。

GG18 核心逻辑是 **控制数值范围防止对 $N$ 取模**。Alice 把计算公式改为加：$\text{Enc}(a) \otimes b + \text{Enc}(\beta')$，注意本地使用 $\beta=-\beta' \mod q$，这样能在模 $q$ 域下保持 MtA 结果的准确性。如果 $(a,b,\beta')$ 在数值上能保证 $ab+\beta'<N$，那么 Paillier 流程相当于没有执行 $\mod N$ 行为，Bob 解开后的 $\alpha$ 一定是模 $q$ 域下正确的。

GG18 为了确保 $ab+\beta'<N$ 成立，要求 $N>q^8$（密钥生成阶段检查），$a<q^3$（Alice 生成时保证且声明），$b<q^3,\beta'<q^7$（Bob 生成时保证且声明）。这样就有 $ab+\beta'<q^3 \cdot q^3+q^7<q^8<N$。

在区块链实践中，$q$ 是 Secp256k1 的阶（order），256 比特位长度；$N$ 是 2048 比特位长度。

#### GG20

原论文：[One Round Threshold ECDSA with Identifiable Abort](https://eprint.iacr.org/2020/540)（CCS 2020）。GG18 在工程上有两个核心瓶颈：签名需要 9 轮且依赖消息 $m$；一旦某方作恶，全员只能中止而无法定位作恶者。GG20 围绕这两点做了两项关键改进：

1. **离线预处理 + 在线 1 轮签名（1-Round Online）**：
   + 观察签名分片 $s_i = mk_i + r\sigma_i$，其中 $k_i, \gamma_i$ 生成、MtA 协议以及 $R = g^{k^{-1}}$ 的计算均不依赖消息 $m$。
   + GG20 将这些步骤前移至 **离线预签名阶段（6 轮）**，提前产出预签名状态 $(R, k_i, \sigma_i)$；消息 $m$ 到达后只需 **在线 1 轮** 广播 $s_i$ 即可求和得到 $s = \sum_{i \in S} s_i$。
2. **用离线一致性承诺替代 GG18 的 5 轮盲化校验，并实现可识别中止（Identifiable Abort）**：
   + 离线阶段末，各节点公开 $R_i = R^{k_i}$ 与 $S_i = R^{\sigma_i}$（并附 ZKP 证明与此前承诺一致）。大家验证全局一致性：
     $$
     \prod_{i \in S} R_i = R^{\sum k_i} = R^k = g, \qquad \prod_{i \in S} S_i = R^{\sum \sigma_i} = R^{kx} = g^x = y
     $$
   + 在线阶段直接广播 $s_i$ 并验签；仅当最终签名验证失败时才触发追责，逐一检查每个节点公布的 $s_i$ 是否满足：
     $$
     R^{s_i} = R^{mk_i + r\sigma_i} \stackrel{?}{=} R_i^m \cdot S_i^r
     $$
     任何篡改 $s_i$ 的恶意节点都会在这一步被立刻定位并剔除。

#### 安全性问题

GG18 与 GG20 在实际部署中暴露过几类具有代表性的协议级与实现级安全问题：

+ **BitForge 漏洞族（CVE-2023-33241，2023 披露）**：根源在于密钥生成阶段漏掉了对 Paillier 模数 $N_i = p_i q_i$ 的 **无小素因子证明**。
  + 若恶意方构造含若干 16 比特小素因子 $f_1, \dots, f_m$ 的合数模数 $N^*$，并在 MtA 中向诚实方发送精心构造的密文（明文在 $\bmod f_j$ 意义下偏置），利用诚实方后续是否触发中止作为 1-bit 反馈，即可逐步测出私钥分片满足的同余方程组：
    $$
    x_i \equiv r_j \pmod{f_j}, \qquad j = 1, 2, \dots, m
    $$
  + 由基础数论中的 **中国剩余定理（CRT）**，只需收集满足 $\prod f_j > q$ 的余数（约 16 次签名交互），即可唯一还原 256 比特的完整私钥分片 $x_i$。
+ **辅助参数 $\tilde{N}$ 的合法性缺陷**：GG18/GG20 的 Range Proof 依赖 Fujisaki-Okamoto 承诺参数 $(\tilde{N}, s, t)$。若未通过 ZKP 验证 $\tilde{N}$ 为合法 Blum 整数且 $s \in \langle t \rangle$，攻击者可绕过范围约束，在 MtA 中构造超范围输入触发 $\bmod N$ 回绕以窃取秘密。
+ **预签名一次性与并发安全缺失**：若不同消息 $m_1 \ne m_2$ 复用了同一预签名 $R$，由 $s_1 - s_2 = k(m_1 - m_2) \bmod q$ 可瞬间解出 $k$ 与私钥 $x$；此外 GG18/GG20 仅在独立模型（Standalone）下给出安全证明，并发签名时重绕证明会失效，无法保证可组合安全——这正是 CMP20 引入 UC 框架的动机。

## CMP20

原论文：[UC Non-Interactive, Proactive, Threshold ECDSA](https://eprint.iacr.org/2020/492)（CCS 2020）。CMP20 将安全证明升级至 **UC（Universal Composability，通用可组合）框架**，原生支持任意并发执行；同时将离线预签名压缩至 **3 轮**（在线仍为 **1 轮**），并内建 **主动密钥刷新（Proactive Key Refresh）**。其防作弊逻辑统一归约到以下 4 个基于 Ring-Pedersen 参数的 Paillier 零知识证明：

#### Range Proof 细节

+ `enc`：输入 $(N_0,K)$，证明 $\exists k \in \pm 2^\ell$ 使得 $K=\text{Paillier}(k;\rho,N_0)$。用于保证发送密文对应的明文在安全区间内。
+ `aff-p`：输入 $(N_0,N_1,D,C,Y,X)$，证明 $\exists x \in \pm 2^\ell, y \in \pm 2^{\ell'}$ 使得
$$
X=\text{Paillier}(x;\rho_x,N_1),\quad Y=\text{Paillier}(y;\rho_y,N_1),\quad D=C^x \cdot \text{Paillier}(y;\rho,N_0) \mod N_0^2
$$
用于证明对他人密文 $C$ 做的同态仿射变换 $C^x \cdot \text{Enc}(y)$ 与本地提交密文 $X, Y$ 一致。
+ `aff-g`：输入 $(\mathbb{G}_q, g, N_0, N_1, C, D, Y, X)$，证明 $\exists x \in \pm 2^\ell, y \in \pm 2^{\ell'}$ 使得
$$
g^x=X \in \mathbb{G},\quad Y=\text{Paillier}(y;\rho_1,N_1),\quad D=C^x \cdot \text{Paillier}(y;\rho_0,N_0) \mod N_0^2
$$
将同态仿射变换直接绑定到公开椭圆曲线点 $X = g^x$（如公钥分片 $X_j$ 或 $\Gamma_j = g^{\gamma_j}$），替代 GG18 的 MtAwc。
+ `log`：输入 $(\mathbb{G}_q, g, N_0, C, X)$，证明 $\exists x \in \pm 2^\ell$ 使得 $C=\text{Paillier}(x;\rho,N_0),\ X=g^x$。用于证明 Paillier 密文与群元素对应的明文指数一致。

#### 协议流程

**1. 密钥生成与主动刷新（KeyGen & Key Refresh，3 轮）**

+ **KeyGen**：各节点通过带 Commit-Reveal 的 DKG 生成私钥分片 $x_i$ 与公钥分片 $X_i = g^{x_i}$（总公钥 $y = \prod X_i$）；同时各自生成 Paillier 模数 $N_i$ 与 Ring-Pedersen 参数 $(\hat{N}_i, s_i, t_i)$，附带模数合法性证明（`mod` / `prm`，后续 CGCMP 补齐无小因子证明 `fac`）从源头消除恶意模数风险。
+ **Key Refresh**：每个节点 $i$ 生成总和为 $0$ 的随机增量 $\sum_j \Delta_{i,j} = 0 \bmod q$ 分发给其余节点，节点 $j$ 更新分片为 $x_j' = x_j + \sum_i \Delta_{i,j}$ 并轮换 Paillier 密钥。更新后总私钥 $\sum_j x_j' = \sum_j x_j = x$ 与链上公钥 $y$ 不变，从而防御跨时间窗口的渐进式渗透攻击。

**2. 离线预签名（Presigning，3 轮）**

设参与签名集合为 $S$（已转换为加法分片 $x_i$，满足 $\sum_{i \in S} x_i = x$）：

1. **Round 1**：节点 $i \in S$ 随机选取 $k_i, \gamma_i \in \mathbb{Z}_q$，计算 $K_i = \text{Enc}_i(k_i)$、$G_i = \text{Enc}_i(\gamma_i)$ 并附 `enc` 证明，广播 $(K_i, G_i)$。
2. **Round 2**：节点 $i \in S$ 广播 $\Gamma_i = g^{\gamma_i}$ 及关于 $(G_i, \Gamma_i)$ 的 **`log`** 证明；同时对每个 $j \ne i$ 分别随机选 $\beta_{i,j}, \hat{\beta}_{i,j}$，利用 $K_j$ 做两组同态仿射变换：
   $$
   D_{j,i} = K_j^{\gamma_i} \cdot \text{Enc}_j(-\beta_{i,j}), \qquad \hat{D}_{j,i} = K_j^{x_i} \cdot \text{Enc}_j(-\hat{\beta}_{i,j})
   $$
   并分别附带绑定 $\Gamma_i$ 与 $X_i$ 的 **`aff-g`** 证明及密文 $F_{j,i} = \text{Enc}_i(\beta_{i,j})$、$\hat{F}_{j,i} = \text{Enc}_i(\hat{\beta}_{i,j})$ 发送给节点 $j$。
3. **Round 3**：节点 $i \in S$ 解密收到的 $D_{i,j}, \hat{D}_{i,j}$，得到 $\alpha_{i,j} = k_i \gamma_j - \beta_{j,i}$ 与 $\hat{\alpha}_{i,j} = k_i x_j - \hat{\beta}_{j,i}$，本地汇总：
   $$
   \delta_i = k_i \gamma_i + \sum_{j \ne i} (\alpha_{i,j} + \beta_{i,j}), \qquad \chi_i = k_i x_i + \sum_{j \ne i} (\hat{\alpha}_{i,j} + \hat{\beta}_{i,j})
   $$
   由于求和时交叉项 $-\beta_{j,i}$ 与 $+\beta_{i,j}$ 两两抵消，严格满足 $\delta = \sum_{i \in S} \delta_i = k\gamma$ 与 $\sum_{i \in S} \chi_i = kx$。随后令 $\Gamma = \prod_{j \in S} \Gamma_j = g^\gamma$，节点 $i$ 计算 $\Delta_i = \Gamma^{k_i}$ 并广播 $(\delta_i, \Delta_i)$ 及关于 $(K_i, \Delta_i)$ 的 **`log`** 证明。
   全员检验 $\prod_{i \in S} \Delta_i \stackrel{?}{=} g^{\delta}$ 通过后，计算签名点 $R = \Gamma^{\delta^{-1}} = g^{k^{-1}}$，保存三元组 $(R, k_i, \chi_i)$ 并立即销毁 $\gamma_i, \delta_i$ 等全部临时状态。

**3. 在线签名（Signing，1 轮）**

消息 $m$ 到达时，记 $r$ 为 $R$ 的横坐标，各节点直接广播 $s_i = mk_i + r\chi_i \bmod q$，相加即得 $s = \sum_{i \in S} s_i = k(m + xr) \bmod q$，验签通过后输出 $(r, s)$。

#### CGCMP

这篇论文的形成有一段佳话：Rosario Gennaro 和 Steven Goldfeder 在 CCS 2020 提出了 GG20，而 Ran Canetti、Nikolaos Makriyannis、Udi Peled 同样在 CCS 2020 提出了 CMP20；双方在 2021 年合作提出了 CGCMP，里面提供了具有 trade-off 的两个签名方法（3 轮离线+1 轮在线的极速版，与支持 Identifiable Abort 的 6 轮离线+1 轮在线版）；2024 年团队再次更新 CGCMP，引入更严格的 Paillier 无小因子证明（`fac`）等修复细节并统一了签名流程。

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Multi-Party-ECDSA-Threshold-Signatures/cmp.jpg)

## 延伸路线：DKLs23（免 Paillier 的 OT 路线）

原论文：[Threshold ECDSA in Three Rounds](https://eprint.iacr.org/2023/765)（Doerner、Kondi、Lee、Shelat，IEEE S&P 2024，延续 DKLs18/19 路线）。

从 GG18 到 CGCMP，整条谱系都依赖 **Paillier 同态加密** 来实现 MtA。这带来两个天然代价：一是 2048 比特以上大整数模幂运算与复杂 Range Proof（`enc`/`aff-g`/`mod`/`fac`）导致 CPU 开销较重；二是历史上诸多高危漏洞（如 BitForge）均源于 Paillier 模数合法性检查疏漏。

**DKLs23 的核心思路是彻底抛弃 Paillier，改用基于对称密码的「不经意传输扩展（OT Extension）」直接完成 MtA**：

+ **OT 实现 MtA 的核心原理**：设 Alice 持有 $a \in \mathbb{Z}_q$，Bob 持有 $b \in \mathbb{Z}_q$。将 $b$ 展开为二进制比特串 $b = \sum_{\ell=0}^{\kappa-1} b_\ell 2^\ell$（$b_\ell \in \{0, 1\}$），则乘积可改写为逐比特选择之和：
  $$
  a \cdot b = \sum_{\ell=0}^{\kappa-1} \left(a \cdot 2^\ell\right) b_\ell \pmod q
  $$
  对每一位 $\ell$，Alice 随机选取盲化值 $r_\ell \in \mathbb{Z}_q$，发起一次 2 选 1 的不经意传输（1-out-of-2 OT），提供两个选项：
  $$
  m_{\ell, 0} = -r_\ell \bmod q, \qquad m_{\ell, 1} = \left(a \cdot 2^\ell - r_\ell\right) \bmod q
  $$
  Bob 以选择比特 $b_\ell$ 秘密取走 $t_\ell = m_{\ell, b_\ell} = a \cdot 2^\ell b_\ell - r_\ell \bmod q$（Alice 不知 $b_\ell$，Bob 亦无法得知另一选项）。随后 Alice 令 $\alpha = \sum_\ell r_\ell \bmod q$，Bob 令 $\beta = \sum_\ell t_\ell \bmod q$，立即满足：
  $$
  \alpha + \beta = \sum_{\ell=0}^{\kappa-1} \left(r_\ell + a \cdot 2^\ell b_\ell - r_\ell\right) = ab \pmod q
  $$
+ **天然免疫回绕与模数漏洞**：上述所有加法与选择均直接在椭圆曲线阶 $\mathbb{Z}_q$ 上完成，不再存在 $\bmod N$ 与 $\bmod q$ 不一致的问题，因而无需 Paillier 密钥生成，也无需复杂的 Range Proof（只需叠加随机编码 Gadget 与一致性检验来防御恶意选择性中止）。
+ **工程特性**：DKLs23 将预签名进一步压缩至 **2 轮离线 + 1 轮在线**，在 UC 模型下证明安全且支持主动密钥刷新，单次签名的计算耗时相比 Paillier 路线降低约一个数量级（代价是通信字节数略高于 Paillier 路线，但对现代网络几乎无感）。

## 协议演进对比与参考论文

| 协议 | 安全模型 | 离线 / 在线轮数 | 可识别中止 (IA) | 主动密钥刷新 | 核心密码原语 |
| :---: | :---: | :---: | :---: | :---: | :---: |
| **GG18** | Standalone | 0 / 9 轮 | 不支持 | 不支持 | Paillier + Range Proof |
| **GG20** | Standalone | 6 / 1 轮 | 支持 | 不支持 | Paillier + Range Proof |
| **CMP20** | UC 可组合 | 3 / 1 轮 | 仅支持中止 | 支持 | Paillier + 4 类 ZKP |
| **CGCMP** | UC 可组合 | 3~6 / 1 轮 | 支持 | 支持 | Paillier + `mod`/`fac`/`aff-g` |
| **DKLs23** | UC 可组合 | 2 / 1 轮 | 支持 | 支持 | 纯 OT 扩展（免 Paillier，算力极低） |

| 标题                                                         | 备注                 |
| ------------------------------------------------------------ | -------------------- |
| [Fast Multiparty Threshold ECDSA with Fast Trustless Setup](https://eprint.iacr.org/2019/114.pdf) | GG18，两个作者       |
| [One Round Threshold ECDSA with Identifiable Abort](https://eprint.iacr.org/2020/540) | GG20，两个作者       |
| [UC Non-Interactive, Proactive, Threshold ECDSA](https://eprint.iacr.org/2020/492) | CMP20，三个作者      |
| [UC Non-Interactive, Proactive, Threshold ECDSA with Identifiable Aborts](https://doi.org/10.1145/3372297.3423367) | CGCMP，五个作者      |
| [UC Non-Interactive, Proactive, Distributed ECDSA with Identifiable Aborts](https://eprint.iacr.org/2021/060.pdf) | CGCMP 更新，五个作者 |
| [Threshold ECDSA in Three Rounds](https://eprint.iacr.org/2023/765) | DKLs23，OT 路线，四个作者 |
