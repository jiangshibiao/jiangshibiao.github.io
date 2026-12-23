---
categories: Algo
cover: https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/covers/oi-icpc-knowledge.jpg
date: 2021-09-17 22:54:21
description: 系统梳理 OI/ICPC 进阶算法知识体系、经典模型与近年演化的现代技术，涵盖数据结构、树上问题、动态规划、图论网络流、字符串、数论、多项式、线性代数、博弈论、概率期望与计算几何。
series: OI / ICPC 竞赛笔记
tags: [Digest, OI/ICPC, Competition]
title: OI/ICPC 进阶算法整理
updated: 2026-12-18
---

早年曾整理过一张按难度分为 $1, 2, 3$ 三层的 [OI/ICPC 知识点思维导图](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/ACM-From-Zero/acm.png)，可供入门阶段参考；下文按专题由浅入深梳理竞赛中的核心知识脉络、经典模型与近年演化出的实用优化技术，并在关键模型后附带代表性练习题号以供检索。

> **关联导航**：本文偏重体系化知识框架与通用算法模型；重在灵光一现的单题精选见 [《趣题摘记-算法题精选》](/Selected-Problems-from-OI-ICPC/)；早年编年刷题档案见 [《中学 OI 刷题归档》](/OI-Early-Journey-Archive/) 与 [《大学 ICPC 刷题归档》](/ICPC-Training-Archive/)。

---

## 数据结构

### 轻量结构与平衡树

维护区间信息最轻量的起点是 [树状数组](https://oi-wiki.org/ds/fenwick/)：它以极小常数支持可逆前缀运算，还能衍生出两类高频用法——全局动态第 $k$ 小（`HDU 2852`）可以直接按步长 `1 << __lg(n)` 从高位试探倍增，$O(\log n)$ 定位第 $k$ 小及前驱后继；同步维护 $\sum a_i$ 与 $\sum i \cdot a_i$ 两个树状数组（`BZOJ 3155`）即可支持区间加等差数列与前缀和查询。当运算不满足可减性（如矩阵乘法等一般半群）而仅需单点修改、区间查询时，[zkw 非递归线段树](https://oi-wiki.org/ds/seg/#%E9%9D%9E%E9%80%92%E5%BD%92%E5%AE%9E%E7%8E%B0) 将叶节点平铺于 `[n, 2n)` 自底向上迭代合并，省去递归开销，常数明显低于常规线段树。

在一些特定场景下，还有更低常数的替代结构。当值域在 $10^7$ 级别、需要替代平衡树或 `std::set` 维护前驱后继时，可以使用**压位 Trie**（64 叉树）：每个节点用 `uint64_t` 掩码标记 64 个子节点是否非空，配合 `__builtin_ctzll` / `__builtin_clzll` 硬件指令定位，树高 $\log_{64} V \le 4$。当需求是单向滑动窗口、且维护的信息只支持插入与撤销而不支持删除（如模域背包或非交换半群，`ITMO 2018 Day 4 D`）时，**双栈模拟队列**（SWAG）将新元素一律压入右栈 $A$，出队时若左栈 $B$ 为空就把 $A$ 整体倒灌入 $B$ 并重算后缀聚合，以均摊 $O(1)$ 次插入替代 $O(q \log q)$ 的线段树分治（推广至双端并配懒标记后，也可用于 `NOI 2025 序列变换` 一类线性动态断点函数维护）。

需要动态维护有序集合或支持序列分裂、合并与区间翻转时，便进入 [平衡树](https://oi-wiki.org/ds/bst/) 体系。传统平衡树涵盖 AVL、红黑树、[Splay](https://oi-wiki.org/ds/splay/)（凭借均摊旋转支撑 LCT）与 [替罪羊树](https://oi-wiki.org/ds/sgt/)（重量平衡，靠暴力重构维持平衡）；日常竞赛中多数序列与值域需求可用无旋的 [FHQ-Treap](https://oi-wiki.org/ds/treap/#%E6%97%A0%E6%97%8B-treap)（基于 `split` / `merge`，天然支持区间翻转与可持久化，`Petrozavodsk 2018 Day 3 H`）或 [WBLT](https://oi-wiki.org/ds/wblt/) 替代，若仅涉值域排名与合并分裂，01-Trie 或动态开点权值线段树往往更简洁。进一步地，基于势能分析的线段树操作（如吉司机线段树、区间开方）均可移植至 WBLT / FHQ-Treap 以支持区间翻转（Splay 则会因向叶递归破坏均摊深度而退化）；区间优化建图也不限于线段树，在子树变化时新建节点连向左右儿子即可做持久化平衡树优化建图。

### 线段树进阶

标准懒标记 [线段树](https://oi-wiki.org/ds/seg/) 处理满足结合律与分配律的区间幺半群修改。若问题变为「多次询问区间 $[L, R]$ 内所有子区间的权值和」（`NOIP 2022 比赛 / P8868`），常用**扫描线 + 历史版本和 / 历史最值**：离线按右端点 $r$ 扫描并维护数组 $c[l]$ 表示子区间 $[l, r]$ 的当前权值，$r$ 右移时用单调栈定位受影响的左端点区间，更新 $c[l]$ 后执行一次全局历史和累加 $h[l] \leftarrow h[l] + c[l]$，查询即区间 $[L, R]$ 的历史和 $h$。现代实现不再像早年 `BZOJ 3064（CPU 监控）` 那样手工拼凑繁琐的零散历史标记，而是统一写成半环上的向量与矩阵标记（历史最值用 $(\max, +)$ 矩阵，历史和用线性矩阵），靠矩阵结合律保证标记复合正确，实现时再展开零元降常数。顺着离线扫描右端点的思路，区间颜色数（`BZOJ 2743`）、区间 `mex`（线段树二分找首个 `last[v] < l`）与合法排列子串统计（`BZOJ 3100`）均可在单 $\log$ 内完成。

当修改本身不满足分配律（如开方 `BZOJ 3038`、取模、区间取 $\min/\max$），则需要借助**势能分析**：能退化为普通区间标记时直接打标，否则暴力递归并靠势能递减保证均摊复杂度。[Segment Tree Beats（吉司机线段树）](https://oi-wiki.org/ds/seg-beats/) 处理区间对 $v$ 取 $\min$ 并求和（`HDU 5306`）时，维护最大值 $mx$、严格次大值 $se$ 与最大值个数 $cnt$，$se < v < mx$ 时直接打标、否则递归，以不同值段数为势能均摊 $O((n+q)\log n)$（叠加区间加为 $O((n+q)\log^2 n)$）。同一框架可自然推广到区间整除向下取整（`ITMO 2018 Day 4 I`，当 $mx - \lfloor mx/d \rfloor = mn - \lfloor mn/d \rfloor$ 时退化为区间减，否则递归使极差至少折半）、区间按位 AND / OR + 查最值（`Petrozavodsk 2016 Moscow IPT B`，每节点用位掩码记录哪些二进制位已全区间一致，仅改一致位时直接打标，按位势能均摊 $O(n \log n)$），以及平衡树上的值域减半势能（`HDU 6973`，全局 $\ge k$ 的数减 $k$ 时，$[k, 2k)$ 暴力修改使值至少减半，$[2k, +\infty)$ 相对顺序不变直接打标）。

若维护的对象升级为一次函数或单调结构，则衍生出三类专用线段树：

- [李超线段树](https://oi-wiki.org/ds/li-chao-tree/)（`SDOI 2016 游戏`，亦见 [CF 教程](https://codeforces.com/blog/entry/63823)）：在每个区间仅存中点处最优的优势线段、其余单侧下传，支持动态插入直线或线段并查询单点最值，实现远短于动态凸包。
- **兔队线段树**（`BZOJ 2957 楼房重建`）：在 `pushup` 时向一侧子树单侧递归统计严格大于前缀最大值的上升元素个数，维护前缀单调栈为 $O(\log^2 n)$，配合线段树二分还能定位第 $k$ 次跃迁。
- [KTT（动力学锦标赛树）](https://blog.csdn.net/EI_Captain/article/details/101040226)：针对「区间加正数 + 区间最大子段和」，将最大子段和与前后缀和视为增量 $x$ 的一次函数，记录左右儿子胜负翻转的最小正阈值 `x_flip`，仅在累加量击穿阈值时向下重构，势能均摊 $O(n \log n + q \log^3 n)$（近期理论已给出 $\Theta((n+q)\log^3 n)$ 紧界，并有借底层分段线性包络缓存压至强制在线 $O((n+q)\log^2 n)$ 的进展）。

此外，动态开点权值线段树支持均摊总节点数 $O(n \log V)$ 的 [线段树合并与分裂](https://oi-wiki.org/ds/seg-merge-split/)（`BZOJ 2212 / 3123`），可持久化结构与树套树常采用 [标记永久化](https://oi-wiki.org/ds/seg/#%E6%A0%87%E8%AE%B0%E6%B0%B8%E4%B9%85%E5%8C%96)（`BZOJ 3110`）避免 `pushdown` 额外开点。

另一类常见问题是**多点阈值监控**：维护一个初始全 $0$ 的序列，支持单点加正数；同时挂有 $m$ 个监控任务，每个任务关注其中 $k$ 个位置（如 $k \le 3$），要求一旦这 $k$ 个位置之和达到阈值 $v$ 就立刻触发并删去。若每次修改都扫描关联任务会退化为平方级，而**折半警报器**只需在这 $k$ 个位置各挂一个阈值为 $\lceil v/k \rceil$ 的小根堆：如果这 $k$ 个位置之和真的达到 $v$，由鸽巢原理至少有一个位置的增量达到了 $\lceil v/k \rceil$；触发时检查总和，即便尚未达标，剩余未达标量也已缩至至多 $\frac{k-1}{k}$，重设新阈值后即可做到 $O(mk \log n \log V)$。**二进制警报器**进一步把阈值按最高位对齐到 $2^{h+1}$ 的倍数，并以 `vector` 按 $(i, h)$ 分桶替代小根堆，每个层级至多触发 $O(k)$ 次即降级，将复杂度压至 $O(n + mk \log V)$（见 [趣题摘记](/Selected-Problems-from-OI-ICPC/) 中 `ICPC 2019 HK H`）。

### 静态与多维结构

如果序列完全静态，[ST 表](https://oi-wiki.org/ds/sparse-table/) 利用幂等性（$\max/\min/\gcd$）即可 $O(n \log n)$ 预处理、$O(1)$ 查询。若想进一步消去预处理的 $\log$ 做到严格 $O(n) - O(1)$ 静态 RMQ，可以在 ST 表上套 [四毛子算法（Method of Four Russians）](https://oi-wiki.org/topic/rmq/#four-russians)：将序列按块长 $B = \frac{1}{2}\log_2 n$ 分块，块间用普通 ST 表预处理（仅 $O(\frac{n}{B}\log n) = O(n)$）；而在每个大小为 $B$ 的块内，任意区间最小值完全由该块的笛卡尔树形态（即单调栈的进出栈序，总数不超过 $4^B = n$）决定，因此对每种形态用状压预处理打表即可 $O(1)$ 回答块内查询。若运算无逆元且不满足幂等性（如矩阵乘法），[猫树](https://oi-wiki.org/ds/cat-tree/) 在分治中点预处理前后缀积，由 `l ^ r` 最高位 $O(1)$ 定位分治层，做到 $O(n \log n) - O(1)$。反过来利用幂等性，**反向 ST 表下推**可将离线区间取 $\max$（`2018 Multi-U 5 G`）拆成 $2$ 个 $2^k$ 区间挂载后自顶向下统一分裂下传（$O(n \log n + m)$）；区间对应点合并并查集（`SCOI 2016 萌萌哒`）同理在 ST 表每层建并查集，仅在高层发生实际合并时下传，做到 $O(n \log n \alpha(n))$。

对于带有特定结构规律的序列，专用压缩结构能直接揭示全局性质。当修改仅含区间推平（`assign`）时，[颜色段均摊（ODT / 珂朵莉树）](https://oi-wiki.org/misc/odt/) 每次推平至多裂出 2 个新段，被删段总数严格受限于新建段总数，是不依赖随机数据的严格均摊 $O((n+q)\log n)$ 算法（旧段存活期还可化为平面矩形交扫描线统计颜色数）。[笛卡尔树](https://oi-wiki.org/ds/cartesian-tree/)（下标满足 BST、权值满足堆，单调栈线性建树）统一了区间最值分治、最大子矩形悬线法（`BZOJ 3039`）与最值贡献统计（`BZOJ 3166`）。若问题是「给定一个 $1 \sim n$ 排列，刻画所有值域连续段（即满足 $\max(l, r) - \min(l, r) = r - l$ 的区间）」（`P7278`），则用 [析合树](https://oi-wiki.org/ds/divide-combine/) 将全部连续段压缩为析点与合点构成的树形结构——常规需线段树做到 $O(n \log n)$，而仅用数组维护已出现值构成的极大连续段 $[L, R]$ 并在候选栈上剪枝（值域伸出 $[L, R]$ 时中止，未伸出但极差不等于区长时弹栈丢弃），即可严格 $O(n)$ 线性建树。

在历史版本与高维检索方向，[主席树（可持久化权值线段树）](https://oi-wiki.org/ds/persistent-seg/) 结合前缀差分支持静态区间第 $k$ 小、倍增求区间最小不可表出正整数（`BZOJ 4299`）以及配合《超级钢琴》堆分裂求区间和第 $K$ 大（`BZOJ 4504`）；高维动态偏序常规用 [树套树](https://oi-wiki.org/ds/seg-in-bit/)（树状数组套动态开点线段树或平衡树），空间受限时可用 [K-D Tree](https://oi-wiki.org/ds/kdt/) 配估价剪枝（`BZOJ 3489`）；替罪羊树为每节点分配实数区间中点 `(L+R)/2`（`BZOJ 3600 / 3065`）可将嵌套序比较降为 $O(1)$ 实数比较。对于不支持在线插入的静态结构（如 AC 自动机、静态凸包，`UOJ Round 14 思考熊`），按 $2^k$ 做**二进制分组**重构即可转在线，均摊仅增加一个 $\log$。

### 离线分治

当题目允许离线时，将时间维、值域维或元素存活期挂载到分治树上，常能以线性空间替代树套树或复杂的在线动态结构：

- [CDQ 分治](https://oi-wiki.org/misc/cdq-divide/)：按时间或坐标二分，只计算「左半修改对右半查询」的跨中点贡献，标准解决三维偏序、动态逆序对（`BZOJ 3295`）、平面矩形和（`BZOJ 1176 Mokia`）与最近曼哈顿点对（`BZOJ 2716 天使玩偶`），时间 $O(n \log^2 n)$、空间 $O(n)$；同类框架延伸至平面分治（按 $y$ 归并并在中线带滑窗求最近点对或周长最小三角形 `BZOJ 2458`）与询问分治（配可撤销并查集将每层图规模压至区间同阶 `BZOJ 3237`）。
- [整体二分](https://oi-wiki.org/misc/parallel-binsearch/)：当大批询问各自满足独立单调性时，将修改与询问打包按值域 `[l, r]` 同步二分，每层仅施加 `[l, mid]` 贡献并分流左右（`BZOJ 2527 Meteors`、`BZOJ 2738`）。同一思想可迁移至动态加边维护强连通分量（`Petrozavodsk 2018 Day 8 L`）：对时间轴递归 `solve(l, r, E)`，仅取时间 $\le mid$ 的边跑 Tarjan，同 SCC 内的边只归左半（缩点传右）、未入环的边只归右半，每条边至多递归一侧，以 $O(m \log m)$ 替代在线动态 SCC 算法。若每层需维护凸包或 0-1 背包等不可删状态，应在递归前预排序并保序划分以省去层内重排的 $\log$。
- [线段树分治（时间轴分治）](https://oi-wiki.org/topic/segment-tree-offline/)：面向只支持插入与撤销、不支持任意删除的结构（并查集、线性基、单调栈凸壳，`CTSC 2016 时空旅行`），将元素存活期 `[L, R]` 拆挂至时间线段树的 $O(\log q)$ 个节点，DFS 回溯时按栈撤销。结合最小生成树（`BZOJ 2001 城市建设`）时，对区间 `[l, r]` 内待改边分别赋 $-\infty$ 与 $+\infty$ 执行 Contraction（必选边缩点）与 Reduction（必不选边删边），即可把动态 MST 每层图规模压至区间长度同阶。
- **启发式分裂（最值分治）**：序列按区间最值（`CF 549F`）或唯一元素（`BZOJ 4059`）劈开 `[l, r]`，仅枚举短侧并在长侧查询。作为启发式合并的逆过程，每元素落入短侧至多 $O(\log n)$ 次，总复杂度 $O(n \log n)$。

### 分块、位并行与莫队

当信息缺乏良好结合律、难以被对数级树形结构维护时，[分块与根号分治](https://oi-wiki.org/ds/decompose/) 通过选取阈值 $B \approx \sqrt{n}$ 折衷预处理、修改与查询的代价。最基础的序列分块将整块打标与散块暴力结合，预处理块间答案即可支持在线区间众数（`BZOJ 2724`）与最大异或对（`BZOJ 2741`）；当修改达 $O(n\sqrt m)$ 次而查询仅 $O(m)$ 次时，改用 $O(1)$ 修改、$O(\sqrt n)$ 查询的值域分块（`BZOJ 3809`）可消去一个 $\log$；阈值分治按集合大小、串长或度数以 $\sqrt N$ 分轻重并采取互补策略（`CF 348C`、`CF 587F`）；二维偏序连通性可用分块并查集（`HNOI 2016 最小公倍数`，按第一维分块、块内按第二维排序，前块永久加边、当前块暴力加边按栈撤销，无需 LCT 做到 $O(m\sqrt m \log n)$）。

将分块思想移到时间轴上即操作分块：每 $k$ 次操作定期重构全局结构、块内仅单独考虑 $O(k)$ 个关键点或关键边，常与 `bitset` 位并行配合——例如动态边翻转可达性（`ZJCPC 2022 K`）将非关键边缩点后用 `bitset` 压成 $O(k)$ 点小图，大规模事件流按 $\sqrt q$ 存 `bitset` 快照降空间（`HDU 7171`），高维偏序 DP 按 $O(\log n)$ 分块跨块取 `bitset` 交集压至 $O(n^2/\log n)$（`HDU 7301`）。在字符串 DP 中，Myers / Hyyrö 位并行 LCS 算法也借大整数减法借位传播进位（核心步 `x = S | pos[c]; S = x ^ (x & (x - ((S << 1) | 1)))`），将两长串 LCS 从 $O(nm)$ 降至 $O(nm/w)$。

面向静态离线区间查询，若区间端点移动一格可 $O(1)$ 维护答案，[莫队算法](https://oi-wiki.org/misc/mo-algo/) 按左端点所在块编号与右端点排序即可把总移动次数压至 $O(n\sqrt m)$，工程上标配奇偶化排序（奇块右端点升序、偶块降序，常数约减半）。在此之上按需求逐步演进：

- [带修莫队](https://oi-wiki.org/misc/modifiable-mo-algo/)：叠一维时间戳取块长 $n^{2/3}$，做到 $O(n^{5/3})$。
- [树上莫队](https://oi-wiki.org/misc/mo-algo-on-tree/)（`BZOJ 3052 糖果公园`）：将树拍成 $2n$ 长度欧拉括号序，路径对应括号序内恰出现一次的点（特判 LCA）。
- [回滚莫队](https://oi-wiki.org/misc/rollback-mo-algo/)（`AT_joisc2014_c 历史研究`）：面向「易插难删」（如区间众数、相同数最远距离），右指针只增不减、左指针扫完按栈回滚。
- [二次离线莫队](https://oi-wiki.org/misc/mo-algo-secondary-offline/)（`P4887`）：当指针移动贡献可差分拆为 $f(x, [1, r]) - f(x, [1, l-1])$ 时，将移动打包挂在前缀 `l-1` 上二次扫描，配 $O(\sqrt n)$ 插入、$O(1)$ 查询的值域分块压回 $O(n\sqrt m)$ 时间与 $O(n)$ 空间。

---

## 树上问题

### 树上基础与剖分

处理静态树问题的第一步是将树形结构拍平或提取不变量。DFS 序把任意子树映射为连续区间，树上差分（点差分与边差分）将静态路径加化为端点单点改与子树求和。[最近公共祖先（LCA）](https://oi-wiki.org/graph/lca/) 常规用倍增 $O(\log n)$ 或欧拉序 RMQ $O(1)$，而 [DFS 序 $O(1)$ LCA](https://www.cnblogs.com/alex-wei/p/DFN_LCA.html) 相比欧拉序省去一半空间且无需深度数组——当 `dfn[u] < dfn[v]` 时，$\operatorname{LCA}(u, v)$ 恰为 $[\text{dfn}[u]+1, \text{dfn}[v]]$ 内父亲 `dfn` 最小的那个父亲：

```cpp
int dfn[N], tot, st[20][N];
int get_min(int x, int y) { return dfn[x] < dfn[y] ? x : y; }
void dfs(int u, int fa) {
    st[0][dfn[u] = ++tot] = fa;
    for (int v : g[u]) if (v != fa) dfs(v, u);
}
int lca(int u, int v) {
    if (u == v) return u;
    if ((u = dfn[u]) > (v = dfn[v])) swap(u, v);
    int k = __lg(v - u);
    return get_min(st[k][u + 1], st[k][v - (1 << k) + 1]);
}
```

如果单次查询只涉及少量关键点，可用 [虚树](https://oi-wiki.org/graph/virtual-tree/)（`SDOI 2011 消耗战`）压缩整棵树——甚至无需单调栈，只需将关键点按 `dfn` 排序、把每对相邻关键点的 LCA 加入点集后二次排序去重，每个点的虚树父亲即其与前驱的 LCA。顺着同一 DFS 序环游性质，动态维护点集生成子树的边权和（`Petrozavodsk 2018 Day 1 B`）只需用 `std::set` 按 `dfn` 维护关键点，总边权和恒等于 $\frac{1}{2}\sum \operatorname{dist}(u_i, u_{i+1})$（含首尾循环）。另一类高频不变量是树直径：非负边权树上任一点的最远点必为直径端点，两棵树合并后的直径满足 $\max(d_1, d_2, \lceil d_1/2 \rceil + \lceil d_2/2 \rceil + 1)$（`CF 455C`）；更一般地，给每个点附非负点权 $a_i$（等价于挂长 $a_i$ 虚叶）时，两集合并集 $S_1 \cup S_2$ 的带权直径端点必落在各自 $4$ 个端点之中，且区间全体点权同加常数不改变最优端点，故可用线段树配 $O(1)$ LCA 维护 DFS 序区间直径端点，支持动态改边维护直径（`CEOI 2019 Dynamic Diameter`）与双树最远点对查询 $\max_i(\operatorname{dist}_A(u, i) + \operatorname{dist}_B(v, i))$（`QOJ 5439`）。

当统计需要覆盖子树或路径时，按「轻重划分」导出三类核心剖分：

- [树上启发式合并（DSU on Tree / Sack）](https://oi-wiki.org/graph/dsu-on-tree/)（`CF 600E`，亦见 [CF 教程](https://codeforces.com/blog/entry/44351)）：静态离线子树统计时先递归轻儿子并清空全局桶，再递归重儿子保留桶，最后重扫轻儿子加回贡献，总复杂度 $O(n \log n)$。
- [重链剖分](https://oi-wiki.org/graph/hld/)（`BZOJ 3626`）：以最大子树为重儿子，将任意路径拆为 $O(\log n)$ 段连续 DFS 序区间交由线段树维护（同一「重后继倍增」思想可迁移至 DAG 第 $k$ 小路径方案检索 `HDU 6644`，每走一次轻后继必令 $k$ 折半，单次 $O(\log n \log k)$）。
- [长链剖分](https://oi-wiki.org/graph/hld/#%E9%95%BF%E9%93%BE%E5%89%96%E5%88%86)（`CF 1009F`）：改按最大深度选重儿子（所有长链长度和为 $n$），若树形 DP 第二维仅与深度相关，借指针偏移 $O(1)$ 继承重儿子数组可做到严格 $O(n)$，亦支持 $O(n \log n) - O(1)$ 在线求 $k$ 级祖先。

此外，涉及「仅走边权 $\le W$ 的边能到达哪些点」等瓶颈连通块查询（`USACO Jan14 Gold`、`NOI 2018 归程`）时，常用 [Kruskal 重构树](https://oi-wiki.org/graph/mst/#kruskal-%E9%87%8D%E6%9E%84%E6%A0%91)：跑 Kruskal 合并两集合时新建方点（点权为当前边权）作两根父亲，得到二叉大根堆树。两点最小瓶颈路即重构树上 LCA 点权，从 $u$ 出发仅走 $\le W$ 边可达的点集恰为倍增最高祖先的整棵子树，可直接衔接主席树。

### 树上分治

[树上分治](https://oi-wiki.org/graph/tree-divide/) 反复选取平衡分割点或边将无根树拆半，使每条路径唯一归属两端的分治 $\operatorname{LCA}$ 处结算，树高严格 $O(\log n)$。

静态**点分治**每轮选取重心（删去后最大子树 $\le \lfloor s/2 \rfloor$）统计过重心路径后递归各子树（`IOI 2011 Race / BZOJ 2599`）；工程上按时间戳清空桶可避免 `memset`，若合并依赖单调队列需先将儿子子树按最大深度升序排序（`WC 2010 重建计划 / BZOJ 1758`），有根树依赖祖先链信息的 DP 则用有根点分治（`NOI 2014 购票 / BZOJ 3672`，先递归含根上半块，结算根链后再对下方子树按限制排序并借凸壳转移）。将重心父子关系显式建出即得树高 $O(\log n)$ 的点分树（`BZOJ 3730 震波`），支持带修改的树上邻域聚合。当多棵子树直接合并代价过高（如两两维护虚树或凸包，`WC 2018 通道`）时，先加零权虚点将树三度化为二叉树（点数不超过 $2n$）后做**边分治**，每层仅涉及左右两块的二元合并。

传统建点分树耗时 $O(n \log n)$；利用静态二进制标号（[《点分治结束了》](https://www.luogu.com.cn/article/2mnmg3kj)），可实现**线性建点分树**。任取树根做一遍 DFS，记子树大小为 $s_u$，定义标号与层级：

$$
a_u = s_u \oplus \bigoplus_{v \in \mathcal{C}(u)} s_v, \qquad h_u = \lfloor \log_2 a_u \rfloor
$$

其中 $\mathcal{C}(u)$ 为 $u$ 的直接儿子集合。任意连通子图中必存在唯一的最高层级 $h_u$ 顶点（对极小连通子图异或全部 $a_u$，内部边 $s_v$ 成对抵消，外部子树和严格小于顶端 $s_r$，第 $k$ 位翻转必然在更高位产生进位矛盾），且满足 $\#\{u : h_u = i\} \le \lfloor n / 2^i \rfloor$，故 $h_u \le \lfloor \log_2 n \rfloor$。静态点分治枚举中心 $c$ 后只需将遍历条件 `!cut[v]` 改为 `a[v] < a[c]`；建点分树时利用 $\operatorname{LCA}_D(x, y) = \arg\max_{z \in P(x, y)} h_z$，自底向上加边并将两条父链按 `a[u]` 升序归并（`meld`），由势能 $\sum h_u < 2n$ 知总比较不超过 $3n$ 次：

```cpp
// fa[u] 存点分树上的父亲（初始全 0）；调用 dfs(1, 0) 完成标号与 O(n) 建树
int meld(int u, int v) {
    if (!u || !v) return u + v;
    if (a[u] > a[v]) swap(u, v);
    fa[u] = meld(fa[u], v);
    return u;
}
int dfs(int u, int f) {
    int s = 1;
    for (int v : g[u]) if (v != f) s += dfs(v, u);
    a[u] ^= s, a[f] ^= s;
    for (int v : g[u]) if (v != f) meld(u, v);
    return s;
}
```

若进一步将标号生成替换为自底向上的贪心位掩码（`AGC 009D` 最小高度标号）再复用同一 `meld`，即可在严格 $O(n)$ 内直接构出深度理论最小的点分树。

### 动态树与特殊树形

当树的形态本身随操作加边、删边或换根时，需要 [Link-Cut Tree（LCT）](https://oi-wiki.org/ds/lct/) 用实链 Splay 维护动态森林，常配合「边化点」维护动态最小生成树（`NOI 2014 魔法森林`）、离线加边维护最大编号生成树（`BZOJ 3514 GERALD07`）以及并行树区间改生长点（`ZJOI 2016 大森林`）。如果树形静态、仅需单点修改权值并在线重算树形 DP，则可用零旋转的 [全局平衡二叉树（GBST）](https://oi-wiki.org/ds/global-bst/)——对每条重链按轻子树大小带权建静态平衡二叉树、轻边用虚父指针连接，树高 $O(\log n)$；涉及树上邻域数点或动态簇缩合时可进一步了解 [Top Tree](https://oi-wiki.org/ds/top-tree/)。

树形 DP 思想也可延伸至几类近树结构。可通过删一度点、缩二度点与合并重边约简为单边的图是树宽 $tw \le 2$ 的**广义串并联图**（每条定向边维护端点状态 DP，`Petrozavodsk 2018 Day 4 E`），更一般的有界树宽图（$tw \le 3$）可基于树分解 DP；**基环树**（$n$ 点 $n$ 边连通图，`ZJOI 2008 骑士 / BZOJ 1040`）通常断环边分讨或先删外围树叶再在环上 DP/解方程；[最小斯坦纳树](https://oi-wiki.org/graph/steiner-tree/)（`WC 2008 游览计划 / BZOJ 2595`）求连通指定 $k$ 个关键点的最小生成子图，以子集状态转移配合同层最短路松弛做到 $O(n \cdot 3^k + m \log m \cdot 2^k)$。

---

## 动态规划

### 决策单调性与凸优化

在基础线性、背包、区间、树形、状压与数位 DP 之上，加速 1D/1D 转移最直接的手段是用 [单调队列](https://oi-wiki.org/dp/opt/monotonic-queue-stack/) 维护定长滑窗最值，或用树状数组、线段树加速带偏序限制的区间转移。

当转移代价 $w(j, i)$ 满足 [四边形不等式](https://oi-wiki.org/dp/opt/quadrangle/) $w(a, c) + w(b, d) \le w(a, d) + w(b, c)$（$a \le b \le c \le d$），最优决策点便具备单调不降性：异层转移用分治 `solve(l, r, optL, optR)` 做到 $O(n \log n)$，同层依赖用单调队列或二分栈维护决策管辖区间（`NOI 2009 诗人小 G`）。若区间代价（如区间逆序对、`CF 868F`）无法 $O(1)$ 直算但支持 $O(1)$ 移动端点，可在分治中维护全局莫队式双指针 `[L, R]`，每层移动总量 $O(n)$，整体仍保持 $O(n \log n)$。（理论上对完全单调矩阵还可用 [SMAWK](https://en.wikipedia.org/wiki/SMAWK_algorithm) / LARSCH 进一步压至严格 $O(n)$，竞赛中极少卡这个 $\log$。）

若转移写成关于 $x_i$ 的一次函数最值 $f[i] = \min_j(f[j] + k_j x_i + b_j)$，进入 [斜率优化](https://oi-wiki.org/dp/opt/slope/)（`HNOI 2008 玩具装箱 / BZOJ 1010`、`APIO 2010 特别行动队`）：$x_i, k_j$ 均单调时用单调队列维护凸壳，不单调时直接将决策直线插入李超线段树（$O(n \log n)$），比动态凸包更稳妥。更进一步，若整个 DP 函数 $f_i(x)$ 始终为斜率为整数的分段线性凸函数，[Slope Trick](https://codeforces.com/blog/entry/77298)（`CF 713C`）仅用堆维护斜率 $+1$ 跳变的拐点多重集（加 $|x - a|$ 插两个 $a$，前缀最小弹出斜率 $> 0$ 拐点，函数相加即合并堆）；若同时含后缀斜率平移与截断（`HDU 6773`），可用平衡树维护一阶差分。对于两个凸函数的 $(\min, +)$ 卷积，等价于将两者的差分（斜率）序列做闵可夫斯基和归并排序，可将 $O(n^2)$ 凸包背包压至 $O(n)$。

当题目要求「恰好选 $k$ 段/项」且答案 $F(k)$ 关于 $k$ 具凹凸性时，[WQS 二分（Alien's Trick）](https://oi-wiki.org/dp/opt/wqs-binary-search/)（`IOI 2016 Aliens`、`八省联考 2018 林克卡特树`）给每次选择附加斜率惩罚 $\lambda$ 转为无约束求 $G(\lambda) = \max_k \{F(k) - \lambda k\}$，二分斜率消去 $k$ 维；处理多点共线时，转移平手统一取最少（或最多）段数，最终按收敛斜率还原 $G(\lambda^*) + \lambda^* k$。若 DP 还需支持单点修改权值在线重算，[动态 DP（DDP）](https://oi-wiki.org/dp/dynamic/)（`P4719`）将转移改写为半环广义矩阵乘法，配重链剖分或全局平衡二叉树维护区间矩阵连乘。

面对高维状压或连续最优化，还有几类实用降维手段：子集 DP 折半斜率优化（`HDU 7165`）将 $O(m 3^n)$ 转移拆为前后各 $n/2$ 位，后半做高维二路归并凸壳、前半枚举子超集查询压至 $O(m \cdot 6^{n/2})$；根号分治轮廓线 DP（`HDU 6984`）对间距 $k$ 冲突的序列选点在 $k \le \sqrt{2n}$ 滑窗状压、$k > \sqrt{2n}$ 重排为矩阵做轮廓线 DP，压至 $O(n \cdot 1.618^{\sqrt{2n}})$；由 [Minimax 定理](https://en.wikipedia.org/wiki/Minimax_theorem) 或线性规划对偶（`HDU 6637`、`HDU 6974`），常可将连续极小化极大转为分段线性函数最值，或将树上带权不相交路径最大权化为「选最少点覆盖所有链」的贪心问题。

### 同余最短路

面对超大值域（如 $V \le 10^{18}$）的完全背包可达性或线性组合计数问题（`P2371 墨墨的等式`），[同余最短路](https://oi-wiki.org/graph/mod-shortest-path/) 选定一个较小物品体积 $m = a_1$ 作为模数，将无限值域压缩为模 $m$ 的 $m$ 个剩余类，仅记录每个剩余类能拼出的最小总体积 $f[r]$。

传统做法建出 $O(nm)$ 条边跑堆优化 Dijkstra；采用**转圈技巧**可直接回到模 $m$ 环上完全背包的本质：物品 $a_i$ 在模 $m$ 环上形成 $g = \gcd(a_i, m)$ 个独立子环，最短路不会在同一子环绕行超过一圈，沿每个子环迭代恰好两圈（步数 $2m/g$）执行 `f[(cur + a[i]) % m] = min(..., f[cur] + a[i])` 即可完成全部松弛，省去建图与优先队列，时间严格 $O(nm)$。

### 高阶模型与状态重塑

**DP 套 DP（自动机计数）**：当内层判定或最优化 DP 的状态数组取值种类极少时，将内层完整状态视作外层计数 DP 的 DFA 节点，统一处理「统计满足给定 LCS / LIS / 匹配限制的序列数」（`BZOJ 3864 Hero meet devil`、`NOI 2019 机器人`）。

**连续段 DP（插入 DP）**：处理与排列相邻差值或局部极值相关的计数与最优化（`JOI Open 2016 摩天大楼`、`CF 704B`）时，按数值从小到大依次插入，状态仅记录当前形成的连续段数（及左右端点占位），分新建段、接段两端、合并两段四类转移，将 $O(n!)$ 降至 $O(n^2)$。

**树形背包演进**：常规树形背包按子树大小控制上下界天然满足 $O(nm)$；有依赖树形背包（`BZOJ 2427`）按 DFS 序倒序 DP（选点 $i$ 跳 `i + 1`、不选跳 `out[i] + 1`）同样做到严格 $O(nm)$；一般树上 $k$ 维背包在三度化后按小子树尺寸分块卷积可达渐进最优 $\Theta(n^{k+1})$；当树上或序列背包维护两类匹配项差值 $\Delta \in [-n, n]$ 且终态仅需 $|\Delta| = O(1)$ 时（`PA 2021 Round 2A`），先随机打乱转移顺序或儿子列表，由随机游走界前缀和绝对值高概率不超过 $O(\sqrt n)$，直接截断状态维即可从 $O(n^2)$ 降至 $O(n\sqrt n)$。

[插头 DP（轮廓线 DP）](https://oi-wiki.org/dp/plug/) 沿网格轮廓线逐格维护连通性（括号表示法或最小表示法配哈希表），用于哈密顿回路（`Ural 1519`）、最大权连通块（`BZOJ 1187`）与简单路径计数（`BZOJ 2310`）；涉及数论互质约束的集合 DP（`NOI 2015 寿司晚宴`），常利用 $> \sqrt V$ 的大质因子每个数至多含一个的性质，按最大质因子分组后仅状压 $\le \sqrt V$ 的小质数。

此外，常见的状态重塑技巧包括：值域与答案互换（`BZOJ 2794`，将二维布尔可行性 DP 转为固定一维排序、状态存另一维最优上界以消去一维）；前缀和化 $\max$-卷积为逐点乘（`CF 494C`，改存 $P(\max_u \le x)$）；偏置 $b_i = a_i - i$ 化严格递增为非降（`BZOJ 1049`）；补集容斥与对合对称（`BZOJ 1925 波动数列`、`BZOJ 3982`）；以及循环 LCS（CLCS）对倍长串建 LCS 最短路 DAG 树，每次删首行并沿最左路径切边做到 $O(n^2)$。

---

## 图论与网络流

### 连通性、定向与特殊图

在基础 [最短路](https://oi-wiki.org/graph/shortest-path/)（Dijkstra / Bellman–Ford / SPFA / Floyd / [Johnson 全源最短路](https://oi-wiki.org/graph/shortest-path/#johnson-%E5%85%A8%E6%BA%90%E6%9C%80%E7%9F%AD%E8%B7%AF%E5%BE%84%E7%AE%97%E6%B3%95)）之上，把有限次状态切换并入点态即分层图最短路（`BZOJ 2763`），把不等式 $x_v - x_u \le w$ 建边判负环即 [差分约束系统](https://oi-wiki.org/graph/diff-constraints/)。求 $K$ 短路（`BZOJ 1975 / P2483`）时 `A*` 易被零权环链卡至指数级，标准做法是严格 $O((n+m)\log n + k \log k)$ 的 [Eppstein 算法（可持久化左偏树）](https://oi-wiki.org/graph/kth-path/)：反图建终点最短路树，非树边绕路代价 $\Delta(e) = d[v] + w - d[u] \ge 0$，按拓扑序继承父亲堆并插入出边，外层小根堆每次扩展「换堆内下一条边」和「跳至终点堆顶」两个后继。

[最小生成树](https://oi-wiki.org/graph/mst/) 除 Kruskal / Prim 外，当边数达 $O(n^2)$ 且边权由异或（`CF 888G`）、曼哈顿距离或区间隐式给出时，[Borůvka 算法](https://oi-wiki.org/graph/mst/#boruvka-%E7%AE%97%E6%B3%95) 每轮为各连通块找连向外部的最短边统一合并，至多 $\lceil \log_2 n \rceil$ 轮，内部配 01-Trie 或 K-D Tree 求解；有向图 [最小树形图](https://oi-wiki.org/graph/dmst/) 常规用朱刘算法 $O(nm)$，稀疏大图用 Tarjan 左偏树 + 并查集缩环压至 $O(m \log n)$。求带权有向图最小平均值环 $\mu^* = \min_C \frac{1}{|C|}\sum_{e \in C} w(e)$ 时，引入超级源点向所有点连零权边做 $O(nm)$ 步 DP 求恰走 $k$ 步到 $v$ 的最短路 $F_k(v)$，将全体边权减 $\mu^*$ 归零后由零权环上最短路长度不变即可直接导出 Karp 公式（交叉相乘避免浮点误差）：

$$
\mu^* = \min_{v \in V} \max_{0 \le k < n} \frac{F_n(v) - F_k(v)}{n - k}
$$

**连通性分解、2-SAT 与支配树**：无向图借 Tarjan DFS 树求出割点、桥、边双与点双连通分量；将每个点双新建方点连向分量内圆点并删原图边即得 [广义圆方树](https://oi-wiki.org/graph/block-forest/)（`BZOJ 1023`、`BZOJ 2730`），任意两点简单路径并集等价于圆方树路径上方点的点双并集（在仙人掌全点对最小割 `2018 Multi-U 5 A` 中，删去每个环的最小权边并将其边权加到环上其余边，整张仙人掌的任意两点最小割严格等价于所得树的路径最小边）。有向图用 Tarjan / Kosaraju 缩强连通分量（SCC）为 DAG，由此线性求解布尔约束 [2-SAT](https://oi-wiki.org/graph/2-sat/)（按拓扑序取靠后者赋值）。在稠密图或隐式区间连边求 SCC / 2-SAT 时，Kosaraju 算法更易结合数据结构加速——稠密图用 `bitset`（`vis & adj[u]`，`HDU 6072`）做到 $O(n^2/w)$，区间或属性差连边可用排序双指针或线段树维护未访问点做到近线性（`HDU 7308`）；常规批量连边则用线段树优化建图、ST 表倍增优化建图（`BZOJ 3577`，二维矩形覆盖最大流因流量允许重叠经过，还可用二维 ST 表每询问仅连 $4$ 个节点代替二维线段树 `NAIPC 2017 G`）与 2-SAT 前后缀辅助点（`BZOJ 3495`）消去平方级边数。有向图必经点结构由 [支配树（Lengauer–Tarjan）](https://oi-wiki.org/graph/dominator-tree/)（`CodeChef GRAPHCNT`）在 $O((n+m)\log n)$ 内求出；判定删点是否增加 SCC 数时，在每个 SCC 内任取基准点 $O$ 建正反两棵支配树，除特判 $O$ 外任一支配树上的非叶节点即为关键点。

**定向、平面图与特殊图类**：[欧拉路径与回路](https://oi-wiki.org/graph/euler/) 用 Hierholzer 算法线性求解；混合图欧拉回路（`BZOJ 2095`）先将无向边任意定向，再以各点出入度差跑最大流调整方向。点双连通图上，耳分解与 [双极定向（st-numbering）](https://en.wikipedia.org/wiki/Bipolar_orientation) 可为指定 $(s, t)$ 在 $O(n+m)$ 内定向使除 $s, t$ 外每个点既有入边又有出边。在 [平面图](https://oi-wiki.org/graph/planar/) 上，Left-Right 算法可严格 $O(n+m)$ 判定平面性；单源单汇平面图的可达性（`HDU 6977`）可从源点分别按顺、逆时针出边顺序 DFS 得双出栈序 $(a_i, b_i)$，满足 $x$ 可达 $y \iff a_x > a_y \land b_x > b_y$，化为二维偏序；平面图 $s$-$t$ 最小割可由半边结构线性转对偶图最短路（`BZOJ 1001`、`NOI 2010 海拔`）。此外，无向图按度数定向为出度 $O(\sqrt m)$ 的 DAG 后可在 $O(m\sqrt m)$ 内枚举全部三/四元环；[弦图](https://oi-wiki.org/graph/chord/)（`BZOJ 1006`）用最大势算法（MCS）线性求完美消除序列，从而线性求最大团、最小染色与最大独立集。

### 网络流与模拟费用流

[网络流](https://oi-wiki.org/graph/flow/) 以容量限制、斜对称与流量守恒为公理，由最大流最小割定理架起组合最优化与图割之间的桥梁。最大流算法常规采用 Dinic（当前弧优化 + 多路增广，单位网络 $O(m\sqrt n)$）或 ISAP / HLPP；最小割经典建模包括最大权闭合子图（`NOI 2006 最大获利`，依赖 $u \to v$ 连 $+\infty$，正权连 $S$、负权连 $T$）、二者选一（文理分科）、0/1 分数规划最小平均割（`ZJU 2676`）与拆位最小割（`SPOJ 839`）。

在满流后的残量网络跑 Tarjan SCC 可进一步刻画最小割可行边与必经边（`BZOJ 1797 / 3532`）：满流边 $(u, v)$ 可行当且仅当 $\text{scc}[u] \ne \text{scc}[v]$，必经当且仅当 $\text{scc}[u] = \text{scc}[S]$ 且 $\text{scc}[v] = \text{scc}[T]$（求字典序最小割边集 `USACO 4.4.2` 每选一边只需局部退流 $u \to S$ 与 $T \to v$）；[Gomory–Hu 最小割树](https://en.wikipedia.org/wiki/Gomory%E2%80%93Hu_tree)（`BZOJ 2229 / 4519`）仅用 $n - 1$ 次最大流即可将全图任意点对最小割压缩为一棵树的路径最小边权。[上下界网络流](https://oi-wiki.org/graph/flow/bound/)（`NOI 2015 小园丁与老司机`）按每条边下界预流并由超级源汇补齐流量平衡，统一处理无源汇可行流与有源汇最大/最小流；区间覆盖类线性规划不等式（`NOI 2008 志愿者招募`）添松弛变量后对相邻方程做差分即可直接化为流量守恒网络。

引入边权后进入费用流（凸费用边可递增差分拆平行边 `BZOJ 2895` 或动态加点 `BZOJ 2879`）。为避免 SPFA 在网格图上退化，[Primal-Dual 原始对偶费用流](https://oi-wiki.org/graph/flow/min-cost/) 仅在初始含负权边时跑一次 SPFA 算势能 `h[u]`，此后令残量边权 $w'(u, v) = w(u, v) + h[u] - h[v] \ge 0$，每轮增广改用堆优化 Dijkstra 并以 `h[u] += dis[u]` 维持非负性。

偏序约束最优化常用**保序回归（$L_p$ Isotonic Regression）**：给定 DAG 约束 $u \to v \implies y_u \le y_v$，最小化 $\sum w_i |y_i - a_i|^p$。利用目标凸性，用整体二分配置最大权闭合子图（最小割）在当前 `[l, r]` 考察 $mid$ 与 $mid + \varepsilon$ 的二值化选择，统一求解 $L_1 / L_2 / L_\infty$ 保序回归；偏序退化为链上的 $L_2$ 保序回归（`2018 NWERC A`）时，单调栈合并相邻逆序块取加权均值即可严格 $O(n)$；退化为树上顺序加权和最小化（`POJ 2054 Color a Tree`）时，每次将均值最大的非根节点与其父亲合并，堆 + 并查集做到 $O(n \log n)$。

当费用流图具有链、树或简单二分拓扑而规模达 $10^5$ 时，进入**模拟费用流（反悔贪心）**（`UOJ 455`、`BZOJ 2802`），用堆、可并堆或链表模拟增广与退流（如选不相邻最大权 `51nod 1380` 将左右邻居合为 $a_l + a_r - a_i$ 对应退流，树上贪心推流 `HDU 6634` 可配合长链剖分合并 `std::map`）。同类反悔贪心亦对应部分可追溯优先队列（Partially RPQ）：将时间轴倒置后，`push`/`pop_min` 序列等价于带截止期调度，线段树维护前缀余量即可在线支持历史时刻增删。（常数类 $d$ 的定额指派 `NOI 2019 序列` 还可借中位数剪枝压至 $O(n)$，见 [趣题摘记](/Selected-Problems-from-OI-ICPC/)。）

### 匹配、拟阵与杨氏图表

二分图无权最大匹配用匈牙利算法 $O(nm)$ 或 [Hopcroft–Karp](https://oi-wiki.org/graph/graph-matching/bigraph-match/) / Dinic $O(m\sqrt n)$，带权完美匹配用 KM 算法（BFS 改写严格 $O(n^3)$）。围绕二分图匹配建立起一组经典对偶定理：

- [König 定理](https://en.wikipedia.org/wiki/K%C5%91nig%27s_theorem_%28graph_theory%29)：最小点覆盖等于最大匹配，最大独立集等于 $n - \text{最大匹配}$。
- [Dilworth 定理](https://en.wikipedia.org/wiki/Dilworth%27s_theorem)（`BZOJ 2718 祭祀`、`CF 590E`）：偏序集最长反链等于最小链划分（拆点二分图 $n - \text{最大匹配}$），从左侧未匹配点沿交错路标记即得具体反链。
- [Hall 定理](https://en.wikipedia.org/wiki/Hall%27s_marriage_theorem)（`CF 1009G`、`BZOJ 4977`）：存在完美匹配当且仅当 $\forall S, |N(S)| \ge |S|$；在区间或单调连边结构中，子集检验常可缩减为连续区间最值维护。

实战中还有几条高频结论：有向图不相交简单环覆盖与拆点完美匹配构成双射（`51nod #30 C`），将 $O(3^n)$ 状压降至 $O(n 2^n)$；在凸二分图（区间匹配，`CF 1965F`）中，按左端点保留最小 $r_i$ 并将同 $l_i$ 其余区间令 $l_i \mathrel{+}= 1$，再按右端点对称缩减，剩余区间端点互异，任意 $[L, R]$ 的最大匹配即 $\min(R - L + 1, \#\text{相交区间})$，化为二维数点；在 $|L| \ll |R|$ 的极不平衡二分图上按右部权升序做贪心匈牙利时，仅在增广成功时重置 `vis`，复杂度由 $O(|R|\cdot|E|)$ 压至 $O(|M|\cdot|E|)$。

走出二分图，一般图最大匹配因存在奇环而无法黑白染色，组合上用 [Edmonds 带花树算法](https://oi-wiki.org/graph/graph-matching/general-match/)（`UOJ 79`，$O(n^3)$ 缩奇环为花），代数上构造随机斜对称 Tutte 矩阵，其秩高概率等于最大匹配数的两倍。若只需判定并求一般图唯一完美匹配，可将邻接矩阵 $A$ 视作 $\mathbb{F}_2$ 矩阵求逆（`bitset` 做到 $O(n^3/w)$），由 $A_{u,v}A^{-1}_{u,v} = 1$ 抽出候选匹配后再做一次 $O(n^2)$ 交错环检验排除奇数（$\ge 3$）个匹配误报。

把贪心结构抽象到公理层面，生成树（图拟阵）、线性基（线性拟阵）与分组容量（划分拟阵）均属于 [拟阵（Matroid）](https://en.wikipedia.org/wiki/Matroid)；当选集需同时满足两个独立性约束时（`HDU 6636`、`HDU 7305`），在当前公共独立集上构建有向交换图反复跑最短增广路，即为 [带权拟阵交](https://en.wikipedia.org/wiki/Matroid_intersection) 多项式算法。而将 LIS 推广至「最多选 $k$ 条不相交不降子序列使总权最大」（`HDU 6642`），由 Greene 定理答案等于 [杨氏图表（Young Tableau）](https://en.wikipedia.org/wiki/Young_tableau) 前 $k$ 行的长度之和，带权点拆成同值计数并用 `std::map` 按 RSK 插入逐层弹出后继即可维护。

---

## 字符串

### 自动机与后缀结构

字符串算法最基础的问题是单模式串匹配与快速判等。[前缀函数（KMP）](https://oi-wiki.org/string/kmp/) 线性维护每个前缀的最长真 Border，[Z 函数（扩展 KMP）](https://oi-wiki.org/string/z-func/) 则十余行线性求出每个后缀与原串的 LCP——在对总长 $L$ 的变长串按 $a+b < b+a$（等价于 $a^\infty < b^\infty$）排序时，直接拼接比较在「一长多短」下会退化至 $\Omega(nL)$，预处理各串 Z 函数后，当 $|a| \le |b|$ 且 $a$ 为 $b$ 前缀时借 $Z_b(|a|)$ 可 $O(1)$ 跳过 LCP，将单次比较压至 $O(\min(|a|, |b|))$、整体保底 $O(L \log n)$。字符串哈希配合前缀和可 $O(1)$ 对比任意子串，工程上应避开易被 Thue–Morse 串卡冲突的单模自然溢出，改用双模数或运行期随机底数配大素数模数。

从单串走向多串匹配，将 KMP 的失配指针搬到 Trie 树上即得 [AC 自动机](https://oi-wiki.org/string/ac-automaton/)：BFS 阶段把缺失转移补全为 `tr[fail[u]][c]` 建成 Trie 图，单步匹配严格 $O(1)$；多串出现次数统计常离线挂在 fail 树上，转为 DFS 序单点加、子树查（`NOI 2011 阿狸的打字机`）或结合虚树去重（`BZOJ 2754`）。若匹配目标从连续子串放宽为非连续子序列，子序列自动机预处理每个位置后各字符首次出现位置 `nxt[i][c]`（大字符集改用主席树）即可线性判定。

进一步需要对文本串的全部子串建立索引时，进入后缀结构家族：

- [后缀数组（SA）](https://oi-wiki.org/string/sa/)：将所有后缀按字典序排序（倍增 $O(n \log n)$，严格线性用 SA-IS），配合相邻排名 LCP 构成的 `height` 数组与 ST 表可 $O(1)$ 求任意两后缀的 LCP。
- [后缀自动机（SAM）](https://oi-wiki.org/string/sam/)：以最小状态数（至多 $2n-1$）将全部子串按 `endpos` 集合划分为等价类，parent 树恰为反串后缀树；在 parent 树上自底向上做线段树合并即可支持任意区间 $[l, r]$ 内的子串出现判定（`BZOJ 3145`、`NOI 2018 你的名字`），多串广义 SAM 最稳妥的建法是先建 Trie 再按 BFS 序逐层插入。
- [后缀平衡树](https://oi-wiki.org/string/suffix-bst/)（`BZOJ 3682`）：用替罪羊树实数标号支持在前端动态插字符并维护后缀排名（$O(1)$ 比较）。

围绕回文子串则形成独立支线：[Manacher](https://oi-wiki.org/string/manacher/) 线性求每个中心的最长回文半径；[回文自动机（PAM）](https://oi-wiki.org/string/pam/)（`NERC 2014`）以奇偶双根线性维护全部 $\le n$ 个本质不同回文串并支持双端插入。面向更复杂的区间本质不同子串与双端扩展询问，还有将正反串 SAM 等价类统一为阶梯网格块的基本子串结构。

### 周期理论与卷积匹配

求循环同构串中的字典序最小者（`BZOJ 2882`），双指针即可在线性时间完成 [最小表示法](https://oi-wiki.org/string/minimal-string/)。深入到字符串内部周期，周期 $p$ 与 Border 长度 $n - p$ 一一对应，由弱周期引理（若 $p, q$ 均为周期且 $p + q \le n$，则 $\gcd(p, q)$ 也是周期），任意长 $n$ 字符串的所有 Border 按长度排序至多构成 $\lceil \log_2 n \rceil$ 个等差数列（`POI 2012 PRE-Prefixuffix / BZOJ 2803`）。在 PAM 的 fail 树上将同公差 Border 链压为 `slink` 链后，回文最小划分 DP（`CF 932G`）可由 $O(n^2)$ 降至 $O(n \log n)$，同类结构亦用于区间 Border 查询。

更系统地刻画局部周期依赖 [Lyndon 分解](https://oi-wiki.org/string/lyndon/) 与 Runs 定理。严格小于自身所有非空真后缀的串称为 Lyndon 词，任意串可唯一分解为字典序非增的 Lyndon 词乘积，Duval 算法以 $O(n)$ 时间、$O(1)$ 空间完成。基于正反序 Lyndon 根向左右扩展 LCP/LCS，可在 $O(n \log n)$ 内找出全部极长周期段 Runs（总数 $< n$，指数和 $< 3n$），统一处理本质不同平方串与周期串计数。

当匹配涉及通配符、对称统计或文本串单点修改时，跳出自动机转向代数与位并行方法：带通配符匹配（`BZOJ 4503`）构造 $\sum_i (A_i - B_{k+i})^2 A_i B_{k+i} = 0$（通配符取 $0$）拆为三次 FFT 卷积；字符自卷积可统计各对称轴对称相等字符对数 $k$，用于非连续回文子序列计数（`BZOJ 3160 万径人踪灭`，减去 Manacher 连续回文串数）；字符集较小时为每种字符维护 `bitset`（`CF 914F`），查询只需 `ans &= pos[p[i]] >> i`，复杂度 $O(nm/w)$ 且天然支持文本串单点修改。

---

## 数论

> **前置基础**：整除与同余理论、扩展欧几里得、中国剩余定理、欧拉/费马定理、原根与二次互反律、素数分布与基础筛法等纯数论内容已单独整理于 [《初等数论》](/Elementary-Number-Theory/)；本章侧重竞赛向的数论函数反演、亚线性筛法与现代算法工具。

### 反演与数论函数

数论函数计算以积性函数（$\gcd(a, b) = 1 \implies f(ab) = f(a)f(b)$）与 Dirichlet 卷积 $(f * g)(n) = \sum_{d \mid n} f(d) g(n/d)$ 为核心：欧拉筛 $O(n)$ 预处理 $\varphi, \mu, d, \sigma$，[数论分块](https://oi-wiki.org/math/number-theory/sqrt-decomposition/) 利用 $\lfloor n/i \rfloor$ 仅有 $O(\sqrt n)$ 种取值将单层求和压至 $O(\sqrt n)$。

在此之上，[莫比乌斯反演](https://oi-wiki.org/math/number-theory/mobius/)（`BZOJ 2301 / 2820`）依托恒等式 $\mu * 1 = \varepsilon$（即 $[n = 1] = \sum_{d \mid n} \mu(d)$）将互质条件展开为约数求和，遇双重整除 $\lfloor \frac{n}{ab} \rfloor$ 时常规设 $T = ab$ 换元，内层卷积线性筛预处理、外层整除分块（求互质点对数 `BZOJ 2818` 可直接用 $\varphi$ 前缀和线性求解）。高频查询互质莫比乌斯前缀和 $M_m(x) = \sum_{i \le x,\, \gcd(i, m)=1} \mu(i)$ 时，可按 $m$-光滑数展开为 $\sum_{q \le x,\, \operatorname{rad}(q) \mid m} M(\lfloor x/q \rfloor)$ 在 $N^{o(1)}$ 内求值（如 [趣题摘记](/Selected-Problems-from-OI-ICPC/) 中的 `SDOI 2018 旧试题`）。

处理一般数论函数卷积时还有两件极顺手的工具。$O(n \log\log n)$ **Dirichlet 前缀和**将唯一分解 $n = \prod p_k^{e_k}$ 看作高维网格坐标，求 $g(n) = \sum_{d \mid n} f(d)$ 即素数维上的高维前缀和——外层枚举素数 $p$、内层顺序执行 `f[i * p] += f[i]`，逆序相减即 Dirichlet 差分（搬到 $\mathbb{F}_2$ 上用 `bitset` 维护倍数奇偶和可将可重集 $\gcd$ 卷积化为按位与，`CF 1097F`）。**贝尔级数**（Bell Series）对积性函数 $f$ 在素数 $p$ 处定义形式幂级数 $f_p(x) = \sum_{e \ge 0} f(p^e) x^e$，使 Dirichlet 卷积直接化为普通多项式乘法 $(f * g)_p(x) = f_p(x)\, g_p(x)$（如 $1_p(x) = \frac{1}{1-x}$、$\mu_p(x) = 1-x$、$\text{id}^k_p(x) = \frac{1}{1-p^k x}$、$\varphi_p(x) = \frac{1-x}{1-px}$），常用于快速构造杜教筛或 PN 筛的辅助函数。

<a id="oi-sieves"></a>

### 亚线性筛法

当数据范围来到 $n = 10^{10} \sim 10^{13}$，线性筛 $O(n)$ 不可行，竞赛中主要采用杜教筛、Min_25 筛与 PN 筛三类亚线性筛法。

#### 杜教筛

设要求积性函数前缀和 $S(n) = \sum_{i=1}^n f(i)$。引入辅助函数 $g$，对 Dirichlet 卷积 $f * g$ 求前缀和并交换求和次序：

$$
\sum_{i=1}^{n} (f * g)(i) = \sum_{d=1}^{n} g(d) \sum_{k=1}^{\lfloor n/d \rfloor} f(k) = g(1)S(n) + \sum_{d=2}^{n} g(d)\,S\!\left(\left\lfloor \frac{n}{d} \right\rfloor\right)
$$

移项得核心递推式：

$$
g(1)S(n) = \sum_{i=1}^{n}(f * g)(i) - \sum_{d=2}^{n} g(d)\,S\!\left(\left\lfloor \frac{n}{d} \right\rfloor\right)
$$

选取使 $g$ 与 $f * g$ 前缀和均可 $O(1)$ 计算的函数（如求 $\mu$ 取 $g=1$ 得 $\varepsilon$、求 $\varphi$ 取 $g=1$ 得 $\text{id}$，见 `BZOJ 3944`、`51nod 1238`），线性筛预处理前 $B = n^{2/3}$ 项，配合记忆化与整除分块递归，总复杂度为：

$$
B + \int_1^{n/B} \sqrt{\frac{n}{x}}\,dx = O\!\left(B + \frac{n}{\sqrt{B}}\right) \xrightarrow{B = n^{2/3}} O(n^{2/3})
$$

#### Min_25 筛

当 $f(p)$ 为多项式或需要顺带求素数前缀和 $\pi(n)$ / $\sum_{p \le n} f(p)$ 时，[Min_25 筛](https://oi-wiki.org/math/number-theory/min-25/)（`LOJ 6053`，及其前身洲阁筛）只需 $f$ 在素数处可写为若干完全积性函数（如 $p^k$）的线性组合且 $f(p^e)$ 可快速求值，即可在 $O(n^{3/4}/\log n)$ 时间、$O(\sqrt n)$ 空间内完成，分为两个阶段。

第一阶段模拟埃氏筛 DP 算出全部关键点的素数前缀和。对每一项完全积性函数 $h(x)$（求素数个数取 $h(x)=1$，求素数和取 $h(x)=x$），线性筛出 $\le \sqrt n$ 的所有素数 $p_1, \dots, p_m$ 及其前缀和 $sp_j = \sum_{i=1}^j h(p_i)$。定义 $g(x, j)$ 为区间 $[2, x]$ 内满足「本身是素数，或最小质因子严格大于 $p_j$」的所有数的 $h$ 值之和，初值 $g(x, 0) = \sum_{i=2}^x h(i)$。推进到 $p_j$ 时，剔除最小质因子恰为 $p_j$ 的合数：

$$
g(x, j) =
\begin{cases}
g(x, j - 1), & p_j^2 > x \\
g(x, j - 1) - h(p_j)\left(g\!\left(\left\lfloor \frac{x}{p_j} \right\rfloor,\ j - 1\right) - sp_{j - 1}\right), & p_j^2 \le x
\end{cases}
$$

由整除恒等式 $\left\lfloor \frac{\lfloor n / a \rfloor}{b} \right\rfloor = \left\lfloor \frac{n}{ab} \right\rfloor$，第一维 $x$ 仅落在集合 $\{\lfloor n/d \rfloor \mid 1 \le d \le n\}$ 中，元素总数至多 $2\sqrt n$ 个。用 `id1[x]`（$x \le \sqrt n$）与 `id2[n/x]`（$x > \sqrt n$）做 $O(1)$ 离散化，一维滚动数组倒序更新，结束后 $g(x, m) = \sum_{p \le x} h(p)$，操作总量由素数定理积分估计为：

$$
\sum_{p \le \sqrt n} \#\{x : x \ge p^2\} \approx \int_2^{\sqrt n} \left(\sqrt n + \frac{n}{t^2} - t\right) \frac{dt}{\ln t} = O\!\left(\frac{n^{3/4}}{\log n}\right)
$$

第二阶段递归还原全部合数的积性函数和。线性组合第一阶段分量得素数前缀和 $G(x) = \sum_{p \le x} f(p)$，定义 $S(x, j)$ 为 $[2, x]$ 中最小质因子严格大于 $p_j$ 的所有数（含素数与合数）的 $f$ 值之和：

$$
S(x, j) = \underbrace{G(x) - \sum_{i=1}^{j} f(p_i)}_{\text{所有 } > p_j \text{ 的素数}} + \sum_{\substack{k > j \\ p_k^2 \le x}} \sum_{\substack{e \ge 1 \\ p_k^{e+1} \le x}} \Big( f(p_k^e)\, S\!\left(\left\lfloor \frac{x}{p_k^e} \right\rfloor,\ k\right) + f(p_k^{e+1}) \Big)
$$

最终答案为 $S(n, 0) + f(1)$，无记忆化 DFS 递归即可，时间复杂度仍为 $O(n^{3/4}/\log n)$。

#### PN 筛

若正整数 $d$ 的标准分解中每个素因子的幂次均 $\ge 2$（即形如 $a^2 b^3$），称 $d$ 为 Powerful Number（简称 PN），$[1, n]$ 内 PN 总数仅 $O(\sqrt n)$ 个。构造易于求前缀和的拟合积性函数 $g$ 满足在素数处 $g(p) = f(p)$，令 $f = g * h$，展开素数处的值得 $h(p) = 0$，从而 $h(d)$ 仅在 $d$ 为 PN 时非零：

$$
\sum_{i=1}^n f(i) = \sum_{\substack{d \le n \\ d \text{ 为 PN}}} h(d)\, G\!\left(\left\lfloor \frac{n}{d} \right\rfloor\right)
$$

素数幂处 $h(p^e)$ 由定义式 $O(e^2)$ 递推或由贝尔级数展开，DFS 枚举全部 $O(\sqrt n)$ 个 PN 即可；若 $G$ 可 $O(1)$ 求值则整题 $O(\sqrt n)$，若 $G$ 需杜教筛则整体 $O(n^{2/3})$。

### 现代数论工具

**同余扩展与批量加速**：合数模数同余方程组与组合数取模分别由 exCRT 与 exLucas（`BZOJ 3283 / 1951`）解决；非互质 [扩展欧拉定理](https://oi-wiki.org/math/number-theory/fermat/#%E6%89%A9%E5%B1%95%E6%AC%A7%E6%8B%89%E5%AE%9A%E7%90%86)（`BZOJ 3884`，$b \ge \varphi(m) \implies a^b \equiv a^{b \bmod \varphi(m) + \varphi(m)} \pmod m$）使指数塔在 $O(\log p)$ 步内收敛。区间加查 $\gcd$（`BZOJ 4373`）用 $\gcd(a_l, \dots, a_r) = \gcd(a_l, a_{l+1}-a_l, \dots)$ 化为差分单点改；前缀 $\gcd$ 或按位 $\text{and}$ 至多变化 $O(\log V)$ 次（`CF Bayan 2015 D`），将区间枚举压至 $O(n \log V)$。批量加速方面，数列批量逆元用 [离线线性逆元](https://oi-wiki.org/math/number-theory/inverse/)（前缀积求总逆元再倒推，$O(n + \log P)$），固定底数求幂按 $B = \sqrt P$ 分块做 $O(1)$ 光速幂，动态模数用 Barrett 或 Montgomery 乘法替代除法，值域 $V \le 10^6$ 大量 GCD 用值域 $O(1)$ GCD（`P5435`，线性筛将每数拆成至多三因子 $a \cdot b \cdot c$，各为素数或 $\le \sqrt V$，查表约去）。

**二次剩余、离散对数与大数分解**：模奇素数二次剩余 $x^2 \equiv n \pmod p$ 用 [Cipolla 算法](https://oi-wiki.org/math/number-theory/quad-residue/)（在扩域 $\mathbb{F}_p(\sqrt{a^2-n})$ 中算 $(a + \sqrt{a^2-n})^{(p+1)/2}$，期望 $O(\log p)$）。离散对数常规用 [BSGS / exBSGS](https://oi-wiki.org/math/number-theory/discrete-logarithm/)（$O(\sqrt P)$）；多询问时可先 BSGS 预处理 $\le \sqrt m$ 质数对数并线性筛推全表，单次查询对 $x > \sqrt m$ 取 $y = \lfloor m/x \rfloor$，利用 $m - xy$ 与 $x(y+1) - m$ 较小者 $\le x/2$ 在 $O(\log m)$ 步内折半归约查表（$10^{18}$ 级大素数模数则需配合亚指数 Index Calculus 光滑约减）。$10^{18}$ 以内素性判定与大合数分解（`BZOJ 3667`）采用 Miller–Rabin + [Pollard's Rho](https://oi-wiki.org/math/number-theory/pollard-rho/)（Brent 倍增判环 + 每 128 步批量乘积 GCD）。

**万能欧几里得、Stern–Brocot 树与分数还原**：[类欧几里得](https://oi-wiki.org/math/number-theory/euclidean/)（$\sum \lfloor \frac{px+r}{q} \rfloor$ 及高次幂、带权和）统一使用万能欧几里得，将射线穿格线记为 `U`/`R` 幺半群串在 $O(\log q)$ 内递归合并；借翻转互递归，求模线性最值 $\min/\max_{i=0}^n (ai+b) \bmod c$ 可免二分直接 $O(\log c)$ 求解，实战常替代冗长的 LLL 约化处理低维小根同余方程（`QOJ 7874`）。检索既约分数或减损路径可在 [Stern–Brocot 树](https://oi-wiki.org/math/number-theory/stern-brocot/) 上倍增二分或做 `L/R` 游程压缩；打表找期望规律时，若真实分数满足 $|a|, b < \sqrt{P/2}$，对 $(P, v)$ 跑扩欧并在余数首小于 $\sqrt{P/2}$ 时停机即可 [取模还原分数](https://blog.csdn.net/EI_Captain/article/details/117172239)。

---

## 多项式与组合计数

### 轻量多项式技巧

**拉格朗日连续插值与点值平移**：当答案关于 $x$ 为 $d$ 次多项式（如自然数 $k$ 次幂和 `CF 622F`、大值域前缀和 DP）时，暴力算出前 $d+1$ 个连续点值 $y_0, \dots, y_d$ 后配合前后缀积与阶乘逆元即可用 [拉格朗日连续插值](https://oi-wiki.org/math/poly/multipoint-eval-interpolation/) 在 $O(d)$ 内求任意 $f(x)$：

$$
f(x) = \sum_{i=0}^{d} y_i \frac{\prod_{j \ne i}(x - j)}{(-1)^{d-i}\, i!\,(d-i)!}
$$

若需批量求另一段连续整点 $x = m, m+1, \dots, m+k$ 的点值（`Petrozavodsk 2018 Day 1 H`），将上式拆成 $\prod_{j=0}^{d}(x - j)$ 乘以 $\sum_{i=0}^{d} \frac{y_i}{(-1)^{d-i}\, i!\,(d-i)!} \cdot \frac{1}{x - i}$，用一次差卷积 NTT 即可在 $O((d+k)\log(d+k))$ 内完成连续点值平移。对于带等比权的多项式前缀和 $S(n) = \sum_{i=0}^{n-1} P(i) q^i$（$q \ne 1$，`CodeChef QPOLYSUM`），可令 $S(n) = q^n R(n) - R(0)$（其中 $R$ 为 $d$ 次多项式），利用 $\Delta^{d+1} R(0) = 0$ 线性解出 $R(0)$ 后推出 $R(0), \dots, R(d)$，再做一次 $O(d)$ 拉格朗日连续插值即可求出 $S(n)$。

**下降幂、斯特林数与 Freshman's Dream**：两类 [斯特林数](https://oi-wiki.org/math/combinatorics/stirling/) 架起普通幂 $x^m$ 与下降幂 $x^{\underline i}$ 之间的基变换桥梁。面对 $\sum_{k=0}^n \binom{n}{k} k^m x^k$ 类求和（`2016 ICPC Beijing I`），展开 $k^m = \sum_{i=0}^m \begin{Bmatrix} m \\ i \end{Bmatrix} k^{\underline i}$ 并借吸收恒等式 $\binom{n}{k} k^{\underline i} = n^{\underline i} \binom{n-i}{k-i}$ 收成 $(1+x)^{n-i}$，复杂度压至 $O(m^2)$ 或 $O(m \log m)$（树形背包 `CF 1097G` 同样常将 $x^i$ 改记为 $\sum \binom{x}{i}$ 并按子树大小截断，从 $O(nK^2)$ 降至 $O(nK)$）。模小质数 $p$ 下提取超大次幂系数（`Petrozavodsk 2018 Day 1 I`）时，利用 Freshman's Dream $(F(x))^p \equiv F(x^p) \pmod p$ 将 $N = kp + r$ 拆分为低次余项与同构子问题，压至 $O(p \log_p N)$。

### 形式幂级数与现代多项式

[生成函数](https://oi-wiki.org/math/poly/intro/) 将离散计数序列编码为形式幂级数：[普通生成函数](https://oi-wiki.org/math/poly/ogf/)（OGF）的乘积对应无标号组合对象的有序拼接，[指数生成函数](https://oi-wiki.org/math/poly/egf/)（EGF）的乘积对应带标号对象的有序拼接，而 $\exp$ 与 $\ln$ 精确刻画「单个连通对象 $\leftrightarrow$ 无序集合」的互转（如无向连通图计数 `BZOJ 3456` 满足 $F = \ln G$、带权二叉树 `BZOJ 3625` 满足 $F = 1 + CF^2$）。算法上以 [FFT](https://oi-wiki.org/math/poly/fft/) / [NTT](https://oi-wiki.org/math/poly/ntt/)（原根转加法卷积 `BZOJ 3992`，任意模数用拆系数 MTT `CF 623E` 或三模数 NTT + CRT）为地基，多项式求逆、开根、$\ln$、$\exp$ 及一般隐式方程 $G(F) \equiv 0 \pmod{x^n}$ 统一于 [牛顿迭代](https://oi-wiki.org/math/poly/newton/) $F_{2k} \equiv F_k - \frac{G(F_k)}{G'(F_k)} \pmod{x^{2k}}$（高频技巧：对 $\prod(1 + a_i x)$ 取 $\ln$ 提取幂和 $\sum a_i^k$，模 $2^w$ 二项卷积借 $v_2(k!) = k - \operatorname{popcount}(k)$ 剥离因子 $2$）。

近年多项式工具的几项实用扩展：

- [半在线卷积](https://www.cnblogs.com/Elegia/p/vDH07-relaxed-multiplication.html)：对 $f_n = \sum_{i=1}^{n-1} f_i g_{n-i}$ 按 `lowbit` 或高基数分块在线推进卷积，替代大常数分治 NTT。
- [Bostan–Mori 算法](https://oi-wiki.org/math/poly/linear-recurrence/#bostanmori-%E7%AE%97%E6%B3%95)：用于替代特征多项式取模快速幂。求 $[x^n]\frac{P(x)}{Q(x)}$ 时，上下同乘 $Q(-x)$ 使分母 $V(x^2) = Q(x)Q(-x)$ 仅含偶次项，按 $n$ 奇偶提取分子偶/奇次部分即可令 $n$ 减半，实现不足 20 行：

  $$
  [x^n]\frac{P(x)}{Q(x)} = [x^{\lfloor n/2 \rfloor}] \frac{[x^{\text{even/odd}}](P(x)Q(-x))}{V(x)}
  $$

- [Bluestein 算法（CZT）](https://oi-wiki.org/math/poly/czt/) 与转置原理：等比数列多点求值或任意长度 DFT 可借 $ij = \binom{i+j}{2} - \binom{i}{2} - \binom{j}{2}$ 化为一次常规卷积；一般 [多点求值](https://oi-wiki.org/math/poly/multipoint-eval-interpolation/) 则是分治通分 $\sum \frac{a_i}{1 - x_i t}$ 的转置算子，可省去多项式取模并提速。
- [拉格朗日反演](https://oi-wiki.org/math/poly/lagrange-inversion/) 与 [多项式复合](https://oi-wiki.org/math/poly/comp-rev/)：已知 $F(G(x)) = x$（$F(0)=0, F'(0)\ne 0$），拉格朗日反演给出 $[x^n] G(x)^k = \frac{k}{n} [x^{n-k}] \left(\frac{x}{F(x)}\right)^n$，是树形与广义卡特兰计数求闭式解的核心工具。一般多项式复合与复合逆现已可借 Kinoshita–Li 算法（二元 Bostan–Mori）做到 $O(n \log^2 n)$，取代传统的 $O(n^{1.5}\log n)$ Brent–Kung 算法。

更高阶的代数技巧（如 D-finite 微分方程递推 / BGS 阶乘矩阵分块求值、Half-GCD 在 $O(d\log^2 d)$ 内求结式与 Hankel 行列式，以及二元生成函数的斯特林/欧拉多项式解耦）在常规 OI/ICPC 赛场中极少出现，遇到极端规模计数题时再按需查阅即可。

### 集合幂级数与反演组合

高维前缀和（SOS DP）在 $O(n 2^n)$ 内求子集/超集和，导出 OR/AND（[FMT](https://oi-wiki.org/math/poly/fwt/)）与 XOR（FWT，推导见 [《复数宇宙》](/Universe-of-Complex/#优化乘法卷积)）卷积：

$$
\widehat{F}_S = \sum_{T \subseteq U} F_T (-1)^{|S \cap T|}, \qquad F_S = \frac{1}{2^n} \sum_{T \subseteq U} \widehat{F}_T (-1)^{|S \cap T|}
$$

批量做大量相同形态少项式异或卷积（`UOJ 310`、`CF 1119H`）时，可直接对频次数组跑一次 FWT 反解点值重数后快速幂合并（系数互异时也可在各少项式张成的子空间内 FWT 配离散对数累加）。要求无交并的子集卷积按 `popcount` 多开一维占位多项式做到 $O(n^2 2^n)$，在其上定义 $\ln$、$\exp$ 即得集合幂级数工具链（`清华集训 2014 主旋律`）。

[容斥原理](https://oi-wiki.org/math/combinatorics/inclusion-exclusion-principle/) 是各类反演的共同基础：二项式反演与斯特林反演用于「恰好 $k$ 个」与「钦定至少 $k$ 个」互转（`BZOJ 2839`、`BZOJ 3027`）；单位根反演利用 $\frac{1}{k}\sum_{j=0}^{k-1} \omega_k^{jn} = [k \mid n]$ 筛出下标模 $k$ 余 $r$ 的项；[反射容斥](https://blog.csdn.net/EI_Captain/article/details/113679227) 沿两条平行边界反复镜面反射在 $O(n/d)$ 内算不越界格路数；[Min-Max 容斥](https://oi-wiki.org/math/combinatorics/inclusion-exclusion-principle/#min-max-%E5%AE%B9%E6%96%A5) 及其 $k$-th 推广在期望意义下同样成立，常将全收集期望化为子集首次命中期望（`PKUWC 2018 随机游走`）：

$$
\max(S) = \sum_{\emptyset \ne T \subseteq S} (-1)^{|T|-1} \min(T), \qquad \operatorname{kthmax}(S) = \sum_{T \subseteq S} (-1)^{|T|-k} \binom{|T|-1}{k-1} \min(T)
$$

经典组合定理与双射：

- [Burnside 引理与 Pólya 定理](https://oi-wiki.org/math/combinatorics/polya/)（`BZOJ 1815 有色图`）：将群作用下的等价类计数化为各置换不动点数的平均（如有色图同构计数枚举点置换的整数分拆统计诱导边轮换数）。
- [Prüfer 序列](https://oi-wiki.org/graph/prufer/)（`BZOJ 1005`）：建立 $n$ 点标号无根树与长 $n-2$ 序列的双射，导出 $n^{n-2}$ 与定度数树计数。
- 二叉树先/中序括号双射：合法括号串按唯一分解 $T = (L)R$ 与 $n$ 点二叉树一一对应，第 $i$ 个 `(` 恰为第 $i$ 个先序节点、第 $i$ 个 `)` 恰为第 $i$ 个中序节点，可将先中序约束化为括号嵌套树。
- [LGV 引理](https://oi-wiki.org/graph/lgv/)（`NOI 2021 路径交点`）：将 DAG 上 $k$ 条不相交路径组的带权计数化为 $k \times k$ 路径数矩阵的行列式。
- [BEST 定理](https://en.wikipedia.org/wiki/BEST_theorem)：给出有向欧拉图的欧拉回路总数 $ec(G) = t_w(G) \prod_{v \in V} (\deg^+(v) - 1)!$，将其直接与矩阵树定理求出的外向生成树个数 $t_w(G)$ 关联。

---

## 线性代数、博弈与概率

### 线性代数

> 矩阵、秩、特征值与二次型等基础见 [《线性代数复习》](/Review-of-Linear-Algebra/)；本节聚焦竞赛向的消元加速、图论矩阵与黑盒算法。

[线性基](https://oi-wiki.org/math/linear-algebra/basis/)（`BZOJ 2460 / 4004`）本质是 $\mathbb{F}_2$ 向量空间经高斯消元得到的行阶梯基底，支持 $O(\log V)$ 判定张成与求异或最值或第 $k$ 小。实战高频扩展包括：前缀线性基（`CF 1100F`、`CF 1101G`，插入时将高位优先留给下标更靠右的元素，查区间 $[l, r]$ 只需在位置 $r$ 的基里忽略下标 $< l$ 的向量，在线 $O(\log V)$；同时「划成尽量多段使无非空段子集异或和为 $0$」等价于前缀异或和线性基的秩）、差分线性基（`CF 587E`，利用 $\operatorname{span}(a_l, \dots, a_r) = \operatorname{span}(a_l, a_{l+1}\oplus a_l, \dots, a_r\oplus a_{r-1})$ 将区间异或修改化为差分数组两次单点改）以及**线性基求交**（`2017 Xiangtan C`、`CF 1100F` 衍生：两异或空间交的维数满足 $\dim(A \cap B) = \dim A + \dim B - \dim(A \cup B)$；逐个将 $B$ 的基向量向 $A$ 消元并记录 $B$ 侧组合轨迹，若被 $A$ 消为 $0$ 则对应组合即为交空间的一组基向量，总复杂度 $O(\log^2 V)$）。

标准 [高斯消元](https://oi-wiki.org/math/numerical/gauss/) 与行列式为 $O(n^3)$，结合结构可大幅加速：$\mathbb{F}_2$ 异或方程组用 `bitset` 压位可做到 $O(n^3 / w)$（`BZOJ 1923`）；模非素数求行列式在两行间做辗转相减消元避免求逆元，均摊 $O(n^3 + n^2 \log P)$；树上随机游走方程组自底向上写为 $f_u = k_u f_{fa(u)} + b_u$，消到根解出后再回代，严格 $O(n)$；带宽 $B$ 的带状矩阵消元为 $O(n B^2)$；电网络等效电阻（`BZOJ 2419`）由基尔霍夫电流定律导出图拉普拉斯方程组，与随机游走逃逸概率等价；近树稀疏图（$m \le n + k$，`Petrozavodsk 2018 Day 1 J`）求邻接矩阵行列式可反复消去一度叶及其唯一邻点并将二度链按模 $4$ 缩减后直接消元。

**矩阵树定理、特征多项式与黑盒算法**：[矩阵树定理](https://oi-wiki.org/graph/matrix-tree/) 将无向图生成树、有向图内/外向树与带权乘积和（概率边权 $\frac{p_e}{1-p_e}$ 见 `BZOJ 3534`，多项式边权插值见 `BZOJ 4596`，轮图递推见 `BZOJ 1002`）统一为基尔霍夫矩阵余子式。求一般矩阵的特征多项式 $\det(\lambda I - A)$ 不必带点值 $O(n^4)$ 插值，可通过相似变换在 $O(n^3)$ 内化为上海森堡（Hessenberg）矩阵后 $O(n^3)$ 递推；若已知各次幂迹 $p_k = \operatorname{tr}(A^k) = \sum \lambda_i^k$，由 [牛顿恒等式](https://en.wikipedia.org/wiki/Newton%27s_identities) $k e_k = \sum_{i=1}^k (-1)^{i-1} e_{k-i} p_i$ 可在 $O(n^2)$ 内还原全部特征多项式系数与行列式 $e_n = \det A$。对仅有 $m$ 个非零元的稀疏矩阵 $A$，取随机向量 $u, v$ 算出 $2n$ 项标量序列 $s_k = u^T A^k v$ 后跑 Berlekamp–Massey，即 Wiedemann 黑盒算法（$O(nm + n^2)$ 求最小多项式并解稀疏方程组）；赛场中也常将 BM 与 Bostan–Mori 联用，由暴力前 $2k$ 项自动求最短线性递推后 $O(k \log k \log n)$ 直求第 $10^{18}$ 项。

**特殊矩阵与动态维护**：循环矩阵乘法即多项式循环卷积，矩阵幂可压至 $O(n^2 \log K)$ 或 $O(n \log n \log K)$（`BZOJ 4204`）；预求伴随矩阵可 $O(n)$ 判定单行替换是否奇异（`BZOJ 3168`）；[Schur 补](https://en.wikipedia.org/wiki/Schur_complement) 支持 $O(n^2)$ 维护边缘增删行列的逆矩阵。单点修改窄带矩阵乘积时，单行改动可按秩-1 矩阵沿线段树以 $O(m^2)$ 每层传播，并借 Sherman–Morrison 维护逆阵或 $LBR = J_\rho$ 分解（`ICPC Hangzhou 2023 Dreamy Putata`）。涉及一般线性规划最优化时，可使用 [单纯形法](https://oi-wiki.org/math/simplex/)（`BZOJ 3112 / 3265`）及其对偶形式。

### 博弈论

[公平组合游戏（ICG）](https://oi-wiki.org/math/game-theory/impartial-game/) 指双方完全信息、无随机性、走法仅依赖当前局面且有限步必终结的游戏。所有局面分为必胜态（N-state，存在通往必败态的后继）与必败态（P-state，所有后继均必胜；无路可走终态必败）。

在此之上，为每个状态 $u$ 定义 **SG 函数（Grundy Value）**：

$$
\operatorname{SG}(u) = \operatorname{mex}\{\operatorname{SG}(v) \mid u \to v\}
$$

其中 $\operatorname{mex}(S)$ 为不在非负整数集 $S$ 中的最小非负整数，终态 $\operatorname{SG} = 0$。单个游戏先手必败当且仅当 $\operatorname{SG}(u) = 0$；核心威力在于 [Sprague–Grundy 定理](https://en.wikipedia.org/wiki/Sprague%E2%80%93Grundy_theorem)：任何公平组合游戏均等价于一堆大小为 $\operatorname{SG}(u)$ 的 Nim 石子，而若干独立子游戏的和游戏 $G = G_1 + G_2 + \dots + G_k$（每步任选其一操作）满足：

$$
\operatorname{SG}(G_1 + G_2 + \dots + G_k) = \operatorname{SG}(G_1) \oplus \operatorname{SG}(G_2) \oplus \dots \oplus \operatorname{SG}(G_k)
$$

当树上或多阶段博弈需要高效合并子游戏的后继 SG 集合并求 `mex` 时（`CH Round #65 B`），可用 01-Trie 支持全局异或标记与合并，并在满二叉树上二分最左空位 $O(\log V)$ 求出 `mex`。

经典公平博弈模型：

- Nim 游戏与巴什博弈（Bash Game）：标准 Nim（多堆任意取）先手必胜当且仅当各堆异或和非零；单堆限取 $1 \sim m$ 个的巴什博弈中 $\operatorname{SG}(n) = n \bmod (m + 1)$，推广至多堆即各堆分别取模后异或。
- [威佐夫博弈（Wythoff's Game）](https://en.wikipedia.org/wiki/Wythoff%27s_game)：两堆石子，每次可从一堆任取或从两堆取等量。由 Beatty 定理，必败（奇异）局势 $(a_k, b_k)$ 精确刻画为 $a_k = \lfloor k \phi \rfloor,\, b_k = a_k + k = \lfloor k \phi^2 \rfloor$（$\phi = \frac{1 + \sqrt{5}}{2}$）。
- [斐波那契博弈（Fibonacci Nim）](https://en.wikipedia.org/wiki/Fibonacci_nim)：单堆 $n$ 颗石子，先手首次不能全取，此后每人至多取上一步两倍。由 Zeckendorf 表示可证先手必败当且仅当 $n$ 为斐波那契数。
- 阶梯 Nim（Staircase Nim，`BZOJ 1115`）：若干石子堆排成阶梯，每次可将第 $i$ 阶若干石子移至第 $i - 1$ 阶（移到第 $0$ 阶即丢弃）。对手若移动偶数阶石子，我方总可镜像将同数量石子再下一阶抵消，故整局严格等价于仅对奇数阶做标准 Nim（扩展至树上则按节点深度奇偶分层）。
- [树上删边博弈（Green Hackenbush）](https://en.wikipedia.org/wiki/Hackenbush)：给定有根树，每次删去一条边并移除与根失联的子树。由 Colon 原理，子树 SG 满足 $\operatorname{SG}(u) = \bigoplus_{v \in \mathcal{C}(u)} (\operatorname{SG}(v) + 1)$；推广至带环无向图由 Fusion 原理将任意偶环缩成单点、奇环缩成单条悬挂边，再按树上公式求解。
- 翻硬币游戏与 [Nim 积（Nimber）](https://en.wikipedia.org/wiki/Nimber)：一维翻硬币中，局面的 SG 值等于所有正面朝上硬币各自单独存在时的 SG 异或和；推广到二维网格翻硬币（如翻矩形四角），坐标 $(x, y)$ 的 SG 值为 Nim 积 $x \otimes y$（与异或构成特征 $2$ 的代数闭域，按费马 $2$-幂 $2^{2^k}$ 递归计算）。
- [反常博弈（Misère Play / Anti-SG）](https://oi-wiki.org/math/game-theory/impartial-game/#%E5%8F%8D%E5%B8%B8-nim-%E6%B8%B8%E6%88%8F)（`BZOJ 1022`）：规则改为「最后一步操作者判负」。单看 Anti-Nim，若所有堆均 $\le 1$ 则异或和为 $0$ 先手胜，否则仍为异或和非零先手胜。更一般的反常公平组合游戏由 SJ 定理统一判定：在各子游戏满足终态 $\operatorname{SG} = 0$ 的条件下，先手必胜当且仅当（总异或和 $\ne 0$ 且存在某子游戏 $\operatorname{SG} > 1$）或（总异或和 $= 0$ 且所有子游戏 $\operatorname{SG} \le 1$）。
- 有环图博弈（含平局）：状态图存在环时无法按 DAG 拓扑算 SG，标准解法是 [逆向分析（Retrograde Analysis）](https://en.wikipedia.org/wiki/Retrograde_analysis)——在反图上从所有已知必败态出发 BFS：任意能到达必败态的状态标为必胜；某状态所有出边均指向必胜态（剩余未定出度降为 $0$）时标为必败并入队；队列清空后仍未确定的状态均为平局。

当双方可行操作集合不同（[非公平博弈](https://oi-wiki.org/math/game-theory/partizan-game/)，如红蓝 Hackenbush）时，需跳出 SG 框架引入 Conway 组合博弈论与 [超现实数（Surreal Numbers）](https://en.wikipedia.org/wiki/Surreal_number) $\{L \mid R\}$，通过累加各独立子游戏的数值正负号判定胜负（仅含纯数值子游戏时，胜负由总和 $> 0$、$< 0$ 或 $= 0$ 决定）。面对对称棋盘或吞噬类游戏（如 Chomp、Hex）只需判定先手胜负时，[策略窃取论证](https://en.wikipedia.org/wiki/Strategy-stealing_argument) 常能一步反证先手必胜（假设后手有必胜策略，先手首步走一步无害的「多余步」即可窃取该策略）。

### 概率与期望

> 概率空间、常见分布、大数定律与数理统计基础已整理于 [《概率论和数理统计》](/Probability-and-Statistics/)；偏重思维与直觉的概率期望单题见 [《趣题摘记-概率和期望》](/Interesting-Problems-Probability/)；本节梳理竞赛算法中常用的期望拆解与递推模型。

**期望线性性与高阶矩**：[概率与期望](https://oi-wiki.org/math/probability/exp-var/) 题最核心的武器是期望线性性——$\mathbb{E}\!\left[\sum X_i\right] = \sum \mathbb{E}[X_i]$ **完全不要求随机变量相互独立**。配合指示随机变量 $I_e \in \{0, 1\}$，可以把图上连通块数、逆序对数、覆盖点数等复杂全局量拆为每个局部元素贡献的概率和，彻底避开联合分布。求平方或立方期望（如随机 01 串极长连续 `1` 的 $k$ 次方和，`BZOJ 3450 / 4318`）时，利用 $(L + 1)^3 = L^3 + 3L^2 + 3L + 1$ 按增量展开，同步线性递推低阶矩 $E[L], E[L^2], E[L^3]$ 即可。

**几何分布、赠券收集与尾概率公式**：单次成功概率为 $p$ 的独立重复试验，首次成功步数期望为 $1/p$。经典的**赠券收集问题**（收集齐 $n$ 种等概率卡牌）将过程按已拥有种数 $k$ 拆成 $n$ 个独立几何分布，总期望步数为 $\sum_{k=0}^{n-1} \frac{n}{n-k} = n H_n$（若第 $t$ 次抽卡费用随次数递增，如 `BZOJ 1426 收集邮票`，同步维护剩余期望步数 $f[k]$ 与期望费用 $g[k]$ 即可逆推）。面对求最值或复杂步数的期望，离散**尾概率求和公式** $\mathbb{E}[X] = \sum_{t \ge 0} P(X > t)$ 常把求期望转为更易计数的阈值判定概率；若收集对象概率不等，期望意义下同样成立的 Min-Max 容斥（`PKUWC 2018 随机游走`）则把「全部集齐期望」化为「子集首次命中期望」的线性组合。

**连续概率、次序统计量与对称性**：在 $[0, 1]$ 上独立均匀随机取 $n$ 个实数，排序后第 $k$ 小的期望为 $\frac{k}{n + 1}$（等价于将圆环切为 $n + 1$ 段的对称均值）；同类对称性可免去繁琐的多重积分（如笛卡尔树随机权值拓扑序概率 $\prod_u \frac{1}{\mathrm{size}_u}$ 乘对称均值，`Petrozavodsk 2018 Day 4 H`）。处理树形或区间最大值期望时，改存前缀分布概率 $P(\max_u \le x)$ 可将 $\max$-卷积化为逐点乘（`CF 494C`）；而估算随机算法的失误率上界则常用 [概率不等式](https://oi-wiki.org/math/probability/concentration-inequality/)（Markov、Chebyshev 与 Chernoff 界）。

**概率与期望 DP（顺推 vs 逆推、自环消除与有环游走）**：在 [概率 DP](https://oi-wiki.org/dp/probability/) 中有一条重要区分——求「从初态出发到达各状态的概率」应按拓扑序**顺推**，而求「到达终态的期望步数或代价」应从终态出发按拓扑序**逆推**（顺推期望时每条路径需按到达该状态的概率加权归一化，极易出错；典型如 `BZOJ 4008 亚瑟王` 按牌序顺推触发概率、`AGC 030 D` 维护大小关系概率表）。若某状态 $u$ 以概率 $p$ 转移回自身，写成 $E[u] = p E[u] + \sum_{v \ne u} p_{u \to v} E[v] + w_u$ 后直接移项消除自环即可得 $E[u] = \frac{\sum p_{u \to v} E[v] + w_u}{1 - p}$。当状态转移存在一般有向环（马尔可夫链随机游走）时，无法按拓扑序递推，需建立线性方程组高斯消元（`BZOJ 3143 游走`），树上结构则用 $O(n)$ 树上高斯消元。

**鞅与可选停时定理**：处理高维对称马尔可夫过程的停时期望（`CF 1025G`、`CF 1349D`）时，[鞅与可选停时定理](https://en.wikipedia.org/wiki/Optional_stopping_theorem) 往往能彻底消去指数级状态——若能构造势函数 $\Phi(S)$ 满足单步期望增量恒为 $-1$：

$$
\mathbb{E}\!\left[\Phi(S_{t+1}) - \Phi(S_t) \;\middle|\; S_t\right] = -1
$$

则 $\Phi(S_t) + t$ 为鞅，立得 $\mathbb{E}[\tau] = \Phi(S_0) - \mathbb{E}[\Phi(S_\tau)]$；对对称多堆合并或随机染色过程，常设可分离势函数 $\Phi(a_1, \dots, a_k) = \sum f(a_i)$ 代回单步期望方程，即可化为一维函数 $f(x)$ 的线性递推。

---

## 计算几何与随机化

### 计算几何

[计算几何](https://oi-wiki.org/geometry/2d/) 以向量运算为地基：点积 $a \cdot b$ 判夹角与投影，叉积 $a \times b$ 判左右转、共线与有向面积（导出鞋带公式）。平面基础判定含极角排序（先分上下半平面再比叉积，避开 `atan2` 误差）、跨立实验判线段相交、射线/转角法判点在多边形内及 [Pick 定理](https://oi-wiki.org/geometry/pick/)（$S = i + \frac{b}{2} - 1$）。实用技巧：$(x, y) \mapsto (x+y, x-y)$ 互转曼哈顿与切比雪夫距离（`BZOJ 4061 / 3170`）；遇退化共线可整体微转无理角；整点尽量用整数，浮点统一 `eps` 比较。

**二维凸包与 Andrew 两遍扫描法**：[二维凸包](https://oi-wiki.org/geometry/convex-hull/#andrew-%E7%AE%97%E6%B3%95%E6%B1%82%E5%87%B8%E5%8C%85) 是平面最优化的核心载体。相比需要找基点与极角排序的 Graham 扫描法，现代竞赛中最流行的是 **Andrew 单调链算法**——先按坐标字典序 `(x, y)` 排序，再通过**两遍 `for` 循环**分别从左向右扫出下凸壳、从右向左扫出上凸壳。全程无需任何三角函数或极角边界特判，代码极短且天然可控是否保留边上共线点（严格凸包用 `<= 0` 弹栈，保留边上共线点改为 `< 0` 即可）：

```cpp
// 输入点集 p（先按 (x, y) 升序排序并去重），返回逆时针顺序的凸包顶点
vector<Pt> convex_hull(vector<Pt> p) {
    sort(p.begin(), p.end());
    p.erase(unique(p.begin(), p.end()), p.end());
    int n = p.size();
    if (n <= 1) return p;
    vector<Pt> h;
    for (int i = 0; i < n; i++) {                 // 下凸壳
        while (h.size() >= 2 && cross(h[h.size()-2], h.back(), p[i]) <= 0) h.pop_back();
        h.push_back(p[i]);
    }
    int lower = h.size();
    for (int i = n - 2; i >= 0; i--) {            // 上凸壳
        while ((int)h.size() > lower && cross(h[h.size()-2], h.back(), p[i]) <= 0) h.pop_back();
        h.push_back(p[i]);
    }
    h.pop_back(); // 弹出与起点重复的 p[0]
    return h;
}
```

围绕凸包衍生出一整套经典几何工具：

- **上下凸壳二分**（`CF 166B`）：按横坐标二分定位所在上下边界边并做叉积，可在 $O(\log n)$ 内判定点是否在凸包内，或求凸包外一点到凸包的双切线。
- [旋转卡壳](https://oi-wiki.org/geometry/rotating-calipers/)：利用对踵点单调性在线性时间内求凸包直径、宽度与最小面积外接矩形。
- [闵可夫斯基和](https://oi-wiki.org/geometry/convex-hull/#%E9%97%B5%E5%8F%AF%E5%A4%AB%E6%96%AF%E5%9F%BA%E5%92%8C)（`CF 73E`、`JSOI 2018 战争`）：两凸包的点集矢量和 $A \oplus B$ 仍是凸包，将其边向量按极角 $O(n)$ 归并拼接即可建出，常用于判定两凸包碰撞、求两凸包最远/最近点对（把 $B$ 中心对称转为 $A \oplus (-B)$，`2016 Tehran K`）以及将圆盘避障路径规划转化为「圆缩为点、障碍等距扩圆」。
- **二维最小乘积最优化**（`BZOJ 2395`）：如最小乘积生成树/匹配，将每个方案映射为点 $(\sum a, \sum b)$，最优解必在下凸壳上，沿当前两端点 $A, B$ 法向量重赋权求最远点 $C$ 递归分治即可。
- [半平面交](https://oi-wiki.org/geometry/half-plane/)（`HNOI 2012 射箭 / BZOJ 2732`）：按有向直线极角排序配双端队列 $O(n \log n)$ 求解，统一处理二维线性规划可行域与简单多边形的核。
- **平面图面划分与对偶树**：简单平面图将每条无向边拆为正反双半边，在每个顶点按出边极角排序后顺着反向边的极角后继即可线性找出所有封闭面并建立对偶图（`Taejon 2001 Farmland`）；凸多边形任意三角剖分的对偶图必为一棵树，可将几何穿越计数转化为树形 DP（`POI V Polygon`）。

**圆算法、数值积分与面积并**：[最小圆覆盖](https://oi-wiki.org/geometry/random-incremental/)（`BZOJ 1336 / 2823`）采用 Welzl 随机增量法做到期望 $O(n)$（若点在正方形内均匀随机，凸包期望顶点数仅 $O(\log n)$，线段树存区间凸包即可 $O(q \log^2 n)$ 回答区间最小圆覆盖 `HDU 7167`）。大坐标求两圆交面积优先用余弦定理直算圆心角与弓形面积减少交点浮点误差（`CF 600D`）；三圆等视角交点可借阿波罗尼斯圆与中垂线求交化归（`CF 2C`）。求一般曲边或复杂圆面积并时，一方面可用 [格林公式](https://en.wikipedia.org/wiki/Green%27s_theorem) 转化为各圆外露圆弧的边界曲线积分（`SPOJ CIRU`；求点绕过单个简单多边形障碍的距离 $\le k$ 区域面积 `QOJ 11525` 时，结合多边形最短路径图 SPM 与格林公式，内部双曲边界反向抵消、圆与双曲线交点退化为两圆求交，理论可达 $\Theta(n)$）；另一方面，当解析边界过于琐碎且允许浮点误差时，可直接采用 [自适应辛普森积分](https://oi-wiki.org/math/numerical/integral/)（`NOI 2005 月下柠檬树`）按区间合并截线长度做数值积分。

**三维凸包与对偶结构**：[三维凸包](https://oi-wiki.org/geometry/convex-hull/#%E4%B8%89%E7%BB%B4%E5%87%B8%E5%8C%85) 常规用增量法 $O(n^2)$ 构造（无四点共面时反复打乱剩余点跑朴素随机增量法逐层剥除三维凸包，期望总时间仍严格为 $O(n^2)$，`QOJ 9316`）。**抛物面提升**将二维点 $(x, y)$ 映射至三维抛物面 $(x, y, x^2 + y^2)$，其下凸壳投影恰为 [Delaunay 三角剖分](https://en.wikipedia.org/wiki/Delaunay_triangulation)（Voronoi 图对偶，满足空圆性），上凸壳投影恰为最远点 Delaunay 三角剖分（最远点 Voronoi 图对偶，满足全包圆性）；配合 [圆反演](https://oi-wiki.org/geometry/inverse/) 还可互换直线与过反演中心的圆，以及互换空圆与全包圆。此外，$[0, V]^2$ 格点上的严格凸包顶点数上界为 $O(V^{2/3})$。

### 随机化与赛场技巧

[随机化算法](https://oi-wiki.org/misc/random/) 按保证类型分为 Las Vegas 算法（结果永远正确、运行时间随机，如快速排序、随机增量法）与 Monte Carlo 算法（运行时间确定、以极小概率出错，如 Miller–Rabin、指纹哈希，独立重复 $k$ 轮即可将失误率压至 $\varepsilon^k$）。此外，随机打乱（消除最坏输入或利用随机游走 $\sqrt n$ 界）与生日悖论（$O(\sqrt N)$ 次采样即可高概率碰撞，支撑 Pollard's Rho 与随机图双向搜索）是贯穿各领域的通用直觉。

**随机指纹与防 Hack 哈希**：Xor-Hashing 与 Sum-Hashing（`BZOJ 3578`、`CF 1175F`）为权值赋 64 位独立随机数，分别用于 $O(1)$ 判区间偶次出现与判重集一致或排列判定（判每个数出现次数均为 $k$ 的倍数可映射为随机 $k$ 进制向量做不进位加法）。将异或哈希搬到图割空间即割空间异或哈希（`PA 2020 Trzy drogi`）：任取生成树 $T$，给非树边赋随机 64 位权值、树边取覆盖它的非树边权值异或和，则删边集 $F$ 割图高概率等价于 $F$ 存在异或和为 $0$ 的非空子集（线性相关），可近线性判定删 $2 \sim 3$ 条边割图。树哈希判子树同构应对儿子哈希套非线性混合函数再累加（如 `h[u] = 1 + sum mix(h[v])`）。GNU `std::unordered_map` 采用固定质数桶长 [易被构造冲突](https://codeforces.com/blog/entry/62393)，应配合运行期随机种子的 SplitMix64 或改用 `__gnu_pbds::gp_hash_table`（理论上亦已证明线性空间动态字典不存在确定性均摊 $O(1)$ 算法）。

**随机染色与调整法**：一般图找长 $k$（$k \le 10$）简单路径或环采用 [随机染色（Color Coding）](https://en.wikipedia.org/wiki/Color-coding)——随机染 $k$ 色使目标路径互异的概率为 $\frac{k!}{k^k} \approx e^{-k}$，跑 $O(2^k m)$ 状压 DP 重复 $O(e^k \ln \varepsilon^{-1})$ 轮即可高概率得精确最优解。面向限制较松的组合构造（哈密顿路、特殊图着色、多约束排布），**调整法**从初始解出发围绕局部冲突执行确定性或随机化修复，并配合势能分析保证收敛。

**搜索空间优化、底层常数与赛场排错**：[折半搜索（Meet in the Middle）](https://oi-wiki.org/search/bidirectional/#meet-in-the-middle) 常规将 $O(2^n)$ 压至 $O(2^{n/2})$；若内存极度受限（`Petrozavodsk 2018 Day 5 B`），可讨论哪一半对最优解贡献 $\le \sqrt N$，仅存储该半结果排序、另一半 DFS 时在线二分查表，将空间从 $O(\sqrt N)$ 进一步压至 $O(N^{1/4})$。针对 NP-Hard 精确求解，一般图极大团/最大独立集常用带支点剪枝的 [Bron–Kerbosch 算法](https://oi-wiki.org/graph/max-clique/)（理论最坏 $O(3^{n/3})$，实战极快），而以解大小 $k$ 为参数的覆盖/着色问题常先借归约规则缩减至 $O(k^2)$ 规模再搜索（即固定参数可解 FPT 的核化思想）。底层常数优化重点关注 CPU 缓存局部性（矩阵与 DP 尽量按行优先连续访存，必要时先转置再乘）、减少热循环内的条件分支预测失败与取模次数（用加减替代 `%`、适当循环展开配合 SIMD 自动向量化）。OI 赛场调试常用 `-fsanitize=address,undefined` 与 `-D_GLIBCXX_DEBUG` 捕获越界与未定义行为，但因 sanitize 会改变内存染色与栈/堆布局，**提交前务必用不含任何 sanitize 选项的正式编译命令重测全部样例**。
