---
categories: Math
cover: https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/covers/Elementary-Number-Theory.jpg
date: 2024-06-23 19:19:01
description: 系统整理初等数论核心框架：整除、素数与素性检验、同余、二次剩余与互反律，并延伸至素数分布、素数间隔及亚线性素数计数（Meissel–Lehmer 与解析方法）。
tags: [Digest, Number Theory]
title: 初等数论
updated: 2026-12-16
---

## 整除 Division

**除法定理**（*division theorem*）：若 $a,b \in \mathbb{Z}, b>0$，则存在唯一的整数对 $(q,r)$ 满足 
$$
\begin{align}
a=qb+r \quad 0\le r < b
\end{align}
$$

华罗庚在《数论导引》里的方法很简洁：
$$
\lfloor \frac{a}{b} \rfloor \le \frac{a}{b} < \lfloor \frac{a}{b} \rfloor+1 \quad a,b \in \mathbb{Z}, b>0\\
0 \le a - \lfloor \frac{a}{b} \rfloor \cdot b <b \\
a=\lfloor \frac{a}{b} \rfloor \cdot b+r \quad 0 \le r < b
$$
**整除**（*divide*）：若 $a,b,q \in \mathbb{Z}, a=qb$，则称 $a$ 是 $b$ 的倍数（*multiple*）或 $b$ 整除 $a$，记为 $b|a$。

**最大公约数**（*greatest common divisor*）：同时整除 $a,b$ 的最大非负整数，记为 $\gcd(a,b)$ 或 $(a,b)$。

最大公约数性质：$(a+bc,b)=(a,b),(a,b)=d \Leftrightarrow (a/d,b/d)=1, (0,0)=0,(0,a)=|a|$。

**裴蜀定理**（*Bézout's lemma*）：若整数 $a,b$ 不同时为 $0$，则存在整数 $x,y$ 使得：
$$
\begin{align}
ax+by=(a,b)
\end{align}
$$
裴蜀定理的等价形式： $ax+by=1 \Leftrightarrow (a,b)=1$。

**证明**：注意到一定存在整数 $(x,y)$ 使得 $ax+by>0$，不妨设其线性组合的最小正整数结果是 $d$。

下面我们将证明 $d=(a,b)$。首先我们证明 $d|a$，套用整除定理得到唯一的 $(r,q)$：$a=dq+r(0 \le r < d)$
$$
r=a-dq=a-(ax+by)q=(1-qx)a+(-qy)b
$$
说明 $r$ 也是 $(a,b)$ 的线性组合。由于 $0 \le r<d$，且我们规定线性组合最小正整数是 $d$，所以 $r=0$，即 $d|a$。

同理我们也可以证明 $d|b$，即 $d$ 是 $a,b$ 的公约数。

对于任何 $a,b$ 的其他公约数 $c$，由于 $d=ax+by$，则 $c|d$。所以 $d$ 是 $(a,b)$ 最大公约数。

**扩展欧几里得算法**：通过辗转相除算法来构造性地证明裴蜀定理。

**线性丢番图方程**（*linear diophantine equations*）：裴蜀定理的推广，求以下整数方程的解 $x,y \in \mathbb{Z}$：
$$
\begin{align}
ax+by=c \quad a,b,c \in \mathbb{Z}
\end{align}
$$
**解线性丢番图方程**：若 $a,b$ 不同时为 $0$，则丢番图方程有整数解当且仅当 $d=(a,b)|c$，且所有解形如：
$$
\begin{align}
(x=x_0+\frac{bn}{d},y=y_0-\frac{an}{d}) \quad n \in \mathbb{Z}
\end{align}
$$
有解的必要性：若 $(x,y)$ 是一组整数解，则 $ax+by=c$。又因为 $d|a,d|b$，所以 $d|c$。

有解的充分性：由裴蜀定理得存在 $s,t \in \mathbb{Z}$ 使得 $d=sa+tb$。不妨设 $c=dm$，则 $c=(ms)a+(mb)t$。

通式的正确性：设 $x_0=ms,y_0=mb$，易验证 $a(x_0+\frac{bn}{d})+b(y_0-\frac{an}{d})=c$。

通式的唯一性：反证。设存在一组解 $(x,y)$ 不满足通式，但仍然能推导出以下符合通式的矛盾：
$$
a(x-x_0)+b(y-y_0)=0 \\
\frac{a}{d}(x-x_0)=-\frac{b}{d}(y-y_0) \\
\text{WLOG. } b \ne 0 \Rightarrow \frac{b}{d} ~|~ [\frac{a}{d}(x-x_0)] \\
\exists n \in \mathbb{Z}, \quad x-x_0=\frac{b}{d} n \\
\exists n \in \mathbb{Z}, \quad -\frac{b}{d}(y-y_0)=\frac{a}{d}(x-x_0)=\frac{ab}{d^2}n \\
\exists n \in \mathbb{Z},\quad y=y_0-\frac{a}{d}n
$$

## 素数 Prime Number

进制定理：若 $b \in \mathbb{N}^+,b>1$，所有正整数 $n$ 都可以被唯一表示成以下形式：
$$
\begin{align}
n=a_kb^k+a_{k-1}b^{k-1}+\dots+a_1b+a_0 \quad 0 \le a_{0,1,..,k}<b,a_k \ne 0
\end{align}
$$
素数/质数（*prime number*）：大于 $1$ 且不能被除了 $1$ 和其本身外的任何自然数整除的自然数。

合数（*composite number*）：大于 $1$ 且不是素数的自然数。

素数的简单性质：

+   任何大于 $1$ 的自然数都有一个质因数（*prime divisor*）。
+   合数 $n$ 必然存在一个不超过 $\sqrt n$ 的质因数。
+   有无限多个素数。反证法：假设可穷举成 $p_1,p_2,\dots,p_n$，则 $Q=p_1p_2\dots p_n+1$ 不能被任何 $p_i$ 整除，因而必然存在不在表中的新质因数，矛盾。
+   存在至少 $n$ 个连续的合数。构造法：$(n+1)!+2,(n+1)!+3,\dots,(n+1)!+(n+1)$。

**算术基本定理**（*fundamental theorem of arithmetic*）：任何大于 $1$ 的正整数可以被唯一分解成素数幂的乘积。
$$
\begin{align}
n=p_1^{e_1}p_2^{e_2}\dots p_k^{e_k}
\end{align}
$$

**费马因式分解法**（*fermat's factorization method*）：若 $n$ 是正奇数，一定存在非负整数 $a,b$ 使得 $n=a^2-b^2$。

证明：注意到一定存在奇数 $c,d$ 使得 $n=cd$，也即 $n=\left(\frac{c+d}{2}\right)^2-\left(\frac{c-d}{2}\right)^2$。

应用：分解 $n$ 时，设 $m$ 是 $\ge \sqrt n$ 的最小正整数，枚举 $a=m, m+1, \dots$，观察 $a^2 - n$ 是否为完全平方数 $b^2$。

**素性检验与密码学关联**：大素数生成与大合数分解（如 RSA / Paillier 体系）是现代公钥密码的基石，具体密码协议详见 [《密码学导论》](/Introduction-to-Cryptography/) 与 [《多方计算之 ECDSA 门限签名》](/Multi-Party-ECDSA-Threshold-Signatures/)。工程上判断大整数 $n$ 是否为素数常用 **Miller–Rabin 概率素性检验**：

+ 设奇素数 $p$ 满足 $p - 1 = d \cdot 2^s$（$d$ 为奇数）。由费马小定理与二次探测定理（$x^2 \equiv 1 \pmod p \implies x \equiv \pm 1 \pmod p$），对任意不被 $p$ 整除的底数 $a$，必然满足 $a^d \equiv 1 \pmod p$，或存在 $0 \le r < s$ 使得 $a^{d \cdot 2^r} \equiv -1 \pmod p$。
+ 对任意奇合数 $n$，至少有 $\frac{3}{4}$ 的底数 $a \in [2, n-2]$ 会令上述条件失效；独立随机选取 $k$ 个底数测试，误判概率不超过 $4^{-k}$（64 位以内整数只需固定测试前 $12$ 个小素数底数即可做到确定性判断）。

> 至于素数的宏观分布规律、素数间隔与经典筛法脉络，详见本文后半部分的专门章节；面向 OI/ICPC 的杜教筛、Min_25 筛与 PN 筛完整推导已移至 [《OI/ICPC 进阶算法整理》—— 亚线性筛法全景](/OI-ICPC-Advanced-Algorithms/#oi-sieves)。

## 同余 Congruent

**同余**（*congruent*）：对于 $n \in \mathbb{N^+},a,b \in \mathbb{Z}$，若 $a$ 和 $b$ 除以 $n$ 的余数相同，称 $a,b$ 模 $n$ 同余，记为：
$$
\begin{align}
a \equiv b \pmod n
\end{align}
$$
推论：对于 $n \in \mathbb{N^+},a,b \in \mathbb{Z}$，有 $a \equiv b \pmod n \Leftrightarrow n | (a-b)$。

当 $n$ 确定时，同余符号满足自反性、对称性和传递性，即将 $\mathbb{Z}$ 划成了不相交的等价类（*equivalence class*）。

**同余类**（*congruence class*）：对于 $n \in \mathbb{N^+},a \in \mathbb{Z}$，所有和 $a$ 模 $n$ 同余的数构成一个同余类，记为：
$$
\begin{align}
[a]=\{b \in \mathbb{Z} | a \equiv b \pmod n\}=\{\dots,a-2n,a-n,a,a+n,\dots\}
\end{align}
$$
对于 $n \in \mathbb{N^+},$，用 $\mathbb{Z}_n$ 表示模 $n$ 场景下的 $n$ 个同余类。设 $[a],[b] \in \mathbb{Z}_n$，定义同余类的二元运算：
$$
\begin{align*}
[a]+[b]=[a+b] \\
[a]-[b]=[a-b] \\
[a][b] = [ab]
\end{align*}
$$
**线性同余方程**（*linear congruence eqaution*）：
$$
\begin{align}
ax \equiv b \pmod n,\quad n \in \mathbb{N^+}, a,b \in \mathbb{Z}
\end{align}
$$

解的存在性：设 $d=(a,n)$，上述方程有解当且仅当 $d|b$。

证明：变形至 $ax=b+kn, k \in \mathbb{Z}$，将线性同余方程转化为线性丢番图方程，套用丢番图方程的解法。

解的形式：若 $d|b$，设 $x_0$ 为任意解，其通解构成了 $d$ 个模 $n$ 的同余类：
$$
\begin{align}
x=x_0+\frac{nt}{d},t \in \mathbb{Z}
\end{align}
$$
推论：若 $(a,n)=1$，则线性同余方程 $ax \equiv b \pmod n$ 的解只构成一个同余类。

**中国剩余定理**（*chinese remainder theorem*）：以下同余方程的解是一个模 $n$ 的同余类，$n=n_1n_2 \dots n_k$。
$$
\begin{equation}
\begin{aligned}
& x  \equiv a_1 \pmod {n_1} \\
& x  \equiv a_2 \pmod {n_2} \\
& \dots \\
&x  \equiv a_k \pmod {n_k} \\
n_1,n_2,\dots,n_k \in \mathbb{N}^+,&a_1,a_2,\dots,a_k \in \mathbb{Z},\forall_{i \ne j} (n_i,n_j)=1
\end{aligned}
\end{equation}
$$

解的存在性：构造 $c_i=n/n_i$，则显然有 $(c_i,n_i)=1$。根据上述推论，线性同余 $c_ix \equiv 1 \pmod{n_i}$ 的解只构成一个模 $n_i$ 的同余类，不妨设其为 $[c^{-1}_i]$。构造下列 $x_0$ 满足上述 $k$ 个等式，即模 $n$ 的同余类 $[x_0]$ 是方程的解。
$$
\begin{align}
x_0=a_1c_1c^{-1}_1+a_2c_2c^{-1}_2+\dots+a_kc_kc^{-1}_k
\end{align}
$$
解的唯一性：假设模 $n$ 的另一个同余类 $[x]$ 是方程的解，构造下列矛盾：
$$
\begin{align*}
\forall i & \quad x \equiv a_i \equiv x_0 \pmod{n_i} \\
\forall i & \quad n_i~|~x-x_0 \\
& n~|~x-x_0 \\
x & \equiv x_0  \pmod n \\
\end{align*}
$$

**欧拉定理、费马小定理与威尔逊定理**：记欧拉函数 $\varphi(n)$ 为 $[1, n]$ 中与 $n$ 互素的整数个数，由算术基本定理与容斥原理有 $\varphi(n) = n \prod_{p \mid n}\left(1 - \frac{1}{p}\right)$。

+ **欧拉定理**：若 $(a, n) = 1$，则 $a^{\varphi(n)} \equiv 1 \pmod n$（当 $n = p$ 为素数时退化为 **费马小定理** $a^{p-1} \equiv 1 \pmod p$，是 RSA 加解密正确性的直接基础，参见 [《密码学导论》](/Introduction-to-Cryptography/)）。
+ **威尔逊定理**：整数 $p > 1$ 为素数的充要条件是 $(p - 1)! \equiv -1 \pmod p$。

## 剩余 Residues

**二次剩余**（*quadratic residues*）：若 $\exists x,x^2 \equiv a \pmod p$，称 $a$ 是 $p$ 的二次剩余（否则被称为二次非剩余）。

推论：若 $a$ 是 $p$ 的二次剩余，$b$ 是 $p$ 的二次非剩余，则 $ab$ 是 $p$ 的二次非剩余。

**奇素数的二次剩余方程**：设 $p$ 是奇素数，$a>0$，下列方程一定无解或正好有两个解。
$$
\begin{align}
x^2 \equiv a \pmod p
\end{align}
$$
证明解的对偶性：假设 $x=s$ 是方程的解，则 $x=-s$ 是方程的另一个解，因为 $2s \not\equiv 0 \pmod p$。

证明解的唯二性：假设 $x=s_1,x=s_2$ 是方程的两个不同的解（即 $0 < s_1,s_2 <p,s_1 \ne s_2$），则有：
$$
s_1^2-s_2^2 \equiv (s_1+s_2)(s_1-s_2) \equiv 0 \pmod p
$$
观察可知 $p|(s_1+s_2)$ 或 $p|(s_1-s_2)$。已知 $0 < |s_1-s_2| <p$，且 $p$ 是奇质数，可得 $s_1+s_2=p$。

如果存在另一个解 $s_3$，由对称性可得 $s_2+s_3=p$，即 $s_1=s_3$，产生矛盾。

**奇质数的二次剩余数量**：$0 \le a < p \quad (p \in \mathbb{P_{odd}})$ 中正好有 $(p+1)/2$ 个数是 $p$ 的二次剩余。

证明：已证每个有解的 $a>0$ 都对应两个解 $(s_1,s_2)$，而每个 $0 \le s <p$ 都对应某个 $a$，说明正好一半的 $a$ 有解。

**勒让德符号**（*legendre symbol*）：对二次剩余进行形式化描述：
$$
\begin{equation}
\left(\frac{a}{p}\right)= 
\left\{
\begin{aligned}  
0 & \quad a \equiv 0 \pmod p \\
+1 & \quad a \not \equiv 0 \pmod p \quad \text{and} \quad \exists x, x^2 \equiv a \pmod p \quad \\
-1 & \quad \forall  x, x^2 \not\equiv a \pmod p\\
\end{aligned}
\right.
\end{equation}
$$
**欧拉准则**（*Euler's Criterion*）：若 $p \in \mathbb{P_{odd}}$，勒让德符号满足以下公式：
$$
\begin{align}
\left(\frac{a}{p}\right)=a^{\frac{p-1}{2}} \pmod p
\end{align}
$$
证明二次剩余场景：若 $\left(\frac{a}{p}\right)=1$，则 $\exists s, s^2 \equiv a \pmod p$。右侧根据费马小定理可得：
$$
a^{\frac{p-1}{2}} \equiv (s^2)^{\frac{p-1}{2}} \equiv s^{p-1} \equiv 1 \pmod p
$$
证明二次非剩余场景：对于任意 $1 \le s_1<p$，存在唯一的 $s_2=s_1^{-1}a$ 使得 $s_1\cdot s_2 \equiv a \pmod p$。由于 $a$ 是二次非剩余，则 $s_1 \not\equiv s_2 \pmod p$，即有 $(p-1)/2$ 组不同的 $(s_1,s_2)$。分组相乘，根据威尔逊定理可得：
$$
1 \times 2 \times 3 \times \cdots \times (p-1) \equiv -1  \equiv a^{\frac{p-1}{2}}\pmod p
$$
勒让德符号的运算性质：
$$
\begin{align*}
(1) & \quad \left(\frac{a}{p}\right)\left(\frac{b}{p}\right) =\left(\frac{ab}{p}\right) \\ 
(2) & \quad \left(\frac{a^2}{p}\right)=1
\end{align*}
$$


**高斯引理**（*gauss's lemma*）：若 $p \in \mathbb{P_{odd}},a>0$，勒让德符号满足以下公式：
$$
\begin{align}
\left(\frac{a}{p}\right) \equiv (-1)^{|aS_1 \cap S_2 |}, \quad aS_1=\left\{ak \pmod p~|~k=1,2,\dots,\frac{p-1}{2}\right\},\quad S_2=\left\{\frac{p+1}{2},\dots,p-1\right\}
\end{align}
$$
证明：考察 $aS_1$ 里元素的两两关系。由于 $(a,p)=1$，可得：
$$
\forall _{x,y} \quad ax \not \equiv \pm ay \pmod p\quad \left(1 \le x,y \le \frac{p-1}{2},x \ne y\right)
$$
将 $1,2,\dots,p-1$ 在模域下分组成 $\{\pm 1,\pm 2,\dots,\pm (p-1)/2\}$，则 $aS_1$ 的每个元素 **唯一映射** 到对应的一组，只是具体的正负性未知。$|aS_1 \cap S_2|$ 表达了 $aS_1$ 中有多少元素是映射到的是负值（即 $\mod p \ge (p+1)/2$）。

如果 $aS_1$ 的某个元素 $ka$ 映射到了某一组的负值，可以通过加负号将其调成同组的正值：
$$
|x|={\begin{cases}x&{\text{if }}1\leq x\leq {\frac {p-1}{2}},\\p-x&{\text{if }}{\frac {p+1}{2}}\leq x\leq p-1.\end{cases}} \\
ka \mod p={\begin{cases}|ka \mod p|&{\text{if }}1\leq ka \mod p\leq {\frac {p-1}{2}},\\-|ka \mod p|&{\text{if }}{\frac {p+1}{2}}\leq ka \mod p\leq p-1.\end{cases}}
$$
将 $aS_1$ 中所有元素相乘，利用 直接相乘 和 先把负值映射到正值再相乘 两种方法建立等式：
$$
\begin{align*}
a \cdot 2a \cdots \frac{p-1}{2}a&=(-1)^{|aS_1 \cap S_2|}(|a| \cdot |2a| \cdots |\frac{p-1}{2}a|)\\ &=(-1)^{|aS_1 \cap S_2|} (1 \cdot 2 \cdots \frac{p-1}{2}) \\
\end{align*}
$$
比较等式两侧除了阶乘外的系数，再运用欧拉准则可证命题：
$$
(-1)^{|aS_1 \cap S_2|}=a^{\frac{p-1}{2}}=\left(\frac{a}{p}\right)
$$
**二次互反律**（*quadratic reciprocity*） ：令 $p,q$ 是两个不同的奇素数，则
$$
\begin{align}
\left(\frac{q}{p}\right)\left(\frac{p}{q}\right)=(-1)^{\frac{p-1}{2} \cdot \frac{q-1}{2}}
\end{align}
$$

## 素数分布与素数间隔

记 **素数计数函数** $\pi(x)$ 为不超过 $x$ 的素数个数。欧几里得早已证明 $\lim_{x \to \infty} \pi(x) = \infty$，更深的问题在于：$\pi(x)$ 的增长阶是多少？相邻素数之间的间隔有多大？

#### 素数数量的初等估计：切比雪夫界

在动用复分析之前，仅靠组合数 $\binom{2n}{n}$ 的整除性质就能把 $\pi(x)$ 的增长阶精确锁定在 $\Theta\!\left(\frac{x}{\ln x}\right)$（Chebyshev, 1850）：

+ **下界**：由二项式展开 $(1+1)^{2n} = \sum_{k=0}^{2n}\binom{2n}{k}$ 及中心二项式系数最大，立得 $\binom{2n}{n} \ge \frac{4^n}{2n+1}$。对任意素数 $p \le 2n$，由勒让德公式，$p$ 在 $\binom{2n}{n} = \frac{(2n)!}{(n!)^2}$ 中的最高幂次为：
  $$
  v_p\!\left(\binom{2n}{n}\right) = \sum_{k=1}^{\lfloor \log_p(2n) \rfloor} \left(\left\lfloor \frac{2n}{p^k} \right\rfloor - 2\left\lfloor \frac{n}{p^k} \right\rfloor\right) \le \lfloor \log_p(2n) \rfloor
  $$
  因为括号内恒取 $0$ 或 $1$，故每个素数因子对 $\binom{2n}{n}$ 的贡献 $p^{v_p} \le 2n$。全部乘起来即得 $\frac{4^n}{2n+1} \le \binom{2n}{n} \le (2n)^{\pi(2n)}$，两边取对数立得：
  $$
  \pi(2n) \ge \frac{n \ln 4 - \ln(2n+1)}{\ln(2n)} \sim (\ln 2)\,\frac{2n}{\ln(2n)}
  $$
+ **上界**：任意满足 $n < p \le 2n$ 的素数必然整除 $(2n)!$ 但不整除 $n!$，因此整除 $\binom{2n}{n} < 4^n$。于是 $n^{\pi(2n) - \pi(n)} < \prod_{n < p \le 2n} p \le \binom{2n}{n} < 4^n$，取对数并沿 dyadic 区间 $2n, n, n/2, \dots$ 累加即得 $\pi(x) \le c_2 \frac{x}{\ln x}$。

将上述对 $\binom{2n}{n}$ 的素因子估计再精细一步，还能用纯初等方法证得 **伯特兰–切比雪夫定理（Bertrand's Postulate）**：对任意整数 $n \ge 1$，区间 $(n, 2n]$ 中至少存在一个素数。

#### 素数定理、默滕斯定理与黎曼猜想

切比雪夫确定了 $\pi(x) = \Theta(x / \ln x)$，但要将常数精确锁定为 $1$，则诞生了数论史上的核心定理——**素数定理（Prime Number Theorem, 1896）**：
$$
\pi(x) \sim \frac{x}{\ln x} \sim \text{Li}(x) = \int_2^{x} \frac{dt}{\ln t}
$$
其中对数积分 $\text{Li}(x)$ 对 $\pi(x)$ 的逼近远比 $x / \ln x$ 精确。关于素数定理的复分析证明框架，以及误差项的最优上界：
$$
\pi(x) = \text{Li}(x) + O\!\left(\sqrt{x}\ln x\right) \iff \text{黎曼猜想成立}
$$
已整理在 [《复数的宇宙》——黎曼猜想](/Universe-of-Complex/#黎曼猜想：复平面上的素数分布) 章节中，此处不再重复展开。

此外，初等与解析数论中还有两组极其常用的分布定理：
+ **默滕斯定理（Mertens' Theorems）**：素数倒数和按双对数发散，且乘积满足渐近公式（这是推导埃氏筛 $O(n \log\log n)$ 复杂度的直接依据）：
  $$
  \sum_{p \le x} \frac{1}{p} = \ln\ln x + M + O\!\left(\frac{1}{\ln x}\right), \qquad \prod_{p \le x}\left(1 - \frac{1}{p}\right) \sim \frac{e^{-\gamma}}{\ln x}
  $$
+ **狄利克雷等差数列素数定理**：若 $(a, d) = 1$，则等差数列 $\{a + kd\}_{k \ge 0}$ 中包含无穷多个素数，且它们在全体素数中的渐近密度均匀等于 $\frac{1}{\varphi(d)}$。

#### 素数间隔（Prime Gaps）

记第 $n$ 个素数为 $p_n$，定义相邻素数间隔 $g_n = p_{n+1} - p_n$。由素数定理可知，素数的平均间隔为 $\ln p_n$，但极端情况下的**最大间隔**与**最小间隔**展现出截然不同的深刻结构：

+ **极大间隔**：
  + 下界：前文构造 $(k+1)!+2, \dots, (k+1)!+(k+1)$ 早已说明 $\limsup_{n\to\infty} g_n = \infty$；2014 年 Ford、Green、Konyagin、Maynard 与陶哲轩共同证明了目前最强的无条件下界：
    $$
    g_n \gg \frac{\ln p_n \cdot \ln\ln p_n \cdot \ln\ln\ln\ln p_n}{\ln\ln\ln p_n}
    $$
  + 上界：无条件最好上界为 Baker–Harman–Pintz（2001）的 $g_n \ll p_n^{0.525}$；在黎曼猜想成立下可缩至 $O(\sqrt{p_n}\ln p_n)$；而基于概率模型的 **Cramér 猜想** 预测真实最大间隔仅为 $O((\ln p_n)^2)$。
+ **极小间隔与孪生素数猜想**：
  + 著名的 **孪生素数猜想** 断言 $\liminf_{n\to\infty} (p_{n+1} - p_n) = 2$。21 世纪解析数论在这一方向取得了历史性突破：
  + **GPY（2005）**：Goldston–Pintz–Yıldırım 证明了 $\liminf_{n\to\infty} \frac{p_{n+1} - p_n}{\ln p_n} = 0$（存在任意小于平均间隔的素数对）；
  + **张益唐（2013）**：首次打破无穷大壁垒，无条件证明 $\liminf_{n\to\infty} (p_{n+1} - p_n) < 7 \times 10^7$；
  + **Maynard–Tao（2013）与 Polymath8b（2014）**：改用多维 Selberg 筛法大幅简化证明，将无条件上界推进至 **$\liminf_{n\to\infty} (p_{n+1} - p_n) \le 246$**（在广义 Elliott–Halberstam 猜想下可压至 $6$，但受限于筛法固有的 **奇偶性障碍（Parity Barrier）**，现有筛法尚无法直接跨越到 $2$）。

## 素数筛法与亚线性素数计数

当问题从“判断单个大数是否为素数”变为“批量筛出 $[1, n]$ 内的全部素数”，乃至“在 $n = 10^{11} \sim 10^{13}$ 下直接计算 $\pi(n)$ 或积性函数前缀和 $\sum_{i=1}^n f(i)$”时，算法演进呈现出从线性到亚线性的清晰脉络。

#### 经典全量筛法：埃氏筛与欧拉线性筛

+ **埃拉托斯特尼筛（Eratosthenes）**：每找到一个素数 $p \le \sqrt{n}$，标记其所有倍数 $p^2, p^2 + p, \dots \le n$。由默滕斯定理，总操作次数为 $\sum_{p \le \sqrt{n}} \frac{n}{p} = O(n \log\log n)$。在工程实践中，结合 **分段筛（Segmented Sieve，按 CPU L1 Cache 大小逐段筛选，空间降至 $O(\sqrt{n})$）** 与 **轮式分解（Wheel Factorization，跳过 $2, 3, 5$ 的倍数）**，埃氏筛往往比理论复杂度更优的线性筛跑得更快。
+ **欧拉线性筛（Linear Sieve）**：维护已筛出的素数表，对每个数 $i$ 依次乘以素数 $p_j$ 标记合数 $i \cdot p_j$，并在 **`i % p_j == 0` 时立刻 `break`**。这保证了每个合数只被其**最小质因子**筛掉恰好一次，严格 $O(n)$；同时顺带可线性递推预处理任意积性函数（$\varphi(n), \mu(n), d(n), \sigma(n)$ 等）。

#### Meissel–Lehmer 算法：组合容斥精确计算 π(n)

素数指示函数 $\mathbb{I}_{p}$ 并非积性函数。历史上第一个突破 $O(n)$ 精确计算 $\pi(n)$ 的经典算法是 **Meissel–Lehmer 算法**：

记 $\phi(x, a)$ 为 $[1, x]$ 中不被前 $a$ 个素数 $p_1, \dots, p_a$ 整除的整数个数，由容斥直接有递归：
$$
\phi(x, a) = \phi(x, a - 1) - \phi\!\left(\left\lfloor \frac{x}{p_a} \right\rfloor,\ a - 1\right)
$$
若取 $a = \pi(n^{1/3})$，则 $[1, n]$ 中不被前 $a$ 个素数整除的数只可能由 $1$、大于 $p_a$ 的素数、以及**恰好两个大于 $p_a$ 的素数之积**组成（不可能有三个及以上，否则乘积 $> n$）。因此：
$$
\pi(n) = \phi(n, a) + a - 1 - P_2(n, a), \qquad P_2(n, a) = \sum_{n^{1/3} < p \le n^{1/2}} \left(\pi\!\left(\left\lfloor \frac{n}{p} \right\rfloor\right) - \pi(p) + 1\right)
$$
通过把 $\phi(x, a)$ 的递归树拆成易直接查表的“普通叶”与“特殊叶”（Deleglise–Rivat 1996 进一步优化），时间复杂度达到 **$O\!\left(\frac{n^{2/3}}{\log^2 n}\right)$**，空间 $O(n^{1/3}\log^3 n)$，是迄今工程上精确计算超大 $\pi(n)$（目前已推进至 $\pi(10^{29})$）的主力算法。

#### Lagarias–Odlyzko 解析计数算法

彻底跳出组合筛法的另一条路线是 **Lagarias–Odlyzko 解析算法（1987）**：它直接利用数值围道积分计算黎曼 $\zeta(s)$ 与显式公式（衔接 [《复数的宇宙》](/Universe-of-Complex/#显式公式：零点如何控制素数分布？)），将精确计算 $\pi(n)$ 的理论时间复杂度推进至 **$O(n^{1/2 + \varepsilon})$**、空间 **$O(n^{1/4 + \varepsilon})$**；Platt（2015）完成了该算法的首个无条件高精度实现并算出了 $\pi(10^{24})$。尽管大常数使其在中等 $n$ 下不如 Meissel–Lehmer / Deleglise–Rivat，但在渐近复杂度上代表了当前素数计数的理论巅峰。

#### 积性函数前缀和的亚线性筛法（OI/ICPC 路线）

在算法竞赛（$n = 10^{10} \sim 10^{13}$）中，除了单纯求 $\pi(n)$，更常见的问题是亚线性求解任意积性函数的前缀和 $\sum_{i=1}^n f(i)$，主流演化出三条实用路线：

+ **杜教筛（$O(n^{2/3})$）**：利用 Dirichlet 卷积构造易求前缀和的辅助函数 $g$，通过 $g(1)S(n) = \sum (f*g)(i) - \sum_{d=2}^n g(d)S(\lfloor n/d \rfloor)$ 配合整除分块与前 $n^{2/3}$ 项线性筛预处理实现亚线性递推。
+ **Min_25 筛（$O(n^{3/4}/\log n)$）**：只需 $f(p)$ 可拆为若干完全积性函数的线性组合；第一阶段仅在 $2\sqrt n$ 个整除关键点上模拟埃氏筛 DP 求出所有素数前缀和（含 $\pi(n)$），第二阶段递归还原合数贡献，通用性极强。
+ **PN 筛（Powerful Number 筛，$O(\sqrt n) \sim O(n^{2/3})$）**：构造在素数处满足 $g(p)=f(p)$ 的拟合积性函数 $g$，则 $f = g * h$ 中的商函数 $h$ 仅在每个素因子幂次均 $\ge 2$ 的 Powerful Number（$[1, n]$ 内仅 $O(\sqrt n)$ 个）处非零，直接 DFS 枚举即可求和。

> 以上三种亚线性筛法的完整公式推导、复杂度积分证明，以及 Dirichlet 前缀和、贝尔级数、万能欧几里得等竞赛向现代数论工具，已统一归档至 [《OI/ICPC 进阶算法整理》—— 亚线性筛法全景](/OI-ICPC-Advanced-Algorithms/#oi-sieves)。

| 算法 | 时间复杂度 | 空间复杂度 | 适用场景与特点 |
| :--- | :---: | :---: | :--- |
| **埃氏筛（分段+轮式）** | $O(n \log\log n)$ | $O(\sqrt{n})$ | 列出全部素数；工程 Cache 友好，极快 |
| **欧拉线性筛** | $O(n)$ | $O(n)$ | 列出全部素数 + 线性预处理任意积性函数 |
| **Meissel–Lehmer / DR** | $O(n^{2/3} / \log^2 n)$ | $O(n^{1/3}\log^3 n)$ | 精确计算超大 $\pi(n)$ 的工程主力（至 $10^{29}$） |
| **Lagarias–Odlyzko** | $O(n^{1/2+\varepsilon})$ | $O(n^{1/4+\varepsilon})$ | 解析围道积分法，精确求 $\pi(n)$ 的当前最佳理论复杂度 |
| **杜教筛** | $O(n^{2/3})$ | $O(n^{2/3})$ | 积性函数前缀和，需构造简单卷积 $f*g$（[详解](/OI-ICPC-Advanced-Algorithms/#oi-sieves)） |
| **Min_25 筛** | $O(n^{3/4} / \log n)$ | $O(\sqrt{n})$ | 通用性强：同时算 $\pi(n)$ 与多项式型积性函数前缀和（[详解](/OI-ICPC-Advanced-Algorithms/#oi-sieves)） |
| **PN 筛** | $O(\sqrt{n}) \sim O(n^{2/3})$ | $O(\sqrt{n})$ | 拟合 $g(p)=f(p)$，只枚举 $O(\sqrt{n})$ 个 PN（[详解](/OI-ICPC-Advanced-Algorithms/#oi-sieves)） |
