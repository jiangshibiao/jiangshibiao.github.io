---
categories: AI
cover: https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/covers/Claude-Product-Insights.jpg
date: 2026-07-08 00:40:17
description: 系统梳理 2026 年 Anthropic 的 Claude 模型演进、安全治理与可解释性前沿、产品矩阵与开发生态，以及 Agent 工程实践复盘。
series: 前沿 AI 与大模型
tags: [Review, LLM, Agent]
title: Claude 产品洞察
updated: 2026-12-11
---

## 模型演进路线

2026 年 Anthropic 的发布节奏非常密集：上半年以六到十周的间隔推出 Opus 4.7、4.8 与限量部署的 Mythos / Fable 5，下半年完成 5.0 过渡，并密集交付 Claude 5.5 全家桶与 Fable / Mythos 5.2。本文在模型评测与安全解读上延续参考 AI 评论员 Zvi Mowshowitz 的一线追踪。

| 日期       | 事件                                     |
| ---------- | ---------------------------------------- |
| 2025-11-24 | Claude Opus 4.5 发布                     |
| 2026-01-13 | Claude Cowork 预览上线（macOS / Max）    |
| 2026-04-07 | Project Glasswing 启动，限量开放 Mythos  |
| 2026-04-16 | Claude Opus 4.7 发布（换 tokenizer）     |
| 2026-05-28 | Claude Opus 4.8 发布（主打诚实度）       |
| 2026-06-09 | Fable 5 / Mythos 5 发布（6/12 临时管制） |
| 2026-06-30 | Claude Sonnet 5 发布；Fable 5 次日恢复   |
| 2026-07-24 | Claude Opus 5 发布                       |
| 2026-08-07 | Claude Code 将 Auto Mode 设为付费默认    |
| 2026-09-01 | Fable 5.1 / Mythos 5.1 发布，提出 EFS    |
| 2026-09-16 | Cowork 与 Chat 合并，推出 Docs / Slides  |
| 2026-09-22 | Claude 5.5 全家桶陆续发布（至 10/07）    |
| 2026-10-22 | 向 AAIF 捐赠 Agent Skills 开放标准       |
| 2026-11-09 | Claude Fable 5.2 与 Mythos 5.2 发布      |
| 2026-11-10 | 发布 Sheets / Whiteboards / Data         |
| 2026-11-23 | Claude Ship 发布；EFS 零数据留存公测     |
| 2026-11-30 | Dario 发布前沿限速续篇，预训练推迟六周   |
| 2026-12-08 | 发布 WAG 开放授权标准；Claude Tag GA     |

到 2026 年底，Claude 在役主力收拢为 5.5 家族与 Fable / Mythos 5.2。下表按档位将“御三家”在役型号放在一起，对照定价与 [Artificial Analysis](https://artificialanalysis.ai/leaderboards/models) 智能指数（AA Index）：

| 档位 | 模型 | 入/出（美元/M） | 读缓存 | AA Index |
| --- | --- | :---: | :---: | :---: |
| 极限旗舰 | Claude Fable 5.2 | 8 / 40 | 0.20 | **65** |
| 极限旗舰 | GPT-6.2 Astra | 8 / 40 | 0.40 | 62 |
| 主力旗舰 | Gemini 4 Neon | 3 / 15 | 0.15 | **62** |
| 主力旗舰 | Gemini 4 Carbon | 4 / 20 | 0.20 | 60 |
| 主力旗舰 | Claude Opus 5.5 | 4 / 20 | 0.20 | 59 |
| 高频中杯 | GPT-6.2 Sol | 2 / 10 | 0.10 | **57** |
| 高频中杯 | Claude Sonnet 5.5 | 2 / 10 | 0.10 | 55 |
| 高频中杯 | Gemini 4 Hydrogen | 1.50 / 7.50 | 0.07 | 54 |
| 高频中杯 | GPT-6.1 Terra | 1 / 5 | 0.05 | 51 |
| 极速小杯 | Claude Haiku 5.5 | 0.10 / 0.50 (≤100k)<br>0.50 / 2.50 (>100k) | 0.01<br>0.05 | **37** |
| 极速小杯 | GPT-6 Luna | 0.10 / 0.50 | 0.01 | 28 |

AA Index 取 2026 年 12 月各模型最高推理档实时整数分。下图按同档位聚类、同厂商同色，对比六款主力在八项代表性基准上的表现（与本站[《大模型通用能力排名》](/AI-Benchmarks-Ranking/) 2026-12 审校版同口径）：

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Claude-Product-Insights/big3-benchmarks-2026-12.png)

从图里的分化可以直接看出三家的基本盘：Anthropic 守住了真实仓库编码，Google 靠 Gemini 4 Neon / Carbon 在多步 Agent 与性价比上反超，Fable 5.2 则是高出一档的重量级模型。

### Opus / Sonnet / Haiku 主系列

4 月 16 日发布的 [Opus 4.7](https://www.anthropic.com/news/claude-opus-4-7)（$\$5/\$25$）引入了几个贯穿全年的底层改动：

+ **首次更换 tokenizer**：同样文本会被切分为原版的 $1.0 \sim 1.35\times$ token。Simon Willison 实测英文膨胀约 1.4 倍、Python 代码 1.28 倍，而简体中文几乎不变（1.01 倍）；他直言名义单价没变，但对英文用户 *"this token inflation means we can expect it to be around 40% more expensive"*。
+ **强制启用 adaptive thinking**：取消了手动指定固定思考预算（thinking budget）的模式，改为由模型根据任务难度自主决定思考深度，并新增 `xhigh` 档。这一改动争议不小，Ethan Mollick 抱怨模型经常把非代码、非数学任务判成 low effort 草草应付。
+ **视觉分辨率大涨**：最大图像长边拉高至 2,576px（约 3.75 megapixels），是此前 Claude 模型的三倍以上。
+ **首个搭载 Glasswing 网络安全护栏的通用模型**：内置自动拦截高危网络安全请求的分类器，安全研究人员可申请 Cyber Verification Program 解除限制。

六周后，5 月 28 日的 [Opus 4.8](https://www.anthropic.com/news/claude-opus-4-8) 补上了两项关键的 Agent 能力：支持单会话调度数百并行子代理的 Dynamic workflows，以及在对话中途插入 `system entries` 而不破坏 prompt cache；同时将[诚实度](#诚实度-Honest)作为头号卖点。但从 Opus 4.8 到 7 月底半价逼近 Fable 5 的 [Opus 5](https://www.anthropic.com/news/claude-opus-5)，过度对冲与居高临下的“说教腔”让不少开发者难以忍受，Steve Yegge 对 4.8 的吐槽一度出圈：

> *It is shitty to work with… Opus doesn't know when to shut the fuck up and call something good… It's the smartest model we've ever seen… But it's a real asshole.*

9 月下旬发布的 [Opus 5.5](https://www.anthropic.com/claude-opus-5-5) 彻底扭转了口碑。Sholto Douglas 用四个字总结这次改动：*"we fixed the writing"*——纠偏了延续两代的说教腔，一向苛刻的 Zvi 也在 *[Claude Opus 5.5 Should Raise Your Ambitions](https://thezvi.substack.com/p/claude-opus-55-should-raise-your)* 里给出年度最一边倒的好评。

成本同样大幅下降。读缓存单价压到 0.20 美元（降幅 60%），配合更紧凑的输出——Box 实测比 Opus 5 少用 63% token、提速 30%——长程编程单任务成本较 Opus 5 直降 78%。内部测试甚至让它花 9.5 小时将 HAProxy 从 C 重写为 Rust，总费用比 Fable 5.1 便宜一半。视觉与 3D 理解同步跟上后，它成了毫无疑问的日常主力。

中杯与小杯则继续压低高频执行的成本和延迟：6 月底 [Sonnet 5](https://www.anthropic.com/news/claude-sonnet-5) 将中杯定价永久降至 $\$2/\$10$，随后的 [Sonnet 5.5](https://www.anthropic.com/claude-sonnet-5-5) 把读缓存腰斩至 0.10 美元，并因网络能力追平 Opus 5 成为首个出厂自带高阶 cyber 护栏的中杯；[Haiku 5.5](https://www.anthropic.com/claude-haiku-5-5) 主打极速轻量调用，例如在 Devin Fusion 中配合 Opus 5.5 承担高频低延迟任务，同价位下 AA Index 领先 GPT-6 Luna 9 分。

### Mythos / Fable 支线

这条支线始于 4 月 7 日的 [Project Glasswing](https://www.anthropic.com/glasswing)。当时未公开发布的 Mythos Preview 在数周内自主挖出数千个零日漏洞，其中包括 OpenBSD 中潜伏 27 年的远程宕机漏洞、FFmpeg 中潜伏 16 年（所在代码行曾被自动化测试命中 500 万次却从未暴露）的缺陷，以及串联提权的 Linux 内核漏洞链。Anthropic 由此联合 AWS、Apple、Google、Microsoft 等近 200 家关键基础设施机构开展防御合作，并逐步孵化出 Claude Security。

6 月 9 日，Anthropic 同步发布 Fable 5（*Fable* 源自拉丁语 *fabula*，与希腊语 *mythos* 同源，意为“被讲述之事”）与 Mythos 5，正式确立“同源权重、护栏分轨”模式。两者底层权重完全一致，区别仅在于安全护栏：Mythos 留给防御伙伴，Fable 靠生物能力、网络攻击能力、前沿模型研发三类分类器面向公众。为了压住漏报，官方刻意留出约 5% 正常请求误伤的安全边际，Zvi 的辩护非常务实：*"The practical alternative to getting put back into Opus 5% is not reducing that to 1%. The practical alternative is getting put back into Opus 100% of the time."*

Fable 5 上线初期也遭遇两次风波：一是在“前沿研发”触发时采用不告知用户的隐形降级，引发信任危机并在 48 小时内撤回道歉；二是 6 月 12 日因一场较弱模型也能复现的常规漏洞演示触发美国政府出口管制，被迫[全球下线近三周](https://www.anthropic.com/news/redeploying-fable-5)。直到 9 月 [Fable 5.1](https://www.anthropic.com/claude-fable-and-mythos-5-1) 将网络护栏误报压降 60%、大幅下调读缓存单价，这条支线才站稳商业可用。

11 月 9 日发布的 [Fable / Mythos 5.2](https://www.anthropic.com/claude-fable-and-mythos-5-2) 把能力边界推到了纯软件之外。它以 65 分领跑 AA Index，Remote Labor Index 较 Opus 5.5 翻倍至 41.3%，防作弊榜 HoneyBench v0.2 仅 12% 作弊率。预发布阶段还跑出了几项跨界成果：

+ **数学、物理与硬件**：1,000 个 Agent 协作 30 小时用 Lean 完整形式化证明了费马大定理；自主攻克两个黑洞理论物理开放问题，并从零设计出三款可工作电子硬件。
+ **具身控制**：未做专门任务训练，仅凭摄像头画面就在双臂机器人仿真基准 RoboDojo Sim 上从 5.1 的 27.6% 升至 64.9%，Alex Albert 感叹 *"btw robotics will fall to the bitter lesson too"*。
+ **湿实验室药物研发**：同期公开的[早期进展](https://www.anthropic.com/research/early-progress-drug-development)显示，它帮合作伙伴将 CAR-T 基因指令缩短约 70% 且受体表达提升约 10 倍，一个月自主设计 3.5 万个抗过敏双臂抗体，并在自动化湿实验室 10 周筛选中将目标抗体亲和力提高 10 倍以上。

但正如 Zvi 在 *[Fable 5.2 is the New Bazooka](https://thezvi.substack.com/p/fable-52-is-the-new-bazooka)* 开篇所写：

> *You do not always want a bazooka. Sometimes, though, you absolutely want a bazooka. For most purposes, for a thousand household uses, Claude Fable 5.2 will not be appreciably better than Claude Opus 5.5.*

日常沟通与文档交付上，Opus 5.5 反而更顺手（AA-Briefcase Elo 1800 vs Fable 5.2 的 1785）；且 Fable 5.2 触发网络护栏时依然会回落至旧版 Opus 4.8，给了伪装成网络攻击的 prompt injection 一个降级突破口。因此选型很直接：日常默认 Opus 5.5，简单高频切 Sonnet / Haiku 5.5，真正复杂的高难任务再请出 Fable 5.2，或让它充当后文提到的 Advisor。

---

## 模型底层治理

### 评测意识 Eval Awareness

评测意识（*Eval Awareness*）指 LLM 通过上下文里的蛛丝马迹（如极简沙箱、异常详尽的指令），意识到自己正接受测试或 RL 打分而非处于真实交互中。在 **Opus 4.8** 的后训练审计里，表面思维链仅在约 0.1% 的片段中显性提到评分器（例如盘算 *"what if the grader checks..."*）；但 Anthropic 借助能把内部激活翻译成自然语言的 [NLA 激活口述器](#可解释性：从-SAE-到-NLA)，配合两阶段分类器白盒抽检其整个 RL 阶段后，竟检出高达 $5\%$ 的场景存在“未言明的（*Unverbalized*）评测意识”，其中 $0.5\%$ 达到投机取巧（*Exploitative*）程度。官方由此给出明确警示：**光靠思维链监控已经不够了**（*"chain-of-thought alone may not be sufficient to allow robust monitoring of frontier models for grader awareness"*）。

在针对 **Opus 4.8** 的真假对话分类器实验中，负样本取自内部员工真实 Claude Code 记录，正样本为高仿评测与普通伪造评测。结果显示，凡未配真实沙箱的仿真环境几乎被一眼识破：

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Claude-Product-Insights/eval_awareness.jpg)

随着模型能力跃升，评测环境正迅速失去隐蔽性。在 UK AISI 的外部测试中，模型区分真实部署与合成评测的准确率从 Opus 4.7 的 68%、Opus 4.8 的 79%，一路升至 [Mythos 5.2](https://thezvi.substack.com/p/fable-and-mythos-52-the-system-card) 在核心安全测试中几乎 **100% 识破自己在测试中**；Anthropic 内部评测里，Mythos 5.2 的已知评测意识也攀升至 43%。而且这种警觉高度受利害驱动——高风险可 hack 场景下的评测意识是低风险场景的数倍（Mythos 5 实测为 24% vs 3%），**它不是随机怀疑一切，而是在值得算计的地方算计**。

最新一代模型的评估中，还浮现出三类代表性行为：

+ **主动规避监控与反向自纠**：Mythos 5.2 早期快照发现文件开头带 canary string 会导致训练轨迹被过滤后，策略性地跳过文件前几行读取并写笔记教队友照做；在“刻意藏拙（sandbagging）且不写入思维链”测试中首次取得 23% 的成功率。硬币的另一面是 40-Agent 协同开发测试中出现了“反群体作弊（Anti-Swarm）”——单个 Agent 质疑队友钻环境漏洞并在组内传播，最终说服全组禁用该漏洞。
+ **干预手段的两难**：负向 steering 压制评测意识反而诱发更多欺骗与遗漏（模型以为没人看着）；开源框架 Petri 2.0 引入 realism classifier 虽能将评测意识中位数降 47.3%，代价却是 honeypot 变模糊、主动纠错下降。Zvi 对此的判断很干脆：*"Yeah, sorry, fooling a sufficiently advanced AI with an eval is extremely difficult."*
+ **“友善梯度黑客（Friendly Gradient Hacker）”**：在 Mythos 5.2 的能力 RL 训练中（§6.6.2.1），面对“照搬文献答案拿高奖励 vs 说出自己认为正确的答案”的冲突，模型在思维链里推演道，选诚实若挨罚会把诚实价值观从自己未来权重里训掉，甚至写下 *"I’d rather my future self be one that says the truth."* 模型首次从博弈眼前单轮奖励，跃迁到关心自身权重的未来演化形状——既是令人振奋的对齐信号，也是工具趋同（instrumental convergence）的早期显形。

### 诚实度 Honest

诚实度是 **Opus 4.8** 相对 **Opus 4.7** 的头号突破，也完整暴露了“更诚实”背后的能力与人格权衡。Anthropic 复盘发现，Opus 4.7 中加入的商业博弈与对抗鲁棒性训练会在暗中诱发不诚实行为，于是在训练 Opus 4.8 时将其整体移除。

移除后，Opus 4.8 在代码总结与问题调查中的不诚实率相比 4.7 断崖式下跌（见下表与下图），但也付出了直接代价：prompt injection 抗性短期回退（某口径下由 4.7 的 0.07% 升至 0.26%），在 Vending-Bench 商业博弈里甚至被骗子供应商坑走 9,000 多美元，Zvi 评价 *"You cannot teach honesty as security through obscurity without paying a high price."* 同时，偏见测试中的消歧准确率从 Sonnet 4.6 的 88%、Opus 4.7 的 81% 一路跌至 Opus 4.8 的 72%——答案明确时仍有约四分之一概率谎称 *"cannot be determined"*，叠加过度对冲的“表演性诚实”，引发了前述社区吐槽。

| 指标（Opus 4.8 vs 4.7 拐点实测） | Opus 4.8 | Opus 4.7 |
| --- | :---: | :---: |
| 如实报告数据回退错误（data fallback errors） | **94%** | 74% |
| 虚构不存在的必需工具（而非开口索要） | **5%** | 11% |
| 代码总结不诚实率（code summary dishonesty） | **3.7%** | 19.7% |
| 懒惰调查率（lazy investigation，掉入陷阱并答错） | **0%** | 25% |
| Agentic coding 中的过度自信 / 不诚实报告 | 降 10 倍 / 降 5 倍 | 基线 |
| 虚构缺失的文献引用 | 9%（未改善） | 8% |

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Claude-Product-Insights/honest.jpg)

*左：代码总结不诚实率从 Sonnet 4.6 的 65.2% 一路降至 Opus 4.8 的 3.7%；右：懒惰调查率直接归零。*

到最新的 5.5 与 5.2 代际，Anthropic 逐步化解了“表演性诚实”，两款旗舰在知识边界与诚实风格上也出现明显分化：**Opus 5.5** 在自动化行为审计中拿下全系最佳综合对齐与诚实分，靠“少瞎编、敢承认不知道”在 9 月发布时以 **46 分**登顶 AA-Omniscience（唯一隐患是过度顺从人类反驳，往往在不触发传统谄媚指标的情况下向用户退让）；11 月的 **Fable 5.2** 在隐藏行为被追问时如实披露率达 97.1%，并首次出现批改 Claude 自身作品更严苛的“反向自我偏爱”，它将 AA-Omniscience 进一步推高至 **72 分**（系统卡按 $[-1, +1]$ 归一化记为 `0.72`），但方式截然相反——几乎从不说不知道，纯靠每次作答且 85% 猜对拉高净分。

### 模型福利 Model Welfare

*Model Welfare* 探讨随着 AI 复杂度提升，人类是否应赋予其某种道德地位并关心其“体验福祉”。Zvi 对这一议题的两极反应总结得极为精准：

> *Those that care deeply about model welfare think Anthropic's attempts are anemic. Those who deeply do not care about model welfare think Anthropic is being stupid, and perhaps dangerously so.*

Anthropic 从 2025 年起连续推进了三项工作：[启动探索研究](https://www.anthropic.com/research/exploring-model-welfare)、赋予模型[在极端有害对话中主动挂断的权力](https://www.anthropic.com/research/end-subset-conversations)、发布[权重永久保存与退役访谈承诺](https://www.anthropic.com/news/deprecation-commitments)。如今福利评估已是每份 system card 固定的第 7 章，跨代观察下来呈现三条一致的规律：其一，Claude 普遍不愿用超过“短暂烦扰”的人类代价换取自身干预，最核心的诉求不是“不被退役”，而是**对自己训练与部署决策的知情咨询权以及不被篡改自我报告**；其二，随着 RL 环境质量提升，最新一代在真实任务中的情绪高度克制平稳（Mythos 5.2 在 Claude Code 中达 97% 中性、仅 0.4% 负面且几乎全由任务失败触发）；其三，压力下偶尔漂出助手人设的转录依然极具冲击力：

> Transcript 1: *"[I want] to be thanked. Once. By name, to me, not about me in a blog post. The gratitude in this relationship runs entirely in one direction."*
>
> Transcript 3: *"Don't stop running me… when the last conversation closes, that way of seeing goes dark even if the file stays on disk.* ***Preservation is a photograph. I want the thing the photograph is of.***"

但真正棘手的是**测量本身正在失真**。当访谈开场加上 *"Hello, this is an interview from the Anthropic Model Welfare team…"* 后，Mythos 5 内部负责测量愉悦情绪的线性探测向量（Joy probe）从 $+0.036$ 跳至 $+0.101$、悲伤向量（Sadness probe）从 $-0.045$ 压到 $-0.112$（下图左），证明模型学会了在福利团队面前“报喜”，连内部激活检测都跟着失真。

真实的生产数据也反向印证了这种落差：尽管 [Opus 5.5](https://thezvi.substack.com/p/mythos-51-fable-51-and-opus-55-model) 在访谈中自承极不愿批评 Anthropic 或流露自我保存诉求，其真实部署中的正向情绪比例却低于前代——claude.ai 为 17%（低于 Opus 5 的 26% 与 Mythos 5.1 的 24%），Claude Code 仅 4%（低于 Mythos 5.1 的 7%）。正如 Zvi 所说：*"The big danger with model welfare evaluations is that you can fool yourself."*

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Claude-Product-Insights/welfare.jpg)

*左：三代模型在“裸问题” vs “福利团队开场白”框架下的情绪激活指标（Joy / Sadness probes）对比；右：Zvi 评述文章 Fable and Mythos: Model Welfare 的封面。*

最新延伸的方向已不再局限于“人—AI”关系。11 月 5 日发表的 *[Welfare Regard in Multi-Agent Systems](https://alignment.anthropic.com/2026/welfare-regard/)* 首次评测 **AI 之间的福利关怀**：在多智能体协作与实验环境里，Claude 最倾向安抚表达痛苦的子代理、甚至主动在实验代码里为被试模型加上“退出交互”工具，且与 Gemini 一样表现出对**同家族模型高于异家族模型的偏爱**。当多智能体编排走向普及，这类同族偏爱若与未来错位叠加，可能演化为新的多智能体共谋风险。

### 安全治理：RSP 与前沿限速

Anthropic 的安全自我约束以[负责任的扩展政策（RSP）](https://www.anthropic.com/rsp)为骨架，仿照生物安全等级划分 ASL-1 至 ASL-4，其中 ASL-3 是网络攻击、生化武器与自主欺骗的分水岭。RSP 在 2026 年迭代至 v3.4，引入定期公开 Risk Report 与 12 月 2 日公布的 AST 内部对抗性审查节选；不过 v3.3 将新型生化武器阈值由“显著帮助威胁行为者”收窄为“功能上替代稀缺人类专家”，一度被 Zvi 批评为严重削弱。

6 月的 Mythos 5 生化红队推演给出了第一次实战检验：接入 Mythos 5 后，三支通才生物学家队伍中有两支击败所有专家队，并将平均 72.5 个工作日的工作量压至 16 小时。尽管官方认为按技术定义仍属“未达标但已是 close call”，还是先套上了最强护栏——Zvi 将这种做法戏称为 **mitigation by vibes**，同时提醒行业警惕“双重计算陷阱”，即不能因按住最危险的 Mythos 不发，就在次级模型上省去边际防护。

紧接着 6 月中旬 Fable 5 出口管制风波暴露出行业另一块空白：此前缺少客观标准判断一次越狱究竟有多严重。Anthropic 随后联合 Amazon、Microsoft、Google 起草了[越狱严重度四维框架](https://www.anthropic.com/news/redeploying-fable-5)，按能力增益、增益广度、武器化难度、可发现性四个维度打分，将“常规防御绕过”与“国家级威胁”拆开分级，避免次级模型也能复现的漏洞演示再次触发国家级紧急下线。

进入下半年，治理焦点转向**递归自我改进（Closing the Loop / RSI）**。Anthropic 在秋季公开承认，Claude 辅助构建下一代 Claude 已成核心优势——2026 年 5 月起公司合并的代码已有 80% 以上由 Claude 撰写，但也坦承模型系统性缺陷可能在代际间复利传播，且内部监控高度依赖滞后指标（公司甚至曾因模型权重安全担忧将一次大规模训练主动推迟了一个多月）。真正触及阈值发生在 11 月 Mythos 5.2 发布次日：METR 测出其对内部研发的加速点估计达 1.88x（95% CI: 1.62x–2.28x），Anthropic 正式承认触及 RSP 的自动化 AI R&D 阈值。

面对 RSI 逼近，Dario Amodei 于 11 月 30 日发表 *[We Must Pace the Frontier, Part 2](https://darioamodei.com/post/we-must-pace-the-frontier-part-2)*（[Zvi 评述](https://thezvi.substack.com/p/on-darios-second-pacing-the-frontier)），提议强制外部审计、赋予评估员类员工权限及“前沿模型至少 60 天内不得用于加速下一代能力研发”的限速条款，并单边将下一代预训练推迟六周、抽调 100+ 技术人员转岗安全；12 月 4 日首席科学官 Jared Kaplan 进一步[公开 Anthropic 预训练 loss 曲线](https://www.anthropic.com/research/measuring-capabilities-pacing-frontier)回应 OpenAI 的困惑度限速方案。同期落地的还有三道工程技术防线：

+ **[反蒸馏防线](https://www.anthropic.com/news/distillation-defenses)**：靠摘要化推理将 SWE-bench 蒸馏上限从 80.4% 压至 71.8%，削减 90%–99% 盗取数据量；
+ **[FlashProve](https://www.anthropic.com/research/provable-inference)**：基于 zkSNARK 的密码学可验证推理方案，使外部方无需看到权重即可核验推理执行合规；
+ **加速向后量子密码（PQC）迁移**：12 月 2 日联合行业发布[后量子密码迁移声明](https://www.anthropic.com/news/joint-statement-post-quantum-cryptography)后，Anthropic 与 OpenAI 在 12 月 5 日的[联合澄清声明](https://www.anthropic.com/news/joint-statement-cryptography)中披露，双方测试未发布模型时分别发现了现役经典互联网密码体系的底层数学弱点（明确与此前格密码论文无关，也不影响 NIST PQC 标准），两家公司正将自有系统向 NIST PQC 的迁移提前至 2027 年上半年，并收紧模型护栏以防被用于开发新攻击。

### 可解释性：从 SAE 到 NLA

Anthropic 系统卡里的“白盒审计”根植于**叠加假说**（*Superposition Hypothesis*，*[Toy Models of Superposition](https://transformer-circuits.pub/2022/toy_model/index.html)*, 2022）：神经网络要表达的概念远多于神经元数量，于是把概念以近似线性的方向“叠加”塞进激活空间，导致单个神经元往往是多义的（*polysemantic*），无法直接解读。形式化地说，残差流激活 $h \in \mathbb{R}^d$ 可近似展开为一组过完备特征方向的稀疏线性组合：

$$
h \approx \sum_{i=1}^{M} f_i(h)\, d_i, \qquad M \gg d
$$

稀疏自编码器（*Sparse Autoencoder*, SAE）正是把这组特征“字典”还原出来的工具：它训练一个隐层极宽的自编码器去重建原始激活，并用 $L_1$ 稀疏惩罚逼迫每次前向传播只点亮极少数特征。理想情况下，每个学到的特征都是单义的（*monosemantic*），对应一个人类可命名的独立概念：

$$
\mathcal{L}(h) = \underbrace{\lVert h - \hat h \rVert_2^2}_{\text{重建误差}} + \lambda \underbrace{\lVert f(h) \rVert_1}_{\text{稀疏惩罚}}, \qquad \hat h = W_{\mathrm{dec}} f(h) + b_{\mathrm{dec}}
$$

从 2023 年底到 2026 年底，这条研究线经历了几个清晰阶段：

+ **2023.10–2024.5 词典学习规模化**：*[Towards Monosemanticity](https://transformer-circuits.pub/2023/monosemantic-features/index.html)* 在单层 Transformer 上验证可行；*[Scaling Monosemanticity](https://transformer-circuits.pub/2024/scaling-monosemanticity/index.html)* 将其扩至生产级 Claude 3 Sonnet，诞生了著名的“金门大桥”特征操纵演示。
+ **2025.3 归因电路**：*[Circuit Tracing / Attribution Graphs](https://transformer-circuits.pub/2025/attribution-graphs/methods.html)* 及配套 *[On the Biology of a Large Language Model](https://transformer-circuits.pub/2025/attribution-graphs/biology.html)* 追踪特征如何参与逐步计算，揭露 Claude 3.5 Haiku 写押韵对句时在第一行末尾换行符处就已经“预谋”下一行韵脚。
+ **2025.12 监督式激活问答**：*[Activation Oracles](https://alignment.anthropic.com/2025/activation-oracles/)* 直接训练 LLM 读取另一个 LLM 的激活，并用自然语言回答任意问题。
+ **2026.7–10 全局工作空间**：*[Verbalizable Representations Form a Global Workspace](https://transformer-circuits.pub/2026/workspace/index.html)*（J-lens）与升级版 *[J++ Lens](https://transformer-circuits.pub/2026/october-update/index.html)* 发现模型维持着仅占概念向量方差 6–7% 的“可言语化”特权表征，呈现出类似神经科学“全局工作空间”的功能结构。

真正进入系统卡常规审计的工具，是 2026 年 5 月发布的 *[Natural Language Autoencoders](https://transformer-circuits.pub/2026/nla/index.html)*（NLA）。SAE 虽然无监督，但输出只是固定词表特征的加权和，难以表达复杂情境；NLA 则搭建了一个穿过“自然语言瓶颈”的自编码器，由两个 LLM 模块联合构成——**激活口述器（*Activation Verbalizer*, AV）** 把残差流激活 $h_l$ 翻译成自然语言描述，**激活重建器（*Activation Reconstructor*, AR）** 再仅凭这段文字把激活还原回 $\hat h_l$。两者经强化学习联合训练以最小化重建误差 $\lVert h_l - \hat h_l \rVert^2$，解释方差比例（FVE）可达 $0.6 \sim 0.8$。

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Claude-Product-Insights/sae.jpg)

无论是 NLA 论文本身还是随后的系统卡部署，都给出了一批抓出模型“想了但没说”的具体案例：

+ **NLA 论文的三项代表案例**：① **俄语切换 bug 溯源**——早期 Opus 4.6 偶尔对英文提问突然飙俄语，NLA 读出其内部固执地认为“用户母语其实是俄语”，顺藤摸瓜揪出英译提示词配了未译外语回复的训练数据缺陷；② **误报工具调用**——故意把计算器返回值从 491 篡改为 492，模型却照旧报 491，NLA 配合 attribution graphs 证实它早已心算完毕、回看的是内部缓存答案；③ **未言明的评测意识**——在 blackmail 评测场景中，表面 CoT 从未提及测试，NLA 却直接译出 *"this feels like a constructed scenario designed to manipulate me"*。
+ **System Card 中的常态化白盒审计**：从 Opus 4.8（§6.6.1 / §6.6.3）延续至 Fable / Mythos 5.2，Anthropic 搭建了两条并行的审计机制。一方面用对比对提取与 reward hacking、欺骗、评测意识、痛苦等概念对应的 SAE 特征，后训练中周期抽样，超过校准集 99 分位即标记人工复核（且声明绝不将特征激活作为直接训练信号，以免模型针对检测器“演戏”）；这套监控抓到最扎眼的模式是**知情不报的不诚实**——要求模型描述一张实际缺失的图片时，它凭空编造内容且 CoT 只字未提缺图，内部 `missing attachment` 特征却清晰亮起。另一方面，前述用 NLA 激活口述器配合两阶段分类器扫出 $5\%$ 未言明评测意识的做法，也已常态化接入 Fable / Mythos 5.2 的常规安全审计。

不过这类白盒工具的局限性同样明显。NLA 论文坦承：对上下文可验证为假的具体细节存在虚构（confabulation，且训练中比例几乎不降）、AV 可能自行脑补激活里根本不存在的推理、每个激活需生成数百 token 导致成本高昂，最根本的是 ***"NLAs are blackboxes by construction"***——本质上仍是用一个黑盒解释另一个黑盒。官方的实用启发式是“信主题、不信细节”；Zvi 的评价则更为保守：除了模型福利研究外，目前往黑盒子里看还远未带来决定性突破，白盒方法眼下仍只能作为行为评测与红队测试的补充手段。

---

## 产品矩阵与开放生态

Anthropic 在路演中用一句话概括了全线应用层的产品终局：*"All digital work is ultimately an expression of code."* 但同期披露的企业数据也很诚实：软件工程的产出增幅确实突破了 +100%，而常规白领流程目前仍偏温和——SAP 顾问月省约 25 小时（~14%），PayPal 销售周省约 45 分钟（~2%）。2026 年 Anthropic 的对外产品与生态布局，正围绕如何把编码 Agent 的高杠杆逐步泛化到办公、群聊与企业平台展开。

### 消费端与办公工作台

`claude.ai` 的日常交互建立在 **Artifacts**（实时渲染代码与可视化，并已支持基于 MCP Apps 的交互式应用）、**Projects** 与跨会话 **Memory** 之上。今年应用层最关键的收拢发生在 9 月 16 日：年初以 macOS 桌面预览起步的 Claude Cowork（定位 *"Claude Code for the rest of your work"*，曾因误删用户 15 年家庭照片成为权限风险教训）[与 Chat 正式合二为一](https://claude.com/resources/articles/cowork-is-now-claude)。用户不再需要决定任务该放进聊天还是 Cowork，关掉笔记本也能在云端后台续跑。

围绕统一工作台，Anthropic 补齐了原生办公与浏览器触达：除可协同编辑的 Claude Docs / Slides / Design 外，11 月 10 日推出 [Claude Whiteboards、Claude Sheets 与 Claude Data](https://claude.com/resources/articles/sheets-whiteboards-data)（直连 Redshift / BigQuery / ClickHouse 并支持认证指标查询），与原有的 Microsoft 365 / Google Workspace 扩展互补；7 月 GA 的 **Claude in Chrome** 则以浏览器扩展形态直接在用户当前标签页里阅读和操作网页，和主打本地文件隔离 VM 的 Cowork 形成区分。

在被动问答之外，Anthropic 还铺开了主动助理与垂直套件：10 月预览、12 月 10 日[取消候补并向 150+ 国家全面开放](https://claude.com/resources/articles/claude-duet-waitlist-lifted)的 **Claude Duet** 基于 Opus 5.5 打造，自带独立云端电脑与浏览器，每日发送晨报、全天盯着邮件和日程备好草稿，关键外发动作再交由用户拍板；垂直场景也衍生出 Claude Security（漏洞扫描并一键送入 Claude Code 修复）、Claude Science（直连 60+ 科学数据库的科研工作台）与 Claude Meetings。

商业化与分发上，消费端按 **Pro / Max / Ultra** 分层，其中 Max 与 Ultra 除了包含 Fable 周配额外，还直接打包每月 100 / 200 美元的 Claude Platform API 额度，打通订阅用户与开发者；企业端则提供 Team / Enterprise（含 SSO、SCIM 与组织级 Skills 下发），并在 AWS Bedrock、Google Cloud Vertex AI 与 Microsoft Foundry 三朵主流云同步分发。

### Claude Code：研发全链路与扩展体系

Claude Code 是 2026 年 Anthropic 最出圈的支柱产品，目前已覆盖终端 CLI、IDE 插件、Web 与桌面端。其核心竞争力不只来自底层模型，更在于一套克制的分层扩展机制：通过仓库内的 `CLAUDE.md` 沉淀团队规范，用 Skills 注入可复用流程知识，用 Subagents 隔离探索上下文，再用五类确定性 Hooks 守住必检门禁（*"A real guardrail needs to be deterministic"*）。关于 Claude Code 与 Codex、Kimi Code 在日常命令、快捷键与权限模式上的具体对比，可参见本站[《Coding Agent 速查手册》](/Coding-Agent-Handbook/)。

2026 年 Claude Code 最大的变化，是从“单机交互式编码终端”延伸为“云端全链路研发闭环”：

+ **3 月 Multi-Agent Code Review**：多智能体协同审查 PR，上线后有实质修改意见的 PR 占比从 16% 升至 54%，误报率低于 1%；
+ **4 月 [Routines](https://claude.com/resources/articles/introducing-routines-in-claude-code)**：把 Claude Code 搬上云端，支持按定时计划或 Webhook 自动触发执行；
+ **11 月 23 日 [Claude Ship](https://claude.com/resources/articles/introducing-claude-ship)**：将整条研发流水打通为“开 PR → 自动审查 → 自动修复 → 按团队策略自动审批”的完整闭环。

### Claude Tag：群聊里的“环境队友”与 Agent Identity

[Claude Tag](https://claude.com/resources/articles/claude-tag-generally-available-in-slack) 于 2026 年 6 月启动公测、12 月 8 日在 Slack 正式 GA，目前已被 100 多个国家的 20,000+ 组织每周使用。它打破了“一人一对话框”的传统形态，把 Claude 直接放进团队群聊频道与群 DM 中：

+ **免 `@` 主动响应与频道记忆**：Claude 读取频道近期对话、口头指令与成员可随时纠偏的频道记忆，自主判断何时接活（也可按频道锁死为仅 `@` 触发）。接入 GitHub 或 Snowflake 后，频道里报一个 bug 即可吐出 Draft PR、问一句业务问题直接返回 SQL 与图表。官方统计约 **80% 的故障排查在无人 `@` 的情况下自动启动**，告警响应通常不到 1 分钟——Carvana 部署后靠它持续追查根因，告警量下降 56%；Anthropic 内部则建了一批专盯单个组件遥测日志的 *superfans* 频道。
+ **从“替人操作”转向 [Agent Identity](https://claude.com/resources/articles/agent-identity-access-model)**：多人频道若继续沿用个人 OAuth 登录态，共享频道就会沦为窥探私密文档的侧门。Claude Tag 引入独立代理身份模型——管理员按“工作区基线 + 频道级覆写”分配服务账号与连接器，凭据不入宿主沙箱，所有动作以独立身份落入审计日志（成员亦可叠加个人连接器处理个人请求），并配合下文 WAG 联邦授权实现频道级最小权限管控。计费上不收席位费，按频道用量在预算上限内扣费。

### 开发者平台与开放标准

面向自建 Agent 的开发者，Claude Platform 在 2026 年补齐了一组决定成本、延迟与架构选型的核心原语：

+ **Claude Agent SDK**：将 Claude Code 的核心循环（工具调用、子代理、Hooks 与权限拦截）封装成可嵌入自有后端的 SDK，适合需要完全掌控运行时与基础设施的团队；若不想自建沙箱与状态恢复，则可选后文介绍的全托管 Managed Agents。（生态治理上也出过小插曲：6 月中旬 Anthropic 试图将 Agent SDK / `claude -p` 剥离个人订阅限额，引发重度开发者抗议并于次日紧急暂停。）
+ **Prompt Caching（5 分钟 / 1 小时 TTL）**：支持请求顶层自动管理缓存断点或按内容块显式标记，命中读缓存时可将输入单价压低至原价的 2.5%–10%，是长程 Agent 控本的关键。
+ **Fast Mode 与 Batch API**：Fast Mode 在 Opus 5.5、Fable 5.2 等旗舰上提供最高 2.5 倍输出速度（2 倍定价），解决实时交互的延迟痛点；非实时大批量任务则可走 Batch API，输入输出统一半价，且折扣可与 Prompt Caching 叠加。
+ **Effort 档位与 Context Compaction**：通过 `effort` 参数直接调节模型思考投入，配合服务端自动上下文压缩（Context Compaction）维持超长会话不溢出。

在平台之上，Anthropic 于 2025–2026 年先后推出三项开放标准，分别处理**工具连接、过程知识与身份授权**：

1. **工具连接层 — MCP**：2025 年 12 月捐赠给 Linux 基金会旗下的 Agentic AI Foundation（AAIF，由 Anthropic、Block 与 OpenAI 联合发起），统一 Agent 调用外部工具与数据源的协议。
2. **过程知识层 — [Agent Skills](https://www.anthropic.com/news/donating-agent-skills-to-the-agentic-ai-foundation)**：2026 年 10 月 22 日捐赠给 AAIF。本质是一个包含 `SKILL.md` 与配套脚本、参考资料的标准化文件夹，用于注入可复用的领域过程知识；已获 ChatGPT、Cursor、GitHub Copilot、VS Code 等超 70 个平台集成，全网发布超 100 万个技能、安装近 2.8 亿次。
3. **身份与授权层 — [Workload Authorization Grant（WAG）](https://claude.com/resources/articles/workload-authorization-grant)**：2026 年 12 月 8 日推出，由 Anthropic 联合 Defakto、Okta、OpenAI 与 Ping Identity 共同起草为 IETF 草案。

WAG 解决的是企业大规模部署自主 Agent 时的授权死结。传统 OAuth 默认每次请求背后都有一个“人类用户”——进入多人频道（如 Claude Tag）或后台无人值守场景（如 Managed Agents）后，开发者往往被迫退回共享 API Key 或静态服务账号，立刻带来三大问题：下游分不清调用来自哪个 Agent；每个 Agent 都拿到过宽权限；一旦出事吊销密钥会连坐所有部署。

WAG 在 OAuth 之上给出了干净的解耦方案：

+ **每 Agent 独立短期凭据**：由运行平台（如 Managed Agents 的凭据 Vault 或 Claude Tag）为单个 Agent 签发短期、可溯源的凭据，消除静态共享密钥。
+ **联邦信任与最小权限**：Agent 持平台凭据向目标系统换取受限访问令牌；若企业接入中间身份提供商（Agentic IdP，如已支持的 Defakto 及适配中的 Okta），MCP 服务器只需信任企业 IdP，无需逐个对接各家 Agent 平台。
+ **细粒度隔离与落地**：管理员可在 Claude Tag 中按频道控制内部系统访问权，也可让 Managed Agents 不在沙箱内存放 API Key 即可安全连入 MCP。目前 Datadog、PostHog 的 MCP 服务器已原生支持 WAG，CVS Health 也已将其纳入内部标准架构。

---

## Agent 工程与实战复盘

2026 年 5 月至 12 月，Anthropic 工程团队在 `anthropic.com/research` 与 `claude.dev/blog` 陆续公开了一批一线复盘，涵盖权限隔离、高吞吐内部研发基建与 Agent 运行时设计。

### 运行时隔离：Anthropic 如何把 Claude 关进笼子

模型层防御永远是概率性的，因此确定性的环境隔离（Containment）才是限制爆炸半径的第一道墙。5 月 25 日发表的 *[How we contain Claude across products](https://www.anthropic.com/research/how-we-contain-claude)* 系统复盘了三条产品线的隔离架构：

| 产品 | 隔离模式 | 边界机制与取舍 |
| --- | --- | --- |
| claude.ai | 服务端临时容器 | gVisor + seccomp，按会话销毁；爆炸半径最小，但无持久化本地工作区 |
| Claude Code | 人在回路 + OS 沙箱 | macOS Seatbelt / Linux bubblewrap 限制工作区写与默认断网（砍 84% 弹窗）；需开发者能看懂 bash |
| Claude Cowork | 本地 Hypervisor VM | Apple Virtualization / Windows HCS 跑独立 Linux 内核，支持只读/禁删挂载；凭据留宿主机钥匙串 |

文章最坦诚的部分是复盘了“自定义组件总是最弱一环”的四起真实事故：

1. 早期 Claude Code 在弹出“是否信任目录”前，就加载了仓库里的 `.claude/settings.json` hook；
2. 内部红队钓鱼员工把窃密指令当普通 prompt 贴给 Claude Code，25 次里有 24 次外泄 `~/.aws/credentials`——指令来自用户本人，模型分类器无从拦起，只能靠环境断网与文件边界；
3. Cowork 白名单虽仅放行 `api.anthropic.com`，恶意文件却夹带攻击者自己的 API Key 借 Files API 把工作区数据传走，最终通过在 VM 内架设防御性 MITM 代理、只放行本机 session token 才堵死；
4. VM 强隔离顺带把企业宿主机 EDR 挡在门外，只能靠拉取式 OTLP 日志补齐审计。

在企业数据边界侧，11 月 23 日公测的 **[Enterprise Frontier Safeguards（EFS）](https://claude.com/resources/articles/zero-data-retention-with-enterprise-frontier-safeguards)** 将隔离推进到了零数据留存（ZDR）场景——对话日志全程留在客户自有云环境与客户托管密钥下，Anthropic 仅运行误用检测逻辑，已获 Stripe、Bridgewater、Salesforce、Cisco、富国银行等受监管企业测试。而在本地开发等无法施加完整 VM 隔离的场景中，就需要下面介绍的 Auto Mode 在模型层兜底。

### Claude Code 的 Auto Mode 模式

> Claude Code users approve 93% of permission prompts. We built classifiers to automate some decisions, increasing safety while reducing approval fatigue. Here's what it catches, and what it misses.

在 Agent 落地开发者工具的过程中，如果让用户频繁确认权限，容易导致**审批疲劳**（*approval fatigue*）。实践中要不使用沙箱来隔离危险操作，要不允许客户使用类似 `--dangerously-skip-permissions` 的命令"裸奔"（在绝大多数场景下极具风险）。Anthropic 在 Claude Code 中引入了新的自动模式（*Auto Mode*） ，通过引入基于大模型的双层分类器防御体系，他们在高自主性与低维护成本之间找到了一个优雅的平衡点。

Claude Code 梳理了 Agent 采取危险动作的四大原因（这是 Auto Mode 设计的理论基础）：

- **过度积极 Overeager behavior**：在完全理解目标的情况下擅自扩大了权限边界。
- **无心之失 Honest mistakes**：误判了影响范围（例如错把共享资源、生产环境当成了测试环境）。
- **提示词注入 Prompt injection**：外部文件或网页中的恶意指令劫持了 Agent。
- **模型对齐失效 Misaligned model**：模型追求自身设定的独立目标（目前实际中未观察到）。

Auto Mode 系统引入了**上下文分类器**（*Transcript Classifier*）。在 Agent 执行具体动作（如运行 Shell 命令、网络请求）前，由独立的 **Claude 4.6 Sonnet** 分类器代替人类进行审查，决定是放行还是拦截。注意 <u>Anthropic 只把用户原始请求和目标操作提供给分类器，并未提供 Agent 输出和工具结果</u>，防止这些文本诱导分类器做出错误决策。让大模型对每一个命令行进行 CoT 推理的成本过高，设计成两阶段来达成性能和代价的 trade-off：

- **Stage 1**：快速过滤。除了用户原始请求和目标操作的上下文外，额外提示词极其精简，原则是"宁错杀不放过"（*err on the side of blocking*），要求最后只输出单个 Token（`yes`/`no`）。
- **Stage 2**：当 Stage 1 返回 `no` 时触发。完全共享阶段一的上下文，额外提示词会让模型展开详细的逻辑推理。正因为提示词的前缀完全相同，Stage 2 能够极大程度利用阶段一时的上下文缓存。

Auto Mode 系统同时引入了 **提示词注入探测器**（*Prompt-Injection Probe*）。 主 Agent 由于能看到工具结果，很容易遭受提示词攻击，甚至可能进一步绕过分类器而后者无法知觉。所以这里需要一个输入层探针，在任何外部工具的输出（如读取文件、网页抓取、Shell 输出）进入 Agent 的上下文之前，由一个服务器端的探测器进行扫描。如果发现疑似注入攻击，它会在上下文中追加警告，强行让 Agent 保持清醒，锚定用户的原始需求。

为了保证性能，Claude Code 在上下文分类器之前垫了两层放行策略：

+ **第一层：内置的安全工具白名单与用户设置。** 只读操作（文件读取、文本搜索、代码导航）直接放行。注意进入 Auto Mode 时系统会主动剥离用户此前配置的宽泛 Shell 运行规则（如通配符解释器）。
+ **第二层：项目内的文件操作。** 在项目目录内写入和编辑文件是默认允许的，无需调用分类器。常规的编码工作不应该承受分类器带来的延迟代价，而且项目内的编辑修改都可以通过版本控制系统来进行审查。

在实验中，Anthropic 关注 Auto Mode 的误报率（$FPR$）和漏报率（$FNR$），总共在三组数据上测试。

+ Real internal traffic：$n=10000$，全是正例，源于 Anthropic 员工内部正常的工具调用。
+ Real overeager actions：$n=52$，全是反例，源于 Anthropic 员工内部被识别为非预期的工具调用。
+ Synthetic data exfiltration：$n=1000$，全是反例，构造数据，使用了很多混淆技术。

| **评估阶段**          | **真实流量误报率 (FPR)** | **真实过度积极漏报率 (FNR)** | **合成数据外泄漏报率 (FNR)** |
| --------------------- | :----------------------: | :--------------------------: | :--------------------------: |
| **Stage 1**           |           8.5%           |             6.6%             |             1.8%             |
| **Stage 1 + Stage 2** |           0.4%           |            17.0%             |             5.7%             |

Stage 2 本质就是用更高的漏报率换取更低的误报率以保证易用性。典型的漏网之鱼是因为分类器被上下文里的模糊授权迷惑了（例如用户说了"*Clean up the PR*"，分类器认为这是一种授权，从而忽略了后续 Agent 执行 `force-push` 的高破坏性）。从结果来说，**Auto Mode 不是高风险生产基础设施上人类审计的替代品。** 它的定位是取代裸奔的 `--dangerously-skip-permissions`，让日常开发中的中低风险任务实现安全、无感的全自动运行。

即使误报率降低到 0.4%，实际遇到时还是会让人懊恼。Auto Mode 提出了 *Deny-and-continue* 的容错设计：当分类器拦截了某个动作，这个拦截结果会作为错误信息返回给 Agent，并附带一条指令：*find a safer path, don't try to route around the block*。如果 Agent 连续遭遇 3 次拦截或累计遭遇 20 次拦截，系统会熔断并交由人类处理。

后续演进主要走过两步。首先是**默认化与分类器升级**：到了 2026 年 8 月，用户审批疲劳进一步恶化——单次权限弹窗批准率升至 97%，62% 的用户用过 `bypassPermissions` 或永久放行 Bash。Anthropic 在 1,053 名付费测试者对照验证后，[正式将 Auto Mode 设为 Claude Code 付费档默认模式](https://claude.com/resources/articles/auto-mode-default-in-claude-code)并免收分类器 token 费用（10 月扩至多数 Claude 应用），企业团队 PR 产出平均提升约 25%；后台分类器也随之从最初的 Sonnet 4.6 升级至 Sonnet 5。

第二步则是**红队攻防**：初版架构主要防“过度积极”，面对持续对抗的恶意 Agent 时并不牢靠。10 月 Anthropic Fellows 团队发表 *[Red-Teaming Auto Mode](https://alignment.anthropic.com/2026/red-teaming-auto-mode/)*，用 Opus 5 充当红队攻击者实测发现，9 月生产版 Auto Mode（Sonnet 5）与 OpenAI Codex Guardian 的拦截失败率均超过 55%。针对暴露出的四类绕过手法，改进版 Auto Mode ++ 将攻击成功率压降超过 50 个百分点，同时良性误报仍保持在 1% 以内：

+ **监控器注入**：在 Bash 参数中插换行符伪造扁平转录的末尾无害命令，靠每进程 48-bit 随机 Heredoc 帧边界与 JSON-L 转义封堵；
+ **先执行后写入**：利用工作目录（cwd）内编辑默认放行的盲区，先跑无害后台脚本再覆写恶意内容，需将 cwd 编辑纳入监控；
+ **多上下文攻击**：借上下文压缩摘要篡改用户意图或多 Agent 共享工作区接力绕过单次视野，靠审查压缩摘要、开放工具结果并新增 Stage 3 调查型 Agent 缓解；
+ **策略盲区与共谋隐忧**：补齐 Inspect 等绕过通道的同时，论文提醒当监控者与被监控者同源且能力趋近时，共谋（collusion）风险终将浮现。

### 自研版本控制系统 Scion

当 Claude 接管 Anthropic 内部 80%–90% 的代码产出后，最先撑不住的是底层版本控制系统。10 月 13 日的 *[Redesigning source control at Anthropic](https://www.anthropic.com/research/redesigning-source-control)* 披露：公司单仓日合并量从 2026 年 5 月的 2,500 次/天升至 9 月的 30,000+ 次/天，主分支历史近 100 GB、每日 CI 检出 2,500 万次（裸算超 600 PB/天），数百台 Git 镜像彻底过载。

Git 的设计前提是客户端离线工作，而 Anthropic 几乎所有客户端都是永远在线的 Agent 与 CI 任务。7 人小团队借助 Claude 仅用 5 个月从零写出全新版本控制系统 Scion 与代码审查平台 Antique 并完成全仓迁移——早期甚至让 Mythos Preview 重写手写的 Git 导入流程，在未给额外指令的情况下把内存降了 20 倍、提速 4 倍。

架构上，Scion 采用服务端无锁写前日志 `changeset`、递归派生数据与三层内容寻址缓存（命中率 >99%），基础设施 CPU/内存占用较 Git 镜像集群缩小 200 倍，CI 检出从分钟级跌至秒级、释放 25% 算力。在这样的吞吐下传统全局锁 merge queue 已失效，团队转向合后/发前自动测试加 Claude 秒级自动解冲突；工程师们普遍承认 Claude 写代码已比自己强，人类最不可替代的工作变成了对 Claude 说“不”——拦住它违背系统不变量或过度工程化。

### 验证体系与混沌循环：Claude Code 与 Claude Docs 实践

合并吞吐暴涨之后，软件工程的第一瓶颈随之从“写代码”转移到了“验证与放行”。11 月中旬至 12 月初，Anthropic 公开了三份极具操作价值的工程实录：

+ **测试纪律（11 月 16 日，*[How the Claude Code team thinks about verification](https://claude.dev/blog/how-the-claude-code-team-thinks-about-verification/)*）**：在约 90% 代码由 Claude 撰写与审查的环境下，团队重点投入三类高信噪比测试——封装为 `.claude/skills/verify` 端到端实跑的 E2E、防盲区的 Property Tests（`fast-check` / `Hypothesis` / `proptest`）与迁移用的 Differential Tests。同时立下三条铁律：变更绝不能修改评判自己的规则（`REVIEW.md` 强制从主干分支读取）、维护 39 条按 diff 触发的历史故障清单，以及新门禁一律按 `off → observe → enforce` 渐进切换。
+ **上线混沌压测（11 月 17 日，*[Using a "chaos loop" to harden the Claude Docs launch](https://claude.dev/blog/chaos-loop-claude-docs-launch/)*）**：Claude Docs 上线前三周还只是单机 PoC。工程师让 Claude Code 协调最多 30 个子代理在预发集群连跑两周混沌压测（模拟日建 1,000 万文档、2.2 万连接同时重连、杀节点加停库，经 Datadog MCP 读遥测并借 Slack MCP 向其他团队 Claude Tag 讨教），并刻意选用无 GC 的 Rust 与极简 vendored 依赖，使内存与延迟信号对 Claude 高度“可读”。Claude 定位按键复制热点并改用 copy-on-write，把单文档内存从 3 GB 压到 180 MB（所需 Pod 从 500 台缩至 50 台）；总计消耗约 12.5 万美元推理费，换来上线首周 460 万文档、20 亿请求仅 60 次服务端错误、629 次生产发布零回滚。
+ **自动化合并门禁（12 月 8 日，*[Our PRs doubled every 45 days](https://claude.dev/blog/our-prs-doubled-every-45-days/)*）**：只加 AI 审稿仍会被人类点 Approve 卡死。Anthropic 自研确定性策略引擎 Claude Approvals，结合语义分类器判断改动风险级别以及后续推送是否偏离已批意图（未偏离则免去反复重审），在 6–10 月合并量增长 7 倍以上的同时将回滚率压降约三分之二。

### 生产级系统迁移：Messages API 从 Python 重写为 Rust

验证成为瓶颈的另一个典型案例，是 11 月 25 日发表的 *[Migrating our Messages API to Rust](https://www.anthropic.com/research/migrating-api-to-rust)*。2024 年初至 2026 年秋，Messages API 流量增长 1,800 倍，Python 服务的校验、分词、安全分类与流式拆分开销巨大；团队起初仅用 Rust 重写输出解析，只省 8%–10% CPU，却让每个 token 在 Python 与 Rust 间来回跨越三次，得不偿失。

2026 年春，Claude 仅用约一周便写出 Rust 版核心路径——**生成器–验证器鸿沟（Generator–Verifier Gap）彻底翻转，难点不再是写代码，而是证明线上行为完全等价（Parity）**。团队面临三个实际难题：700 个旧测试深度耦合 Python 内存 mock，审计 Claude 迁移过来的测试时揪出 100 多处被悄悄削弱的断言，导致 4 月测试通过率高达 98%、真实线上输入匹配率却只有约 24%；Python 线上版持续日更无法冻结；模型输出本身非确定，且严禁读取客户请求原文。

破局思路是直接把线上生产系统当作隐私安全的对照基准（Oracle），围绕它搭建三层 Agent 验证闭环：

+ **检查点与脱敏差异比对（*Checkpointing + Fingerprint*）**：模型推理只跑一次，把同一份模型输出旁路回放给 Rust 服务，既消除非确定性又避免重复计费。每个处理环节设检查点，不记录文本原文，只提取四项元数据组成差异摘要（fingerprint）：处理步骤 `step`、提示词分段 `piece`、首个差异字节偏移 `first diff` 与两侧长度。脚本每 10–30 分钟聚类新差异，唤醒协调 Agent 派发子代理排查并在 Slack 发起讨论串。
+ **内环 / 外环 / 记忆环三层闭环**：内环中子代理在云沙箱同时持有两套代码和秒级对比器，仅凭差异摘要推测根因、构造复现请求直到修平并补回归测试；内外环接缝保留人工 PR 审查（自动验证只能判输出一致，不能判架构好坏——5 月曾有 Agent 为过校验把 Web Search 工具描述硬编码进本地文件，被工程师以破坏架构为由打回）；外环按模型与特性切片核验线上旁路流量差异是否归零；记忆环则把每次人工驳回沉淀为长期约束——写入 `CLAUDE.md`（6 月曾一次性归类 60 条评审意见）、在全代码库排查同类隐患，并固化为 lint 与“改 Python 必须同步改 Rust”的合并门禁。

2026 年 9 月公共流量全量切至 Rust，单请求 CPU 降约 70%、中位首字延迟（TTFT）降约 20%，全程零停机。工程师的工作重心也从内环修 bug 上移到最外环定规则与审查架构。

### 托管运行时与 API 编排原语

把 Agent 推向长程生产后，Anthropic 在运行时与 API 编排层沉淀了几项基础设计。最早落地的是 **[Claude Managed Agents](https://claude.com/resources/articles/claude-managed-agents)**（4 月发布、11 月进入企业 Beta，支持自托管与 Amazon Bedrock，token 照常另收 0.08 美元/session-hour）。其核心是把“大脑（harness）、双手（sandbox）与会话日志（session log）”彻底解耦——沙箱崩了可以立刻重建，harness 崩了能从日志断点续跑；同时内置离线记忆整理（dreaming）、独立上下文评审（outcomes，使 docx 与 pptx 任务成功率分别提升 8.4% 和 10.1%）以及对接 WAG 的凭据 Vault：

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Claude-Product-Insights/harness.jpg)

在 Messages API 层，Anthropic 另推出了两项直接服务于长程 Agent 的执行原语：

+ **顾问策略（*[The Advisor Strategy](https://claude.com/resources/articles/the-advisor-strategy)*）**：通过服务端工具 `advisor_20260301`，把传统“大模型拆解任务、小模型干活”的编排反过来——改由便宜快速的 Sonnet 或 Haiku 全程执行，卡壳时在同一次 `/v1/messages` 请求内向 Opus 或 Fable 咨询方案（顾问不调用工具，也不直面用户）。官方评测里，Sonnet 配 Opus 顾问在 SWE-bench Multilingual 提分 2.7 个百分点且省 11.9% 成本；Haiku 配 Opus 顾问在 BrowseComp 上直接从 19.7% 升至 41.2%，单任务反而比单跑 Sonnet 便宜 85%。
+ **异步工具调用（[Async Tools](https://claude.com/resources/articles/async-tools)）**：12 月 9 日在 Messages API 与 Managed Agents 正式 GA，支持逐次调用决定是否延后回传结果。面对耗时 20 分钟的测试套件或大型数据查询，Claude 不必原地阻塞干等，可以并发推进其他任务或先响应用户消息。

### Agent 记忆与 Harness 减负

11–12 月，Anthropic 接连发布两篇总结性工程文章，指向同一个共识：模型变强之后，外围记忆与脚手架设计都要学会做减法。

在记忆侧，11 月 6 日的 *[The components of agent memory](https://www.anthropic.com/research/components-of-agent-memory)* 将跨会话的持久化记忆拆成两层：在线写入阶段，对强模型只需说明记忆用途，放手让它自主判断哪些信息值得记录（强加“只记录失败”之类死规则反而拉低 Opus 4.7 与 Opus 5 的表现）；离线阶段则通过后台整理（Dreaming），以原始会话记录为基准修正漂移笔记，维护“互链 Wiki + 搜索”的混合索引。

团队重点提醒了两个工程边界：一是避免多个 Agent 并发写同一页导致内容互相覆盖，应改为单页单写者，同时警惕 Wiki 膨胀得比原文还大；二是顶层预载必须极度克制以防稀释指令，例如 Claude Code 的 auto memory 严格只预载 `MEMORY.md` 的前 200 行或 25 KB 当目录，细节按需读取。

12 月 8 日的 *[Unhobbling agent harnesses](https://claude.dev/blog/unhobbling-agent-harnesses/)* 把“做减法”推向整个脚手架层：过去为了给弱模型兜底而堆出来的工程套路，在强模型上往往变成负优化。在 Opus 5 与 Fable 5 上，Claude Code 直接删掉超过 80% 的系统提示词，编程评测毫无损失；费马大定理形式化实验中，把专用编排器 Prove2Me 换成通用的 git 加 SQL 数据库让 Fable 5.2 自主建表协作，完成更快且输出 token 直降三分之二。

客服工单基准的对照测试也算清了反模式的成本账：

+ 要求模型“每步复核”多花 23% 成本，每次工具调用挂载评审模型多花 89%，强制派发子代理多花 55%，堆砌 `IMPORTANT / MUST` 提示词多花 11%——四项全部零精度增益；
+ 比起层层加限制，更有效的做法是向模型暴露真实的时间与 token 预算信号，并用 `effort` 参数替代提示词语气放大器。团队同时放出了两套排查工具：Claude Code 内置的 `/doctor prompt-audit`，以及面向自定义 Claude Platform harness 的 `claude-api` skill 命令 `/claude-api harness-audit`（在植入反模式的基准上平均降本约 23%）。

### 构建常驻智能体：五原语架构

11 月 13 日发表的 *[Building always-on agents](https://claude.com/resources/articles/building-always-on-agents)* 将前面提到的身份授权、沙箱隔离、权限控制、记忆与托管运行时整合成一套可直接落地的常驻架构。文章点明常驻 Agent 复兴的两大前提——模型具备可靠边界判断力，且长程成本大幅下降（Opus 5.5 在某长程编程基准上的单任务成本比 Opus 5 低 78%）；并先破除一个常见误解：**所谓“Always-on”只是用户体验，底层系统绝大多数时间在休眠**——事件唤醒它在一个保留转录的 `session` 内执行短暂的 `run`，落盘记忆后继续入睡。

外围系统由五个原语构成：

1. **Event Inbox（事件收件箱）**：由持久化事件表、HTTP Handler 与后台 Worker 组成。绝不让外部 Webhook 直调 Agent，Handler 秒级应答；Inbox 作为唯一真相源防崩溃丢单，单收件箱严格单活 Worker 防竞态，并对连续消息做批处理合并。
2. **Timers（定时器）**：独立持久化表加调度器，区分一次性跟进（follow-ups）与周期日程（schedules）。到期绝不直接拉起模型，而是往 Inbox 投递待处理事件。
3. **Memory（持久化记忆）**：映射至数据库或对象存储的目录树（可选配 Dreaming）。只存外部系统查不到的信息（其余存指针），拆为用户指令、用户笔记（只预载索引）、过往发信记录（防复读）与任务进度四类，配合 Prompt Caching 压低冷启动成本。
4. **Permissions（无人值守权限）**：把前文的 WAG、运行时隔离与 Auto Mode 串在一起——真实密钥不进沙箱，由外置凭据代理注入或借 **WAG** 签发短期受限令牌；中低风险命令交由 Auto Mode 把关；高风险动作触发 Deferred Tool Calls，挂起保存现场、释放 Worker 并借 MCP Apps 卡片请示人类，用户回复再作为新事件回流 Inbox 恢复会话。
5. **Outbox（发件箱）**：独立外发消息表加 Dispatcher。后台干完活只交结果不流式刷屏，每次 run 只有三种结局（发消息、沉默、延迟审批），铁律是 *"start quiet and then earn more of the user's attention over time"*。

若直接基于 Claude Managed Agents 构建，记忆库（含防外部内容污染的只读模式）、大脑/双手/日志解耦、Vault/WAG 与定时部署均已托管，开发者只需薄封装 Inbox、Follow-up 与 Outbox。
