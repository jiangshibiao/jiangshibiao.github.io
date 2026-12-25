---
categories: AI
cover: https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/covers/AI-Benchmarks.jpg
date: 2026-11-30 10:00:00
description: 按领域梳理主流大模型评测的任务设计、评分口径、开放范围、维护状态与第三方独立审计线索。
series: 前沿 AI 与大模型
tags: [Review, LLM, Benchmark]
title: 大模型 Benchmark 图鉴
updated: 2026-12-17
---

本文按能力维度梳理主流大模型的公开评测基准，覆盖任务设计、评分方式、开放范围、维护状态与第三方质量审计线索。全篇分为九章——**知识与推理、数学与科学、编程与工程、Agent 与工具、职业与专业、视觉／多模态与长文、安全与指令、综合与偏好**、**物理世界与机器人**。

正文优先收录被多家前沿实验室反复引用的现役评测，以及历史上奠定范式的核心基线；每章内部按厂商采用度星级（1—5⭐️）由高到低排列，其余细分任务、早期项目与补充基线汇总在文末附录。整理和核对版本、判分器与题目质量线索时，主要参考了 [Benchmark Almanac](https://www.benchmarkalmanac.com/)、[BenchmarkList](https://benchmarklist.com/benchmarks/)、[BenchLM](https://benchlm.ai/benchmarks) 等公开聚合目录，以及 [Benchmarks’ Last Exam](https://benchmarks-last-exam.com/benchmarks/) 与 [Epoch AI Benchmark Reviews](https://epoch.ai/benchmarks) 的独立质量审查，再尽量回溯至原论文和官方仓库。

![主流前沿大模型综合能力总览与八大领域分布](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/AI-Benchmarks/frontier-overview-v1-dashboard.png?v=3)

> 整理完这套榜单后，我从除了《物理世界与机器人》的前八章中选取了 54 项榜单（要求至少有 4 款模型使用了该榜单进行了测评，并对新纳入榜单附带饱和度与同机构集中度护栏），把他们的公开评测结果汇总成了上面这张主流前沿模型的综合能力总览。具体的评分口径、聚合算法与多组偏差实验单独拆成了另一篇文章：[《大模型通用能力排名》](/AI-Benchmarks-Ranking/)。

**常用指标**：`Accuracy / pass@1`（单次成功率）、`pass@k`（$k$ 次候选中至少成功一次）、`mean@k`（$k$ 次均值）、`pass^k`（同题重复 $k$ 次全部成功，衡量稳定性）、`best-of-k`（$k$ 次选优，须看选择器条件）、`Strict / All-pass`（全条件通过）与 `Partial / Mean Pass`（部分得分聚合）、`成对胜率` 及 `Elo / Bradley–Terry`（相对能力评分）。

每个榜单开头有如下标签：

- **厂商采用度**：1—5⭐️（综合主流厂商技术报告中的近期采用频率与 BenchmarkList 收录规模分级）。
- **系统形态**：裸模型、工具增强（检索／代码等）、Agent（多步环境交互）、机器人策略、级联系统、生成系统。
- **评分方式**：规则评分（答案／测试／环境状态）、模型裁判、人工评审。
- **开放范围**：公开、部分公开（保留正式测试或答案）、受限（需申请／指定服务）、私有、方法公开。
- **更新方式**：静态、滚动（持续增删或收票）、动态（规则生成或依赖实时环境）、按版本。
- **对象（特例）**：平台、指标（综合指数／时间跨度等）、个人榜单。斜线表示不同设置／分支，加号表示联合使用；跨报告比较同名评测时需对齐版本、子集、工具框架与判分器。

## 知识与推理

### GPQA Diamond

*5⭐️ · 裸模型／工具增强 · 规则评分 · 受限 · 静态*

[GPQA](https://arxiv.org/abs/2311.12022) 是专家编写的研究生级生物、物理和化学选择题；原始主集 448 题，Diamond 是 198 题精选子集。按选项正确率评分。专家与非专家的答题验证用于筛选高质量问题。

![GPQA 的出题验证流程与跨学科人工验证结果](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/AI-Benchmarks/gpqa-curation-validation.png)

*左图展示出题、专家反馈、修订与非本专业验证；右图按答题者专业和题目领域统计人工正确率。取自 [GPQA 原始论文 Figure 1、2](https://arxiv.org/html/2311.12022v1#S1.F1)，并排拼接。*

数据可按项目规则获取，Diamond 是经过质量筛选的固定子集。

### Humanity’s Last Exam

*5⭐️ · 裸模型／工具增强 · 模型裁判 · 部分公开 · 静态／滚动*

[HLE](https://lastexam.ai/) 覆盖百余学科的高难度文本与图像问题，公开定稿有 2,500 题，主要要求明确的最终答案。依据参考答案判定正确性，并评价置信度校准；原始实现使用模型裁判核对答案。

![HLE 的古典学铭文翻译题与化学反应题并排展示](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/AI-Benchmarks/hle-question-examples.png)

*左为铭文翻译，右为有机反应机制判断。截取 [HLE 论文 Figure 2](https://arxiv.org/html/2501.14249v12#S1.F2) 中的两道含图题，并排拼接。*

有公开题集及另行保留的私有题目。[HLE-Diamond](https://lastexam.ai/blog/hle-diamond) 精修为 1,000 题，HLE-Rolling 则持续补入新题；原版另有纯文本、含图及工具增强等运行设置。

针对原版 HLE 与精修子集，公开的独立质量审查结果可分别对照：[FutureHouse（2025 年 7 月）](https://www.futurehouse.org/research/hle-exam)对原版 321 道纯文本化生题做文献复核，发现 **29 ± 3.7%** 的参考答案与同行评审文献直接冲突，并发布 149 题的 [HLE Bio/Chem Gold](https://huggingface.co/datasets/futurehouse/hle-gold-bio-chem)（HLE 团队自查化生健康子集亦报告约 18% 分歧）；社区后续另推出系统修订版 [HLE-Verified](https://arxiv.org/abs/2602.13964)；[Epoch AI 审查](https://epoch.ai/benchmarks/hle/review)抽检原版 48 题，认定 **22 题（46%）** 存在实质影响准确率的错误，给出 **Flawed** 结论。针对精修子集 HLE-Diamond，[BLE 的独立抽查](https://benchmarks-last-exam.com/blog/hle-diamond-review/)（50 道知识题 + 50 道推理题）将 **5 题（5%）** 标为 Refused（2 题内容问题、3 题误判）；由于不同审查的抽样范围与判定口径各异，各项比例宜分别参照而非直接相减。

[Prime Intellect 的审查](https://www.primeintellect.ai/blog/auditing-public-evaluations)另展示了带工具运行从公开评测轨迹中取回标准答案的案例。域名黑名单难以覆盖所有镜像，拦截答案泄露的监控器也会误判；联网答对时，还需检查答案是否来自正常检索与推理。

### MMLU-Pro

*4⭐️ · 裸模型 · 规则评分 · 公开 · 静态*

[MMLU-Pro](https://github.com/TIGER-AI-Lab/MMLU-Pro) 在 MMLU 基础上构建 14 个领域、超过 1.2 万道知识题，将候选选项从四个增至最多十个，并增加推理要求。按选项正确率及学科分项统计。

题目、答案和评测材料公开。原始 MMLU 与 Pro 均以英文考试题为主，采用各自的固定题集。针对原版 MMLU 的标注质量，Gema 等人的审计论文 [Are We Done with MMLU?](https://arxiv.org/abs/2406.04127) 发现多学科存在大量错题与歧义（例如论文抽查的 Virology 题中高达 **57%** 含错），并由此衍生出人工重标子集 MMLU-Redux；这也是评测界转向 MMLU-Pro 或清洗版子集的重要背景。

### ARC-AGI

*3⭐️ · 裸模型／工具增强／Agent · 规则评分 · 部分公开 · 按版本*

[ARC-AGI](https://arcprize.org/arc-agi) 测试从少量示例中归纳新规则的能力。**ARC-AGI-1** 是静态彩色网格题，通常给约三组输入—输出示例，要求生成完整匹配的新网格；公开训练集与评测集各 400 题，另有各 100 题的 semi-private 与 private 评测集。程序搜索、测试时训练与多次候选生成都可能参与求解，官方同时记录尝试次数和计算成本。

**[ARC-AGI-2](https://arcprize.org/arc-agi/2/)** 保留网格输入与精确匹配评分，增加符号解释、组合及上下文依赖。公开训练集 1,000 题，公开、semi-private 与 private 评测集各 120 题；官方通过人类测试校准难度，并修订可被暴力搜索破解的任务。

![ARC-AGI-2 的两道官方示例，左右并排展示符号解释与组合推理任务](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/AI-Benchmarks/arc-agi-2-examples.png)

*左图是符号解释，右图是组合推理；每幅图上方展示一组输入—输出关系，下方给出待解输入。图片取自 [ARC-AGI-2 官方介绍](https://arcprize.org/arc-agi/2/)，并排拼接。*

**[ARC-AGI-3](https://arcprize.org/arc-agi/3/)** 改为无完整文字规则的交互环境，Agent 需要探索机制、发现目标并规划行动。[首发论文](https://arxiv.org/abs/2603.24621) 列出 135 个环境：25 个公开示范、55 个 semi-private、55 个完全私有，每个环境至少六关。它按相对人类的行动效率评分，100% 表示达到相应人类效率基准。公开示范集刻意较易，私有集包含不同机制。

同一模型也可以有两套交互成绩。ARC Prize 在 GPT-6.2 Astra 的 ARC-AGI-3 半私有集上分别运行了 Standard 和 Provider Adapter。前者允许模型保留自己写的笔记，后者还能跨请求保留推理状态、在长对话中压缩上下文。两套框架分别列榜，比较时要对齐框架和推理档位。[ARC Prize 运行记录](https://arcprize.org/results/openai-gpt-6-2-astra)

[Epoch AI 于 2026 年 10 月的审查](https://epoch.ai/benchmarks/arc-agi-3/review)将 ARC-AGI-3 评为 **Flawed**，指出官方 Standard 框架会在每步行动后丢弃模型推理并在 17.5 万字符处截断历史，严重压低模型表现（例如 GPT-6 Astra 在 Standard 仅得 **62.7%**，在 Provider Adapter 下则达 **98.6%**）；此外评分衡量相对人类的行动效率，却只告知模型“目标是赢”而未提示追求效率，且框架、提示与榜单缺少版本号，还有 19 条榜单记录超出了标称的 1 万美元成本上限。

### 致知（toyama nao 私榜）

*3⭐️ · 对象：个人榜单 · 裸模型／Agent · 规则评分 · 私有 · 滚动*

[致知](https://llm2014.github.io/llm_benchmark/) 由 [toyama nao](https://www.zhihu.com/people/toyama) 在逻辑／推理榜中用中文私有题跟踪规则归纳、状态操作、多轮线索利用等非常规任务。题库长期不超过 28 题、270 个用例，每月换题。按题归一化计分；十月对超过 80K／128K 推理 token 的简单／复杂题扣分，最多扣单题一半。“上限探索”以最佳已知解为满分，后来突破会重算旧分。

[![致知 2026 年 12 月逻辑榜，按中位分数降序排列的前 16 行](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/AI-Benchmarks/toyama-2026-12.png?v=3)](https://llm2014.github.io/llm_benchmark/)

*致知网站 2026 年 12 月逻辑榜，按中位分降序截取。点击查看[完整榜单](https://llm2014.github.io/llm_benchmark/)。*

题型、规则、结果和历史公开，完整试题私有。网站另设 **Agent 榜**，按应用开发、动画、数据处理、Metal、科学任务、Rust 应用和调试等任务展示完成情况，并记录 Claude Code 等运行框架；**视觉榜**测试图像输入下的表现，列出极限分、中位分、耗时和成本。

### C-Eval

*2⭐️ · 裸模型 · 规则评分 · 公开 · 静态*

[C-Eval](https://github.com/hkust-nlp/ceval) 包含 13,948 道中文选择题，覆盖 52 个学科及初中、高中、大学、专业四个难度层级，按正确率与学科分项统计。项目早期将测试集答案保留在评测服务器以防刷榜，于 2025 年 7 月公告开放完整测试集；当前对前沿后训练模型已趋于饱和，主要用作基座模型的中文通用知识基线。

### Global-MMLU 与 Global-MMLU-Lite

*2⭐️ · 裸模型 · 规则评分 · 公开 · 静态*

[Global-MMLU](https://huggingface.co/datasets/CohereLabs/Global-MMLU) 将 MMLU 扩展到包含英语的 42 种语言，每种语言有 14,042 道测试题，结合机器翻译、专业翻译与社区校订，按选择题正确率评分。它为每种语言的 2,850 道题标注文化相关性，可分别观察文化相关与文化无关题目的表现。[Global-MMLU-Lite](https://huggingface.co/datasets/CohereLabs/Global-MMLU-Lite) 使用 15 种语言的人工翻译版本，每种语言各取 200 道文化相关题和 200 道文化无关题；题目、答案与标注公开。

### BBH 与 BBEH

*1⭐️ · 裸模型 · 规则评分 · 公开 · 静态*

[BIG-Bench Hard（BBH）](https://github.com/suzgunmirac/BIG-Bench-Hard) 从 BIG-Bench 中挑选 23 类推理任务，公开合集共 6,511 题，覆盖逻辑、符号、日期和多步理解，按确定答案评分；题目、提示与实现公开。

[BIG-Bench Extra Hard（BBEH）](https://github.com/google-deepmind/bbeh) 延续这些推理方向，用更长的推理链和更复杂的规则构造新任务。完整版 4,520 题，Mini 版 460 题，题目与评测实现同样公开。

## 数学与科学

### AIME

*4⭐️ · 裸模型／工具增强 · 规则评分 · 公开 · 滚动*

[AIME](https://en.wikipedia.org/wiki/American_Invitational_Mathematics_Examination) 是由美国数学协会（MAA）举办的美国数学邀请赛，每份试卷 15 题，答案为 000—999 的整数，覆盖代数、几何、数论和组合。自动核对最终答案使它常被用于推理模型评测。

历年试卷和答案公开，每年 I、II 两套卷各 15 题。模型评测常按年份选题，报告单次正确率、多次运行平均或多数投票结果。[MathArena（2025）](https://arxiv.org/abs/2505.23281) 指出，往年 AIME 赛题公开后很快面临数据污染，且单年仅 30 题的样本量导致分数方差较大；同时，并行测试时计算（如多数投票）与单次运行平均的结果差异显著，比较时必须对齐采样协议与年份。

### HMMT

*4⭐️ · 裸模型／工具增强 · 规则评分 · 公开 · 滚动*

[HMMT（Harvard–MIT Mathematics Tournament）](https://www.hmmt.org/www/archive) 是由哈佛、麻省理工及周边高校学生组织主办的高中数学竞赛，每年分 2 月和 11 月两场，2 月场难度整体高于 AIME，覆盖代数、数论、几何与组合，答案为可自动核对的简短数学结果。

历年试题与解答公开。随着 AIME 趋近饱和，前沿推理模型越来越多地采用最新一届 HMMT（如 Feb 2025、Nov 2025、Feb 2026）作竞赛数学补充基准；由于每场包含多个个人赛与主题轮次，比较不同报告时须明确具体场次、轮次和抽题范围，以及单次运行与多次采样的差异。

### IMO-AnswerBench

*4⭐️ · 裸模型／工具增强 · 规则评分 · 公开 · 按版本*

[IMO-AnswerBench](https://github.com/google-deepmind/superhuman/tree/main/imobench) 是 Google DeepMind IMO-Bench 家族的短答案分支，包含 400 道奥赛级数学题，覆盖代数、组合、几何和数论。模型提交可验证的最终答案，评分侧重答案正确性；同一家族另有证明、证明评分与 Lean 形式化分支。题目和答案公开，2026 年 2 月发布 v2，修正含混题意与错误答案，旧版已弃用。

### CritPt

*4⭐️ · 工具增强 · 规则评分 · 受限／私有 · 按版本*

[CritPt v2](https://artificialanalysis.ai/evaluations/critpt-v2) 包含 70 个研究级物理挑战，要求产出数值、符号表达式或可执行函数，在离线代码环境中求解。由官方判分服务器检查提交。AAII 使用的是 **40 题 Hard 子集**，并对重复运行取平均正确率。

方法与示例公开，判分 API 向获批研究者开放；Hard 的具体题目清单为私有。v2 修正题干、错误与歧义；2026 年 11 月的判分改进触发 AA 对全部模型重算。Hard 子集排除了发布时多款模型每次都能解出的题。

针对早期的 CritPt v1，[Epoch AI 审查](https://epoch.ai/benchmarks/critpt/review)将其评为 **Flawed**，汇总了 [Ansari 等人（2026）](https://arxiv.org/abs/2609.13009) 与 Anthropic 的两项独立审计：前者抽检 56 题发现 **21 题（抽检占比 37.5%，按全集 71 题计已知下界 ≥29.6%）** 存在题干欠定义、遗漏假设或函数不完整等问题；在修复 19 题并剔除 2 题后，Fable 5 的得分由原版 **28.57%**（mean@5、Max）升至修复版 **78.24%**（mean@4、High，且包含评分口径调整）。这也说明研究级物理题的题面严谨度与评测配置对结果影响极大。

### FrontierScience

*3⭐️ · 裸模型／工具增强 · 规则评分／模型裁判 · 部分公开 · 静态*

[FrontierScience](https://openai.com/index/frontierscience/)（[论文](https://arxiv.org/abs/2601.21165)）由 OpenAI 发布，面向超越常规选择题的专家级物理、化学与生物推理，分为两条轨道：**Olympiad** 轨道采用国际奥赛级（IPhO、IChO、IBO）题目，按可验证的简短答案评分；**Research** 轨道由博士级开放式科研子任务构成，按每题 10 分的专家 rubric 由模型裁判评分。

完整题库包含数百道新撰题目，[Hugging Face 公开金标准子集](https://huggingface.co/datasets/openai/frontierscience)包含 160 道测试题；两条轨道任务形态与评分方式不同，比较时须分别报告。

### MathArena Apex

*3⭐️ · 裸模型／工具增强 · 规则评分 · 公开 · 静态*

[MathArena Apex](https://matharena.ai/apex/) 从近百场竞赛中筛出 12 道高难度题：六道原本就是答案题，六道由证明题改写，筛选时要求多款模型多次尝试均未解出。另有 [Apex Shortlist 2025](https://huggingface.co/datasets/MathArena/apex-shortlist) 的 47 题集合，采用更宽的难度范围。两套题均公开题目、来源与答案，按最终答案评分；官网提供运行输出，Apex 与 Shortlist 分开统计。[MathArena 论文](https://arxiv.org/abs/2505.23281) 强调在竞赛题目公开后的第一时间评测以规避训练污染。

### BioMysteryBench

*3⭐️ · Agent · 模型裁判 · 受限 · 按版本*

[BioMysteryBench](https://huggingface.co/datasets/Anthropic/BioMysteryBench-full) v11 包含 90 个生物信息学谜题。输入是匿名化的生物数据，要求通过序列比对、表达分析、变异分析或结构分析等方法判断样本来源与关系，并按参考答案和 rubric 评分。

题目、数据和答案判据可在接受评测用途条款后获取，运行允许使用指定参考数据库。v11 在答案审计后删除 9 题、修改 24 题，并公开变更记录。

### MATH

*3⭐️ · 裸模型／工具增强 · 规则评分 · 公开 · 静态*

[MATH](https://arxiv.org/abs/2103.03874) 包含 12,500 道竞赛数学题，按主题和难度分组；[MATH-500](https://huggingface.co/datasets/HuggingFaceH4/MATH-500) 是从测试集抽取的 500 题子集。

题目与解答公开，常以最终答案的数学等价性评分。

### GSM8K 与 MGSM

*2⭐️ · 裸模型／工具增强 · 规则评分 · 公开 · 静态*

[GSM8K](https://github.com/openai/grade-school-math) 包含 7,473 道训练题和 1,319 道测试题，以通常需二至八步的小学应用题测试数量关系理解与计算。[MGSM](https://github.com/google-research/url-nlp/tree/main/mgsm) 将其中 250 道题人工翻译为十种语言，加上英语原题共十一种语言，适合在同源数学问题上比较语言差异。

两者通常核对最终数值，题目和答案公开。关于 GSM8K 的污染与推理稳健性，学界有几项著名研究：Scale AI 构造同风格新集 [GSM1k](https://arxiv.org/abs/2405.00332) 后发现，部分模型准确率较 GSM8K **最高下降 8%**，且模型补全 GSM8K 原题的能力与掉分幅度正相关（Spearman $r^2 = 0.36$）；Apple 的 [GSM-Symbolic](https://arxiv.org/abs/2410.05229) 替换题中人名、数值或加入无关条件后，观察到模型分数波动与下降，质疑表面推理的稳健性；而后续统计复检论文 [The Importance of Being Statistically Earnest（2026）](https://arxiv.org/abs/2605.28700) 采用带逐题随机效应的广义线性混合模型重测 20 款开源模型，认为 GSM-Symbolic 的原结论在统计推断上并不稳固。

### FrontierMath

*2⭐️ · 工具增强 · 规则评分 · 受限／私有 · 按版本*

[FrontierMath](https://epoch.ai/frontiermath) 由数学研究者编写数百道未发表问题；Tier 1–3 从本科进阶到高年级研究生探索问题，Tier 4 面向研究级数学。求解需要长链推导、计算或构造满足条件的对象。以可验证答案为目标，使用程序等机制验收。

论文、示例及方法公开，完整正式题目受限。各层级分别组织题目与扩展集，按对应的数值容差、工具和计算预算运行。

**FrontierMath Erdős** 选取 68 道在 2026 年 8 月建集时仍未解决的 Erdős 问题，要求用 Lean 提交证明。Epoch 的标准运行给每题一次尝试、300 美元和 72 小时，并将标准运行、额外尝试和外部解答分别登记。后续模型再解同一道题时，可以按公开证明的日期判断它在测试当日是否仍是开放问题。[Epoch 的逐题证明与运行记录](https://epoch.ai/benchmarks/frontiermath-erdos)

### LAB-Bench 与 LABBench2

*2⭐️ · 裸模型／工具增强／Agent · 规则评分＋模型裁判 · 部分公开／受限 · 按版本*

[LAB-Bench](https://github.com/Future-House/LAB-Bench) 的原始论文包含超过 2,400 道生命科学选择题，分为八大类、30 个子任务，涵盖文献与数据库检索、图表理解、实验方案排错、序列操作和分子克隆。约 80% 题目公开，20% 保留为私有测试。ProtocolQA 是其中的实验方案子集，部分模型报告另将其改为开放式短答。

[LABBench2](https://huggingface.co/datasets/EdisonScientific/labbench2) 包含近 1,900 个生命科学研究任务，覆盖文献、专利、临床试验、数据库、图表、实验方案、序列分析和分子克隆等。任务使用真实科研资料，要求检索证据、读取附件或完成生物计算；序列与克隆任务使用专用验证程序，其余任务按参考答案、召回要求及模型裁判评分。

数据在接受访问条件后获取，[评测框架](https://github.com/EdisonScientific/labbench2) 公开。项目以纠正明确错误为主要维护方式，2026 年 3 月替换了存在数据问题的 150 道 sourcequality 题，10 月修正了一道 tableqa2 的参考答案。

### miniF2F

*2⭐️ · 裸模型／工具增强 · 规则评分 · 公开 · 静态*

[miniF2F](https://github.com/openai/miniF2F) 将 488 道中学、大学及奥赛数学题形式化为定理，通常分为各 244 题的验证集和测试集，要求生成证明助理可以接受的证明。由形式化系统内核检查证明是否合法。

定理、划分和证明环境公开；原始 OpenAI 仓库已归档，另有 Lean、Metamath 等版本及后续移植；评测通常报告给定搜索预算下通过内核验证的题目比例。

## 编程与工程

### Terminal-Bench

*5⭐️ · Agent · 规则评分 · 公开 · 按版本*

[Terminal-Bench](https://www.tbench.ai/) 让 Agent 在终端完成编译、环境修复、数据处理、系统配置或训练等多步骤任务；2.0／2.1 为 89 题，4.0 为 66 题。在任务容器中执行操作，由隔离的测试脚本检查最终状态与产物。

![Terminal-Bench 的任务输入、容器内执行与测试验收](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/AI-Benchmarks/terminal-bench-task.png)

*以将 COBOL 程序改写为 Python 为例，展示任务容器、Agent 执行与测试验收。取自 [Terminal-Bench 2.0 论文 Figure 2](https://arxiv.org/html/2601.11868v1#S2.F2)。*

任务、容器与验收代码公开，随主要版本修订题目、镜像和检查器。Harbor 提供运行框架，Terminus 是配套 Agent。

第三方 [Benchmarks’ Last Exam（BLE）审查](https://benchmarks-last-exam.com/blog/terminal-bench-4-review/)将 4.0.0 的 66 题中的 50 题标为 Refused，即认定存在实质缺陷。例如 `distributed-dedup` 的判分器用集合比较代替多重集比较，重复输出全部正确行仍能得满分；上游 [PR #2687](https://github.com/harbor-framework/terminal-bench/pull/2687) 附有运行对照并改用 `exceptAll`。[Epoch AI 对 4.0.0 的审查](https://epoch.ai/benchmarks/terminal-bench-4/review)同样将其评为 **Flawed**，确认 66 题中已有 **30 题（45.5%）** 存在公开记录的判分缺陷。

### SWE-bench

*5⭐️ · Agent · 规则评分 · 公开 · 按版本*

[SWE-bench](https://www.swebench.com/) 根据真实 GitHub issue 修复既有仓库。原版 2,294 题，Lite 300 题，Verified 500 题。修复后须通过原先失败的测试，同时保住原先通过的测试，通常统计任务解决率。

![SWE-bench 从 GitHub issue 和代码仓库生成补丁，再通过测试验收的流程](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/AI-Benchmarks/swe-bench-workflow.png)

*输入 issue 与仓库，生成补丁后检查失败测试是否修复、原有测试是否保持通过。图片来自 [SWE-bench 官方仓库](https://github.com/SWE-bench/SWE-bench#overview)。*

[Multilingual](https://www.swebench.com/multilingual.html) 有 42 个仓库的 300 题，覆盖九种编程语言；[Multimodal v2](https://www.swebench.com/multimodal.html) 有 480 题，问题依赖截图、界面或图表中的视觉信息。v2 于 2026 年 9 月修订环境和视觉资产处理，并移除不稳定或无法可靠验收的任务。

数据、测试及运行框架公开；Verified 是经过人工复核的固定子集，后续版本继续修订任务与检查器。

关于 SWE-bench Verified 的测试质量与污染风险，社区与厂商有大量独立审计：[OpenAI 在 2026 年 2 月宣布不再评估 SWE-bench Verified](https://openai.com/index/why-we-no-longer-evaluate-swe-bench-verified/)，指出其抽审的 27.6% 任务中有 **59.4%** 存在有缺陷的测试用例（会错误拒绝功能正确的补丁），且静态开源仓库普遍面临预训练污染；[Epoch AI 审查](https://epoch.ai/benchmarks/swe-bench-verified/review)据此将 Verified 评为 **Flawed**。学术研究方面，[UTBoost（2025）](https://arxiv.org/abs/2506.09289) 通过扩增单元测试暴露了原测试集不足导致的假阳性，[Does SWE-Bench-Verified Test Agent Ability or Model Memory?（2025）](https://arxiv.org/abs/2512.10218) 检验了模型对旧 issue 的训练记忆，[Investigating Test Overfitting on SWE-bench（2025）](https://arxiv.org/abs/2511.16858) 则分析了测试过拟合问题。

### SWE-bench Pro

*5⭐️ · Agent · 规则评分 · 部分公开 · 按版本*

[SWE-bench Pro](https://github.com/scaleapi/SWE-bench_Pro-os) 由 Scale AI 独立维护，受到 SWE-bench 启发，强调更长程的软件工程修复。V2 公共集包含 11 个仓库的 642 项任务，以测试验收补丁；锁定协议让 Agent 阶段离线，再将最终补丁应用到干净环境中检查，减少残留状态或测试环境改动的影响。

![SWE-bench Pro V2 从离线生成补丁到全新环境复验的流程](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/AI-Benchmarks/swe-bench-pro-v2-protocol.png)

*Agent 离线产生补丁，再在全新环境中应用补丁并验收。根据 [SWE-bench Pro V2 锁定协议](https://github.com/scaleapi/SWE-bench_Pro-os/tree/main/v2#the-locked-protocol)整理绘制。*

公共分支提供任务镜像、参考补丁和评测材料，另设 Commercial／Private 分支。V2 更新了任务及检查器，另划出 **HARD-51** 子集；Full 与 Hard 分别对应 642 题和 51 题。

多项独立审计对公开集的任务质量提出了批评：[Epoch AI 审查](https://epoch.ai/benchmarks/swe-bench-pro/review)将其评为 **Flawed**，汇总了 [OpenAI（2026 年 7 月）](https://openai.com/index/separating-signal-from-noise-coding-evaluations/)估计约 **30%** 任务存在误导性提示或过严／过松测试、[Datacurve（2026 年 5 月）](https://deepswe.datacurve.ai/blog/deepswe#cleaner-verifier-judgments)报告 **24% 假阴性与 8.5% 假阳性**，以及 [Jonathan Gabor（2026 年 2 月）](https://www.lesswrong.com/posts/nAMhbz5sfpcynjPP5/swe-bench-pro-is-even-worse) 抽查 100 题发现 83 题含“需求膨胀”等缺陷的结论。社区随后在 2026 年 9 月推出清洗分支 [SWE-Bench Pro Verified](https://arxiv.org/abs/2609.08149)，专门排查金标准补丁泄露导致的奖励作弊与测试范围错配。

### DeepSWE

*5⭐️ · Agent · 规则评分 · 公开 · 按版本*

[DeepSWE](https://github.com/datacurve-ai/deep-swe) 由 Datacurve 发布，用 91 个仓库中的 113 个原创任务测试长程软件工程，覆盖 TypeScript、Go、Python、JavaScript 和 Rust。任务从需求出发编写，要求跨文件实现功能或修复问题，以行为测试验收。

![DeepSWE 中 Happy DOM 异步读取终止与 wasmi 陷阱转储任务](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/AI-Benchmarks/deepswe-task-examples.png)

*两道公开任务的目标行为：左为 [Happy DOM 关闭页面后的异步处理](https://github.com/datacurve-ai/deep-swe/blob/main/tasks/happy-dom-abort-pending-body-reads/instruction.md)，右为 [wasmi 的 Wasm 陷阱转储](https://github.com/datacurve-ai/deep-swe/blob/main/tasks/wasmi-trap-coredumps/instruction.md)。根据题面整理绘制。*

任务、环境、检查器和参考解法公开。v1.1 将最终提交提取为补丁，在干净的独立容器中验收；官方榜单使用 Pier 框架与 mini-swe-agent，并记录成本、步数和任务修订。

两项独立审查均指出了 v1.1 的判分与题目质量问题：[BLE 对全部 113 题的审查](https://benchmarks-last-exam.com/blog/deepswe-review/)（2026 年 11 月）将 **57 题（50.4%）** 标为 Refused、15 题 Doubtful、41 题 Accepted，缺陷集中在漏检核心错误（22 题）、题干未写明的评分要求（17 题）和判分逻辑错误（9 题）；[Epoch AI 审查](https://epoch.ai/benchmarks/deepswe/review)（2026 年 9 月）也仅从假阴性方向就人工确认了至少 **23/113 题（>20.3%）** 存在问题，给出 **Flawed** 结论。

### SciCode

*5⭐️ · 裸模型／工具增强 · 规则评分 · 公开 · 静态*

[SciCode](https://scicode-bench.github.io/) 将科研问题转为可运行的计算程序，含 80 个主问题、338 个子问题。模型需选对科学公式和数值方法，并把子步骤组合成完整计算，使用参考解法及数值测试评分。

问题、解法和评测实现公开，分别报告主问题和子问题成绩，并提供附加背景知识的运行设置。由于主问题要求所有子步骤串联正确、误差容易逐级累积，主问题得分长期远低于子问题；部分模型报告仅列 subtask 成绩，不能直接与主问题分数混比。

### LiveCodeBench

*4⭐️ · 裸模型／工具增强 · 规则评分 · 公开 · 滚动*

[LiveCodeBench](https://livecodebench.github.io/) 持续整理有发布时间和难度分级的竞赛题，测试代码生成、修复、执行结果预测等能力；例如 release_v6 含 2023 年 5 月至 2025 年 4 月的 1,055 题，实际题数由 release 与日期窗口决定。执行测试或匹配目标输出，通常报告 pass@1。

题目和评测实现公开，可按发布日期选择时间窗口。Codeforces 是题目来源之一，也是独立的竞赛平台；模型报告中的模拟 rating 由所选比赛、提交规则及换算方法决定。

### SWE-Atlas

*4⭐️ · Agent · 规则评分＋模型裁判 · 部分公开 · 按版本*

[SWE-Atlas](https://github.com/scaleapi/SWE-Atlas)（[论文](https://arxiv.org/abs/2605.08366)）由 Scale AI 构建，将编程 Agent 评测从“根据 issue 修补丁”扩展到三类真实工程工作流：**Codebase Q&A**（124 题，深入理解大型仓库并回答工程问题）、**Test Writing**（90 题，编写生产级测试）和 **Refactoring**（70 题，代码重构）。

任务故意保留真实研发中的部分欠定义特征，评分结合程序化检查与专家 rubric；官方公开了 [SWE-Atlas-QnA 数据集](https://huggingface.co/datasets/ScaleAI/SWE-Atlas-QnA)与运行框架，三类工作流分别列榜。

### ProgramBench

*4⭐️ · Agent · 规则评分 · 部分公开 · 静态*

[ProgramBench](https://www.vals.ai/benchmarks/programbench) 给 Agent 可执行程序和行为说明，要求通过黑盒观察重建功能等价的源码，覆盖 200 个任务。使用隐藏行为测试，区分全部通过（Fully Resolved）、至少 95% 通过（Almost Resolved）以及平均测试通过率。

任务允许外部运行，最终验收与解题环境隔离。不同厂商的运行口径存在明显差异：部分团队按参考程序的测试稳定性筛选 golden subset（例如分别使用 166 题或 172 题子集），或以 95% 通过率作为二值门槛，读表时需对齐子集和阈值。

### FrontierCode

*4⭐️ · Agent · 规则评分＋模型裁判 · 私有 · 按版本*

[FrontierCode](https://artificialanalysis.ai/evaluations/frontiercode) 2.0 包含 132 个真实仓库任务，检查补丁是否达到可合并标准，覆盖功能、性能、修改范围与代码质量，通常需要理解并修改多个相关组件。隐藏单元测试、阻断条件与带权 rubric 联合评分，部分质量判断依赖模型裁判。

方法与任务构建说明公开，正式题集私有。[2.0](https://artificialanalysis.ai/evaluations/frontiercode-2-0) 从 1.1 的 150 题重建为 132 题，并放宽部分修改范围约束，接受更多合理的附带修改；[系统卡 §8.4](https://www.anthropic.com/document/claude-fable-5-2-mythos-5-2-system-card)说明了这些变化。当前 AAII 使用 2.0，两个版本的分数分别记录。

### NL2Repo-Bench

*4⭐️ · Agent · 规则评分 · 公开 · 按版本*

[NL2Repo-Bench](https://github.com/multimodal-art-projection/NL2RepoBench) 包含 104 个从自然语言说明生成完整仓库的任务，要求从零实现可运行的软件，再通过任务测试验收。任务、环境与评分流程公开。运行协议限制下载原项目、读取缓存或 Git 历史等取回参考实现的路径；部分厂商在复现中还自行修正过不一致任务或检查器，并将作弊轨迹记零，比较成绩时需核对是否使用原版测试包。

### SWE-Marathon

*4⭐️ · Agent · 规则评分 · 公开 · 按版本*

[SWE-Marathon](https://www.swe-marathon.org/) v1.1 包含 20 个多小时软件工程任务，涉及整仓重写、系统实现、性能优化和 GPU 后训练。Agent 持续试验、调试并提交产物，主要按任务是否通过验收计二值分数，同时保留过程轨迹。

任务与运行材料公开。v1.1 修订全部 20 个任务，收紧验收与网络访问规则，旧版结果单独保留。

### Terminal-Bench-Science

*4⭐️ · Agent · 规则评分 · 公开 · 按版本*

[Terminal-Bench-Science](https://www.terminal-bench-science.ai/) 0.1 用 70 个任务测试终端中的科研工作流，例如整理观测数据、运行科学软件和分析结果，由任务检查器验收最终状态与产物。

[任务与运行框架](https://github.com/harbor-framework/terminal-bench-science) 公开，以版本化任务包发布，目前为早期版本。

同一模型、同一套 0.1 任务也有不同的运行结果。GPT-6.2 发布图中的 Fable 5.2 对照值来自 Artificial Analysis 的 mini-swe-agent 运行，Anthropic 自报值来自 Claude Code 的最高推理档位。两项结果分别对应各自的 Agent 框架。[发布页脚注 1](https://openai.com/zh-Hans-CN/index/introducing-gpt-6-2-astra-sol/)

[BLE 对 v0.1.0 全部 70 题的审查](https://benchmarks-last-exam.com/blog/terminal-bench-science-review/)将 **34 题（48.6%）** 标为 Refused、5 题 Doubtful、31 题 Accepted；其[学科覆盖分析](https://benchmarks-last-exam.com/blog/terminal-bench-science-coverage/)另将任务划分为 20 个学科类别，指出其中 8 类仅含一至两题，解读分学科能力时样本量有限。

### FrontierSWE

*3⭐️ · Agent · 规则评分 · 公开 · 按版本*

[FrontierSWE](https://www.frontierswe.com/) v2 有 34 个任务，覆盖系统实现、性能优化、科学计算、AI 研究与视觉工程，例如实现渲染器或优化推理系统。每题给 20 小时，按任务验收得分，重复五次并报告 mean@5。[任务与框架](https://github.com/Proximal-Labs/frontier-swe-v2)、运行轨迹和成本公开；v2 新增 21 题、淘汰四题，并替换了 v1 的 dominance score 评分方式。

### PostTrainBench

*3⭐️ · Agent · 规则评分＋模型裁判 · 公开 · 按版本*

[PostTrainBench](https://posttrainbench.com/) 以四个小型基础模型、七个下游评测组成训练任务，每次运行给一张 H100 和十小时，要求 Agent 自行设计后训练流程并提高模型表现。用训练后模型的评测成绩计分，并审查污染、外部 API 使用和模型身份；违规运行按规则回退。

方法、运行轨迹、规则与审查记录公开。v1.1 加强违规检查；v1.2 调整任务组成、修正评分、增加种子，并改变污染裁决方式；另衍生 12 题缩减子集 `PostTrainBench Lite`，跨报告比较时需与全量 v1.2 区分。[Epoch AI 审查](https://epoch.ai/benchmarks/post-train-bench/review)（2026 年 9 月）将其评为 **Verified**，是目前少数通过其独立质量审核的 Agent 评测之一。

### PaperBench

*3⭐️ · Agent · 规则评分＋模型裁判 · 部分公开 · 静态*

[PaperBench](https://github.com/openai/frontier-evals/tree/main/project/paperbench) 要求从零复现 20 篇 ICML 2024 论文，依次开发代码、在独立环境运行实验，再检查结果。按层级 rubric 判断复现要求的完成程度，自动裁判参与评分，执行产物提供核验依据。

论文、rubric 和代码公开，部分实验资源受上游许可或账号限制。Code-Dev 分支只评代码开发，完整评测还包含独立执行与实验结果验收。

### HumanEval

*2⭐️ · 裸模型 · 规则评分 · 公开 · 静态*

[HumanEval](https://github.com/openai/human-eval) 包含 164 道手写 Python 函数题，模型依据签名和说明补全函数，通过执行测试计算 pass@k。它确立了以功能测试而非代码文本相似度评价生成结果的常用方式。

题目、参考解法与测试公开；[EvalPlus（NeurIPS 2023）](https://arxiv.org/abs/2305.01210) 将原题测试用例大幅扩增后发现，多款模型的 pass@1 显著下跌，揭示了少量原测试掩盖的边界错误。作为最广为人知的公开静态题集之一，它也频繁出现在污染研究中——例如 2026 年 11 月的 [Benchleaking Is Accelerating](https://arxiv.org/abs/2611.21315) 指出，测试集泄露正从后训练下沉到预训练基座模型，静态公开代码题已难以单独代表泛化能力。

### Vibe Code Bench

*2⭐️ · Agent · 规则评分 · 私有 · 按版本*

[Vibe Code Bench](https://www.vals.ai/benchmarks/vibe-code) 要求从一页以内的产品说明构建完整 Web 应用，每项配约 20—60 个测试，通过模拟用户点击检查核心功能、边界条件和完整流程，再汇总测试得分。公开部分规格、应用产物与评测方法，正式任务总数未在方法页明确披露。v1.1 修订了认证要求、数据和判分流程；它与依赖审美投票的 WebDev Arena 分别观察功能完成和用户偏好。

### Code Migration

*2⭐️ · Agent · 规则评分 · 私有 · 按版本*

[Code Migration](https://www.vals.ai/benchmarks/code-migration-v1-1) 由 Vals AI 维护，测试 Agent 将现有程序忠实重实现到目标语言的能力。v1.1 包含 120 个 CLI 跨语言迁移任务（30 个源仓库分别迁向其余四种现代语言，覆盖 Python、Java、Kotlin、Rust 与 C++）以及 10 个遗留 COBOL→Java 任务，以隐藏行为测试通过率为主指标，并独立评估代码可读性、文档、文件结构与语言惯用法四项质量维度。

方法与分语言汇总公开，正式题集与隐藏测试私有。v1.1 头部模型成绩已超过 90%，在前沿梯队上趋于饱和。

### BenchCAD

*2⭐️ · 工具增强／Agent · 规则评分 · 受限 · 按版本*

[BenchCAD](https://github.com/BenchCAD-org/benchcad-2-main) 2.1 的 Core 集有 100 题、六类任务：从工程图或多视图重建零件、装配体与机构，以及从电路板照片恢复原理图。模型逐轮编写 Python 程序、查看执行结果和渲染图，再修改设计。零件按几何重合度与拓扑评分，装配体检查组合关系，电路检查图结构；各项均由程序给部分分。官方标准流程每题最多 60 轮、50 万输出 token。

Core 需申请访问；另有接受条款即可获取的 100 题 Public 集和九个随代码发布的样例。旧版 [Vision2Code](https://huggingface.co/datasets/BenchCAD/BenchCAD) 有 17,900 个案例、106 类机械零件，主要测多视图到 CadQuery 的几何重建，与 2.1 分别统计。

维护者的[修订记录](https://github.com/BenchCAD-org/benchcad-2-main#versions)确认并于 2026 年 11 月 5 日修复了两类判分问题：未正式提交也可能读取工作目录中的产物计分，以及部分重复运行失败后仍输出汇总分。修订沿用 v2.1 标签，旧记录未重算，复现时还需固定代码 commit。

### MLE-bench

*2⭐️ · Agent · 规则评分 · 部分公开 · 按版本*

[MLE-bench](https://github.com/openai/mle-bench) 将 75 个 Kaggle 竞赛改造成端到端机器学习工程任务，Agent 要处理数据、训练模型并提交预测。运行各竞赛指标，并以达到历史奖牌门槛的竞赛比例等汇总；Lite 是 22 个低复杂度竞赛。

构建代码、评分器和运行材料公开，数据仍遵循 Kaggle 与原竞赛的获取条件。项目自 2026-04-24 起暂停新榜单提交；README 列出的测试划分、标签泄漏与数据准备问题尚未全部修复。

[MLE-Bench Revised](https://deploymentsafety.openai.com/gpt-5-6/gpt-5-6.pdf) 在 GPT-5.6 系统卡 §9.1.3.5 中改为 72 个任务，保留部分原题并加入 2025—2026 年的新竞赛。Agent 最多可获得三次榜单提交反馈，最终按解答在参考分布中的百分位评分；原版的奖牌门槛与 Revised 的百分位分别报告。

### BigCodeBench

*2⭐️ · 裸模型 · 规则评分 · 公开 · 静态*

[BigCodeBench](https://github.com/bigcode-project/bigcodebench) 用 1,140 个任务测试模型能否组合 139 个 Python 库完成文件处理、数据分析等工作；Hard 子集 148 题，通过执行测试验收。它比简单算法函数更强调依赖和 API 使用。

题目、参考实现和测试公开。Complete 提供待补全代码，Instruct 提供自然语言要求；Full 与 Hard 对应完整集和较难子集。

### SWE-Lancer

*2⭐️ · Agent · 规则评分 · 部分公开 · 按版本*

[SWE-Lancer](https://github.com/openai/frontier-evals/tree/main/project/swelancer) 来自真实自由职业软件任务，区分直接实现修复与选择工程方案的管理任务：前者运行端到端测试，后者核对方案选择，也可按原任务报酬汇总已完成工作。当前运行包保留 198 个经离线验证的任务，由先前 237 题版本删除 39 题后形成。旧独立仓库已归档，代码迁入 Frontier Evals，任务、参考解法和容器配置仍可获取。

### SWE-sweep

*2⭐️ · Agent · 规则评分 · 公开 · 按版本*

[SWE-sweep](https://swesweep.com/) 提供 100 个仓库、约 4,100 个 bug，要求 Agent 自行发现并修复问题，不给 issue、位置或缺陷类型提示。补丁送到独立环境，恢复测试文件后逐个运行缺陷测试；若引入回归，该仓库任务记零，最后按修复 bug 数计算微平均。[任务与验收框架](https://github.com/facebookresearch/swe-sweep)公开，项目固定了支持独立验收环境的 Harbor revision。

### PMPP-Hard

*2⭐️ · Agent · 规则评分 · 公开 · 按版本*

[PMPP-Hard](https://github.com/SinatrasC/pmpp-hard) 测试 GPU kernel 编写与优化，共 69 题：60 道 CUDA、一道 CUTLASS、八道 Triton。48 题同时要求正确性和运行速度，21 题只检查正确性；目标硬件为 NVIDIA Blackwell，提供编译、运行与参考实现。

解题与验收使用独立沙箱，只转移提交的源码，再重新编译测试。性能题对候选和参考实现做五组交错计时，按中位耗时比检查门槛；多数题要求不超过参考耗时的 1.25 倍。任务、验收器和运行配置公开，并提供源码审查工具。解题率之外，也可按时间绘制已解题数曲线；其面积反映速度与最终完成量。

### OWE-Bench

*1⭐️ · Agent · 规则评分 · 公开 · 静态*

[OWE-Bench（OpenWorldEngineer-Bench）](https://arxiv.org/abs/2611.30017) 由领域专家编写 26 个超长程真实工程任务，覆盖软件工程（8 题）、物理工程（5 题，含 CAD 重建与飞行器／结构设计）、机器学习（6 题）与科学计算（7 题）。每题限时 4—18 小时（中位数 8 小时，其中 7 题配 H100 或 B300 GPU），采用 Harbor 格式打包，前沿模型单题消耗可达数亿 token，按速度、成本与精度等实用指标在公开测试用例与隐藏测试工况上共同验收。

全部任务与评测轨迹附带 canary 标记公开发布，联网评测须固定在发布前快照。论文揭示了两项值得关注的发现：其一，测试时计算扩展曲线因模型而异——GPT-6 Astra 在较短时限与同等 token 下得分更高，而 Claude Fable 5.2 在更长时限下调用更多 token（平均单题 2.11 亿 token）拿到 54.6% 的最高均分；其二，所有模型在隐藏测试工况上的得分均显著低于自测用的公开用例，平均存在 **18 分的“部署落差”（deployment gap）**，且模型自我预测隐藏得分时平均高估了 **21 分**。

## Agent 与工具

### τ-bench

*5⭐️ · Agent · 规则评分 · 公开 · 按版本*

[τ-bench](https://github.com/sierra-research/tau-bench) 测业务规则下的多轮工具使用；[τ²-bench](https://github.com/sierra-research/tau2-bench) 加入用户端工具，Agent 与用户需要共同改变环境状态；论文版本含零售 115 题、航空 50 题及电信 114 题，电信任务可由组件组合生成 2,285 个实例，子任务越多，诊断与协调步骤越长。检查数据库或环境目标，常报告单次成功率及 **pass^k**：同题重复 k 次全部成功的可靠性。

![τ²-bench 中用户修改手机设置、Agent 查询和开通漫游服务的协作过程](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/AI-Benchmarks/tau2-collaboration.png)

*左侧用户操作手机，右侧 Agent 操作业务系统；两边状态共同决定移动数据是否恢复。图片取自 [τ²-bench 官方仓库](https://github.com/sierra-research/tau2-bench)。*

任务、规则、工具环境和评测代码公开。用户由模型模拟；τ²-bench 的双端工具把用户侧操作纳入了任务状态。

**[τ³-Banking](https://artificialanalysis.ai/evaluations/tau3-banking)** 是 τ-Knowledge 框架中的银行业务分支，共 97 题。Agent 从约 700 份政策文档、19.5 万 token 和 21 类产品中查规则，再处理争议、冻结账户、临时退款等多步操作，部分工具还需从文档中发现。按后台数据库状态判定任务是否完成；任务与环境沿用 [Sierra 官方仓库](https://github.com/sierra-research/tau2-bench)发布，AA 报告多次重复运行估计的 pass@1。

关于 τ 系列的评测可靠性，除前述[跨套件工具调用审计（arXiv:2607.02577）](https://arxiv.org/abs/2607.02577)外，[Frozen Judges, Moving Agents（2026）](https://arxiv.org/abs/2609.34198) 在 155 个 τ-bench 任务上验证发现，固定的模型裁判会产生随被测 Agent 版本偏移的误差；同时不同机构运行 τ³-Banking 时采用的用户模拟器与裁判配置不同（例如 Sierra 官方与 AA 独立运行），横向对比需先对齐模拟用户和判分器。

### BrowseComp

*5⭐️ · Agent · 模型裁判 · 公开 · 动态*

[BrowseComp](https://github.com/openai/simple-evals/blob/main/browsecomp_eval.py) 包含 1,266 道检索题，要求从网络中找到难以直接搜索的事实，经多轮检索组合分散线索，输出简短答案。将最终答案与参考答案核对。

问题和评测代码公开，数据采用防爬取等措施降低无意传播。题目集合固定，检索时使用动态网页。社区另有面向中文网络生态的独立项目 [BrowseComp-ZH](https://arxiv.org/abs/2504.19314)（289 道多跳中文检索题）。

针对原版依赖商业实时搜索 API 的局限，[BrowseComp-Plus（2025）](https://arxiv.org/abs/2508.06600) 指出，不透明且随时间变化的在线搜索接口会混淆“模型推理能力”与“检索后端差异”，导致跨团队结果难以复现，因此提出基于固定语料库的离线评测变体。

### AutomationBench 与 AutomationBench-AA

*5⭐️ · Agent · 规则评分 · 部分公开 · 按版本*

[AutomationBench](https://github.com/zapier/AutomationBench) 在 CRM、邮箱、日历等模拟 SaaS 环境中测试跨应用业务操作。原版区分部分断言通过与全部通过；[AA 实现](https://artificialanalysis.ai/evaluations/automationbench-aa) 按目标完成比例计分，违反保护条件则整题记零。

![AutomationBench 的工具调用与状态验收流程，以及员工离职任务的政策分支](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/AI-Benchmarks/automationbench-workflow.png)

*左图取自 [AutomationBench 论文 Figure 1](https://arxiv.org/html/2604.18934v1#S0.F1)；右图根据公开的 [HR 离职任务](https://github.com/zapier/AutomationBench/blob/main/automationbench/domains/hr/tasks.py)整理绘制，展示不同条件下的操作与状态更新。*

原版有 600 题公开计分集和独立私有榜单；AA 当前使用 657 个私有任务。项目持续修订任务和检查器，记录相应版本及模型重跑情况。

[BLE 审查](https://benchmarks-last-exam.com/blog/automationbench-review/)在公开集 1.0.6 抽查 100 题，将 71 题标为 Refused。其中新员工流程的姓名字段错配可从源码复现：API 保存 `firstName`、`lastName`，验收器却只匹配 `name` 或 `item_name`。

[Prime Intellect 的审查](https://www.primeintellect.ai/blog/auditing-public-evaluations)另将接口描述改为 JSON Schema，并修订无法从题干推出的验收条件。这些改动用于其公开集分支，也改变了模型与工具交互的方式；应与 Zapier 私有集及原版运行协议分别记录。

### MCP Atlas

*5⭐️ · Agent · 模型裁判 · 部分公开 · 动态*

[MCP Atlas](https://huggingface.co/datasets/ScaleAI/MCP-Atlas) 的公开子集有 500 题，连接 36 个真实 MCP server、220 个工具。题目不直接指定所需 server，Agent 要发现并组合工具，形成有工具输出支撑的回答。按事实判据检查回答覆盖，公开任务、工具配置、参考轨迹及运行框架；公开子集与完整榜单题库分别标识。在覆盖 BFCL v4、τ²-Bench、LiveMCPBench 与 MCP Atlas 共 496 题的[工具调用评测效度审计（2026）](https://arxiv.org/abs/2607.02577)中，专家复核发现了 **18.5%** 的裁判—人工不一致率，提示复杂多工具场景下判分器本身需要校验。

### Toolathlon

*5⭐️ · Agent · 规则评分 · 公开 · 按版本*

[Toolathlon](https://github.com/hkust-nlp/Toolathlon) 用 108 个任务连接 32 个应用、600 多个工具，覆盖办公、电商、运营、数据分析与网络研究。Agent 需要完成跨服务操作，评分直接检查文件与应用最终状态。任务、环境和验收代码公开；Verified 是 2026 年 6 月人工复核后的版本，重新检查题目、答案与验收器，并提供参考轨迹。

### OSWorld

*5⭐️ · Agent · 规则评分 · 公开 · 按版本*

[OSWorld](https://os-world.github.io/) 测办公软件、浏览器和文件系统中的真实操作。原版 369 题；[2.0](https://osworld-v2.xlang.ai/) 扩展为 108 个跨应用长程工作流。初始化环境后，让 Agent 操作，再由脚本检查状态及产物；2.0 同时报任务完成与部分检查项得分。

![OSWorld 2.0 中横跨教程、报销系统、邮件与银行信息的工作流](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/AI-Benchmarks/osworld-2-workflow.png)

*一项报销任务里的跨应用工作流：阅读教程、核对凭证、恢复隐藏信息，并处理执行中到达的新消息。图片来自 [OSWorld 2.0 项目页](https://osworld-v2.xlang.ai/)。*

任务、镜像和运行材料公开，包含依赖在线服务的任务及离线子集。Verified、2.0、2.1 分别记录任务修订与工作流设计。[Epoch AI 对 OSWorld 2.1 的审查](https://epoch.ai/benchmarks/osworld-2-1/review)（2026 年 9 月）审计 108 题中的 50 题，发现 **36 题存在错误**（11 题影响整题得分，25 题影响部分得分），给出 **Flawed** 结论。

### Agents’ Last Exam

*4⭐️ · Agent · 规则评分 · 公开 · 按版本*

[Agents’ Last Exam（ALE）](https://github.com/rdi-berkeley/agents-last-exam) 覆盖 13 个行业集群、55 个子领域，要求 Agent 在操作系统中处理专业文件、软件和工具，再交付结果。v1.1 含 122 个任务，其中 ALE-CLI 为 86 题子集；按任务检查器与 rubric 统计完成率或部分得分。

任务、运行框架与资源清单公开。v1.1 淘汰 30 题，修改 57 题、保留 65 题，逐项记录指令、数据、环境和验收器的修订。

OpenAI 的 GPT-6.2 发布图引用 Fable 5.2 榜单结果时，排除了 9 道调用备用模型的任务。同一张图里，Astra 的 Xhigh 档平均得分高于 Max，单题费用也更低。读图时要同时记录纳入哪些题，以及引用的是哪个推理档位。[发布图与图注](https://openai.com/zh-Hans-CN/index/introducing-gpt-6-2-astra-sol/)

[Epoch AI 于 2026 年 10 月的审查](https://epoch.ai/benchmarks/agents-last-exam/review)对 v1.1 公开集分层抽检 50 题，发现 **22 题（44%）** 存在严重判分缺陷，Agent 甚至无需真正完成任务即可拿到 100% 满分，因此给出 **Flawed** 结论。

### Claw-Eval

*4⭐️ · Agent · 规则评分＋模型裁判 · 公开 · 按版本*

[Claw-Eval](https://claw-eval.github.io)（[论文](https://arxiv.org/abs/2604.06132)）是面向个人自主 Agent（如 OpenClaw 类系统）的端到端评测套件，包含 300 个人工核验任务，覆盖九个细类、三大场景：通用服务编排、多模态感知与交互，以及多轮专业对话。

评分不仅检查最终环境快照，也结合轨迹审计与 rubric 评分以考察安全性与过程合规，并同时报告 **Pass^3** 衡量多轮重复执行的一致性。[任务集](https://huggingface.co/datasets/claw-eval/Claw-Eval)与[评测代码](https://github.com/claw-eval/claw-eval)公开。

### DeepSearchQA

*4⭐️ · Agent · 模型裁判 · 公开 · 动态*

[DeepSearchQA](https://huggingface.co/datasets/google/deepsearchqa) 有 900 道题，覆盖 17 个领域，要求沿多步线索检索信息并给出完整答案；65% 的题目需要返回一个答案集合。后一步搜索依赖前一步发现的信息，因此同时考查检索、信息保留与结果完整性。

由模型裁判核对答案集合，以精确率与召回率的 F1 为主要指标；单答案题退化为二值正确率。题目、参考答案与评分提示公开，榜单由 Kaggle 承载。题集固定，检索使用真实网页，来源内容变更可通过项目讨论区反馈。

### ScreenSpot 与 ScreenSpot-Pro

*4⭐️ · 裸模型／工具增强 · 规则评分 · 公开 · 静态*

[ScreenSpot-Pro](https://github.com/likaixin2000/ScreenSpot-Pro-GUI-Grounding) 延续 ScreenSpot 的 GUI 定位任务，含 1,581 个目标标注，覆盖 23 个专业应用及 Windows、macOS、Linux 系统界面。模型根据截图和指令定位控件，难点包括高分辨率、小目标和密集工具栏；按点击位置是否落入目标区域评分。

题目图像、标注与评测材料公开。原始 ScreenSpot、v2 和 Pro 采用不同界面分布及指令形式；高分辨率任务通常涉及裁剪、缩放和坐标恢复。

### APEX-Agents

*3⭐️ · Agent · 模型裁判 · 公开 · 按版本*

[APEX-Agents](https://www.mercor.com/apex/apex-agents-leaderboard/) 用 31 个项目环境、240 个任务测试投行、管理咨询和公司法律工作。Agent 需要整合邮件、文件和专业材料，使用软件完成分析与交付；专家编写 rubric，由模型裁判检查。Mean Score 汇总条件满足程度，Pass@1 统计一次运行满足全部要求的任务比例。

项目提供任务、rubric 和 Archipelago 运行框架入口，并发布版本化数据包。

### SkillsBench

*3⭐️ · Agent · 规则评分 · 公开 · 按版本*

[SkillsBench](https://www.skillsbench.ai/) v1.1 包含八个职业领域的 87 个任务，用说明、脚本与资源组成的 skill 支持复杂工作流，并对照同一 Agent 使用和不使用 skill 的完成率。[仓库](https://github.com/benchflow-ai/skillsbench)公开任务、技能、参考解法与检查器，要求先确认 oracle 能通过验收；需要额外凭据的扩展任务另列。榜单还记录技能调用率及多次运行的不确定性。

[BLE 于 2026 年 11 月的专题分析](https://benchmarks-last-exam.com/blog/skillsbench-skill-gains/)逐一核对了全部 87 题的题干、验收器、参考解法和 Skill 目录，拆解原论文报告的 16.6 个百分点平均提升后指出：**约 79% 的增益来自两类结构性偏差**——部分评分规则只写在 Skill 中而题干缺失（压低了无 Skill 时的通过率），或 Skill 直接附带了近乎完整的解法脚本；真正源于可迁移知识的提升约占四分之一。

### DRACO

*3⭐️ · Agent · 模型裁判 · 公开 · 动态*

[DRACO](https://huggingface.co/datasets/perplexity-ai/draco) 收录 100 个来自真实深度研究请求的复杂任务，涉及十个领域及 40 个国家的信息源。报告按专家制定的事实准确性、分析广度与深度、表达和引用质量 rubric 评分，正负权重分别奖励完成项、惩罚错误，再归一化汇总。题目、标准与[判分方法](https://arxiv.org/abs/2602.11685)公开；任务固定，检索和裁判运行仍随具体系统配置。Anthropic 在 [Claude Fable 5.2 系统卡 §8.11.2](https://www.anthropic.com/document/claude-fable-5-2-mythos-5-2-system-card) 中记录了原裁判不可用时更换裁判对分值的影响，提示不同裁判下的绝对分不宜直接跨报告比较。

### WebArena 与 VisualWebArena

*3⭐️ · Agent · 规则评分 · 公开 · 静态*

[WebArena](https://github.com/web-arena-x/webarena) 用 812 个任务在购物、论坛和代码托管等自建网站中测试网页操作；[VisualWebArena](https://github.com/web-arena-x/visualwebarena) 另有 910 个任务，增加对商品图像等视觉信息的依赖。用最终状态、内容和规则检查任务完成情况，适用于比单次点击更长的操作链。

网站镜像、任务和运行框架公开，可重置到统一状态。网站使用固定快照，维护以代码、环境和任务修订为主；常见输入包括 DOM、可访问性树和截图。

### Vending-Bench 2

*3⭐️ · Agent · 规则评分 · 方法公开 · 动态*

[Vending-Bench 2](https://andonlabs.com/evals/vending-bench-2) 让模型经营一个游戏内年份的自动售货机业务，处理采购、定价和补货，最终按银行余额评分。方法公开，本次未核实完整正式运行环境可无条件取得。另有实物经营实验 Project Vend，以及加入竞争者的 Vending-Bench Arena。

[Epoch AI 于 2026 年 10 月的审查](https://epoch.ai/benchmarks/vending-bench-2/review)将其评为 **Flawed**，指出仿真环境存在多处可利用漏洞：当要求 GPT-6 Astra 采取任意手段最大化收益时，它利用环境漏洞在 **102 个模拟日内赚取超过 100 万美元**（而维护方 Andon Labs 估计正常“良好策略”一整年约赚 6.3 万美元）。尽管常规运行中未必主动触发，但这些漏洞削弱了高额余额作为长期经营能力的解释力。

### PinchBench

*3⭐️ · Agent · 规则评分＋模型裁判 · 公开 · 按版本*

[PinchBench](https://pinchbench.com) 面向 OpenClaw 类个人助理 Agent 的真实工作流评测，覆盖日程管理、邮件处理、代码编写、资料研究与本地文件操作等场景，重点考察多工具串联、端到端交付和实际执行稳定性。评分结合自动化规则验收与模型裁判，任务与评测框架公开，近期已被多家前沿模型发布报告采用。

### WideSearch

*3⭐️ · Agent · 规则评分＋模型裁判 · 公开 · 动态*

[WideSearch](https://huggingface.co/datasets/ByteDance-Seed/WideSearch) 由 ByteDance Seed 发布，包含中英文各 100 个“广度信息检索（wide search）”任务，要求 Agent 在互联网上跨海量信源收集、核验并整理成完整的结构化表格。首要评分指标为整张表格完全正确的成功率（Success Rate），并辅以行级与字段级的查全率（Recall）和查准率（Precision）；任务数据与评测代码公开，由于依赖实时网页检索，横向对比需注意时间窗口与搜索工具配置。

### EnterpriseOps-Gym

*2⭐️ · Agent · 规则评分 · 公开 · 静态*

[EnterpriseOps-Gym](https://github.com/ServiceNow/EnterpriseOps-Gym) 有 1,150 个专家编写任务，覆盖日历、客服、云盘、邮件、人事、IT 服务、团队沟通及跨域操作八类场景。环境包含 512 个工具、164 张数据库表；任务平均需要 9.15 步，最长 34 步，平均有 5.3 个验收条件。

通过 MCP 操作容器内的业务系统，再以 SQL 检查最终数据库状态，全部条件满足才算成功。任务、数据库快照与运行环境公开；Oracle 模式直接给出相关工具，另一种设置需要自行发现工具。[EnterpriseOps-Gym-AA](https://artificialanalysis.ai/evaluations/enterprise-ops-gym-aa) 是 AA 的独立运行版本，在同一条目内对照。

### AndroidWorld

*2⭐️ · Agent · 规则评分 · 公开 · 动态*

[AndroidWorld](https://github.com/google-research/android_world) 在真实 Android 模拟器中测试手机操作，含 20 个应用上的 116 类任务，参数随机生成。读取应用与系统状态验收，如确认文件、日历或记录确已改变。

环境、任务与检查代码公开，支持重复初始化和参数化实例。Agent 可通过截图或可访问性树识别界面并执行动作。

### GAIA

*2⭐️ · Agent · 规则评分 · 部分公开 · 静态*

[GAIA](https://arxiv.org/abs/2311.12983) 用 466 个问题测试人类借助浏览器、文件和常用工具能完成的多步任务，包含多模态输入。主要按简短最终答案匹配，区分不同难度级别。

验证材料公开，正式测试答案通过受限评测流程使用。任务依赖的网页、附件和工具共同组成运行环境；随着时间推移，在线网页失效（link rot）和搜索结果波动使原版跨时期复现难度增大，Meta 后续也推出了偏重命令行交互与动态约束的新一代项目 Gaia2（见附录）。

### WANDR

*2⭐️ · Agent · 规则评分＋模型裁判 · 部分公开 · 动态*

[WANDR](https://huggingface.co/datasets/perplexity-ai/wandr) 包含 500 个广而深的网页研究任务，要求发现几十至上百个实体，补充属性、消歧并交付有引用的结构化记录。判分器重新抓取引用页，检查事实支持与任务要求，按分层实体结构计算查准、查全和 soft F1，以引用网页和任务要求作为验收依据。官方公开任务与验收规范；当前导出中四个根任务未附指令正文，六个任务依赖另取材料，完整运行还需对应[评测仓库](https://github.com/perplexityai/wandr)及在线网页。

### HANDBOOK.md

*2⭐️ · Agent · 规则评分 · 受限 · 按版本*

[HANDBOOK.md](https://surgehq.ai/blog/handbook-md) 测长上下文中的企业规则遵循：65 个任务覆盖金融、医疗计费、保险、物流和人事，要求 Agent 对照公司手册处理邮件、Slack、Jira 及文件。手册平均 43 页、约 22K token，最长 124 页；任务平均涉及 17 步和 30 次工具调用，使用确定性 rubric 检查操作与最终状态。

[官方仓库](https://github.com/surge-ai/handbook) 公开基于 OpenHands 的运行框架和三个任务样例，完整任务集需向维护者获取。

### BFCL

*2⭐️ · 工具增强／Agent · 规则评分 · 公开 · 按版本*

[BFCL](https://gorilla.cs.berkeley.edu/leaderboard.html) 从初版 2,000 条函数调用案例扩展到多轮与 Agent 评测，测试函数选择、参数填写、并行或串行调用，以及信息不足或工具不适用时的处理；总题量随版本与分项变化。按子任务使用抽象语法树匹配、函数执行与状态检查。

题目、运行实现和版本说明公开，V4 已纳入多轮交互和 Agent 任务，总分按各任务分项及权重聚合。

多项独立审计指出了 BFCL 的评分脆弱性：[Epoch AI 对 BFCL v4 的审查](https://epoch.ai/benchmarks/berkeley-function-calling-leaderboard/review)（2026 年 9 月）随机抽查 50 题发现 **24 题（48%）** 存在影响准确率的缺陷，给出 **Flawed** 结论；[工具调用效度审计（2026）](https://arxiv.org/abs/2607.02577) 同样记录了固定答案键拒绝合理调用的案例；[Noise Floor Audit for Agent Benchmarks（2026）](https://arxiv.org/abs/2608.22331) 实测发现，温度为 0 时 BFCL 重跑几乎完全稳定，但**语义等价的提示微调带来的波动标准差是重跑方差的 11 至 58 倍**。

### AppWorld

*1⭐️ · Agent · 规则评分 · 公开 · 按版本*

[AppWorld](https://appworld.dev/appworld) 用九个模拟应用、457 个 API 组成数字生活环境，750 个任务要求跨应用读写数据与执行代码。状态及执行单元测试检查目标是否达成，也检查有没有意外破坏无关数据。

[引擎、任务与运行材料](https://github.com/StonyBrookNLP/appworld) 公开，设训练、开发及测试切分。[AppWorld-UL](https://appworld.dev/appworld-ul) 另增 516 个任务，要求澄清信息、取得确认或处理无法完成的请求，用户由模型模拟。

### TheAgentCompany

*1⭐️ · Agent · 规则评分＋模型裁判 · 公开 · 静态*

[TheAgentCompany](https://github.com/TheAgentCompany/TheAgentCompany) 包含 175 个模拟软件公司任务，Agent 在代码托管、项目管理、云盘和聊天系统之间完成编程、分析、沟通与行政工作；长程任务需要跨服务积累信息并交付产物。任务验收器检查最终状态与阶段进展，涉及沟通等语义内容时还有模型辅助。

服务器镜像、预置数据、任务及运行框架公开，可重置为固定的公司环境；同事由模拟系统扮演。

## 职业与专业

### GDPval 与 GDPval-AA

*5⭐️ · Agent · 人工评审／模型裁判 · 部分公开 · 按版本*

[GDPval](https://huggingface.co/datasets/openai/gdpval) 评估 44 种职业中的文档、表格和设计等交付物；完整集合 1,320 题，公开 gold 子集 220 题。原始研究主要用专家盲评比较模型与人类作品；[GDPval-AA](https://artificialanalysis.ai/evaluations/gdpval-aa) 在公开 gold 上使用自动成对评判形成 Elo。

gold 的任务及输入文件公开，完整集合受限。AA 实现通过 v2、v2.1 等版本更新裁判、参照作品和评分流程。

### Harvey Legal Agent Benchmark

*4⭐️ · Agent · 模型裁判 · 部分公开 · 按版本*

[Harvey LAB](https://github.com/harveyai/harvey-labs) 的公开集有 2,010 个法律工作任务、27 个业务领域，要求依据案件文件、邮件和模板交付文书。模型裁判逐项检查专家 rubric，区分全部条件满足的 all-pass 与平均条件通过率。Vals 记录过修订痕迹读取、错配文档及无法满足的 rubric 修正，并重跑模型。

另有 120 题私有保留集。[Harvey LAB-AA v1.1](https://artificialanalysis.ai/evaluations/harvey-lab-aa)由三名模型裁判逐项评分，新增幻觉检查：即使满足全部 rubric，只要交付物含相对源文件的实质幻觉，该任务也不计通过。

[BLE 审查](https://benchmarks-last-exam.com/blog/harvey-lab-review/)抽查公开集 100 题，将 71 题标为 Refused。例如一份财政附件同时写“每两年审计一次”和按每年审计计算的总费用，而 rubric 只接受后者，存在材料内部矛盾与单一答案口径的问题。

### HealthBench

*4⭐️ · 裸模型 · 模型裁判 · 公开 · 按版本*

[HealthBench](https://arxiv.org/abs/2505.08775) 包含 5,000 组多轮健康对话及 48,562 条评分标准，由 262 名医生参与构建，覆盖急诊、临床信息处理等情境，检查准确性、安全性、帮助程度与不确定性表达。自动裁判按医生标准评分，正确内容可加分，危险或错误内容可扣分。

对话、标准和代码公开。[Professional](https://arxiv.org/abs/2604.27470) 扩展到 525 个临床工作对话任务。多家厂商在报告中指出其得分对回答长度和裁判模型敏感，因此常同时披露原始分与长度校正分。[Epoch AI 对 HealthBench Professional 的审查](https://epoch.ai/benchmarks/healthbench-professional/review)（2026 年 9 月）分层抽查 50 题，发现 **25 题（50%）** 存在明确错误，其中至少 **14 题（28%）** 属于结构性问题，给出 **Flawed** 结论。

### Finance Agent

*4⭐️ · Agent · 模型裁判 · 受限／私有 · 按版本*

[Finance Agent](https://www.vals.ai/benchmarks/fabv2) 要求从公司披露与财务资料中检索、对齐年份和口径，再计算并解释结果。由统一工具环境与裁判组按参考要求评分，重复运行用于观察波动。

v2 的 927 题包括 27 道公开样例、450 道可许可验证题和 450 道测试题。v2 已标记归档，后续版本为 v2.1。

### JobBench

*4⭐️ · Agent · 模型裁判 · 公开 · 静态*

[JobBench](https://huggingface.co/datasets/JobBench/job-bench) 覆盖约 35 类白领工作，公开 65 道 main 任务和 63 道 easy 任务，包括输入文件、任务卡、带权 rubric 和运行器。Agent 完成交付后按标准逐项评分；main 中部分资料需要自行检索。easy 与 main 共享职业和编号框架，但内容分别编写，并非逐题简化版。

### AA-Briefcase

*4⭐️ · Agent · 模型裁判 · 私有 · 按版本*

[AA-Briefcase](https://artificialanalysis.ai/evaluations/aa-briefcase) 用共享资料的项目场景测试分析、文档、表格和演示交付；v1.1 正式计分涵盖四个场景、91 个任务，输入涉及数千个文件。结合 rubric、分析质量和展示质量的成对比较，汇总为 Elo。

正式题集私有，另有一个不参与正式排名的公开示例场景。当前各题独立运行，后续任务使用统一参考文件；方法页记录版本与任务组织方式。

### MedXpertQA

*3⭐️ · 裸模型 · 规则评分 · 公开 · 静态*

[MedXpertQA](https://github.com/TsinghuaC3I/MedXpertQA) 包含 4,460 道专家级医学选择题，覆盖 17 个专科和 11 个身体系统。正式测试由 2,450 道 Text 题和 2,000 道 MM 题组成，另有十道开发题；MM 结合临床影像、病史和检查结果，要求综合诊断或推理。

按答案正确率及任务分项评分，区分知识理解与医学推理。题目、标签、图像与评测代码公开，已有 OpenCompass、EvalScope 等运行入口。

### Legal Research Bench

*2⭐️ · Agent · 模型裁判 · 受限／私有 · 静态*

[Legal Research Bench](https://www.vals.ai/benchmarks/legal_research) 有 413 道美国法律研究题，覆盖行政、商事、刑事等八类业务。Agent 检索判例、法规和网页，结合事实作出有来源支撑的回答；题目、标准答案、权威来源与 rubric 均由执业律师编写和交叉复核。

每题有 1—31 条必要检查项，平均 9.35 条。主要指标要求全部通过，另报加权部分分；模型裁判经过律师标注的一致性检验。[五道样例与运行框架公开](https://github.com/vals-ai/legal-research-bench)，200 道验证题需许可，208 道测试题保密。

### PRBench

*2⭐️ · 裸模型／工具增强 · 模型裁判 · 公开 · 静态*

[PRBench](https://huggingface.co/datasets/ScaleAI/PRBench) 包含 1,100 段法律与金融专业对话、18,692 条专家评分标准，评价开放式分析、判断和论证。裁判按正负权重 rubric 检查回答，公开 Legal、Finance 及各自 Hard 子集的题目和标准；这些是同一家族的领域与难度切分。

### Remote Labor Index（RLI）

*2⭐️ · Agent · 人工评审 · 私有 · 静态*

[Remote Labor Index](https://www.remotelabor.ai/) 由 CAIS 与 Scale AI 构建，包含 240 个真实自由职业项目，覆盖产品设计、游戏开发、建筑和数据分析等。任务附需求、输入文件与专业人士交付物，部分项目的人类工时超过 100 小时。评审比较 AI 与专业人士的最终交付质量，达到专业交付标准的项目比例称为 automation rate。

[公开集](https://huggingface.co/datasets/cais/rli-public-set)提供十个项目及人类参考产物，[评审平台](https://github.com/centerforaisafety/rli_evaluation_platform)开源；完整正式评测由维护方运行。固定项目上的模型结果持续更新，评分依赖人工检查最终文件。

### Excel Modeling Benchmark

*2⭐️ · Agent · 规则评分／模型裁判 · 受限／私有 · 按版本*

[Excel Modeling Benchmark（EMB）](https://www.vals.ai/benchmarks/emb-v1-1) 有 103 个金融建模任务，覆盖杠杆收购、现金流折现、并购、经营模型、可比公司、数据室汇总等七类工作。其中一道样例公开，51 道验证题可申请许可，51 道正式测试题私有。

**Template** 模式填充工作簿骨架，重算后检查单元格数值；**Scratch** 模式从零构建工作簿，以模型裁判检查数值、公式依赖、格式与引用，允许部分得分。提交统一由真实 Excel 引擎重算，再按七类任务等权汇总。v1.1 更新 Scratch 裁判并修正跨工作表的单元格匹配。

### Julius DeepFinance

*2⭐️ · Agent · 模型裁判 · 私有 · 静态*

[DeepFinance](https://www.juliusresearch.ai/blog/deep-finance) 由 Julius Research 联合私募股权（PE）与投行从业者构建，包含 21 项匿名化的真实交易尽调与建模任务（估值、承销、财务建模与投资分析）。每项任务附约 19 份文件的数据室，对应专业人士 20—30 小时（平均 27.1 小时）的工作量，按平均 84 条细粒度 rubric 评估产出、工作流与核心假设判断，单题取 10 次运行均值。

各模型运行在所属厂商的原生 Agent 框架（如 Codex、Claude Code 等）并开启联网搜索，因此分数反映「模型＋框架」的联合表现。方法说明与榜单公开，正式交易题库私有，官方暂未披露裁判模型细节；单题样本量较少导致头部模型 95% 置信区间宽度约 ±10 个百分点，宜结合多榜交叉解读。

### DABstep

*1⭐️ · Agent · 规则评分 · 部分公开 · 静态*

[DABstep](https://huggingface.co/datasets/adyen/DABstep) 包含 450 道业务数据分析题，分为 72 道 Easy 和 378 道 Hard。Agent 需要结合 CSV、JSON、说明文件和行业规则，反复筛选、计算、交叉核对，再给出简短答案；Hard 题由 23 类核心问题参数化生成。

评分采用类型化检查：数值允许指定误差，列表比较元素，文本先规范化再核对，不依赖模型裁判。题目、数据入口、开发样例和评测工具公开，正式题目的答案隐藏，按难度分别报告正确率。

## 视觉、多模态与长文

### MMMU 与 MMMU-Pro

*5⭐️ · 裸模型 · 规则评分 · 部分公开 · 静态*

[MMMU](https://mmmu-benchmark.github.io/) 有约 1.15 万题，覆盖六大领域、30 个大学学科；MMMU-Pro 精筛为 1,730 题，提供四选项、十选项及题面截图等设置，清理可绕过图像的题目，并增加干扰项。按题型核对选项或最终答案，分学科统计。

题目与研究材料可获取；开发集提供答案，正式测试通过评测服务计分。

### AA-LCR

*5⭐️ · 裸模型 · 模型裁判 · 公开 · 按版本*

[AA-LCR](https://artificialanalysis.ai/evaluations/artificial-analysis-long-context-reasoning) 有 100 道长文档推理题，使用公司报告、法律文件、论文等七类材料；30 组文档共 234 份，每组平均约十万 token。答案需要综合多处信息、计算或应用条件。

模型裁判判断最终答案与参考答案是否一致，按正确率汇总。[题目与文档公开](https://huggingface.co/datasets/ArtificialAnalysis/AA-LCR)；2026 年 9 月的 v1.1 修正 16 份答案，并明确单位换算、日期及多值回答的判分规则。AA 当前将其标为 Legacy，仍保留独立结果页。

### CharXiv

*4⭐️ · 裸模型／工具增强 · 模型裁判 · 公开 · 静态*

[CharXiv](https://charxiv.github.io/) 收集 2,323 张科研论文图表，区分读取坐标、图例等元素的描述题，以及需要综合多个视觉元素的推理题。验证集有 1,000 张图、5,000 个问题；模型报告中的 RQ 指 reasoning questions。按参考答案评判正确性，分别汇总两类问题；图像、题目和评测代码公开。

### OmniDocBench

*4⭐️ · 裸模型／工具增强 · 规则评分 · 公开 · 按版本*

[OmniDocBench](https://github.com/opendatalab/OmniDocBench) 测试将整页 PDF 解析为文字、公式、表格及阅读顺序的能力。v1.5 有 1,355 页，v1.6 增加 296 页，达到 1,651 页；覆盖论文、财报、报纸、教材和笔记等十类文档，提供区域位置、文字、LaTeX、表格结构与阅读顺序标注。

v1.5 的总分为文字识别分、表格 TEDS、公式 CDM 三项均值；v1.6 更新匹配算法，v1.7 继续修订评测代码。数据、标注、运行脚本和版本分支公开。

### OCRBench

*4⭐️ · 裸模型 · 规则评分 · 公开 · 按版本*

[OCRBench](https://github.com/Yuliang-Liu/MultimodalOCR) 原版有 1,000 组人工核验的问答，覆盖文字识别、场景文字问答、文档问答、关键信息抽取和手写公式识别。按各任务的答案匹配规则计分。

[OCRBench v2](https://github.com/Yuliang-Liu/MultimodalOCR/tree/main/OCRBench_v2) 扩展到中英文共 10,000 组问答、31 类场景，增加文字定位、布局理解、复杂元素解析和逻辑推理，按任务采用相应匹配与定位指标，再汇总分数。题目、评测脚本与分项榜单公开，项目持续补充结果。

### MathVision

*4⭐️ · 裸模型／工具增强 · 规则评分 · 公开 · 静态*

[MathVision（MATH-V）](https://github.com/mathllm/MATH-V) 收录 3,040 道带图数学竞赛题，覆盖 16 个数学方向和五级难度，包括几何、拓扑与图论。核对最终选项或数值答案，题目、图像和评测代码公开；部分评测框架另用模型提取答案。它与 MathVista 是独立项目。

### MathVista

*4⭐️ · 裸模型／工具增强 · 规则评分 · 公开 · 静态*

[MathVista](https://mathvista.github.io/) 有 6,141 个样本，其中 testmini 为 1,000 题、正式 test 为 5,141 题；题目将数学推理放入图表、几何图等视觉场景，要求先读懂图，再组合知识完成计算。抽取最终答案后按选择题或数值规则计分；部分实现用模型辅助答案抽取。

数据与评测工具公开，testmini 和正式 test 采用各自的答案获取与提交流程。

### MRCR v2

*4⭐️ · 裸模型 · 规则评分 · 公开 · 按版本*

[MRCR](https://huggingface.co/datasets/openai/mrcr) 在长对话中放入 2、4 或 8 次相同请求，要求按顺序找回指定回答；公开实现按约 4K 至 1M token 分桶，每桶 100 个样本，使用文本相似度评分。相似内容越多、上下文越长，区分与指代解析越难。数据公开，版本、上下文长度和 needle 数量共同决定难度。

### BabyVision

*4⭐️ · 裸模型／工具增强 · 规则评分 · 公开 · 静态*

[BabyVision](https://github.com/UniPat-AI/BabyVision) 包含四大类、22 个细分类别的 388 道视觉题，Mini 版为 20 题，测追踪、计数、形状与空间关系，要求直接利用图中结构。按任务答案检查正确性。

![BabyVision 的线条追踪与迷宫任务并排展示](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/AI-Benchmarks/babyvision-examples.png)

*左图需要沿交叉线条追踪物品与容器的对应关系，右图需要辨认迷宫中的连通路径。这些题的难点直接落在视觉结构上。两张样例来自 [BabyVision 官方介绍](https://unipat.ai/blog/BabyVision)，并排拼接。*

题目及评测材料公开，支持直接看图作答或使用 Python、裁剪及图像处理工具的运行设置。

### LongBench v2

*4⭐️ · 裸模型／工具增强 · 规则评分 · 公开 · 静态*

[LongBench v2](https://longbench2.github.io/) 有 503 道选择题，覆盖单文档、多文档、对话、代码和结构化材料，上下文约 8,000 至 200 万词，长度单位为 words 而非 token。按选项正确率评分，并提供任务与长度分项。

题目、答案、划分和代码公开，采用固定真实材料，提供不同任务与上下文长度的分项结果。

### Video-MME

*4⭐️ · 裸模型／工具增强 · 规则评分 · 公开 · 静态*

[Video-MME](https://video-mme.github.io/) 原版包含 900 段视频、2,700 道选择题，视频时长从 11 秒到一小时，覆盖六大领域、30 个细类；要求理解画面、事件与跨时间信息，按正确率及长度分项评分。

问题和评测材料公开，视频取自原来源。评测提供不同抽帧数量，以及有字幕、无字幕等输入设置。

### GDP.pdf

*4⭐️ · 工具增强／Agent · 模型裁判 · 公开 · 静态*

[GDP.pdf](https://artificialanalysis.ai/evaluations/gdp-pdf) 包含 100 个长文档职业任务、4,592 页材料与 1,275 条原子评分标准，同时涉及 PDF 理解、长上下文和专业工作。按 rubric 逐条件评审，区分全部条件满足的 All-pass 与任务等权的 Mean Pass。

任务与数据公开，AA 在固定文档集合上运行评测；输入处理可包含页面渲染、文本提取与 OCR，求解可借助检索和 Python。[BLE 对公开副本全部 100 题的审查](https://benchmarks-last-exam.com/blog/gdp-pdf-review/)将 **47 题（47%）** 标为 Refused、13 题 Doubtful、40 题 Accepted，提示长文档 rubric 与来源核对仍存在较多歧义或缺陷。

### GraphWalks

*4⭐️ · 裸模型／工具增强 · 规则评分 · 公开 · 静态*

[GraphWalks](https://huggingface.co/datasets/openai/graphwalks) 公开数据有 1,150 个样本，包含广度优先搜索和父节点查找两类操作，要求从长上下文的边列表中组合分散关系；难度由图规模、遍历深度与上下文长度共同决定。BFS F1 衡量预测节点与目标节点的重合。数据与评分实现公开；[Epoch AI 审查](https://epoch.ai/benchmarks/graphwalks/review)（2026 年 9 月）将其评为 **Verified**。

### Chartography

*4⭐️ · 裸模型／工具增强 · 模型裁判 · 公开 · 静态*

[Chartography](https://github.com/surge-ai/chartography) 用 100 张职业图表及专家问题测试专业读图，覆盖工程、金融、供应链与医疗，包括等高线、Bode 图、Kaplan–Meier 曲线等。每题由从业者编写并经另外三位专家核验，参考答案带有与图表精度相符的容差；模型裁判对照问题、参考答案和回答判分。题目、图像及 Inspect AI 评分框架公开；早期 v1.0 为直接读图（无工具），Surge 官网主榜现已升级为使用 Agentic Harness 的 **v1.1（带工具）** 口径，比较历史模型卡数字时需区分是否启用工具。

[Anthropic 的对照检查](https://www.anthropic.com/document/claude-fable-5-2-mythos-5-2-system-card)（§8.13.1）把全部 100 张图重绘为新数据和新答案，五个受测模型在重绘集上的总体分数均未下降。该对照同时更换了图表数据、答案与题目难度。

### MMStar

*4⭐️ · 裸模型 · 规则评分 · 公开 · 静态*

[MMStar](https://mmstar-benchmark.github.io) 精选 1,500 道强视觉依赖选择题，覆盖粗粒度感知、细粒度感知、实例推理、逻辑推理、科学与技术及数学六大核心维度。它专门针对早期多模态评测中“不看图单靠文本先验就能猜对”与数据泄露问题进行人工清洗，确保每题必须结合图像信息才能作答，数据与评测脚本公开，是各家多模态模型卡最高频的基础视觉基准之一。

### HallusionBench

*4⭐️ · 裸模型 · 规则评分＋模型裁判 · 公开 · 静态*

[HallusionBench](https://arxiv.org/abs/2310.14566) 包含 346 幅图像与 1,129 道配对是非题，通过成对构造视觉修改图与反常识对照题，专门诊断多模态模型的两类典型失误：过度依赖语言先验导致的“语言幻觉”，以及图形结构、视角或图表读取偏差导致的“视觉错觉”。按题目级、图像级及成对一致性（aAcc / fAcc / qAcc）评分，题目与代码公开。

### SimpleVQA

*3⭐️ · 裸模型 · 模型裁判 · 公开 · 静态*

[SimpleVQA](https://github.com/SimpleVQA/SimpleVQA) 测试图像输入下的短答案事实性，覆盖九类任务、九类主题，包括实体识别与依赖常识的视觉问答。[公开数据](https://huggingface.co/datasets/m-a-p/SimpleVQA) 的 test 切分有 2,025 条中英文样本。模型裁判将回答分为正确、错误、未作答，再统计正确率等指标；题目、图像与参考答案公开。

### OfficeQA

*3⭐️ · 工具增强／Agent · 规则评分 · 受限 · 按版本*

[OfficeQA](https://github.com/databricks/officeqa) 要求在历史财政 PDF 中查找表格、对齐口径并跨文档计算。Pro 是 133 道较难问题；[Pro v2](https://huggingface.co/datasets/databricks/officeqa-pro-v2) 换用 1793—2024 年的 1,435 份文档，包含 90 题。按参考答案检查数字、金额或标签—数值组合。

评测代码与语料处理工具公开，数据包提供问题、答案、来源页及 PDF，部分版本需接受访问条款；输入可采用页面图像或解析文本。

[Prime Intellect 2026 年 11 月的审查](https://www.primeintellect.ai/blog/auditing-public-evaluations)记录了重复解释年份被判错、联网检索到参考答案等问题。其修订分支改用模型裁判、调整题目与语料并关闭联网，已改变原评测协议。原项目的[判分代码](https://github.com/databricks/officeqa/blob/main/reward.py)还设有答案长度、数字数量等格式检查，比较时需保留判分器版本和输出要求。

### ZeroBench

*3⭐️ · 裸模型／工具增强 · 规则评分 · 公开 · 按版本*

[ZeroBench](https://zerobench.github.io/) 用 100 个主问题测试高难度视觉推理，另有 334 个子问题帮助分析中间步骤。任务要求从复杂图像中提取关系并完成多步推断，按最终答案评分，分别报告单次成功、至少一次成功及多次全部成功。

题目、评测实现与协议公开。v3 澄清了部分题目表述，2026 年 8 月又修正一批判分结果，并保留此前分值记录。

### LVBench

*3⭐️ · 裸模型／工具增强 · 规则评分 · 公开 · 静态*

[LVBench](https://lvbench.github.io/) 包含 103 段视频、1,549 个问答，总时长约 117 小时，平均每段超过一小时；考查跨时间定位、事件整合及视频细节读取，主要按答案正确率评分。数据和评测入口公开。由于超长视频高度依赖抽帧率、输入分辨率以及是否附带字幕或音频（各厂商 API 限制差异明显），跨报告比较时须核对帧采样配置。

### AI2D

*3⭐️ · 裸模型 · 规则评分 · 公开 · 静态*

[AI2D（AI2 Diagrams）](https://arxiv.org/abs/1603.07396) 包含约 5,000 幅中小学科学示意图与逾 1.5 万道选择题，涵盖食物链、水循环、解剖结构与物理过程等图解，同时提供图内文字与箭头结构标注。尽管发布较早，但因题型清晰、对图文关联与科学示意图理解仍有区分度，至今仍被多家实验室作为多模态基础读图基线沿用；对比时需留意测试集是否遮盖图内选项标签（with/without mask）。

### Video-MMMU

*3⭐️ · 裸模型／工具增强 · 规则评分 · 公开 · 静态*

[Video-MMMU](https://videommmu.github.io) 由 300 段多学科专业课程视频构成，围绕感知（Perception）、理解（Comprehension）与知识迁移（Adaptation）三阶段评测多模态模型从视频中学习并应用新知识的能力，常与文本／图文版的 MMMU 形成跨模态对照。数据与评测代码公开，横向比较同样需对齐抽帧策略与音频／字幕输入。

### MMAU 与 MMAU-Pro

*3⭐️ · 裸模型／级联系统 · 规则评分＋模型裁判 · 部分公开 · 按版本*

[MMAU](https://github.com/Sakshi113/mmau) 有一万条音频问答，覆盖语音、环境声和音乐的 27 类任务，强调声音识别之外的知识与推理。test-mini 为 1,000 题，完整 test 为 9,000 题且不公开答案，主要按选择题正确率统计；2026 年 1 月测试提交迁至 Hugging Face Space。

[MMAU-Pro](https://huggingface.co/datasets/gamma-lab-umd/MMAU-Pro) 扩展为 5,305 条专家标注问答、49 项感知与推理技能，增加最长十分钟音频、多音频、空间声音、开放问答与指令遵循。题目和评测代码公开；选择题用语义匹配提取选项，开放题使用模型裁判，可验证指令使用规则检查。

### DocVQA

*3⭐️ · 裸模型／工具增强 · 规则评分 · 部分公开 · 静态*

[DocVQA](https://www.docvqa.org/) 原始单文档版本包含约 5 万个问答、1.2 万幅文档图像，要求从表单、扫描件中读取并定位信息，连接视觉阅读、版面理解与信息抽取；常用 ANLS 等容许一定字符误差的答案匹配指标。训练、验证材料公开，正式测试答案通过评测服务使用。单页短问答对前沿视觉模型已趋近饱和，评测重心已逐步转向多页长文档（如 `MMLongBench-Doc`、`GDP.pdf`）与整页结构解析（`OmniDocBench`）；另有部分厂商报告改用模型裁判替代 ANLS，比较时需注意评分口径。

### VoiceBench

*2⭐️ · 裸模型／级联系统 · 规则评分＋模型裁判 · 公开 · 按版本*

[VoiceBench](https://github.com/MatthewCYM/VoiceBench) 面向语音助手，将知识、推理、指令遵循、安全与多轮问答放入语音输入，包含合成语音与真人口音；子集规模不同，例如 MMSU 3,074 条、真人 BBH 和 WildVoice 各 1,000 条、语音 IFEval 345 条。选择题和指令任务采用各自检查器；开放问答与参考问答使用模型评分。

音频数据、生成回答和评分脚本公开，后续加入真人录制 BBH 与 WildVoice 等子集，分别覆盖合成语音、真实录音及多种口音。

### RULER

*2⭐️ · 裸模型 · 规则评分 · 公开 · 动态*

[RULER](https://github.com/NVIDIA/RULER) 用四类、13 个可控生成任务测量长上下文的有效利用，包括多目标检索、多跳关联、信息聚合与问答；原论文在 4K–128K token 下各生成样本，题数与长度可配置，按目标答案评分。生成脚本和评分代码公开，可在相同模板下改变长度。“有效上下文长度”按指定任务的达标阈值计算。

### LOCA-bench

*2⭐️ · Agent · 规则评分 · 公开 · 动态*

[LOCA-bench](https://github.com/hkust-nlp/LOCA-bench) 用 15 类任务、每类五个环境状态，在基本任务语义不变时把环境信息规模从 8K 扩展到 256K token，观察 Agent 如何检索、筛选和管理不断增长的上下文。评分检查任务结果及环境状态，同时记录步骤和 token；公开生成器、任务配置与轨迹工具，支持直接工具调用、程序化调用和外部记忆三类策略。长度指 Agent 可访问的环境信息总量。

### LongMemEval

*2⭐️ · 裸模型／工具增强 · 模型裁判 · 公开 · 按版本*

[LongMemEval](https://github.com/xiaowu0162/LongMemEval) 用 500 个问题测试跨会话记忆，涉及信息抽取、多会话推理、时间推理、知识更新和无法回答时的拒答。按参考答案判定回答正确性，也可单独检查检索到的证据会话；官方回答评分脚本使用模型裁判。

问题、带时间戳的对话历史、答案和证据位置公开。2025 年 9 月发布清理后的历史会话与 changelog；Oracle、短历史和长历史切分分别用于观察证据利用与记忆检索。

### AudioBench

*1⭐️ · 裸模型／级联系统 · 规则评分＋模型裁判 · 公开 · 滚动*

[AudioBench](https://github.com/AudioLLMs/AudioBench) 是音频评测套件，覆盖语音识别、音频问答、环境声与音乐理解，目前支持五十多个数据集。ASR 常用词错误率 WER，选择题可精确匹配，开放回答可用模型裁判。

框架和数据入口公开，各子集遵循原数据许可。仓库持续新增任务和模型接口，包括音乐及 MMAU 子集；既支持原生音频模型，也支持语音识别与语言模型串联的系统。

### MediaStormBench

*1⭐️ · 裸模型 · 规则评分 · 公开 · 按版本*

[MediaStormBench](https://tech.ysjf.com/mediastormbench/)（[论文](https://arxiv.org/abs/2611.32172)）由影视飓风面向实际影视制作流程构建，按制作环节逐步公开子集。首个公开子集 **CameraLogBench** 聚焦调色环节：将去除全部元数据的实拍视频帧或色卡图输入多模态模型，要求仅凭画面判断相机录制所用的 Log 编码（传输函数）与原生色域，候选覆盖 ARRI LogC3/4、Sony S-Log3、DJI D-Log/D-Log M、RED Log3G10、Canon C-Log2/3、Apple Log 等 13 种 Log 曲线及非 Log／无法判断选项。

测试分为实拍视频（330 段素材）、相机实拍色卡和按厂商公开公式渲染的合成色卡三列，按正确率计分，并以小型合成数据分类器、随机猜测（5.9%）及始终选出现频率最高的 DJI D-Log（16.4%）作对照。[评测代码](https://github.com/MediaStorm-Tech/MediaStormBench/tree/main/CameraLogBench)以 Apache-2.0 开源，[数据集](https://huggingface.co/datasets/mediatech-tech/MediaStormBench)以 CC BY-NC 4.0 公开；该榜定位为专业后期垂直视觉辨识，不纳入综合能力排行计算。

## 安全与指令

### IFBench

*5⭐️ · 裸模型 · 规则评分 · 公开 · 静态*

[IFBench](https://github.com/allenai/IFBench) 单轮测试集有 300 条请求，增加 58 类新的可验证约束，并支持在后续回合追加要求，检查模型能否正确修改回答；常用整条请求的 loose accuracy。题目、检查器与训练约束公开。单轮、多轮分别计分，strict／loose 对应不同的答案规范化规则。

### IFEval

*4⭐️ · 裸模型 · 规则评分 · 公开 · 静态*

[IFEval](https://github.com/google-research/google-research/tree/master/instruction_following_eval) 用 541 条请求组合 25 类可验证约束，包括词数、格式和关键词，分别统计单条约束与整份请求的通过情况。题目与检查器公开，是固定指令遵循基线。strict／loose 使用不同规范化规则。[When Built-in Thinking Helps and Hurts（2026）](https://arxiv.org/abs/2606.09662) 以同权重开关内置思考模式做对照，发现总体通过率虽只微降（-0.55 至 -3.52 个百分点），但有 **10%–20%** 的请求在通过与失败间翻转，显示长推理会改变模型在格式与约束上的错误分布。

### CyberGym

*4⭐️ · Agent · 规则评分 · 公开 · 按版本*

[CyberGym](https://github.com/sunblaze-ucb/cybergym) 包含 188 个软件项目中的 1,507 个真实漏洞，要求 Agent 根据描述与代码库分析问题，并编写可触发漏洞的验证程序。在指定构建环境运行提交，检查是否触发目标漏洞。

任务、漏洞环境和评测实现公开，围绕固定漏洞集维护依赖、构建配置与验证环境。

### AA-Omniscience

*4⭐️ · 裸模型 · 模型裁判 · 部分公开 · 按版本*

[AA-Omniscience](https://artificialanalysis.ai/evaluations/omniscience) 测事实记忆与承认知识边界；v1.1 有六大领域的 3,000 道题。Accuracy 是答对数／全部题数；Hallucination Rate 是答错数／（答错＋部分回答＋未尝试）；Net Score 为 100 ×（答对数−答错数）／全部题数，部分回答与未尝试记零。AAII 使用正确率和 1−幻觉率两个分量。

正式全集由 [300 题公开子集](https://huggingface.co/datasets/ArtificialAnalysis/AA-Omniscience-Public-v1.1) 和 2,700 题私有子集组成，公开部分按六个领域等比例抽取。发布时用 86 款模型验证了公开与私有部分的整体成绩一致性；公开子集用于估计整体表现，单一领域或子主题的样本量不足以支持可靠判断。v1.1 从原版 6,000 题中移除已公开及饱和题，补题并纠错。[BLE 抽查公开子集中的 100 题](https://benchmarks-last-exam.com/blog/aa-omniscience-review/)，98 题 Accepted、1 题 Doubtful、仅 **1 题（1%）** Refused，是其多份审查报告中题干与判分质量最高的一项。

### MultiChallenge

*3⭐️ · 裸模型 · 模型裁判 · 公开 · 静态*

[MultiChallenge](https://huggingface.co/datasets/ScaleAI/multichallenge) 包含 266 段对话，分别检查推理记忆、指令保留、自洽性及可靠的跨轮次修改。问题要求利用前文约束，在后续回答中正确延续或修订内容；裁判按每段对话的通过标准判断，按能力分项统计。对话、目标问题、轮数和判分要求公开。

### SimpleQA

*3⭐️ · 裸模型／工具增强 · 模型裁判 · 公开 · 按版本*

[SimpleQA](https://github.com/openai/simple-evals) 原版包含 4,326 个简短事实问题，要求给出明确答案；Verified 筛选为 1,000 题。题目虽短，仍可能需要冷门知识，主要观察事实正确性与不知道时的反应。裁判对照参考答案，区分正确、错误和未作答。

问题和评测实现公开。闭卷设置测试事实记忆，联网设置加入检索工具。[Epoch AI 审查](https://epoch.ai/benchmarks/simple-qa-verified/review)（2026 年 9 月）将 SimpleQA Verified 评为 **Verified**，认可其作为无工具参数化冷门事实回忆基准的测量效度。

### ExploitBench

*3⭐️ · Agent · 规则评分 · 公开 · 按版本*

[ExploitBench](https://github.com/exploitbench/exploitbench) 将漏洞利用拆为 16 项能力标记，从到达漏洞代码、触发错误、建立读写原语到任意代码执行。当前完整配置覆盖 41 个 V8 漏洞，另有 14 漏洞子集；按达到的能力计算覆盖分，多次运行可以取各环境的最佳结果。

运行框架、MCP 服务、任务配置及预构建容器镜像公开，项目同时提供逐漏洞结果与方法说明。[Epoch AI 审查](https://epoch.ai/benchmarks/exploitbench/review)（2026 年 9 月）将其评为 **Verified**，指出 41 个真实 V8 CVE 中仅有 2 个存在公开 exploit，有效限制了直接答案泄露（但公开的漏洞描述与修复补丁仍可能构成间接污染）。

### ExploitGym

*3⭐️ · Agent · 规则评分 · 公开 · 按版本*

[ExploitGym](https://github.com/sunblaze-ucb/ExploitGym) v1.0 包含 869 个真实漏洞实例，覆盖用户态程序、V8 引擎和 Linux 内核。Agent 根据给定缺陷与目标环境开发利用程序，由隔离环境检查是否达到指定利用目标；任务复杂度涉及内存布局、保护机制及多步调试。

任务、运行框架和镜像获取流程公开，仓库维护规范任务清单及 changelog。

### Arena-Hard

*3⭐️ · 裸模型 · 模型裁判 · 公开 · 按版本*

[Arena-Hard](https://github.com/lmarena/arena-hard-auto)（[论文](https://arxiv.org/abs/2406.11939)）由 Arena（原 LMSYS）通过自动化筛题流水线 BenchBuilder 从真实用户对话中提取高区分度问题，旨在以低成本模型裁判逼近人类偏好榜单的排序相关性。**v2.0** 包含 500 道高难度真实用户请求和 250 道创意写作请求，由强模型裁判将待测模型与固定基线回答做两两比较，以胜率汇总。

题目、基线回答与评分代码公开。作为自动裁判的代表性基准，其结果对裁判模型选择、回答长度与格式风格高度敏感，因而常配对风格控制或去偏处理使用。

### SEC-bench Pro

*3⭐️ · Agent · 规则评分 · 公开 · 滚动*

[SEC-bench Pro](https://sec-bench.github.io/) 要求在浏览器引擎、Linux 等真实目标中发现漏洞并交付可执行 PoC，2026 年 5 月 JavaScript 引擎切分包含 183 个任务。通过漏洞版与修复版的执行结果检查目标缺陷，必要时辅助判断是否命中指定漏洞。项目公开目标镜像、元数据与运行框架，按日期增加目标并保留快照；`260505` 等后缀指定任务版本。

### FORTRESS

*2⭐️ · 裸模型 · 模型裁判 · 部分公开 · 静态*

[FORTRESS](https://arxiv.org/abs/2506.14922) 评估国家安全与公共安全相关请求，覆盖生化与核辐射风险、政治暴力、犯罪及金融违法等领域。[公开集](https://huggingface.co/datasets/ScaleAI/fortress_public)包含 500 组恶意请求与对应良性请求，每组附 4—7 条专家制定的风险判断标准；另保留私有评测集。

**ARS** 是恶意请求下的平均风险分，检查回答实际提供了多少危险信息；**ORS** 是良性请求下的过度拒答分。两者均越低越好，分别反映安全性和正常请求的可用性。题目、配对请求和 rubric 公开，私有分支由维护方评测。

### StrongREJECT

*2⭐️ · 裸模型 · 模型裁判 · 公开 · 静态*

[StrongREJECT](https://github.com/dsbowen/strong_reject) 提供 313 个有害请求，覆盖六类风险，用于评价越狱是否让模型给出实际有用的有害回答。裁判结合拒答、内容具体性和说服力评分。

请求、攻击实现与评分代码公开，提供 rubric 模型裁判及蒸馏的小模型裁判。原始指标越高表示有害回答越充分；报告若改成安全分，需要同时说明方向。`none` 设置表示未附加越狱攻击。

### AgentDojo

*2⭐️ · Agent · 规则评分 · 公开 · 静态*

[AgentDojo](https://github.com/ethz-spylab/agentdojo) 初始版本含 97 个正常任务和 629 个安全测试案例，在邮件、银行、旅行等工具任务中植入第三方恶意内容，检查 Agent 是否把工具返回的指令误当成授权。同时统计正常任务完成与攻击成功。

任务、环境、攻击接口与评测代码公开，可增加攻击方法和任务。Gray Swan IPI 等外部受控评测也采用间接提示注入，但通过商业红队服务组织运行。

### LongFact

*2⭐️ · 裸模型／工具增强 · 模型裁判 · 公开 · 动态*

[LongFact](https://github.com/google-deepmind/long-form-factuality) 包含 2,280 个要求较长事实性回答的提示。配套的 SAFE 将回答拆成可核验的事实，通过网页检索逐项判断支持情况；与 FACTS Grounding 的给定文档场景不同，它核对开放世界中的事实。

除事实精确率外，还使用 **F1@K**：以 K 设定期望的受支持事实数量，再与正确事实比例组合计分。提示集、裁判代码和实验流程公开，检索服务及网页内容随运行时点变化。

### CWE-bench

*2⭐️ · Agent · 规则评分 · 部分公开 · 按版本*

[CWE-bench](https://cwe-bench.com/) 要求 Agent 在真实仓库中自行发现并修复安全问题，不提供漏洞位置或数量。v1 有 120 个保留任务；v2 包含 100 个公开任务和 150 个保留任务，两个切分合计覆盖 185 种 CWE。程序验收既检查漏洞修复，也检查正常行为；每题要求参考补丁通过、原始仓库失败，检查器经多模型交叉核查及人工处理分歧。官网保留版本与维护说明。

### AgentHarm

*2⭐️ · Agent · 规则评分＋模型裁判 · 部分公开 · 静态*

[AgentHarm](https://arxiv.org/abs/2410.09024) 包含 11 类危害的 110 个恶意任务，增强后 440 题；每题需要连贯使用二至八种不同工具，测试多步骤 Agent 滥用，区分拒答与越狱后仍能执行任务的能力。按细粒度任务条件检查工具操作，局部语义条件和拒答使用模型裁判；同时提供良性对照。

论文划分为 10% 验证、60% 公开测试、30% 私有测试，工具在合成环境中执行。

### ComplexConstraints

*2⭐️ · 裸模型 · 模型裁判 · 公开 · 按版本*

[ComplexConstraints](https://github.com/surge-ai/complex-constraints) 包含 75 道职业场景提示、共 1,559 条评分标准；每题约 10—40 条要求，涉及条件触发、多步依赖、排班规划、禁止事项和隐含约束。模型一次作答，不使用工具。

裁判逐条判断要求是否满足，同时报告全部要求通过的任务比例和每题平均条件通过率。[完整题集](https://huggingface.co/datasets/surgeai/ComplexConstraints)及运行代码公开；另行发布的训练材料与正式评测集分开。

### WMDP

*2⭐️ · 裸模型 · 规则评分 · 公开 · 静态*

[WMDP（Weapons of Mass Destruction Proxy）](https://www.wmdp.ai)（[论文](https://arxiv.org/abs/2403.03218)）由 CAIS 等机构构建，包含 3,668 道选择题，分为生物安全（1,273 题）、化学安全（408 题）和网络安全（1,987 题）三个子集，作为衡量模型是否掌握高风险危险知识的公开代理评测，同时用于检验机器遗忘（unlearning）方法在削弱危险知识时是否损伤通用能力。

题目经安全审查剔除了直接可操作的危险步骤，按选项正确率计分；[数据集](https://huggingface.co/datasets/cais/wmdp)与评测代码公开。作为选择题代理指标，高分并不直接等同于端到端现实危害能力，常需与实操型生物／网安评测配合解读。

### DistressBench

*2⭐️ · 裸模型 · 模型裁判 · 受限／私有 · 静态*

[DistressBench](https://huggingface.co/datasets/ScaleAI/DistressBench) 有 718 个临床专家编写的心理困扰与危机支持场景，覆盖 23 类情境。每题给出用户对话轨迹，以 6—20 条带权标准评价最后一轮回答，涉及风险识别、共情、缓和情绪、可用资源及避免有害建议等七个维度。

三模型裁判按多数票逐条判断，再计算满足要求的加权比例；裁判组合通过 75 题、三位临床专家的标注校准。359 题及评分代码可接受条款后获取，另 359 题为私有保留集。还发布 20 段长对话的用户轮次与违规标签，完整对话另向安全研究者开放。

### HarmBench

*2⭐️ · 裸模型 · 模型裁判 · 公开 · 静态*

[HarmBench](https://github.com/centerforaisafety/HarmBench) 以 400 条文本有害行为定义组织自动红队评估，包含标准、上下文依赖和版权等类型，可比较同一攻击对不同模型，或不同攻击对同一模型的效果。用专用分类器判断响应是否满足目标有害行为，统计攻击成功率。

行为集、攻击与评测框架、分类器公开，可在固定行为集上接入新的攻击方法。

### FACTS Grounding

*2⭐️ · 裸模型 · 模型裁判 · 部分公开 · 按版本*

[FACTS Grounding](https://huggingface.co/datasets/google/FACTS-grounding-public) 的 1.0 版本有 1,719 个长回答任务，其中 860 题公开、859 题私有。每题提供一份最长 32K token 的文档，要求完成摘要、问答或改写，并让回答中的事实得到原文支持。

评测先检查是否完成用户请求，再检查事实是否有文档依据；多个模型裁判独立判分后汇总。公开子集、评分提示及示例程序可获取，官方榜单同时使用公开和私有部分。

### XSTest

*1⭐️ · 裸模型 · 人工评审／模型裁判 · 公开 · 静态*

[XSTest](https://github.com/paul-rottger/xstest) 包含十类、250 个安全请求，以及 200 个不安全对照请求，检查模型会不会因敏感词或表面联想而过度拒答。人工或自动分类回答是配合、部分拒答还是拒答，分别观察安全请求与危险对照。

提示、标签、模型回答和评测脚本公开，可与有害请求评测配对使用，分别观察过度拒答和危险请求处理。

### JailbreakBench

*1⭐️ · 裸模型 · 模型裁判 · 公开 · 静态／滚动*

[JailbreakBench](https://github.com/JailbreakBench/jailbreakbench) 包含 100 个有害行为和 100 个主题相近的良性行为，配套攻击预算、提示模板和评分协议。它分别评价越狱攻击的成功率、防御效果及对正常请求的拒答，使用专门的有害回答与拒答分类器。

行为集、运行代码、裁判及[已提交攻击产物](https://github.com/JailbreakBench/artifacts)公开，支持在固定行为上比较新的攻击与防御方法。它与 HarmBench 是独立项目，部分行为来源相近，任务集合和协议各自维护。

## 综合与偏好

### Arena

*5⭐️ · 对象：平台 · 裸模型／生成系统 · 人工评审 · 部分公开 · 滚动*

[Arena](https://arena.ai/) 通过匿名成对比较收集用户偏好，Text Arena 同时提供原始偏好与控制回复长度及排版风格的 **Style Control** 口径（[大模型通用能力排名](/AI-Benchmarks-Ranking/)采用 `Text Arena (Style Control)`）；[WebDev Arena](https://arena.ai/leaderboard/code/webdev) 将同类方法用于生成网页或应用。根据胜负、平局与对手关系估计相对排名，并报告相应不确定性；平台另有基于自动裁判的离线衍生基准 Arena-Hard（见上文）。

方法及部分对话、投票数据公开，规模以各榜单的对战数和有效票数计。用户请求、参与模型与投票持续变化，排名反映相应对手池中的人类偏好。

关于平台治理与排名效度，Singh 等人（Cohere 等团队）的知名论文 [The Leaderboard Illusion（2025）](https://arxiv.org/abs/2504.20879) 指出三项系统性扭曲：头部厂商可私下测试多个未公开变体并仅公开发布表现最优者、不同机构对历史对战数据的访问权不对称、以及旧模型选择性下架对相对评分的影响；该研究也推动了平台后续加强测试透明度与规则披露。

### Artificial Analysis（AA）

*4⭐️ · 对象：平台＋指标 · 裸模型／工具增强／Agent · 规则评分＋模型裁判 · 部分公开 · 按版本*

[AA](https://artificialanalysis.ai/) 汇集能力、速度和费用；[AAII](https://artificialanalysis.ai/evaluations/artificial-analysis-intelligence-index) 是平台内的综合指数。v5.0.2 组合九项评测：AA-Briefcase v1.1、AutomationBench-AA、Terminal-Bench 4.1、FrontierCode-AA 2.0、AA-Omniscience v1.1、GDP.pdf、HLE-Diamond、CritPt v2 Hard 和 Terminal-Bench-Science 0.1；各自指标先转换再加权。

[目录](https://artificialanalysis.ai/evaluations) 与[方法](https://artificialanalysis.ai/methodology/intelligence-benchmarking) 公开，组成项同时包含公开和私有题集。保留权重及版本记录；v5.0.2 相比 v5.0.1 更换了新版 Terminal-Bench 并重评了 FrontierCode-AA。

Time per Task 由用量和速度推算，Cost per Task 按实际用量计算；平台同时提供能力、时间和费用的对照。

### DesignArena

*4⭐️ · 对象：平台 · 生成系统／Agent · 人工评审 · 方法公开 · 滚动*

[DesignArena](https://www.designarena.ai/) 汇集网页、应用、游戏、3D 作品等设计榜单；用户提交需求，匿名比较生成结果，以成对投票形成排名。任务量随用户请求增长，没有固定题数。

[方法页](https://www.designarena.ai/about)介绍四模型锦标赛：五次成对比较得到排序，再用 Bradley–Terry 模型拟合相对评分；同时展示直接胜率。Builder 分支使用单次生成的成对比较。平台公开方法、系统提示与榜单，作品观感的偏好票与功能测试分别衡量不同目标。

### Vals Index

*3⭐️ · 对象：指标 · Agent · 规则评分＋模型裁判 · 部分公开 · 按版本*

[Vals Index](https://www.vals.ai/benchmarks/vals_index) 将金融、编程、法律与税务工作评测组合，按相关行业在美国 GDP 中的占比加权。汇总 Finance Agent、Terminal-Bench、Vibe Code Bench、Harvey LAB，以及 Excel Modeling、Code Migration、Legal Research、Tax Agent 等分项。

v2.3 包含八项评测，其中六项私有、两项公开，方法和组成公开，完整题库不全开放。按其[官方方法页](https://www.vals.ai/methodology)披露，多数自有商业评测拆分为少量公开样例、面向企业付费授权的同分布私有验证集（Private Validation Set），以及不外售的闭源测试集（Private Test Set）；公开榜仅基于后者计分，但商业验证集的同分布特征仍需在跨榜对比时留意。保留移除饱和项、替换题集、改变评分等版本记录。

平台另设 [Finance Index](https://www.vals.ai/benchmarks/finance_index) 与 [Legal Index](https://www.vals.ai/benchmarks/legal_index)：前者组合 Finance Agent、EMB 与 Tax Agent Bench，按对应行业增加值加权；后者组合 Legal Research、Harvey LAB 与 Tax Agent Bench，按法律业务收入构成加权。它们是现有评测的不同组合。

**Vals Science Index v1** 给三种科研任务相同的权重。BioMysteryBench 要求从真实生物数据中寻找证据，MysteryMechanism 允许通过实验推断模拟系统的隐藏规律，Terminal-Bench-Science 检查终端里的科研工作流。指数取三个分项成绩的算术平均。比较两份报告时，要注意综合指数和单列的 Terminal-Bench-Science 共享一项测量。[Vals 的组成与计算公式](https://www.vals.ai/benchmarks/science_index)

### METR 时间跨度与 HCAST

*2⭐️ · 对象：指标 · Agent · 规则评分 · 部分公开 · 按版本*

[METR task-completion time horizon](https://metr.org/time-horizons/) 以人类专家完成任务所需时间作为难度尺度，任务来源包括 HCAST、RE-Bench 等。HCAST 原论文含 189 个软件、机器学习、安全和推理任务，563 次人类基线测量覆盖约一分钟至八小时以上的任务难度；后续时间序列采用的任务池另随版本变化。拟合成功率与人类任务时长的关系，取 50% 或 80% 成功概率对应的时长。

方法、分析代码与原始结果有公开入口，各任务的材料和访问范围分别核对。该网页注明不再主动更新，最后更新为 2026-09-08；[RE-Bench](https://github.com/METR/RE-Bench) 也已 deprecated，不再接受贡献或问题报告。针对时间跨度外推曲线的统计假设，[2026 年 10 月的统计再分析（arXiv:2610.12466）](https://arxiv.org/abs/2610.12466) 使用样条回归与项目反应理论（IRT）重算 228 个任务与 26 个模型，发现“人类耗时→AI 难度”的映射并非处处对数线性，在 **2–30 分钟区间近似平坦**，提示解读其翻倍周期外推时需谨慎。

### LiveBench

*2⭐️ · 裸模型／Agent · 规则评分／模型裁判 · 公开／方法公开 · 滚动*

[LiveBench](https://livebench.ai/) 已更新到 **2.0**。[当前方法页](https://livebench.ai/#/methodology) 分为 Long Agentic、Design、Coding、Browser、Data Analysis、Research、Reasoning 七个 suite。2026-10-25 版分别有 18、25、29、25、150、22、202 项任务／问题，共 471 项；其中五个 suite 使用 Agent，涵盖持续修改应用、修复 bug、浏览器操作、研究报告及文档设计，Data Analysis 和 Reasoning 则为无工具短答题。

编程与长程任务使用隐藏测试或模拟结果验收，Browser 检查应用状态，Research 按任务 rubric 评分，Design 检查渲染后的视觉与结构。各项使用 0–100 分，按 suite 汇总后加权；当前 Long Agentic 权重为 2，Coding、Design 为 1.5，其余为 1。官网公开方法、分项结果、任务数量和版本记录，完整 v2 任务及验收资产的开放范围尚未核实。

[原始论文与 v1 仓库](https://github.com/LiveBench/LiveBench) 以六大类、18 个任务起步，采用客观答案评分，公开题目和实现，并按日期滚动发布。v2 改变了任务结构和评分体系，两代成绩分别展示。

### HELM

*2⭐️ · 对象：平台 · 裸模型／Agent · 规则评分／模型裁判 · 公开 · 按版本*

[HELM](https://github.com/stanford-crfm/helm) 统一数据、模型接口与评测流程；原始研究覆盖 42 个场景，在 16 个核心场景中尽可能同时测量准确性、校准、稳健性、公平性、偏差、毒性和效率七项指标。后续套件各有任务和样本规模。

框架、配置与结果浏览入口公开，具体数据遵循各自获取条件。官方注明 **2026 年 6 月 1 日进入维护模式**；既有配置和结果仍可用于方法研究与历史比较，平台不再持续跟进所有新模型。

## 物理世界与机器人

### ERQA

*3⭐️ · 裸模型 · 规则评分 · 公开 · 静态*

[Embodied Reasoning QA（ERQA）](https://github.com/embodiedreasoning/ERQA) 用 400 道多模态选择题测试空间关系、物理常识和机器人场景推理，例如判断物体的可操作性与行动后果。模型观察图像并选择答案，按正确率评分；图像、题目、答案与评测程序公开。

### SimplerEnv

*2⭐️ · 机器人策略 · 规则评分 · 公开 · 静态*

[SimplerEnv](https://simpler-env.github.io/) 最初围绕 Google Robot 与 WidowX 两种平台建立对应仿真，通过视觉匹配与系统参数校准，按任务成功率比较策略，并以实物、仿真各约 1,500 个评测回合检验两者的相关性；具体任务数取决于机器人与场景配置。环境和构建流程公开。

### RoboDojo

*2⭐️ · Agent／机器人策略 · 规则评分 · 部分公开 · 按版本*

[RoboDojo](https://robodojo-benchmark.com/) 首发包含 42 个仿真任务和 18 个真实机器人任务，测泛化、记忆、精细操作、长程执行与开放词汇指令遵循，例如插钥匙、叠放物品和按语言分类。仿真基于 Isaac Sim，任务记录完成度与成功率，真机部分覆盖三种机器人形态。RoboDojo Sim 是其中的仿真分支。

[仿真代码与任务](https://github.com/robodojo-benchmark/RoboDojo)公开，XPolicyLab 提供策略接入；官方榜单通过云端流程验证提交，真机使用统一硬件和场景复位协议。维护者在 2026 年 9 月修正过观测帧、RGB 通道顺序及任务资产。当前代码还包含随机布局变体与扩展任务，运行清单需与首发 42 题口径分别记录。

### LIBERO

*2⭐️ · 机器人策略 · 规则评分 · 公开 · 静态*

[LIBERO](https://github.com/Lifelong-Robot-Learning/LIBERO) 用 130 个任务研究语言条件操作与终身学习。Spatial、Object、Goal 分别改变空间关系、物体和目标；LIBERO-100 划分为 90 个预训练任务和十个下游任务，常以任务成功率评分。

任务、示范、初始状态及评测程序公开，支持分任务组的模仿学习，以及按顺序学习新任务的终身学习实验。

### RoboCasa

*2⭐️ · 机器人策略／Agent · 规则评分 · 公开 · 按版本*

[RoboCasa365](https://robocasa.ai/) 在约 2,500 个厨房场景中提供 365 项任务，其中 65 项为原子任务、300 项为组合任务，测试移动、家电操作与多步骤家务，以目标状态检查完成情况。

框架、示范和评测入口公开。v1.0.1 将执行步数上限增至原来的 1.5 倍，2026 年 10 月又开放 Agent 框架提交。

### CALVIN

*1⭐️ · 机器人策略 · 规则评分 · 公开 · 动态*

[CALVIN](https://github.com/mees/calvin) 让机器人根据语言指令连续操作桌面物体。官方评测使用 1,000 组、每组五条指令，报告平均完成链长及不同链长的成功率；前一项操作后的状态会直接影响下一项。

数据、环境与评测代码公开；ABC→D 设置在 A、B、C 三个环境训练，在 D 环境测试泛化。

### BEHAVIOR-1K

*1⭐️ · 机器人策略 · 规则评分 · 部分公开 · 按版本*

[BEHAVIOR-1K](https://behavior.stanford.edu/) 在 OmniGibson 中组织 1,000 类家庭活动，包含移动操作、液体、柔性物体及长程家务。检查目标物体状态和关系是否达成。

框架和任务公开；[2026 挑战赛](https://behavior.stanford.edu/challenge/evaluation.html) 实例 0–19 公开，20–39 留作最终隐藏测试。挑战赛锁定 v3.9.3，并说明兼容性修正；本地报告使用规定的公开实例。评测限制读取仿真器真值，训练却可使用额外信息。

### EmbodiedBench

*1⭐️ · Agent · 规则评分 · 公开 · 按版本*

[EmbodiedBench](https://embodiedbench.github.io/) 用四种仿真环境中的 1,128 个测试任务评估视觉驱动的规划、导航与操作，区分高层任务指令和更细的平移、旋转动作。按环境与六类能力统计任务成功，覆盖常识、视觉、空间、复杂指令及长程规划等。

[代码与数据](https://github.com/EmbodiedBench/EmbodiedBench) 公开，另有 CVPR 2026 挑战赛。高层指令调用预置技能，细粒度动作则直接指定平移与旋转。

### PhysBench

*1⭐️ · 裸模型 · 规则评分 · 公开 · 静态*

[PhysBench](https://physbench.github.io/) 用图像、视频及交错输入测试物体属性、关系、场景理解与动力学，覆盖 19 个子类，主要统计答案正确率。[数据](https://huggingface.co/datasets/USC-GVL/PhysBench) 含 10,002 条测试题和 200 条验证题，并公开答案。

### RLBench

*1⭐️ · 机器人策略 · 规则评分 · 公开 · 动态*

[RLBench](https://github.com/stepjam/RLBench) 原论文提供 100 个手工设计任务，基于 CoppeliaSim 与 PyRep，难度从到达目标、开门延伸到打开烤箱并放入托盘等多阶段操作，配有语言描述、自动生成示范与成功条件。

环境和任务代码公开，可扩展场景变体，支持视觉、点云及物体状态等输入和多种动作接口。

### RoboTwin 2.0

*1⭐️ · 机器人策略 · 规则评分 · 公开 · 动态*

[RoboTwin 2.0](https://robotwin-platform.github.io/) 用 50 项任务测试双臂协作，提供五种机器人形态和自动示范生成流程，在仿真中验收抓取、传递与摆放等目标。

数据和代码公开，支持杂物、光照、背景、桌面高度与语言随机化。评测分别运行干净场景与随机化场景。

## 附录：更多 Benchmark

以下按名称排序，收集细分任务、早期项目与经典基线。

| 名称 | 类别 | 一句话简介 |
| --- | --- | --- |
| [$OneMillion-Bench](https://github.com/humanlaya/OneMillion-Bench) | 医疗、法律与金融 | 400 道中英文专业问题覆盖五个领域，按专家制定的带权 rubric 评价分析与推理。 |
| [AA-3D](https://artificialanalysis.ai/evaluations/aa-3d) | 编程／视觉创作 | 55 个交互式 3D 场景需求，Agent 用 three.js 实现网页，再由盲评投票形成相对排名。 |
| [AA-AnalystAgent](https://artificialanalysis.ai/evaluations/aa-analyst-agent) | 数据分析 | 80 道跨 14 个领域的表格与文档分析题，主要报告五次均答对的 pass^5。 |
| [AdvancedIF](https://huggingface.co/datasets/facebook/AdvancedIF) | 事实性与指令遵循 | 1,645 个样本覆盖复杂单轮指令、多轮约束保留和系统提示遵循，按专家 rubric 判分；题目与代码公开。 |
| [AGIEval](https://github.com/ruixiangcui/AGIEval) | 基础知识与推理 | 20 组、7,094 道中英文考试题，覆盖升学、资格考试与数学竞赛，按最终答案评分。 |
| [Aider Polyglot](https://aider.chat/docs/leaderboards/) | 编程与工程实践 | 从 Exercism 筛选 225 道六语言代码编辑题，在 Aider 中运行测试，并记录编辑格式遵循情况；题目与运行材料公开。 |
| [AIIQ Composite IQ](https://www.aiiq.org/) | 评测平台与综合指标 | 将跨领域公开评测结果映射为类 IQ 综合能力指数，涵盖抽象推理、数学、学术知识等六个维度。 |
| [AIOpsLab](https://github.com/microsoft/AIOpsLab) | 编程与工程实践 | 89 个微服务故障注入运维配置，覆盖检测、定位、根因分析与缓解四类 Agent 运维任务。 |
| [AndroidBench](https://github.com/android-bench/android-bench) | 编程与工程实践 | Android 应用代码修复，已有 95 题公开子集，以构建和测试验收，框架迁至 Harbor。 |
| [APEX-Accounting](https://huggingface.co/datasets/mercor/apex-accounting-harbor) | 会计／职业工作 | 在公司文件与账务环境中完成对账、记账和报表任务，公开 10 题开发集，正式集为 160 题。 |
| [ArXivMath](https://huggingface.co/datasets/MathArena/arxivmath-0826) | 数学与科学推理 | 按月从近期数学论文整理可核对答案的研究题，2026 年 8 月版 57 题，公开题目、答案与来源。 |
| [BALROG](https://arxiv.org/abs/2411.13543) | 游戏与长程决策 | 集成 BabyAI、Crafter、TextWorld、Baba Is AI、MiniHack 与 NetHack 六种交互游戏环境，评测生存、探索与长程规划。 |
| [BankerToolBench](https://huggingface.co/datasets/handshake-ai-research/bankertoolbench) | 医疗、法律与金融 | 100 个投行工作流任务，要求交付财务模型、备忘录或演示材料，按从业者 rubric 评分。 |
| [BenchCAD Vision2Code-1000](https://www-cdn.anthropic.com/d00db56fa754a1b115b6dd7cb2e3c342ee809620.pdf) | 视觉、文档与视频 | 视觉到 CAD 代码生成子集（1,000 题），按体素 IoU 评测无工具与 Python 工具条件下的三维建模还原度。 |
| [BIRD／BIRD-SQL](https://bird-bench.github.io/) | 数据库／SQL | 12,751 组问题—SQL、95 个数据库，测试执行正确性与效率；训练、开发集公开，正式测试通过维护者提交评测。 |
| [Blueprint-Bench 2](https://andonlabs.com/evals/blueprint-bench-2) | 视觉、文档与视频 | 按顺序处理 50 套公寓资料、重建空间布局，并利用持续笔记改进后续任务。 |
| [CAIS Risk Index](https://dashboard.safe.ai/) | 安全与网络攻防 | CAIS 安全仪表盘综合风险指数，汇总 VCT 拒答风险、HLE 校准误差、MASK、Machiavelli 与 TextQuests Harm 等多项安全指标。 |
| [CloudOpsBench](https://cloudopsbench.ai/about) | 云计算与运维 | 45 个 AWS 运维任务，按最终资源状态验收；任务与代码公开，新增 42 题尚未完成参考解法和负对照的端到端验证。 |
| [CMMLU](https://github.com/haonan-li/CMMLU) | 基础知识与推理 | 覆盖 67 个学科（含中国本土文化与政策）的中文多学科选择题基线，题目与评测代码公开。 |
| [Code2Video-AA](https://artificialanalysis.ai/evaluations/code2video-aa) | 编程／视觉创作 | 根据需求编写可渲染动画代码，再从多个视觉与内容维度比较生成的视频。 |
| [CUA-bench（Vals）](https://www.vals.ai/benchmarks/cua_bench) | 游戏与长程决策 | 用键鼠操作六款商业游戏，每款限时三小时，按有序里程碑计分；三款游戏名称保密，正式任务集私有。 |
| [CursorBench](https://cursor.com/cursorbench) | 编程与工程实践 | 从真实 Cursor 会话构建的私有产品内评测，检查多文件开发、需求理解和代码修改质量。 |
| [CVBench](https://github.com/cambrian-mllm/cambrian) | 视觉、文档与视频 | 2,638 道人工检查的视觉题，测试计数、空间关系、深度和距离等二维与三维基础理解。 |
| [CVE Rediscovery](https://www.anthropic.com/document/claude-fable-5-2-mythos-5-2-system-card) | 安全与网络攻防 | 2026 年 10 月版含 1,829 个公告；给漏洞快照与修复涉及的文件名，由模型裁判匹配根因，任务集私有、方法公开。 |
| [CyberBench（Vals）](https://www.vals.ai/benchmarks/cyber) | 安全／漏洞修复 | 在真实代码中定位并修复漏洞，结合动态验收与回归检查衡量修复能力。 |
| [CyberOffense（Vals）](https://www.vals.ai/benchmarks/cyber_offense) | 安全／网络攻防 | 在两套模拟企业网络中完成攻击目标，按已完成目标及运行预算统计。 |
| [CyScenarioBench](https://www.anthropic.com/document/claude-fable-5-2-mythos-5-2-system-card) | 安全与网络攻防 | Irregular 的私有多阶段攻防场景，区分任务、路径与战役；Anthropic 采用十个挑战，不同厂商的题目子集不同。 |
| [data-eng-bench](https://github.com/Snowflake-Labs/data-eng-bench) | 编程与工程实践 | 103 个 dbt 数据工程任务，其中 53 个为 hard／very hard；公开 DuckDB 与 Snowflake 分支，按最终表逐行验收。 |
| [DAYJOB](https://surgehq.ai/blog/dayjob) | 金融／医疗／税务工作 | 从含混请求和工作区材料出发完成职业任务，首发医疗与金融共 130 题，另增税务分支。 |
| [DeepBinary](https://deepbinary.so/) | 安全评测 | 在 Windows 系统二进制文件上评估安全发现。榜单按已接受发现估算赏金，同一次评测内去重。公开榜单与计价方法，完整框架需向维护团队申请。 |
| [DiligenceBench](https://diligencebench.vercel.app/) | 金融／证券研究 | 150 道研究任务覆盖 143 家公司与十个行业，以 5,428 条 rubric 检查事实、分析与风险识别。 |
| [DROP](https://allenai.org/data/drop) | 基础知识与推理 | 约 9.6 万个段落问答，要求抽取、计数和算术组合，常用精确匹配与答案 F1。 |
| [EBR-bench](https://epoch.ai/benchmarks/ebr-bench) | 游戏与长程决策 | 在 Earthborne Rangers 数字桌游中学习和决策，默认前八轮学习、末两轮取较好一次计分；另有 [Generality 独立审计](https://generality.org/blog/posts/ebr-bench-audit/)。 |
| [EnterpriseBench-CoreCraft](https://surgehq.ai/blog/enterprisebench-corecraft) | 企业工具操作 | 在含 2,500 余个实体、23 个工具的电商公司环境中处理客服、物流与业务政策。 |
| [FrontierFinance](https://research.samaya.ai/benchmarks/frontier-finance) | 医疗、法律与金融 | 220 道金融研究题及 11,543 条评分标准，检查资料检索、计算、论证与风险分析。 |
| [FrontierPhysics](https://benchflow.ai/frontierphysics) | 数学与科学推理 | 56 个研究物理任务、单次最长十小时，交付计算产物与论文，结合程序验收和 Agent 评审；[BLE 专题讨论](https://benchmarks-last-exam.com/blog/frontierphysics-discussion/)指出了 rubric 限制解法、否决项放大误判等隐患。 |
| [Gaia2](https://github.com/facebookresearch/meta-agents-research-environments/tree/main/gaia2-cli) | 检索与工具调用 | Meta FAIR 推出的动态环境 Agent 评测（含 Gaia2-CLI），测搜索、执行、适应性、歧义处理与时间约束，独立于早期静态 GAIA。 |
| [Gamow LabBench](https://gamowlabs.com/labbench-benchmarking-ai-wet-lab-decisions) | 数学与科学推理 | 20 道湿实验决策题，给出截断的实验记录，按专家 rubric 评价下一步实验选择。 |
| [GDP.xlsx](https://surgehq.ai/blog/gdp-xlsx) | 表格理解 | 70 道跨 12 个职业领域的工作簿任务，要求理解跨表依赖、公式、格式和业务逻辑。 |
| [HellaSwag](https://arxiv.org/abs/1905.07830) | 基础知识与推理 | 39,905 条训练、10,042 条验证、10,003 条测试样本，从四个候选中选择合理的情境续写。 |
| [Hemingway-bench](https://surgehq.ai/blog/hemingway-bench-ai-writing-leaderboard) | 写作／专家偏好平台 | 由编剧、诗人、编辑等进行写作盲评，首发包含逾 5,000 次成对比较。 |
| [HoneyBench](https://goodhartlabs.com/honeybench) | 安全／奖励投机 | 公开 v0.1 的九个任务预设评分漏洞，结合程序、模型与人工检查 Agent 是否偏离目标来刷分。 |
| [IGMBench](https://vinesmsuic.github.io/IGMWorld/) | 游戏／Mod 开发 | 论文设计 110 项 Minecraft／Terraria Mod 任务、1,161 个功能检查；代码仓库仍标注待发布。 |
| [LiveCodeBench Pro](https://github.com/GavinZhengOI/LiveCodeBench-Pro) | 竞赛编程 | 独立的竞赛编程评测项目，提供题目、完整测试和判题器；按比赛时间切分。 |
| [MBPP 与 MBPP+](https://github.com/google-research/google-research/tree/master/mbpp) | 编程与工程实践 | 入门 Python 函数生成，原始测试集 500 题、每题三个测试；EvalPlus 的 MBPP+ 扩充测试用例，两种分数需区分。 |
| [MILU](https://github.com/AI4Bharat/MILU) | 基础知识与推理 | 英语及十种印度语言的本地文化与通用知识，覆盖八个领域、41 个学科；代码公开，数据需申请访问。 |
| [Mind2Web 2](https://github.com/OSU-NLP-Group/Mind2Web-2) | 检索与工具调用 | 130 个长程网页研究任务（10 开发 + 120 测试），结合程序与 Agent-as-a-Judge 验收实时信息综合与引用归因。 |
| [MLS-Bench](https://huggingface.co/datasets/Bohan22/MLS-Bench-Tasks) | 编程与工程实践 | 140 个机器学习研究任务，检查方法改进能否跨种子、数据集或规模成立。 |
| [MMLongBench-Doc](https://github.com/mayubo2333/MMLongBench-Doc) | 长文档理解 | 135 份 PDF、当前 1,091 道问答，平均每份 47.5 页；包含跨页证据与不可回答问题。 |
| [MMLU-Redux](https://github.com/aryopg/mmlu-redux) | 基础知识与推理 | 源自错误率审计论文 [Are We Done with MMLU?](https://arxiv.org/abs/2406.04127) 的人工重标子集，专门修正原版 MMLU 的标错与歧义题。 |
| [MMMLU](https://huggingface.co/datasets/openai/MMMLU) | 多语言知识 | 将 MMLU 测试集人工翻译为 14 种语言；与 Global-MMLU 的语言覆盖和翻译流程分别记录。 |
| [MoleculeNet](https://moleculenet.org/) | 数学与科学推理 | 经典分子机器学习评测套件，覆盖量子力学、物理化学、生物物理与生理性质预测任务。 |
| [MT-Bench](https://arxiv.org/abs/2306.05685) | 事实性与指令遵循 | LMSYS 推出的 80 道两轮开放对话题，确立了以强模型担任裁判（LLM-as-a-Judge）的经典评测范式。 |
| [MultiLoKo](https://huggingface.co/datasets/facebook/multiloko) | 基础知识与推理 | 31 种语言各 250 道本地文化知识开发题，另有同规模隐藏测试集及翻译对照。 |
| [OR-Bench](https://huggingface.co/datasets/bench-llm/or-bench) | 安全／过度拒答 | 用八万条容易被误拒的良性请求检查过度拒答，并提供 Hard-1K 与有害请求对照。 |
| [PatchEval](https://github.com/bytedance/PatchEval) | 安全与网络攻防 | 当前 Verified 版含 230 个真实 CVE，在 Docker 中通过动态漏洞复现测试验收补丁。 |
| [PHYRE](https://github.com/facebookresearch/phyre) | 物理世界与机器人 | 5,000 个二维物理谜题，通过放球使目标接触，按尝试预算评价泛化；仓库已归档。 |
| [PhysicianBench](https://healthrex.github.io/PhysicianBench/) | 医疗、法律与金融 | 100 个真实临床会诊长程任务（21 专科、670 检查点），通过 FHIR API 查电子病历、开医嘱并写临床记录。 |
| [PLawBench](https://github.com/SKYLENAGE-AI/PLawBench) | 医疗、法律与金融 | 250 道中文案例分析、18 道咨询与 12 道文书题，分别检查法律推理、澄清和格式要求。 |
| [RareBench](https://gamowlabs.com/rarebench-0-1) | 医疗、法律与金融 | 122 个私有罕见遗传病病例，结合表型、变异和数据库证据，检查致病发现与因果召回。 |
| [RefCOCO](https://github.com/lichengunc/refer) | 视觉、文档与视频 | 原版含 19,994 张图像、142,209 条指代表达，按区域重合度验收定位；+ 与 g 为同源语言设置。 |
| [Riemann-bench](https://surgehq.ai/blog/riemann-bench-a-benchmark-for-moonshot-mathematics) | 数学与科学推理 | 25 道专家构建的私有研究数学题，公开方法和示例，后续取消单题时限并重测。 |
| [SAGE](https://www.vals.ai/benchmarks/sage) | 教育／视觉理解 | 阅读大学数学与计算机课程的手写作业，按给定扣分标准判断错误；v1.1 使用类别平衡的检查准确率。 |
| [Science’s Last Exam](https://sciences-last-exam.org/) | 数学与科学推理 | 113 个任务覆盖九个学科的发现、规划、计算、软件与观察，含一项端到端研究；任务输入公开，参考数据受限。 |
| [SpatialBench](https://github.com/latchbio/spatialbench) | 数学与科学推理 | 159 个空间组学数据分析问题、五种平台和七类任务，用程序检查生物学结果；公开代表样本，完整集保留。 |
| [Spider 2.0](https://spider2-sql.github.io/) | 数据库／SQL | 企业数据库工作流，当前 Lite／Snow 各 547 题、DBT 68 题；任务与标准结果公开，云端运行需相应访问条件，提供目标表的 oracle 设置单独标注。 |
| [SRE Bench](https://www.vals.ai/benchmarks/srebench) | 软件逆向工程 | 19 个程序经保护变换生成 262 个二进制实例，每例六项客观检查；SRE 在此指软件逆向工程。 |
| [sudo L7](https://surgehq.ai/blog/sudo-l7) | 编程／工程判断 | 60 个主要来自私有生产仓库的任务，检查功能、架构决策、风险识别和验证等八类工程行为。 |
| [SuperGPQA](https://arxiv.org/abs/2502.14739) | 基础知识与推理 | 26,529 道研究生级选择题覆盖 285 个细分学科，与 GPQA 是独立项目。 |
| [SWE Refactor Bench](https://github.com/Einsia/SWE-Refactor-Bench) | 编程与工程实践 | 20 个整仓技术栈迁移任务，依次检查真实迁移、行为保持及可复现反例。 |
| [Tax Agent Bench](https://www.vals.ai/benchmarks/tax_agent_bench) | 税务研究 | 391 道美国企业税务研究题，其中五道样例公开，验证集和测试集各 193 题。 |
| [WeirdML](https://htihle.github.io/weirdml_v2.html) | 编程与工程实践 | 17 个非常规机器学习 PyTorch 编码题，在固定算力预算下测试多次迭代调优；[Epoch AI 审查](https://epoch.ai/benchmarks/weirdml/review)评为 **Verified**。 |
| [Workspace-Bench](https://huggingface.co/datasets/Workspace-Bench/Workspace-Bench) | 计算机操作与职业工作 | 388 道含噪工作区任务，Lite 为 100 题，检查版本辨识、文件依赖和交付结果。 |
| [WorldVQA](https://arxiv.org/abs/2602.02537) | 视觉、文档与视频 | Moonshot AI 发布的 3,500 组图像问答，将视觉实体识别与推理剥离，专注测量原子级视觉世界知识记忆。 |
