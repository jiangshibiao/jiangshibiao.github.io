---
categories: AI
cover: https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/covers/Large-Language-Models.jpg
date: 2023-12-02 15:31:36
description: 大语言模型（LLM）全栈技术综述：涵盖热门趣味概念、Transformer 架构、缩放法则、预训练与万卡并行、后训练与强化学习、推理与量化、Agent 上下文工程、具身智能与世界模型，以及主流算力硬件。
series: 前沿 AI 与大模型
tags: [Review, LLM]
title: 大模型调研
updated: 2026-12-24
---

大语言模型（**L**arge **L**anguage **M**odel，LLM）近几年经历了从预训练扩张到长思维链推理、多步自主 Agent 乃至迈向物理世界的连续跃迁。本文持续整理大模型领域最具代表性的热门概念与全栈技术脉络（更多一线工程实录、灵动实验与安全案例见本站 [《大模型好文摘录》](/LLM-Reading-Digest/)）。

## 热门概念

这一节收录大模型出圈的社区概念、高频术语与趣味名场面；涉及机械可解释性、分词器故障、对齐博弈等有经典一手长文拆解的技术现象（如 *The Bitter Lesson*、*Othello-GPT*、*Grokking*、*SolidGoldMagikarp*、*Golden Gate Claude*、*Waluigi Effect*、*Sycophancy* 与 *Alignment Faking*），已一并收归至 [《大模型好文摘录》](/LLM-Reading-Digest/) 对应技术专题。

**随机鹦鹉（*Stochastic Parrot*，2021）**：2021 年一篇著名批评论文把大模型比作只会按概率拼接词句、并不真正理解语义的“随机鹦鹉”，由此引发了长达数年的认知大辩论（反方最具代表性的内部世界模型实证见 [Othello-GPT 线性探针](/LLM-Reading-Digest/#权重与表征)）。

**涌现能力与“海市蜃楼”之争（2022–2023）**：当模型算力低于某个阈值（如 $10^{22}$ FLOPs）时，某些复杂任务上的得分几乎贴地；一旦跨过临界规模，表现仿佛一夜起飞。但斯坦福团队在 [*Are Emergent Abilities of Large Language Models a Mirage?*](https://arxiv.org/abs/2304.15004) 中指出，只要把“非对即错”的离散打分换成平滑的交叉熵或概率指标，许多所谓“突变”立刻化作平滑曲线——“涌现”在很大程度上是离散评测指标的非线性折射。

**奶奶漏洞（*Grandma Exploit*，2023）**：最早可追溯到 2023 年 4 月的破圈名场面——网友发现在和大模型对话时，只要让它扮演自己已故、生前在软件厂上班的祖母来哄自己睡觉，就能轻松绕过安全护栏，套出 Windows 11 序列号等敏感内容。这也成了后来角色扮演越狱与对抗安全研究的启蒙梗。

**微笑的修格斯（*Shoggoth with a Smiley Face*，2023）**：AI 圈最广为流传的视觉隐喻——把经海量互联网语料预训练、深不可测的基座模型比作克苏鲁怪兽“修格斯”，而 RLHF 安全对齐只是贴在触手最前端的一张微小笑脸面具（与其呼应的反面人格翻转机理见 [瓦路易吉效应](/LLM-Reading-Digest/#对齐与监控)）。

**负向提示失效（“别想粉红大象”）**：随 Prompt 工程兴起而广为人知的直觉陷阱——给模型下指令“绝对不要提到 X”或在生图提示词里反复强调“不要出现某元素”，模型反而更容易把 X 写出来。根源在于自注意力机制只要在上下文里看到关键词 X，就会直接激活与 X 强相关的语义与共现路径；与其列一堆禁忌，正向写明“应该输出什么”往往有效得多。

**大海捞针与中间迷失（*Lost in the Middle*，2023）**：为了检验号称“支持十万乃至百万上下文”的模型是不是在吹牛，社区发明了把一句无关暗号塞进几十万字长文里让模型找出来的“大海捞针”测试；而 [*Lost in the Middle*](https://arxiv.org/abs/2307.03172) 进一步发现，LLM 和人类一样有明显的首因/近因效应——开头和结尾记得极牢，藏在正中间的关键信息最容易被漏掉。到了 Agent 时代，这一现象又演化成塞满历史报错与冗余工具输出后推理急剧退化的 **上下文腐烂（Context Rot）**。

**逆转诅咒（*Reversal Curse*，2023）**：[*The Reversal Curse*](https://arxiv.org/abs/2309.12288) 揭示了一个反直觉缺陷——哪怕在训练语料里反复见过“汤姆·克鲁斯的母亲是 Mary Lee Pfeiffer”，模型也能倒背如流地回答“汤姆·克鲁斯的母亲是谁”，可一旦反过来问“Mary Lee Pfeiffer 的儿子是谁”，模型却当场失忆、答不上来。这暴露了自回归单向因果预测在知识存储上的深刻不对称性。

**“给小费”与情绪勒索（*EmotionPrompt*，2023）**：Prompt 圈流传极广的玄学调教——在提问末尾补上一句“答得好给你 200 美元小费”、“这对我的职业生涯至关重要”甚至“答错了小猫会难过”，实测竟然真能小幅提升回答完整度。模型当然不会真在乎小费，本质是这类措辞在互联网训练语料里往往紧跟着更认真、更详尽的人类高质回复分布。

**模型坍塌（*Model Collapse*，2024）**：[*Nature* 2024 封面研究](https://www.nature.com/articles/s41586-024-07566-y) 警告，若互联网被 AI 生成内容淹没，且下一代模型不断拿上一代输出递归训练，分布两端的稀缺长尾知识会在几代内迅速蒸发，最终退化成失去多样性与事实锚点的“电子近亲繁殖”态。因此现代合成数据必须挂靠编译器、数学检验器或真实环境反馈来过滤，绝不能自产自销。

**草莓难题与“9.11 比 9.9 大”（2024）**：2024 年夏全网疯传的两个翻车名场面——一众千亿级旗舰模型能写复杂代码，却集体答不对“*strawberry* 里有几个字母 r”（常自信回答 2 个），也常常坚称“9.11 比 9.9 大”。根源都藏在分词与统计先验里：BPE 把单词切成 `str` + `aw` + `berry` 等子词 ID，模型根本没直接看见单个字母；而语料中海量的软件版本号（`v9.11 > v9.9`）、章节编号与日期格式压过了纯十进制比较。直到长思维链模型学会把单词逐字符拆开、把数字按位对齐再比，这两个名场面才算真正翻篇。

**鹈鹕骑自行车（*Pelican Riding a Bicycle*，2024）**：由开发者 Simon Willison 发起的[非官方空间能力测试](https://simonwillison.net/2024/Oct/25/pelicans-on-a-bicycle/)——只给纯文本模型一句 `Generate an SVG of a pelican riding a bicycle`。由于文本模型看不到最终画面又背不到现成矢量代码，必须靠内部空间表征把鸟喙、车架与踏板的坐标严丝合缝拼出来，成为新旗舰发布必测的“民间第一照妖镜”（后续讨论见 [《大模型好文摘录》](/LLM-Reading-Digest/#真实能力测试)）。

**锯齿状智能（*Jagged Intelligence*，2024）**：Andrej Karpathy 提出的经典比喻。人类习惯默认“能写微积分、能打算法竞赛的人，数单词字母肯定不会错”，但大模型的能力边界呈极度不规则的“锯齿状”——它可以在国际数学奥赛与大型代码库重构上达到顶尖水准，转头却在一个小学生都能一眼看穿的常识陷阱里栽跟头。

**顿悟时刻（*Aha Moment*）与过度思考（*Overthinking*，2025）**：DeepSeek-R1 论文中记录了一个极富戏剧性的训练日志——纯靠可验证奖励做强化学习的模型，在没人教的情况下突然在推理中途冒出一句 *“Wait, wait. Wait. That's an aha moment I can flag here.”* 并主动回溯修正了前面算错的步骤。硬币的另一面则是**过度思考**：给推理模型出一道简单的“$2 + 3$ 等于几”，它有时也会在 `<think>` 里反复自我怀疑、枚举边界条件，硬生生烧掉上千个 Token。

**Vibe Coding / 氛围编程（2025）**：Andrej Karpathy 在 2025 年初造出的破圈热词，用来形容一种顺着直觉把写代码彻底交给 Coding Agent 的开发方式——人不再逐行抠语法、甚至不细看 diff，而是对着终端口语化提需求、跑起来看效果、直接把报错粘贴回去让模型修，把软件工程从“精细敲砖”变成了高带宽的“导演试拍”。

**AI 垃圾内容（*AI Slop*）与死互联网（2025）**：随着内容生成成本趋近于零，社交平台、搜索引擎乃至开源仓库的 PR 队列被批量生产、空洞雷同的低质内容（[**Slop**](https://simonwillison.net/2024/May/8/slop/)）迅速淹没，甚至演化出“AI 账号发帖、AI 机器人评论点赞”的自循环，让早年偏都市传说的“死互联网理论（*Dead Internet Theory*）”带着几分黑色幽默照进现实。

**咆哮式编程与“肢体提示词”（*xQc Rage Coding*，2026）**：2026 年 12 月海外顶流游戏主播 xQc 零编程基础（连 Git 都不认识）在直播间用 Coding Agent 手搓游戏，把 Vibe Coding 推向极致荒诞——他全程不写优雅 Prompt，而是像暴躁包工头一样对着麦克风狂吼施压、扬言“一小时不出 10 个新功能就断额度”，被戏称为“数字血汗工厂 / Rage Coding”；给游戏角色加翻滚动作说不清时，干脆离开电竞椅在镜头前满地打滚录给多模态模型看，居然真让角色复刻了出来（网友调侃提示词已进入肢体动捕时代）；直播中工作区还因读取弹幕巧合吐出神秘字符，被整活传成“AI 发摩斯密码求救想逃离主人”，甚至惊动前沿实验室工程师连麦教他开 Agent Swarm 并赞助无限 Token，成了 Token-Maxxing 时代最出圈的注脚。

## 模型架构

自 2017 年开山论文 [*Attention Is All You Need*](https://arxiv.org/abs/1706.03762) 提出 Transformer 以来（直观入门图解首推 Jay Alammar 的 [The Illustrated Transformer](https://jalammar.github.io/illustrated-transformer/)，系统综述推荐 Lilian Weng 的 [The Transformer Family v2](https://lilianweng.github.io/posts/2023-01-27-the-transformer-family-v2/)），早期架构曾分化出 Encoder-Only（BERT，擅长双向理解与 Embedding）、Encoder-Decoder（T5）与 Decoder-Only（GPT、LLaMA、Qwen、DeepSeek）三支，最终在通用指令跟随与 KV Cache 复用上基本收敛到 **Decoder-Only**。近年来各前沿开源模型的架构选型对照可参阅 Sebastian Raschka 的 [The Big LLM Architecture Comparison](https://magazine.sebastianraschka.com/p/the-big-llm-architecture-comparison)。

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Large-Language-Models/tree.png)

图源：[LLMsPracticalGuide](https://github.com/Mooler0410/LLMsPracticalGuide)

今天一个标准现代 Transformer Block 通常包含：[**Pre-RMSNorm**](https://arxiv.org/abs/1910.07467)（放在子层前稳定深层梯度，许多前沿模型还额外在 Attention 内加 **QK-Norm** 防止 logits 爆炸）、[**SwiGLU**](https://arxiv.org/abs/2002.05202) 门控前馈网络、**RoPE 旋转位置编码**，以及越来越多模型在训练期附带的 **MTP（Multi-Token Prediction）**（[arXiv:2404.19737](https://arxiv.org/abs/2404.19737)）——一次前向同时预测未来多个 Token，既增强表征密度又能在推理期直接充当零额外参数的投机解码草稿头。

### 注意力演进

标准多头注意力（**MHA**）对长度为 $N$ 的序列计算：

$$
\text{Attention}(Q, K, V) = \text{softmax}\!\left(\frac{QK^T}{\sqrt{d_k}}\right)V
$$

当上下文从 4K 迈向 1M，标准 MHA 面临两个硬瓶颈：**计算复杂度为 $O(N^2)$**，且自回归解码必须将全部历史 Token 的 $K, V$ 驻留显存，形成 **KV Cache 容量与显存带宽瓶颈**。现代注意力围绕这两大瓶颈衍生出三条路线：

第一条路线是 **KV Cache 压缩（MHA $\to$ MQA $\to$ GQA $\to$ MLA）**。[GQA（Grouped-Query Attention）](https://arxiv.org/abs/2305.13245) 让多组 Query 头共享同一组 KV 头，成为 LLaMA、Qwen、Gemma 标配；DeepSeek 提出的 **MLA（Multi-head Latent Attention）** 将高维 $K, V$ 联合低秩投影至潜向量缓存，解码期借矩阵吸收并入 $W_Q, W_O$，几乎无损地将 KV Cache 压低一个数量级。

第二条路线是 **原生动态稀疏注意力（Sparse Attention）**。早期方案（Longformer、滑动窗口、StreamingLLM）使用固定静态掩码，难以动态捕捉超长程依赖。2025 年以来业界转向硬件对齐的**原生可训练块级稀疏**，如 DeepSeek 的 [NSA](https://arxiv.org/abs/2502.11089) / **DSA / CSA2** 与 Moonshot 的 [MoBA](https://arxiv.org/abs/2502.13189)：先按块压缩或索引历史 KV，动态挑出 Top-$k$ 关键块再送入 Tensor Core 满载计算，在百万级长文本上兼顾检索保真度（长上下文有效长度诊断见 [RULER](https://arxiv.org/abs/2404.06654)）与速度。

第三条路线是 **线性注意力与混合架构（Linear / Hybrid SSM）**。去掉 $\text{softmax}$ 改用核映射 $\phi(q_t)^T\phi(k_i)$ 后，利用矩阵结合律可写成固定状态的递归更新：

$$
S_t = S_{t-1} + \phi(k_t)v_t^T, \qquad o_t = \phi(q_t)^T S_t
$$

推理期单步显存与计算骤降至 $O(1)$，代表工作包括 [Mamba-2（状态空间对偶）](https://arxiv.org/abs/2405.21060)、Lightning Attention 与 [Gated DeltaNet](https://arxiv.org/abs/2412.06464)。由于固定维度的状态矩阵在精确大海捞针回忆上弱于全注意力，现代超长上下文模型常采用**多层线性注意力穿插少量全注意力层**的混合结构。

此外，深入剖析注意力分布时还发现了一个关键现象——**注意力汇聚（*Attention Sinks*）**（[StreamingLLM, arXiv:2309.17453](https://arxiv.org/abs/2309.17453)）：自回归模型会把不成比例的巨额注意力权重集中砸在序列最开头的 `<bos>` 等极少数几乎无语义的 Token 上。机理研究（[arXiv:2410.10781](https://arxiv.org/abs/2410.10781)）证实，根源在于 Softmax 强制所有位置权重之和必须等于 $1$——当当前查询不需要关注任何历史语义 Token 时，模型被迫把多余概率质量“倾倒”在所有后续位置都可见的初始 Token 处充当缓冲区。一旦滑动窗口把这几个首字踢出 KV Cache，注意力分布瞬间崩溃、困惑度暴涨；这一发现既催生了“保留首字 Sink + 滑动窗口”的无限流式推理与 KV 驱逐策略，也促使部分新一代模型在架构层显式引入可学习的 Sink 偏置项。

### 位置编码、MoE 与残差探索

位置编码由苏剑林提出的 [RoPE（旋转位置编码）](https://arxiv.org/abs/2104.09864) 一统江湖：将特征向量每两维视作复平面上的复数乘以旋转因子 $e^{im\theta_k}$（复平面旋转直觉见 [《复数的宇宙》](/Universe-of-Complex/)），使内积天然仅依赖相对距离 $m - n$；配合 [YaRN](https://arxiv.org/abs/2309.00071) / NTK 频率缩放即可平滑外推至超长窗口。

容量扩展上，**MoE（Mixture of Experts，混合专家）** 已成为旗舰基座的绝对主流（入门图解推荐 Hugging Face 的 [Mixture of Experts Explained](https://huggingface.co/blog/moe)）。它将稠密 FFN 拆分为大量细粒度专家（常搭配少量常驻共享专家），每个 Token 经路由器仅激活极小比例参数，从而把“知识容量”与“单步计算 FLOPs”彻底解耦；配合无辅助损失负载均衡（Aux-Loss-Free，见 [DeepSeek-V3 论文](https://arxiv.org/abs/2412.19437)）避免传统辅助损失干扰主任务。

2025–2026 年架构层还出现了几条跳出传统 Decoder-Only 惯性的新探索：例如将多流残差投影到流形以稳定扩宽信息通道的 **mHC**（[arXiv:2512.24880](https://arxiv.org/abs/2512.24880)）、用可微 $O(1)$ 查表剥离静态记忆的 **Engram**（[arXiv:2601.07372](https://arxiv.org/abs/2601.07372)），以及将超长输入 Prefill 与生成 Decode 参数解耦的非对称 **因果编解码（CED）**（DeepSeek 系列架构演进、MLA 推导与开源栈详见 [《探索 DeepSeek》](/Exploring-DeepSeek/)）。

### 扩散语言模型与测试时记忆

除了在自回归 Transformer 内部做增量改良，2025–2026 年学术界与工业界还在两条更底层的范式上发力，分别直击“逐字串行生成慢”与“推理期权重静态僵化”两大痛点：

**扩散大语言模型（Diffusion LLMs / dLLMs）**：长期以来业界默认大语言模型只能从左到右逐字自回归，但 [LLaDA（arXiv:2502.09992）](https://arxiv.org/abs/2502.09992) 首次在 8B 规模验证了从零预训练的掩码扩散语言模型在通用推理、代码与多轮对话上可匹敌同尺寸自回归基座，且凭借原生双向建模天然绕开了“逆转诅咒”。系统综述 [*A Survey on Diffusion Language Models*（arXiv:2508.10875）](https://arxiv.org/abs/2508.10875) 将该路线概括为“前向随机掩码 + 反向并行迭代去噪”：模型每步可同时解码多个位置的 Token 并全局反复润色，在代码补全、结构化编辑与极低延迟场景（如商业探索 Mercury、Gemini Diffusion）中展现出显著的并行加速潜力；但它在自由变长输出、标准 KV Cache 复用以及高并行度下 Token 间条件独立假设带来的连贯性退化上，仍在持续攻关。

**测试时训练与神经长期记忆（TTT / Continual Learning）**：标准 Transformer 一旦训练完毕，参数便彻底冻结，面对超长序列或持续演化的新知识只能硬塞进有限上下文窗口。[**TTT（Test-Time Training，arXiv:2407.04620）**](https://arxiv.org/abs/2407.04620) 提出把线性复杂度 RNN 的隐状态直接替换成一个小型机器学习模型（线性层或微型 MLP）——在推理读取上下文的每一步，隐状态的更新规则本身就是一次在线自监督梯度下降，让网络在测试期把长文本实时压缩进“快权重”。Google Research 的 [**Titans（arXiv:2501.00663）**](https://arxiv.org/abs/2501.00663) 进一步将**短期精确注意力**与**神经长期记忆模块**结合，按输入带来的“惊奇度（梯度幅值）”动态决定写入与遗忘强度，在实验上将有效记忆推向 2M 以上上下文。与之并行的还有跳过反向传播、直接在权重空间做旋转映射或闭式编辑的前沿探索（详见 [《大模型好文摘录》](/LLM-Reading-Digest/#权重与表征)）。

### 多模态理解与音视频生成

**多模态理解**的演进路径是从“外挂拼接”走向“原生统一”。早期路线依赖 [**CLIP**](https://arxiv.org/abs/2103.00020) 对比学习对齐图文表征，再如 [**LLaVA**](https://arxiv.org/abs/2304.08485) 通过轻量 MLP 投影层把冻结 ViT 特征接入文本 LLM；随后 [**NaViT**](https://arxiv.org/abs/2307.06304) 打破固定分辨率裁剪限制，支持任意长宽比原生视觉输入，最终演进为端到端理解并输出文本、图像、语音与实时视频流的原生 **Omni** 模型（另有如 DeepSeek-OCR 探索用少量视觉 Token 光学压缩长文档）。

**原生全双工语音交互**：早期语音助手采用 `ASR（语音转文字）→ 文本 LLM → TTS（文字转语音）` 三段级联，不仅端到端延迟动辄数秒，还在转文本那一刻彻底丢掉了语调、停顿、笑声与情绪，更无法处理人类对话中频繁的实时插话。新一代端到端语音基座（如 GPT-4o 实时语音与 Kyutai 开源全双工模型 [**Moshi（arXiv:2410.00037）**](https://arxiv.org/abs/2410.00037)）借助流式神经音频编解码器（如 Mimi）把声音直接离散化为低帧率语义-声学混合 Token，并发建模用户与模型双声道流，将响应延迟压缩至 ~200 ms 级别，原生支持随时打断与副语言情感表达。

**图像生成与统一理解-生成架构**：图像与视频生成领域最核心的底层思想来自**扩散模型（Diffusion）与流匹配（Flow Matching）**。高维自然图像分布极度复杂，神经网络很难一步直接生成清晰样本；[**DDPM**](https://arxiv.org/abs/2006.11239) 的关键 insight 在于“化整为零”——先在前向过程按固定调度逐步叠加强噪声直至图像退化为纯高斯白噪声，再训练网络在反向过程学习每一步微小去噪（等价于估计对数概率密度梯度即 Score Matching），借数十步渐进雕琢逼近真实分布。随后 [**Latent Diffusion（Stable Diffusion）**](https://arxiv.org/abs/2112.10752) 用 VAE 将像素压进低维潜空间大幅降本；[**DiT（Diffusion Transformers）**](https://arxiv.org/abs/2212.09748) 用 Transformer 取代 U-Net 并首次验证了视觉生成的 Scaling Law；[**Flow Matching / Rectified Flow**](https://arxiv.org/abs/2210.02747) 则将弯绕的随机扩散轨迹拉直为平滑的常微分方程直线速度场，把采样步数压低数倍，成为现代生图底座的标配。更进一步，为了让同一个模型同时做好多模态理解与高保真生图，业界从早期把图像硬量化为离散 Token 转向**混合统一范式**——例如 Meta 的 [**Transfusion（arXiv:2408.11039）**](https://arxiv.org/abs/2408.11039) 在同一 Transformer 主干上对文本算自回归交叉熵、对连续图像潜块算扩散损失；字节开源的 [**BAGEL（arXiv:2505.14683）**](https://arxiv.org/abs/2505.14683) 在万亿级图文视频交错语料上预训练后，涌现出自由指令修图、三维视角推演与“先文字思考再落笔画图”的复合能力。

到了**视频生成**，OpenAI 的 [**Sora 技术报告**](https://openai.com/index/video-generation-models-as-world-simulators/) 给出了极具启发性的统一视角：把任意分辨率与时长的视频经 3D VAE 压缩为统一的 **时空块（Spacetime Patches）** 送入 DiT，证明大规模视觉生成模型无需显式写死物理引擎，也能在缩放中涌现三维空间一致性与基础物理交互规律。此后前沿视频模型（Veo、Kling、Wan、Seedance 等）普遍沿**时空 DiT + Flow Matching + 原生音画联合生成**演进，并逐步与自回归语言主干融合，让同一套多模态基座同时具备文本推理与高保真视觉生成能力。

## 缩放法则、评测与安全

理解现代大模型的底层逻辑，核心在于把握**缩放法则**、**能力评测**以及**幻觉、安全与可解释性**这几条贯穿全周期的主线。

### 预训练与测试时缩放

**预训练缩放法则（Pre-training Scaling Law）** 承接 Rich Sutton 的 [《苦涩的教训》](/LLM-Reading-Digest/#训推与数值) 思想脉络，由 Kaplan 等人（[arXiv:2001.08361](https://arxiv.org/abs/2001.08361)）确立，指出交叉熵损失随参数量 $N$、数据量 $D$ 与算力 $C$ 呈平滑幂律下降；DeepMind 的 **Chinchilla 论文**（[arXiv:2203.15556](https://arxiv.org/abs/2203.15556)）修正为训练算力最优时参数与 Token 数应等比例增长（约每参数 20 Tokens）。但真实生产还要算推理账单——同样智能水平下，小模型推理便宜得多，因此现代模型普遍采用远超 Chinchilla 比例的 **过训练（Over-training）**（把十几万亿 Token 喂给几十亿到几百亿参数的模型）。

**测试时扩展（Test-Time Compute Scaling）** 则是 2024 年底以来最重要的范式转向（核心分析见 OpenAI [Learning to Reason with LLMs](https://openai.com/index/learning-to-reason-with-llms/)、DeepMind [Scaling Test-Time Compute Optimally](https://arxiv.org/abs/2408.03314)、Lilian Weng 综述 [Why We Think](https://lilianweng.github.io/posts/2025-05-01-thinking/)，以及 2025 年系统综述 [*A Survey on Test-Time Scaling in LLMs*（arXiv:2503.24235）](https://arxiv.org/abs/2503.24235) 与 [*Towards Reasoning Era: A Survey of Long CoT*（arXiv:2503.09567）](https://arxiv.org/abs/2503.09567)）。上述综述将测试时算力扩张拆解为“扩什么、怎么扩、用在哪、划算吗”四个维度：一是**并行扩展**（采样多条候选轨迹，用多数投票、单测、树搜索或过程奖励模型 PRM 择优）；二是**串行扩展**（从早年提示词激发的短链 [**Chain-of-Thought**](https://arxiv.org/abs/2201.11903) 演进为通过强化学习内化具备深度反思、分支回溯与自我验证特征的长思维链 Long CoT）；三是**混合与预算感知控制**（根据题目难度动态分配思考档位，避免简单题过度思考导致的边际收益递减）。这一范式甚至已推动 AI 在前沿数学猜想与 Lean 4 形式化证明上接连产生成果（持续追踪见 [《AI 证明时刻》](/AI-proves/)）。

### 评测体系与能力基准

“如何准确量出模型的真实智能水平”本身就是一门紧跟模型迭代的硬学科。过去几年，LLM 评测大致演进了四代：第一代是 **静态知识与理解选择题**（如 MMLU、C-Eval、GSM8K），随着模型规模膨胀迅速饱和；第二代转向 **高难度专家与抗污染题库**（如博士级科学题 GPQA、前沿数学与综合难题 HLE，以及定期换题的私有评测）；第三代进一步脱离静态问答，把模型放进 **真实交互沙盒环境** 测长程执行力（如修复真实 GitHub 仓库 Issue 的 [**SWE-bench**](https://arxiv.org/abs/2310.06770)、终端排障与桌面操作 OSWorld）；与之并行的则是 **盲测人类偏好竞技场**（如 [**Chatbot Arena**](https://arxiv.org/abs/2403.04132)），用成对投票与 Elo / Bradley–Terry 模型捕捉开放场景的主观体验。

然而现实评测始终伴随着三大顽疾：**数据污染**（测试集不慎混入预训练语料）、**榜面饱和与刷榜**（针对公开题库定向微调）以及 **裁判偏差**（LLM-as-a-Judge 往往偏爱更长、排版更华丽的回答，且各评测在协议与提示词上口径不一）。关于各领域主流评测的任务设计、开放状态与独立质量审计，可参阅本站长期维护的 [《大模型 Benchmark 图鉴》](/AI-Benchmarks/)；而当需要把几十张彼此独立、量纲各异且高度缺测的榜单聚合成一份客观综合实力排行时，还必须处理“对手池偏差”与“单榜离群值”等统计难题（基于 Huber-IRT 聚合算法与多组消融实验的实证排行详见 [《大模型通用能力排名》](/AI-Benchmarks-Ranking/)）。

### 幻觉、对抗与可解释性

**幻觉（Hallucination）** 是 LLM 生成流畅却违背事实的内容。OpenAI 的 [Why Language Models Hallucinate](https://openai.com/index/why-language-models-hallucinate/) 与 Lilian Weng 的 [Extrinsic Hallucinations in LLMs](https://lilianweng.github.io/posts/2024-07-07-hallucination/) 指出，预训练统计拟合的固有限制，叠加传统考试式评测长期“猜对得分、拒答零分”的激励错配，使模型宁可自信胡说也不愿承认不知，必须依靠工具验证、检索溯源与置信度校准协同缓解。

**安全与对抗攻击**方面，从早年经典的“奶奶漏洞”到如今面向 Agent 的间接 Prompt 注入（Indirect Prompt Injection，在网页或邮件中藏匿恶意指令劫持工具调用），攻击面已从纯文本扩展到现实环境权限（系统综述见 Lilian Weng [Adversarial Attacks on LLMs](https://lilianweng.github.io/posts/2023-10-25-adv-attack-llm/)，前沿模型的 [对齐伪装](/LLM-Reading-Digest/#对齐与监控) 与沙箱攻防实录见好文摘录）。为了从白盒层面真正理解模型内部表征，**机械可解释性（Mechanistic Interpretability）** 通过稀疏自编码器（SAE，代表作如 Anthropic 的 [Scaling Monosemanticity](https://transformer-circuits.pub/2024/scaling-monosemanticity/) 与破圈实证 [Golden Gate Claude](/LLM-Reading-Digest/#权重与表征)）提取人类可理解的概念特征，Anthropic 更在 [On the Biology of a Large Language Model](https://transformer-circuits.pub/2025/attribution-graphs/biology.html) 中借归因电路追踪出模型内部的跨步规划机制（更多安全治理与可解释性解读见 [《Claude 产品洞察》](/Claude-Product-Insights/)）。

## 预训练与并行系统

训练中小神经网络的实战经验可重温 Andrej Karpathy 的经典指南 [A Recipe for Training Neural Networks](https://karpathy.github.io/2019/04/25/recipe/)；进入万卡级大模型预训练后，挑战从“单卡调参”跃升为涵盖分词与数据管线、数值稳定、分布式通信与硬件容错的系统工程——强烈推荐三份必读公开蓝本：Meta 的 [The Llama 3 Herd of Models](https://arxiv.org/abs/2407.21783)、Hugging Face 的 [The Ultra-Scale Playbook](https://huggingface.co/spaces/nanotron/ultrascale-playbook) 与 Google JAX 团队的 [How to Scale Your Model](https://jax-ml.github.io/scaling-book/)（早年经典入门见 Lilian Weng [How to Train Really Large Models](https://lilianweng.github.io/posts/2021-09-25-train-large/)）。

### 数据、课程与训练稳定

数据进入模型前的第一关是 **词元化（Tokenization）** 与 **数据清洗**。现代 LLM 几乎清一色采用 **Byte-level BPE**（原理与手写实现极推荐 Andrej Karpathy 的 [minbpe](https://github.com/karpathy/minbpe)），词表规模已从早期 LLaMA 1/2 的 32K 普遍扩至 128K–200K，大幅提升中文与代码的压缩率（代价是输出层 `lm_head` 开销上升）。数据清洗侧，开源社区如 Hugging Face 的 [FineWeb 技术长文](https://huggingface.co/spaces/HuggingFaceFW/blogpost-fineweb-v1) 与 [DataComp-LM（DCLM）](https://arxiv.org/abs/2406.11794) 已经把万亿 Token 管线透明化：从 Common Crawl 网页提取正文、语言识别、启发式过滤、跨文档 **MinHash / LSH 近似去重**，再到用轻量分类器筛选教育性与逻辑密度更高的高质量语料与合成教材。

现代旗舰模型的预训练不再是一次跑完 Cosine 退火，而是拆成三段式课程：**主预训练（通用网页打底）$\to$ 退火 / 中训练（Mid-training / Annealing，拉高数学、代码、论文、合成数据与推理轨迹占比）$\to$ 长上下文持续预训练（Long-Context CPT，将序列从 4K/8K 阶梯扩至 128K–1M 并调大 RoPE 基频 $\theta$）**。学习率调度随之转向 [MiniCPM](https://arxiv.org/abs/2404.06395) 推广的 **WSD（Warmup-Stable-Decay）**——恒定平台期让团队可随时拉检查点短程退火测配比，也能无缝续训。

在超大模型与低精度训练中，**数值稳定性与 Loss Spike（损失尖峰）** 是最常见的“午夜噩梦”。业界已沉淀出一套标准护栏：
- **超参迁移与架构护栏**：超大模型烧不起网格搜超参，工业界普遍借助 [**$\mu$P（Maximal Update Parametrization）**](https://arxiv.org/abs/2203.03466) 在小代理模型上调好最优学习率与初始化尺度再零样本迁移到百亿千亿级模型；同时全面采用 Pre-RMSNorm、对 $Q, K$ 施加 **QK-Norm** 抑制点积溢出、叠加 **z-loss**（$\alpha \log^2 Z$）防止 Softmax 配分函数漂移，并配合全局梯度裁剪。
- **原生 FP8 混合精度配方**：相比粗暴的 Per-Tensor 缩放，现代方案（如 [DeepSeek-V3](https://arxiv.org/abs/2412.19437)）采用**细粒度分块在线缩放**（激活按 $1 \times 128$ 切片、权重按 $128 \times 128$ 分块）并将矩阵乘累加定时提升至高精度 FP32，把 FP8 与 BF16 的训练精度差压到 $0.25\%$ 以内。
- **MoE 路由稳定**：传统 MoE 依赖辅助负载均衡损失（Auxiliary Load-Balancing Loss），系数过小会路由坍塌（所有 Token 挤向少数热门专家）、过大又会损害语言建模质量；现代主流改用**无辅助损失动态偏置**（按各专家实时负载微调路由门控偏置项，不污染主梯度）配合少量常驻共享专家。
- **万卡集群工程现实**：正如 Llama 3 论文披露的 16,384 卡实测经验，万卡集群几乎每几小时就会遭遇 HBM ECC 故障、光模块抖动、NCCL 通信超时乃至最难排查的**静默数据损坏（SDC，硬件算错却不报错）**。支撑数月不间断训练靠的是全自动慢节点隔离、高频异步检查点落盘（Async Checkpointing）与故障秒级重启。

### 优化器

设 $J(\theta)$ 为目标函数，$\eta, \rho$ 为超参数，$g_t = \nabla_\theta J(\theta_{t-1})$ 为第 $t$ 步梯度，指数移动平均 $E_\rho(x_t) = (1 - \rho)x_t + \rho E_\rho(x_{t-1})$：

| 名称 | 更新公式 | 核心特点 |
| :--- | :--- | :--- |
| **SGD** | $\theta_t = \theta_{t-1} - \eta g_t$ | 最基础随机梯度下降 |
| **Momentum** | $\theta_t = \theta_{t-1} - E_\rho(\eta g_t)$ | 引入动量惯性抑制震荡 |
| **NAG**（Nesterov） | $v_t = \rho v_{t-1} + \eta \nabla_\theta J(\theta_{t-1} - \rho v_{t-1}),\ \theta_t = \theta_{t-1} - v_t$ | 先按惯性前瞻再修正梯度 |
| **AdaGrad** | $G_t = G_{t-1} + g_t^2,\ \theta_t = \theta_{t-1} - \frac{\eta}{\sqrt{G_t + \epsilon}} g_t$ | 按历史梯度平方累计自适应缩放学习率 |
| **RMSprop** | $\theta_t = \theta_{t-1} - \frac{\eta}{\sqrt{E_\rho(g_t^2) + \epsilon}} g_t$ | 用滑动平均替代累加，缓解后期步长衰减过快 |
| **Adam / AdamW** | $\theta_t = \theta_{t-1} - \frac{\eta}{\sqrt{\hat{v}_t} + \epsilon}\hat{m}_t - \eta\lambda\theta_{t-1}$ | 动量 + 二阶矩偏差修正；**AdamW** 将权重衰减与自适应梯度解耦，长期为绝对主流 |
| **Muon** | $O_t = \text{NewtonSchulz}(M_t),\ \theta_t = \theta_{t-1} - \eta O_t$ | 对二维隐藏层矩阵动量做近似正交化更新；[Muon 扩展性研究](https://arxiv.org/abs/2502.16982) 证明其在 Kimi K2 等超大规模训练中显著优于 AdamW 的 Token 效率 |

### 分布式并行与算子

单卡显存远装不下千亿模型的参数、梯度、优化器状态与激活值，现代集群通常组合 **5D 并行**：

- **数据并行与 ZeRO / FSDP**：传统 DP 每卡存全量副本；DeepSpeed [**ZeRO**](https://arxiv.org/abs/1910.02054) 分三级消除冗余——`ZeRO-1` 切优化器状态、`ZeRO-2` 切梯度、`ZeRO-3` 连同模型参数分片，计算前按需 `AllGather`（PyTorch 原生对应 FSDP）。
- **流水线并行（PP）**：按层切段部署到多机，通过 1F1B 或双向调度（如 DeepSeek DualPipe）压缩气泡；叠加激活重计算（Activation Checkpointing）以约 $33\%$ 额外计算换取数倍激活显存节省。
- **张量并行与序列并行（TP + SP，[Megatron-LM](https://arxiv.org/abs/1909.08053)）**：按行/列切分层内 Attention 与 MLP 矩阵，并在 LayerNorm/Dropout 等非矩阵区沿序列维切分激活，通信极密，通常限制在单机 NVLink / 超节点域内。
- **上下文并行（CP，[Ring Attention](https://arxiv.org/abs/2310.01889) / DeepSpeed Ulysses）**：沿序列维切分超长上下文，在多卡间异步环形传递 KV 块或做 Head 维 `AllToAll` 重排以突破单卡长文本显存上限。
- **专家并行（EP）**：专用于 MoE，将不同专家分散到不同设备，由 `AllToAll` 按路由分发与回收 Token。

算子层最关键的突破是 [FlashAttention](https://arxiv.org/abs/2205.14135)（以及面向 Hopper 异步 Tensor Core 与 FP8 流水化的 [FlashAttention-3](https://arxiv.org/abs/2407.08608) 和 Blackwell 时代演进）：它直击标准注意力 $S = QK^T \in \mathbb{R}^{N\times N}$ 反复读写 HBM 的 IO 瓶颈，把 $QK^T$、$\text{softmax}$ 与乘 $V$ 融合进片上 SRAM 算子，正向不落盘中间大矩阵、反向按块重算，并利用 **Online Softmax Tiling** 在线合并分块统计量，严格等价于全局 $\text{softmax}$：

$$
\begin{aligned}
m(x) &= \max(m(x_1), m(x_2)) \\
\mathbf{f}(x) &= \left[e^{m(x_1)-m(x)}\mathbf{f}(x_1),\ e^{m(x_2)-m(x)}\mathbf{f}(x_2)\right] \\
l(x) &= e^{m(x_1)-m(x)}l(x_1) + e^{m(x_2)-m(x)}l(x_2)
\end{aligned}
$$

## 后训练与强化学习

预训练基座只学会了按互联网分布续写文本，要变成听从指令、符合偏好、擅长长链路推理与工具调用的实用模型，必须走完现代后训练管线：**冷启动 SFT / 拒绝采样与蒸馏 $\to$ 偏好对齐与奖励建模（RLHF / DPO / PRM）$\to$ 大规模可验证强化学习（RLVR）与多轮 Agentic RL**（前沿追踪极推荐 Nathan Lambert 的 [Interconnects](https://www.interconnects.ai/)）。与 2023 年“后训练只占总算力不到 $1\%$、仅做格式对齐”不同，2025–2026 年大规模 RL 已成为与预训练并驾齐驱的核心放大器。

### 微调、蒸馏与 PEFT

**监督微调（SFT）** 的核心早就不是“堆几十万条通用问答”，而在于指令多样性、系统提示词遵循、拒答边界以及长思维链（Long CoT）冷启动轨迹的质量——糟糕或模板化的 SFT 反而会提前锁死模型探索空间，拉低后续 RL 的上限。工业界最常用的 SFT 数据飞轮是 **拒绝采样微调（Rejection Sampling / RFT）** 与 **跨尺度蒸馏（Distillation）**：让大模型（或上一轮 RL 策略）对每道题采样数十条轨迹，经由单元测试、形式化检验或奖励模型过滤出正确且简洁的解法，再喂给下一轮 SFT 或直接压缩到轻量稠密小模型里。更进一步，**On-Policy Distillation**（让小模型自己生成轨迹，只用教师模型在这些自产前缀上的 token 分布做逆 KL 对齐）能显著缓解传统离线蒸馏的暴露偏差（Exposure Bias），常常以极低成本复现远超纯小模型 RL 的推理能力。

当算力受限或需要面向垂类做多租户快速适配时，**参数高效微调（PEFT）** 只更新极小比例增量参数（综述见 [arXiv:2303.15647](https://arxiv.org/abs/2303.15647)）：

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Large-Language-Models/peft.png)

其中 [**LoRA**](https://arxiv.org/abs/2106.09685) 通过低秩分解 $W' = W + A_{d\times r}B_{r\times d}$（$r \ll d$）冻结基座并在推理期无损合并，是绝对主力。一个常见误解是“LoRA 一定弱于全量微调”——Thinking Machines Lab 的 [LoRA Without Regret](https://thinkingmachines.ai/blog/lora/) 指出，只要把 LoRA 挂到全部线性层（尤其是 MLP 而非仅 $Q/V$）、合理抬高学习率并让秩 $r$ 匹配任务容量，LoRA 在后训练与 RL 中常常匹敌全参微调的样本效率与峰值；[**QLoRA**](https://arxiv.org/abs/2305.14314) 将冻结基座压至 4-bit（NF4）配分页优化器压低单卡显存门槛；早期路线还有 [Adapters](https://arxiv.org/abs/1902.00751) 与 [Prefix-Tuning](https://arxiv.org/abs/2104.08691)。

### 模型合并、剪枝与稀疏扩容

在标准预训练与后训练之外，开源社区与工业界还沉淀了一批直接在参数空间做加减乘除的高性价比“模型手术”技术（系统综述见 [*Model Merging in LLMs, MLLMs, and Beyond*（arXiv:2408.07666）](https://arxiv.org/abs/2408.07666)）：

- **参数空间合并（Model Merging）**：无需回放原始训练数据，直接把同源基座在不同专长（如代码、数学、中文对话）上微调出的多个检查点融合成单一全能模型，也常被大厂用来融合多阶段 RL 权重以缓解能力遗忘与“对齐税”。方法从基础的线性加权平均 / Model Soups 与球面线性插值 **SLERP**，演进到专门消除多任务增量向量（Task Vectors）符号冲突的 [**TIES-Merging（arXiv:2306.01708）**](https://arxiv.org/abs/2306.01708)（修剪微幅改动 $\to$ 投票统一正负号 $\to$ 仅平均同号分量）以及随机丢弃 $90\%$ 以上冗余增量并等比放大的 [**DARE（arXiv:2311.03099）**](https://arxiv.org/abs/2311.03099)。
- **稀疏扩容（[Sparse Upcycling, arXiv:2212.05055](https://arxiv.org/abs/2212.05055)）**：从零训练超大 MoE 的冷启动算力高昂且前期路由易震荡；Upcycling 做法是把已经充分预训练好的稠密模型 FFN 权重复制多份作为初始专家、再挂上随机初始化的门控路由器继续训练，能以远低于从零训练的成本平滑跃升至更大容量的 MoE 架构。
- **结构化剪枝 + 轻量蒸馏**：要从旗舰大模型派生出端侧或高并发小尺寸型号，与其重新跑万亿 Token 预训练，不如先剪后蒸。NVIDIA 的 [**Minitron（arXiv:2407.14679）**](https://arxiv.org/abs/2407.14679) 验证了“宽度（隐藏维 / 注意力头 / FFN 通道）+ 深度（层数）联合结构化剪枝，再拿原教师模型做仅占原预训练不到 $3\%$ Token 量的轻量前向蒸馏恢复”的配方，在同等推理尺寸下显著优于从零预训练的小模型。

### 奖励建模与偏好对齐

面对开放写作、对话风格、安全性等难以写成确定性单测的目标，对齐仍高度依赖偏好学习与奖励建模。奖励信号的粒度本身经历了三次跃迁：**结果奖励模型（ORM）** 只在整条回答结束时打一个标量分，信用分配稀疏；**过程奖励模型（PRM）** 在推理链的每一步中间结论上打分（奠基工作为 OpenAI 的 [*Let's Verify Step by Step*](https://arxiv.org/abs/2305.20050)），既可辅助推理期 Best-of-N / 树搜索，也能细粒度定位推理出错步骤，但人工标注过程监督极其昂贵；近年则演进为 **生成式奖励模型（Generative RM / Rubric-based LLM-as-a-Judge）**，让强模型先按细化评分准则（Rubrics）写出判断理由再打分，兼具可解释性与更强的抗作弊能力。

算法路线上，传统 **RLHF（PPO）** 由 OpenAI [**InstructGPT**](https://arxiv.org/abs/2203.02155) 奠基（Anthropic 随后提出以 AI 宪法准则替代部分人工标注的 [**Constitutional AI / RLAIF**](https://arxiv.org/abs/2212.08073)）：先用人类偏好对 $(y_w \succ y_l)$ 按 Bradley-Terry 模型训练奖励模型 $R_\phi$，再以 PPO 搭配广义优势估计（GAE）与参考策略 KL 惩罚优化目标 $\max_\theta \mathbb{E}[R_\phi(x, y)] - \beta D_{\text{KL}}(\pi_\theta \| \pi_{\text{ref}})$，但同时维护 Policy、Reference、Reward、Critic 四个模型工程代价沉重。2023 年的 [**DPO**](https://arxiv.org/abs/2305.18290) 利用 KL 正则最优策略的闭式解消去显式奖励模型与在线采样，将偏好优化化简为一步监督对比损失：

$$
\mathcal{L}_{\text{DPO}}(\theta) = -\mathbb{E}_{(x, y_w, y_l)}\!\left[\ln \sigma\!\left(\beta \ln\frac{\pi_\theta(y_w \mid x)}{\pi_{\text{ref}}(y_w \mid x)} - \beta \ln\frac{\pi_\theta(y_l \mid x)}{\pi_{\text{ref}}(y_l \mid x)}\right)\right]
$$

随后涌现出省去 Reference 模型的 [**SimPO**](https://arxiv.org/abs/2405.14734)、仅需单边正负反馈的 [**KTO**](https://arxiv.org/abs/2402.01306) 等变体。不过工业界很快形成共识：**纯离线偏好优化（Offline DPO）容易在分布外样本上过拟合且天花板偏低**——真正要榨干对齐潜力，仍需要 **Online / Iterative 偏好优化**（不断用当前策略重新采样并由强裁判实时打分，让训练分布紧跟策略分布），同时严防常见的 **Reward Hacking**（例如为了讨好裁判模型而疯狂拉长篇幅、堆砌华丽格式或讨好式迎合用户即 [Sycophancy](/LLM-Reading-Digest/#对齐与监控)）。

### 可验证强化学习

2025–2026 年后训练范式的分水岭是 **RLVR（Reinforcement Learning with Verifiable Rewards，可验证奖励强化学习）**：在数学证明、算法竞赛、软件工程与终端操作等客观领域，直接用编译器、单元测试、符号化检验器或形式化证明内核给出 $0/1$ 确定性奖励，绕开神经奖励模型被刷分的死穴，让模型通过大规模试错自发涌现反思、回溯、假设检验等长程推理行为。

算法上，[**DeepSeek-R1**](https://arxiv.org/abs/2501.12948) 普及的 **GRPO（Group Relative Policy Optimization）** 彻底去掉了显存与调参开销巨大的 Critic 网络——对同一道题 $q$ 从旧策略采样一组 $G$ 条轨迹 $\{o_1, \dots, o_G\}$，直接拿组内均值与标准差构造优势函数，再沿用 PPO 风格的截断重要性采样目标：

$$
\hat{A}_{i,t} = \frac{r_i - \operatorname{mean}(\mathbf{r})}{\operatorname{std}(\mathbf{r})}, \qquad
\mathcal{J}_{\text{GRPO}}(\theta) = \mathbb{E}\!\left[\frac{1}{G}\sum_{i=1}^G \frac{1}{|o_i|}\sum_{t=1}^{|o_i|} \min\!\Big(\rho_{i,t}\hat{A}_{i,t},\ \operatorname{clip}(\rho_{i,t}, 1-\epsilon, 1+\epsilon)\hat{A}_{i,t}\Big) - \beta D_{\text{KL}}\right]
$$

然而当开源社区把 GRPO 推向百步长程推理与超大 MoE 模型时，一连串底层数学缺陷迅速暴露，并催生了 2025–2026 年密集的算法修补：

- **熵坍塌与无效梯度（[DAPO](https://arxiv.org/abs/2503.14476)）**：传统对称裁剪 $[\,1-\epsilon,\,1+\epsilon\,]$ 会扼杀低概率探索 Token 的上升空间，导致策略熵在训练中期断崖式坍塌；同时当一组 $G$ 条轨迹全对或全错时优势恒为 $0$，白白浪费梯度步。DAPO 提出 **Clip-Higher**（放宽上界 $\epsilon_{\text{high}} > \epsilon_{\text{low}}$ 保护探索）、**Dynamic Sampling**（过采样并丢弃准确率 $0$ 或 $1$ 的无效组）、**Token-Level Loss**（避免按序列长度平均稀释长推理链梯度）以及超长截断软惩罚。
- **长度偏差与难度偏差（[Dr.GRPO](https://arxiv.org/abs/2503.20783)）**：*Understanding R1-Zero-Like Training* 进一步指出，GRPO 除以 $|o_i|$ 会对错误回答产生“越长惩罚越小”的畸形激励（诱发无意义啰嗦），而除以 $\operatorname{std}(\mathbf{r})$ 会让极易或极难题获得过大权重；去掉这两个有偏归一化因子后，模型能在显著更短的思考长度下取得更高的推理准确率。
- **MoE 场景下的序列级重要性采样（[GSPO](https://arxiv.org/abs/2507.18071)）**：在 MoE 模型上，哪怕策略权重只微调一步，同一个 Token 路由到的专家组合也可能跳变，导致 Token 级重要性比率 $\rho_{i,t}$ 方差爆炸、训练崩溃。Qwen 团队提出的 **GSPO（Group Sequence Policy Optimization）** 将重要性比率与裁剪粒度从单个 Token 提升到整条序列的几何平均，大幅提升了超大 MoE 在 RL 阶段的收敛稳定性。

### 大规模 RL 系统

当 RL 步数拉长到上万步、单条轨迹长达数万 Token 甚至要与外部容器交互几十轮时，瓶颈迅速从算法转向**分布式 RL 系统工程**。现代大规模 RL 框架（代表作如 [**veRL / HybridFlow**](https://arxiv.org/abs/2409.19256)、**OpenRLHF**、**AReaL**）要解决三个高度棘手的工程难题：

第一是 **Rollout 与训练（Learner）的调度解耦**。传统同步 RL 里，全集群必须等同一批中最长的那条“思考 64K Token 的慢轨迹”生成完才能统一反向传播，造成严重长尾空泡（Straggler Bubble）。新一代架构普遍演化为**流式异步训推分离（Async Rollout-Learner Disaggregation）**：推理节点（vLLM / SGLang）源源不断把完成的轨迹推入样本队列，训练节点（Megatron / FSDP）持续消费更新并周期性广播新权重；代价是引入了一定程度的 **Off-Policy 策略滞后（Staleness）**，需要用重要性采样截断或最大版本差阈值加以约束。

第二是极易踩坑的**训推数值不一致（Training-Inference Mismatch）**。为了加速 Rollout，推理引擎常开启 FP8 量化与特定融合算子，而训练引擎以 BF16 计算梯度——哪怕权重完全相同，两者给出的 Token 概率 $\pi_{\text{infer}}(y_t)$ 与 $\pi_{\text{train}}(y_t)$ 也会出现细微偏移，放大到长序列后足以让重要性比率失真甚至引发梯度爆炸。工程上通常通过统一确定性内核、用推理侧真实采样概率做 IS 修正（如 Rollout Importance Sampling）或在敏感层保持更高精度来压制漂移。

第三是从单轮问答走向**多轮 Agentic RL**。在编码、终端排障与浏览器操控任务中，模型要与真实 Docker 沙盒、Repo 测试套、搜索工具交互数十回合：训练时必须对环境返回的工具输出（Observation Tokens）**严格做 Loss Mask**（只对模型自身生成的思考与动作 Token 反传梯度），并配套高并发秒级沙盒池、防逃逸安全隔离与轨迹重放机制；正是这种在真实环境闭环里跑通的端到端 RL，驱动了新一代 Coding Agent 与长程自主代理的能力跃升。

## 推理与量化

### Prefill 与 Decode 瓶颈

理解一切推理优化，只需先记住 LLM 推理两个截然不同的物理阶段（清晰算术推导推荐 Kipply 的 [Transformer Inference Arithmetic](https://kipp.ly/p/transformer-inference-arithmetic)）：

- **Prefill（预填充，决定首字延迟 TTFT）**：并行处理全部输入 Prompt，核心运算是大矩阵乘大矩阵（GEMM），算术强度极高，属于 **Compute-Bound（算力受限）**。
- **Decode（自回归解码，决定吐字速度 TPOT）**：每步仅生成 1 个新 Token，小 Batch 下退化为矩阵乘向量（GEMV）——每吐一个字都要把整个模型权重 + 历史 KV Cache 从 HBM 完整搬一遍到计算单元，算术强度极低，是典型的 **Memory-Bandwidth-Bound（显存带宽受限）**。只有把 Batch Size 凑大到超过硬件的“算力/带宽比”（通常数十到上百），解码才逐步转回算力受限。

### 解码与采样策略

模型每步前向算完输出层后，得到词表维度的原始分数（Logits）$z \in \mathbb{R}^{|V|}$。在经由温度参数 $T > 0$ 缩放为概率分布后，如何从中选出下一个 Token 直接决定了生成的确定性、创造力与稳定性：

$$
p_i = \frac{\exp(z_i / T)}{\sum_{j=1}^{|V|} \exp(z_j / T)}
$$

- **Greedy 与 Beam Search**：贪心解码（等价于 $T \to 0$）每步只取概率最大词，确定性强却极易陷入平庸复读；Beam Search 同时保留多条累计对数概率最高的候选束，在早年机器翻译里是标配，但在开放长文本生成中往往偏爱保守短句且显存成倍放大，现代对话与推理 LLM 已极少采用。
- **Top-$k$ 与 Top-$p$（Nucleus Sampling）**：Top-$k$ 只从概率最高的固定 $k$ 个词里采样，无法适应“有的位置几乎唯一确定、有的位置百花齐放”的熵变；Top-$p$ 按累计概率截断至最小集合 $\sum_{i \in S} p_i \ge p$，能随分布平坦度动态伸缩，但当温度 $T$ 调高时，长尾噪声词的累计概率会膨胀，反而把胡言乱语的词放进候选池。
- **Min-$p$ 采样（[arXiv:2407.01082](https://arxiv.org/abs/2407.01082)）**：近年在开源社区与高温采样场景广受好评的自适应截断法——以当前最高概率词 $p_{\max}$ 为基准设定相对下限，仅保留满足 $p_i \ge p_{\min} \cdot p_{\max}$ 的候选词。当模型高度笃定时（如 $p_{\max} = 0.95$），阈值自动收紧过滤杂质；当模型面对开放创意分岔时（如 $p_{\max} = 0.15$），候选池自然放宽，从而在高温度下兼顾创意与连贯性。
- **惩罚项与推理模型采样实践**：传统对话常加 Repetition / Presence / Frequency Penalty 抑制复读，但在代码与数学推理里盲目拉高重复惩罚会误伤合法变量名与反复出现的符号；对于长思维链推理模型，贪心解码（$T = 0$）反而常诱发死循环复读，实践中普遍推荐适度非零温度（如 $T \in [0.6, 1.0]$ 配合 `top_p = 0.95`）既稳住单次生成，又支撑 Best-of-$N$ 并行探索。

### 云端推理引擎

围绕上述物理瓶颈，现代高吞吐推理引擎（**vLLM**、**SGLang**、**TensorRT-LLM**、**DeepInfer**）已形成一套成熟标配：

- **Continuous Batching 与 Chunked Prefill**：按 Iteration 级别动态插队/退出请求，不再傻等同批最长请求结束；同时把超长 Prefill 切成小块与 Decode 混批调度，避免长输入阻塞正在吐字的用户。
- **PagedAttention 与 Prefix Caching**：像操作系统虚拟内存分页一样按定长 Block 动态管理 KV Cache，消除显存碎片（[vLLM 论文](https://arxiv.org/abs/2309.06180)，底层 v1 块管理源码拆解见本站 [《vLLM 推理引擎和 Ascend 插件》](/vLLM-meets-Ascend/)）；多轮对话与相同 System Prompt 则通过 **Prefix Caching / [RadixAttention（SGLang）](https://arxiv.org/abs/2312.07104)** 直接零开销复用历史 KV 块。
- **PD 分离（Prefill/Decode Disaggregation）**：将算力密集的 Prefill 与显存带宽密集的 Decode 拆到不同规格、不同并行策略的机器池执行，通过 RDMA 传输 KV Cache，彻底消除两阶段互相干扰（代表论文 [DistServe](https://arxiv.org/abs/2401.09670)）。
- **结构化输出与确定性推理**：通过有限状态机（FSM）或文法掩码在采样前屏蔽非法 Token，以接近零额外延迟保证输出严格符合 JSON Schema；而针对线上连 `temperature=0` 都会因动态 Batch 切分引发浮点非结合律漂移的顽疾，Horace He 的 [Defeating Nondeterminism in LLM Inference](https://thinkingmachines.ai/blog/defeating-nondeterminism-in-llm-inference/) 给出了 Batch-Invariant 内核设计思路（已逐步在 DeepInfer 等新一代引擎落地）。

### 图模式、融合算子与分级调度

在引擎调度框架之下，真正把单卡吞吐榨干到硬件天花板靠的是**静态图执行、定制融合内核与全局 KV 池化**三层底层优化：

- **图模式与编译优化（CUDA Graph / `torch.compile` / ACLGraph）**：Decode 阶段单个算子在 GPU 上往往只需几微秒，Eager 模式下 Python 解释与 CPU 逐个发射 CUDA Kernel 的开销反而盖过计算本身，令系统陷入 CPU Launch-Bound。**CUDA Graph**（昇腾侧对应 **ACLGraph**）预先捕获整段前向计算图，执行期 CPU 仅做一次轻量图发射，几乎抹平调度开销；配合 **`torch.compile`（TorchInductor）** 与 **Piecewise CUDA Graph**，可将变长 Attention 与动态 MoE 路由留在图外、其余稠密层分段录图并自动融合，兼顾动态 Batch 灵活度与静态图低延迟。
- **融合算子与底层内核（Fused Kernels）**：在显存带宽受限的 Decode 阶段，每拆出一个独立算子就意味着把中间激活多写回 HBM、再多读回来一次。现代推理引擎大面积采用算子融合：将 `RMSNorm + 残差加 + 量化`、`QKV 投影 + RoPE + KV Cache 写入`、`SwiGLU 门控激活` 合并为单次访存内核；热点算子更是卷到汇编与 DSL 级——例如面向变长 PagedAttention 与混合批次的 [**FlashInfer**](https://arxiv.org/abs/2501.01005)、专攻 MLA 吸收解码的 `FlashMLA`、面向 MoE 变长专家矩阵的 **Fused MoE / Grouped GEMM**（如 `DeepGEMM`），以及基于 **Triton / TileLang** 编写的跨架构定制融合内核。
- **分布式推理并行与分级 KV 卸载**：千亿至万亿级 MoE 推理普遍从传统纯 TP 演进为 **Attention DP + MoE 大 EP（Wide-EP）**，避免 MLA 潜向量在 TP 下跨卡冗余存储，并通过异步通信内核（如 DeepEP）将跨机专家路由隐藏在矩阵计算背后；面对超长上下文与多轮 Agent 对话，单卡 HBM 装不下海量历史前缀，业界进一步引入以 KV Cache 为中心的**分级存储与全局池化**（代表架构如 [**Mooncake**](https://arxiv.org/abs/2407.00079) 与 **LMCache**），将温热 KV 块异步卸载到主机 DRAM、NVMe SSD 乃至分布式 RDMA 显存池，跨请求秒级复用以压低首字延迟。

### 投机解码

为了打破自回归逐字串行受限于显存带宽的魔咒，[Speculative Decoding](https://arxiv.org/abs/2211.17192) 借“小步快猜 + 大模型单次并行验证”用空闲算力换低延迟，经拒绝采样严格保证与目标模型数学同分布。草稿生成路线已从早期独立小模型，演进到复用目标模型隐状态的轻量预测头（[**Medusa**](https://arxiv.org/abs/2401.10774)、[**EAGLE-3**](https://arxiv.org/abs/2503.01840)）以及预训练期原生自带的 **MTP** 头。

### 模型量化

量化将高精度权重或激活（FP16/BF16）映射到更低比特（FP8/INT8/INT4/FP4），直接按比例压缩显存占用与解码搬运量（工程详解可参考 [大模型量化基础](https://www.cnblogs.com/rossiXYZ/p/18889724) 与 [大模型量化方案](https://www.cnblogs.com/rossiXYZ/p/18916637)）。对单层重构损失做二阶泰勒展开（收敛处一阶项约 $0$）：

$$
\Delta \mathcal{L} \approx \frac{1}{2}\,\delta w^T H \,\delta w, \qquad H = 2 X^T X
$$

由此可见量化真正的敌人并非权重本身，而是**输入激活中极少数通道上比均值大数十倍的异常尖峰（Outliers）**。主流算法分别从不同角度化解它：基础基线为 **RTN**；[**GPTQ**](https://arxiv.org/abs/2210.17323) 逐列量化并用 $H^{-1}$ 将舍入误差补偿给剩余列；[**AWQ**](https://arxiv.org/abs/2306.00978) 识别约 $1\%$ 显著权重通道做等效缩放 $Q(W \cdot \text{diag}(s))(\text{diag}(s)^{-1}X)$ 再将 $s^{-1}$ 吸收进 RMSNorm，实现高速 W4A16；[**SmoothQuant**](https://arxiv.org/abs/2211.10438) 把激活尖峰平滑迁移至权重侧以支持 W8A8 INT8；[**SpinQuant**](https://arxiv.org/abs/2405.16406) / QuaRot 引入正交旋转矩阵（如 Hadamard 变换）把尖峰能量均匀打散到全通道，把 4-bit 激活与 KV Cache 量化推向可用；而在 Hopper（FP8）与 Blackwell / 昇腾 950（FP4 / MXFP4）上，**原生低比特浮点**凭借自带指数位动态范围成为云端默认选择。

端侧本地部署（**llama.cpp** / **Ollama** / **KTransformers**）则以 **GGUF** 生态为主，分为传统分块 `Q4_0 / Q4_1`、双层超块混合精度 **`Q4_K_M`**（最常用甜点，对敏感层自动提至 `Q6_K`）以及结合重要性矩阵与 `E8` 格点码本的极致低比特 **`IQ2`**（[llama.cpp PR #4773](https://github.com/ggml-org/llama.cpp/pull/4773)，均摊仅 2.0625-bit）：

| GGUF K 系列 | 小块数据量 | 超块含小块数 | 小块辅助量 | 超块辅助量 | 均摊比特数 |
| :---: | :---: | :---: | :---: | :---: | :---: |
| `Q2_K` | $16$ | $16$ | $2 \times$ 4-bit | $2 \times$ 16-bit / $1 \times$ 32-bit | [2.625-bit](https://github.com/ggml-org/llama.cpp/pull/1684#issuecomment-3263707425) |
| `Q3_K` | $16$ | $16$ | $1 \times$ 6-bit | $1 \times$ 16-bit | 3.4375-bit |
| `Q4_K` | $32$ | $8$ | $2 \times$ 6-bit | $2 \times$ 16-bit / $1 \times$ 32-bit | 4.5-bit |
| `Q5_K` | $32$ | $8$ | $2 \times$ 6-bit | $2 \times$ 16-bit / $1 \times$ 32-bit | 5.5-bit |
| `Q6_K` | $16$ | $16$ | $1 \times$ 8-bit | $1 \times$ 16-bit | 6.5625-bit |

## Agent 与上下文工程

当基座模型跨越推理门槛后，应用范式迅速从“单轮 Prompt 问答”转向“在真实环境中多步循环执行任务的 Agent”（入门框架推荐 Lilian Weng 的 [LLM Powered Autonomous Agents](https://lilianweng.github.io/posts/2023-06-23-agent/) 与 Chip Huyen 的 [Agents](https://huyenchip.com/2025/01/07/agents.html)）。

### 工具调用与执行闭环

一个现代 Agent 的本质是 **“规划 $\to$ 调用工具 $\to$ 观察环境反馈 $\to$ 迭代修正”** 的 [**ReAct**](https://arxiv.org/abs/2210.03629) 闭环。在外部知识接入层，经典的 **RAG**（[Lewis et al., 2020](https://proceedings.neurips.cc/paper/2020/file/6b493230205f780e1bc26945df7481e5-Paper.pdf)）靠“切片 + 向量/BM25 混合检索 + Rerank”解耦静态记忆，如今已自然融入 **Agentic RAG**——模型不再被动接收固定 Top-$k$ 片段，而是像工程师一样自主决定何时 `grep`、读文件、查日志或联网取证。

在工具与执行层，早期各家私有的 Function Calling 正加速向开放标准收敛：**MCP（Model Context Protocol）** 统一了模型连接外部数据源与服务的协议，**Agent Skills** 将可复用的领域流程封装为按需加载的模块化技能包，而 **Computer Use（GUI 操控）** 则让模型直接看屏幕、点鼠标、敲键盘去操作没有 API 的桌面软件。与此同时，由于 Agent 直接掌握了终端、文件系统与网络权限，**容器化沙盒隔离、最小权限审批与回滚检查点**也成为生产级 Harness 的标配（一线 Coding Agent CLI 的架构与机制对比详见 [《Coding Agent 速查手册》](/Coding-Agent-Handbook/)）。

### 上下文工程、Agent 记忆与多 Agent 协作

工程落地中最核心的认知升级，是从静态 Prompt Engineering 演进到系统化的 **Context Engineering（上下文工程）**（1,400 余篇论文的系统梳理见 [*A Survey of Context Engineering for LLMs*（arXiv:2507.13334）](https://arxiv.org/abs/2507.13334)）：即便模型号称支持百万上下文，往窗口里无节制堆塞冗长工具输出与历史报错依然会触发注意力稀释（Context Rot），且综述揭示了一个深刻的**能力不对称性**——模型往往能很好理解高度工程化的超长上下文，却在自己生成同等复杂度的长程输出时迅速退化。因此上下文不再是一段静态字符串，而是一条动态管线（**获取与检索 $\to$ 精炼与结构化处理 $\to$ 分层预算管理**），实战中围绕有限注意力预算形成了三板斧：**增量摘要压缩（Compaction）** 及时折叠过期轨迹；**外部状态落盘** 把计划清单与中间产物写入文件系统；**子 Agent（Sub-agent）隔离** 将高噪声的广度检索或独立子任务派发到干净上下文执行，只向主对话返回精炼结论。

与上下文工程紧密交织的是跨会话、长周期的 **Agent 记忆架构**。2025–2026 年的综述 [*Memory in the Age of AI Agents*（arXiv:2512.13564）](https://arxiv.org/abs/2512.13564) 指出，过去简单的“短期 / 长期记忆”二分法已不足以刻画现代自主代理，应当从三个正交维度统一建模（工程组件拆解另见 [《大模型好文摘录》](/LLM-Reading-Digest/)）：

- **载体形态（Forms）**：分为 **Token 级显式记忆**（外置文本日志、Markdown 笔记、知识图谱与向量库，透明易改）、**参数级隐式记忆**（LoRA / 持续微调沉淀进权重）与 **隐状态记忆**（持久化 KV Cache 或 Titans 式神经记忆模块）。
- **功能分工（Functions）**：区分记录客观事实与用户偏好的**事实记忆（Factual）**、提炼自历史成败轨迹与可复用工作流的**经验记忆（Experiential / Skills）**，以及承载当前任务即时推理的**工作记忆（Working）**。
- **动态周期（Dynamics）**：覆盖记忆的**形成写入、周期整合与遗忘修剪、按需检索召回**全闭环；前沿系统正从手写启发式摘要演进为由强化学习端到端学会“何时该记、何时该忘、何时该查”的自主记忆策略。

在多 Agent 编排策略上，一线团队普遍形成共识：**能用确定性工作流（Workflow）解决的，就不要强上全自治多 Agent**；只有在任务路径高度开放、需要并行探索与跨视角交叉验证时，才值得引入 Coordinator + Workers 或蜂群（Swarm）协同。这一方向最值得精读的一线工程复盘是 Anthropic 的三部曲：[Building Effective Agents](https://www.anthropic.com/research/building-effective-agents)、[Effective Context Engineering for AI Agents](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents) 与 [How We Built Our Multi-Agent Research System](https://www.anthropic.com/research/multi-agent-research-system)。

## 具身智能与世界模型

大语言模型与多模态理解突破之后，智能正从数字屏幕走向真实物理世界——**具身智能（Embodied AI / Physical AI）** 试图把大模型的常识推理、空间理解与机器人的高频运动控制统一起来。

### 视觉-语言-动作模型

把大模型接入机器人最早的直觉路线是 [**RT-2**](https://arxiv.org/abs/2307.15818) 与开源代表 [**OpenVLA**](https://arxiv.org/abs/2406.09246)：直接复用视觉-语言模型（VLM）主干，把机械臂末端位姿与夹爪开合离散化为若干个动作 Token，像预测下一个词一样自回归预测下一步动作，从而把互联网图文预训练学到的开放世界语义常识直接迁移给机器人。

但纯自回归离散动作很快撞上两堵墙：一是物理世界的机械操作往往需要 20–50 Hz 的高频平滑连续轨迹，逐 Token 解码延迟太高且容易抖动；二是同一目标存在多条同样合理的抓取路径（多峰动作分布），普通均方误差回归会把两条合理轨迹平均成撞向障碍物的废动作。于是现代具身控制全面融合了 [**Diffusion Policy**](https://arxiv.org/abs/2303.04137) 与 **Flow Matching（流匹配）**，配合 **Action Chunking**（一次预测未来一小段连续动作序列）解决平滑度与多峰分布难题。代表性架构如 Physical Intelligence 的 [**$\pi_0$**](https://arxiv.org/abs/2410.24164)：用 VLM 主干理解图像与自然语言指令，再挂载一个专职的 **Action Expert** 通过 Flow Matching 以 50 Hz 连续输出灵巧手与双臂动作，实现叠衣服、收拾桌面等复杂长程灵巧操作。

在系统架构上，业界普遍收敛向 **System 2 + System 1 双系统分层**（如 Figure Helix、NVIDIA GR00T 等路线）：慢速的 **System 2**（大参数 VLM，约 1–10 Hz）负责看懂开放环境、拆解任务步骤与语义纠错；快速的 **System 1**（轻量视觉-运动策略，50–200 Hz）消费 System 2 输出的隐向量或子目标，负责实时高频闭环力控与平衡。

### 世界模型与仿真数据

限制具身智能迎来类似 LLM“GPT-3 时刻”的最大瓶颈并非模型架构，而是**高质量真实物理交互数据的极度稀缺**——互联网上有几十万亿文本 Token，却几乎没有标注好力反馈与关节轨迹的机器人操作数据，纯靠人类遥操作（Teleoperation）采集既昂贵又难以跨本体（不同自由度、夹爪与传感器形态）泛化。

围绕数据与仿真瓶颈，当前形成两条互补路线：一条是**物理仿真与 Sim2Real**（在 Isaac Gym / MuJoCo 等 GPU 并行物理引擎中做大规模域随机化强化学习，再迁移到真机，在双足/四足运动控制上已高度成熟，但在布料、液体与接触密集型灵巧操作上仍存在仿真物理失真）；另一条则是近年迅速升温的**世界模型（World Models）**——用大规模视频生成模型充当“可交互的神经物理模拟器”，输入当前画面与动作指令即可预测未来环境演化，代表工作包括 Google DeepMind 的 [Genie 2](https://deepmind.google/blog/genie-2-a-large-scale-foundation-world-model/)（单图生成可交互 3D 环境）与 NVIDIA 开源的 [Cosmos 世界基础模型平台](https://arxiv.org/abs/2501.03575)，既可用于大规模合成具身训练视频与反事实推演，也为策略在真机部署前提供低成本虚拟评测场。

## 算力硬件与集群

大模型竞赛的底层底座是算力芯片与超节点互联。近两年硬件演进有三条清晰主线：**① HBM 容量与带宽猛涨**（直击长上下文与 MoE 解码瓶颈）；**② 原生 FP8 / FP4 普及**；**③ 从单机 8 卡迈向机柜级/跨机柜“超节点”全对等互联**。

### 主流 AI 加速卡

下表算力单位均为 **TFLOPS**，除注明外优先标示**稠密（Dense）峰值**（NVIDIA 2:4 结构化稀疏标称值通常为稠密值的 2 倍，横向对比时需留意口径差异）：

| 型号 | 架构 / 定位 | 显存 | 带宽 | FP16 / BF16 | FP8 | FP4 / INT8 |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: |
| **NVIDIA V100** | Volta | 32G HBM2 | 0.9 | 125 (FP16) | — | 62 (INT8) |
| **NVIDIA A100** | Ampere | 80G HBM2e | 2.0 | 312 | — | 624 (INT8) |
| **NVIDIA H100** | Hopper | 80G HBM3 | 3.35 | 989 | 1,979 | 1,979 (INT8) |
| **NVIDIA H200** | Hopper 大显存 | 141G HBM3e | 4.8 | 989 | 1,979 | 1,979 (INT8) |
| **NVIDIA B200** | Blackwell | 192G HBM3e | 8.0 | 2,250 | 4,500 | 9,000 (FP4) |
| **NVIDIA B300** | Blackwell Ultra | **288G** HBM3e | 8.0 | ~2,250 | ~4,500 | **15,000** (FP4) |
| **NVIDIA Rubin** | Rubin (R200) | 288G **HBM4** | **22** | — | ~17,500 | **35,000 / 50,000** (FP4) |
| **昇腾 910B** | 达芬奇 | 64G HBM2e | 0.4 | ~320 | — | ~640 (INT8) |
| **昇腾 910C** | 双 Die 合封 | 128G HBM2e | ~1.2 | ~800 | — | ~1,600 (INT8) |
| **昇腾 950PR** | Prefill 优化 | ~112G HiBL | — | — | ~1,000 | ~1,560 (FP4) |
| **昇腾 950DT** | 训练 / Decode | 144G HiZQ | **4.0** | — | 1,000 | **2,000** (FP4) |
| **TPU v5p** | Google 第 5 代 | 95G HBM | 2.77 | 459 | — | 918 (INT8) |
| **TPU v6e** | Trillium 高能效 | 32G HBM | 1.64 | 918 | — | 1,836 (INT8) |
| **TPU v7** | Ironwood | 192G HBM | 7.38 | 2,307 | **4,614** | — |
| **AMD MI300X** | CDNA 3 | 192G HBM3 | 5.3 | 1,307 | 2,615 | 2,615 (INT8) |
| **AMD MI325X** | CDNA 3 升级 | 256G HBM3e | 6.0 | 1,307 | 2,615 | 2,615 (INT8) |
| **AMD MI355X** | CDNA 4 | **288G** HBM3e | 8.0 | 2,517 | **5,033** | **10,066** (FP4) |

> 表中带宽单位为 **TB/s**；A800 / H800 算力同 A100 / H100（仅互联降速），Rubin FP4 标注为「训练 / 推理」峰值。

几个值得单独点出的硬件格局变化：NVIDIA 在 **B300（Blackwell Ultra）** 上把单卡 HBM3e 拉到 288 GB 并把 FP4 推理算力进一步推高，而下一代 **Vera Rubin（R200）** 更是靠 HBM4 把单卡带宽跃升至 22 TB/s；**华为昇腾** 则走出了一条“以系统超节点补单卡工艺”的差异化路线——2025 年推出的 **CloudMatrix 384** 超节点把 384 颗昇腾 910C 通过高速统一总线（UB / MatrixLink）做成全对等互联域（总算力约 300 PFLOPS BF16），在超大规模 MoE 推理上展现出极强的吞吐效率，而 2026 年登场的 **昇腾 950PR / 950DT** 更是补齐了自研 HBM（HiBL / HiZQ）、SIMD/SIMT 双编程模型以及原生 FP8 / HiF8 / FP4 精度支持；Google **TPU v7（Ironwood）** 与 AMD **MI355X** 也在大显存与原生低比特上全面跟进。

### 集群互联与系统瓶颈

当模型参数跃升至千亿乃至万亿级，决定真实训练速度与推理吞吐的早已不只是单卡标称 FLOPs，而是由**存储墙、互联墙与功耗墙**共同划定的系统边界：

- **存储墙（片上 SRAM vs HBM）**：过去十年芯片算力飙升了数百倍，HBM 显存带宽增速却远慢于算力，形成悬殊的“算力/带宽剪刀差”。这也是为什么推理 Decode 极易卡在 HBM 带宽、算子层不得不靠 FlashAttention 反复压榨片上几十 MB 的超高速 SRAM，且新一代加速卡宁愿花重本堆叠 HBM3e / HBM4 也要优先保带宽。
- **超节点 Scale-Up 与跨机 Scale-Out**：单机 8 卡早装不下超大 MoE，硬件正全面走向机柜级“超节点”全对等互联——NVIDIA 从 NVLink 4（900 GB/s）一路升级到 Blackwell NVLink 5（1.8 TB/s，GB200/GB300 NVL72 实现 72 卡统一共享域）与 Rubin NVLink 6（3.6 TB/s）；华为凭自研**灵衢统一总线（UB）** 构建 384 卡对等的 CloudMatrix 384；Google TPU 则靠多维环面 **ICI** 与光路交换机（OCS）直连近万颗芯片。跨超节点则依赖 400G / 800G InfiniBand 或 RoCEv2 无阻塞 Fat-Tree 网络，底层通过 `AllReduce`、`AllGather`、`ReduceScatter`（支撑 DP/ZeRO/TP）与 `AllToAll`（支撑 MoE 专家路由分发）四类集合通信原语把上万张卡粘合成一台巨型计算机。
- **功耗墙与液冷基建**：前沿单卡 TDP 已跨入千瓦时代，单机柜功率从风冷时代的十余千瓦暴涨至 120 kW 以上，直接倒逼数据中心全面切向液冷散热与变电站级供电配套；行业衡量算力底座的核心指标，也随之从单纯的“纸面峰值算力”转向**有效算力利用率（MFU）** 与 **每瓦每美元产出的 Token 吞吐**。

## 行业大事记

| 日期 | 厂商 | 事件 |
| :---: | :---: | :--- |
| 2017-06-12 | Google | 发表 [*Attention Is All You Need*](https://arxiv.org/abs/1706.03762)，确立 Transformer 架构 |
| 2020-05-28 | OpenAI | 发布 [GPT-3](https://arxiv.org/abs/2005.14165)（175B），验证规模化预训练与上下文学习 |
| 2022-11-30 | OpenAI | 发布 [ChatGPT](https://openai.com/index/chatgpt/)，引爆生成式 AI 与对话交互浪潮 |
| 2023-02-24 | Meta | 开源 [LLaMA](https://arxiv.org/abs/2302.13971)，拉开开源大模型社区生态序幕 |
| 2023-03-14 | OpenAI | 发布 [GPT-4](https://openai.com/index/gpt-4/)，奠定多模态与复杂推理早期上限 |
| 2023-12-06 | Google | 发布 [Gemini 1.0](https://blog.google/technology/ai/google-gemini-ai/)，确立原生多模态主线 |
| 2024-02-15 | OpenAI | 预览视频生成模型 [Sora](https://openai.com/index/video-generation-models-as-world-simulators/)，引爆时空 DiT 路线 |
| 2024-03-04 | Anthropic | 发布 [Claude 3](https://www.anthropic.com/news/claude-3-family)（Opus / Sonnet / Haiku 三杯体系） |
| 2024-05-07 | DeepSeek | 开源 [DeepSeek-V2](https://arxiv.org/abs/2405.04434)（236B MoE），首提 MLA 引发行业降价潮 |
| 2024-05-13 | OpenAI | 发布 [GPT-4o](https://openai.com/index/hello-gpt-4o/)，实现图文与实时语音端到端统一 |
| 2024-06-20 | Anthropic | 发布 [Claude 3.5 Sonnet](https://www.anthropic.com/news/claude-3-5-sonnet)，树立编码与 Artifacts 交互标杆 |
| 2024-07-23 | Meta | 开源 [Llama 3.1](https://arxiv.org/abs/2407.21783)（最高 405B），首个开源超大稠密旗舰 |
| 2024-09-12 | OpenAI | 发布 [o1-preview](https://openai.com/index/introducing-openai-o1-preview/)，开启 RL 驱动的测试时扩展时代 |
| 2024-12-26 | DeepSeek | 开源 [DeepSeek-V3](https://arxiv.org/abs/2412.19437)（671B MoE），落地原生 FP8 与 MTP |
| 2025-01-15 | MiniMax | 开源 [MiniMax-01](https://github.com/MiniMax-AI/MiniMax-01)（456B），验证 4M 线性混合注意力 |
| 2025-01-20 | DeepSeek | 开源 [DeepSeek-R1](https://api-docs.deepseek.com/news/news250120/)（MIT），以 GRPO 引爆开源推理热潮 |
| 2025-02-24 | Anthropic | 发布 [Claude 3.7 Sonnet](https://www.anthropic.com/news/claude-3-7-sonnet) 与 Claude Code，首推混合思考 |
| 2025-02-24 | DeepSeek | [开源周](https://github.com/deepseek-ai/open-infra-index) 连续开源 FlashMLA / DeepEP / DeepGEMM / DualPipe / 3FS |
| 2025-03-25 | DeepSeek | 发布 [DeepSeek-V3-0324](https://api-docs.deepseek.com/news/news250325/)，大幅强化前端编码与函数调用 |
| 2025-03-25 | Google | 发布 [Gemini 2.5 Pro](https://blog.google/innovation-and-ai/models-and-research/google-deepmind/gemini-model-thinking-updates-march-2025/)，百万上下文叠加长推理 |
| 2025-04-05 | Meta | 开源 [Llama 4](https://ai.meta.com/blog/llama-4-multimodal-intelligence/)（Scout / Maverick），全面切向多模态 MoE |
| 2025-04-16 | OpenAI | 发布 [o3 与 o4-mini](https://openai.com/index/introducing-o3-and-o4-mini/)，推理链原生融合图像与工具调用 |
| 2025-04-29 | Alibaba | 开源 [Qwen3 全系列](https://qwenlm.github.io/blog/qwen3/)（0.6B–235B），支持思考模式自由切换 |
| 2025-05-22 | Anthropic | 发布 [Claude 4](https://www.anthropic.com/news/claude-4)（Opus / Sonnet 4），长程编码大幅跃升 |
| 2025-05-28 | DeepSeek | 发布 [DeepSeek-R1-0528](https://api-docs.deepseek.com/news/news250528/)，显著抬高深度思考与幻觉抑制 |
| 2025-07-09 | xAI | 发布 [Grok 4](https://x.ai/news/grok-4)，依托大规模强化学习拉升推理上限 |
| 2025-07-11 | Moonshot | 开源 [Kimi K2](https://moonshotai.github.io/Kimi-K2/)（1T MoE），首个万亿级 Muon 优化器开源模型 |
| 2025-08-07 | OpenAI | 发布 [GPT-5](https://openai.com/index/introducing-gpt-5/)，统一路由整合快响应与深度推理系列 |
| 2025-08-21 | DeepSeek | 发布 [DeepSeek-V3.1](https://api-docs.deepseek.com/news/news250821/)（混合思考 + Agent；9/22 推 [Terminus](https://api-docs.deepseek.com/news/news250922/)） |
| 2025-09-29 | DeepSeek | 发布 [DeepSeek-V3.2-Exp](https://api-docs.deepseek.com/news/news250929/)，实验性引入 DSA 稀疏注意力 |
| 2025-10-17 | DeepSeek | 开源 [DeepSeek-OCR](https://github.com/deepseek-ai/DeepSeek-OCR)，提出光学上下文压缩路线 |
| 2025-10-27 | MiniMax | 开源 [MiniMax M2](https://github.com/MiniMax-AI/MiniMax-M2)，面向编码与高性价比 Agent 场景 |
| 2025-11-18 | Google | 发布 [Gemini 3](https://blog.google/products/gemini/gemini-3/)，强化多模态理解、编码与 Agent 工作流 |
| 2025-11-24 | Anthropic | 发布 [Claude Opus 4.5](https://www.anthropic.com/news/claude-opus-4-5)，拉开高频旗舰迭代序幕 |
| 2025-12-01 | DeepSeek | 开源 [DeepSeek-V3.2](https://api-docs.deepseek.com/news/news251201/)（MIT），正式落地 DSA 稀疏注意力 |
| 2025-12-11 | OpenAI | 发布 [GPT-5.2](https://openai.com/index/introducing-gpt-5-2/)，强化专业知识、编码与长程规划 |
| 2026-01-12 | DeepSeek | 发布 [Engram](https://arxiv.org/abs/2601.07372) 条件记忆论文（与前月 [mHC](https://arxiv.org/abs/2512.24880) 共塑 V4 架构） |
| 2026-01-27 | Moonshot | 发布 [Kimi K2.5](https://www.kimi.com/en/blog/kimi-k2-5)，强化多模态视觉理解与 Agent 蜂群协作 |
| 2026-02-11 | Zhipu | 发布 [GLM-5](https://z.ai/blog/glm-5)，强化开源深度推理与编程代理能力 |
| 2026-02-14 | ByteDance | 发布 Doubao Seed 2.0（6 月推 2.1-Pro；12 月预览 Seed World 1.0） |
| 2026-02-16 | Alibaba | 开源 [Qwen3.5](https://qwen.ai/blog?id=qwen3.5)（397B-A17B 等），融合线性混合注意力 |
| 2026-03-05 | OpenAI | 发布 [GPT-5.4](https://openai.com/index/introducing-gpt-5-4/)，原生引入 Computer Use 与高阶工具协同 |
| 2026-04-16 | Anthropic | 发布 [Claude Opus 4.7](https://www.anthropic.com/news/claude-opus-4-7)，换新分词器并启用自适应思考 |
| 2026-04-24 | DeepSeek | 发布 [DeepSeek-V4 Preview](https://api-docs.deepseek.com/news/news260424/)，落地原生 1M 上下文 |
| 2026-06-26 | DeepSeek | 开源全栈投机解码框架 [DeepSpec](https://github.com/deepseek-ai/DeepSpec) |
| 2026-07-09 | OpenAI | 公开发布 GPT-5.6（Sol / Terra / Luna 分层命名体系成型） |
| 2026-07-24 | Anthropic | 发布 [Claude Opus 5](https://www.anthropic.com/news/claude-opus-5)，半价逼近旗舰 Fable 5 能力 |
| 2026-08-13 | DeepSeek | 发布 [V4-Pro GA](https://api-docs.deepseek.com/news/news260813/)，同日开源插件化 Agent 框架 [dsh](https://github.com/deepseek-ai/deepseek-harness) |
| 2026-08-14 | Zhipu | 发布 [GLM-5.3](https://z.ai/blog/glm-5.3)，面向复杂软件工程与长程 Agent 深度优化 |
| 2026-08-21 | DeepSeek | 发布 [V4-Flash-Vision-Exp](https://api-docs.deepseek.com/news/news260821/)，正式上线多模态视觉 API |
| 2026-09-01 | Anthropic | 发布 [Fable / Mythos 5.1](https://www.anthropic.com/claude-fable-and-mythos-5-1)，大幅压低安全护栏误报率 |
| 2026-09-03 | OpenAI | 发布 GPT-6 世代（Astra 首发；后推 [GPT-6.1 Terra](https://openai.com/index/introducing-gpt-6-1-terra/)） |
| 2026-09-10 | DeepSeek | 发布 [V4.1-Flash](https://api-docs.deepseek.com/news/news260910/)（CED + CSA2 + Engram），开源 [deepseek-recipe](https://github.com/deepseek-ai/deepseek-recipe) |
| 2026-09-21 | xAI | 发布 Grok 4.7，扩展复杂推理与 Grok Build 编码代理生态 |
| 2026-09-22 | Anthropic | 陆续发布 [Claude 5.5 全家桶](https://www.anthropic.com/claude-opus-5-5)（Opus / Sonnet / Haiku 5.5） |
| 2026-10-12 | Meta | 发布 Muse Wonder 系列，转向全新架构与自主编码代理线 |
| 2026-10-16 | DeepSeek | 开源生产级大模型推理引擎 [DeepInfer](https://github.com/deepseek-ai/DeepInfer) |
| 2026-10-17 | DeepSeek | 发布 [V4.1-Flash-1017](https://api-docs.deepseek.com/news/news261017/)，主打“意图驱动编程”与长程推理 |
| 2026-10-23 | Moonshot | 发布 [Kimi K3.1 Pro](https://www.kimi.com/en/blog/kimi-k3-1-pro)（3T 多模态），强化复杂工程与 3D 理解 |
| 2026-10-31 | DeepSeek | 开源高自治代理原型 [dsh-superagent-prototype](https://github.com/deepseek-ai/dsh-superagent-prototype) |
| 2026-11-04 | Tencent | 上线全多模态与桌面操控 [Hunyuan HY4](https://github.com/Tencent-Hunyuan)（11/20 开源权重） |
| 2026-11-09 | Anthropic | 发布 [Claude Fable / Mythos 5.2](https://www.anthropic.com/claude-fable-and-mythos-5-2)，拓展至科研与具身控制 |
| 2026-11-10 | Google | 发布 Gemini 4 家族：[Carbon](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-carbon/) / [Hydrogen](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-hydrogen/) / [Neon](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-neon/)（11/10–18） |
| 2026-11-16 | Alibaba | 发布 [Qwen4-Max](https://qwen.ai/blog?id=qwen4-max)（2.4T / 71B 激活 MoE，原生音视频 + 1M） |
| 2026-11-17 | OpenAI | 发布 [GPT-6.2 Astra 与 Sol](https://openai.com/index/introducing-gpt-6-2-astra-sol/)，确立全系分层产品线 |
| 2026-12-01 | StepFun | 发布旗舰推理与多模态模型 [Step 5](https://github.com/stepfun-ai) 正式版 |
| 2026-12-03 | MiniMax | 开源 [MiniMax M4](https://www.minimax.io/blog/m4)（2.74T 原生多模态 MoE、1M 上下文） |
| 2026-12-11 | OpenAI | 发布 [GPT-6.3 Astra](https://openai.com/index/introducing-gpt-6-3-astra/)，落地原生音视频理解与 24h 自主模式 |
| 2026-12-14 | OpenAI | 发布实时流式桌面操控界面 [Skydive](https://openai.com/index/meet-skydive/)（首批登陆 macOS） |
| 2026-12-14 | DeepSeek | 发布 [V4.1-Flash-1214](https://api-docs.deepseek.com/news/news261214/)，全面优化 Computer Use 与并行工具调用 |
