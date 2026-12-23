---
categories: AI
cover: https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/covers/DeepSeek.png
date: 2025-03-03 23:15:52
description: 系统梳理 DeepSeek 自创立以来的主力模型与架构演进（DeepSeekMoE/V2/V3/R1/V3.2/V4/V4.1-Flash）、开源基建与 Agent 生态（开源周、DeepInfer、TileKernels、dsh），以及 MLA 数学原理与 DeepEP 源码笔记。
series: 前沿 AI 与大模型
tags: [Review, Machine Learning, LLM]
title: 探索 DeepSeek
updated: 2026-12-16
---

自 2023 年底亮相以来，DeepSeek 凭借一脉相承的架构创新（细粒度 MoE、MLA、GRPO、DSA、mHC、Engram、CED）、极具性价比的开源权重以及极其彻底的底层系统开源（从 2025 年初“开源周”的算子与存储，到 2026 年的 `DeepInfer` 与 `deepseek-harness`），迅速成长为全球开源大模型生态中最重要的技术风向标之一。本文系统梳理 DeepSeek 的**全周期模型演进与开源全景**，并在后半部分深入拆解其两项极具代表性的底层技术：**MLA 机制**与 **DeepEP 源码**。

## 模型发布与架构演进全景

纵观 DeepSeek 从初代基座到最新世代的技术路线，主线始终一以贯之：**用架构创新压低单 Token 计算与 KV Cache 成本，用纯强化学习（RLVR）撬动推理与 Agent 上限，同时向开源社区开放几乎全套推理与 Agent 工程栈**。

| 时间 | 模型 / 论文 | 核心规格与技术突破 |
| :---: | :--- | :--- |
| **2023.11** | **DeepSeek-Coder / DeepSeek-LLM** | 首批开源主力：33B 代码模型与 67B 通用稠密基座，验证长程 Scaling 与高质量代码语料路线 |
| **2024.01** | **DeepSeekMoE** | 确立**细粒度专家拆分 + 常驻共享专家**的 MoE 架构范式（[arXiv:2401.06066](https://arxiv.org/abs/2401.06066)） |
| **2024.02** | **DeepSeekMath** | 提出后来引爆开源推理 RL 的 **GRPO** 算法（[arXiv:2402.03300](https://arxiv.org/abs/2402.03300)） |
| **2024.05** | **DeepSeek-V2** | 236B 总参 / 21B 激活 MoE；首次提出 **MLA（多头潜在注意力）** 将 KV Cache 压低超 93%，直接引发全行业推理降价潮（[arXiv:2405.04434](https://arxiv.org/abs/2405.04434)） |
| **2024.06** | **DeepSeek-Coder-V2** | 236B MoE 代码专项升级，支持 128K 上下文与 338 种编程语言 |
| **2024.09** | **DeepSeek-V2.5** | 将通用对话 V2-Chat 与代码专项 Coder-V2 合并为统一通用基座 |
| **2024.12** | **DeepSeek-V3** | 671B 总参 / 37B 激活 MoE；MLA + 无辅助损失负载均衡 + MTP 多 Token 预测 + 原生 FP8 混合精度训练（[arXiv:2412.19437](https://arxiv.org/abs/2412.19437)） |
| **2025.01** | **DeepSeek-R1** | 基于 V3 与 **GRPO** 纯强化学习涌现长思维链、反思与自验证；MIT 协议开源权重及 1.5B–70B 蒸馏系列（[arXiv:2501.12948](https://arxiv.org/abs/2501.12948)） |
| **2025.03** | **DeepSeek-V3-0324** | V3 中周期强力迭代：显著提升前端编码、函数调用与数学推理能力 |
| **2025.04** | **DeepSeek-Prover-V2** | 671B 形式化定理证明模型，用递归子目标分解结合 RL 打通 Lean 4 机器验证 |
| **2025.05** | **DeepSeek-R1-0528** | R1 重磅升级：大幅拉升深度思考上限、结构化 JSON 输出与幻觉抑制 |
| **2025.08** | **DeepSeek-V3.1** | 将思考与非思考模式统一进同一基座，强化工具调用与 Agent 能力（9 月另发布微调版 `V3.1-Terminus`） |
| **2025.09** | **DeepSeek-V3.2-Exp** | 实验性引入 **DSA（DeepSeek Sparse Attention）** 细粒度稀疏注意力，显著压低长上下文开销 |
| **2025.10** | **DeepSeek-OCR** | 提出**光学上下文压缩**（Contexts Optical Compression），用少量视觉 Token 高效压缩长文档与表格 |
| **2025.11** | **DeepSeek-Math-V2** | 提出“生成器 + 严格逻辑验证器”的自验证数学证明框架 |
| **2025.12** | **DeepSeek-V3.2** | DSA 正式版开源（MIT 协议），数学、编码与 Agent 推理全面进阶（[arXiv:2512.02556](https://arxiv.org/abs/2512.02556)） |
| **2025.12** | **mHC 论文** | 提出流形约束超连接 **mHC**，将多流残差混合矩阵投影至 Birkhoff 多面体以稳定深层缩放（[arXiv:2512.24880](https://arxiv.org/abs/2512.24880)） |
| **2026.01** | **Engram 论文 & OCR-2** | 提出可扩展查表条件记忆 **Engram**（[arXiv:2601.07372](https://arxiv.org/abs/2601.07372)）；同月发布引入 Visual Causal Flow 的 `DeepSeek-OCR-2` |
| **2026.04** | **DeepSeek-V4-Pro（Preview）** | V4 旗舰预览版亮相，落地原生 **1M 上下文** 与新一代超大规模 MoE 架构 |
| **2026.07** | **DeepSeek-V4-Flash** | 面向高吞吐与极致性价比的轻量化 V4 极速版本正式上线 |
| **2026.08** | **DeepSeek-V4-Pro（0813）** | V4-Pro 正式版（约 1.6T 总参 / 49B 激活）全面登陆 Web / App / API，主攻重度推理与复杂 Agent |
| **2026.09** | **DeepSeek-V4.1-Flash** | 首发 **CED 因果编解码**（552B 总参，Prefill 8B / Decode 16B 非对称激活）+ **CSA2** + **FP4 KV Cache** + Engram 与原生多模态理解，接棒早期 V4-Flash |
| **2026.10** | **DeepSeek-V4.1-Flash-1017** | `V4.1-Flash` 中期迭代版本（`1017`），重点增强多轮深度推理与通用 Agent 基准表现 |
| **2026.12** | **DeepSeek-V4.1-Flash-1214** | `V4.1-Flash` 重磅更新（`1214`），全面优化原生桌面 **Computer Use**、Coding Agent 与并行工具调用，大幅压缩长程多步任务耗时 |

### 几项最具代表性的架构演进

**从 MLA 到 DSA / CSA2 与非对称 CED**。V3 世代依靠 MLA 把 KV Cache 压低了一个数量级，但长上下文的全注意力计算量仍是瓶颈。V3.2 率先验证了细粒度动态稀疏注意力 **DSA（DeepSeek Sparse Attention）**；到了 2026 年的 **DeepSeek-V4.1-Flash**，架构进一步打破 Decoder-Only 惯例，拆成 20 层因果编码器 + 20 层解码器的 **Causal Encoder-Decoder（CED）**，使读入海量代码库/文档的 Prefill 阶段仅激活 **8B** 参数、生成 Decode 阶段激活 **16B** 参数，并配合分层稀疏索引 **CSA2** 与 **FP4 KV Cache** 将单 Token KV 显存压缩至约 **890 字节**，非常适合输入极长、轮次极多的 Agent 任务。

**mHC 与 Engram：探索新维度的扩展轴**。2025 年底至 2026 年初 DeepSeek 连续放出两篇极具想象力的基础架构论文：[mHC（Manifold-Constrained Hyper-Connections）](https://arxiv.org/abs/2512.24880) 解决多流残差超连接在深层网络下破坏恒等映射、导致训练不稳定的顽疾，将混合矩阵投影到双随机矩阵构成的 Birkhoff 多面体流形上，兼顾表达力与缩放稳定性；[Engram（Conditional Memory via Scalable Lookup）](https://arxiv.org/abs/2601.07372) 则在 MoE 的“条件计算”之外开辟了**条件记忆**新稀疏轴——将经典 $N$-gram 现代化为可微的 $O(1)$ 静态哈希查表模块（可卸载到廉价主机内存），把局部事实检索从昂贵的注意力与 FFN 计算中解放出来，并已正式落地于 V4 世代模型。

**垂直专项与多模态探索**。除了通用主线，DeepSeek 在数学与视觉压缩上也产出颇丰：`DeepSeek-Prover-V2` 利用 V3 做递归子目标分解并结合 RL 打通非形式推理与 Lean 4 机器验证；`DeepSeek-Math-V2` 走“生成器 + 严格逻辑验证器”的自验证证明路线；`DeepSeek-OCR` / `OCR-2` 则验证了把长文本页面渲染成图像再经紧凑视觉编码器压缩为少量视觉 Token 的可行性，为超长文档处理提供了另一条思路。

## 开源生态全景：从开源周到推理与 Agent 底座

与很多只放模型权重的厂商不同，DeepSeek 在 [github.com/deepseek-ai](https://github.com/deepseek-ai) 持续开源了从底层 GPU/NPU 算子、分布式存储、生产级推理框架到上层 Agent 运行时的整套工程武器库。

### 生产级推理引擎与底层算子栈

2025 年 2 月的 **DeepSeek Open Source Week** 曾连续五天开源核心基础设施，2026 年随着 V4/V4.1 与国产算力适配的深入，这套推理与算子栈进一步演进为完整的生产级体系：

| 仓库 | 定位与核心看点 |
| :--- | :--- |
| [**DeepInfer**](https://github.com/deepseek-ai/DeepInfer) | 2026.10 开源的生产级大规模推理框架（原生支持 DeepSeek-V4.1-Flash）：整合 Attention DP / Balanced CP、MoE EP + EPLB、异步零开销调度、**Batch-Invariant 确定性推理**、置信度投机验证与结构化输出 |
| [**FlashMLA**](https://github.com/deepseek-ai/FlashMLA) | 面向 Hopper/Blackwell 优化的 MLA 与 DSA 稀疏注意力高效解码内核 |
| [**DeepEP**](https://github.com/deepseek-ai/DeepEP) / [**DeepEP-Ascend**](https://github.com/deepseek-ai/DeepEP-Ascend) | 专为 MoE 专家并行打造的 All-to-All 通信库：V1 基于 NVSHMEM/IBGDA 实现高吞吐与低延迟双内核，V2 演进为 DeepEveryParallel（切换至 NCCL Gin + DeepJIT，并扩展至 Engram/PP/CP/DP；2026.09 补齐华为昇腾版） |
| [**DeepGEMM**](https://github.com/deepseek-ai/DeepGEMM) / [**DeepGEMM-Ascend**](https://github.com/deepseek-ai/DeepGEMM-Ascend) | 极其精炼的 FP8 / FP4 JIT 分组矩阵乘（Grouped GEMM）算子库，专为 MoE 变长专家矩阵优化 |
| [**TileKernels**](https://github.com/deepseek-ai/TileKernels) / [**DeepJIT**](https://github.com/deepseek-ai/DeepJIT) / [**DeepSelect**](https://github.com/deepseek-ai/DeepSelect) | 基于 **TileLang**（Python DSL）编写的跨 NVIDIA CUDA 与华为 Ascend 统一高性能算子库，覆盖 MoE 路由、FP8/FP4 量化、Engram 门控、mHC 及 DSA TopK 选择算子 |
| [**DeepSpec**](https://github.com/deepseek-ai/DeepSpec) | 2026.06 开源的投机解码（Speculative Decoding）全栈代码库，覆盖草稿模型数据再生、训练与评测完整管线 |
| [**deepseek-recipe**](https://github.com/deepseek-ai/deepseek-recipe) | 2026.09 开源的 Rust + Python 协议适配层，统一不同 API 协议的对话转换、Prompt 渲染与 Tokenizer 编解码 |

### 训练并行与高性能存储

面向万卡集群的训练与数据基建，开源周留下的几块拼图同样含金量极高：[**DualPipe**](https://github.com/deepseek-ai/DualPipe) 通过双向流水线调度让前向/反向计算与跨节点通信几乎完全重叠，压榨出极低气泡率；[**EPLB**](https://github.com/deepseek-ai/EPLB) 与后续基于线性规划的 [**LPLB**](https://github.com/deepseek-ai/LPLB) 解决 MoE 热门专家负载不均问题；[**profile-data**](https://github.com/deepseek-ai/profile-data) 直接公开了 V3/R1 训练与推理的真实计算通信重叠剖析轨迹；存储层则开源了基于 RDMA + NVMe SSD 的高吞吐分布式文件系统 [**3FS**](https://github.com/deepseek-ai/3FS)（Fire-Flyer File System）以及构建在 DuckDB + 3FS 之上的轻量大数据处理框架 [**smallpond**](https://github.com/deepseek-ai/smallpond)（完整索引见 [open-infra-index](https://github.com/deepseek-ai/open-infra-index)）。

### Agent 生态：DeepSeek Harness（`dsh`）与 Super-Agent

2026 年下半年，DeepSeek 开源生态里备受关注的新项目是 [**deepseek-harness（简称 `dsh`）**](https://github.com/deepseek-ai/deepseek-harness)（2026.08 开源，MIT 协议，GitHub 星标已突破 29 万）。

与将模型调用、工具协议、沙盒与前端耦合在一起的传统 Agent 框架不同，`dsh` 的核心设计哲学只有一句：**“Everything is a Plugin”**。它底层基于 **Cordis**（时空可组合的依赖注入与插件生命周期管理框架），把模型适配器、工具执行器、本地/容器沙盒、持久化存储、会话状态管理、桌面 Computer Use（CUA）乃至 Web UI 全部拆解为可热插拔、可组合的独立插件。开发者既可以通过 `npx @deepseek-ai/dsh web` 一键拉起本地交互界面，也能按需拼装社区 `dsh-plugin` 生态来定制自己的 Coding Agent 或通用工作流助手。

在此基础上，团队于 2026 年 10 月进一步放出了研究原型 [**dsh-superagent-prototype**](https://github.com/deepseek-ai/dsh-superagent-prototype)（*Towards a More Autonomous Agent System*），展示其内部日常研发中由 Coding Agent 大量参与构建的高自治 Super-Agent 架构思路——重点探索长程自主规划、多子任务协同与环境自维护，为社区提供了一份颇具前瞻性的 Agent Harness 参考蓝本。

---

## 核心原理深挖：MLA 机制与推理吸收

> 以下两节保留并完善早先学习 DeepSeek-V2/V3 底层时的数学推导与源码笔记。MLA 推导主要参考苏剑林老师的科学空间博文：[缓存与效果的极限拉扯：从 MHA、MQA、GQA 到 MLA](https://kexue.fm/archives/10091)。

### 从 MHA 到 MLA 的低秩矩阵吸收

考虑自回归增量解码模式下的标准多头注意力 **MHA**（为简洁起见省去 $1/\sqrt{d_k}$ 缩放因子）。设输入行向量序列为 $(\boldsymbol{x}_1,\dots,\boldsymbol{x}_t), \boldsymbol{x}_i \in \mathbb{R}^{d}$，第 $s$ 个注意力头（$1 \le s \le h$）的计算为：

$$
\begin{gathered}
\boldsymbol{o}_t^{(s)} = \text{Attention}\!\left(\boldsymbol{q}_t^{(s)}, \boldsymbol{k}_{\le t}^{(s)}, \boldsymbol{v}_{\le t}^{(s)}\right) \triangleq \frac{\sum_{i\le t}\exp\!\left(\boldsymbol{q}_t^{(s)} \boldsymbol{k}_i^{(s)}{}^{\top}\right)\boldsymbol{v}_i^{(s)}}{\sum_{i\le t}\exp\!\left(\boldsymbol{q}_t^{(s)} \boldsymbol{k}_i^{(s)}{}^{\top}\right)} \\[10pt]
\boldsymbol{q}_i^{(s)} = \boldsymbol{x}_i\boldsymbol{W}_q^{(s)}\in\mathbb{R}^{d_k},\quad
\boldsymbol{k}_i^{(s)} = \boldsymbol{x}_i\boldsymbol{W}_k^{(s)}\in\mathbb{R}^{d_k},\quad
\boldsymbol{v}_i^{(s)} = \boldsymbol{x}_i\boldsymbol{W}_v^{(s)}\in\mathbb{R}^{d_v}
\end{gathered}
$$

增量推理时历史 $\boldsymbol{k}_{\le t}^{(s)}, \boldsymbol{v}_{\le t}^{(s)}$ 保持不变，缓存下来即 **KV Cache**；MQA / GQA 通过多头共享 KV 压低显存，但会损失一定表达能力。**MLA（Multi-head Latent Attention）** 换了一条思路：先将 $\boldsymbol{x}_i$ 联合降维投影到低维潜向量 $\boldsymbol{c}_i = \boldsymbol{x}_i \boldsymbol{W}_c \in \mathbb{R}^{d_c}$，再由各头分别升维还原 $\boldsymbol{k}_i^{(s)} = \boldsymbol{c}_i\boldsymbol{W}_k^{(s)}$ 与 $\boldsymbol{v}_i^{(s)} = \boldsymbol{c}_i\boldsymbol{W}_v^{(s)}$。

关键的恒等变形在于**矩阵吸收（Matrix Absorption）**——不仅能在注意力打分侧把 $\boldsymbol{W}_k^{(s)}{}^{\top}$ 吸收进 $\boldsymbol{W}_q^{(s)}$，还能在加权求和后的输出侧把 $\boldsymbol{W}_v^{(s)}$ 吸收进输出投影矩阵 $\boldsymbol{W}_O$（设 $\boldsymbol{W}_O$ 按头切分为行块 $\boldsymbol{W}_O^{(1)}, \dots, \boldsymbol{W}_O^{(h)}$，注意力权重记作 $a_{t,i}^{(s)}$）：

$$
\begin{aligned}
\boldsymbol{q}_t^{(s)} \boldsymbol{k}_i^{(s)}{}^{\top} &= \left(\boldsymbol{x}_t\boldsymbol{W}_q^{(s)}\right) \left(\boldsymbol{c}_i\boldsymbol{W}_k^{(s)}\right)^{\top} = \boldsymbol{x}_t\left(\boldsymbol{W}_q^{(s)}\boldsymbol{W}_k^{(s)}{}^{\top}\right)\boldsymbol{c}_i^{\top} \\[6pt]
\boldsymbol{o}_t &= \sum_{s=1}^{h} \left(\sum_{i \le t} a_{t,i}^{(s)} \boldsymbol{c}_i \boldsymbol{W}_v^{(s)}\right) \boldsymbol{W}_O^{(s)} = \sum_{s=1}^{h} \left(\sum_{i \le t} a_{t,i}^{(s)} \boldsymbol{c}_i\right) \left(\boldsymbol{W}_v^{(s)}\boldsymbol{W}_O^{(s)}\right)
\end{aligned}
$$

经过这一前一后两次矩阵结合律变换，推理期每个 Token 在所有注意力头之间**只需缓存唯一一个低维潜向量 $\boldsymbol{c}_i$**，既无需缓存展开后的各头 $K$，也无需反解压各头 $V$（数学上严格等价，但在 FP16/FP8 低精度下直接离线合并大矩阵需留意数值误差）。

一个常被问到的问题是：**把 KV 压进低维潜向量 $\boldsymbol{c}_i$，为什么效果不仅没跌反而略胜标准 MHA？** 直觉在于两方面：相比 GQA 硬砍 KV 头数导致所有组内 Query 只能看完全相同的 Key/Value，MLA 虽然共享了低维底座 $\boldsymbol{c}_i$，但每个头依然拥有各自独立的升维矩阵 $\boldsymbol{W}_k^{(s)}, \boldsymbol{W}_v^{(s)}$，能从同一份潜表示里投影出截然不同的子空间特征；同时省下来的显存与带宽允许模型把注意力头数大幅加宽（V3 做到 $h = 128$ 个头），综合表达力不降反升。

### 兼容 RoPE 与完整 MLA 结构

加上旋转位置编码 RoPE（分块对角旋转矩阵 $\boldsymbol{\mathcal{R}}_m$，满足 $\boldsymbol{\mathcal{R}}_m \boldsymbol{\mathcal{R}}_n^\top = \boldsymbol{\mathcal{R}}_{m-n}$）后，由于位置相关的 $\boldsymbol{\mathcal{R}}_{t-i}$ 夹在 $\boldsymbol{W}_q^{(s)}$ 与 $\boldsymbol{W}_k^{(s)\top}$ 之间，矩阵吸收会失效。MLA 的解法极其精巧——**解耦 RoPE（Decoupled RoPE）**：把 $\boldsymbol{q}, \boldsymbol{k}$ 拆为不带 RoPE 的内容维度 $d_k$（可完美吸收）与专门承载 RoPE 的位置维度 $d_r$（不吸收，且 $\boldsymbol{k}$ 侧仿照 MQA 全局所有头仅共享唯一一个 $\boldsymbol{W}_{kr}$ 以最小化额外缓存）。

此外，MLA 在 Query 侧也引入了低秩压缩 $\boldsymbol{c}_i' = \boldsymbol{x}_i \boldsymbol{W}_c'$——**注意 Query 并不进 KV Cache，压缩 Query 的真实动机是削减训练期前向激活值显存**；工程实现上，DeepSeek 还在压缩后的 $\boldsymbol{c}_i$ 与 $\boldsymbol{c}_i'$ 之后紧跟一层 **RMSNorm** 以稳定低秩瓶颈处的数值方差（离线合并权重时也只需先把 RMSNorm 的缩放系数吸收进上游/下游线性层即可）。

吸收变换前的标准 MLA（训练与 Prefill 常用形态）：

$$
\begin{gathered}
\boldsymbol{o}_t = \left[\boldsymbol{o}_t^{(1)}, \boldsymbol{o}_t^{(2)}, \cdots, \boldsymbol{o}_t^{(h)}\right]\boldsymbol{W}_O, \qquad
\boldsymbol{o}_t^{(s)} = \text{Attention}\!\left(\boldsymbol{q}_t^{(s)}, \boldsymbol{k}_{\le t}^{(s)}, \boldsymbol{v}_{\le t}^{(s)}\right) \\[8pt]
\boldsymbol{q}_i^{(s)} = \left[\boldsymbol{c}_i'\boldsymbol{W}_{qc}^{(s)},\ \boldsymbol{c}_i'\boldsymbol{W}_{qr}^{(s)}\boldsymbol{\mathcal{R}}_i\right]\in\mathbb{R}^{d_k + d_r}, \qquad
\boldsymbol{k}_i^{(s)} = \left[\boldsymbol{c}_i\boldsymbol{W}_{kc}^{(s)},\ \boldsymbol{x}_i\boldsymbol{W}_{kr}\boldsymbol{\mathcal{R}}_i\right]\in\mathbb{R}^{d_k + d_r} \\[6pt]
\boldsymbol{v}_i^{(s)} = \boldsymbol{c}_i\boldsymbol{W}_v^{(s)}\in\mathbb{R}^{d_v}, \qquad
\boldsymbol{c}_i' = \boldsymbol{x}_i \boldsymbol{W}_c'\in\mathbb{R}^{d_c'}, \qquad
\boldsymbol{c}_i = \boldsymbol{x}_i \boldsymbol{W}_c\in\mathbb{R}^{d_c}
\end{gathered}
$$

经过矩阵吸收后的 MLA（Decode 阶段访存最优形态，只需缓存 $\boldsymbol{k}_i = [\boldsymbol{c}_i,\ \boldsymbol{x}_i\boldsymbol{W}_{kr}\boldsymbol{\mathcal{R}}_i] \in \mathbb{R}^{d_c + d_r}$）：

$$
\begin{gathered}
\boldsymbol{o}_t = \left[\boldsymbol{o}_t^{(1)}\boldsymbol{W}_v^{(1)},\ \cdots,\ \boldsymbol{o}_t^{(h)}\boldsymbol{W}_v^{(h)}\right]\boldsymbol{W}_O, \qquad
\boldsymbol{o}_t^{(s)} = \text{Attention}\!\left(\boldsymbol{q}_t^{(s)}, \boldsymbol{k}_{\le t}, \boldsymbol{c}_{\le t}\right) \\[8pt]
\boldsymbol{q}_i^{(s)} = \left[\boldsymbol{c}_i'\boldsymbol{W}_{qc}^{(s)}\boldsymbol{W}_{kc}^{(s)}{}^{\top},\ \boldsymbol{c}_i'\boldsymbol{W}_{qr}^{(s)}\boldsymbol{\mathcal{R}}_i\right]\in\mathbb{R}^{d_c + d_r}, \qquad
\boldsymbol{k}_i = \left[\boldsymbol{c}_i,\ \boldsymbol{x}_i\boldsymbol{W}_{kr}\boldsymbol{\mathcal{R}}_i\right]\in\mathbb{R}^{d_c + d_r}
\end{gathered}
$$

### 推理中的 MLA：双态切换、并行策略与向 DSA 演进

在 DeepSeek-V3 671B 中，$d = 7168,\ h = 128,\ d_c' = 1536,\ d_c = 512,\ d_k = d_v = 128,\ d_r = 64$，单层权重维度如下（参考 [探秘 Transformer 系列 · DeepSeek MLA](https://www.cnblogs.com/rossiXYZ/p/18827618)）：

| 权重矩阵 | 维度 | V3 / R1 数值 |
| :---: | :---: | :---: |
| $W^{DKV}$ | $[d \to d_c]$ | $[7168 \to 512]$ |
| $W^{UK},\ W^{UV}$ | $[d_c \to d_{k(v)} h]$ | $[512 \to 128 \times 128]$ |
| $W^{KR}$ | $[d \to d_r]$ | $[7168 \to 64]$ |
| $W^{DQ}$ | $[d \to d'_c]$ | $[7168 \to 1536]$ |
| $W^{UQ}$ | $[d'_c \to d_k h]$ | $[1536 \to 128 \times 128]$ |
| $W^{QR}$ | $[d'_c \to d_r h]$ | $[1536 \to 64 \times 128]$ |
| $W^{O}$ | $[d_v h \to d]$ | $[128 \times 128 \to 7168]$ |

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Exploring-DeepSeek/mla.jpg)

实际推理部署时，**Prefill 与 Decode 往往采用两种不同计算路径**，并深刻影响了整个集群的并行架构：

- **Prefill 阶段（Compute-Bound）**：输入序列长，若强行做矩阵吸收，每个头的点积维度会从 $d_k = 128$ 膨胀到 $d_c = 512$，带来约 $4\times$ 的 Attention FLOPs 暴增；因此通常走**未吸收的标准形态**，临时把 $\boldsymbol{c}_i$ 展开成常规 MHA 交给 FlashAttention 满载计算，仅将压缩后的 $\boldsymbol{c}_i$ 与 $\boldsymbol{k}_i^R$（共 $512 + 64 = 576$ 维，相比标准 MHA 的 $2 \times 128 \times 128 = 32768$ 维压缩超过 **$98\%$**）落盘进 KV Cache。
- **Decode 阶段（Memory-Bound）**：每次仅吐 1 个 Token，瓶颈完全在 HBM 显存带宽；切换为**矩阵吸收形态**，直接拿 $576$ 维压缩 KV Cache（此时等价于一个 $d_k = 576,\ d_v = 512$ 的单 KV 头 MQA，算术强度因 $h = 128$ 个 Query 共享同一份 KV 而大幅拉升！）送入 `FlashMLA` 跑满带宽。
- **与集群并行策略的联动（为什么 Attention 走 DP、MoE 走大 EP）**：在矩阵吸收形态下，所有 $h$ 个头共享同一份 576 维潜向量，无法像标准 MHA/GQA 那样把 KV Cache 沿头维切分到多张卡上——如果对 MLA 强行做 8 路张量并行（TP），同一份 KV Cache 就得在 8 张卡上冗余存 8 份！因此 DeepSeek-V3/R1 生产部署普遍在 Attention 层采用 **DP（数据并行，各卡处理不同请求的 KV Cache，零冗余）**，紧接着进入 MoE 层时通过 **大 EP（专家并行）** 做全集群 All-to-All 路由——而支撑这套 `Attention DP + MoE EP` 架构跑出极致吞吐的关键，正是下文要拆解的 **`DeepEP`**。
- **从 MLA 到 DSA 的最后一块拼图**：MLA 极致压缩了显存容量与解码搬运量，但并没有改变全注意力随序列长度 $N$ 呈 $O(N^2)$ 增长的计算本质。因此在 V3.2 中，DeepSeek 直接在 MLA 压缩表示之上挂载了轻量闪电索引器（Lightning Indexer），为每个 Query 动态挑出 Top-$k$ 个历史压缩潜向量参与注意力（**DSA**），在保留 MLA 极低显存占用的同时把百万上下文的计算量压低了数倍。

## DeepEP 源码阅读笔记（从 CUDA 原语到 MoE 通信内核）

这部分以 2025 年初零基础研读 `DeepEP` V1（`v1.2.1`）源码的笔记为主线，补全 `intranode`、`internode` 与低延迟 `internode_ll` 三套核心通信内核的完整设计，并在文末交代 2026 年 V2（DeepEveryParallel）的架构演进（配合参考 [zartbot 解析](https://mp.weixin.qq.com/s/1Cz7oQbVkPMam3eoKQWz0w) 与 [Qzhangyu 源码笔记](https://www.cnblogs.com/CQzhangyu/p/18741625)）。

### 常用 CUDA 变量、修饰符与 PTX 跨设备原语

| 符号 / 原语 | 含义 |
| :--- | :--- |
| `threadIdx.x` / `blockIdx.x` | 当前线程在块内坐标 $[0, \text{blockDim.x}-1]$ / 当前块在网格内坐标 $[0, \text{gridDim.x}-1]$ |
| `channel` | DeepEP 将每两个 SM 配对为一个通信通道，偶数 SM 负责发送、奇数 SM 负责接收 |
| `__global__` / `__device__` | 声明 CPU 调用 GPU 执行的核函数 / GPU 端函数或设备变量 |
| `__shared__` / `__managed__` | 线程块内共享内存 / CPU 与 GPU 统一寻址内存 |
| `__launch_bounds__(kNumThreads, 1)` | 编译期提示每块线程数与每 SM 驻留块数，协助寄存器分配 |
| `__ldg()` | 经由只读纹理缓存读取全局显存 |
| `__syncwarp()` / `__syncthreads()` | 同步线程束内 32 线程 / 同步整个线程块内所有线程 |
| `__shfl_sync` / `__shfl_xor_sync` | 线程束内寄存器直接交换数据（零共享内存开销） |
| `__any_sync` | 线程束内满足掩码的任意线程条件为真即返回真 |

典型的线程束蝶形归约求和（无需共享内存）：

```cpp
__forceinline__ __device__ int warp_reduce_sum(int value) {
    value += __shfl_xor_sync(0xffffffff, value, 16);
    value += __shfl_xor_sync(0xffffffff, value, 8);
    value += __shfl_xor_sync(0xffffffff, value, 4);
    value += __shfl_xor_sync(0xffffffff, value, 2);
    value += __shfl_xor_sync(0xffffffff, value, 1);
    return value;
}
```

主机与设备间零拷贝计数器则通过锁页映射内存（Pinned Mapped Memory）实现，便于 CPU 侧直接轮询或读取接收计数（省去显式 `cudaMemcpy`）：

```cpp
CUDA_CHECK(cudaMallocHost(&moe_recv_counter, sizeof(int64_t), cudaHostAllocMapped));
CUDA_CHECK(cudaHostGetDevicePointer(&moe_recv_counter_mapped, const_cast<int*>(moe_recv_counter), 0));
*moe_recv_counter = -1;
```

读 `DeepEP` 的 `utils.cuh` 时最容易卡壳的是满屏内联 **PTX 内存序原语**。普通 C++ 指针读写在 GPU 上会被 L1 缓存拦截或乱序重排，跨卡 P2P（NVLink）通信必须显式控制缓存旁路与系统级可见性（`.sys` 作用域覆盖同一节点内多张 GPU 与主机）：

- **发布/获取同步（`st_release_sys_global` / `ld_acquire_sys_global`）**：对应 PTX 的 `st.release.sys.global` 与 `ld.acquire.sys.global`，确保发送方把整块 Token 数据写完后，接收方才能看到更新后的环形队列尾指针 `tail`（反之亦然），无需重量级全局屏障。
- **绕过 L1 缓存的流式读写（`ld_volatile_global` / `ld_na_relaxed`）**：轮询对端队列头指针 `head` 时用 `ld.volatile.global` 强制直读最新值；搬运大块 Token 载荷时用 `ld.relaxed.gpu.global.L1::no_allocate`（`ld_na_relaxed`），避免一次性的通信数据把宝贵的 L1 Cache 冲刷污染。
- **Hopper TMA 异步引擎（`mbarrier`）**：在 SM90（H100/H800）上，`intranode.cu` 为每个 Warp 划出共享内存缓冲与异步屏障 `tma_mbarrier`，把大块隐状态搬运卸载给硬件 TMA 引擎，释放 CUDA Core 专注索引与同步。

### `intranode` 机内 NVLink 通信完整流水线

单机 8 卡（`kNumRanks = 8`）全互联 NVLink 场景下，一次完整的 MoE 路由通信拆分为 **`notify_dispatch` $\to$ `dispatch` $\to$（专家 GEMM 计算）$\to$ `combine`**（前向完成后，`cached_notify_dispatch` / `cached_notify_combine` 可直接复用已算好的元数据，避免反向传播或 Combine 重复通信）：

**第一步：布局统计（`notify_dispatch`）**。各卡先交换路由计数矩阵：
- `per_rank_buffer[rank][i, j]`：设备 $i$ 发往设备 $j$ 的 Token 数；`per_expert_buffer[rank][i, j]`：本卡发往设备 $i$ 上专家 $j$ 的 Token 数。
- 基于前缀和汇总出三张核心表：`rank_prefix_matrix[i, j]`（设备 $0 \sim i$ 发往设备 $j$ 的 Token 前缀和，总和写入 `moe_recv_counter_mapped` 供 CPU 侧直接分配接收张量）、`moe_recv_expert_counter_mapped[j]`（本卡第 $j$ 个专家对齐后的总接收 Token 数）以及 `channel_prefix_matrix[i, j]`（本卡发往设备 $i$ 中归属通信通道 $0 \sim j$ 的前缀和，用于把任务切块喂给不同 SM）。

**第二步：SM 通道分工与无锁环形队列（`dispatch`）**。核函数通过 `__launch_bounds__(512, 1)` 将每个 SM 绑定为单个 512 线程的 Block，直接用 `sm_id = blockIdx.x` 标识物理 SM；所有 SM 按奇偶两两配对为一个 `channel`（偶数 SM 为 Sender，奇数 SM 为 Receiver），每个 Block 内的 512 线程再按机内卡数均匀拆成 8 组 Warp，每组专职对接一个目标 Rank：

```cpp
// 每 SM 驻留 1 个 512 线程的 Block，块内线程按机内 GPU 数均匀分工给各目标 rank
const auto num_sms = static_cast<int>(gridDim.x), sm_id = static_cast<int>(blockIdx.x);
const auto thread_id = static_cast<int>(threadIdx.x);
const auto num_threads_per_rank = kNumThreads / kNumRanks;
const auto num_channels = num_sms / 2;
const auto responsible_rank = thread_id / num_threads_per_rank;
```

每个 `(channel, src_rank, dst_rank)` 对在目标卡显存上独占一块固定大小的**无锁环形队列（Ring Buffer）**，包含载荷区（`channel_x_buffers`、`x_scales`、`topk_idx`、`topk_weights`、`src_idx`）与两个单调递增游标 `channel_head_idx`、`channel_tail_idx`：

1. **负数偏移握手**：Sender 刚启动时，先将本通道负责的 Token 区间起止偏移编码为 **`-value - 1`** 写入目标卡的 `start_offset` / `end_offset`（用严格负数来区分“缓冲区初始值 `0`”和“本通道确实要发 `0` 个 Token”）。
2. **流控与分块 P2P 推送**：Sender 按 chunk 遍历自己分到的 Token，写前先用 `cached_tail - ld_volatile_global(head)` 检查对端环形队列剩余槽位是否够放当前 chunk；若对端还没消费完则自旋等待（带 `clock64()` 超时保护，超时触发 `trap()` 防死锁）。有空位后，Warp 内线程以 `int4`（16 字节对齐）向量化（或 SM90 TMA）经 NVLink 直接写入目标卡显存，随后调用 `st_release_sys_global` 原子推进 `tail`。
3. **Receiver 落盘与槽位回收**：目标卡上对应的奇数 SM 持续 `ld_acquire_sys_global` 轮询各源卡写过来的 `tail`，一有新 chunk 到达就按 `rank_prefix_matrix` + 通道偏移将其拷贝进最终连续的 `recv_x` 输出张量，并顺手记录源位置索引 `recv_src_idx`（给后面的 `combine` 指路），拷贝完推进 `head` 释放环形队列槽位。

**第三步：反向归约（`combine`）**。专家计算完成后，`combine` 沿同一套 `channel` 与环形队列逆向运行：持有专家结果的卡作为 Sender，按之前记下的源卡与 Token 槽位把输出发回原卡；原卡的 Receiver 收到来自 Top-$k$ 个不同专家（可能分布在不同卡上）的片段后，在寄存器中以 `float` 累加器按 `topk_weights` 加权求和并写回最终输出。整个过程把“跨卡传输”和“多专家加权归约”融合进同一个内核，省掉一次中间显存读写。

### `internode` 跨机高吞吐与 `internode_ll` 低延迟双内核

走出单机 8 卡，集群拓扑呈现强烈的不对称性：**机内 NVLink 带宽（~900 GB/s）远高于单卡跨机 RDMA 带宽（~50 GB/s）**。DeepEP V1 针对“训练 / Prefill（吞吐优先）”与“Decode（延迟优先）”两种截然不同的负载，编写了两套完全不同的跨机内核：

**高吞吐内核（`internode.cu`：RDMA $\to$ NVLink 两级转发）**。如果一个 Token 选中的 Top-$k$ 专家里有 3 个都落在远端某台机器的不同卡上，朴素做法会通过昂贵的 RDMA 往那台机器发 3 份一模一样的数据。`internode.cu` 彻底避免了这种浪费：它把每个 Block 内的 Warp 细分为不同专职角色——**`kRDMASender` 负责将去重后的 Token 经 RDMA 只发 1 份到目标节点的同号卡**（例如 0 号卡发给远端 0 号卡），目标节点同号卡上的 **`kRDMAAndNVLForwarder` 收到后再走高速 NVLink 扇出广播给本机内真正需要该 Token 的若干张卡**（反向 `combine` 则先在目标机内用 NVLink 做局部加权归约，再经 RDMA 发回 1 份汇总结果）。

这一硬件拓扑优化还直接反哺了模型算法设计：DeepSeek-V3 的路由器特意加入 **Node-Limited Routing**（每个 Token 最多路由到 $M = 4$ 个节点），确保每份跨机 RDMA 流量都能被机内 NVLink 的约 $3\sim 4\times$ 带宽优势完全消化，从而做到跨机通信几乎不成为瓶颈。

**低延迟内核（`internode_ll.cu`：纯 RDMA IBGDA + 零 SM 占用 Hook）**。到了 Decode 阶段，每步 Batch 很小，两级转发的握手延迟反而成了累赘，因此 `internode_ll.cu` 走了一条极端激进的直连路线：

- **GPU 直驱网卡（IBGDA）**：借助 NVSHMEM 的 IBGDA（InfiniBand GPU Direct Async），GPU 里的每个 Warp 直接向网卡的 Queue Pair（QP）写 WQE 并敲响 Doorbell 寄存器发起纯 RDMA 单边写入，彻底绕开 CPU 代理线程，将微秒级通信延迟压至硬件极限。
- **在线 FP8 量化打包**：`dispatch` 发送端在搬运 `bfloat16` 隐状态进 RDMA 缓冲的同一瞬间，就在 Warp 内以每 128 通道为一组（支持 `UE8M0` 缩放因子）顺手压成 FP8 发送，直接将跨机 RDMA 载荷体积砍半。
- **双阶段异步 Hook（零 SM 重叠）**：传统计算通信重叠往往要常驻 10–20 个 SM 专门做通信，白白浪费矩阵算力。`internode_ll.cu` 把 `dispatch` / `combine` 拆成 `LOW_LATENCY_SEND_PHASE`（发射完 RDMA 请求就立刻退出内核，**释放全部 100% SM**）与 `LOW_LATENCY_RECV` 两个阶段——趁着 RDMA 报文在网络交换机里飞行的几十微秒，GPU 满血去跑**另一个微批（Micro-batch）的 Attention 或 MoE GEMM**，算完再触发一个极轻量的 Hook 回调检查接收计数器并回收数据，实现真正意义上的 **Zero-SM Overlap**。

### 2026 演进补记：从 DeepEP V1 到 V2（DeepEveryParallel）

上述 V1 源码堪称 2025 年 GPU 通信工程的教科书；而到了 2026 年，[DeepEP](https://github.com/deepseek-ai/DeepEP) 已迭代至 **V2.6**，项目定位正式从单一的 MoE 专家并行扩展为 **DeepEveryParallel**，底层也发生了几次关键重构：

- **告别 NVSHMEM，全面切换至 NCCL Gin + DeepJIT**：V2 彻底移除了维护与部署门槛较高的 NVSHMEM 依赖，改为直接复用标准 NCCL 的轻量设备端通信接口 **NCCL Gin（GPU-Initiated Networking）**，并把所有通信核函数交由 [DeepJIT](https://github.com/deepseek-ai/DeepJIT) 在运行时按当前 GPU 架构即时编译。
- **接口统一与解析式自动配参**：原本割裂的高吞吐 / 低延迟 API 统一收口进 `EPBuffer`，所需的 SM 数量与 QP 数量改为解析公式直接估算，不再需要人工跑 auto-tuning；同时提供原生适配分组专家矩阵乘的展开布局（Zero-padding Expanded Layout）。
- **动态冗余专家支持与全并行拓展**：V2.5/V2.6 新增了面向动态负载均衡的 `lb_prefetch_weights`（在专家计算前经 NVLink 预取热门冗余专家权重与量化尺度）与 `lb_reduce_grads`（反向传播把冗余副本的 FP32 梯度归约回原专家），并将通信原语进一步延伸到 `EngramBuffer`（跨机远程内存查表）、`PPBuffer`（流水线点对点）与 `BucketBuffer`（CP 环形收发与 DP 集合通信）。
