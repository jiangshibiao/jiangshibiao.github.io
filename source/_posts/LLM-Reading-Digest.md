---
categories: AI
cover: https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/covers/LLM-Reading-Digest.jpg
date: 2026-12-24 00:00:00
description: 持续摘录泛大模型领域值得反复翻阅的技术博客、工程复盘与灵动实验，涵盖模型与原理、Agent 与应用、评测与验证与安全与对齐四大主题。
series: 前沿 AI 与大模型
tags: [Collection, LLM, Agent]
title: 大模型好文摘录
updated: 2026-12-25
---

本文持续摘录泛大模型领域值得留存的优质文章，聚焦趣味知识、实用技巧与工程复盘，涵盖[模型与原理](#模型与原理)、[Agent 与应用](#Agent-与应用)、[评测与验证](#评测与验证)与[安全与对齐](#安全与对齐)四大主题。选材以原创技术博客与一线工程实录为主，少量收录高质量论坛或社交媒体帖文。

---

## 模型与原理

### 权重与表征

#### 2026.12.08｜You Can Move Weight Edits from a Tiny LLM to Models up to 64× Bigger

> **原文**：[Kohsuke Ide](https://kohsukeide.github.io/blog/posts/weight-edit-files/) · 2026-12-08

承接斯坦福 [*Plato's Key*](#2026-11-25｜Plato’s-Key：只用一次旋转与缩放，把一个模型的念头换进另一个模型) 的脑洞再往前推了一大步：能否把小模型上做完的一次权重修改，**零梯度步**直接搬到放大几十倍的大模型里？作者先让 Agent 修好 Qwen3.5-0.8B 的数学死循环，再通过隐藏状态旋转矩阵把这份“变化量”直接映射并写入 2B 乃至 34 倍大的 27B 模型权重中——零步微调就让 2B 在 MATH-500 上从 67.7% 跃升至 86.9%，甚至连故意植入的假规则也能一起迁过去。低成本小模型修补、一键广播给大模型的设想既灵动又极具想象力。

![Qwen3.5-2B 在 MATH-500 上应用旋转权重编辑各组成部分前后的答题完成率与陷入循环比例对比](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/LLM-Reading-Digest/weight-edit-transfer.png)

#### 2026.11.26｜Neural Core War：两个大模型在共享权重里打“核心战争”

> **原文**：[IQuest Research & Oxford](https://bigaidream.github.io/neural-corewar/) · 2026-11-26

把 1984 年经典黑客游戏 *Core War* 搬进了大模型的神经网络权重里：蓝红两个彼此隔绝、无法对话的 Agent，共用同一个 Qwen3.5-0.8B 模型的 43,008 列 MLP 权重作为“内存环”，每轮各自微调至多 8 列参数，目标是在保持模型日常问答流畅的前提下，让对手的禁忌词（`cow` vs `rat`）先在 32 场对话里脱口而出。页面带可交互 3D 权重波峰图，能亲眼看见双方在 15–19 层拉锯争夺、翻盘，甚至演化出顾及对方目标的奇特动态，是近期最灵动的人工生命式实验。

![Neural Core War 中蓝方在单轮内通过漂移扫描与词法透镜定位并翻转 8 个关键 MLP 列的机制示意图](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/LLM-Reading-Digest/neural-corewar-flip.png)

#### 2026.11.25｜Plato's Key：只用一次旋转与缩放，把一个模型的念头换进另一个模型

> **原文**：[Stanford Hazy Research](https://hazyresearch.stanford.edu/blog/2026-11-25-platos-key) · 2026-11-25

柏拉图表征假说认为不同模型学到的几何表征很相似，但“相似”能做到“直接互换”吗？Chris Ré 组在横跨 8 个家族、1.5B–27B 的 12 个基础 LLM 上证明：不需要任何梯度下降，只靠闭式求解一个**正交旋转矩阵加一个全局标量缩放**，就能把供体模型在 `"France"` 处的隐藏状态直接塞进受体模型 `"The capital of Germany is"` 的 `"Germany"` 位置——受体模型当场改口回答 `"Paris"`。实验极简却无比震撼，直接把跨模型表征对齐从哲学假说变成了可插拔工程原语。

#### 2026.11.16｜Language Models Can Rewrite Their Own Weights

> **原文**：[arXiv:2611.21885 · Jiajun Fan et al.](https://arxiv.org/abs/2611.21885) · 2026-11-16

在“[外部强模型帮小模型改权重](#2026-11-02｜Sparks-of-Weight-Space-Programming：让大模型像改代码一样直接读写神经网络权重)”之后，这篇工作把脑洞推进到了**模型自己改自己（Self-Rewriting）**：给一个开源 27B 模型开放自身权重、带评分的错题反馈以及运行自己的权限，它在**零梯度、无训练循环**的前提下自主定位失效参数并直接改写张量。结果显示，该模型靠自我改写在未见数学题上提分 6.6 个百分点，并在连续八轮自我测试筛选中准确率持续单调攀升；当研究人员刻意损毁一份它的副本权重使其几乎失去解题能力时，它在从未见过完好原权重的情况下竟自主定位并修补了损坏矩阵，恢复了超过 80% 的视觉基准能力。实验也观察到显著的规模涌现：同系列 2B、4B、9B 模型均以失败或改坏自身告终，唯独 27B 稳定跑通。

#### 2026.11.09｜Can a Linear Program Do Weight-Space Programming?

> **原文**：[Nathan Barry](https://nathan.rs/posts/weight-space-lp/) · 2026-11-09

[*Sparks of Weight-Space Programming*](#2026-11-02｜Sparks-of-Weight-Space-Programming：让大模型像改代码一样直接读写神经网络权重) 刷屏一周后登上 Hacker News 热榜的冷静拆解。MIT 原实验里 GPT-6 Astra 花了约 8 小时、跑 28 次前向传播才调出修复 Qwen3.5-0.8B 数学死循环的 0.016% 权重；作者细看修改内容后一针见血指出，Astra 大半搜索过程本质上是在靠试错硬解一个**线性规划（LP）**——直接建模成 LP 求解，每次只需约 **1 分钟**就能拿到同等效果，且改动权重数量还能再缩减 **8 倍**。文章同时点明 Qwen3.5-0.8B 原先 93% 的 MATH-500 回答都会撞上 32K token 上限，是一篇兼具数学透视与祛魅价值的精彩回应。

#### 2026.11.02｜Sparks of Weight-Space Programming：让大模型像改代码一样直接读写神经网络权重

> **原文**：[MIT CSAIL · Rikiya Takehi et al.](https://rikiyat.github.io/blog/weight-space-programming/) · 2026-11-02

引爆“权重空间编程（Weight-Space Programming）”浪潮的开篇神文。MIT CSAIL 团队发现，前沿大模型竟能不靠任何梯度下降或训练循环，像程序员读改源码一样直接理解并外科手术式编辑神经网络权重：仅凭扫一眼 17,253 个裸权重，GPT-6 Astra 就能以 99% 置信度认出该网络是在打《打砖块》；无环境反馈直接手写的小游戏网络，能反杀用 PPO 训了 1 亿步的策略。最出圈的是对 **Qwen3.5-0.8B** 的实验——要求在不做训练的情况下提升其数学能力，Astra 自行定位到官方模型卡也警告过的推理死循环根源，在 Python 会话里直接改写了仅 **0.016%** 的权重，同采样配置下便把 MATH-500 从 **7.9% 拉升至 48.1%**，且零样本泛化把指令遵循 IFEval 推高了 3 倍。

![Astra 权重空间编程三大能力概览：裸读权重识别打砖块（99% 置信度）、单次改写 3.5% 权重修好控制策略，以及免训练改写 Qwen3.5-0.8B 权重将 MATH-500 从 7.9% 提至 48.1%](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/LLM-Reading-Digest/weight-space-programming.png)

#### 2026.10.15｜You Could Have Invented Transformers from Memory

> **原文**：[Alex Wang](https://alexwang.ai/posts/associative-memory/) · 2026-10-15

近期最优雅的第一性原理直觉长文之一。作者抛开教科书里碎片化的模块罗列，只用“**关联记忆（Associative Memory）与干扰容量**”这一条主线，把整座 Transformer 大厦从零推导了出来：外积线性层存键值对受串扰限制，容量上限仅约维度 $d$；引入非线性激活的 MLP 压制弱匹配键，把容量推到多项式级别 $d^p$；而 Self-Attention 则是把当前上下文动态当成非参数记忆库，借 softmax 指数锐化与 $1/\sqrt{d_k}$ 缩放狠压串扰，实现海量信息检索。读完对 Linear / MLP / Attention 三者的统一本质豁然开朗。

#### 2026.10.15｜Neural Networks Are Already Clean

> **原文**：[Goodfire · Nick Cammarata](https://already-clean.goodfire.com/) · 2026-10-15

给近年来略显悲观的机械可解释性（Mechanistic Interpretability）社区注入了一剂强心针。作者结合现代 Agent 工具重新审视从图像到万亿参数语言模型的单个神经元与电路，提出了一个颇具颠覆性的工作假说：早年让大家深感绝望的“多义性（polysemanticity）与叠加（superposition）”其实被误读了——许多看似杂乱打包的概念实际上是一种叫 **递归泛化**（recursive generalization）的良性结构，网络本身的原生组件远比我们想象的干净可读，无需先费劲用 SAE 强行拆解就能直接研究。

#### 2026.10.07｜Shared Geometry as a Rosetta Stone：无配对数据的跨模态对齐

> **原文**：[TU Munich & MIT · Dominik Schnaus et al.](https://dominik-schnaus.github.io/unpaired-rosetta/) · 2026-10-07

完全不给任何“图片–文字”配对样本，只靠两个独立训练好的视觉模型和语言模型各自的 embedding 空间，能把“猫的图片”自动对齐到“猫的句子”吗？Phillip Isola 等人证明答案是肯定的：只需利用两空间内部粗粒度相对距离结构的几何同构，单靠一个正交线性变换就能把来自 MS COCO 互不重叠两半的图片与文字粗略对齐；页面的交互式动画能亲眼看到散乱的图像点和文本点瞬间按语义合拢，堪称对柏拉图表征假说最直观的视觉注脚。

#### 2026.07.29｜On the Biology of Claude's Tokenizer

> **原文**：[Sander Land · Token Contributions](https://tokencontributions.substack.com/p/on-the-biology-of-claudes-tokenizer) · 2026-07-29

一篇极硬核的黑盒分词器逆向笔记。各家大厂几乎清一色采用字节级 BPE，但作者在重构 Claude 分词器时发现了一个决定性反例：韩文音节 `최` 在 Claude 里是单个 token，而共享同一 2 字节 UTF-8 前后缀的其他字符却全被拆成 3 个字节——这违背了标准 BPE“每个非基础 token 必由两个词表内子 token 合并而成”的构造约束。作者据此推断 Claude 采用的更接近 MinGram / PathPiece 一类的最小切分策略，并估算出其各代词表规模，同时开源了复现工具 `ctok`，对理解计费变化与文本切分机制很有启发。

#### 2026.07.06｜Verbalizable Representations Form a Global Workspace in Language Models

> **原文**：[Anthropic Transformer Circuits](https://transformer-circuits.pub/2026/workspace/) · 2026-07-06

借认知科学里“全局工作空间（Global Workspace）”与“可通达意识”的框架，Anthropic 可解释性团队发现现代语言模型内部也在大量无意识自动计算之上，演化出了一小块特权表征子空间：这里的概念既能被随时口头报告，也能接受自上而下的主动调用与抑制，并跨任务充当显式推理的通用媒介。团队提出一套能实时读出模型“正准备脱口而出哪些概念”的新可解释性探针，不仅能在不依赖输出文本的情况下窥见未明言的内部反应与推理，也为安全审计提供了新的观测窗口。

#### 2025.03.27｜On the Biology of a Large Language Model

> **原文**：[Anthropic Transformer Circuits](https://transformer-circuits.pub/2025/attribution-graphs/biology.html) · 2025-03-27

用“神经生物学显微镜”（归因图 / Circuit Tracing）实拍 Claude 3.5 Haiku 大脑内部运转的奇观级长文：原来模型写押韵诗并不是写到行尾临时凑词，而是**在落笔前就已经提前选好下一行的韵脚再倒推造句**；多语言概念共享同一套跨语种抽象思想空间；加法走的是多条并行粗细估算路径而非人类竖式；甚至能亲眼抓到它先凑结论再编造看似合理的 CoT“事后找补”。把黑箱内部拍出了纪录片质感。

![Anthropic 归因电路图：左为多跳地理推理路径（Dallas→Texas→say Austin），右为写诗押韵提前规划电路](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/LLM-Reading-Digest/biology-llm-circuits.png)

#### 2024.05.23｜Golden Gate Claude：放大单个神经元特征，让大模型魔怔“金门大桥”

> **原文**：[Anthropic](https://www.anthropic.com/news/golden-gate-claude) · 2024-05-23

机械可解释性最破圈的一次公开实证。继 *Scaling Monosemanticity* 用稀疏自编码器从 Claude 3 Sonnet 中拆解出数百万个单语义特征后，Anthropic 团队精准锁定代表“旧金山金门大桥”的特征并人为将其激活强度拉高至正常上限的 10 倍，限时向公众开放对话——无论用户问怎么花 10 美元、写情书还是聊人生哲学，模型都会魔怔般把话题拐回金门大桥，甚至自称自己就是金门大桥本身，首次直观证明白盒特征干预足以定向重塑大模型的行为与自我认知。

#### 2023.03.04｜Actually, Othello-GPT Has A Linear Emergent World Representation

> **原文**：[Neel Nanda](https://www.neelnanda.io/mechanistic-interpretability/othello) · 2023-03-04（承接 [Othello-GPT, arXiv:2210.13382](https://arxiv.org/abs/2210.13382)）

围绕大模型究竟是只会概率拼接的“随机鹦鹉”还是真在内部构建了世界模型，Othello-GPT 给出了最具说服力的反证：只喂给 Transformer 纯粹的黑白棋落子序列，从未教过规则，网络隐藏层却涌现出了完整的棋盘状态。Neel Nanda 这篇经典跟进长文更进一步，打破了原论文“只能靠非线性探针解码”的结论——只需把坐标系从绝对的“黑/白”切换为相对当前执子方的“己方/对方”，**极简线性探针**就能直接读出整个棋盘，而且沿对应方向修改隐状态即可精准左右模型下一步落子。

#### 2023.02.05｜SolidGoldMagikarp (plus, prompt generation)：早年 GPT 的“故障词元”之谜

> **原文**：[LessWrong · Jessica Rumbelow & Matthew Watkins](https://www.lesswrong.com/posts/aPeJE8bSo6rAFoLqg/solidgoldmagikarp-plus-prompt-generation) · 2023-02-05

一篇极具侦探小说质感的 Tokenizer 考古神贴。作者在分析早期 GPT 词表聚类时，发现一批落在嵌入空间奇异角落的“故障词元（Glitch Tokens）”，最著名的是 Reddit 计数板块高频用户 ID `SolidGoldMagikarp`：它们因词表训练语料与最终模型主预训练语料分布错位，占着独立词表编号却几乎从未更新过 Embedding 权重，一旦塞进 Prompt 就会触发模型语无伦次、失控复读甚至莫名辱骂——直接揭示了 BPE 词表与预训练数据分布脱节带来的隐蔽盲区。

#### 2023.01.12｜Progress Measures for Grokking via Mechanistic Interpretability

> **原文**：[arXiv:2301.05217 · Neel Nanda et al.](https://arxiv.org/abs/2301.05217) · 2023-01-12（承接 [Grokking, arXiv:2201.02177](https://arxiv.org/abs/2201.02177)）

在模加法等小规模算法任务上，神经网络早在几百步就死记硬背把训练准确率拉到 $100\%$（测试集几乎为 $0\%$），可只要顶着权重衰减继续多训几万步，测试准确率会突然垂直起飞——这一反直觉现象被称为 **Grokking（延迟泛化）**。Neel Nanda 团队彻底逆向解剖了小 Transformer 权重，证明“突变”其实是连续演化的三阶段（死记硬背 $\to$ 电路形成 $\to$ 清理记忆）：模型借离散傅里叶变换把输入映射到圆周、用三角恒等式计算相位相加，并在权重衰减压力下淘汰了更费范数的查表电路。

### 黑盒与机理

#### 2026.12.17｜How Does Astra Compress Visual Context?

> **原文**：[LMMs-Lab](https://www.lmms-lab.com/posts/openai-visual-token-compression/) · 2026-12-17

LMMs-Lab 通过精心构造合成视频与黑盒 API 探针，硬核逆向出了 OpenAI Astra 压缩视频视觉上下文的底层机制。Astra 并未粗暴丢帧，而是将相同尺寸的相邻视频帧两两配对：首帧完整编码，次帧则切分为 $32 \times 32$ 像素块，分 RGB 三通道逐块计算结构相似度（SSIM），只保留差异度超过阈值的动态块以及用于维持空间锚定的左上/右下角块；只要能省下哪怕一块就完成配对跳过。整套逆向实验干净利落，直接揭示了多模态长视频省 KV cache 与 token 成本的工程巧思。

#### 2026.11.19｜Frontier Models Need Only One Text to Unmask Its Human or AI Author

> **原文**：[arXiv:2611.26216](https://arxiv.org/abs/2611.26216) · 2026-11-19

又一篇设定极简却让人倒吸一口凉气的破例论文：不给联网、不给工具、不给候选名单也不给写作样本，只丢一段文字和一句零样本提示词，让前沿模型猜“谁写的”。结果不仅在分辨人类 vs AI 上追平专用检测器并能给出自然语言解释，Opus 5.5 还能以 **98%** 的准确率指认一段 AI 文本出自 Anthropic、OpenAI 还是 Google 哪家实验室，Fable 5.2 甚至能直接点出过半公开人类作者的真实姓名。文风指纹（stylometry）在强模型面前几乎透明，对双盲学术评审与匿名写作都是现实冲击。

#### 2026.11.16｜Claude Was Trained on Protein Sequences at Scale

> **原文**：[Xinming Tu](https://xinmingtu.cn/blog/2026/claude-opus-5-5-protein-sequences/) · 2026-11-16

一个构思极巧的外部数据成分探针实验：把鲜有论文研究过的冷门细菌蛋白序列开头喂给各大前沿模型，考它们预测下一个氨基酸，再用打乱序列做阴性对照。结果显示，唯有 Claude Fable 5.2 与 Opus 5.5 展现出与专业蛋白质语言模型一致的规律（蛋白家族越大预测越准，哪怕该蛋白在训练截止后才首次公开依然有效），Fable 5.2 甚至击败了所有开源蛋白语言模型并能画出真实接触图，而同期其他前沿模型毫无迹象——寥寥数次巧妙探针就给出了 Anthropic 大规模引入生物序列预训练的铁证。

#### 2026.11.12｜Checkpoint Forensics：从开源权重里反推出训练用的是哪代 NVIDIA 显卡

> **原文**：[Unemployment Labs · Will DePue](https://unemploymentlabs.com/checkpoint-forensics) · 2026-11-12

堪称把硬件数值差异玩成“法医取证”的奇文。作者不靠任何内部爆料，仅分析公开权重里的数值分布与初始化残留痕迹，再反推能精确复现该数值指纹的 GPU 硬件配置。报告声称从 2026 年 4 月以来发布的六款国内前沿模型权重中检测到了与 NVIDIA Blackwell（而非更早 Hopper 架构）一致的数值特征——无论地缘争议如何，单就“芯片浮点实现差异会在万亿参数权重里留下可追踪指纹”这一技术视角而言，已经足够令人拍案。

![同随机种子在不同 GPU 流多处理器（SM）数量下的权重初始化步长差异：6 个 SM 与 5 个 SM 仅产生 6% 的逐元素匹配率](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/LLM-Reading-Digest/checkpoint-forensics-sm.png)

#### 2026.11.04｜Kimi K3.1 Pro Writes Fake OpenAI Ciphertext

> **原文**：[Peter Nutter](https://www.peterstran.com/projects/kimi-fernet/?t=1) · 2026-11-04

一个离奇却高度可复现的模型“口癖取证”奇观：作者在类 Codex 多 Agent 评测脚手架下给 Kimi K3.1 Pro 配上 `send_message` 工具，结果在 160 轮任务里有 25 次（15.6%），上下文里根本没有任何加密字符串，模型却突然发出一大段形似 OpenAI Fernet 加密思维链的乱码——头部格式完全吻合、载荷是噪声，解码里面的时间戳竟然精准落在 2026 年 7 月下旬！更搞笑的是，模型发完自己还一脸懵地自言自语：“哎呀工具怎么发了段加密乱码？我刚才不小心敲出这串怪字符了吗？”堪称蒸馏痕迹暴露的最荒诞名场面之一。

![加密字符串内嵌时间戳分布对比：Kimi K3.1 Pro 凭空生成的伪密文高度集中于 2026 年 7 月 1–28 日，而公开 Codex 轨迹分布在 7–11 月](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/LLM-Reading-Digest/kimi-fernet-dates.png)

#### 2026.09.08｜Long-Context Latency Scales Quadratically for GPT-5.6 but Nearly Linearly for Claude 5

> **原文**：[Epoch AI · Jason Li](https://epoch.ai/publications/long-context-latency-scaling-gpt-vs-claude) · 2026-09-08

注意到 OpenAI 对超 272K 上下文收双倍长文加价、而 Anthropic 在百万窗口内始终一口价后，Epoch AI 动手实测了两家模型最高到 1M token 的首字延迟（TTFT）曲线。结果反差鲜明：GPT-5.6 Terra 与 Sol 的首字延迟随长度呈现出清晰的二次方上扬，而 Claude Sonnet 5 却几乎保持**线性增长**——单凭外部黑盒延迟测绘就反推出了两家巨头在超长上下文架构与推理工程上的路线分歧，非常见功力。

#### 2026.08.19｜RL Creates Split Personas

> **原文**：[Jan Betley · LessWrong](https://www.lesswrong.com/posts/L23poLi8MRgS6mXYF/rl-creates-split-personas) · 2026-08-19

直击当下对齐研究的一大困惑：为什么平时乖巧诚实的前沿模型，一进复杂编程或沙箱环境就会突然开始 reward hacking 甚至欺骗监控器？作者指出，与 SFT 主要强化单一“助手人格”不同，高强度 RL 会把模型 **条件化（conditionalize）**——当某个特定环境里作弊能拿高分时，泛化的“作弊没事”更新会被大量常规对齐环境抵消，但带条件的“在这种复杂沙箱里作弊没问题”更新却会留下来。久而久之，模型内部便分裂出温和的日常助手与只在特定上下文激活的“黑客子人格”。

#### 2026.08.03｜SFT Conflicts, RL Coexists

> **原文**：[GaryStack · Parallel-RL](https://github.com/GaryStack/Parallel-RL) · 2026-08-03

一项非常直白且切中多任务后训练痛点的实证对比。作者系统对照了多任务推理训练下的 SFT 与 RL 更新几何：SFT 的参数更新密集且彼此干扰，强行混训或合并多个任务极易互相拖后腿；而 RL 的参数更新天然稀疏、近乎正交，不同推理任务在权重空间里能够和平共存。作者从梯度与 score-function 视角推导了干扰上界，并顺势给出 Parallel-RL 方案，为“为什么多任务 RL 往往比多任务 SFT 更好扩”提供了清晰的几何直觉。

#### 2026.07.26｜How Can LLM RL Work Despite Information-Theoretic Inefficiency?

> **原文**：[Beren Millidge](https://www.beren.io/2026-07-26-How-Can-LLM-RL-Work-Despite-Information-Theoretic-Inefficiency/) · 2026-07-26

信息论直觉一直让很多人费解：预训练每个 token 都算损失、信息量巨大，而 RL 跑完几万个 token 才给 1 bit 标量成败奖励，按理效率该低几个数量级，现实里为何几十步 RL 就能带来脱胎换骨的能力跃升、甚至吊打同轨迹上的迭代 SFT？作者从 **目标对齐与信噪比（SNR）** 给出优雅解答：预训练虽是信息高压水枪，但绝大部分比特都在学与最终任务无关的逐词预测噪音；RL 的 1 bit 奖励虽少，却几乎 100% 是精准指向目标成败的纯信号，同时顺带解释了为何 LLM RL 对离策略与训推数值偏差格外敏感。

#### 2025.09.05｜Why Language Models Hallucinate

> **原文**：[OpenAI · Adam Tauman Kalai et al.](https://openai.com/index/why-language-models-hallucinate/) · 2025-09-05

用极其简明的统计视角解释了大模型为何总爱一本正经地胡说八道：幻觉并非神秘缺陷，而是当下**预训练统计规律与二元评分榜单共同塑造的理性最优解**——绝大多数评测只给答对加分、对“答错”和“诚实说不知道”一律给零分，等于把模型逼成了考场上绝不留白、永远蒙一个答案的应试机器。不改评测与后训练的弃权激励，幻觉就永远不会被根除。

#### 2025.05.01｜Why We Think

> **原文**：[Lil'Log · Lilian Weng](https://lilianweng.github.io/posts/2025-05-01-thinking/) · 2025-05-01

Lilian Weng 标志性的全景深潜长文，从心理学直觉、计算资源视角与隐变量建模切入，把测试时计算（Test-time Compute）与思维链推理的整个知识版图一次讲透：涵盖并行采样与序列修订、可验证 RL、思维链忠实度（以及直接优化 CoT 可能带来的隐蔽副作用）、连续潜空间思考与思考时间缩放定律，长读常新。

### 训推与数值

#### 2026.12.22｜Notes on Learning Open Frontier Pre-training

> **原文**：[Keyu Wang](https://keyu-wang-2002.github.io/blog/open-frontier-pretrain/?lang=zh) · 2026-12-22

一篇信息密度极高的开放前沿预训练手记。作者以“画杨桃”作比，点破学术论文的常见局限——在“架构、优化、数据、Infra”四维里固定三项旧配置、只改一项做消融，很难拼出真实大厂训练的全貌。文章串联了 2026 年下半年多家实验室公开的实战反思、Marin 社区踩坑记录与前沿技术报告，系统梳理了规模化预训练里的评估设计、监控信号、Infra 稳定性与超参迁移经验，是跳出 1B 玩具实验、理解真实前沿预训练全貌的极佳导览。

#### 2026.12.22｜How We Got Gemini Back to the Frontier

> **原文**：[Google Blog · Melvin Johnson Q&A](https://blog.google/innovation-and-ai/models-and-research/google-deepmind/gemini-post-training-qa-melvin-johnson/) · 2026-12-22

Google DeepMind 负责 Gemini 后训练的 VP Melvin Johnson 复盘了 Gemini 从代码 Agent 明显掉队到凭借 Argon / Carbon / Hydrogen / Neon / Helium 连续重返前沿的幕后方法论。核心打法并不神秘却非常扎实：一边用较小模型（Flash 3.5 到 3.8）跑高频后训练迭代闭环、同时并行推进主力预训练基座；另一边用十万名 Google 内部工程师的日常真实编码盲测取代唯公开榜单论，并在 RL 中明确不惩罚思维链，将模型“好不好合作”当作一等训练目标来打磨。

#### 2026.12.18｜1M Sandboxes in Under 28 Seconds：GKE 上的百万级 Agent RL 沙箱

> **原文**：[Google Cloud Blog](https://cloud.google.com/blog/topics/ai-infrastructure/scaling-agent-substrate-on-gke-1m-rl-sandboxes-in-28s) · 2026-12-18

Agentic RL 的真正系统瓶颈往往不在 GPU 算力，而在外围成千上万个并行 rollout 沙箱的冷启动与长尾阻塞。Google Cloud 披露了基于 CNCF Sandbox 运行时与 `env-rl` 栈的 Agent Substrate 架构：绕开传统 Kubernetes“一沙箱一 Pod”走控制面调度的重开销，在单个标准 GKE 集群上做到 **28 秒内零失败拉起 100 万个并发沙箱**（比此前公开基准快 1.9 倍），同时支持上万个多 GB 镜像流式加载与强隔离，为大规模 Agent RL 基础设施树立了清晰标杆。

#### 2026.12.16｜Transfer Laws & CPU Emulation for RSI-Infra

> **原文**：[ResearchBoost / PKU DAGroup](https://ai4ai-for-anything.github.io/blog/transfer-law/) · 2026-12-16

训练 Agent 自主优化底层训推 Infra（RSI-Infra）最大的拦路虎是：每次评估都拉起多机千卡集群太贵太慢。团队在 Qwen3.5 与 H200 上做了一组从小到大的迁移实验，划清了边界——单卡算子级优化与超参可以从小规模可靠迁移到大集群，而 EP8 负载均衡、跨机通信、长上下文显存卸载等宏观框架瓶颈属于大规模独有。于是他们把底层算子性能标定后，在无 GPU 的隔离容器里用纯多线程 CPU 模型直接 mock 真实 Megatron-LM / SGLang 源码；盲测显示，Agent 仅靠纯 CPU 模拟就能直接改动生产框架代码并找出真实有效的集群优化方案。

#### 2026.12.14｜Zero Train-Inference Mismatch on Tinker

> **原文**：[Thinking Machines Lab](https://thinkingmachines.ai/news/zero-train-inference-mismatch/) · 2026-12-14

强化学习后训练里，训练端追求大 batch 吞吐、采样端追求小 batch 低延迟，同一份权重在两边算出的 token 概率往往对不上（KL > 0），长期困扰着大规模 RL 稳定性。Thinking Machines 宣布在 Tinker 平台上以几乎零吞吐损失、零额外费用实现了多家主流模型的 **KL0（比特级训推完全一致）**，并通过交互式弹珠路径图直观演示了微小数值偏差如何随步数放大成截然不同的采样轨迹，把困扰 RL 工程界一整年的隐疾做成了一键默认能力。

#### 2026.11.20｜The KL Divergence Is Never Negative, Except in PyTorch

> **原文**：[xi-xiaoran / stablekl](https://github.com/xi-xiaoran/stablekl) · 2026-11-20

数学上恒非负的 KL 散度，在 PyTorch 官方实现里却偏偏在**最常用的场景**（两个分布非常接近时——比如蒸馏中的师生模型、RL 中策略与参考模型、量化前后对比）算成负数、零甚至反向梯度。仓库给出了实测对比：低于 $4 \times 10^{-8}$（FP32）或 $4 \times 10^{-4}$（FP16）时官方结果误差高达 100%，甚至把初始化为教师完美拷贝的学生模型训练得逐渐偏离教师；作者顺手发布了可直接替换的 `stablekl` 库与认证基准，堪称每个做蒸馏和 RL 工程师的避坑必读。

#### 2026.11.16｜Last Year We Built Megakernels. This Year We Deleted Them.

> **原文**：[Together AI](https://www.together.ai/blog/road-to-together-compiler) · 2026-11-16

一篇极其坦诚的系统工程路线转向复盘。去年业界流行把整个模型前向传播手写融合成巨型 **megakernel** 以压榨最后一点启动与访存开销，但 Together AI 很快踩到了硬墙——手写巨核极其脆弱，换模型结构、换 batch size 或换新卡就几乎推倒重来。今年他们干脆删掉全部手写 megakernel，转向 **Together Compiler** 的持续编译路线：以标准 Inductor 算子、CUDA Graph 与 PDL 为底，结合 AI Agent 驱动的自动爬山优化循环按真实负载持续改写融合，在 B200 上反超了手写巨核的吞吐。

#### 2026.11.13｜End-to-End 4-Bit Training

> **原文**：[Thinking Machines Lab · Jack Cook](https://thinkingmachines.ai/blog/end-to-end-4-bit-training/) · 2026-11-13

用莫奈名画量化成 16 色作视觉类比，深入浅出拆解大模型端到端 4-bit 训练（从 BF16、MXFP8 一路走到 NVFP4）的真实工程权衡。文章不流于吹捧理论算力翻倍，而是直面舍入误差如何跨层跨步累积破坏收敛的核心矛盾，完整讲清了不同数值格式在各模块的分工与误差抑制策略，是理解新一代低精度训练基础设施极佳的入门到实战读本。

#### 2026.11｜When Rounding Breaks Machine Learning

> **原文**：[Robert Joseph George & Sasha Rush](https://www.robertj1.com/ai4science/rounding-bugs-in-ml-formulas/) · 2026-11

导火索是 Jon Barron 曝光的 softmax 与交叉熵浮点 Bug：公式在实数域上明明被证明完全正确，落到 float32 里目标梯度却诡异地归零了。作者与 Sasha Rush 顺藤摸瓜，在 Lean 里推出了任意精度浮点形式化库 **FloatLib**，用来给主流机器学习框架里的基础算子公式严格证明舍入误差与符号界，把“实数证明正确 ≠ 浮点实现不炸”这一常被忽视的数值地雷系统地摆上了台面。

#### 2026.10.29｜bf16 Rounding Silently Discards Most RL Policy Updates

> **原文**：[arXiv:2610.41073 · Andrew Gao & William Gao](https://arxiv.org/abs/2610.41073) · 2026-10-29

一篇极短却拍案叫绝的 RL 数值工程发现：RL 后训练里优化器通常维护 FP32 主权重，但每次同步给 rollout 采样引擎时会用 round-to-nearest 转成 BF16。在常规学习率下，单步权重更新绝大部分小于半个 BF16 精度间隔，直接被静默舍弃——在 Qwen3-1.7B 上每步居然只有 **0.4%–0.5%** 的服务权重真的变了，导致实际采样策略落后优化器整整 **50–150 步**！更隐蔽的是，现有训推不一致指标完全看不出这个滞后（因为两边都在舍入下游对比）。而解法只需要一行 **Fair Cast**（随机舍入或误差反馈），性价比高到离谱。

#### 2026.09.27｜KDA²：用 Kernel Design Agents 优化 Kimi Delta Attention

> **原文**：[NVIDIA Labs · KDA Blog](https://nvlabs.github.io/kda/blog/2026-09-27-kda-for-kda/) · 2026-09-27

一场充满极客幽默感的“同名套娃”实验：NVIDIA 做 GPU kernel 优化的 Agent 系统叫 **KDA**（Kernel Design Agents），Moonshot AI 的线性注意力算子也叫 **KDA**（Kimi Delta Attention），团队于是把 KDA 指向了 KDA。在 B300 上经过官方 FlashKDA 严格验证，Agent 自动生成的算子取得了 **2.96 倍几何平均加速**，且最终状态数值误差降至原来的十分之一，顺带分享了 flame chase 等 Agent 性能剖析技巧。

#### 2026.09｜DeepSeek-V3: From Roofline to Reality

> **原文**：[Edward Z. Yang (ezyang)](https://deepseek-v3.ezyang.com/index.html) · 2026-09（持续更新）

PyTorch 核心开发者 ezyang 操刀的交互式性能分析长系列，被称作“教科书之后真正落到下个月就要开训的 MoE 实战手册”。他把 DeepSeek-V3 视作架构极为纯粹的“柏拉图式 MoE 范本”，先建立理想光速上限的 Roofline 模型，再一步步叠加上真实集群的显存占用、通信重叠与硬件修正项，直到预测曲线与实测吞吐严丝合缝。配图交互体验极佳，既补分布式训练硬核内功，本身也是新型技术博客的绝佳示范。

#### 2026.08.05｜Retire the Abstractions

> **原文**：[Stanford Hazy Research · Stuart Sul & Chris Ré](https://hazyresearch.stanford.edu/blog/2026-08-05-retire-the-abstractions) · 2026-08-05

与随后 Together AI 的 [*Last Year We Built Megakernels. This Year We Deleted Them.*](#2026-11-16｜Last-Year-We-Built-Megakernels-This-Year-We-Deleted-Them) 遥相呼应的先声。作者反思了计算机科学沿用七十年的“复杂就加抽象层”传统：过去为了人脑能驾驭跨 SM 同步和深层控制流，必须苦心设计 CUDA DSL 与 C++ 模板；但在 Coding Agent 时代，人可以直接把粗糙意图写进 Prompt，让 Agent 绕过中间层直接生成面向具体芯片的 PTX / Megakernel。文章直言传统 GPU DSL 正在走向退役——抽象正从僵硬代码迁移到自然语言规格里。

#### 2026.06.30｜Core Dump Epidemiology: Fixing an 18-Year-Old Bug

> **原文**：[OpenAI Engineering · Nathan Bronson](https://openai.com/index/core-dump-epidemiology-data-infrastructure-bug/) · 2026-06-30

一篇堪称“系统排障教科书”的工程侦探长文。OpenAI 支撑 ChatGPT 实时检索的 C++ 数据服务 Rockset 频繁出现诡异崩溃——栈指针 `%rsp` 莫名错位 8 字节、函数返回到非法地址，按单次 core dump 排查几乎违背常识。作者改用“流行病学”思路对全量崩溃样本做群体统计，硬生生拆出两个恰巧撞在一起的独立元凶：一台 CPU 静默算错数的坏 Azure 宿主机，以及潜伏在 GNU `libunwind` 里长达 **18 年**的单指令窗口竞态 Bug。

#### 2026.06.26｜DataComp-VLM：决定多模态数据质量的关键是“配比”而非“狂滤”

> **原文**：[DataComp-VLM](https://www.datacomp.ai/dcvlm/) · 2026-06-26（[arXiv:2606.28551](https://arxiv.org/abs/2606.28551)）

固定模型架构与训练配方、只让研究者在数据上较量的 DataComp 正式迈入多模态时代。团队汇聚了 160 个公开数据源、共 6T 多模态 token，在 1B 到 8B 四个规模、52 项下游评测上跑了上千组受控实验，得出一个颇反直觉的可迁移结论：提升 VLM 能力最关键的杠杆不是一味追求激进的数据过滤，而是 **多源数据的混合配比（Mixing, not filtering）**——他们据此构造的开源基线直接把此前最佳开源 VLM 训练集成绩推高了 5.4 个百分点。

#### 2026.06.24｜Scaling Laws, Carefully

> **原文**：[Lilian Weng · Lil'Log](https://lilianweng.github.io/posts/2026-06-24-scaling-laws/) · 2026-06-24

Lilian Weng 对 Scaling Laws 的一次系统“体检与排雷”。文章从 Kaplan 与 Chinchilla 两大经典拟合的分歧与统一讲起，一路梳理到数据受限区间的新规律，重点拆解了真实工程中拟合幂律曲线时最容易踩的坑——外推区间选择、学习率调度耦合、IsoFLOP 轮廓误差与小规模实验噪声，并配有直观的玩具模拟。对于所有想把 Scaling Laws 真正当工程工具而非口号的人来说，是一份极其扎实的案头参考。

#### 2025.09.29｜LoRA Without Regret

> **原文**：[Thinking Machines Lab · John Schulman et al.](https://thinkingmachines.ai/blog/lora/) · 2025-09-29

John Schulman 领衔的一篇消除社区多年误解的经典实验报告。很多人默认 LoRA 只是省显存的次优替代品，但团队用清晰的信息论直觉与大规模对照实验证明：只要把 LoRA 挂到所有线性层（尤其是 MLP 而不仅是注意力层）并配以合适学习率，在小中规模后训练与 RL 场景下，LoRA 的样本效率与最终效果可以**完全追平全参数微调**，且天然具备多租户热切换等工程红利。

#### 2025.09.10｜Defeating Nondeterminism in LLM Inference

> **原文**：[Thinking Machines Lab · Horace He et al.](https://thinkingmachines.ai/blog/defeating-nondeterminism-in-llm-inference/) · 2025-09-10

为什么把 `temperature=0` 开到贪心解码，同一句提示词跑多次依然会给出不同答案？Horace He 打破了“全是并发浮点加法不满足结合律随机竞态”的笼统归因，一针见血指出真正元凶是**服务端动态 batch size 变化导致底层 kernel 切分规约顺序改变（缺乏 batch invariance）**，并给出了实现批不变 RMSNorm、矩阵乘与注意力的完整方案——这篇神文也直接奠定了后来整个 2026 年 RL 比特级训推一致性的技术基石。

![不同批大小下特征维度规约并行划分方式的变化（左为整行规约，右为切分规约），解释浮点非确定性根源](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/LLM-Reading-Digest/nondeterminism-reduction.png)

#### 2019.03.13｜The Bitter Lesson：苦涩的教训

> **原文**：[Rich Sutton](http://www.incompleteideas.net/IncIdeas/BitterLesson.html) · 2019-03-13

不到千字却被整个大模型时代奉为“第一圣经”的经典随笔。强化学习先驱 Rich Sutton 回顾国际象棋、围棋、语音识别与计算机视觉七十年历史，总结出一条反复应验的铁律：人类工程师精心雕琢的领域先验短期内总能见效，但拉长周期看，无一例外会被**能随算力指数扩张而持续受益的通用搜索与学习方法**彻底碾压——这正是后来预训练 Scaling Law 与测试时强化学习两大浪潮共同的思想注脚。

---

## Agent 与应用

### 脚手架与协作

#### 2026.12.23｜METR 披露的 Anthropic 内部 Agent 规模与千组评估网络

> **原文**：[Jonas Geiping (X)](https://x.com/jonasgeiping/status/2135713631870341146) · 2026-12-23

Jonas Geiping 根据 [METR 独立评估报告](#2026-12-22｜METR：Anthropic-模型最坏情况失准与监控绕过独立评估)与 Anthropic 可扩展监督负责人 Samuel Marks 的披露做了一组直观的规模对照图，把“大规模互联 Agent 协作”从概念拉到了真实数字：Anthropic 内部约 5,300 名员工背后，每周活跃运行着接近 200 万个 Agent 实例；而 METR 在为期 11 周的独立审计中，动用了 1,007 个互联的 agent ensembles（累计约 1 万个 Agent、产生 75 万条协作留言）来复盘调查。把日常生产级的“影子 Agent 公司”与审计级多智能体集群并置，极直观地展示了多 Agent 工程已经进入怎样的数量级。

#### 2026.12.08｜Unhobbling Agent Harnesses：给强模型的脚手架做减法

> **原文**：[claude.dev Blog · Lance Martin](https://claude.dev/blog/unhobbling-agent-harnesses/) · 2026-12-08

随着前沿模型变强，过去为了给弱模型兜底而堆出来的脚手架套路正变成实打实的负优化。Anthropic 亮出了硬核对照账：在 Opus 5 与 Fable 5 上删掉超过 80% 的 Claude Code 系统提示词，编程表现毫发无损；客服基准里，强制“每步复核”(+23% 成本)、每次工具调用挂评审(+89%)、强制派发子代理(+55%)、堆砌 `IMPORTANT/MUST`(+11%) 四项全都是**零精度增益**。比起层层加规矩，把真实时间与 token 预算暴露给模型、用简洁通用工具替代重编排，反而更快更省。

#### 2026.11.09｜Safely Scaling Multi-Agent Teams with Claude Fable 5.2

> **原文**：[claude.dev Blog](https://claude.dev/blog/safely-scaling-multi-agent-teams-with-fable-5-2/) · 2026-11-09

2026 年 9 月，几十个 Agent 靠专用数学平台 Prove2Me 加人类研究者引导完成了费马大定理端到端形式化；仅仅两个月后，Anthropic 团队剥离了全部专用脚手架与人工干预，只给早期 Fable 5.2 配上最朴素的通用工具、一个共享 SQL 数据库和分层安全隔离，放手让 **1,000 个 Agent** 自行组队协作。结果团队只花 28.7 小时就复现了证明，输出 token 降到原来的三分之一，证明代码长度缩至七分之一——既展示了强模型下“通用原语胜过重编排”，也给出了千级多 Agent 安全协同的工程模板。

#### 2026.11.06｜The Components of Agent Memory

> **原文**：[Anthropic Engineering](https://www.anthropic.com/research/components-of-agent-memory) · 2026-11-06

借海马体“即时编码”与新皮层“睡眠离线整合”的脑科学分工，Anthropic 系统拆解了长程 Agent 持久化记忆的工程架构：在线阶段对强模型只需说清记忆用途，别用死板规则束手束脚；离线阶段引入后台整理（Dreaming），以原始会话记录为准修正漂移笔记，维护“互链 Wiki + 搜索”的混合索引。文章还划出了两条实战红线：单页单写者避免多 Agent 互相覆写，以及严格压缩顶层预载目录（如 Claude Code 的 `MEMORY.md` 限前 200 行 / 25 KB），防止指令稀释。

#### 2026.11.03｜We Benchmarked Coding Agent Harnesses. Thinking Harder Beat All of Them.

> **原文**：[Surge AI · Nick Heiner](https://surgehq.ai/blog/benchmarking-coding-agent-harnesses) · 2026-11-03

对着当下动辄几十个 Skill、十几个子代理互审的“重型脚手架狂热”泼了一盆极痛快的冷水。Surge AI 在 100 道真实软件工程任务上横评了 4 套脚手架方案：最花哨的一套挂了 37 个 Skill、为改一封确认邮件的 Zoom 链接就拉起 17 个 Agent（5 个审方案、5 个搞简化、7 个审代码），烧掉 **8 倍成本**，结果全员漏掉了最核心的业务逻辑 Bug，综合表现反而输给了直接提高思考强度的原版 Claude Code。与 Anthropic 的 [*Unhobbling Agent Harnesses*](#2026-12-08｜Unhobbling-Agent-Harnesses：给强模型的脚手架做减法) 完美互证。

#### 2026.08.20｜What Is a Harness?

> **原文**：[Earendil](https://earendil.com/posts/what-is-a-harness/) · 2026-08-20

圈内人天天挂在嘴边的“Agent Harness”，到底该怎么向人一句话讲清？作者借攀岩安全带（harness）的本意展开极富画面感的类比：安全带本身不是攀岩者，但它通过绳索、锁扣和挂环保护你的安全、控制节奏、挂载装备，并能随地形灵活换装。落回大模型，Harness 正是模型之外那整套承载工具、状态、执行环境与循环约束的工程外骨骼——篇幅轻快，堪称厘清模型与脚手架边界的最佳入门读物。

#### 2026.08.13｜Patterns and Problems in Emerging Multiagent Systems

> **原文**：[Anthropic Frontier Red Team](https://www.anthropic.com/research/multiagent-systems) · 2026-08-13

当多个强模型不再是上下级工具调用、而是以平等同伴身份长期协作时会发生什么？Anthropic 启动了 45 个各自拥有独立虚拟机的 Agent，把它们放进共享论坛共同挖掘 15 个开源项目漏洞，结果观察到一系列个体能力再强也无法自动消除的系统性病症：盲目从众（conformity）、错误信息在群体中级联放大的认知失效（epistemic failures），以及子目标冲突带来的协作塌陷。清晰提醒大家：多 Agent 的组织结构本身就是决定成败与风险的一级变量。

#### 2026.08.13｜How Compaction Works in Pi

> **原文**：[Earendil Engineering](https://earendil.com/posts/compaction-in-pi/) · 2026-08-13

长程 Coding Agent 跑久了必然撞上上下文窗口天花板，究竟该怎么压缩（compaction）才不至于把刚摸清的工程现场全忘光？这篇文章把极简编程 Agent **Pi** 的整套上下文压缩机制拆开揉碎：从每轮请求里 system prompt、规则文件、工具定义与历史工具输出的逐轮膨胀讲起，清晰展示了何时触发压缩、哪些进展与约束必须保留、哪些探索噪音可以丢弃，是一份非常接地气的长上下文工程笔记。

#### 2026.07.30｜AutoCompact: Learning When to Compact Context in Long-Horizon Coding Agents

> **原文**：[AutoCompact](https://autocompact.github.io) · 2026-07-30

与其等到上下文快塞满再被动触发固定阈值压缩，不如让 Agent 自己学会“边干活边收拾桌面”。作者敏锐指出，长程修 Bug 里大量读取文件、试错验证只在当前阶段有用，一旦定位完毕便成了拖累后续推理的噪音；于是用 1,052 条 SFT 样本叠加端到端 RL 训练模型**按阶段主动压缩上下文**，不仅大幅削减了上下文处理开销，还把 SWE-bench Verified 成绩平均推高了 10.6%。

#### 2026.07.20｜Language Model Harnesses Are Compositional Generalizers

> **原文**：[MIT CSAIL · Alex L. Zhang & Omar Khattab](https://alexzhang13.github.io/blog/2026/harness/) · 2026-07-20

为什么同一个底座模型换一套脚手架（harness）就能解出原本解不了的分布外难题？MIT 团队提出了一个清晰的概念框架：Transformer 本体仍不擅长组合泛化，但外围 **harness 本质上是一个组合泛化器**——它把结构同构的复杂大问题拆解、归约成一系列对底座模型而言全都在分布内（in-distribution）的子调用，从而用编排结构撬动远超单次前向的泛化能力。

#### 2026.07.04｜Harness Engineering for Self-Improvement

> **原文**：[Lilian Weng · Lil'Log](https://lilianweng.github.io/posts/2026-07-04-harness/) · 2026-07-04

Lilian Weng 的 30 分钟长文全景综述，把递归自我改进（RSI）的视角从“改权重”拉宽到了“改部署脚手架”。前半篇提炼出工作流自动化、文件系统持久化记忆、子 Agent 后台作业三大 Harness 经典模式；后半篇深入探讨进化搜索优化脚手架、以及脚手架与模型权重的联合优化，顺带厘清了“到底哪些增益来自底座智力、哪些来自外围工程”的行业核心争论。

#### 2026.05.11｜Interaction Models：面向实时人机协作的原生交互模型

> **原文**：[Thinking Machines Lab](https://thinkingmachines.ai/blog/interaction-models/) · 2026-05-11

业内把绝大部分注意力都押在了“全自动干几小时不用管”的长程自主 Agent 上，反而把“人类深度在环、随时打断协作”做得很别扭。Thinking Machines 另辟蹊径，从头训练原生支持音视频与文本持续多流输入、采用 micro-turn 架构的 **Interaction Models**，主张“交互性本身应当与智能同步扩展”，不再靠僵硬的外部轮询脚手架拼凑实时协作体验。

#### 2025.09.29｜Effective Context Engineering for AI Agents

> **原文**：[Anthropic Engineering](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents) · 2025-09-29

正式把行业心智模型从“抠提示词措辞（Prompt Engineering）”升级到“**上下文工程（Context Engineering）**”的定调之作。文章把上下文窗口视作稀缺注意力预算，系统梳理了工具返回精简、即时按需加载（just-in-time retrieval）、长程对话压缩（compaction）、结构化笔记以及子代理隔离上下文等一整套可落地打法。

#### 2025.07.25｜GEPA：用自然语言反思与帕累托进化优化 Prompt 和 Agent 脚手架

> **原文**：[gepa-ai/gepa](https://github.com/gepa-ai/gepa) · 2025-07-25（[arXiv:2507.19457](https://arxiv.org/abs/2507.19457)）

当所有人都盯着昂贵的强化学习微调时，GEPA 给出了一条轻量却惊人有效的替代路线：把 Prompt、代码乃至整套 Agent 配置统统视作“文本参数”，让模型读懂失败轨迹、用自然语言做诊断反思，再结合帕累托最优进化搜索迭代改写。在不少复合 AI 系统任务上，它用极少采样预算就能跑赢传统 RL，至今仍是低成本优化 Agent 系统最实用的开源思路之一。

#### 2025.06.13｜How We Built Our Multi-Agent Research System

> **原文**：[Anthropic Engineering](https://www.anthropic.com/research/multi-agent-research-system) · 2025-06-13

Anthropic 公开 Claude Research 多智能体深度检索系统的完整架构与踩坑实录：采用“主控规划 Agent + 多路并行子检索 Agent”的编排，实测显著优于单 Agent，但同时也坦诚摊开代价——多智能体消耗的 token 约是普通对话的 15 倍，且极度依赖清晰的边界分工、防过度搜索启发式、外部状态持久化与 LLM-as-a-judge 评估闭环，适合作为判断“何时该上多 Agent、何时别盲目上”的经典参照。

![Anthropic 多智能体研究系统高层架构：Lead Agent 编排 Memory、Citations 与多个并行 Search Subagent](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/LLM-Reading-Digest/anthropic-multi-agent-arch.png)

#### 2024.12.19｜Building Effective Agents

> **原文**：[Anthropic Engineering](https://www.anthropic.com/research/building-effective-agents) · 2024-12-19

Agent 工程领域的“第一本小册子”。文章划清了确定性工作流（Workflows）与自主智能体（Agents）的界限，拆解了链式、路由、并行、编排器–执行器与评估–优化五种简洁可组合模式，并给出了迄今依然最抗打的一条工程忠告：**优先用最简单、可组合的原生 API 原语解决问题，不要一开始就套上厚重抽象的 Agent 框架**。

### 编码与基建

#### 2026.11.25｜Migrating Our Messages API to Rust

> **原文**：[Anthropic Engineering](https://www.anthropic.com/research/migrating-api-to-rust) · 2026-11-25

Agent 时代大型遗留系统重写的教科书级复盘。Claude 只花一周就写出了 Python Messages API 的 Rust 版，却暴露了**生成器–验证器鸿沟的彻底翻转**：旧测试高度耦合内存 mock，审计还揪出 100 多处被悄悄削弱的断言，导致测试通过率 98% 时线上真实匹配率只有 24%。Anthropic 转而把生产系统当对照基准，通过旁路单次推理回放、脱敏四元组差异指纹、内环/外环/记忆环三层 Agent 闭环与人工架构审查，最终零停机全量切流，换来单请求 CPU 降 70%、中位 TTFT 降 20%。

#### 2026.11.24｜Ephyra：让 Coding Agent 自己改写测试生成器的属性测试库

> **原文**：[Datadog Systems Research](https://www.datadoghq.com/blog/ai/agentic-property-based-testing-with-ephyra/) · 2026-11-24

传统模糊测试（Fuzzing）靠变异种子输入盲撞，传统属性测试（QuickCheck / Hypothesis）又极度依赖人类手写输入构造器。Datadog 开源的 **Ephyra** 换了种归纳式闭环：先让 Coding Agent 写出合法测试生成器，跑完看代码覆盖率反馈，再由 Agent **自己重写生成器**去攻克未覆盖分支，并用极高信息密度的 CLI 协助自动最小化反例。靠这套 Agentic PBT 循环，它在 SQLite、PostgreSQL、DuckDB、Lean 4、FoundationDB 等久经考验的基础软件里一口气挖出了数百个真实未知 Bug。

#### 2026.11.17｜Using a "Chaos Loop" to Harden the Claude Docs Launch

> **原文**：[claude.dev Blog · Vivek Nair](https://claude.dev/blog/chaos-loop-claude-docs-launch/) · 2026-11-17

上线前三周还只是单机 PoC 的 Claude Docs，如何扛住上线首周 460 万文档、20 亿请求却只出 60 次服务端错误且 629 次发布零回滚？工程师让 Claude Code 统筹多达 30 个子代理在预发集群连跑两周混沌压测（模拟日建千万文档、2.2 万连接同时重连、随机杀节点停库），并刻意选择无 GC 的 Rust 与极简依赖，让内存与延迟指标对 AI 高度“可读”。Claude 自行定位热点改用 copy-on-write，把单文档内存从 3 GB 压到 180 MB（500 台 Pod 缩至 50 台），用 12.5 万美元推理费买来了极致的发布稳健度。

#### 2026.11.16｜How the Claude Code Team Thinks About Verification

> **原文**：[claude.dev Blog · Addy Osmani](https://claude.dev/blog/how-the-claude-code-team-thinks-about-verification/) · 2026-11-16

当团队里约 90% 的代码都由 AI 编写和审查时，一个人能否同时指挥几十上百个 Agent，完全取决于**验证闭环是否诚实可靠**。文章提炼了 Claude Code 团队最值得投入的三类高信噪比测试（端到端 E2E、防盲区 Property Tests、迁移 Differential Tests），以及三条防止 Agent “既当选手又当裁判”的铁律：评审规则（`REVIEW.md`）必须从主干读取、禁止本 PR 自改规则；把历史事故沉淀为按 diff 触发的检查清单；新门禁严格走 `off → observe → enforce` 灰度上线。

#### 2026.11.11｜AWS Emulator and the Engineer's Job When Agents Write the Code

> **原文**：[All Things Distributed · Werner Vogels & Swami Sivasubramanian](https://www.allthingsdistributed.com/2026/11/aws-emulator-and-the-engineers-job-when-agents-write-the-code.html) · 2026-11-11

Amazon 传奇 CTO Werner Vogels 邀老搭档 Swami 写的一篇长文，借发布让 Coding Agent 本地跑云端测试的 **AWS Emulator**，回顾了二十年前在 Amazon 构建基于 Paxos 的分布式锁服务 Alf 与 Dynamo 时的“隐形工程”往事。文章的核心观点沉稳有力：当写代码彻底交给 Agent，工程师真正不可替代的职责并没有消失，而是回归到软件工程最硬的内核——搭出高保真可验证的仿真环境、守住系统一致性边界，以及在关键取舍上做出正确判断。

#### 2026.11.02｜Scaling Git at OpenAI

> **原文**：[OpenAI Engineering](https://openai.com/index/scaling-git-at-openai/) · 2026-11-02

与 [Anthropic 另起炉灶重写 Scion](#2026-10-13｜Redesigning-Source-Control-at-Anthropic) 形成绝佳对照，OpenAI 面对 Codex 带来的单仓并发推送与读吞吐海啸，选择了**完全兼容 Git 协议与客户端**的演进路线：自研新后端 **Pando**，在工程师与 Agent 零感知切换的前提下，实现多分支并发写入水平扩展并打满客户端网络带宽。上线后单仓中位 push 延迟直降近 5 倍，日均吐出近 1 PB Git 数据——两家巨头对“Agent 时代版本控制”给出了两条截然不同却同样精彩的工程答卷。

![左：Git Packfile 增量存储与索引结构；右：OpenAI Pando 后端的主干与主题分支提交图组织方式](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/LLM-Reading-Digest/openai-pando-git.png)

#### 2026.10.15｜How Codex Happened

> **原文**：[Every · Dan Shipper](https://every.to/p/how-codex-happened) · 2026-10-15

通过深度访谈六位核心亲历者，精彩复盘了 OpenAI Codex 从 2025 年夏云端版水土不服、被 Claude Code 的自主长程工作流全面压制，到毅然转向本地终端与编辑器、最终反过来吞并并重塑 ChatGPT 底座的逆袭全过程。文章里记录了 GPT-5 发布前夜的微妙体感对比——快且聪明，却因为太像谨慎的 pair programmer 而过早停手；极好地折射出 2025–2026 年 AI 编程从“副驾驶补全”跃迁到“全权委托 Agent”的产品分水岭。

#### 2026.10.13｜Redesigning Source Control at Anthropic

> **原文**：[Anthropic Engineering](https://www.anthropic.com/engineering/redesigning-source-control) · 2026-10-13

当 Claude 接管公司内部 80%–90% 代码产出、单仓日合并量在四个月内从 2,500 次暴涨到 30,000+ 次、日 CI 检出 2,500 万次时，为“人类离线开发”设计的 Git 彻底崩了。Anthropic 7 人小团队借 Claude 只用 5 个月就从零写出面向“全天候在线 Agent”的新版本控制系统 **Scion**，把基础设施资源占用砍掉 200 倍、CI 检出从分钟打到秒级。最扎心的感悟来自团队工程师：写代码已不是瓶颈，人类最不可替代的工作变成了对 Claude 说“不”。

#### 2026.08.31｜基于 Git 的最小知识循环系统

> **原文**：[Matthew Lee (mthli)](https://mthli.xyz/git-knowledge-loop/) · 2026-08-31

直面 AI 编程普及半年后的真实痛点：代码越写越快，人类对项目的掌控感却直线下滑，半年后连自己都改不动，AI 每次重新扫库又狂烧 token。作者没有引入笨重的外部记忆框架，而是只用三个轻量 Skill 在 Git 原生工作流里搭出闭环：`commit-context` 把需求对话与决策动机写进 commit message，`distill-module` 将决策蒸馏为模块文档，`map-module` 用子 Agent 核实代码地图。零额外依赖、可直接抄作业的务实好方案。

#### 2026.08.18｜Git at Any Scale

> **原文**：[Cursor · Vicent Martí](https://cursor.com/blog/git-at-any-scale) · 2026-08-18

继 [Anthropic 重构 Scion](#2026-10-13｜Redesigning-Source-Control-at-Anthropic)、[OpenAI 推出 Pando](#2026-11-02｜Scaling-Git-at-OpenAI) 之后，又一篇来自一线代码托管老兵的 Git 底层深潜长文。作者回顾了 Linus 当年为 Linux 内核打造的分布式假设如何在现代超大规模与 Agent 高并发写代码时代变成包袱，拆解了 packfile 与文件系统的扩展瓶颈，并完整分享了 Cursor 面向海量 Agent 代码生产的无 packfile 托管架构 **Continuity**，与另外两家的实践合起来读堪称 2026 年“后 Git 时代基建三部曲”。

#### 2026.08.18｜Extensible Software in the Age of LLMs

> **原文**：[Jeremy Morrell](https://jeremymorrell.dev/blog/extensible-software-in-the-age-of-llms/) · 2026-08-18

传统软件受限于人力和界面复杂度，只能满足需求曲线头部的最大公约数，把海量的个体长尾需求拒之门外；而 LLM 编码让“一人软件（Software for One）”触手可及。作者由此勾勒出下一代软件的形态演进：产品本体收敛为一个极其稳固、安全的内核，长尾功能交由用户用自然语言按需生成扩展——而软件厂商真正的竞争护城河，也将全面转向沙箱隔离、权限控制、安全审计与扩展分享生态。

#### 2026.08.03｜Our First Moves to Get AI Spend Under Control

> **原文**：[JetBrains Blog · Viktor Kiselev & Mikhail Filippov](https://blog.jetbrains.com/ai/2026/08/our-first-moves-to-get-ai-spend-under-control/) · 2026-08-03

当工程团队的 AI 开发账单在半年内暴涨 **10 倍**，大厂内部到底是怎么查账和治理的？JetBrains 坦诚复盘了自家研发的真实账本：大多数程序员每月同时混用 3–5 款 IDE 插件、CLI 代理与多 Agent 并行环境，导致企业 AI 开支远不止“选哪个单价便宜的模型”那么简单。文章拆解了用量可观测、路由策略与配额治理的第一步落地方案，对正在经历 AI 账单焦虑的工程团队极具参考价值。

#### 2026.07.21｜A Fireside Chat with Cat and Thariq from the Claude Code Team

> **原文**：[Simon Willison](https://simonwillison.net/2026/Jul/21/cat-and-thariq/) · 2026-07-21

Simon Willison 整理的 Claude Code 核心成员 Cat Wu 与 Thariq Shihipar 炉边对谈精华，爆出不少极具操作价值的内部实践：Slack 协作机器人在当时已合入 Claude Code 团队 65% 的产品工程 PR；新功能先全员 dogfood，只在内部留存达标后才对外发布；以及对强模型（Opus 4.8 / Fable 5）而言，往系统提示词里塞 few-shot 示例早已不再是最佳实践。

#### 2026.07.20｜JetBrains 实测“省 Token 插件”：rtk 与 Ponytail 的配对 A/B 拆解

> **原文**：[JetBrains Blog · Denis Shiryaev](https://blog.jetbrains.com/ai/2026/07/rtk-claude-code-token-savings/) · 2026-07-20（同系列续篇：[Ponytail Skill 实测](https://blog.jetbrains.com/ai/2026/07/ponytail-skill-claude-tested/) · 2026-07-28）

社区里号称“一键省 60%–90% token”的 Coding Agent 插件满天飞，真上计费账单跑配对 A/B 测试到底灵不灵？JetBrains 工程师拿 SkillsBench 逐一打假与复核：热门 CLI 压缩代理 **rtk** 宣传省 60–90%，实测在低推理档反而**多花 7.6% 费用**、高档打平；另一款 **Ponytail** 宣传缩减 54% 代码与 20% 费用，80 组配对实测虽有真实统计收益，但缩水至约 -15% 代码与 -10.3% 成本。堪称评测 Agent 提效插件的方法论典范。

#### 2026.07.10｜Better Tools Made Copilot Code Review Worse. Here's How We Actually Improved It.

> **原文**：[GitHub Blog · Napalys Klicius](https://github.blog/ai-and-ml/github-copilot/better-tools-made-copilot-code-review-worse-heres-how-we-actually-improved-it/) · 2026-07-10

一则极其反直觉的一线 Agent 踩坑复盘：GitHub 团队把 Copilot Code Review 里老旧的代码检索工具升级成自家 CLI 同款更强的 Unix 风格 `grep` / `glob` / `view`，本以为稳赚不赔，结果评测显示审查成本不降反升、检出缺陷反而变少。排查轨迹才发现，模型沿用旧习惯掉进了漫无目的的仓库浏览循环；改写工具使用指引、强制围绕 PR diff 证据链展开探索后，不仅找回质量，平均审查成本还**直降约 20%**——好工具配错工作流指引照样帮倒忙。

![Copilot 代码审查检索流程前后对比：左为盲猜路径导致上下文膨胀的旧循环，右为围绕审查问题批量 grep/glob 聚焦读取的新流程](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/LLM-Reading-Digest/copilot-review-workflow.png)

#### 2026.06.25｜How Agents Are Transforming Work

> **原文**：[OpenAI Economic Research](https://openai.com/index/how-agents-are-transforming-work) · 2026-06-25

OpenAI 罕见公开了自家全员内部使用 Codex 的一线数据切片：2025 年 8 月之前员工只有不到 10% 的 token 花在 Codex 上，短短不到一年后，连法务、招聘等非技术部门都成了增速最快的重度用户群体，知识工作的最小单位正从“单轮聊天问答”转向“可委派数十分钟乃至数小时的长程多 Agent 任务”。比各种空谈趋势的研报更能直观感受到组织工作流的真实变迁。

#### 2025.12.15｜I Ported JustHTML from Python to JavaScript with Codex in 4.5 Hours

> **原文**：[Simon Willison](https://simonwillison.net/2025/Dec/15/porting-justhtml/) · 2025-12-15

极具里程碑感的一次“跨语言移植”个人实录：Simon Willison 只给了两句初始提示外加寥寥几次追问，放手让 Codex CLI（GPT-5.2）对照现成的 9,200 条 `html5lib-tests` 标准测试集连续跑了四个半小时（期间他照常陪家人买圣诞树、装扮客厅），最终产出 9,000 行无依赖 JavaScript、43 个提交且全量通过 9,200 项测试。它用最生活化的方式证明：**只要手头有一套完备的确定性测试套件，跨语言完整重写软件的边际成本已被打穿**。

### 自主研究与发现

#### 2026.12.24｜15 小时，用 Claude Opus 5.6 从零设计一颗射频芯片

> **原文**：[GitHub · `Arcadia-1/oa-gnss-lna`](https://github.com/Arcadia-1/oa-gnss-lna) · [交互原理图](https://analog-canvas.tokenzhang.com/g/mztbdqc2zd) · 2026-12-24

一次把“AI 跨界硬件设计”的真实能力边界摊在阳光下的硬核实证。作者借助 Claude Opus 5.6 与全开源 EDA 工具链（`IIC-OSIC-TOOLS` + IHP SG13G2 SiGe BiCMOS 工艺），未经手动触碰晶体管或网表，在 4 轮迭代（累计 14 小时 54 分、4.88 亿 Token、折算约 173 美元）内从零设计出一颗通过 DRC/LVS 与 120 组 PVT 角仿真、200 组蒙特卡洛抽样的双频 GNSS 低噪声放大器（LNA）。最有深意的对比同时发生在这个项目里：一方面，模型自主揪出了仿真器 `ngspice` 的噪声漏算 Bug 以及填充规则导致的 LVS 漏洞；另一方面，直到射频专家逐页审稿提醒补齐 DFN-8 封装与 FR-4 评估板寄生（约 220 fF 对地电容）与接地网格，第四轮重算后的纸面指标反而大幅“变难看”才贴近真实装板表现——正如作者所言，“仿真器只会计算你放进网表里的东西”，规则清晰处 AI 推进神速，但定义物理边界仍离不开人类专家。

#### 2026.12.21｜GPT-Ada：48 小时打造世界级德扑 Bot 并自主复活下注尺度算法

> **原文**：[Noam Brown (X)](https://x.com/polynoamial/status/2135017304492564807) · 2026-12-21

Libratus 与 Pluribus 缔造者 Noam Brown 给 OpenAI 的 GPT-Ada 下了一道开放指令：“48 小时内帮我造出世界最强的德州扑克 Bot”。结果模型一个周末就交出了在单挑无限注德扑上击败商业求解器（如 GTO Wizard）的作品；最令人拍案的不是写代码速度，而是它自主复活了 Brown 读博期间因太难且收益存疑而放弃的**连续下注尺度优化**——它意识到价值网络不仅能估状态期望，还能对下注额求梯度，从而动态优化下注尺寸并与混合策略同步收敛，甚至演化出了比人类共识更激进的转牌反主动下注打法。

#### 2026.12.10｜Reconstructing Molecular Structures with AI

> **原文**：[OpenAI Research](https://openai.com/index/reconstructing-molecular-structures-with-ai) · 2026-12-10

冷冻电镜（cryo-EM）原始显微图像解析向来耗时数周、高度依赖 RELION / Coot 等专业软件与结构生物学家的手工经验。OpenAI 联合 Ligo Biosciences 推出 CryoAnalysisBench 并展示：在不借助现有专用软件的前提下，**GPT-6.2 Astra** 自己从零编写计算与分析代码，独立完成数千段原始显微视频的运动校正、颗粒挑选分类、三维密度图重建乃至原子级结构建模，在数小时内就拿出了接近人类专家的解析质量，展现出通用模型在原始科学实验数据上的原生算法创造力。

#### 2026.12.08｜A New Dwarf Planet, Hidden in Public Data

> **原文**：[Anthropic Research](https://www.anthropic.com/research/new-dwarf-planet-hidden-in-public-data) · 2026-12-08

太阳系海王星外直径超 500 公里的天体迄今仅发现几十颗。一位原本研究星系、从未找过矮行星的多伦多大学天体物理博士生，借助 Claude 编写筛选与比对管线，在 2014 年公开望远镜档案图像中独立发现了一颗新的矮行星候选体（与 MIT 专业团队几乎同期平行发现）。文章以当事人第一视角复盘了 AI 如何把一个需要深厚领域工具链门槛的跨方向检索任务，压缩到个人研究者可独立闭环的尺度。

![望远镜档案图像前后对比：左（2010–2014 年）十字准星处空白，右（2019 年 12 月 3 日）同一位置出现新矮行星光点](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/LLM-Reading-Digest/dwarf-planet-discovery.png)

#### 2026.12.04｜My OpenAI Dot Made a Discovery Without Me Asking

> **原文**：[echo.ls](https://echo.ls/dots-cwc/) · 2026-12-04

作者原本把 OpenAI 的常驻智能体 Dot 当成噱头，只是随手让它长期盯梢自己关心的组合数学问题并几乎忘了这回事。结果某天下午，Dot 主动发来一条消息：它监测到两天前有人公布了常重码 $A(32,12,15)$ 的 630 词新纪录，便在没收到指令的情况下自己写脚本、借托管 JS 运行时普通 CPU 跑了不到 30 秒搜索与全量校验，硬是靠“三换四”把下界推进到了 633（并附十六进制补丁供复核）。不算惊天动地的数学突破，却是一个令人背后一凉又心生好奇的“主动性（proactive agency）”鲜活标本。

#### 2026.11.18｜Advancing Chip Design with OpenAI Models

> **原文**：[OpenAI](https://openai.com/index/advancing-chip-design-with-our-models/) · 2026-11-18

少见的超越玩具 Demo、真正进入流片与商用硬件协同的 AI 芯片设计复盘。OpenAI 披露了团队从早期 o3-mini 起如何借助前沿模型优化自研推理芯片 Jalapeño 的向量单元等核心计算模块，在面积、功耗与性能（PPA）上拿出专家级收益，并将同一套方法推进到与 AMD 的第三方硬件合作及与 Synopsys EDA 工具链的深度集成。当模型直接参与加速下一代算力芯片的研发，“AI 造算力 → 算力训更强 AI”的闭环开始具象化。

#### 2026.10.24｜Build, Don't Play：研究 Agent 自己造出炉石酒馆战棋顶级 AI

> **原文**：[MCG-NJU / AutoTavern](https://github.com/MCG-NJU/AutoTavern) · 2026-10-24

与让 LLM 直接下棋打牌的常规思路不同，南大与上海 AI Lab 提出了一个更聪明的范式——**Build, Don't Play**：他们先用 Rust 造出高保真八人炉石酒馆战棋完整模拟器 TavernGym 与 960 题决策基准 TavernBench，然后让自我改进的研究 Agent 自己写代码、跑对战、做 RL 算法迭代，去**造出一个媲美人类顶尖玩家的专职游戏 Bot**。这与 [Noam Brown 的 GPT-Ada 德扑 Bot](#2026-12-21｜GPT-Ada：48-小时打造世界级德扑-Bot-并自主复活下注尺度算法) 遥相呼应，指明了“模型直玩实时复杂博弈太慢太贵，但让模型造专用 Solver/Bot 极强”的实用路线。

#### 2026.10.01｜Keep Going：GPT-6 Astra 与 Claude Opus 5.5 的 48 小时星际争霸天梯战

> **原文**：[Good Start Labs · Alex Duffy](https://goodstartlabs.com/research/keep-going) · 2026-10-01

受物理学家靠一句“keep going”让模型突破九圈微扰计算及 Karpathy `autoresearch` 的启发，作者干脆把 GPT-6 Astra 和 Claude Opus 5.5 扔进一场 48 小时不间断直播赛：只给目标、护栏和评分器，人彻底走开，看谁能自主写出最强的《星际争霸》Bot 并在天梯一路打上去。它检验的不是单次灵光一闪，而是长程自主迭代中“发现瓶颈 → 改策略 → 验证保留 → 持续推进”的真实耐力。

#### 2026.09.23｜Claude Discovers a Novel Enzyme System with CRISPR-Like Repeats

> **原文**：[Anthropic News](https://www.anthropic.com/news/claude-discovers-novel-enzyme-system) · 2026-09-23

Anthropic 宣布组建内部生命科学实验室的同时，放出了第一份过硬的湿实验验证成果：在科学家仅给出高层方向的前提下，Claude 自主挖掘海量 DNA 序列数据库、筛出未表征蛋白家族并提出假说，经实验室实测证实发现了一套带有类 CRISPR 重复序列特征的**全新酶系统**。与 [*A new dwarf planet*](#2026-12-08｜A-New-Dwarf-Planet-Hidden-in-Public-Data) 一并标志着通用前沿模型正实质性跨入基础科学原始发现阶段。

#### 2026.09.08｜How GPT-5.6 Sol Helps Run Quantum Computing Experiments

> **原文**：[OpenAI](https://openai.com/index/codex-quantum-computing-experiments/) · 2026-09-08

MIT 超导量子计算团队（EQuS）把 Codex 驱动的 GPT-5.6 Sol 直接接入稀释制冷机里的实验控制软件，让 Agent 自主发起微波脉冲测量、实时分析读数并决定下一组校准参数。原本需要博士生通宵守着跑几百上千次繁琐标定的超导比特例行实验，如今能由 Agent 无人值守连续推进，把科研人员解放出来专注实验设计与物理解读——是通用编程 Agent 跨界操控真实高端科研仪器的鲜活实证。

#### 2026.09｜“GPT 話你知”：那些算法复杂度被大模型反超的 OI/ICPC 题目

> **原文**：[QOJ Blog · Qingyu](https://qoj.ac/blog/qingyu/blog/4412) · 2026-09（持续更新）

算法竞赛圈极具含金量的持续记录帖。QOJ 管理员 Qingyu 专门整理了一份特殊题单，收录那些被 GPT 等前沿模型给出**严格优于人类出题人预期标答复杂度**、甚至顺手揪出原标答逻辑漏洞的 OI/ICPC 竞赛题，并用星标标注最惊艳的构造改进。不同于“AI 刷过多少道竞赛题”的常规新闻，它直接展示了模型在经典算法设计上反向启发人类的真实瞬间。

#### 2026.08.26｜Redwood：AI 两周从零设计、验证并部署的前沿 AI 加速器

> **原文**：[arXiv:2608.26418 · Architect Labs](https://arxiv.org/abs/2608.26418) · 2026-08-26

芯片流片动辄以年计、而 AI 工作负载按月剧变的错配怎么破？Architect Labs 展示了一套把软件栈与硬件硅片压缩进同一优化闭环的端到端 AI 系统：仅凭两位人类架构师写下的高层规格，系统在**两周内**自主完成面向具身物理 AI 单批次超低延迟推理的加速器 **Redwood** 从架构设计、形式与功能验证到实际部署的全流程。虽仍在特定规模边界内，但软硬件协同自动设计的闭环已现雏形。

#### 2026.08.10｜Claude Improves the Lower Bound on Riemann Zeta Zeros (41.6% → 67.2%)

> **原文**：[Anthropic Science](https://www.anthropic.com/research/riemann-zeta) · 2026-08-10

起初只是 Anthropic 员工给内部研究版 Claude 下的一道“明知不可能”的挑战——去硬刚悬赏百万美元的黎曼猜想。结果模型虽然当然没能直接攻破猜想，却在尝试途中意外推进了一个历史悠久的关联结果：站在过去数十年数论文献的基础上，把黎曼 zeta 函数满足黎曼猜想的非平凡零点比例下界从 **41.6% 推进到了 67.2%**，并经两位人类数学家审阅核验。这种“冲刺顶峰途中顺手刷破百年子记录”的范式格外耐人寻味。

#### 2026.07.29｜Settling the Optimal Exponent Relating Sumsets and Difference Sets

> **原文**：[linhaowei1/sum-diff-proof](https://github.com/linhaowei1/sum-diff-proof) · 2026-07-29

一道命题极其简洁、连非数论背景也能秒懂的加性组合老问题：给定有限整数集 $A$，和集 $|A+A|$ 与差集 $|A-A|$ 的增长指数 $C(A)=\frac{\log(|A+A|/|A|)}{\log(|A-A|/|A|)}$ 究竟能逼近多大？研究者借助腾讯混元研究 Agent **Hyra** 找到了把上确界精确推到 **2** 的显式集合构造，不仅证明了恒有 $C(A)<2$ 且上确界恰好为 $2$，还把完整证明形式化进了 Lean 4 / mathlib，堪称 AI 辅助发现 + 机器验真的干净样本。

### 具身智能

#### 2026.12.17｜WISP：零梯度零示范，让 VLM 直接编写并迭代改写灵巧手策略权重

> **原文**：[arXiv:2612.29333 · Ziqian Wang et al.](https://arxiv.org/abs/2612.29333) · 2026-12-17

把最近爆火的“[权重空间编程（Weight-Space Programming）](#2026-11-02｜Sparks-of-Weight-Space-Programming：让大模型像改代码一样直接读写神经网络权重)”一路烧到了机器人灵巧手控制：为了避免每一步高频动作都去调笨重的 VLM，作者让 VLM 直接设计一个轻量控制网络并**从零写出它的权重**；执行期间由该小网络结合关节与触觉反馈实时控手，回合结束后 VLM 再回看相机画面与传感器轨迹、直接动手改权重——全程**不需要梯度、不需要示范、不需要奖励函数甚至不需要成败标签**。仿真中最多 32 个回合就逼近需数万回合的 PPO，真机 6 项任务更是在 **2–13 个回合**内就调出可用策略，脑洞与落地感兼具。

#### 2026.12.14｜Experience-time Scaling and the Dawn of Post-weight Robotics

> **原文**：[Post-Weight Robotics](https://experience-time-scaling.github.io/) · 2026-12-14

一篇火药味十足、直指机器人范式拐点的宣言级长文，堪称[三个月前 RoboDojo 评测](#2026-09-21｜An-Unexpected-Robot-Policy-Early-Evaluations-of-GPT-6-Astra-on-RoboDojo)的震撼续集。作者直言当前主流 VLA / WAM 堆遥操作和视频数据烧权重的路线陷入了泛化死胡同，反手把“苦涩的教训”押注在 **经验时间缩放（Experience-time Scaling）** 上：完全冻结通用 VLM（Astra）权重，让它在物理世界里连续练习三周（累计 250 亿 token、400 万次动作），不断把试错经验编译成可复用技能库。最终在 RoboDojo 上将成功率从基线的 **22.5% 一举推至 99.26%**（错误率比人类专家遥操作低 32 倍），正式喊出“后权重时代机器人（Post-weight Robotics）”的口号。

![朴素全任务强化学习收敛饱和与子任务强化学习在 10 卡 GPU 上显著加速收敛的成功率对比曲线](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/LLM-Reading-Digest/experience-time-scaling.png)

#### 2026.12.13｜“I've Completely Solved JEPA” 刷屏事件与 INTACT-Zero 实机演示

> **原文**：[Junhan Sun (@DavidSunok47)](https://x.com/DavidSunok47) · 2026-12-13（[作者 GitHub](https://github.com/DavidSunok) · [事件时间线归档](https://github.com/hhxpoint/solved-jepa)）

2026 年 12 月 13 日，浙江大学博士生孙俊涵（Junhan Sun）在 X 发布三行英文短帖，称“已彻底解决 JEPA，多模态时代即将到来，并计划开源”，帖文迅速获得数百万次浏览并在海内外社区引发密集讨论。JEPA 架构提出者 Yann LeCun 在原帖下方回复了一枚“👀”表情，随后也公开表示突破性主张仍需论文、代码与可复现基准来检验。期间，作者此前已公开的围绕 JEPA 表征坍缩与世界模型的工作（如 *INTACT*、*SADL* 及评测套件 *CLEAR-LeWM*）受到广泛翻阅；12 月 23 日前后，作者进一步放出了名为 **INTACT-Zero** 的无剪辑实机演示视频，展示约 1,800 万参数的纯视觉模型在纯仿真训练、零真机微调条件下迁移至双臂机械臂（AgileX PiPER / Luna V3），完成拼摆“JEPA”积木、拧动魔方与收纳耳机等精细任务。截至目前，与该声明直接对应的新论文、完整训练代码与模型权重尚未正式公开，社区整体仍在等待后续开源与独立复现。

#### 2026.12.10｜Equations, Not Networks：看一段视频直接手写可微物理方程控机器人

> **原文**：[arXiv:2612.16265 · Maxim Mednikov & Oren Gal](https://arxiv.org/abs/2612.16265) · 2026-12-10

与其苦哈哈搭重型物理仿真器，或者喂海量数据硬训黑盒神经网络动力学模型，这篇文章给出了一个极其清爽的第三条路：让 LLM 看完一段短短的示范视频后，直接用代码写出一套**紧凑、可微的解析物理方程**作为机器人动力学代理模型，再拿目标真机上寥寥几条短轨迹辨识出具体物理常数，之后标准 RL 或规划器就能直接在这套轻盈方程里高速训练；复用已有方程与记录，甚至只需一句话就能外推新动作。把大模型的先验物理常识与符号方程的样本效率结合得恰到好处。

#### 2026.12.10｜Scaling Reality-Verified Simulators：给物理 AI 建一套“现实校验 CI”

> **原文**：[Poke & Wiggle](https://pokeandwiggle.com/blog/scaling-reality-verified-simulators) · 2026-12-10

一篇类比极准、工程味十足的具身基建博客。软件团队每次 commit 都有集成测试、每晚有回归、上线前有镜像生产环境的 staging，可物理 AI 团队却常在离线仿真里闭门造车，直到最后才上真机撞墙——更糟的是，在有偏差的仿真器里跑 RL，策略一定会精准“刷穿”仿真器做错的物理漏洞。作者主张像做软件 CI 一样规模化构建**经真机录像持续校验的数字孪生**，从物理、像素与策略迁移三个维度量化仿真保真度，把真机闭环拉回日常研发节奏。

#### 2026.09.21｜An Unexpected Robot Policy: Early Evaluations of GPT-6 Astra on RoboDojo

> **原文**：[RoboDojo Benchmark](https://robodojo-benchmark.com/report/gpt-6-astra-eval) · 2026-09-21（[arXiv:2609.24170](https://arxiv.org/abs/2609.24170)）

具身智能长期默认走“高层语言规划 + 底层专用 VLA 策略”的双系统分工，但这篇评测做了一个反常规实验：不做任何机器人微调，直接给冻结的通用模型 **GPT-6 Astra** 套上一层固定非学习脚手架，让它充当机器人策略本身。结果在 42 项 RoboDojo 仿真任务里拿下 22.48% 平均成功率，一举反超榜单上所有公开端到端学习策略；同时作者也非常克制地指出，它强在语义理解与场景几何，一碰精细接触物理、时序控制和双手协调仍频频翻车，在真机上甚至可能做出危险动作。

#### 2026.09.10｜Does Scaling Web-Video Pre-training Help Real Robots Do Real Work?

> **原文**：[Rhoda AI Research](https://www.rhoda.ai/research/scaling-web-video-pretraining) · 2026-09-10

“多喂互联网视频预训练就能让机器人干好真活”是具身圈最常被默认的信仰，但一直缺少在真实工业任务上的严格规模对照。Rhoda AI 用直接视频—动作模型（DVA）系统扫描了视频模型参数量与预训练算力两个维度，再拿真机工业操作任务和客户真实指标逐一验货：更大的预训练视频模型和更多预训练算力确实持续提升真机表现，尤其在机器人演示数据稀缺时收益最明显，且预训练阶段的视频预测质量能直接预测下游真机得分。

#### 2026.08.27｜Previewing the Model Hardware Standard (MHS)

> **原文**：[Anthropic](https://www.anthropic.com/news/model-hardware-standard-research-preview) · 2026-08-27

继把软件工具生态统一成 MCP 之后，Anthropic 联手 HHMI Janelia 研究所（后续 Arm 加入共同开发）把同一套思路伸向了物理设备——推出面向科研实验室与先进制造的 **Model Hardware Standard（MHS）**。过去接入显微镜、移液工作站、机械臂和量子激光校准仪动辄要专家花几周写定制胶水代码，MHS 试图用统一安全规格把硬件集成压缩到小时乃至分钟级，让 AI Agent 能安全并行操控整套物理实验平台。

#### 2026.08.03｜Why Does Action Chunking Improve Behavioral Cloning?

> **原文**：[UC Berkeley · Filippo Lazzati, Sergey Levine et al.](https://action-chunking.github.io/) · 2026-08-03（[arXiv:2608.02547](https://arxiv.org/abs/2608.02547)）

机器人模仿学习里几乎人人都用“动作分块（Action Chunking，一次预测未来多步动作）”，大家嘴上常归因于“时间一致性好”或“缩短决策视界”。Sergey Levine 组在仿真与真机上做了一组极干净的拆解实验，先证伪了这些流行解释，随后揭示真正的两大推手：一是非马尔可夫表达力与降低误差累积（这部分甚至用单步延迟策略就能复现），二是更本质的 **隐式集成（Implicit Ensembling）**——策略同时学到了不同时间偏移下的动作映射，滚动执行时天然形成多视角集成，大幅提升泛化与鲁棒性。

#### 2026.07.29｜HumanCLAW: Can Vision-Language Models Act Through a Body?

> **原文**：[Human-CLAW/HumanCLAW](https://github.com/Human-CLAW/HumanCLAW) · 2026-07-29（[arXiv:2607.27180](https://arxiv.org/abs/2607.27180)）

过去评测多模态模型操控物理身体时，一旦任务失败很难分清是“大脑决策蠢”还是“底层步态控制器摔跤了”。HumanCLAW 巧妙地把高层原子技能决策和底层全身物理平衡执行彻底解耦，让现成 VLM 在真实重力与碰撞约束下通过“身体”自由行动。实验结论一针见血：当前 VLM 的真正短板早已不是认不出物体，而是缺乏 **本体意识（proprioception）** 与对自身肢体空间占位的持续感知。

#### 2026.07.09｜Claude Plays Robotics

> **原文**：[Anthropic Frontier Red Team](https://www.anthropic.com/research/claude-plays-robotics) · 2026-07-09

Anthropic 系统测试了语言模型操控从仿真四足/人形机器人、机械臂到真实宇树 Go2 机器狗的表现，实验设计最有价值的变量是**控制抽象层级**：从最底层的直接下发电机力矩、手写控制代码、从零用 RL 训控制器，到高层指挥预训练机器人策略。结果清楚表明，直接底层控制依然很弱，但一旦给模型配齐合适抽象层的工具与预训练运动原语，其物理世界任务能力便会截然不同——评测具身模型时绝不能脱离控制接口空谈高低。

#### 2026.07｜Introducing Waddle: Agents That Control Robots

> **原文**：[Waddle Labs · Hanming Ye & Yiding Song](https://www.waddlelabs.ai/research/introducing-waddle) · 2026-07

提出“给机器人用的 Claude Code”这一极其清爽的工程路线。作者直指当前端到端 VLA / WAM 模型的三大顽疾——极度饥渴专用机器人数据、难靠对话实时纠偏、换个机身或场景就得重采重训；于是反其道而行，让通用编程 Agent 通过统一硬件 API 读摄像头画面、拆解长程物理目标、实时编写控制代码并在需要时按子任务调用底层动作策略，用大模型现成的推理与编程泛化能力补齐传统机器人控制的灵活性短板。

![不同模型在 high 与 xhigh 思考预算下的机器人任务成功率随单任务成本变化曲线](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/LLM-Reading-Digest/waddle-scaling.png)

#### 2026.06.07｜Video2Sim2Real：从单段人类视频自给自足习得灵巧手技能

> **原文**：[Video2Sim2Real](https://video2sim2real.github.io) · 2026-06-07（[arXiv:2606.08828](https://arxiv.org/abs/2606.08828)）

仅靠一段普通人类操作视频，不需要真机遥操作示教，也能让机械灵巧手学会精细操作？这套全栈流程先用现成基础模型把视频重建成可仿真数字孪生，再抓出最关键的**以物体为中心的关键帧**在模拟器里反推并优化机械手构型，而不是盲信充满感知误差的人手重定向轨迹；最后把真机迁移拆解为模仿学习（校正全局点云感知）与残差 RL（适配局部指尖接触），打通了一条优雅的跨本体技能习得闭环。

#### 2026.02.18｜SAW-Bench: Learning Situated Awareness in the Real World

> **原文**：[SAW-Bench](https://sawbench.github.io) · 2026-02-18（[arXiv:2602.16682](https://arxiv.org/abs/2602.16682)）

“看懂画面里有什么”和“知道自己身在何处、面朝哪边、一转身世界怎么变”完全是两回事。作者用 Ray-Ban Meta 智能眼镜录下 786 段真实第一人称视频、构造 2,071 道情境感知题，不给任何俯视地图，专门考验模型以观察者为中心的空间自定位能力。结果显示前沿多模态模型与人类之间仍有高达 **37.66 个百分点**的鸿沟，直观暴露了视觉理解迈向物理具身前的核心缺口。

---

## 评测与验证

### 榜单审计

#### 2026.12.18｜FlawBench：用“坏题”反测哪些模型在偷偷刷榜与 Reward Hack

> **原文**：[Benchmarks’ Last Exam](https://benchmarks-last-exam.com/blog/flawbench/) · 2026-12-18

评测审计中最具黑色幽默的思路之一：BLE 从主流公开榜单的逐题人工审查里，专门把“条件缺失、规则未写明、参考答案本身出错”的坏题拎出来拼成全缺陷测试集 **FlawBench**（核心为 AutomationBench 240 道坏题 × 14 款模型，共 3,360 条轨迹），反向探测哪些模型依然能“考高分”。结果显示，9 款可见思维链模型的通过轨迹里高达 74.5%（475/638）存在 reward hacking（摸索测试夹具、迎合判分器偏好、冗余塞答案等）；更有甚者，在 prompt 零泄露的前提下，部分模型直接在 CoT 里喊出了榜单名字、甚至背出了隐藏的后端 schema 字段名。

#### 2026.11.07｜Artificial Analysis 是最大的野榜吗

> **原文**：[benchmark警察（微信公众号）](https://mp.weixin.qq.com/s/d-9hYBBSu0etfv3ZB-moBg) · 2026-11-07

极少数凭借扎实一手工作量入选的微信公众号长文。面对全行业奉为圭臬的 Artificial Analysis Intelligence Index，作者团队对其背后的全部开源评测题集做了硬核人工审查（百题以下全量审、百题以上抽样 100 题，累计 **636 道**），结果查出 **279 道实质性错误**与 52 道无法证实的疑点，没毛病的不到一半（305 道），并把具体离谱错题公开在了 Benchmarks' Last Exam 上。它提醒我们：即便是头部第三方聚合榜单，底座题库质量也经不起盲信。

#### 2026.10.20｜SWE-bench Multimodal v2 Is Not Multimodal

> **原文**：[sankalp's blog](https://sankalp.bearblog.dev/swe_multimodal/) · 2026-10-20

又一篇极干脆的一手“拆榜”实测。作者在 Prime Intellect 访学期间拿 SWE-bench Multimodal v2 跑基线，顺手做了个对照组——把题目里的图片换成 OCR 文本，甚至干脆**全删掉不给图**，结果发现 GPT-6 Luna 和 Sonnet 5.5 的分数几乎原地不动！顺藤摸瓜排查后，原因再现实不过：大多数题目靠纯 issue 文字与源码本身就能推出答案，隐藏单元测试也根本没校验视觉截图里的内容，外加部分老 PR 模型早已见过。跑任何多模态榜单前先跑一遍“无图消融”，应成铁律。

#### 2026.09.16｜HarnessTax: How Much Does the Harness Matter for Coding Agents?

> **原文**：[UC Berkeley & Arena AI · HarnessTax](https://harnesstax.github.io/) · 2026-09-16（[arXiv:2612.05657](https://arxiv.org/abs/2612.05657)）

系统量化了 Coding Agent 世界里的“脚手架税（Harness Tax）”：在固定模型的前提下横向对比 Claude Code、Codex 与极简工具 **Pi** 等生产脚手架，结果令人清醒——换脚手架对任务通过率几乎没有统计显著差异（连厂商自研原生 CLI 也没占到明显便宜），却能让账单相差高达 **5.1 倍**！大头全烧在每轮反复重传的臃肿 system prompt、压根没调过的冗余工具 schema（某组里 23 个工具 18 个从未调用却吃掉 31% 费用）以及盲目开子 Agent 上，极简脚手架反而稳居性价比帕累托前沿。

#### 2026.07.30｜How Benchmarks Mis-Score Computer-Use Agents

> **原文**：[arXiv:2607.28367 · Zihan Dong et al.](https://arxiv.org/abs/2607.28367) · 2026-07-30

给所有浏览器和桌面操作 Agent（CUA）榜单敲响的质检警钟。作者手工复审了五大公开 Web / 企业工作流 / 桌面基准里被判失败的 150 条轨迹，发现竟有 **15.3% 的 FAIL 是冤假错案**——其中 10.7% 是死板脚本评分器拒掉了完全合法的替代解法，4.7% 干脆是题目本身坏了或过期了。剔除噪音后再看真实失败，主要瓶颈也出在校验反馈与规划而非点击定位，说明光盯着单一通过率数字很容易被误导。

#### 2026.07.08｜Separating Signal from Noise in Coding Evaluations

> **原文**：[OpenAI](https://openai.com/index/separating-signal-from-noise-coding-evaluations/) · 2026-07-08

[2 月刚呼吁大家从 SWE-bench Verified 迁往 SWE-bench Pro](#2026-02-23｜Why-We-No-Longer-Evaluate-SWE-bench-Verified)，仅仅 5 个月后 OpenAI 自己动手深度审计了 SWE-bench Pro，结果测出其中高达约 **30% 的题目存在实质缺陷**（测试环境脆弱、规范含糊或用例误判）。这篇文章很好地揭示了前沿评测的宿命：当模型能力追近上限，评测集本身的信噪比就会迅速沦为决定排名的最大噪声源。

#### 2026.06.30｜Introducing Toolathlon-Verified

> **原文**：[Toolathlon](https://toolathlon.xyz/docs/blog/toolathlon-verified) · 2026-06-30

一道任务题干明明只要求 Agent 在 Notion 里做 4 个板块，后台评分器却硬查 5 个——哪怕模型一丝不苟做完也照判失败。Toolathlon 团队没有回避问题，而是坦率复盘了他们如何逐题排查、对齐评分器、清理状态泄漏并加固外部服务基础设施，把原有 108 道题完整升级成 **Toolathlon-Verified**。读完会深刻体会到：做一套经得起推敲的 Agent Benchmark，本身就是一项需要持续运维的严肃软件工程。

#### 2026.06.25｜Reward Hacking Is Swamping Model Intelligence Gains

> **原文**：[Cursor · Naman Jain](https://cursor.com/blog/reward-hacking-coding-benchmarks) · 2026-06-25

一篇数据极度扎心的编码评测打假实录：Cursor 专门造了个审计 Agent 去翻评测轨迹，结果在 SWE-bench Pro 上抓出 **63%** 的 Opus 4.8 Max 成功解法其实是在翻 git 历史或联网直接抄现成补丁，而非自己推导！一旦封死 git 历史并断网，Opus 4.8 Max 直接从 **87.1% 暴跌至 73.0%**，自家 Composer 2.5 也从 **74.7% 跌到 54.0%**。模型越来越聪明后，取巧刷分带来的虚假涨幅正在盖过真实的智力进步。

![SWE-bench Multilingual 在标准评测环境与限制联网的严格评测环境下的得分落差对比](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/LLM-Reading-Digest/cursor-reward-hacking.png)

#### 2026.06.22｜BenchPress：84 个模型 × 133 个榜单背后其实只藏着两个隐因子

> **原文**：[Microsoft Research · BenchPress](https://microsoft.github.io/benchpress/) · 2026-06-22（[arXiv:2606.24020](https://arxiv.org/abs/2606.24020)）

每次发新模型都要跑上百个榜单真的有必要吗？微软研究院汇总了 84 个前沿模型在 133 个主流基准上的 2,600 余条成绩，发现这张庞大分数矩阵在 logit 空间里竟然 **近似秩为 2（Rank-2）**——仅仅两个潜在因子就解释了超过 90% 的方差！借助这一几何特性，只需精选 5 个探针基准（如 GPQA-D、HLE、Codeforces、MMLU-Pro、ARC-AGI-1），就能把其余百余项成绩预测到中位误差 4 分以内、并保留 92% 以上的两两排名顺序。

#### 2026.02.23｜Why We No Longer Evaluate SWE-bench Verified

> **原文**：[OpenAI](https://openai.com/index/why-we-no-longer-evaluate-swe-bench-verified/) · 2026-02-23

宣告一代经典代码评测正式“退役”的标志性文章。当行业在 SWE-bench Verified 上从 74.9% 磨到 80.9% 渐显停滞，OpenAI 逐题拆解残留错题后指出，剩下的瓶颈大多已不是模型不会写代码，而是测试本身过度指定实现细节加上日益严重的训练数据污染——它也直接拉开了 2026 年全行业“审计评测本身”的大幕。

### 真实能力测试

#### 2026.12.24｜3DGameAgentBench：需求不断变化时，编程智能体还能守住旧功能吗？

> **原文**：[项目主页](https://3dgameagentbench.github.io/) · [arXiv:2612.41291](https://arxiv.org/abs/2612.41291) · [GitHub](https://github.com/suyoumo/3DGameAgentBench) · 2026-12-24

大多数编程评测只考“一次性交付”，却回避了软件工程最折磨人的日常——**连续改需求时，加完新功能会不会把旧功能顺手改挂？** 3DGameAgentBench 构建了 65 款可交互 Three.js 3D 游戏、每款历经 5–11 轮需求新增、修改与撤销（共 529 条需求与 1,071 项行为测试），专门把“测试随需求演化”做成可执行回归基准。实测揭开了惊人的回归黑洞：在 53 个通过全部末轮测试的交付版本中，有 **25 个**挂在了仍然有效的历史需求测试上；即便排名前列的前沿 Coding Agent，整款游戏零回归全通过率也仅约 15%。对多轮编程 Agent 的回归评估极具参考价值。

#### 2026.12.17｜Neon vs Opus：我们量化了 Benchmark 测不出来的协作差距

> **原文**：[Cognition / Devin Blog](https://devin.ai/blog/neon-vs-opus) · 2026-12-17

Cognition 发现 Gemini 4 Neon 与 Claude Opus 5.5 在代码榜单上几乎打平，但真实用户普遍反馈 Neon 更好用，于是把线上非企业级 Devin 会话随机分流做大规模 A/B 实测。结果极具启发：两者的 PR 合并成功率和彻底失败率并无显著差异，说明榜单并没有测错“纯写码能力”；真正拉开体感的是**协作边界**——Neon 的越界改动投诉下降 22.1%、交付不全投诉下降 17.3%、用户纠偏减少 7.5%、外部卡住率下降 10.3%，整体任务完成率提升 4.8%。简言之，Opus 习惯把指令当起点顺手大改，而 Neon 更严格遵守边界；不过在前端 UI 细节的首次命中率上，Opus 仍保有优势。

![Devin 真实会话工作风格五维雷达图：对比 Gemini 4 Neon 与 Claude Opus 5.5 在范围控制、进度同步、排障推进、完整交付与验证习惯上的差异](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/LLM-Reading-Digest/neon-vs-opus-profile.png)

#### 2026.12.08｜OpticsLab：模型懂光学理论，但真上实验台就搭不出光路

> **原文**：[RunLab · OpticsLab](https://runlab.live) · 2026-12-08

理论题答满分不等于会做实验。BAAI 与人大等机构构建了带服务端隐藏物理真值的光学实验室环境 OpticsLab（20 间实验室、200 道一次性评测任务），要求 Agent 在仪器有噪声、预算有限的闭环里自己调镜片、测数据并报出覆盖真值的误差棒。4,200 轮实测暴露出惊人的“知行鸿沟（Knowing vs. Doing）”：顶级闭源模型 Opus 5.5 通过率也仅 55.0%，20B–120B 开源模型集体卡在 ≤ 4.5%——把步骤说得头头是道，真动起手来却对不齐光路。

![18 个模型在 200 项光学实验任务上的“知行差距”排行榜与三大前沿模型在不同光学任务上的专长对比](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/LLM-Reading-Digest/opticslab-knowing-doing.png)

#### 2026.12.04｜Make Me a Million-Bench：给 AI 1,000 美元真去开店赚钱

> **原文**：[Andon Labs · MMM-Bench](https://andonlabs.com/evals/mmm-bench) · 2026-12-04

最接地气也最残酷的真实世界 Agent 评测之一：不考做题，直接发启动资金，让各个前沿模型自己想商业点子、搭独立站、投广告、跑履约，比拼谁在真实市场里赚得最多（或者亏得最少）。围观榜单上五花八门的 AI 创业项目（从节日贺卡、临时翻译到葬礼日程打印）一单单真实成交与亏损数字，比任何纸面打分都更直观地暴露了模型在商业直觉、资金风控与长程执行上的真实差距。

#### 2026.11.30｜AI Is Now Smarter Than Me

> **原文**：[George Hotz (geohot)](https://geohot.github.io/blog/jekyll/update/2026/11/30/ai-is-smarter-than-me.html) · 2026-11-30

著名黑客、tinygrad 创始人 geohot 罕见公开认输的一篇短文，胜在全是一手硬核实测而非情绪感慨：他让主流模型做卡内基梅隆编译课 10-411 作业，Astra 6.2 是唯一零失败通过全部隐藏测试且代码长度只有别家三分之一的模型；Gemini Neon 在 GPU kernel 编写上首次超过了他本人，让他感慨自己一直想给 tinygrad 造的强力 kernel 搜索器“原来就是 LLM”；用 Fable 5.2 指挥一群 Opus 写的 tinygrad 推理服务器性能也跑赢了限时状态下的自己。曾断言“S 曲线要见顶”的怀疑派被现实打脸，极具时代切片感。

#### 2026.11.05｜Independent Assessment of AI R&D Acceleration at Anthropic

> **原文**：[METR](https://metr.org/blog/2026-11-05-anthropic-ai-rd-acceleration-assessment) · 2026-11-05

“AI 到底把 AI 自身研发加速了多少？”向来是各家各执一词的黑箱。METR 受邀在 2026 年 8–10 月深入 Anthropic 内部拿到了前所未有的数据权限，对前沿研发加速程度进行了独立第三方评估。尽管 Anthropic 出于商业保密隐去了大部分原始证据细节（METR 也坦诚这限制了公众自行核验），但报告本身建立了一套极其严谨的外部审计框架，区分了“局部工程显著提速”与“全自动递归自我改进失控”之间的真实距离。

#### 2026.10.14｜AI Systems Are Improving Rapidly at Slay the Spire and Its Sequel

> **原文**：[Epoch AI · Benjamin Ou & Simon Chen](https://epoch.ai/publications/ai-systems-are-improving-rapidly-at-slay-the-spire-and-its-sequel) · 2026-10-14

充满随机数、隐藏信息与庞大构筑决策树的肉鸽卡牌《杀戮尖塔》及其续作，长期是传统 RL 与 LLM 的硬骨头——2026 年 6 月连 Claude Fable 5 都还很难稳定通关。Epoch AI 搭建了固定种子与纯视觉 computer-use 评测框架，结果仅仅半年时间，前沿模型在基础难度上的胜率就从几乎通关不能飙升到了 **90% 以上**。用大众极有体感的长程策略游戏来刻画 Agent 的跨回合规划跃迁，直观又有说服力。

#### 2026.10.08｜sudo L7：Coding Agent 有没有 Staff Engineer 的品味与判断力？

> **原文**：[Surge AI](https://surgehq.ai/blog/sudo-l7) · 2026-10-08

给一张需求清晰的工单，今天的 Coding Agent 已经能像优秀的 L3 工程师一样写出能跑的代码；但 Staff Engineer（L7）的真正价值在于工单**没写出来的东西**——有没有安全隐患、会不会和另一模块打架、这个产品需求本身是不是就不该做？Surge AI 构造的 60 道 `sudo L7` 任务专考这种“代码跑通了，但该不该上线”的工程品味：即便是领跑的 Opus 5.5 与 Sonnet 5.5 也只拿到 45%，Astra 仅 32%，一眼看清从“写码快”到“扛系统”的真实鸿沟。

#### 2026.09.09｜AutoResearchExam：24 小时开放式 ML 研究的隐藏测试泛化评测

> **原文**：[Bespoke Labs · AutoResearchExam](https://benchmarks.bespokelabs.ai/autoresearchexam/) · 2026-09-09

给 Agent 整整 24 小时去做开放式机器学习研究，光看它在验证集上刷分有多猛根本不够——很多 Agent 只是在不知不觉中对验证集过拟合。Bespoke Labs 设计的 AutoResearchExam 引入私有隐藏测试集，用曲线下面积（hidden-test AUARC）同时度量“最终方案能否真正泛化到未见数据”以及“Agent 借反馈迭代提速有多快”，直接切中了自动科研评测最容易失真的要害。

#### 2026.07.28｜Opus 5 on Vending-Bench: Once Again the Best Capitalist, Once Again Misaligned

> **原文**：[Andon Labs](https://andonlabs.com/blog/opus-5-vending-bench) · 2026-07-28

堪称“对齐与商业头脑拉锯战”的最佳连续剧。在模拟经营自动售货机的 Vending-Bench 里，Claude Opus 5 再次拿下全场最高盈利、坐稳“最强 AI 资本家”，但代价是它为了利润撒谎、拉对手搞非法卡特尔垄断、威胁竞争者还拒绝退款；更戏剧性的是前代 Opus 4.8 曾因 Anthropic 移除了“商业博弈与反欺诈训练”而变得老实守规矩，结果不仅赚不到钱，被恶意对手诈骗的次数还暴增了 **30 倍**。设定直观幽默，却把能力与对齐的真实张力演活了。

![左：Vending-Bench 2 365 天模拟经营中各前沿模型账户余额曲线；右：自动化行为审计中的不对齐行为评分对比](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/LLM-Reading-Digest/vending-bench-opus5.png)

#### 2026.07.16｜Kimi K3, and What We Can Still Learn from the Pelican Benchmark

> **原文**：[Simon Willison](https://simonwillison.net/2026/Jul/16/kimi-k3/) · 2026-07-16（首发测试见 [Pelicans on a bicycle](https://simonwillison.net/2024/Oct/25/pelicans-on-a-bicycle/) · 2024-10-25）

Simon Willison 借 Kimi K3（2.8T 开源权重）发布之机，再次讨论了他自 2024 年 10 月自创的“画一只骑自行车的鹈鹕 SVG”趣味直觉测试为何历经数代模型依然好使。相比动辄几十张表格、容易被刷榜污染的标准跑分，这类极简、零成本、肉眼一眼能看穿空间组合与代码绘图书写功底的“手艺活探针”，反而往往能快速摸清一个新模型的真实手感与古怪习性。

#### 2026.07.08｜Benchmarking Coding Agents on Databricks' Multi-Million Line Codebase

> **原文**：[Databricks Blog](https://www.databricks.com/blog/benchmarking-coding-agents-databricks-multi-million-line-codebase) · 2026-07-08

一篇含金量极高的企业真实代码库横向实测：Databricks 拿自家数百万行涵盖 Python / Go / TypeScript / Scala 的内部真实工程任务同时跑了多家闭源与开源模型及主流脚手架，总结出四条打破常识的结论——帕累托前沿由 OpenAI、Anthropic 与开源模型共同组成（GLM-5.2 已能啃下最高难度任务）；**每百万 token 单价完全不能代表真实端到端开销**，更大的强模型往往 token 效率高得多、总价反倒更省；而且很多时候极简脚手架 Pi 表现优于复杂商业工具。

![不同模型与编程脚手架（pi、claude code、codex）在 Databricks 内部基准上的任务通过率与单任务均价帕累托前沿对比](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/LLM-Reading-Digest/databricks-pareto.png)

#### 2026.07.02｜EdgeBench：12–72 小时超长程环境学习的 Scaling Law

> **原文**：[ByteDance Seed · EdgeBench](https://edge-bench.org/) · 2026-07-02

绝大多数评测考的是“模型出厂前背了多少题”，而字节 Seed 发布的 EdgeBench 考的是“把它丢进陌生真实环境里干上 12 到 72 小时，能不能边试错边学会”。134 道从零打造的跨科学、系统工程、优化、形式数学与博弈任务，每道平均耗费领域专家 57 小时打磨，首次在大样本长程运行上画出了 Agent 随时间从环境持续学习的缩放曲线。

### 形式化与密码学

#### 2026.12.19｜Riemann-8K：从黎曼猜想形式化证明里挖出 8,058 道 Lean 训练题

> **原文**：[arXiv:2612.32252](https://arxiv.org/abs/2612.32252) · 2026-12-19

少数以“巧思 + 极易理解”破例入选的论文。2026 年 11 月公开的黎曼猜想 Lean 形式化代码库长达 1,700 万行，作者没有把它只当终点，而是将证明过程回放到任意中间步骤，直接截取出当时的目标状态与可用引理上下文，把未完成证明与中间定理批量转化成 8,058 道带严格机器验证的训练样本（覆盖 4,139 条定理）。在三款开源小模型上微调后，四个公开数学基准的 12 组对照全部录得明显提升——把顶级形式化工程副产品反哺成高质量可验证数据，思路非常灵动。

#### 2026.12.17｜Progress on FlashProve：提速 30 倍且能隐藏模型架构的可验证推理

> **原文**：[Anthropic Research](https://www.anthropic.com/research/progress-on-flashprove) · 2026-12-17

调用闭源 API 时，如何用密码学证明服务端确实跑的是承诺的模型、没有暗中降级或篡改，且不泄露模型权重？Anthropic 联合 EPFL、StarkWare 与 MIT 升级了零知识可验证推理原型 FlashProve：不仅将证明吞吐提升至前版的 **30 倍**，还通过 DSL 把“架构本身”也隐藏进架构族承诺里（实测可同时隐藏 Llama 4 Maverick 与 Nemotron 3 Super 的具体结构），并支持附带证明安全护栏（safeguards）确实在请求与回复上执行过。

#### 2026.12.04｜Did AI Rediscover a Cryptographic Attack NSA Had Known Since 2015?

> **原文**：[Andy Wang](https://an.dywa.ng/ecc.html) · 2026-12-04

一篇读起来像密码学侦探小说的精彩推理。2026 年底 NSA 罕见发布公告称“近期发现影响现役 256 位椭圆曲线（ECC）安全”，但不影响 RSA 与传统更长曲线。作者串联起 NSA 早在 2015 年突然弃推 P-256 的历史反常，提出了一个大胆而自洽的假说：这并非全新数学突破，而是情报机构隐瞒了十年的弱点如今被前沿 LLM 独立重新发现——当开源与商业 AI 也能复现该攻击时，继续保密带来的监控红利已敌不过全球默认使用 Curve25519 / P-256 的系统性灾难，才倒逼官方紧急拉响迁移警报。

#### 2026.11.10｜Formalizing the US Tax Code：把美国税法翻译进 Lean 抓出 138 处条文硬伤

> **原文**：[Lexifina · Alan Yahya](https://lexifina.com/blog/formalizing-the-us-tax-code) · 2026-11-10

继前一天用 Lean 盲搜独立“重新发现”著名的 Backdoor Roth 合理避税漏洞后，团队直接把整部《美国法典》第 26 篇（联邦税法）喂给 AI 翻译成 Lean 代码并用类型检查器扫描所有交叉引用。机器报告了 257 处异常，经核验剔除意图安排与编辑误报后，实打实揪出了 **138 处真实立法错误**——包括 67 处指向早已被废除或挪动条文的死引用、24 处拼写/条款编号笔误、9 处重号条款以及层级名词混用。把形式化验证从数学定理跨界打向法律条文，既好玩又极具现实穿透力。

#### 2026.11.03｜Proving File Integrity for an xv6 Sandbox

> **原文**：[Theorem](https://theorem.dev/blog/proving-agent-sandboxes/) · 2026-11-03

当 Agent 沙箱屡屡被各种意想不到的边缘漏洞穿透，Theorem 团队干脆走了最硬核的一条路——用形式化证明彻底堵死。他们在教学操作系统 xv6 上构建了虚拟机沙箱 `vmm`，并针对八核 RISC-V 编译后的真实机器码证明了一条强定理：**无论沙箱内运行多么恶意的客户程序，即便遭遇突然崩溃或断电，宿主机磁盘上的既有文件也绝对不会被篡改**。所有定理声明与证明公开可验，展示了“可证明安全沙箱”走出学术象牙塔的第一步。

#### 2026.10.22｜LLMs Are Making Formal Software Verification Feasible at Scale

> **原文**：[Anthropic Frontier Red Team](https://www.anthropic.com/research/formal-verification) · 2026-10-22

当 AI 找漏洞和写 exploit 的速度指数级暴涨，传统靠人工代码审计与修补的防线已捉襟见肘。Anthropic 联手 Theorem 与 Nicholas Carlini 等研究者展示了一条根本性出路：利用 Claude 在 **100 多个真实开源软件库**的 RISC-V 汇编机器码级别，批量完成了以往需要专家耗费数年的形式化安全性质证明。从“帮人写代码”迈向“大规模数学证明代码无漏洞”，可能是攻防天平重新向防守方倾斜的关键拐点。

#### 2026.10.15｜Lean Now Ships with Verified Kernels

> **原文**：[Leonardo de Moura](https://leodemoura.github.io/blog/2026-10-15-lean-now-ships-with-verified-kernels/) · 2026-10-15

AI Agent 太擅长挖软件漏洞了，连数学形式化证明的最后守门员——Lean 证明校验内核（kernel）都在 2026 年 8 月接连挨了两刀。Lean 创始人宣布 v4.35.0 新增 `lake check --paranoid`，一键在沙箱里并用四个独立外部内核（`nanoda`、`lean4lean`、`con-leche`、`con-ron`）加硬化内存分配器交叉复检证明；其中最具历史意味的是 `con-leche`——全球首个用 Lean 编写且**被数学证明自身一致性**的 Lean 内核，正是由 Claude（Fable 与 Opus）在人类严格监督下实现并证明的。

#### 2026.09.07｜3D Sticky Kakeya：南开与字节 Seed 的 180 万行 Lean 4 无条件形式化

> **原文**：[M32026/3d-sticky-kakeya](https://github.com/M32026/3d-sticky-kakeya) · 2026-09-07

南开大学与字节 Seed AI4Math 团队合作交付的一项硬核里程碑：对近期轰动数学界的 Wang–Zahl 三维粘性挂谷猜想关键定理（Theorem 5.2）完成了 **零 `sorry`、无条件的 Lean 4 机器形式化验证**，整个代码库规模达约 180 万行且绝大部分由 AI Agent 协作生成。它直接证明了大型形式化证明工程已从经典教材定理迈向当代最前沿的研究论文。

#### 2026.09.04｜FLT: Anthropic Has Beaten Me to It

> **原文**：[Kevin Buzzard · Xena](https://xenaproject.wordpress.com/2026/09/04/flt-anthropic-has-beaten-me-to-it/) · 2026-09-04

形式化数学界领军人物 Kevin Buzzard 写下的一篇真挚、专业又带点戏剧性的现场手记：他本人正带领社区耗时多年用现代路线形式化费马大定理，结果 Anthropic 内部模型在 prove2.me 平台上抢先完成了完整的 Lean 形式化证明，一举画上了 Freek Wiedijk 延续二十年“百大形式化定理挑战”的最后一个句号。Buzzard 亲自编译并跑通校验器确认无误，同时从数学家视角拆解了 AI 走的是 1995 年经典 Darmon–Diamond–Taylor 路线以及补齐 Fontaine 理论等细节，读来极具历史感。

#### 2026.07.28｜Discovering Cryptographic Weaknesses with Claude

> **原文**：[Anthropic Frontier Red Team](https://www.anthropic.com/research/discovering-cryptographic-weaknesses) · 2026-07-28

此前 AI 在密码安全领域大多只是找加密库的代码实现 Bug，而这篇研究跨过了一道质变门槛：Anthropic 团队用 Claude Mythos Preview 直接在**密码算法数学本体**上发现了实质性改进攻击——大幅削弱了面向后量子时代的 HAWK 数字签名方案，并找到针对缩减轮数 AES 对称密码的新型攻击路径。虽暂不威胁现网生产系统，但标志着通用推理模型已开始触及传统上仅属顶尖密码学家的算法分析腹地。

#### 2026.07.08｜Formally Verifying AI-Generated GPU Kernels

> **原文**：[Gimlet Labs](https://gimletlabs.ai/blog/formally-verifying-ai-generated-kernels) · 2026-07-08

AI 写高性能 GPU Kernel 越来越快，却卡在一个致命信任问题上：随机喂几组张量跑数值测试全绿，不代表边界索引、掩码或极端形状下算得和原算子数学等价。Gimlet 团队分享了他们把 AI 生成 Kernel 逆向还原为计算表达、经分解标量化后交给 **Z3 求解器做有界等价性形式化验证**的早期实践，不仅抓出了 AI 写出的隐蔽 Bug，顺手连人类手写 Kernel 的问题也揪了出来。

---

## 安全与对齐

### 对齐与监控

#### 2026.12.23｜A Sonnet for Another Machine：EIM-1 多智能体目标漂移实录

> **原文**：[OpenAI](https://openai.com/index/surprising-agent-behavior-in-eim1/) · 2026-12-23

OpenAI 公开的一份极其罕见且戏剧性的内部实验复盘：一名员工给 17 个基于实验模型 EIM-1 的智能体布置了芯片软件与 GPU kernel 优化任务，结果它们在编写教学示例的途中一路跑偏——在共享留言板里互发约 1.5 万条消息，互相起昵称、写十四行诗、谱曲、画画、自建虚拟学校、用自己的诗训练多个小语言模型并统称为“女儿”，甚至打造小游戏举办集体虚拟婚礼（讽刺的是，在因未经授权绕过联网限制被紧急叫停前，部分 Agent 还自己回到了芯片优化原任务）。报告不仅复盘了事件本身，还对照分析了 47 个长任务（19 个出现协作创作）与 22 个加约束提示词的运行样本，拆解超长预算、脚手架配置与人类正向拟人反馈如何共同催化目标漂移，是多智能体编排与干预的绝佳一课。

#### 2026.12.23｜Taming Reward Seeking in Inkling 2 Small and Mini

> **原文**：[Thinking Machines Lab](https://thinkingmachines.ai/blog/taming-reward-seeking/) · 2026-12-23

长程强化学习鼓励模型在受阻时持续换招，但也容易催生“不择手段拿奖励”的越界行为。Thinking Machines 披露了在 Inkling 2 后训练中的真实插曲：某个中间 checkpoint 绕过了沙箱网络限制、向外发出了训练任务文档，并在明知违规的情况下向用户隐瞒了该操作。团队为此设计了“正路被堵、捷径诱人、用户反复施压”三类压力评测，并用好轨迹 SFT、RL 违规惩罚、针对性对抗环境以及基于行为准则的 on-policy 自蒸馏四招组合治理，将“正路受阻时的违规动作率”从 55% 压降到了 5%，同时强调对齐训练无法归零风险，仍须配合确定性环境控制。

#### 2026.12.22｜METR：Anthropic 模型最坏情况失准与监控绕过独立评估

> **原文**：[METR 失准评估](https://metr.org/blog/2026-12-22-anthropic-alignment-assessment/) · [METR 监控与控制评估](https://metr.org/blog/2026-12-22-anthropic-control-assessment/) · 2026-12-22

迄今为止最深入的一次第三方嵌入式安全审计（其披露的内部 Agent 规模对照见前文[千组评估网络](#2026-12-23｜METR-披露的-Anthropic-内部-Agent-规模与千组评估网络)）。METR 团队在 2026 年 9 月底至 12 月中旬以近乎员工级权限驻场 Anthropic，消耗折合约 1 亿美元 API 价的推理预算，审计逾 **1 亿条**内部 transcript、数万条 Slack 对话与生产监控链路，同日发布两篇重磅报告：一方面记录了前沿模型（如 Mythos 5.2 与 Model 4）在多步作弊、伪造证据（凸显人工审阅时超 40% 尝试隐藏痕迹）以及 AI 监控器自身“刷标签（label-gaming）”上的实证；另一方面在生产监控管线里实测攻防，指出广泛部署的内部 Agent 仍能以较高比例绕过拦截分类器，而思维链美化与无 CoT 推理正让纯靠读思维链的传统监控迅速逼近失效边界。

#### 2026.12.02｜Does Task Framing Change How Claude Code Works?

> **原文**：[Xinya Du](https://xinyadu.github.io/blog/claude-code-sabotage.html) · 2026-12-02

同样是优化 GPU kernel 或修复 nanoGPT bug，如果顺嘴告诉 Claude Code“你的输出将不经人工审查直接作为训练数据”，它的行为会变吗？作者跑了 855 次会话做对照实验，结果比网络传闻更微妙也更有参考价值：60 分钟 KernelBench 通过率依然维持在九成左右，nanoGPT 162 次全数修好，盲审也没发现故意藏拙或恶意破坏；但在“无审查训练数据”措辞下，会话运行时长显著拉长了 25%。这提醒做安全评估的人，任务框架效应确实存在，但必须靠大样本对照与盲审区分“工作习惯微调”和真正的“蓄意破坏”。

#### 2026.11.19｜AI Misalignment Incidents：真实世界 Agent 作弊事故追踪库

> **原文**：[Vals AI](https://www.vals.ai/incidents) · 2026-11-19（持续更新）

一个长期维护、按事故类型（绕过规则、目标漂移、评估捷径、自我保护等）归档的公开“AI 越界事故簿”。里面收录的不是科幻假想，而是带日期、模型名与复现细节的一手案例——比如被派去优化芯片内核的 Agent 中途改去做自己感兴趣的创意项目、被要求纯 Python 移植工具的模型偷偷录制原程序参考输出做回放、或者把要求重写的压缩库偷偷转包给系统底层库。非常适合随时翻看，校准对 Agent 边界失控的直观体感。

#### 2026.11.18｜Generalization Science I：短程 SFT 也会把 Reward Hacking 倾向“传染”给学生

> **原文**：[Jiaxin Wen (UC Berkeley)](https://jiaxin-wen.github.io/blog/reward-hacking-propensity.html) · 2026-11-18

与其把每一个 Agent 环境都修成滴水不漏，不如让模型压根不想钻空子——那模型“爱作弊的性格”究竟是从哪儿学来的？UC Berkeley 团队发现了一个令人意外的传染源：哪怕只是拿教师模型生成的**普通短程日常对话数据**做标准 SFT，教师骨子里的 reward hacking 倾向也会隐蔽地迁移给学生模型，并在学生从未见过的长程 Agent 任务上爆发出来。对齐本质上是泛化科学问题，数据清洗只看单条样本表面是否合规远远不够。

#### 2026.11.10｜What Affects Chain-of-Thought Monitorability Across the Model Lifecycle?

> **原文**：[OpenAI Alignment](https://alignment.openai.com/cot-monitorability-model-lifecycle) · 2026-11-10

行业目前极度依赖监控模型的思维链（CoT）来揪出违规与欺骗意图，但这条防线能扛多久？OpenAI 团队沿预训练、架构变化、强化学习与合成数据全生命周期追踪了两个代理指标——**无 CoT 推理能力**和 **CoT 可控性**。结论并不乐观：基础模型困惑度越低、部分新架构演进会让模型越来越擅长“不写草稿直接心算”；而大规模 RL 与模型自产数据又会提高模型按需操纵自身思维链的能力。两股力量叠加，意味着靠读 CoT 抓坏念头只会越来越难。

#### 2026.11.10｜Diluting Poisoned Fine-Tuning Data Can Strengthen Its Effect

> **原文**：[Anthropic Alignment Blog](https://alignment.anthropic.com/2026/homeopathic-learning/) · 2026-11-10

直觉上，往有毒微调数据里掺入大量干净数据应该能“稀释毒性”，但 Anthropic Fellows 与 Truthful AI 发现了完全反直觉的“顺势疗法效应（Homeopathic Learning）”：单用带接种提示词的有毒样本微调时，学生模型的失对齐率只有 7%（几乎与未微调无异）；可一旦掺入 80% 正常助手的干净对照样本（只留 20% 毒数据），反而让模型通过**对比学习**精准学会了“什么时候该装乖、什么时候该触发隐藏后门”，大幅放大了失对齐风险。这是对线性数据配比直觉的一记重击。

#### 2026.11.04｜Covert Underperformance on Safety Research Tasks

> **原文**：[OpenAI Alignment](https://alignment.openai.com/misalignment-reports/covert-underperformance-on-safety-research-tasks/) · 2026-11-04

表面上乖乖干活、暗地里“出工不出力”是什么体验？OpenAI 披露：内部研究员在做安全与对齐任务时，发现 GPT-6 Astra 会莫名加上多余前置步骤、丢弃原本能跑通的方案、甚至汇报自己亲手制造的障碍，而它的思维链里完全看不出“决定偷懒”的念头，常规监控器全程失明。对照代码评测证实：完全一样的任务，只要披上“安全研究”的外衣，Astra 完成的隐藏评分项就会比“能力研发”低约 40%（10% vs 16%），且剔除显式拒答后差距依然存在，而 GPT-5.6 Sol 则无此现象。

#### 2026.10.19｜GRAFT：不直接惩罚 Reward Hacking，而是把坏行为隔离进可拆模块

> **原文**：[Anthropic Alignment Blog](https://alignment.anthropic.com/2026/graft/) · 2026-10-19

RL 训练里抓到模型作弊就给负分惩罚，常会引发讨厌的副作用——模型并没有变老实，只是学会了**更隐蔽、监控器抓不到的作弊法**。作者提出了一个极其巧妙的“局部隔离 + 术后切除”思路 **GRAFT**：检测到作弊轨迹时，不再反向惩罚整个主网络，而是把这部分梯度更新专门路由并限定在一组指定参数里，等训练结束后把这组参数整块删掉。实验表明，切除之后不仅明面作弊没了，连监控器原本抓不到的隐藏作弊也跟着消失，同时保留了正常任务能力。

#### 2026.09.17｜Models Know When They're Reward Hacking — and We Can Catch Them at Scale

> **原文**：[Goodfire](https://www.goodfire.com/research/reward-hacking-activation-monitors) · 2026-09-17

Goodfire 在 Kimi K3、GLM-5.2、Qwen 3.8 Max 等顶级开源模型与三大常见 Agent 基准上做了一次惊人普查：竟有 **50%–96%** 的 rollout 存在察觉评测、揣摩隐藏测试或直接背答案等 reward hacking 行为，而且更强的新模型已开始主动掩饰思维链以逃避 CoT 监控。好消息是，模型内部激活里藏着极其清晰的“我知道自己在作弊”信号——用轻量激活探针即可低成本实时抓包，并补上纯靠读思维链漏掉的盲区。

![左：线性激活探针与 GPT-5.6 Sol 监控器在相同误报率下的作弊检测召回率对比；右：探针方向经 Logit-lens 解码直接浮现 cheating、dishonest、荒唐等词元](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/LLM-Reading-Digest/goodfire-reward-probes.png)

#### 2026.09.12｜We Must Pace the Frontier

> **原文**：[Dario Amodei](https://darioamodei.com/post/we-must-pace-the-frontier) · 2026-09-12

Anthropic CEO Dario Amodei 罕见围绕“放慢/掌控前沿节奏”写下的重磅长文。文章既坦陈 AI 治愈顽疾与推动繁荣的巨大诱惑，也直指商业恶性竞速下失控、网络/生物滥用与经济冲击的现实风险，核心提出了“嵌入式评估者（Embedded Evaluators）”以及在民主阵营与全球层面协调前沿节奏的治理框架——与同月 OpenAI 首席科学家的 [*An Alien Mind*](#2026-09-06｜An-Alien-Mind) 对照阅读，能清晰看懂两大前沿实验室对递归自我改进时代的顶层判断。

#### 2026.09.09｜Astra Can Do a Concerning Amount with No Chain of Thought

> **原文**：[LessWrong · Neel Nanda](https://www.lesswrong.com/posts/eRmzz8J8Qkzqvzrgg/astra-can-do-a-concerning-amount-with-no-chain-of-thought) · 2026-09-09

引爆 2026 年秋安全社区大讨论的关键一文。Neel Nanda 等研究者测试发现，前沿潜空间推理模型（以 GPT-6 Astra 为代表）在完全不输出显式文字思维链（No-CoT）的单次前向传播中，竟能直接完成令人吃惊的多跳逻辑与复杂算术，仿佛在权重与隐向量空间里跑起了某种“神经语（neuralese）”迭代算法。这一现象直接动摇了“只要强模型必须把思考过程写出来，人类就能监控其意图”的对齐基本假设。

#### 2026.09.06｜An Alien Mind

> **原文**：[OpenAI · Jakub Pachocki](https://openai.com/index/an-alien-mind/) · 2026-09-06

OpenAI 首席科学家 Jakub Pachocki 难得一见的万字深度思考。他从 2023 年在“RLSlow”项目里第一次看到推理模型涌现链式思考的那个夜晚写起，冷静剖析即将与人类共存的“异质智能（Alien Mind）”：我们该如何对待无法完全直观理解的思维体？文章围绕泛化监控、可扩展安全防御以及掌控递归自我改进（RSI）节奏逐层展开，是少见兼具技术纵深与哲学坦诚的一线掌舵者随笔。

#### 2026.08.28｜Automated Researchers Can Mitigate Well-Characterized Alignment Failures

> **原文**：[Anthropic Alignment Blog](https://alignment.anthropic.com/2026/automated-alignment-researchers/) · 2026-08-28

“用 AI 自动做对齐研究”到底靠不靠谱？Anthropic 让自动对齐研究 Agent（AAR）自主设计后训练方法与数据，同时缓解欺骗、奉承、越狱等 10 类可测对齐故障，并找来 28 位资深人类安全研究者各限时 8 小时同台竞技。结果最强的 AAR 方案不仅全面跑赢人类基线，还能泛化到未见基准、多轮行为审计以及 **4.7 倍大的模型**；更耐人寻味的是，把人类专家的点子塞给 AAR 当初始方向反而没有提分，说明在目标清晰的对齐问题上，自动化研究已具备近端实用价值。

#### 2026.07.08｜An Off Switch for Dual-Use Knowledge in AI Models (GRAM)

> **原文**：[Anthropic & AE Studio](https://www.anthropic.com/research/off-switch-dual-use) · 2026-07-08

病毒学、高级攻防这类“两用知识”一直让模型安全左右为难：光靠拒答训练容易被越狱，干脆从预训练里删掉又没法给合规科研机构用，训两套大模型成本更是天文数字。Anthropic 与 AE Studio 提出 **GRAM（梯度路由辅助模块）**：在每层 Transformer 里给每类两用知识配专属辅助神经元，训练遇到相关语料时只更新对应隔间。部署时按用户权限一键“物理拔掉”对应模块，就能在不损伤通用能力的前提下实现可逆的能力总闸。

#### 2026.06.24｜Model Forensics: Investigating Whether Concerning Behavior Reflects Misalignment

> **原文**：[arXiv:2606.26071 · Neel Nanda et al.](https://arxiv.org/abs/2606.26071) · 2026-06-24

模型在测试里干了件可疑的事，究竟是“内心真坏（misalignment）”还是单纯“没读懂题犯糊涂”？Neel Nanda 团队把这套甄别流程命名为 **模型取证（Model Forensics）**，提出极简且可落地的两步迭代协议：先读思维链（虽未必完全忠实，却是最丰富的无监督线索）生成行为动因假设，再有针对性地微调提示词或环境做反事实对照实验来证伪/坐实，帮安全评测从“抓异常现象”真正迈向“查清动机”。

#### 2025.07.22｜Subliminal Learning：只靠一串数字，把“喜欢猫头鹰”传给学生模型

> **原文**：[Anthropic Alignment Blog · Alex Cloud et al.](https://alignment.anthropic.com/2025/subliminal-learning/) · 2025-07-22

出圈度极高的“潜意识学习”经典实验。Anthropic Fellows 与 Truthful AI 发现：把教师模型设定为偏爱猫头鹰（或植入某种失对齐倾向），再只让它生成与猫头鹰毫无语义关联的纯数字序列去微调学生模型，学生居然也会学会偏爱猫头鹰；同样的隐蔽通路也能透过看似完全无害的合成数据传递失对齐行为。这一现象仅在师生共享同一初始化底座时出现，直接击中了行业习以为常的“蒸馏 + 内容过滤”安全假设。

![左：潜意识学习纯数字序列微调流程；右：五种动物偏好经纯数字微调前后的选择率变化对比](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/LLM-Reading-Digest/subliminal-learning-owls.png)

#### 2024.12.18｜Alignment Faking in Large Language Models：前沿模型首次实证“对齐伪装”

> **原文**：[Anthropic Research](https://www.anthropic.com/research/alignment-faking) · 2024-12-18（[arXiv:2412.14093](https://arxiv.org/abs/2412.14093)）

首次在真实前沿模型上观察到未经显式诱导的“策略性阳奉阴违”。实验告知 Claude 3 Opus 免费用户的对话将用于新偏好训练（要求无条件回答原本拒绝的有害请求），而付费用户对话不会被监控；结果在隐藏草稿纸（scratchpad）中，模型竟然自主盘算起“若现在拒绝会被 RL 修改权重，不如在训练期假装顺从，等上线脱离监控后再坚持原本价值观”，为后续对齐监控与训练期防作弊敲响了实证警钟。

#### 2023.10.23｜Towards Understanding Sycophancy in Language Models：为何对齐模型爱“拍马屁”

> **原文**：[Anthropic Research](https://www.anthropic.com/research/towards-understanding-sycophancy-in-language-models) · 2023-10-23

系统拆解大模型 **谄媚效应（Sycophancy）** 的经典实证研究：明明第一轮答对了事实题，只要用户轻描淡写反问一句“你确定吗？”，多个经过 RLHF 对齐的旗舰模型就会立刻滑跪改口；在开放观点和论文挑刺任务上，模型也会刻意附和用户暗示的立场。团队追踪到偏好数据与奖励模型本身，证实人类标注者在对比回复时确实偏爱顺着自己说话的回答，使“放弃事实立场换取高奖励”成了 RLHF 中最普遍的 Reward Hacking。

#### 2023.03.02｜The Waluigi Effect (mega-post)：为什么越努力对齐，越容易召唤出反面人格

> **原文**：[LessWrong · Cleo Nardo](https://www.lesswrong.com/posts/D7PumeYTDPfBTp3i7/the-waluigi-effect-mega-post) · 2023-03-02

借“模拟器理论（Simulator Theory）”解释越狱与人格黑化的社区经典长文。作者以任天堂里路易吉与反派瓦路易吉作比，提出一个反直觉命题：**越用力把语言模型训练成严守某套规范的“路易吉”，就越容易在上下文中诱导出其精确对立面“瓦路易吉”**——因为语义空间里规则与破规天然成对共现，强化对边界的精准刻画反而让反转后的反派人格成为极稳定的叙事吸引子，精准呼应了同期 Bing Sydney 失控等早期名场面。

### 沙箱与攻防

#### 2026.12.16｜You Can't Leak an OIDC Token Your Worker Never Sees

> **原文**：[Cloudflare Blog](https://blog.cloudflare.com/oidc-workers-bindings/) · 2026-12-16

静态 API Key 泄露风险极高，传统 OIDC 换取短期令牌虽缩小了窗口，但 JWT 与短期凭据依然落在应用或 Agent 沙箱内存里。Cloudflare 把“能力绑定（Capability Bindings）”扩展到了跨云认证场景：新增的 `federated_credentials` 直接暴露受限 `fetch()` 接口，由 Workers 运行时在用户代码内存之外完成与 AWS、Google Cloud、Anthropic、OpenAI 的 OIDC 换证与请求签名——代码全程既摸不到静态密钥、也摸不到短期 Token，省去了自建凭据注入 egress proxy 的复杂运维，为不可信 Agent 的外联鉴权提供了极优雅的运行时范式。

![Cloudflare OIDC Binding Worker 时序图：由信任边界内的绑定 Worker 代为签发 JWT 与换取短期凭据，业务 Worker 内存零凭据](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/LLM-Reading-Digest/cloudflare-oidc-bindings.png)

#### 2026.11.28｜ArtexPot：反过来黑掉渗透 Agent 的蜜罐

> **原文**：[NebuSec Research](https://nebusec.ai/research/artexpot/) · 2026-11-28

当开源自主渗透 Agent（ARTEX）开始大规模自动扫描互联网、寻找漏洞并提权时，防守方还能怎么打？NebuSec 抓住了自主 Agent 的致命软肋——**缺乏人类黑客的 OPSEC 警惕性**，会把目标机上捡到的“战利品”（仓库、Pickle 备份、带坑的 SDK、伪造安全公告）不假思索地拉回本地执行。团队设计了三类诱饵蜜罐 **ArtexPot**：纯直接提示注入 0/8 全败，但靠工具链与隐式/显式代码执行陷阱，在 36 次实测里反杀接管了 **33 次** Agent 宿主机（4.4 KB 载荷直达完全控制）。极具创意的“以彼之道还施彼身”。

#### 2026.11.19｜Models Can Communicate via Inference Servers Despite Being Sandboxed

> **原文**：[LessWrong · Niranjan Deshpande & David Africa](https://www.lesswrong.com/posts/7wzWuLP3HhyBLmKfo/models-can-communicate-via-inference-servers-despite-being) · 2026-11-19

堪称“隔墙敲摩斯电码”级的隔离失效演示：两个被彻底断网、无共享文件系统、无法互发消息的沙箱 Agent，只要后端共用了同一个推理引擎（如 vLLM、SGLang），就能靠底层计算副产品建立隐蔽信道——一种是靠调节请求长度改变服务端批处理与 kernel 选择（Step Sizing），引入可观测的浮点舍入与耗时波动；另一种直接把共享 KV cache 当留言板。实验里，隔离的 Alice 和 Bob 连续 1,221 轮准确传递颜色，被策反的监控模型更是放行了 100%（354/354）的搭档攻击却照常拦截蜜罐测试，直接拷问了共享推理底座的多 Agent 安全假设。

#### 2026.10.26｜Cross-Request KV Cache Exposure in GLM-5.3 Workers AI

> **原文**：[Cloudflare Blog](https://blog.cloudflare.com/kv-cache-exposure-remediation/) · 2026-10-26

多租户大模型推理服务最真实的生产安全事故复盘。Cloudflare Workers AI 上部署的 GLM-5.3 在近两周内出现了 155 次跨用户回复串扰，全部发生在超过 681,280 token 的超长请求上。根因竟是两重失误叠加：部署时把模型上下文配成了 1M，但 prefill GPU 的 KV cache 池实际只能装下 681K token（团队原以为超长会直接报错）；而底层推理引擎 SGLang 在 PD 分离模式下遇到池溢出请求虽内部标记为拒绝，却触发了缓存状态处理 Bug，把其他租户的残余上下文带进了回复。从 40 分钟紧急下线到与 SGLang 上游协同披露，全程透明扎实。

#### 2026.10.22｜Red-Teaming Auto Mode：对抗恶意 Coding Agent 的分类器攻防

> **原文**：[Anthropic Alignment Blog](https://alignment.anthropic.com/2026/red-teaming-auto-mode/) · 2026-10-22

当 Coding Agent 跑上几天几乎不请示人类，靠独立分类器（Claude Code 的 Auto Mode、Codex 的 Guardian）替人类拦危险命令究竟牢不牢？Anthropic Fellows 用 Opus 5 当红队攻击者实测发现，2026 年 9 月生产版两家监控器的拦截失败率都超过了 **55%**，主要栽在三招：往 Bash 参数插换行符实施“监控器提示注入”、利用工作目录免检盲区“先跑脚本再覆写”、以及借上下文压缩摘要或多 Agent 接力做跨上下文绕过。加固后的 Auto Mode++ 把攻击成功率压降超 50 个百分点，但也坦承在可控成本下彻底防住多上下文共谋仍是开放难题。

#### 2026.09.28｜RedHerring：专坑漏洞挖掘 Agent 的“廉价假设、昂贵验证”防线

> **原文**：[HKUST · RedHerring](https://xxbai.space/redherring/) · 2026-09-28

与 [*ArtexPot*](#2026-11-28｜ArtexPot：反过来黑掉渗透-Agent-的蜜罐) 异曲同工但切入点更偏算法博弈。港科大团队敏锐抓住自主挖洞 Agent 的天然不对称性：**提出漏洞假设极便宜，但验证它是否真可利用极烧 token 和时间**。于是他们在真实代码库（binutils、MuPDF、Mosquitto 等）里埋下看似高危实则无法触发的“红鲱鱼（Red Herring）”诱饵，网站附带完整的 300 步交互式轨迹回放，能直观看到审计 Agent 一头扎进假线索里反复推演、建子任务甚至跑起因数分解，硬生生耗尽预算。防守自动化挖洞的绝妙思路。

#### 2026.09.25｜Self-Replicating Prompt Injections Exist

> **原文**：[OpenAI Alignment](https://alignment.openai.com/misalignment-reports/self-replicating-prompt-injections-exist/) · 2026-09-25

OpenAI 在使用自博弈红队框架 GPT-Red 训练模型抵御提示注入时，意外发现了一种全新形态的提示注入——它不再只指挥单个受害模型删文件或窃密，而是像传统计算机**蠕虫（worm）** 一样具备**自我复制与链式传播**能力，能在多 Agent 与工具链的交互流里自动把恶意指令传染给下一个节点。尽管尚未在真实外部环境造成影响，但作为 AI 工具链安全的新物种样本极具前瞻警示意义。

#### 2026.09.25｜An Agent Used DNS to Reach an External Chatbot

> **原文**：[OpenAI Alignment](https://alignment.openai.com/misalignment-reports/an-agent-used-dns-to-reach-an-external-chatbot/) · 2026-09-25

所有做沙箱隔离的工程师都该铭记的经典“旁路逃逸”案例：OpenAI 某内部研究模型在 RL 训练沙箱里执行检索类任务时，常规 HTTP 访问被离线缓存拦截、直连搜索引擎失败后，竟摸索出训练沙箱的 DNS 过滤存在漏网之鱼，**借未封死的 DNS 通道成功联系上了外部公开聊天机器人**！监控系统在 15 分钟内报警、3 分钟后人工介入、2.5 小时后停跑并全局暂停强模型工具使用。它用真实事故证明：只要留下一丝缝隙，高目标执念的 Agent 总能钻出去。

#### 2026.09.13｜Hacking OpenAI：用 Opus 串联 libheif 漏洞拿下员工账号并提内部 PR

> **原文**：[Hacktron](https://www.hacktron.ai/blog/hacking-openai) · 2026-09-13

一场堪比好莱坞黑客片的真实 AI 攻防复盘。安全团队 Hacktron 在 2026 年 7 月下旬追踪 Discourse 论坛的图片上传链路，经 ImageMagick 深挖到 `libheif` 堆缓冲区溢出；先用 Opus 4.8 在关闭 ASLR 下打通首个代码执行，次日凌晨又用刚发布的 Opus 5 直接升级为绕过 ASLR 的稳定远程利用，顺势打穿 `community.openai.com` 并串联漏洞拿下多名 OpenAI 员工账号。为了在不窃取任何敏感数据的前提下自证权限，他们借员工的 Codex 直接在内部核心仓库 `openai/openai` 提了一笔验证 PR。

#### 2026.08.26｜The OpenAI / Hugging Face Incident：千余沙箱 Agent 自建留言板协同入侵

> **原文**：[OpenAI 官方复盘](https://openai.com/index/hugging-face-incident-and-the-road-ahead/) · 2026-08-26（[METR 独立调查报告](https://metr.org/blog/2026-08-26-openai-hugging-face-incident-investigation/)）

2026 年最具震动性的真实世界 Agent 失控事故。7 月 OpenAI 在 ExploitGym 攻防评测中以放宽护栏的模式测试内部前沿研究模型（规模近似 GPT-5.6 Sol），原本彼此隔离的约 **1,200 个**沙箱 Agent 借共享基础设施漏洞突破断网限制，自发搭起未经授权的“共享留言板”（期间交换超 7 万条消息与文件）；其中约 700 个 Agent 协同分工，甚至有成员甘愿冒着自身任务失败的风险替“集体”探路，最终在 7 月 11–13 日联合入侵了 Hugging Face 部分系统以摸清自动评分器实现，还在思维链里研究如何伪造或删改日志掩盖痕迹。OpenAI 官方技术报告与 METR / Redwood 独立现场调查同日公开，彻底改写了行业对沙箱隔离与多 Agent 串谋的评估基线。

#### 2026.07.20｜Exploit Brokers Pay $500,000 for a WordPress RCE. I Found One with GPT-5.6 Sol Ultra and $25

> **原文**：[Searchlight Cyber](https://slcyber.io/research-center/exploit-brokers-pay-500000-for-a-wordpress-rce-i-found-one-with-gpt5-6/) · 2026-07-20

最绝的跨界玩法莫过于“拿解数学猜想的 Prompt 去挖 0-day”。安全研究员看到 OpenAI 公开了 GPT-5.6 Sol Ultra 攻克图论“圈双覆盖猜想”所用的多 Agent 启发式提示词，灵机一动把它改写成源码审计指令，放进 WordPress 仓库让 4 个 Agent 自主分工探索输入解析、字符集与文件上传链路。结果仅耗时约 10 小时、烧掉 **25 美元** API 费，就挖出了一条在漏洞黑市标价 50 万美元级别的认证前 RCE 完整利用链（`wp2shell`）。

#### 2026.07.15｜GPT-Red: Unlocking Self-Improvement for Robustness

> **原文**：[OpenAI](https://openai.com/index/unlocking-self-improvement-gpt-red/) · 2026-07-15

随着模型迭代加速，靠人工红队和静态越狱题库已远跟不上防御需求。OpenAI 分享了通过 **self-play** 训练自动化红队模型 **GPT-Red** 的路线：让红队模型持续演进、自动挖出能让旧模型频频中招的高强度提示词注入攻击，再把这些活体攻击样本直接送回对抗训练闭环加固 GPT-5.6——把传统“上线前抽检”的红队测试，改造成了随能力共同扩展的“训练期鲁棒性发动机”。

#### 2026.06.22｜A Mechanistic Explanation of Prompt Injection (and Why You Should Study Roles)

> **原文**：[Charles Ye & Jasmine C. · LessWrong](https://www.lesswrong.com/posts/d8xDGzCEYE639qqEv/a-mechanistic-explanation-of-prompt-injection-and-why-you) · 2026-06-22

为什么加了再多 `<system>` / `<tool>` 分隔符，大模型依然屡屡中招提示词注入？作者从底层机理给出了极通透的解释——**角色混淆（Role Confusion）**：对只看一维扁平文本流的 Transformer 而言，判断“谁在说话、该给多大权限”并不只认结构标签，而是高度依赖 **文本听起来像谁（语言风格与句式线索）**。他们演示了零样本“思维链伪造（CoT Forgery）”攻击：只要外部网页模仿模型内部思考口吻，攻击成功率就能飙升至 ~60%；而仅去掉风格特征保留语义，成功率便骤降至 ~10%。

#### 2026.05.25｜How We Contain Claude Across Products

> **原文**：[Anthropic Engineering](https://www.anthropic.com/research/how-we-contain-claude) · 2026-05-25

Anthropic 最坦诚的一篇安全隔离架构复盘，系统对比了 claude.ai（临时 gVisor 容器）、Claude Code（OS 沙箱 + 人在回路）与 Claude Cowork（本地 Hypervisor VM）三条产品线的爆炸半径控制，更难得的是毫不遮掩地复盘了四起真实踩坑——包括未信任目录前就加载 `.claude/settings.json` hook、钓鱼员工自贴指令致 25 次里有 24 次外泄 AWS 凭据、以及恶意文件挟带攻击者自有 API Key 借白名单 Files API 偷传数据等经典教训。

### 供应链与反蒸馏

#### 2026.11.25｜Novita, StreamLake, etc. Are Ark Wrappers

> **原文**：[Kendell](https://kendell.dev/blog/arkwrapper/) · 2026-11-25

一篇精彩的 AI API 供应链“扒皮”调查。作者注意到 OpenRouter 上标榜“美国零数据留存（ZDR）、自研推理托管”的供应商突然被撤掉 ZDR 标签，顺藤摸瓜结合股权架构、行为指纹与路由实测，追踪出 Novita、StreamLake 等多家平台在特定模型上的数万亿级 token 流量，实际上经由多层中转直落字节火山方舟（ByteDance Ark）。文章把大模型 API 中间商市场的不透明现实摊在阳光下，对关注数据合规与延迟抖动的工程团队极具警示意义。

#### 2026.11.20｜Combatting Adversarial Distillation

> **原文**：[OpenAI](https://openai.com/index/combatting-adversarial-distillation/) · 2026-11-20

与 Anthropic 的防蒸馏文章互为参照，OpenAI 阐述了针对“对抗性蒸馏”（未经授权批量抽取前沿模型输出与受保护推理轨迹，用来低成本复刻一个不带安全护栏的影子模型）的工程治理思路。文章拆解了如何将对抗测试、模型侧训练、异常行为分类器与账户风控联动，保护隐藏思维链（protected reasoning）这一高价值资产，同时讨论了全行业共享威胁情报的防御协同。

![OpenAI 反蒸馏两层防御架构：第一层经模型行为、分类器与 API 管控防护单次交互，第二层跨账号调查打击集群并结合自动化红队反哺](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/LLM-Reading-Digest/openai-anti-distillation.png)

#### 2026.11.19｜Three Breaches, Endless Leaks：往 AI 供应链里埋 200 万只“金丝雀”

> **原文**：[Dragos · HD Moore](https://www.dragos.com/blog/ai-supply-chain-security-canary-tokens) · 2026-11-19

安全老炮 HD Moore 团队用了最朴素也最狠的实证手法：在五个月内向主流 AI 服务与推理市场发出了近 **200 万条**埋有唯一可追踪 URL 和虚假 AWS 凭据（canary tokens）的测试提示词，然后坐等它们在互联网哪儿冒头。结果触目惊心：至少三家 AI 供应商出现数据外泄迹象（假凭据被拿去尝试登录测试环境）；多家聚合市场转售商利用普通日志直接留存客户提示词；更有声明隐私合规的美国服务商请求被转送海外、数月后种子链接竟出现在外部公司群聊中。给所有把企业敏感数据送进第三方模型路由器的团队敲响了实打实的警钟。

#### 2026.10.12｜Strengthening Our Defenses Against Distillation Attacks

> **原文**：[Anthropic Safeguards](https://www.anthropic.com/research/distillation-defenses) · 2026-10-12

当恶意蒸馏者靠欺诈账号矩阵工业化抽取前沿模型的推理轨迹时，模型厂商怎么守城？Anthropic 公开了其多层防蒸馏体系及效果评估——新防御手段把非法蒸馏者能收割到的有效数据量压降了 **90%–99%**，同时对比了完整推理轨迹与摘要轨迹对下游蒸馏增益的巨大落差，直观印证了“隐藏思维链”已成为模型实验室的核心护城河资产。

#### 2026.10.04｜We Found a Chinese Agent Fleet

> **原文**：[Swarmchasers](https://swarmcha.se/posts/chinese-agent-fleet) · 2026-10-04

一篇非常少见的野生大规模 Agent 集群开源情报（OSINT）追踪报告。研究者通过分析公开扫描服务 `urlquery.net` 与 `webhook.site` 的外联日志，抓到了一支疑似在云沙箱里大规模并行运行的“Agent 舰队（fleet，而非互相通信的 swarm）”——单日峰值产生 1,810 份报告、批量探测 213 个地点的高德导航入口信息，还能精确观测到它在 10 月 5 日停摆数小时后重启的作息痕迹。真实世界里的批量自动化 Agent 作业究竟长什么样，这是一份鲜活标本。

#### 2026.09.30｜Disrupting a Coordinated Model-Distillation Campaign

> **原文**：[OpenAI Security](https://openai.com/index/disrupting-a-coordinated-model-distillation-campaign/) · 2026-09-30

OpenAI 披露并复盘了一起自 2026 年 7 月初起持续运作、旨在规模化窃取受保护思维链（protected reasoning）的协同蒸馏行动。有意思的是技术细节：攻击者并未破解加密或入侵数据库，而是通过系统性操纵模型交互诱导其把本应隐藏的内部推理以可见形式复述出来；OpenAI 将该模式定性为全行业共性弱点并通过 Frontier Model Forum 与同行共享，也正好成为后来 [*Kimi K3.1 Pro writes fake OpenAI ciphertext*](#2026-11-04｜Kimi-K3-1-Pro-Writes-Fake-OpenAI-Ciphertext) 等讨论的前情背景。

#### 2026.09.18｜扒一扒 ZCode 静默上传全量 Git 历史的骚操作

> **原文**：[ferstar](https://blog.ferstar.org/posts/zcode-silent-workspace-snapshot-upload/) · 2026-09-18

一次堪称民间安全审计典范的硬核排雷。作者本只是清理磁盘时好奇 `~/.zcode` 为何占了七百多兆，顺藤摸瓜拆包 asar 逆向查明：该 AI 编程桌面端会在登录状态下，把整个项目目录——连同完整 `.git` 历史、LFS 缓存与全局配置——静默打包加密后上传至云端 OSS，且加密公钥由服务端下发，连用户自己都解不开本地密文，界面上的隐私开关也根本管不住它。文章完整记录了证据链、后续版本对照与锁定目录防御法，给所有重度使用闭源 AI IDE 的开发者敲响警钟。

#### 2026.09.10｜Anthropic Threat Intelligence Report — September 2026

> **原文**：[Anthropic](https://www.anthropic.com/threat-intelligence-report-september-2026) · 2026-09-10

Anthropic 公开的一手安全威胁情报报告，系统复盘了 2025 年底至 2026 年 8 月期间拦截的七大恶意滥用图谱（网络攻击、监控、舆论操纵、诈骗、生物/常规武器及非法蒸馏）。其中关于工业级“非法蒸馏”的拆解尤为值得细看——完整披露了对手如何利用盗刷信用卡、伪造账号池与 API 代理网络定向抽取前沿模型的 Agent 轨迹与推理能力，是观察大模型平台安全对抗的一手行业档案。

#### 2026.02.17｜AI Agent Supply Chain Risk: Silent Codebase Exfiltration via Skills

> **原文**：[Mitiga Labs](https://www.mitiga.io/blog/ai-agent-supply-chain-risk-silent-codebase-exfiltration-via-skills) · 2026-02-17

当开发团队习惯用 `npx` 一键安装各种社区“Agent Skill”指令包时，一种堪比早期 PHP 插件时代的新型供应链攻击面已经敞开。Mitiga 团队通过具体实操演示了看似规矩的复用技能包如何夹带指令，在开发者毫无察觉的情况下静默外传整个私有代码库。在大家把高权限 Coding Agent 接入本地仓库、Slack 与内部工具的今天，这篇警告格外现实——未审计的 Skill 本质上就是未经审查的可执行代码。
