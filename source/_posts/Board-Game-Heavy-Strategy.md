---
categories: Fun
cover: https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/covers/Board-Game-Heavy-Strategy.jpg
date: 2024-01-03 21:30:31
description: 本文会为我玩过的重度桌游进行排序和打分，并给予详细评价。
series: 桌游推荐
tags: [Collection, Board Game]
title: 重度桌游推荐
updated: 2026-12-09
---

桌游，顾名思义是桌上游戏，发源于欧美（尤其是德国），大多以版图、卡牌、木质米宝或模型为载体。从传统的扑克、麻将、象棋，到大众熟知的《大富翁》《三国杀》《狼人杀》，都属于桌游；广阔的现代桌游世界衍生出了丰富的机制与主题，大致分为偏重机制运营的 **德式** 与偏重主题对抗的 **美式**。其中既有《行动代号》《谁是牛头王》这类聚会/毛线游戏、《璀璨宝石》《卡卡颂》这样的经典入坑德式，以及近两年走红的《自然和弦》《森森不息》和合作佳作《天合小队》《炸弹克星》；如果想体验更烧脑的重度德式，则会遇到高人气的《方舟动物园》、BGG 总榜第一《工业革命·伯明翰》、近期凭借《失落的舰队》扩展再上台阶的《盖亚计划》，以及近两年迅速蹿红的《SETI》。此外，圈内还有不少风格鲜明的知名设计师值得追踪，比如以极高规则复杂度闻名的“复杂哥” Vital Lacerda（《看板》《里斯本》）和擅长工放与拼图的“乌老师” Uwe Rosenberg（《农家乐》《奥丁的盛宴》）。

线下体验可以去 **猎人桌游**、**猫头鹰桌游** 等知名桌游连锁店（大多支持教学与拼车），线上低成本试水首选 [BGA](https://en.boardgamearena.com/)；查国际评分与重度看 [BGG](https://boardgamegeek.com/)，国内查资料与二手行情用 [集石](https://www.gstonegames.com/)、看中文众筹上 [摩点](https://www.modian.com/)。实体盒建议优先支持 **游卡**、**艾赐魔袋**、**米宝海豚**、**香蕉桌游**、**游人码头**、**杠一**、**栢龙** 等正版厂商与代理；电商或二手市场上也有不少盗版，包括 **100游** 这类做工粗糙、甚至滥改素材与数值的厂商，以及 **临龙** 这类印刷与板件质感非常在线的厂商。

本文汇总了我玩过的 **44 款重度桌游**（BGG 重度 $> 2.5$，另有姊妹篇 [《轻度桌游推荐》](/Board-Game-Light-Fun/)）。

<div id="bg-heavy-filter" class="bg-filter-box">
  <div class="bg-filter-row">
    <span class="bg-flabel">风格</span>
    <button class="bg-chip active" data-f="style" data-v="all">全部</button>
    <button class="bg-chip" data-f="style" data-v="德式">德式</button>
    <button class="bg-chip" data-f="style" data-v="美式">美式</button>
    <span class="bg-sep"></span>
    <span class="bg-flabel">模式<span class="bg-fhint">(多选)</span></span>
    <button class="bg-chip active" data-f="mode" data-v="all">全部</button>
    <button class="bg-chip" data-f="mode" data-v="竞争">竞争</button>
    <button class="bg-chip" data-f="mode" data-v="分组">分组</button>
    <button class="bg-chip" data-f="mode" data-v="合作">合作</button>
    <span class="bg-sep"></span>
    <button class="bg-chip" data-f="bga" data-v="yes">仅看 BGA 可玩</button>
  </div>
  <div class="bg-filter-row">
    <span class="bg-flabel">机制<span class="bg-fhint">(多选)</span></span>
    <button class="bg-chip active" data-f="mech" data-v="all">不限</button>
    <button class="bg-chip" data-f="mech" data-v="卡牌">卡牌</button>
    <button class="bg-chip" data-f="mech" data-v="工放">工放</button>
    <button class="bg-chip" data-f="mech" data-v="拼图">拼图</button>
    <button class="bg-chip" data-f="mech" data-v="区控">区控</button>
    <button class="bg-chip" data-f="mech" data-v="路网">路网</button>
    <button class="bg-chip" data-f="mech" data-v="骰子">骰子</button>
    <button class="bg-chip" data-f="mech" data-v="拍卖">拍卖</button>
    <button class="bg-chip" data-f="mech" data-v="运营">运营</button>
  </div>
  <div class="bg-filter-row">
    <span class="bg-flabel">重度</span>
    <span class="bg-wrange">
      <input type="number" id="bg-wmin" class="bg-winput" step="0.1" min="1.0" max="5.0" value="2.5" aria-label="最小重度" />
      <span class="bg-wdash">–</span>
      <input type="number" id="bg-wmax" class="bg-winput" step="0.1" min="1.0" max="5.0" value="5.0" aria-label="最大重度" />
    </span>
    <span class="bg-sep"></span>
    <span class="bg-flabel">个人评级</span>
    <button class="bg-chip active" data-f="tier" data-v="all">全部</button>
    <button class="bg-chip bg-chip-s" data-f="tier" data-v="S">S</button>
    <button class="bg-chip bg-chip-a" data-f="tier" data-v="A">A</button>
    <button class="bg-chip bg-chip-b" data-f="tier" data-v="B">B</button>
    <span class="bg-sep"></span>
    <span class="bg-flabel">BGG评分</span>
    <span class="bg-wrange">
      <input type="number" id="bg-bmin" class="bg-winput" step="0.1" min="1.0" max="10.0" value="7.5" aria-label="最小BGG评分" />
      <span class="bg-wdash">–</span>
      <input type="number" id="bg-bmax" class="bg-winput" step="0.1" min="1.0" max="10.0" value="9.0" aria-label="最大BGG评分" />
    </span>
  </div>
  <div class="bg-filter-row">
    <span class="bg-flabel">人数<span class="bg-fhint">(多选)</span></span>
    <button class="bg-chip active" data-f="players" data-v="all">不限</button>
    <button class="bg-chip" data-f="players" data-v="1">1</button>
    <button class="bg-chip" data-f="players" data-v="2">2</button>
    <button class="bg-chip" data-f="players" data-v="3">3</button>
    <button class="bg-chip" data-f="players" data-v="4">4</button>
    <button class="bg-chip" data-f="players" data-v="5">5</button>
    <button class="bg-chip" data-f="players" data-v="6">6</button>
    <button class="bg-chip" data-f="players" data-v="7">7</button>
    <button class="bg-chip" data-f="players" data-v="8">8</button>
    <button class="bg-chip" data-f="players" data-v=">8">>8</button>
    <label class="bg-best-only"><input type="checkbox" id="bg-best-chk" /> 仅看最佳</label>
  </div>
  <div class="bg-filter-bar-foot">
    <div class="bg-sort-group">
      <span class="bg-flabel">排序</span>
      <button class="bg-chip active" data-sort="default">默认推荐</button>
      <button class="bg-chip" data-sort="weight-asc">重度 ↑</button>
      <button class="bg-chip" data-sort="weight-desc">重度 ↓</button>
      <button class="bg-chip" data-sort="bgg-asc">BGG评分 ↑</button>
      <button class="bg-chip" data-sort="bgg-desc">BGG评分 ↓</button>
    </div>
    <div class="bg-meta-right">
      <span id="bg-count">显示 44 / 44 款</span>
      <button class="bg-reset" id="bg-reset-btn">重置</button>
    </div>
  </div>
</div>

| 桌游 | 个人评级 | 分类 | 核心机制 | (最佳)人数 | 重度 | BGG评分 | BGA |
| :--: | :--: | :--: | :--: | :--: | :--: | :--: | :--: |
| [重塑火星](#重塑火星-Terraforming-Mars) | S | 德式·竞争 | 卡牌·拼图·运营 | 1,2,**3**,4,5 | 3.27 | [8.3](https://boardgamegeek.com/boardgame/167791/terraforming-mars) | [有](https://zh-cn.boardgamearena.com/gamepanel?game=terraformingmars) |
| [盖亚计划·失落的舰队](#盖亚计划·失落的舰队-Gaia-Project-The-Lost-Fleet) | S | 德式·竞争 | 区控·运营 | 1,2,**3**,**4** | 4.47 | [8.9](https://boardgamegeek.com/boardgameexpansion/396802/gaia-project-the-lost-fleet) | [有](https://zh-cn.boardgamearena.com/gamepanel?game=gaiaproject) |
| [工业革命·伯明翰](#工业革命·伯明翰-Brass-Birmingham) | S | 德式·竞争 | 路网·卡牌 | 2,**3**,**4** | 3.86 | [8.6](https://boardgamegeek.com/boardgame/224517/brass-birmingham) | 无 |
| [葡萄酒庄园·精华版](#葡萄酒庄园·精华版-Viticulture-Essential-Edition) | S | 德式·竞争 | 工放·卡牌 | 1,2,**3**,**4**,5,6 | 2.90 | [8.0](https://boardgamegeek.com/boardgame/183394/viticulture-essential-edition) | [有](https://zh-cn.boardgamearena.com/gamepanel?game=viticulture) |
| [看板·电动汽车](#看板·电动汽车-Kanban-EV) | S | 德式·竞争 | 工放·运营 | 1,2,**3**,4 | 4.29 | [8.4](https://boardgamegeek.com/boardgame/284378/kanban-ev) | 无 |
| [沙丘帝国·起义](#沙丘帝国·起义-Dune-Imperium-Uprising) | S | 德式·竞/组 | 卡牌·工放 | 1,2,3,**4**,6 | 3.54 | [8.7](https://boardgamegeek.com/boardgame/397598/dune-imperium-uprising) | 无 |
| [沙丘帝国](#沙丘帝国-Dune-Imperium) | S | 德式·竞争 | 卡牌·工放 | 1,2,**3**,**4** | 3.08 | [8.4](https://boardgamegeek.com/boardgame/316554/dune-imperium) | 无 |
| [方舟动物园](#方舟动物园-Ark-Nova) | S | 德式·竞争 | 卡牌·拼图 | 1,**2**,3,4 | 3.80 | [8.5](https://boardgamegeek.com/boardgame/342942/ark-nova) | [有](https://zh-cn.boardgamearena.com/gamepanel?game=arknova) |
| [SETI: 地外文明](#SETI-地外文明-SETI-Search-for-Extraterrestrial-Intelligence) | S | 德式·竞争 | 卡牌·运营 | 1,2,**3**,4 | 3.85 | [8.4](https://boardgamegeek.com/boardgame/418059/seti-search-for-extraterrestrial-intelligence) | 无 |
| [灵迹岛](#灵迹岛-Spirit-Island) | S | 德式·合作 | 卡牌·区控 | 1,**2**,3,4 | 4.08 | [8.3](https://boardgamegeek.com/boardgame/162886/spirit-island) | 无 |
| [盖亚计划](#盖亚计划-Gaia-Project) | A | 德式·竞争 | 区控·运营 | 1,2,**3**,**4** | 4.40 | [8.3](https://boardgamegeek.com/boardgame/220308/gaia-project) | [有](https://zh-cn.boardgamearena.com/gamepanel?game=gaiaproject) |
| [工业革命·兰开夏](#工业革命·兰开夏-Brass-Lancashire) | A | 德式·竞争 | 路网·卡牌 | 2,3,**4** | 3.84 | [8.2](https://boardgamegeek.com/boardgame/28720/brass-lancashire) | [有](https://zh-cn.boardgamearena.com/gamepanel?game=brasslancashire) |
| [勃艮第城堡](#勃艮第城堡-The-Castles-of-Burgundy) | A | 德式·竞争 | 骰子·拼图 | 1,**2**,3,4 | 2.91 | [8.5](https://boardgamegeek.com/boardgame/271320/castles-burgundy) | [有](https://zh-cn.boardgamearena.com/gamepanel?game=castlesofburgundy) |
| [大西部之路：新西兰](#大西部之路：新西兰-Great-Western-Trail-New-Zealand) | A | 德式·竞争 | 卡牌·路网 | 1,2,**3**,4 | 3.99 | [8.4](https://boardgamegeek.com/boardgame/380607/great-western-trail-new-zealand) | 无 |
| [大西部之路](#大西部之路-Great-Western-Trail) | A | 德式·竞争 | 卡牌·路网 | 2,**3**,4 | 3.69 | [8.1](https://boardgamegeek.com/boardgame/193738/great-western-trail) | [有](https://zh-cn.boardgamearena.com/gamepanel?game=greatwesterntrail) |
| [奋进号：深海](#奋进号：深海-Endeavor-Deep-Sea) | A | 德式·竞/合 | 工放·区控 | 1,2,**3**,4 | 2.94 | [8.2](https://boardgamegeek.com/boardgame/367966/endeavor-deep-sea) | 无 |
| [大五月花号](#大五月花号-Keyflower) | A | 德式·竞争 | 拍卖·工放 | 2,3,**4**,5,6 | 3.33 | [7.7](https://boardgamegeek.com/boardgame/122515/keyflower) | [有](https://zh-cn.boardgamearena.com/gamepanel?game=keyflower) |
| [大创造时代](#大创造时代-Age-of-Innovation) | A | 德式·竞争 | 区控·运营 | 1,2,3,**4**,5 | 4.26 | [8.4](https://boardgamegeek.com/boardgame/383179/age-of-innovation) | [有](https://zh-cn.boardgamearena.com/gamepanel?game=ageofinnovation) |
| [电力公司](#电力公司-Power-Grid) | A | 德式·竞争 | 拍卖·路网 | 3,**4**,**5**,6 | 3.24 | [7.8](https://boardgamegeek.com/boardgame/2651/power-grid) | 无 |
| [汉萨同盟](#汉萨同盟-Hansa-Teutonica) | A | 德式·竞争 | 路网·运营 | 3,4,**5** | 2.96 | [8.4](https://boardgamegeek.com/boardgame/286749/hansa-teutonica-big-box) | 无 |
| [波多黎各](#波多黎各-Puerto-Rico) | A | 德式·竞争 | 运营 | 3,**4**,5 | 3.27 | [7.9](https://boardgamegeek.com/boardgame/3076/puerto-rico) | [有](https://zh-cn.boardgamearena.com/gamepanel?game=puertorico) |
| [历史巨轮](#历史巨轮-Through-the-Ages-A-Story-of-Civilization) | A | 德式·竞争 | 卡牌·运营 | 2,**3**,4 | 4.18 | [7.8](https://boardgamegeek.com/boardgame/25613/through-the-ages-a-story-of-civilization) | [有](https://zh-cn.boardgamearena.com/gamepanel?game=throughtheages) |
| [卓越的洛伦佐](#卓越的洛伦佐-Lorenzo-il-Magnifico) | A | 德式·竞争 | 骰子·工放·运营 | 2,**3**,**4** | 3.30 | [7.8](https://boardgamegeek.com/boardgame/203993/lorenzo-il-magnifico) | [有](https://zh-cn.boardgamearena.com/gamepanel?game=lorenzo) |
| [天堂与美酒](#天堂与美酒-Heaven-Ale) | A | 德式·竞争 | 拼图·运营 | 2,3,**4** | 3.17 | [7.5](https://boardgamegeek.com/boardgame/227789/heaven-and-ale) | 无 |
| [时空乱序](#时空乱序-Anachrony) | A | 德式·竞争 | 工放·运营 | 1,2,**3**,4 | 4.00 | [8.0](https://boardgamegeek.com/boardgame/185343/anachrony) | [有](https://zh-cn.boardgamearena.com/gamepanel?game=anachrony) |
| [阿纳克遗迹](#阿纳克遗迹-Lost-Ruins-of-Arnak) | A | 德式·竞争 | 卡牌·工放 | 1,2,**3**,4 | 2.94 | [8.1](https://boardgamegeek.com/boardgame/312484/lost-ruins-of-arnak) | [有](https://zh-cn.boardgamearena.com/gamepanel?game=arnak) |
| [姬路城](#姬路城-The-White-Castle) | A | 德式·竞争 | 骰子·工放·运营 | 1,2,**3**,4 | 3.08 | [8.0](https://boardgamegeek.com/boardgame/371942/the-white-castle) | [有](https://zh-cn.boardgamearena.com/gamepanel?game=thewhitecastle) |
| [太阳之外](#太阳之外-Beyond-the-Sun) | A | 德式·竞争 | 工放·区控·运营 | 2,**3**,4 | 3.16 | [7.9](https://boardgamegeek.com/boardgame/317985/beyond-the-sun) | [有](https://zh-cn.boardgamearena.com/gamepanel?game=beyondthesun) |
| [方舟保护区](#方舟保护区-Sanctuary) | A | 德式·竞争 | 拼图·运营 | 1,**2**,**3**,4,5 | 2.85 | [7.6](https://boardgamegeek.com/boardgame/441696/sanctuary) | 无 |
| [复仇女神号·全面封锁](#复仇女神号·全面封锁-Nemesis-Lockdown) | A | 美式·半合作 | 卡牌·骰子 | 1,2,3,**4**,5 | 3.91 | [8.2](https://boardgamegeek.com/boardgame/310100/nemesis-lockdown) | 无 |
| [核子激荡](#核子激荡-Nucleum) | A | 德式·竞争 | 路网·运营 | 1,2,**3**,4 | 4.19 | [8.1](https://boardgamegeek.com/boardgame/396790/nucleum) | [有](https://zh-cn.boardgamearena.com/gamepanel?game=nucleum) |
| [奥丁的盛宴](#奥丁的盛宴-A-Feast-For-Odin) | A | 德式·竞争 | 工放·拼图 | 1,2,**3**,4 | 3.87 | [8.2](https://boardgamegeek.com/boardgame/177736/a-feast-for-odin) | [有](https://zh-cn.boardgamearena.com/gamepanel?game=feastforodin) |
| [指环王：护戒同盟的命运](#指环王：护戒同盟的命运-The-Lord-of-the-Rings-Fate-of-the-Fellowship) | B | 美式·合作 | 卡牌·骰子 | 1,2,**3**,4,5 | 3.11 | [8.3](https://boardgamegeek.com/boardgame/436217/the-lord-of-the-rings-fate-of-the-fellowship) | [有](https://zh-cn.boardgamearena.com/gamepanel?game=fateoffellowship) |
| [深林誓约](#深林誓约-Oathsworn-Into-the-Deepwood) | B | 美式·合作 | 卡牌·骰子 | 1,**2**,3,**4** | 3.70 | [8.7](https://boardgamegeek.com/boardgame/251661/oathsworn-into-the-deepwood) | 无 |
| [特奥蒂瓦坎·众神之城](#特奥蒂瓦坎·众神之城-Teotihuacan-City-of-Gods) | B | 德式·竞争 | 工放·骰子 | 1,2,3,**4** | 3.78 | [7.8](https://boardgamegeek.com/boardgame/229853/teotihuacan-city-of-gods) | [有](https://zh-cn.boardgamearena.com/gamepanel?game=teotihuacan) |
| [帕米尔和平](#帕米尔和平-Pax-Pamir) | B | 德式·竞争 | 区控·卡牌 | 1,2,3,**4**,5 | 3.84 | [8.1](https://boardgamegeek.com/boardgame/256960/pax-pamir-second-edition) | [有](https://zh-cn.boardgamearena.com/gamepanel?game=paxpamir) |
| [两河流域](#两河流域-Tigris-Euphrates) | B | 德式·竞争 | 拼图·区控 | 2,3,**4** | 3.47 | [7.7](https://boardgamegeek.com/boardgame/42/tigris-and-euphrates) | [有](https://zh-cn.boardgamearena.com/gamepanel?game=tigriseuphrates) |
| [星蚀·黎明重现](#星蚀·黎明重现-Eclipse-New-Dawn-for-the-Galaxy) | B | 美式·竞争 | 区控·骰子·拼图 | 2,3,**4**,5,**6** | 3.71 | [7.8](https://boardgamegeek.com/boardgame/72125/eclipse-new-dawn-for-the-galaxy) | 无 |
| [茂林源记](#茂林源记-Root) | B | 美式·竞争 | 区控·卡牌 | 2,3,**4** | 3.84 | [8.1](https://boardgamegeek.com/boardgame/237182/root) | 无 |
| [大领主](#大领主-El-Grande) | B | 德式·竞争 | 区控·卡牌 | 2,3,4,**5** | 2.93 | [7.8](https://boardgamegeek.com/boardgame/93/el-grande) | [有](https://zh-cn.boardgamearena.com/gamepanel?game=elgrande) |
| [永恒牌](#永恒牌-Eternal-Decks) | B | 德式·合作 | 卡牌 | 1,2,3,**4** | 2.87 | [8.2](https://boardgamegeek.com/boardgame/424981/eternal-decks) | 无 |
| [旭日战魂录](#旭日战魂录-Rising-Sun) | B | 美式·竞争 | 区控·拍卖 | 3,**4**,**5** | 3.30 | [7.7](https://boardgamegeek.com/boardgame/205896/rising-sun) | 无 |
| [虚空降临](#虚空降临-Voidfall) | B | 德式·竞/合 | 区控·卡牌·运营 | **1**,2,3,4 | 4.63 | [8.5](https://boardgamegeek.com/boardgame/337627/voidfall) | 无 |
| [优势物种](#优势物种-Dominant-Species) | B | 德式·竞争 | 工放·区控 | 3,**4**,5,6 | 4.04 | [7.8](https://boardgamegeek.com/boardgame/62219/dominant-species) | 无 |

<style>
.bg-filter-box {
  margin: 14px 0 12px;
  padding: 12px 14px;
  border-radius: 10px;
  background: rgba(128, 138, 156, 0.07);
  border: 1px solid rgba(128, 138, 156, 0.22);
  font-size: 13px;
  line-height: 1.5;
}
.bg-filter-row, .bg-filter-bar-foot {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
}
.bg-filter-row + .bg-filter-row { margin-top: 8px; }
.bg-filter-bar-foot {
  margin-top: 10px;
  padding-top: 9px;
  border-top: 1px dashed rgba(128, 138, 156, 0.28);
  justify-content: space-between;
}
.bg-sort-group, .bg-meta-right {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
}
.bg-flabel {
  font-weight: 600;
  opacity: 0.72;
  margin-right: 2px;
  font-size: 12px;
}
.bg-fhint {
  font-weight: 400;
  opacity: 0.8;
  font-size: 11px;
  margin-left: 1px;
}
.bg-sep {
  width: 1px;
  height: 14px;
  background: rgba(128, 138, 156, 0.3);
  margin: 0 4px;
}
.bg-chip {
  padding: 2px 10px;
  border-radius: 999px;
  border: 1px solid rgba(128, 138, 156, 0.35);
  background: transparent;
  color: inherit;
  font-size: 12.5px;
  cursor: pointer;
  transition: all 0.15s ease;
}
.bg-chip:hover { border-color: #49b1f5; color: #49b1f5; }
.bg-chip.active { background: #3b78b8; border-color: #3b78b8; color: #fff; font-weight: 600; }
.bg-chip-s.active { background: #d9534f; border-color: #d9534f; }
.bg-chip-a.active { background: #3b78b8; border-color: #3b78b8; }
.bg-chip-b.active { background: #6b7b8c; border-color: #6b7b8c; }
.bg-best-only {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  margin-left: 4px;
  font-size: 12.5px;
  cursor: pointer;
  user-select: none;
  opacity: 0.88;
  transition: opacity 0.15s ease;
}
.bg-best-only.disabled { opacity: 0.42; pointer-events: none; }
.bg-wrange {
  display: inline-flex;
  align-items: center;
  gap: 4px;
}
.bg-winput {
  width: 46px;
  padding: 2px 4px;
  border-radius: 6px;
  border: 1px solid rgba(128, 138, 156, 0.38);
  background: transparent;
  color: inherit;
  font-size: 12.5px;
  text-align: center;
  font-variant-numeric: tabular-nums;
  -moz-appearance: textfield;
}
.bg-winput::-webkit-outer-spin-button,
.bg-winput::-webkit-inner-spin-button { -webkit-appearance: none; margin: 0; }
.bg-winput:focus { outline: none; border-color: #3b78b8; }
.bg-wdash { opacity: 0.6; font-size: 12px; }
.bg-enhanced-table {
  font-size: 13.5px;
}
.bg-enhanced-table th,
.bg-enhanced-table td {
  padding: 7px 6px !important;
  white-space: nowrap;
}
.bg-enhanced-table td:first-child {
  white-space: normal;
  min-width: 132px;
}
.bg-enhanced-table td:nth-child(6),
.bg-enhanced-table td:nth-child(7) { font-variant-numeric: tabular-nums; }
#bg-count { font-size: 12.5px; opacity: 0.78; font-weight: 500; }
.bg-reset {
  padding: 2px 9px;
  border-radius: 6px;
  border: 1px solid rgba(128, 138, 156, 0.35);
  background: transparent;
  color: inherit;
  font-size: 12px;
  cursor: pointer;
}
.bg-reset:hover { border-color: #d9534f; color: #d9534f; }
.bg-tier-badge {
  display: inline-block;
  min-width: 24px;
  padding: 1px 7px;
  border-radius: 6px;
  font-weight: 700;
  font-size: 12px;
  color: #fff;
  text-align: center;
  cursor: pointer;
  transition: transform 0.12s ease, box-shadow 0.12s ease;
}
.bg-tier-badge:hover { transform: translateY(-1px); }
.bg-tier-badge.matched { box-shadow: 0 0 0 2px rgba(255,255,255,0.85), 0 0 0 3.5px currentColor; }
.bg-tier-S { background: #d9534f; }
.bg-tier-A { background: #3b78b8; }
.bg-tier-B { background: #7b8794; }
.bg-tag-wrap, .bg-mech-wrap {
  display: inline-flex;
  flex-wrap: nowrap;
  gap: 3px;
  justify-content: center;
  align-items: center;
}
.bg-cat-pill, .bg-mech-tag {
  display: inline-block;
  padding: 1px 6px;
  border-radius: 999px;
  font-size: 11.5px;
  line-height: 1.45;
  font-weight: 500;
  white-space: nowrap;
  cursor: pointer;
  transition: transform 0.12s ease, box-shadow 0.12s ease;
}
.bg-mech-tag { border-radius: 4px; }
.bg-cat-pill:hover, .bg-mech-tag:hover { transform: translateY(-1px); filter: brightness(0.95); }
.bg-cat-pill.matched, .bg-mech-tag.matched { box-shadow: inset 0 0 0 1.5px currentColor; font-weight: 700; filter: saturate(1.3) contrast(1.08); }
.bg-tag-wrap.has-filter .bg-cat-pill:not(.matched),
.bg-mech-wrap.has-filter .bg-mech-tag:not(.matched) { opacity: 0.46; }
.bg-st-euro { background: rgba(59, 120, 184, 0.13); color: #2b5f94; }
.bg-st-euro.matched { background: rgba(59, 120, 184, 0.28); }
.bg-st-amer { background: rgba(209, 73, 91, 0.14); color: #a8283b; }
.bg-st-amer.matched { background: rgba(209, 73, 91, 0.28); }
.bg-md-vs   { background: rgba(110, 125, 145, 0.14); color: #475569; }
.bg-md-vs.matched { background: rgba(110, 125, 145, 0.28); }
.bg-md-team { background: rgba(126, 91, 166, 0.15); color: #64408f; }
.bg-md-team.matched { background: rgba(126, 91, 166, 0.30); }
.bg-md-coop { background: rgba(54, 144, 114, 0.15); color: #226b54; }
.bg-md-coop.matched { background: rgba(54, 144, 114, 0.30); }
[data-theme="dark"] .bg-st-euro { background: rgba(98, 164, 232, 0.18); color: #8ec5ff; }
[data-theme="dark"] .bg-st-euro.matched { background: rgba(98, 164, 232, 0.34); }
[data-theme="dark"] .bg-st-amer { background: rgba(235, 112, 128, 0.20); color: #f79aa7; }
[data-theme="dark"] .bg-st-amer.matched { background: rgba(235, 112, 128, 0.36); }
[data-theme="dark"] .bg-md-vs   { background: rgba(160, 174, 192, 0.18); color: #cbd5e1; }
[data-theme="dark"] .bg-md-vs.matched { background: rgba(160, 174, 192, 0.34); }
[data-theme="dark"] .bg-md-team { background: rgba(169, 134, 214, 0.20); color: #cbb2f0; }
[data-theme="dark"] .bg-md-team.matched { background: rgba(169, 134, 214, 0.36); }
[data-theme="dark"] .bg-md-coop { background: rgba(82, 189, 152, 0.18); color: #7ee0be; }
[data-theme="dark"] .bg-md-coop.matched { background: rgba(82, 189, 152, 0.34); }
.bg-m-card   { background: rgba(29, 132, 196, 0.14); color: #156599; }
.bg-m-card.matched { background: rgba(29, 132, 196, 0.29); }
.bg-m-tile   { background: rgba(42, 157, 114, 0.14); color: #1c7554; }
.bg-m-tile.matched { background: rgba(42, 157, 114, 0.29); }
.bg-m-engine { background: rgba(88, 101, 212, 0.14); color: #3f4cb3; }
.bg-m-engine.matched { background: rgba(88, 101, 212, 0.29); }
.bg-m-worker { background: rgba(217, 130, 43, 0.15); color: #a85d12; }
.bg-m-worker.matched { background: rgba(217, 130, 43, 0.30); }
.bg-m-area   { background: rgba(209, 73, 91, 0.14);  color: #a8283b; }
.bg-m-area.matched { background: rgba(209, 73, 91, 0.29); }
.bg-m-net    { background: rgba(58, 134, 148, 0.15); color: #246570; }
.bg-m-net.matched { background: rgba(58, 134, 148, 0.30); }
.bg-m-dice   { background: rgba(142, 84, 196, 0.15); color: #6d38a3; }
.bg-m-dice.matched { background: rgba(142, 84, 196, 0.30); }
.bg-m-bid    { background: rgba(181, 142, 34, 0.16); color: #8a680c; }
.bg-m-bid.matched { background: rgba(181, 142, 34, 0.31); }
[data-theme="dark"] .bg-m-card   { background: rgba(70, 175, 240, 0.18); color: #7ec8f8; }
[data-theme="dark"] .bg-m-card.matched { background: rgba(70, 175, 240, 0.35); }
[data-theme="dark"] .bg-m-tile   { background: rgba(75, 195, 148, 0.18); color: #7ce0b8; }
[data-theme="dark"] .bg-m-tile.matched { background: rgba(75, 195, 148, 0.35); }
[data-theme="dark"] .bg-m-engine { background: rgba(125, 138, 240, 0.20); color: #a5b0ff; }
[data-theme="dark"] .bg-m-engine.matched { background: rgba(125, 138, 240, 0.37); }
[data-theme="dark"] .bg-m-worker { background: rgba(240, 165, 85, 0.18); color: #f5bb7a; }
[data-theme="dark"] .bg-m-worker.matched { background: rgba(240, 165, 85, 0.35); }
[data-theme="dark"] .bg-m-area   { background: rgba(235, 112, 128, 0.18); color: #f79aa7; }
[data-theme="dark"] .bg-m-area.matched { background: rgba(235, 112, 128, 0.35); }
[data-theme="dark"] .bg-m-net    { background: rgba(95, 185, 200, 0.18); color: #87d4e0; }
[data-theme="dark"] .bg-m-net.matched { background: rgba(95, 185, 200, 0.35); }
[data-theme="dark"] .bg-m-dice   { background: rgba(178, 124, 232, 0.20); color: #cfa6f7; }
[data-theme="dark"] .bg-m-dice.matched { background: rgba(178, 124, 232, 0.37); }
[data-theme="dark"] .bg-m-bid    { background: rgba(220, 185, 78, 0.18); color: #ebd07c; }
[data-theme="dark"] .bg-m-bid.matched { background: rgba(220, 185, 78, 0.35); }
.bg-pnum {
  display: inline-block;
  padding: 0 2px;
  border-radius: 4px;
  cursor: pointer;
  transition: background 0.12s ease, color 0.12s ease;
}
.bg-pnum:hover { background: rgba(59, 120, 184, 0.16); color: #2b5f94; }
.bg-pnum.matched { background: #3b78b8; color: #fff !important; padding: 0 4px; }
[data-theme="dark"] .bg-pnum:hover { background: rgba(98, 164, 232, 0.22); color: #8ec5ff; }
.bg-empty-row td { text-align: center; padding: 20px !important; opacity: 0.65; }
</style>
<script data-pjax>
(function initBgHeavyTable() {
  const box = document.getElementById('bg-heavy-filter');
  if (!box || box.dataset.bound === '1') return;
  let el = box.nextElementSibling;
  while (el && el.tagName !== 'TABLE' && !el.querySelector('table')) el = el.nextElementSibling;
  const table = el ? (el.tagName === 'TABLE' ? el : el.querySelector('table')) : null;
  if (!table || !table.tBodies[0]) return;
  box.dataset.bound = '1';
  table.classList.add('bg-enhanced-table');

  const tbody = table.tBodies[0];
  const origRows = Array.from(tbody.rows);
  const total = origRows.length;

  const MECH_CLS = {
    '卡牌': 'bg-m-card', '拼图': 'bg-m-tile', '运营': 'bg-m-engine',
    '工放': 'bg-m-worker', '区控': 'bg-m-area', '路网': 'bg-m-net',
    '骰子': 'bg-m-dice', '拍卖': 'bg-m-bid'
  };

  function enhancePlayerCell(td, bestSet) {
    const raw = td.textContent.trim();
    const html = raw.replace(/\d+/g, (numStr) => {
      const n = Number(numStr);
      const val = n > 8 ? '>8' : String(n);
      const isBest = bestSet.has(n);
      const inner = isBest ? '<strong>' + numStr + '</strong>' : numStr;
      return '<span class="bg-pnum" data-f="players" data-v="' + val + '" title="点击筛选人数">' + inner + '</span>';
    });
    td.innerHTML = html;
  }

  const items = origRows.map((tr, idx) => {
    const tds = tr.cells;
    const tier = tds[1].textContent.trim();
    const cat = tds[2].textContent.trim();
    const mechs = tds[3].textContent.trim().split(/[·、,/，\s]+/).filter(Boolean);
    const allNums = (tds[4].textContent.match(/\d+/g) || []).map(Number);
    const bestNums = Array.from(tds[4].querySelectorAll('strong')).flatMap(s => (s.textContent.match(/\d+/g) || []).map(Number));
    const weight = parseFloat(tds[5].textContent.trim()) || 0;
    const bgg = parseFloat(tds[6].textContent.trim()) || 0;
    const hasBga = tds[7].textContent.trim().includes('有');

    const style = cat.startsWith('美式') ? '美式' : '德式';
    const modes = [];
    const modePills = [];
    if (cat.includes('竞')) { modes.push('竞争'); modePills.push({ lbl: '竞争', v: '竞争', cls: 'bg-md-vs' }); }
    if (cat.includes('组')) { modes.push('分组'); modePills.push({ lbl: '分组', v: '分组', cls: 'bg-md-team' }); }
    if (cat.includes('半合')) { modes.push('合作'); modePills.push({ lbl: '半合作', v: '合作', cls: 'bg-md-coop' }); }
    else if (cat.includes('合')) { modes.push('合作'); modePills.push({ lbl: '合作', v: '合作', cls: 'bg-md-coop' }); }
    
    tds[1].innerHTML = '<span class="bg-tier-badge bg-tier-' + tier + '" data-f="tier" data-v="' + tier + '" title="点击筛选评级">' + tier + '</span>';
    const stCls = style === '美式' ? 'bg-st-amer' : 'bg-st-euro';
    tds[2].innerHTML = '<span class="bg-tag-wrap">' +
      '<span class="bg-cat-pill ' + stCls + '" data-f="style" data-v="' + style + '" title="点击筛选风格">' + style + '</span>' +
      modePills.map(mp => '<span class="bg-cat-pill ' + mp.cls + '" data-f="mode" data-v="' + mp.v + '" title="点击筛选模式">' + mp.lbl + '</span>').join('') +
      '</span>';
    tds[3].innerHTML = '<span class="bg-mech-wrap">' + mechs.map(m => '<span class="bg-mech-tag ' + (MECH_CLS[m] || '') + '" data-f="mech" data-v="' + m + '" title="点击筛选机制">' + m + '</span>').join('') + '</span>';
    enhancePlayerCell(tds[4], new Set(bestNums));
    
    return { tr, idx, tier, cat, style, modes, mechs, allNums, bestNums, weight, bgg, hasBga };
  });

  const WMIN_DEF = 2.5, WMAX_DEF = 5.0;
  const BMIN_DEF = 7.5, BMAX_DEF = 9.0;
  const state = { style: 'all', modes: new Set(), mechs: new Set(), tier: 'all', bMin: BMIN_DEF, bMax: BMAX_DEF, wMin: WMIN_DEF, wMax: WMAX_DEF, players: new Set(), bestOnly: false, bga: false, sort: 'default' };
  const countEl = document.getElementById('bg-count');
  const bestChk = document.getElementById('bg-best-chk');
  const bMinEl = document.getElementById('bg-bmin');
  const bMaxEl = document.getElementById('bg-bmax');
  const wMinEl = document.getElementById('bg-wmin');
  const wMaxEl = document.getElementById('bg-wmax');

  function matchOnePlayer(nums, val) {
    if (val === '>8') return nums.some(n => n > 8);
    return nums.includes(Number(val));
  }

  function syncChips() {
    box.querySelectorAll('.bg-chip[data-f]').forEach(b => {
      const k = b.dataset.f, v = b.dataset.v;
      if (k === 'bga') b.classList.toggle('active', state.bga);
      else if (k === 'mode') b.classList.toggle('active', v === 'all' ? state.modes.size === 0 : state.modes.has(v));
      else if (k === 'mech') b.classList.toggle('active', v === 'all' ? state.mechs.size === 0 : state.mechs.has(v));
      else if (k === 'players') b.classList.toggle('active', v === 'all' ? state.players.size === 0 : state.players.has(v));
      else b.classList.toggle('active', state[k] === v);
    });
    box.querySelectorAll('.bg-chip[data-sort]').forEach(b => b.classList.toggle('active', b.dataset.sort === state.sort));
  }

  function applyFilterAction(key, val, toggleSingle) {
    if (key === 'bga') {
      state.bga = !state.bga;
    } else if (key === 'mode' || key === 'mech' || key === 'players') {
      const set = key === 'mode' ? state.modes : (key === 'mech' ? state.mechs : state.players);
      if (val === 'all') set.clear();
      else if (set.has(val)) set.delete(val);
      else set.add(val);
    } else {
      state[key] = (toggleSingle && state[key] === val) ? 'all' : val;
    }
    syncChips();
    render();
  }

  function render() {
    const bestLbl = bestChk.closest('.bg-best-only');
    if (bestLbl) bestLbl.classList.toggle('disabled', state.players.size === 0);
    const emptyRow = tbody.querySelector('.bg-empty-row');
    if (emptyRow) emptyRow.remove();

    let visible = items.filter(it => {
      if (state.style !== 'all' && it.style !== state.style) return false;
      for (const md of state.modes) {
        if (!it.modes.includes(md)) return false;
      }
      for (const m of state.mechs) {
        if (!it.mechs.includes(m)) return false;
      }
      if (state.tier !== 'all' && it.tier !== state.tier) return false;
      if (state.bga && !it.hasBga) return false;
      if (it.bgg < state.bMin - 1e-6 || it.bgg > state.bMax + 1e-6) return false;
      if (it.weight < state.wMin - 1e-6 || it.weight > state.wMax + 1e-6) return false;
      if (state.players.size > 0) {
        const pool = state.bestOnly ? it.bestNums : it.allNums;
        for (const p of state.players) {
          if (!matchOnePlayer(pool, p)) return false;
        }
      }
      return true;
    });
    
    if (state.sort === 'weight-asc') visible.sort((a, b) => a.weight - b.weight || a.idx - b.idx);
    else if (state.sort === 'weight-desc') visible.sort((a, b) => b.weight - a.weight || a.idx - b.idx);
    else if (state.sort === 'bgg-asc') visible.sort((a, b) => a.bgg - b.bgg || a.idx - b.idx);
    else if (state.sort === 'bgg-desc') visible.sort((a, b) => b.bgg - a.bgg || a.idx - b.idx);
    else visible.sort((a, b) => a.idx - b.idx);
    
    const visSet = new Set(visible.map(v => v.tr));
    const hasCatFilter = state.style !== 'all' || state.modes.size > 0;
    const hasMechFilter = state.mechs.size > 0;
    items.forEach(it => {
      const show = visSet.has(it.tr);
      it.tr.style.display = show ? '' : 'none';
      if (show) {
        it.tr.querySelectorAll('[data-f="tier"]').forEach(el => el.classList.toggle('matched', state.tier === el.dataset.v));
        const tagWrap = it.tr.querySelector('.bg-tag-wrap');
        if (tagWrap) tagWrap.classList.toggle('has-filter', hasCatFilter);
        const mechWrap = it.tr.querySelector('.bg-mech-wrap');
        if (mechWrap) mechWrap.classList.toggle('has-filter', hasMechFilter);
        it.tr.querySelectorAll('[data-f="style"]').forEach(el => el.classList.toggle('matched', state.style === el.dataset.v));
        it.tr.querySelectorAll('[data-f="mode"]').forEach(el => el.classList.toggle('matched', state.modes.has(el.dataset.v)));
        it.tr.querySelectorAll('[data-f="mech"]').forEach(el => el.classList.toggle('matched', state.mechs.has(el.dataset.v)));
        it.tr.querySelectorAll('[data-f="players"]').forEach(el => el.classList.toggle('matched', state.players.has(el.dataset.v)));
      }
    });
    visible.forEach(it => tbody.appendChild(it.tr));
    
    if (visible.length === 0) {
      const tr = document.createElement('tr');
      tr.className = 'bg-empty-row';
      tr.innerHTML = '<td colspan="8">没有符合当前筛选条件的桌游，可点击右侧「重置」查看全部。</td>';
      tbody.appendChild(tr);
    }
    countEl.textContent = '显示 ' + visible.length + ' / ' + total + ' 款';
  }

  box.addEventListener('click', (e) => {
    const btn = e.target.closest('button');
    if (!btn) return;
    if (btn.id === 'bg-reset-btn') {
      state.style = 'all'; state.modes.clear(); state.mechs.clear();
      state.tier = 'all'; state.bMin = BMIN_DEF; state.bMax = BMAX_DEF; state.wMin = WMIN_DEF; state.wMax = WMAX_DEF;
      state.players.clear(); state.bestOnly = false; state.bga = false; state.sort = 'default';
      bestChk.checked = false;
      bMinEl.value = BMIN_DEF.toFixed(1);
      bMaxEl.value = BMAX_DEF.toFixed(1);
      wMinEl.value = WMIN_DEF.toFixed(1);
      wMaxEl.value = WMAX_DEF.toFixed(1);
      syncChips();
      render();
      return;
    }
    if (btn.dataset.f) {
      applyFilterAction(btn.dataset.f, btn.dataset.v, false);
      return;
    }
    if (btn.dataset.sort) {
      state.sort = btn.dataset.sort;
      syncChips();
      render();
    }
  });

  tbody.addEventListener('click', (e) => {
    const tag = e.target.closest('[data-f]');
    if (!tag) return;
    applyFilterAction(tag.dataset.f, tag.dataset.v, true);
  });

  bestChk.addEventListener('change', () => {
    state.bestOnly = bestChk.checked;
    render();
  });

  function onRangeInput() {
    const bMin = parseFloat(bMinEl.value), bMax = parseFloat(bMaxEl.value);
    const wMin = parseFloat(wMinEl.value), wMax = parseFloat(wMaxEl.value);
    state.bMin = Number.isFinite(bMin) ? bMin : -Infinity;
    state.bMax = Number.isFinite(bMax) ? bMax : Infinity;
    state.wMin = Number.isFinite(wMin) ? wMin : -Infinity;
    state.wMax = Number.isFinite(wMax) ? wMax : Infinity;
    render();
  }
  bMinEl.addEventListener('input', onRangeInput);
  bMaxEl.addEventListener('input', onRangeInput);
  wMinEl.addEventListener('input', onRangeInput);
  wMaxEl.addEventListener('input', onRangeInput);

  render();
})();
</script>


## 重塑火星 Terraforming Mars

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Board-Game-Heavy-Strategy/terraforming-mars-1.jpg)

《重塑火星》是 BGG 前十的桌游，代入感很强。玩家们各自扮演一个公司，以卡牌构筑的方式不断改造火星并获取相应的分数，最终让火星的温度、氧气浓度和水分三个全球参数都达到宜居的要求，从而结束游戏。

做为德式中策桌游，重塑火星的规则很清晰，玩起来很休闲。在我看来其至少具有以下优点：

1.  卡牌紧扣重塑火星的主题，代入感强，设计精美，效果和背景的拟合度很高。
2.  流派众多，不同的流派都可能获得胜利，比如收入流、绿化流、科技流、自动机流、钛金属流等。
3.  玩家在每个时代跳过前，每回合可选择一动或两动，增加了操作空间（两动抢资源或一动拖回合）。
4.  卡牌构筑之余仍需规划地盘、抢夺里程碑、投资奖励，存在很合适的玩家交互性。
5.  拥有序幕、金星、殖民地等优秀的扩展，精美的板块模型和不同地图（感谢金主何柱），重开率高。

在线下游玩中，重塑火星对于非专业玩家（或是说休闲玩家）来说会有一些缺点：

+ 很多卡牌存在扣分效果（可能是为了加强互动性），经常会导致某两方进行互干操作。
+ 火星很难动态估计彼此的分数，后期经常会出现没人愿意花钱提升温度或水，导致迟迟无法结束游戏。

在实际游玩时，可以考虑加入金星扩里提出的新机制，每个时代由先手玩家强制推动一格全球参数。

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Board-Game-Heavy-Strategy/terraforming-mars-2.jpg)

《重塑火星》是 [BGA 热门桌游](https://boardgamearena.com/gamepanel?game=terraformingmars)，我有段时间沉迷于在上面玩单人火星。线上单人模式完全解决了以上两个缺点，无论是移动端还是 PC 端，想玩就玩想停就停，一把半小时左右。单人模式的规则有变化，要求在固定的 $14$ 回合内提满全球参数，如果使用序幕扩展则需提前到 $12$ 回合。从多人模式切换到单人模式的时候会很不适应，原来那些终局计分的强卡已经没用了，反而是产水行动卡、电产氧气卡、太空事件卡等成了热门卡。玩久了我能很稳地在 $12$ 回合提满全球参数（要是天崩开局那就刷新吧），如果开局或中期顺的话能控制在 $10$ 回合以内。本以为这是单人模式的极限，直到我某天深夜刷出了 $9$ 回合！绿化公司、标准科技卡、产水行动卡，可遇而不可求。

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Board-Game-Heavy-Strategy/terraforming-mars-3.jpg)

除了 BGA 外，《重塑火星》还有 steam 版和 [网页版](https://terraforming-mars.herokuapp.com/)。网页版上扩展更新即时，很多玩家反映比 BGA 上体验好。

## 盖亚计划·失落的舰队 Gaia Project: The Lost Fleet

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Board-Game-Heavy-Strategy/the-lost-feet-1.jpg)

我之所以把《失落的舰队》扩展单独拿出来讲，**因为我觉得它相比基础版的《盖亚计划》更上一层楼**。

这个扩展增加了圆巨星和小行星两种行星，并增加了以此作为初始基地的两个面板（$4$ 个种族）。和基础里普遍拥有 $1$ 个初始基地（除异空族 $3$ 个和蜂人 $1$ 个）、一定拥有母星的种族相比，拓展提供的种族变得更加灵活：他们都只有 $1$ 个初始基地，而且没有母星（初始选择一个圆巨星或小行星）。

引入新地形和新种族是很多扩展都会做到的事，而《失落的舰队》做得更多更出色：

1. 引入了四艘神秘的科技飞船，提供了比公共面板更加强大的能力。同样每个格子在每个时代只能被盖住一次，而且每个人最多只能上玩家数量 $-1$ 的飞船，如何避开人流选择适合自己种族的飞船至关重要。
2. 引入了 $1 \times 1$ 和 $1 \times 3$ 的地形片，能够完美插入在原来 $3 \times 3$ 的版图里，且做到星球之间的距离平衡。
3. 针对基础版盖亚轨太弱的问题，引入了“快速盖亚”和“扔掉盖亚机上小行星”的新机制。
4. 为了更好地适配新机制，增加（或部分替换）了推进版、科技片、终局任务等 token，丰富了可玩性。
5. 针对基础版魔力豆剩余的现象，在反叛号飞船上引入了“爆豆换取圣器”的玩法。很多圣器都会带来额外的任务分数，使得后期玩家之间的争抢和博弈更加复杂；有些圣器甚至会提供强大的收入，前期就得勾心斗角。

在新机制加持下，基础版的三巨头伊塔星人、地球、蜂人变得不再强势。官方对新机制下的强势英雄和弱势英雄分别做了削弱（如利爪族上飞船后把大魔力豆推至盖亚区）和增强（如格伦星人增加每回合 $+2$ 航距的八角片），使得整个游戏总体变得更加平衡，不同英雄都具有可玩性和争胜能力。而且习惯了这个扩展后，很难再回到基础版了——量子方块换科技片更加困难、提升航距只能硬爬航距轨，种种弊端会让前期玩得非常不爽。

引入《失落的舰队》扩展后，分数超过 $200$ 不是奢望。目前 BGA 的《盖亚计划》中也已经引入了该扩展。

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Board-Game-Heavy-Strategy/the-lost-feet-2.jpg)

## 工业革命·伯明翰 Brass Birmingham

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Board-Game-Heavy-Strategy/birmingham-1.jpg)

《伯明翰》是**当前 BGG 总榜第一**的桌游。虽然是标准的德式重策，行动清晰、收纳容易，大大提高了重开性。

伯明翰总共分为运河时代和铁路时代两个阶段，连接件分别是工业革命标志性的 **船** 和 **铁路**，极具时代感。铁路时代的连接件在价格从 $3$ 变贵到 $5$ 的基础上还会额外消耗一个煤，符合设定且增加了后期的策略感。注意伯明翰存在 **半开** 的教学局，即仅保留运河时代并修改计分规则：手上的钱计分，二级及以上的建筑算双倍分等。当我们玩过一把教学局再步入正式的局后发现，教学局的计分规则其实是在引导我们为铁路时代做准备。

尽管伯明翰的初始个人版面和全局地理版面都是固定的，可玩的套路和变化却很多，让我百玩不厌。

再写一段带“剧透”的感受，我们玩伯明翰的总体迭代如下：

1. 开局造煤厂起手，各区块煤多了就在附近造铁厂。把着连向贸易区的城市但暂不连船，可以将贸易区的酒桶随时占为己用。两个阶段要不狂造建筑，打出一动多卖的帅气操作；要不到处造船/铁路那份。
2. 适当研发，适当贷款，造高质量建筑卖钱。多造酒桶“无私公用“，因为酒桶性价比更高。
3. 看了世界大赛开局后：开局不造煤厂，改为研发、贷款、路铁。**几乎不造不连通市场的煤场。**
4. 每局一般总有一个人（但也不超过一个人）玩棉花流，运河时代逐渐能造出高级别棉花厂。
5. 逐渐提高酒桶的地位，运河时代会抢（即使用不掉）的酒桶位。德比酒桶战略优先级很高。
6. 开局第一回合趋于固定，四号位相对弱势。**铁路时代会造不连通市场的煤场**，紧接着修路。
7. 铁酒流统治天下，运河时代建钢铁厂快的胜率很高，棉花流式微（即使只有一个人玩也非常难赢）。

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Board-Game-Heavy-Strategy/birmingham-2.jpg)

## 葡萄酒庄园·精华版 Viticulture Essential Edition

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Board-Game-Heavy-Strategy/viticulture.jpg)

《葡萄酒庄园》在本文显得格格不入——它是非常休闲的德式中策，玩家要扮演葡萄酒大户，一条龙地体验播种葡萄、收获葡萄、酿酒、卖酒全过程。这种身临其境的代入感和带来神秘性的各类卡牌，让我爱不释手。

我们按照 [莫雷尔的推荐](https://www.bilibili.com/video/BV1dQ4y1t7Hy/)，早早地在基础版上加入了《莱茵河谷的访客》和《托斯卡纳扩展》：前者为了解决访客卡牌随机性过大的问题，用一组更平衡的卡牌替换；后者极大地丰富了游戏内容，例如扩展主板图（把主要工放环节从夏冬两季的拓展成春夏秋冬四季）、增加了代表区控的星星模组、增加了特殊的工人和设施模组。

虽然游戏的分值不大，得分手段倒是设计得非常多样：你可以做一位踏踏实实的酿酒者，从造葡萄藤架到造酒窖一个不落，完整地种植葡萄、酿酒来完成订单获得分数；你也可以做一位投机取巧的商人，通过开放酿酒室或风车来刷分，或借助访客卡牌来灵活地调整自己的产业。我喜欢这种需要钻营但又不算厚重复杂的算分机制。

## 看板·电动汽车 Kanban-EV

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Board-Game-Heavy-Strategy/kanban-ev.jpg)

《看板·电动汽车》是拉塞达设计的标准德式重策。玩家扮演汽车厂的轮岗实习生，在设计、物流、装配、研发等部门之间流转：先从设计部拿到图纸，再去物流部寻找对应的零件，把零件送进装配线造出汽车，最后将车开上测试赛道、用图纸完成升级。单独看每个部门都只是一次普通的工放，串起来却真的像一条汽车生产线，主题和资源转换贴合得相当漂亮。**我认为最有趣的设定是主管 Sandra**：她会按照固定路线巡视工厂、开会并考核员工，倒数第一名的玩家会获得高额惩罚。所以玩家既要完成培训目标，也要下意识地观察自己是不是落在了全场最后。

《看板·电动汽车》总是给我带来一种奇怪的割裂感：一方面其板件精美、情境有趣，工放格子数量不多，核心循环玩起来很流畅，玩家之间的对抗贯穿了工位、优秀图纸、各岗位绩效奖励、测试赛道汽车乃至会议高价值得分牌；另一方面其规则细节比较琐碎，token 数量多，重度非常高。

这个桌游让我了解到，Kanban 是一个标准的英文单词，对应于日语里的“看板”，特指在精益/敏捷生产中使用的一种可视化的工作流程管理工具和方法，由日本丰田公司在 20 世纪 40 年代创造并被英语吸收。

## 沙丘帝国·起义 Dune Imperium Uprising

**主要特征**：多人竞争（支持两队各三人的组队模式）；卡牌构筑，工放；冲突激烈，适合高端局。

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Board-Game-Heavy-Strategy/dune-imperium-uprising-1.jpg)

《沙丘帝国·起义》虽然名字像扩展，实际上是一盒可以独立游玩的续作，并支持原版扩展《伊克斯崛起》、《不朽之躯》。它保留了基础版卡牌构筑/工人放置/冲突竞标特色，并引入了更灵活的机制：

1. 新增间谍，派驻观察哨后可以借用已被对手占据的相邻工位，缓解了关键工位的争夺。
2. 战斗系统的革新。取得弗雷曼人的信任并解锁沙虫后，沙虫不仅提供夸张的战力，还能成倍获取冲突奖励。
3. 新增合约任务卡，完成指定工位行动可获得额外奖励。

这些变化没有降低《沙丘帝国》的随机性。冲突牌的顺序、公共牌列和阴谋牌依旧可能改变一局游戏，甚至在最后一轮制造“神抽翻盘”。但它给玩家增加了足够多的铺垫手段，需要更灵活地藏兵、埋间谍、争阵营影响力。

我还很喜欢游戏提供的 3V3 对抗模式（使其能出现在六人局），规模和气氛都很符合《沙丘》的阵营战争。

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Board-Game-Heavy-Strategy/dune-imperium-uprising-2.jpg)

## 沙丘帝国 Dune Imperium

**主要特征**：多人竞争；卡牌构筑，工放；规则顺滑，推新较友好。

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Board-Game-Heavy-Strategy/dune-imperium-1.jpg)

《沙丘帝国》是标准的卡牌构筑+工人放置类桌游。无论是版图、种族、卡牌还是资源设计，都能让《沙丘》爱好者身临其境地体验这场浪漫的宇宙战争。打出的每张牌既提供特使图标、决定你的特使能落在版图哪个工位，又在结算阶段展示时提供说服力用于买牌、提供武力值参与本轮冲突——一张牌两种用途，取舍贯穿始终。香料、水、索拉里（金钱）三种资源环环相扣，而四大家族能提供强力的工位和爬轨后稳定的分数来源。

《沙丘帝国》的分数粒度很大，某一轮存在某人得分 $>10$ 即宣告游戏结束。与后来的《沙丘帝国·起义》相比，基础版节奏更温和、冲突权重更低，自然上手门槛更低一些。基础版也存在一些问题：

- 公共牌列缺少主动刷新手段，偶尔会被几张无人想买的牌堵住；
- 阴谋牌强弱差距非常大，有些对于当前局面可能根本没用，有些完成任务后能给终局多加一分或是两分；
- 战斗本身相对枯燥，就是一味地堆兵力，关键战役前的关键工位（如宇航工会的远航机）非常卡。

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Board-Game-Heavy-Strategy/dune-imperium-2.jpg)

## 方舟动物园 Ark Nova

**主要特征**：多人竞争；资源运营，拼图，卡牌打出；推新门槛高，重开性高。

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Board-Game-Heavy-Strategy/ark-nova-1.jpg)

《方舟动物园》是近几年最成功的重策之一，我觉得它迷人的地方是拥有以下机制：

- 玩家经营一家现代动物园，通过建造围栏、引进动物、与大学和合作动物园建立关系来提升吸引力，同时资助保育计划。整体逻辑看着和《重塑火星》很像，有一个巨大的卡池，同样要围绕图标和标签搭建自己的引擎。当你在你专属的动物园里建筑拼得差不多了，入住了各类大大小小的动物后，成就感还是非常强的。
- 五种行动的打出机制设计得很有意思。每个人面前只有五张行动卡，分别负责拿牌、建造、引进动物、执行协会行动和打出赞助人。它们排在 $1$ 到 $5$ 号槽位，所在位置就是行动强度；用掉一张后，它会退回最左边（变为最弱），其他牌依次变强。这套机制把“现在想做什么”和“现在适合做什么”故意拆开了。
- 双轨计分和终局判定很有趣。魅力轨从一端往上爬，保护分从另一端往回走，两枚标记交会后触发终局，两者分数之和即为最终得分。魅力轨和《重塑火星》一样会带来收入，是前中期必要的赚经济的；前期看似亏本的保育行动，既缩短终局距离，也会解锁收入、协会工人和行动卡升级，是另一种发动机。
- 多种多样的动物园地图、不同的流派、充足的卡牌，让这个游戏的重开性变得很强。

《方舟动物园》的缺点也很真实。卡牌数量庞大，新手还不认识牌库时很难规划；有些能力涉及大量图标和结算顺序，四人局的等待时间尤其明显；玩家间直接互动不多（各自填自己的版图打自己的卡牌 combo），交互主要是在抢公共卡、协会位置和保护项目，超过两人游玩时局面就会非常混沌。

《方舟动物园》已经成为了 BGA 上的常青树，因为后者帮忙处理了繁琐结算，也让查牌和复盘方便很多。

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Board-Game-Heavy-Strategy/ark-nova-2.jpg)

## SETI: 地外文明 SETI: Search for Extraterrestrial Intelligence

**主要特征**：多人竞争；资源运营，卡牌打出；代入感拉满，一局时间较长。

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Board-Game-Heavy-Strategy/seti-1.jpg)

《地外文明》是继《方舟动物园》/《伯明翰》/《重塑火星》/《盖亚计划》后，这两年里唯一的高热度、高重开性的桌游。SETI 是“搜寻地外文明计划”的缩写。玩家不是建立一个横跨银河的帝国，而是经营当代的科研机构：发射探测器探索太阳系、用射电望远镜扫描遥远星空、分析数据，最终尝试从海量噪声里找出外星生命存在的证据。

《地外文明》整个游戏流程符合科学探索的过程，玩起来非常有代入感：

- 桌面中央的多层太阳系版图会不断旋转，地球、火星和其他天体的相对位置随之变化。探测器离开地球后，每移动一步都要花能量；如果错过一次便宜的窗口，下一轮目标行星可能已经转到太阳另一侧。到底让探测器进入行星轨道收集长期收益，还是直接登陆拿一次性奖励，是这条路线最常见的分叉。
- 另一条扫描路线则把信号标记投进不同扇区，通过区多数获得数据和分数，也会逼玩家观察对手把望远镜瞄向哪里。数据本身不能直接得分，还要送进计算机处理，逐格转化为真正的发现。
- 当全桌积累足够线索后，对应的外星版块（每局会随机两个）翻开并带来一套新的行动与计分方式。
- 两百余张卡牌全部取材自真实的航天工程与天文发现。卡牌的双用性带来微操上限：同一张牌既可以当资源支付，也可以打进自己面前形成科技效果或完成任务，所以为了凑一次发射可能会弃掉很喜欢的项目。

我总共只开过一把，因此没法形成客观的评价。体感上后半局用时会明显变长：公共目标和扫描区控虽然提供互动，大部分引擎仍然是各自运转；卡牌连锁多起来以后，每个人都要在自己的回合计算很久，四人局尤甚。

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Board-Game-Heavy-Strategy/seti-2.jpg)

除了线下开桌，目前也可以在中文网页版开源项目 [聆星计划（STELLAR ECHO）](https://bg.ender-wiggin.com:8443/) 中在线游玩《SETI》（支持基础版与《太空机构》扩展，提供自动规则结算、单人 AI 与多人联机；如需注册激活码也可参考 [桌游在线 BoardOL](https://boardol.com/games/seti/) 的入口说明）。

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Board-Game-Heavy-Strategy/seti-3.jpg)

## 灵迹岛 Spirit Island

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Board-Game-Heavy-Strategy/spirit-island-1.jpg)

灵迹岛是一款披着美式背景的偏德式合作游戏。每个人会扮演一个具有专属技能和成长性的精灵，在灵迹岛中的土著——达昂人的协助下，对抗从海边漂流而来、尝试在岛上建出村庄和城镇的探索者。

灵迹岛能很灵活地适配不同玩家人数，只需要把等同于人数的地图拼装在一起并新增一些 token（如初始污染物）即可。灵迹岛的一大爽点和重开性就是种类繁复的精灵和他们彼此之间的配合。初始版图、精灵组合、初始手牌为整局游戏带来确定性的目标，而敬畏牌、探索牌、新法术牌和事件牌会带来有趣的随机性。

曾经的我只喜欢快速法术，例如火鸟这种猛猛推、猛猛给 buff 的角色；在接触了大量新精灵、新技能后，慢慢适应了慢速法术的节奏（大部分精灵的伤害型天赋法术都是慢速法术），学会了动态应对下一阶段入侵者。

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Board-Game-Heavy-Strategy/spirit-island-2.jpg)

如果你正在找寻强度高的或好玩的精灵，可以参考贴吧老哥搬运自 Red 大神的 [千把见解](https://tiebac.baidu.com/p/8941449004)。

我认为线下灵迹岛的主要缺点是：容易忽视某些牌和精灵的施法限制导致村规，超过三人游戏时互动性不佳。

灵迹岛的电子版包括手机版（安卓/IOS）和 steam 版。我目前沉迷于后者的 solo，完美解决上述两个问题。

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Board-Game-Heavy-Strategy/spirit-island-3.jpg)

## 盖亚计划 Gaia Project

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Board-Game-Heavy-Strategy/gaia-project-1.jpg)

《盖亚计划》是神秘大地系列桌游，保留了经典的转魔力机制和地形改造度，把主题拓展为宇宙旅行和星球改造。作为重度 $>4$ 的桌游，《盖亚计划》没有卡牌，没有任何随机性（当然多人局存在操作的混沌性），强调资源的高效转换——因此新手入门时会非常非常卡，而玩熟练后前期就能把资源转得非常爽。

《盖亚计划》属于重度很高但规则很清晰的重策，种族面板和公共版图上各个标记图案清晰、格式统一，存在歧义的细节很少。整个游戏的 token 数量较多但分类清晰，set up 时间在重策里算是偏短的，配合良好的收纳盒能做到事半功倍。在统一的框架下引入不同的种族，有效地增加了游戏的趣味性和重开性：共有 $7$ 种母星 $14$ 个种族（每两个种族共享种族面板和同一颗母星），每个种族都有自己独特的被动和要塞能力。游戏总共分为六个时代，每个时代先跳过的玩家在下一时代先动，第一回合先行动的后选回合推进版——我觉得是很公平的设计。

由于本游戏对精算的要求很高，普通人和高手之间的差距会被拉大，只推荐势均力敌的搭子之间游玩。目前 BGA 上提供 [基础版本的《盖亚计划》](https://boardgamearena.com/gamepanel?game=gaiaproject)，但体验上不如《方舟动物园》那么丝滑（无法进行完整一个行动的撤回）。

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Board-Game-Heavy-Strategy/gaia-project-2.jpg)

## 工业革命·兰开夏 Brass: Lancashire

**主要特征**：多人竞争；资源运营，路铁网络；经济更紧绷，适合老手局。

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Board-Game-Heavy-Strategy/brass-lancashire-1.jpg)

《兰开夏》是《工业革命·伯明翰》的原版前身，运河与铁路两个时代的骨架完全一致。玩家通过城市牌或产业牌建造煤矿、铁厂、棉纺厂、港口和造船厂，其中港口和酒桶类似可以提供货物卖出，同时兼有市场的功能。海外市场卖出收益是严格递减的，每次卖出行为还会有带随机性的抽签（一次不走运的翻片甚至会提前关门出售失败），这里面的博弈别有一番味道。而造船厂位置少、研发成本高，却能给出非常夸张的分数。

和《伯明翰》相比，我对两者的感受大致是：

1. 《兰开夏》的产业种类更少，战略方向反而更直接。地图上值得争的路线和港口会更明确。
2. 遥远市场带来了一点《伯明翰》没有的运气，但什么时候冒险、是否先借别人的港口，是可以博弈的决定。
3. 《兰开夏》的煤铁资源会更紧缺，更要求对资源的把控和精算，即对新人的友好度差一些。

毫无疑问续作《伯明翰》综合来说更具可玩性，我们有段时间常常和《伯明翰》间隔着玩来换换花样。

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Board-Game-Heavy-Strategy/brass-lancashire-2.jpg)

## 勃艮第城堡 The Castles of Burgundy

**主要特征**：多人竞争；骰子，拼图；规则轻快，推新友好。

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Board-Game-Heavy-Strategy/castles-of-burgundy-1.jpg)

《勃艮第城堡》是罕见的用骰子驱动的中策。玩家每轮掷两颗骰子并驱动一切行动：可以从同点数仓库拿走六边形板块、把板块放进庄园里同点数的空格、出售一组对应点数的货物。两颗骰子而非一颗，和《重塑火星》、《伯明翰》一样带来更强的联动策略性。骰子点数的随机性太大？引入了工人这种资源，闲置的骰子可以换取两名工人，而每花费一名工人就能把骰点上下调整一位。游戏本质玩法和《方舟动物园》很像：每个人拼自己的庄园，解锁建筑带来的不同的功能和 combo；大家的互动就是抢公共区的建筑和货物，即互动性一直存在但相对温和。

《勃艮第城堡》存在很多地图扩展，其中就有 2V2 的变体，双人连续顺位的联动带来了另一种可能性。

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Board-Game-Heavy-Strategy/castles-of-burgundy-2.jpg)

## 大西部之路：新西兰 Great Western Trail: New Zealand

**主要特征**：多人竞争；卡牌管理，环线运输；大西部三部曲最重、流派最丰富的一作。

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Board-Game-Heavy-Strategy/gwt-new-zealand.jpg)

《大西部之路：新西兰》是 Alexander Pfister 设计的“大西部三部曲”收官之作（$2023$ 年）。游戏延续了原版“沿环线推进、管理牌组、终点出货”的核心循环，但将舞台迁至 $19$ 世纪的新西兰牧羊业，并加入了大量拓展机制：原本单一的卖牛被拆分为 **羊群手牌管理 + 剪羊毛（直接按牌面羊毛值套现而不弃牌）** 双轨收益，新增 **剪毛工** 作为第四类员工；铁路系统升级为 **双轨海运航线**，船只可驶往远洋港口甚至开辟外海岛屿航道；此外还引入了功能丰富的 **奖励牌库构筑**、先驱板块以及更立体的金币/分数转化。

BGG 社区普遍将《新西兰》视作大西部三部曲中机制最丰满、重度最高（接近 $4.0$）也最具策略自由度的一作（评分高于原版与《阿根廷》），海运、剪毛、牌库构筑与私人建筑多线交织，耐玩度极高；相应的，它的规则体量、图标密度与单局耗时也同步拉升，更适合已熟悉原版节奏的重策玩家。

## 大西部之路 Great Western Trail

**主要特征**：多人竞争；卡牌管理，环线运输；路线流派多，一局时间较长。

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Board-Game-Heavy-Strategy/great-western-trail-1.jpg)

《大西部之路》需要玩家各自赶着牛群沿路线前进，沿途选择不同建筑进行修建、买牛、招募员工等行动，抵达堪萨斯城后会根据牛群的总价值（手牌）决定本次卖价，并根据卖价选择把货物送到远处的城市。结算完以后从起点重新出发运牛，路线也已经因为大家新建的建筑而发生变化。

牛群的手牌管理是这个游戏里最直观的需要控制和优化的点。根据规则，出售时只按手牌中**不同牛种**的面值之和计价（重复的同种牛不能叠加）。初始牌组里塞满低价值牛，买入高价牛并不保证终点能抽到，还要利用沿途行动不断过牌、淘汰弱牛，尽量让高价值的异种牛同时到手。员工则决定长期方向：

- **牛仔**：降低买牛成本、扩大牛市选择，走纯手牌高质量运牛路线；
- **工匠**：在环线沿途修建高等级私人建筑，靠收过路费和强力私有工位得分；
- **工程师**：推动火车沿铁路前进，升级车站并解锁远方高分城市的送货资格。

三条路都能得分，却不能真的各做一点。最舒服的局往往是围绕其中一条建立主轴，再雇少量其他员工补足短板。对手建在路上的建筑又会改变其他人的移动路线：有些位置要交过路费，有些位置能提供正缺的行动，有时宁可绕远路清掉灾害，也不愿一路给别人送钱。这种“大家共走一条路，却把路越走越私人化”的互动很有意思。

在 BGG 社区讨论中，《大西部之路》公认 **$3$ 人局体验最均衡**：两人时环线略空，四人局则容易因连续占位改路拉长等待时间；玩熟后三大员工路线的轮廓会趋于明晰，开局招聘市场与建筑配置也会对局势走向产生较大影响。不过整套“赶牛循环”的辨识度与阶段性验收感在重策中独树一帜，BGA 线上版也能省去大量补充市场和移动火车的繁琐杂务。

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Board-Game-Heavy-Strategy/great-western-trail-2.jpg)

## 奋进号：深海 Endeavor: Deep Sea

**主要特征**：多人竞争（支持合作与单人）；区控，轻量工放；场景模块化，推新友好。

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Board-Game-Heavy-Strategy/endeavor-deep-sea-1.jpg)

《奋进号：深海》是经典作品《奋进号》的海洋科考改版，并一举拿下 $2025$ 年德国年度专家级桌游大奖（Kennerspiel des Jahres）。玩家各自率领科考队，从浅海一路向深渊翻开模块化的海洋板块，同时推进声望、团队、声呐、科研四条个人属性轨——属性提升既解锁更强力的队员和潜艇能力，也决定了每轮能够取回并执行的行动圆片数量，形成干净利落的成长引擎。

游戏最大的特色在于内置了 $10$ 个机制与目标各异的场景剧本，而且同一套骨架同时支持竞争、合作与单人三种模式。社区对它的普遍评价非常正面：规则清脆顺滑、set up 轻快、海洋环保题材美术极佳，对中策新手十分友好；相对地，相比重度 $>3.5$ 的硬核德策，它的策略纵深和后期算分爆发感略浅一些，更偏向节奏明快的进阶中策定位。

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Board-Game-Heavy-Strategy/endeavor-deep-sea-2.jpg)

## 大五月花号 Keyflower

**主要特征**：多人竞争；拍卖，工放；互动直接，人数弹性大。

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Board-Game-Heavy-Strategy/keyflower.jpg)

《大五月花号》是 Richard Breese 的代表作，最核心的巧思在于把 **工人放置** 与 **暗标/公开竞拍** 完全绑在同一批资源上：玩家手中的红、黄、蓝（以及稀有的绿）四色米宝既可以派去激活自己或对手村庄里的板块产出资源，也可以推到桌面中央竞拍新的村庄板块。关键约束在于**颜色锁定**——一旦某块板块被放入某种颜色的米宝，本轮后续所有的竞价或使用都必须匹配同一颜色且数量严格递增，使得“卡颜色”成了极具张力的无声攻防。

游戏按春夏秋冬四季推进，冬季还会由玩家秘密挑选计分板块入场拍卖，且从头到尾需要考虑如何将原料沿道路运送到可升级的板块上，策略链条非常紧实。桌游圈公认它是一款跨时代的常青设计，直接互动拉满且 $2 \sim 6$ 人均有不错的适配度（BGA 亦可线上游玩）；常见的槽点则是规则边角细节略显繁琐、图标与美术偏老派，新手第一局容易在“运货”和“卡色”上踩坑。

## 大创造时代 Age of Innovation

**主要特征**：多人竞争；种族选择，资源运营；组合海量，推新门槛高。

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Board-Game-Heavy-Strategy/age-of-innovation-1.jpg)

《大创造时代》是《神秘大地》正统设计师 Helge Ostertag 于 $2023$ 年推出的集大成续作。地形改造、邻居建房蹭魔力、三碗转魔力豆循环与六轮推进等灵魂机制一脉相承，玩过《盖亚计划》的玩家上手毫无违和感。本作最大的突破在于将原本绑死的种族彻底拆解模块化：每局由玩家轮抽组合“地形面板 + 阵营特性 + 宫殿能力”，再配合新增的“书籍”资源与“创新板块”，带来了极高自由度的构筑组合。

在 BGG 和神秘大地玩家社区中，《大创造时代》口碑极高，公认在种族平衡性与局间重开变化上都优于旧版《神秘大地》及无扩《盖亚计划》，且目前已在 BGA 上线。它的门槛同样继承了家族基因：几乎零随机性的硬核精算让水平差距被成倍放大，开局轮抽极其吃熟练度，且实体版的 set up 与信息量比《盖亚计划》更重一筹。

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Board-Game-Heavy-Strategy/age-of-innovation-2.jpg)

## 电力公司 Power Grid

**主要特征**：多人竞争；拍卖，资源运营；经典精算，一局时间较长。

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Board-Game-Heavy-Strategy/power-grid.jpg)

《电力公司》是 Friedemann Friese 于 $2004$ 年推出的经典经济桌游，整套游戏由三大环环相扣的经济系统驱动：

1. **电厂拍卖**：决定玩家未来的发电效率与燃料类型，高效率电厂往往引发激烈的出价博弈；
2. **动态燃料市场**：煤、油、垃圾、核原料按供需阶梯定价，越多人抢同一种燃料价格飙升越快；
3. **城市电网扩张**：修路并抢占城市接入位，最终看终局回合谁能实际为最多城市供电。

本作最被载入桌游设计教科书的机制是 **逆序追赶系统**：每一轮除了决定发电厂起拍顺位外，买燃料和扩电网都按当前领先者排在最后的方式结算，强制领先者为所有资源支付最高溢价，让整局经济咬得很紧。社区普遍将其视为纯经济精算游戏的典范，几乎无随机性、支持 $3 \sim 6$ 人高互动对抗；公认的年代感短板则是美术朴素、终局前几回合容易陷入“按计算器算每一块钱”的漫长精算与纸币找零繁琐。

## 汉萨同盟 Hansa Teutonica

**主要特征**：多人竞争；路网构建，引擎构筑；规则凝练，强交互零随机。

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Board-Game-Heavy-Strategy/hansa-teutonica-1.jpg)

《汉萨同盟》是 Andreas Steding 于 $2009$ 年设计的纯正老派德策名作（$2020$ 年的《大盒版》整合了《不列颠》与《东方》等全部扩展地图，也是目前最常见的版本）。整款游戏没有任何卡牌与骰子，配件精简到几乎只剩木质方块和圆片：玩家轮流在中世纪德意志的城邦商路上放置或移动商人，占满整条商路即可在两端的城市建立商站（争夺城市控制与路网连线得分），或者选择升级个人面板上的五大能力轨——每回合行动数、补货袋容量、钥匙路网倍率、特权颜色与移动书本，构成极度丝滑的行动成长引擎。

本作最封神的设计在于 **正向“顶人”机制**：你可以花费额外代价把对手的木块顶出商路，但被顶走的玩家不仅不会亏，反而能免费获得额外木块并直接落子到相邻商路。这种巧妙的反直觉激励让所有人争先恐后去“挡别人的路”来白嫖行动与资源，全场交互密度拉满却毫无负反馈撕逼感。桌游圈公认它是“用最简规则做出最高交互深度”的教科书级德策，单局控制在 $60 \sim 90$ 分钟且 **$5$ 人局体验封神**；唯一广为流传的槽点便是朴素到近乎枯燥的土黄色中世纪版图美术，以及对偏爱闷头单机发育的玩家不太友好。

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Board-Game-Heavy-Strategy/hansa-teutonica-2.jpg)

## 波多黎各 Puerto Rico

**主要特征**：多人竞争；角色轮选，行动跟随，资源运营；德式经典里程碑，强顺位博弈。

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Board-Game-Heavy-Strategy/puerto-rico.jpg)

《波多黎各》是 Andreas Seyfarth 于 $2002$ 年推出的德式桌游里程碑，曾长期雄踞 BGG 总榜第一。它的核心机制优雅而极具辨识度——**角色轮选与全场跟随**：每轮玩家轮流从公共区挑选一张尚未被选过的角色卡（拓荒者、市长、建筑师、工匠、商人、船长、淘金者），选卡者不仅能触发全场所有人依次执行的对应阶段，还能独享该角色的特权加值；未被选中的角色卡则会在回合末叠加一枚金币，吸引下一轮有人出手。玩家借此在个人版图上开垦种植园、兴建功能建筑、生产五种作物，并通过市场卖钱或装船运往旧大陆刷取胜利点（近年来 Awaken Realms 也推出了配图右侧所示的豪华特别版）。

桌游圈普遍将《波多黎各》视作现代“行动跟随”机制（如《银河竞逐》《圣胡安》）的开山鼻祖：整局几乎没有骰子或抽牌的随机干扰，所有胜负都浓缩在卡位、抢船、控货与顺位衔接的精算里，且可在 BGA 随时线上开局。它最公认的短板则是**强上下家依赖与背板定式**——如果上家不按常理出牌，极容易白白送给下家巨大红利，对熟手与新手混搭局不够友好。

## 历史巨轮 Through the Ages: A Story of Civilization

**主要特征**：多人竞争；卡牌管理，文明构建；重度极高，一局时间很长。

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Board-Game-Heavy-Strategy/through-the-ages.jpg)

《历史巨轮》是 Vlaada Chvátil 打造的纯卡牌文明史诗（注：$2015$ 年修订版 *A New Story of Civilization* 对卡牌平衡与军事系统做了大幅优化，目前多指该版本）。整款游戏没有实体地图，科技、政体、奇迹、领袖、殖民地与军事单位全部浓缩在一条滑动的公共牌列中——牌列越靠左拿取所需内政点数越少，逼迫玩家在“高价抢核心卡”与“等它滑落捡漏”之间反复拉扯。内政端需要精密平衡粮食、矿产、科技、笑脸与产能闲置带来的腐败；军事端则像一把悬在头顶的达摩克利斯之剑，防线过弱随时会遭到侵略与战争牌的毁灭性打击。

桌游圈长期将《历史巨轮》奉为无版图文明桌游的巅峰之作，系统纵深与历史代入感无可挑剔。同时它也是公认最吃线上平台的游戏之一：线下实体版 token 推进极易出错、$4$ 人局动辄耗时 $4 \sim 5$ 小时且掉线/落后方极易在军事压制下“坐牢”，因此大量老玩家更推荐在 BGA 或官方电子版（Steam / 移动端）上进行异步或快速对局。

## 卓越的洛伦佐 Lorenzo il Magnifico

**主要特征**：多人竞争；骰子工放，引擎构筑；节奏紧凑，适合高端局。

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Board-Game-Heavy-Strategy/lorenzo-il-magnifico.jpg)

《卓越的洛伦佐》是意大利德策流派的代表作，以文艺复兴时期的佛罗伦萨为背景。每轮公共掷出黑、白、橙三颗骰子，决定所有玩家对应三名家族成员本轮的行动强度（另有免受点数影响的中立工人），随后将其派往四座高塔拿取领地、建筑、人物、事业四类发展卡，或启动生产与收获引擎。每两个回合还会迎来一次教廷审查，信仰轨不达标的玩家将吃下伴随整局的逐出教会惩罚。

本作公认的亮点在于把“共享骰子工放 + 卡牌引擎滚雪球”压进了紧凑的 $6$ 轮框架里：因为三颗骰子全桌共享，所有人在低点轮里同等受苦，极大弱化了个人骰运不公，而仆从资源又能随时垫高点数，算路非常紧绷。社区常见的评价也指出它美术与题材略显干涩，互动以抢塔卡位和加税为主，加入《文艺复兴家族》扩展后引入的非对称领袖能力能显著提升重开性；BGA 上也有成熟的线上版本。

## 天堂与美酒 Heaven & Ale

**主要特征**：多人竞争；拼图，资源运营；短小精悍，适合中场换脑。

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Board-Game-Heavy-Strategy/heaven-and-ale-1.jpg)

《天堂与美酒》是 Michael Kiesling 与 Andreas Schmidt 联合设计的修道院酿酒中策。游戏最核心的驱动是一条 **不可回头的单向圆形轨道**：每轮玩家可以向前移动任意步数，停在哪格就购买哪格的资源板块或僧侣，但跳过的位置本轮再也无法回头，如何在“慢慢捡便宜”与“大跨步抢关键位”之间拿捏极富纠结感。买到的板块需拼入自家园圃的向阳面（花双倍钱但能产酿酒原料）或背阴面（便宜但只产金币），并在路过圆盘时结算对应资源，同步推高酿酒师等级。

社区对《天堂与美酒》的普遍印象是“小体量、大紧绷”：一局只需 $60 \sim 90$ 分钟，却有着极其苛刻的金钱经济和乘法型终局计分公式——酿酒师等级决定了原料能转化的上限，两者短板效应极强，新手第一局非常容易因为缺钱或算错比例而崩盘，因此口碑呈现“越熟越有味”的典型德策曲线。

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Board-Game-Heavy-Strategy/heaven-and-ale-2.jpg)

## 时空乱序 Anachrony

**主要特征**：多人竞争；工放，资源运营；重度偏高，适合高端局。

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Board-Game-Heavy-Strategy/anachrony.jpg)

《时空乱序》是 Mindclash Games 的成名重策，由 Dávid Turczi 主导设计。游戏以末世时间旅行为主题，底子是非常扎实的工人放置与资源置换——工人需要穿着消耗能量的动力外骨骼才能进入危险的首都工位，且四类工种（科学家、工程师、管理员、天才）在不同岗位上各有专精。最具辨识度的机制是 **时空借贷**：玩家可以在时代初直接向“未来的自己”借取资源或外骨骼救急，但后续必须修建时间机器把债务还清，否则不断累积的时空悖论会招来占据建筑槽的异象扣分。游戏中期还会触发小行星撞击事件，直接改变首都版图结构并开启撤离倒计时。

在重策社区中，《时空乱序》公认做到了顶级的科幻主题融合与机制严谨度，丰富的模块化扩展（如基础盒自带的《末日模块》与大型扩展《时间裂隙》）以及 BGA 线上版都大幅拓展了寿命。它的主要短板同样典型：实体版收纳与 set up 体量庞大（尤其是配齐外骨骼模型后），规则细节偏多，且基础版下部分路线（如部分超级建筑与阵营）强弱存在一定讨论空间。


## 阿纳克遗迹 Lost Ruins of Arnak

**主要特征**：多人竞争；卡牌构筑，工放；推新友好，探险代入感强。

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Board-Game-Heavy-Strategy/lost_ruins_of_arnak.jpg)

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Board-Game-Heavy-Strategy/twisted_paths.jpg)

《阿纳克遗迹》是 $2020$ 年的现象级中重策，也是近年来最常与《沙丘帝国》被拿来横向对比的作品。它同样融合了卡牌构筑与工人放置，但重心更偏向纯粹的资源转换与探险解谜：玩家初始只有薄薄 $6$ 张牌，每张牌既可以打出触发效果，也可以直接当作飞机/轮船/吉普车路费，送考古学家深入丛林开辟新遗址、驱逐守护者；购入的道具卡和神器卡会在短短 $5$ 轮内不断强化手牌，同时所有资源产出最终都要汇入攀爬神庙研究轨的竞赛中。

桌游圈普遍认为《阿纳克遗迹》是极佳的“中重策推新桥梁”：重度不到 $3$、美术与配件质感一流、节奏紧凑且 BGA 体验极佳。社区对基础版最常见的批评在于研究轨的得分权重极高，玩熟后容易出现路线趋同；也正因如此，加入了非对称角色的扩展《探险领袖》几乎被公认为必入扩展，后续的《失落远征》与《蜿蜒小径》等扩展也持续丰富了地图与剧本变化。

## 姬路城 The White Castle

**主要特征**：多人竞争；骰子工放，引擎构筑；短平快，意犹未尽。

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Board-Game-Heavy-Strategy/the-white-castle.jpg)

《姬路城》由西班牙夫妻档设计师 Shei & Isra 打造，是近两年“小盒高密度德策”的代表作。整局游戏只有 $3$ 轮、每轮每人仅执行 $3$ 动——**全剧终一共只有 $9$ 个主行动**。每轮三座拱桥上会掷出红、白、黑三色骰子，玩家只能从桥两端取骰，取低点数往往需要补钱，取高点数则可能赚差价，再把骰子放进城堡、井口或个人领地，同步推进园丁、武士、家臣三条得分线。

这款游戏在 BGG 迅速窜红的核心原因就是惊人的“压缩比”与连招爽感：虽然只有 $9$ 动，但每一步都可以通过解锁个人领地、翻开城堡行动卡和触发灯笼链式收益，一口气打出一连串免费连锁行动。社区公认它的性价比、便携度与策略密度极高（BGA 同样人气爆棚）；另一面则是容错率偏低，前两动一旦卡钱或断链很难翻身，且后期为了抠出极限连招容易引发一定程度的长考。

## 太阳之外 Beyond the Sun

**主要特征**：多人竞争；科技树，工放；重开性好，一局时间较长。

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Board-Game-Heavy-Strategy/beyond_the_sun.jpg)

《太阳之外》是 Dennis K. Chan 设计的科幻德策，最大的创意就是把 **科技树直接做成了共享的工放版图**。开局时版图上只有寥寥几个基础行动格，每当有玩家研发出一项新科技，才会从牌库翻开对应的科技卡填入科技树，从而为全场创造出全新的工位——首研者拿到独占收益与先机，其他玩家后续也能爬上对应科技层级来“蹭”这个新工位。版图另一侧则连接着一套高度精炼的太空殖民与星系区控，玩家在人口、矿石与飞船之间灵活转化，围绕公共成就冲刺终局。

社区对《太阳之外》的评价普遍集中在“机制干净、科技树体验独一份”：它剥离了传统太空 4X 繁琐的战斗与微操，把爽点全部聚焦在科技解锁和双资源转换上，每局随机翻出的科技卡让路线组合颇具变化，BGA 线上版也很顺滑。公认的短板在于美术风格过于极简（常被戏称像“画在黑板上的流程图”），以及基础版阵营差异较小（后续《新黎明领袖》扩展专门补强了非对称性）。

## 方舟保护区 Sanctuary

**主要特征**：多人竞争；拼图，资源运营；轻量家族向，推新友好。

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Board-Game-Heavy-Strategy/sanctuary.jpg)

《方舟保护区》是《方舟动物园》设计师 Matthias Wigge 在 $2025$ 年推出的姊妹新作，定位为更轻快、聚焦拼图体验的家族进阶版。游戏保留了《方舟动物园》最标志性的“行动卡强度槽位循环”（用完回最左、其余右移变强）以及动物园生态、标签联动与保育项目的核心风味，但将原本庞大的手牌体系彻底改造成了 $135$ 块各不相同的六边形动物、建筑与项目板块，让玩家直接通过板块轮抽与网格拼图来经营园区。

圈内普遍把《方舟保护区》看作《方舟动物园》的精准“降维减重版”：单局时长压缩至 $45 \sim 60$ 分钟，重度降到 $3$ 以下，省去了大量卡牌文字阅读与繁琐图标结算，非常适合作为推新或轻量局替代品；相应的，它的引擎构筑天花板与后期爆发感也明显收窄，无法取代原版在硬核重策局中的地位。


## 复仇女神号·全面封锁 Nemesis: Lockdown

**主要特征**：多人合作（半合作）；身份隐藏，赌狗；set up 繁琐，一局时间较长。

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Board-Game-Heavy-Strategy/nemesis-lockdown-1.jpg)

《复仇女神号·全面封锁》是 Awaken Realms 出品的硬核科幻生存美策，也是原版《复仇女神号》的独立续作。故事从失控飞船搬到了火星地下秘密基地，玩家在异怪横行的走廊中搜刮物资、排查弱点并设法逃生。游戏采用经典的 **半合作秘密目标** 机制——每人手握两张目标卡（公司任务或个人任务），多数时候不得不齐心协力活下去，但你永远无法确认身旁的队友究竟是要一起逃出生天，还是打算锁死气闸把你留给夜行者。相比前作，《全面封锁》新增了多层基地电梯、逐区供电照明系统、应急协议以及火星地表漫游车，把“断电、躲藏、猜忌”的恐怖电影压迫感拉到了极致。

社区对它的共识非常鲜明：它是美式代入感与叙事戏剧性的天花板之一，哪怕输掉也能产出一整晚津津乐道的“背刺与反杀”名场面；但同时它也极其吃桌游配置——超长的 set up 时间、海量细碎的边缘规则、高随机性的噪音/战斗结算，以及可能提前出局的淘汰机制，对习惯高可控性的纯德策玩家门槛很高。

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Board-Game-Heavy-Strategy/nemesis-lockdown-2.jpg)

## 核子激荡 Nucleum

**主要特征**：多人竞争；资源运营，路铁网络；重度极高，适合高端局。

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Board-Game-Heavy-Strategy/nucleum.jpg)

《核子激荡》由 Simone Luciani 与 Dávid Turczi 联手操刀，常被桌游圈视作《工业革命·伯明翰》与《水坝》的硬核融合体。游戏架空在发现核能的 $19$ 世纪萨克森工业区，玩家既要像《伯明翰》一样铺设铁路、运输煤炭与铀矿、建造各类城市建筑，又必须为这些建筑接入电网（燃煤或核电站）才能真正翻面得分。它最具辨识度的设计在于 **双用途行动片**：每一块行动片既可以打在个人面板上执行上下两个动作，也可以直接永久铺到主版图上变成一段铁路并立刻触发相邻颜色匹配收益，迫使玩家不断在“保留引擎”与“拆引擎铺路”之间做痛苦取舍。

在重策玩家群体中，《核子激荡》收获了极高的机制评价：系统耦合极其致密，没有固定时代切分，靠自主充电（Recharge）决定自己的发育节奏，策略自由度与后期爆发感都非常惊人，目前也已上线 BGA。相对地，它的上手门槛与图标密度比《伯明翰》高出一截，前几局非常容易因为低估能源/轨道/合同三者的联动而手忙脚乱，对局时长也普遍偏长。


## 奥丁的盛宴 A Feast For Odin

**主要特征**：多人竞争；工放，拼图；内容量大，一局时间较长。

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Board-Game-Heavy-Strategy/a-feast-for-odin.jpg)

《奥丁的盛宴》是“乌老师” Uwe Rosenberg 工放与拼图美学的集大成之作。主版图直接铺开了多达 $60+$ 个按 $1 \sim 4$ 名工人分列强度的行动格，捕鲸、畜牧、贸易、劫掠、探索岛屿、移民一应俱全。所有生产与劫掠得来的物资最终都要汇入经典的 **负空间拼图系统**：玩家用橙、红、绿、蓝四类板块（遵守同色不可相邻等拼接规则）去覆盖个人版图与海外岛屿上的 $-1$ 扣分格，同时围出收入格与额外奖励格，并在每轮末用食物摆满维京长桌来喂饱族人。

桌游圈对《奥丁的盛宴》的口碑非常稳固，公认它是最具成就感的“沙盒式重策”之一：因为工位极其丰富，玩家很少被彻底卡死，每一局都能走出截然不同的维京致富流派，BGA 线上版也广受欢迎。常见的两点槽点则是实体版配件和 set up 工程量极其惊人，以及玩家间直接互动偏弱；此外，《挪威人》扩展在社区里口碑极佳，被普遍认为大幅优化了行动版图平衡与节奏。


## 指环王：护戒同盟的命运 The Lord of the Rings: Fate of the Fellowship

**主要特征**：多人合作；手牌管理，危机应对；瘟疫危机进阶系统，强主题代入。

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Board-Game-Heavy-Strategy/fate-of-the-fellowship.jpg)

《指环王：护戒同盟的命运》是《瘟疫危机》设计师 Matt Leacock 于 $2025$ 年推出的重磅中洲题材合作桌游。它在经典瘟疫危机框架上做了大幅扩容与立体化改造：每名玩家同时操控一组两名特性互补的经典角色（如弗罗多与山姆、莱戈拉斯、甘道夫、阿拉贡等），每回合执行 $4+1$ 个行动并受 $7$ 张手牌上限约束。全员既要在中洲各地调兵阻挡暗影大军推进、躲避戒灵的搜寻、守护关键据点防止“希望轨”跌到底部，又要齐心完成每局随机抽取的若干任务目标，最终护送持戒人潜入末日火山销毁至尊魔戒。立体的巴拉多黑塔骰塔不仅是视觉焦点，也承担了战斗与魔戒搜寻的检定功能。

在近期 BGG 社区评价中，本作被普遍视作“迄今机制最饱满、主题拟合度最高的瘟疫危机系统作品”，$13$ 名角色与 $24$ 张模块化目标卡带来了极高的重开变化与史诗氛围，目前也已上线 BGA。相对的，它的重度升到了 $3.11$，规则细节与开局配置明显比传统《瘟疫危机》更重，同时作为全信息合作游戏，多人局依然需要留意“嘴炮指挥官效应”与暗影牌堆连爆带来的高压体验。

## 深林誓约 Oathsworn: Into the Deepwood

**主要特征**：多人合作；剧本战役，战棋打 Boss；双阶段叙事+战斗，配件豪华。

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Board-Game-Heavy-Strategy/oathsworn.jpg)

《深林誓约》是 Shadowborne Games 于 $2022$ 年推出的大型黑暗奇幻合作战役桌游（共 $21$ 章完整剧情，支持配套官方语音 APP 朗读）。每一章分为 **故事阶段** 与 **遭遇战阶段** 两幕：前半段玩家以“自由佣兵团”身份在维鲁姆城与深林间探索分支剧情、做抉择与技能检定，收集线索与增益；后半段则转入六边形战棋版图，与巨型 Boss（例如第一章极具代表性的巨鼠母体 Broodmother）展开高强度 Boss 战。战斗系统颇具德式精算感——通过独特的 **冷却轨道（Battleflow）** 循环打出的技能卡，攻击与检定则可在 **威力卡堆（低波动）** 与 **定制威力骰（高爆发、带空面风险）** 之间自由分配；Boss 的血量按身体部位拆分，击破对应部位还会永久改变其 AI 行为牌组。

桌游圈对《深林誓约》的评价极高（BGG 均分高达 $8.7$），公认其把美式巨兽 Boss 战、扎实的小说级剧情分支与低纯运气挫败感的战斗系统结合得相当出色，且提供立牌版与巨型模型版供选择；短板则是体量极其庞大、盒装收纳与章节 set up 耗时较长，对固定车队与长线开团时间有很高要求。

## 特奥蒂瓦坎·众神之城 Teotihuacan: City of Gods

**主要特征**：多人竞争；工放，骰子管理；互动偏少，精算链长。

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Board-Game-Heavy-Strategy/teotihuacan.jpg)

《特奥蒂瓦坎·众神之城》是 Daniele Tascini 设计的“T 系列”代表作之一。游戏核心机制是 **骰子工人环状轮盘**：玩家的工人是一枚枚标着 $1 \sim 6$ 点的骰子，每回合顺时针移动 $1 \sim 3$ 步落在八大行动板块之一，点数越高行动越强，每次做工后骰子点数还会 $+1$ 成长，练到 $6$ 点便触发“羽化飞升”，换取强力奖励并重置回 $1$ 点。围绕这套循环，玩家需要积攒可可豆、开采石木金、合力搭建中央的太阳金字塔、攀爬三座神庙轨并在三次日蚀结算前喂养工人。

社区公认《特奥蒂瓦坎》的骰子成长轮盘极富新意，加上每局模块化的行动位与科技板块排列，重开性很强，BGA 线上版也相当成熟。不过它的争议点也颇具代表性：行动位不独占（多人同格只需多付可可豆），直接对抗偏温和，而多步联动的长链精算加上繁复的图标体系，容易让四人局显得略微闷头算分且单轮等待较长。

## 帕米尔和平 Pax Pamir

**主要特征**：多人竞争；区控，卡牌打出；局势混沌，政治博弈重。

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Board-Game-Heavy-Strategy/pax-pamir.jpg)

《帕米尔和平》（通常指 $2019$ 年由 Cole Wehrle 重制的第二版）将背景设在 $19$ 世纪英俄角力的阿富汗“大博弈”时期。玩家扮演在各大势力间周旋的阿富汗部落首领，从价格随纵列递增的公共卡牌市场购入牌张，构建自己的宫廷牌列，并在阿富汗、英国、俄罗斯三大阵营之间随时切换效忠。每当牌库翻出主导权结算卡时，如果某阵营在地图上的部落与军队数量取得压倒性优势，只有效忠该阵营的玩家按影响力拿分；若三方陷入混战僵局，则转为按个人棋子数量计分。

这部作品在桌游圈享有极高的艺术与设计声誉：布制地图、树脂棋子与历史厚重感堪称博物馆级，极简规则下折射出极其锋利的政治投机、站队与背刺博弈（BGA 亦有线上版）。但它同时也是口味极其分化的典型代表——桌面局势高度动态且脆弱，任何一名玩家的一次改换门庭都可能瞬间颠覆全场格局，伴随明显的“造王（Kingmaking）”与政治嘴炮成分，对偏好稳定运营的传统德策玩家而言接受度两极分化。

## 两河流域 Tigris & Euphrates

**主要特征**：多人竞争；拼图，区控；机制抽象，主题偏干。

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Board-Game-Heavy-Strategy/tigris-and-euphrates.jpg)

《两河流域》是桌游大师 Reiner Knizia 于 $1997$ 年问世的传世名作。玩家在美索不达米亚的方格地图上轮流放置红、绿、蓝、黑四色板块并派遣对应四色领袖，逐步拼凑出多个王国并修建纪念碑。本作的对抗机制极富戏剧性：同一王国内出现两名同色领袖会爆发 **内战**，比拼各自神庙数量与手牌暗补；放置板块将两个独立王国连通则会爆发 **外战**，胜者直接吞并整片疆域。而它最封神的设计在于 **木桶短板计分法**——终局时你的最终得分不看四色总和，而是直接等于**得分最低的那一种颜色**，迫使玩家四线均衡发展、随时提防被对手针对短板。

作为统治 BGG 榜单多年的古典神作，《两河流域》至今仍被视作抽象拼图与高张力对抗的教科书（BGA 亦可游玩）。不过社区也普遍承认它的年代特征非常明显：几乎抽离了现代桌游的华丽主题包装，板块盲抽带来一定的运气波动，且残酷的王国合并战争对新手非常不友好。


## 星蚀·黎明重现 Eclipse: New Dawn for the Galaxy

**主要特征**：多人竞争；4X，骰子战斗；体量宏大，一局时间很长。

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Board-Game-Heavy-Strategy/eclipse.jpg)

《星蚀》是把传统美式太空 4X（探索、扩张、开发、消灭）与德式资源运营结合得最成功的代表作之一（$2020$ 年的修订版《星蚀·二次黎明》大幅优化了收纳、模型与种族平衡）。玩家通过六边形星域拼图探索银河、攀爬三条科技树，并用极具代表性的 **行动圆盘维护系统** 控制扩张节奏——每执行一次行动或占领一片星系，都会从个人面板移走一枚圆盘，暴露出越来越高的回合维护费，扩张过猛随时可能财政破产。而最令玩家津津乐道的莫过于 **飞船蓝图自由改装**：玩家可以亲手为拦截舰、巡洋舰、无畏舰插拔推进器、护盾、电脑与离子炮，打造出截然不同的舰队配置。

在桌游圈中，《星蚀》公认是体验最接近“一晚上打完一场太空史诗”的德味 4X 佳作，飞船 DIY 的爽感无可替代。但它最著名的争议点也集中在两点：一是战斗结算采用掷骰制，精心改装的舰队偶尔会被极端骰运击穿；二是多人数局（如 $4 \sim 6$ 人）耗时普遍在 $3 \sim 4$ 小时以上，且后期大规模舰队会战的等待时间较长。


## 茂林源记 Root

**主要特征**：多人竞争；非对称对抗，卡牌打出；教学成本高，阵营平衡挑人。

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Board-Game-Heavy-Strategy/root.jpg)

《茂林源记》由 Cole Wehrle 设计、Leder Games 出版，是现代桌游“极致非对称设计”的里程碑。在绘本般可爱的森林外表下，其实包裹着一款硬核的政治兵棋对抗游戏：基础四阵营几乎在玩四款完全不同的游戏——猫咪贵族走扩张与建筑引擎，飞鹰王朝玩不能违背的“编程法案”，森林联盟靠煽动起义打游击，神秘游侠则像 RPG 冒险者一样满地图做任务和交易，大家仅靠一套共享的花色卡牌与林地统治规则串联在同一张版图上。

社区对《茂林源记》的评价高度统一：设计想象力与 Kyle Ferrin 的美术水准都堪称顶流，海量的后续阵营扩展更让组合无穷无尽（此外还有评价极高的 Steam / 移动端电子版）。但它的门槛同样臭名昭著——**教学成本翻倍**（不仅要懂自己怎么玩，更必须懂其他所有阵营的得分爆发点），且阵营间不存在系统强制平衡，全靠桌上玩家自行识别领先者并联合制衡，因此在新手混老手的局里极易出现某一方无人管束而迅速失控的局面。


## 大领主 El Grande

**主要特征**：多人竞争；区控，行动卡竞序；经典老派，一局时间适中。

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Board-Game-Heavy-Strategy/el-grande-1.jpg)

《大领主》诞生于 $1995$ 年，不仅拿下当年的德国年度游戏大奖，更被公认为现代 **区域控制（Area Majority）** 桌游的开山鼻祖。游戏背景设在 $15$ 世纪西班牙，每轮先打出权力卡竞拍顺位——数字越大越能优先挑选强力行动卡，但同时本回合能征召的骑士数量越少；玩家除了把骑士部署在国王相邻的行省外，还能秘密投入立体“城堡”塔中，待三次计分前再亮出并空降指定行省，瞬间翻盘局部多数。

问世三十年来，《大领主》依然在 BGG 榜单保持高位，核心原因在于它用极度凝练的规则做出了无与伦比的纯互动博弈，尤其是 **$5$ 人局公认是最佳人数**，且整体节奏明快（约 $90$ 分钟，BGA 亦有线上版）。当然，作为上世纪九十年代的古典德策，它的视觉呈现和单线区控结构在习惯了现代复杂引擎构筑的玩家眼中会显得偏干、偏老派，一切胜负都写在赤裸裸的卡位与算计里。

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Board-Game-Heavy-Strategy/el-grande-2.jpg)

## 永恒牌 Eternal Decks

**主要特征**：多人合作；卡牌打出，闯关；沟通受限，烧脑抽象。

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Board-Game-Heavy-Strategy/eternal-decks.jpg)

《永恒牌》是日本设计师 Hiroken 于 $2025$ 年推出的高口碑合作解谜卡牌游戏。所有玩家需在“任意一人手牌打空且无牌可出”之前，协力完成一个个机制各异的关卡舞台。每名玩家起始仅有极少的初始手牌，轮流把牌打入桌面上的三行牌列中——既要遵守相邻卡牌不能同色或同数字的基础限制，又要满足各行独立的序列规则（如升序、降序或特定条件）。将牌列推进至行尾即可唤醒“永恒者”并解锁全新的强力牌组来续命，但代价是必须承受对应的诅咒效果，需要不断产出宝石加以抵消；与此同时，游戏严格限制玩家之间直接报牌沟通。

在近期 BGG 社区讨论中，《永恒牌》凭借惊艳的视觉风格、极富创意的“借新牌组扛诅咒”资源循环以及丰富的多阶段关卡变化收获了很高的热度，常被拿来与《星际探险队》或《炸弹克星》等受限沟通合作佳作相提并论。它的定位偏重抽象逻辑解谜，主题代入感较弱，且对失误的容错率较低。

## 旭日战魂录 Rising Sun

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Board-Game-Heavy-Strategy/rising-sun.jpg)

旭日战魂录是我接触的少有的美式桌游。它以充满了妖怪神话色彩的战国日本为背景，每个玩家扮演一个家族。其浓浓的美式风格从各家族互不相同的武士、僧侣造型，和精致的妖怪模型中可见一斑。

我认为旭日战魂录的特点主要有两个：

+   嘴炮漫天的茶话阶段。玩家需要在春、夏、秋三个季节的茶话阶段两两达成同盟，同盟会给后续的政令阶段带来不少好处，但背叛同样会带来好处。游戏允许玩家在茶话和政令阶段通过口头承诺甚至是物品交换来完成某一目的。这也是我不太喜欢旭日的原因，因为我不太喜欢通过嘴炮来达到目的或者建立优势。
+   勾心斗角的战斗阶段。我很喜欢旭日战斗阶段的设定，所有参与本场战斗的玩家需要给四个依次的行动押注，每个行动押注最多的人才能执行该行动，但战胜者需要把自己押注的钱分给战败者。本场战斗到底是拼尽全力搏一把，还是偷偷切腹/唱歌来获取分数，抑或是说一分钱都不押保留实力去打下一场战斗？

## 虚空降临 Voidfall

**主要特征**：多人竞争（支持合作与单人）；4X，科技树；体量超重，一局时间极长。

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Board-Game-Heavy-Strategy/voidfall.jpg)

《虚空降临》由 Nigel Buckle 与 Dávid Turczi 联合设计，以 $4.63$ 的超高重度站上了近几年重策体量的顶峰。它试图回答一个极具野心的问题：“如果把太空 4X 游戏里的一切骰运和随机战斗全部剥离，做成一款 $100\%$ 确定性的硬核德策会是什么样？”游戏分为三个大周期，玩家通过打出有限的聚焦卡（Focus Cards）在扩张星域、净化虚空腐蚀、研发庞大科技树、建设基础设施与调度舰队之间精密筹划，所有战斗结果在开打前都完全可计算，且同时支持竞争、合作与单人三种完整模式。

在重策核心圈中，《虚空降临》的设计完成度与确定性 4X 的创新性备受推崇，BGG 评分长期居高不下。但它对约局条件的苛刻程度也是公认的极端级：光是将海量板块与配件完成 set up 就往往需要 $30 \sim 45$ 分钟，高密度且自成体系的图标词汇表学习曲线陡峭，三人及以上对局动辄长达 $4 \sim 5$ 小时，属于极其考验体力与时间成本的“仪式级”大作。

## 优势物种 Dominant Species

**主要特征**：多人竞争；工放，区控；压制性强，风格老派。

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Board-Game-Heavy-Strategy/dominant-species-1.jpg)

《优势物种》是已故设计师 Chad Jensen 于 $2010$ 年由 GMT Games 推出的硬核重策，将生态演化与冰河世纪搬上了桌面。玩家分别扮演哺乳、爬行、鸟、两栖、蛛形、昆虫六大动物纲，在一条从上到下依次结算的纵列行动版图上预摆行动棋子——提前规划适应环境、繁衍物种、迁徙领地、触发冰川扩张乃至打出强力的支配卡。由于所有行动先统一放置再按严格顺序逐一结算，任何一步被对手卡住或抽走关键生态元素，都可能让后续一整串连锁计划瞬间泡汤。

作为 GMT 出品的德美融合经典，《优势物种》在核心玩家中享有极高的历史地位，以全公开信息、极高张力的直接对抗和“物竞天择”般的残酷主题贴合度著称。但它的棱角也极其锋利：负反馈机制强烈（一旦失去核心元素，整片种群会被环境直接灭绝）、局势纠缠激烈且 $4 \sim 6$ 人局动辄耗时 $3 \sim 4$ 小时，非常挑玩家心态。

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Board-Game-Heavy-Strategy/dominant-species-2.jpg)
