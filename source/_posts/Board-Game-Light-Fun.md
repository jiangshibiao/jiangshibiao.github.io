---
categories: Fun
cover: https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/covers/Board-Game-Light-Fun.jpg
date: 2024-01-03 21:30:31
description: 本文会为我玩过的轻中度桌游进行排序和打分，并给予详细评价。
series: 桌游推荐
tags: [Collection, Board Game]
title: 轻度桌游推荐
updated: 2026-12-09
---

## 前言

桌游，顾名思义是桌上游戏，发源于欧美（尤其是德国），大多以版图、卡牌、木质米宝或模型为载体。从传统的扑克、麻将、象棋，到大众熟知的《大富翁》《三国杀》《狼人杀》，都属于桌游；广阔的现代桌游世界衍生出了丰富的机制与主题，大致分为偏重机制运营的 **德式** 与偏重主题对抗的 **美式**。其中既有《行动代号》《谁是牛头王》这类聚会/毛线游戏、《璀璨宝石》《卡卡颂》这样的经典入坑德式，以及近两年走红的《自然和弦》《森森不息》和合作佳作《天合小队》《炸弹克星》；如果想体验更烧脑的重度德式，则会遇到高人气的《方舟动物园》、BGG 总榜第一《工业革命·伯明翰》、近期凭借《失落的舰队》扩展再上台阶的《盖亚计划》，以及近两年迅速蹿红的《SETI》。此外，圈内还有不少风格鲜明的知名设计师值得追踪，比如以极高规则复杂度闻名的“复杂哥” Vital Lacerda（《看板》《里斯本》）和擅长工放与拼图的“乌老师” Uwe Rosenberg（《农家乐》《奥丁的盛宴》）。

线下体验可以去 **猎人桌游**、**猫头鹰桌游** 等知名桌游连锁店（大多支持教学与拼车），线上低成本试水首选 [BGA](https://en.boardgamearena.com/)；查国际评分与重度看 [BGG](https://boardgamegeek.com/)，国内查资料与二手行情用 [集石](https://www.gstonegames.com/)、看中文众筹上 [摩点](https://www.modian.com/)。实体盒建议优先支持 **游卡**、**艾赐魔袋**、**米宝海豚**、**香蕉桌游**、**游人码头**、**杠一**、**栢龙** 等正版厂商与代理；电商或二手市场上也有不少盗版，包括 **100游** 这类做工粗糙、甚至滥改素材与数值的厂商，以及 **临龙** 这类印刷与板件质感非常在线的厂商。

本文汇总了我玩过的 **52 款轻中度桌游**（BGG 重度 $\le 2.5$，另有姊妹篇 [《重度桌游推荐》](/Board-Game-Heavy-Strategy/)）。

## 综合打分表格

<div id="bg-light-filter" class="bg-filter-box">
  <div class="bg-filter-row">
    <span class="bg-flabel">风格</span>
    <button class="bg-chip active" data-f="style" data-v="all">全部</button>
    <button class="bg-chip" data-f="style" data-v="轻策">轻策</button>
    <button class="bg-chip" data-f="style" data-v="聚会">聚会</button>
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
    <button class="bg-chip" data-f="mech" data-v="拼图">拼图</button>
    <button class="bg-chip" data-f="mech" data-v="收集">收集</button>
    <button class="bg-chip" data-f="mech" data-v="运营">运营</button>
    <button class="bg-chip" data-f="mech" data-v="推理">推理</button>
    <button class="bg-chip" data-f="mech" data-v="猜词">猜词</button>
    <button class="bg-chip" data-f="mech" data-v="赌狗">赌狗</button>
    <button class="bg-chip" data-f="mech" data-v="纸笔">纸笔</button>
    <button class="bg-chip" data-f="mech" data-v="棋类">棋类</button>
  </div>
  <div class="bg-filter-row">
    <span class="bg-flabel">重度</span>
    <span class="bg-wrange">
      <input type="number" id="bg-light-wmin" class="bg-winput" step="0.1" min="1.0" max="5.0" value="1.0" aria-label="最小重度" />
      <span class="bg-wdash">–</span>
      <input type="number" id="bg-light-wmax" class="bg-winput" step="0.1" min="1.0" max="5.0" value="2.5" aria-label="最大重度" />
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
      <input type="number" id="bg-light-bmin" class="bg-winput" step="0.1" min="1.0" max="10.0" value="5.5" aria-label="最小BGG评分" />
      <span class="bg-wdash">–</span>
      <input type="number" id="bg-light-bmax" class="bg-winput" step="0.1" min="1.0" max="10.0" value="8.5" aria-label="最大BGG评分" />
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
    <label class="bg-best-only"><input type="checkbox" id="bg-light-best-chk" /> 仅看最佳</label>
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
      <span id="bg-light-count">显示 52 / 52 款</span>
      <button class="bg-reset" id="bg-light-reset-btn">重置</button>
    </div>
  </div>
</div>

| 桌游 | 个人评级 | 分类 | 核心机制 | (最佳)人数 | 重度 | BGG评分 | BGA |
| :--: | :--: | :--: | :--: | :--: | :--: | :--: | :--: |
| [七大奇迹](#七大奇迹-7-Wonders) | S | 轻策·竞争 | 卡牌·运营 | 2,3,**4,5**,6,7 | 2.31 | [7.7](https://boardgamegeek.com/boardgame/68448/7-wonders) | [有](https://zh-cn.boardgamearena.com/gamepanel?game=sevenwonders) |
| [X行星之谜](#X-行星之谜-The-Search-for-Planet-X) | S | 轻策·竞争 | 推理·纸笔 | 1,**2**,**3**,4 | 2.43 | [7.9](https://boardgamegeek.com/boardgame/279537/the-search-for-planet-x) | 无 |
| [炸弹克星](#炸弹克星-Bomb-Busters) | S | 聚会·合作 | 推理 | 2,3,**4**,5 | 2.01 | [8.0](https://boardgamegeek.com/boardgame/413246/bomb-busters) | 无 |
| [谍报风云](#谍报风云-Decrypto) | S | 聚会·分组 | 猜词·推理 | **4**,**6**,8 | 1.82 | [7.8](https://boardgamegeek.com/boardgame/225694/decrypto) | [有](https://zh-cn.boardgamearena.com/gamepanel?game=decrypto) |
| [行动代号](#行动代号-Codenames) | S | 聚会·分组 | 猜词 | 2,3,4,5,**6**,7,**8** | 1.25 | [7.5](https://boardgamegeek.com/boardgame/178900/codenames) | 无 |
| [猜字解底](#猜字解底) | S | 聚会·竞争 | 猜词 | 2,**3**,**4**,**5**,**6** | - | - | 无 |
| [欢迎来到月球](#欢迎来到月球-Welcome-to-the-Moon) | S | 轻策·竞争 | 纸笔·收集 | 1,**2**,**3**,**4**,5,...,100 | 2.46 | [7.8](https://boardgamegeek.com/boardgame/339789/welcome-to-the-moon) | [有](https://zh-cn.boardgamearena.com/gamepanel?game=welcometothemoon) |
| [欢迎来到](#欢迎来到-Welcome-to) | S | 轻策·竞争 | 纸笔·收集 | 1,2,**3**,**4**,5,...,100 | 1.85 | [7.5](https://boardgamegeek.com/boardgame/233867/welcome) | [有](https://zh-cn.boardgamearena.com/gamepanel?game=welcometo) |
| [卡斯卡迪亚之旅](#卡斯卡迪亚之旅-Cascadia) | S | 轻策·竞争 | 拼图 | 1,**2**,**3**,4 | 1.84 | [7.9](https://boardgamegeek.com/boardgame/295947/cascadia) | 无 |
| [天合小队](#天合小队-Sky-Team) | S | 轻策·合作 | 推理·运营 | **2** | 2.04 | [8.1](https://boardgamegeek.com/boardgame/373106/sky-team) | [有](https://zh-cn.boardgamearena.com/gamepanel?game=skyteam) |
| [拼布艺术](#拼布艺术-Patchwork) | S | 轻策·竞争 | 拼图·运营 | **2** | 1.60 | [7.6](https://boardgamegeek.com/boardgame/163412/patchwork) | [有](https://zh-cn.boardgamearena.com/gamepanel?game=patchwork) |
| [国家公园](#国家公园-Parks) | A | 轻策·竞争 | 运营 | 1,2,**3**,4,5 | 2.13 | [7.6](https://boardgamegeek.com/boardgame/266524/parks) | [有](https://zh-cn.boardgamearena.com/gamepanel?game=parks) |
| [展翅翱翔](#展翅翱翔-Wingspan) | A | 轻策·竞争 | 卡牌·运营 | 1,2,**3**,4,5 | 2.48 | [8.0](https://boardgamegeek.com/boardgame/266192/wingspan) | [有](https://zh-cn.boardgamearena.com/gamepanel?game=wingspan) |
| [森森不息](#森森不息-Forest-Shuffle) | A | 轻策·竞争 | 卡牌·收集 | **2**,3,4,5 | 2.23 | [7.7](https://boardgamegeek.com/boardgame/391163/forest-shuffle) | [有](https://zh-cn.boardgamearena.com/gamepanel?game=forestshuffle) |
| [星际探险队·深海任务](#星际探险队·深海任务-The-Crew-Mission-Deep-Sea) | A | 轻策·合作 | 卡牌·推理 | 2,3,**4**,5 | 2.06 | [8.0](https://boardgamegeek.com/boardgame/324856/crew-mission-deep-sea) | [有](https://zh-cn.boardgamearena.com/gamepanel?game=thecrewdeepsea) |
| [并购风云](#并购风云-Acquire) | A | 轻策·竞争 | 拼图·运营 | 2,3,**4**,5,6 | 2.49 | [7.4](https://boardgamegeek.com/boardgame/5/acquire) | 无 |
| [璀璨宝石·对决](#璀璨宝石·对决-Splendor-Duel) | A | 轻策·竞争 | 运营 | **2** | 2.05 | [7.9](https://boardgamegeek.com/boardgame/364073/splendor-duel) | [有](https://zh-cn.boardgamearena.com/gamepanel?game=splendorduel) |
| [冠军挑战者](#冠军挑战者-Challengers) | A | 聚会·竞争 | 卡牌 | 1,2,3,**4**,5,**6**,7,**8** | 1.79 | [7.0](https://boardgamegeek.com/boardgame/359970/challengers) | [有](https://zh-cn.boardgamearena.com/gamepanel?game=challengers) |
| [卡波](#卡波-CABO) | A | 聚会·竞争 | 卡牌·推理 | 2,**3**,**4** | 1.21 | [7.3](https://boardgamegeek.com/boardgame/271321/cabo-second-edition) | 无 |
| [郎中闯江湖](#郎中闯江湖-Quacks) | A | 聚会·竞争 | 赌狗·运营 | 2,3,**4** | 1.95 | [7.8](https://boardgamegeek.com/boardgame/244521/quacks) | 无 |
| [重筑家园](#重筑家园-Rebirth) | A | 轻策·竞争 | 拼图 | 2,**3**,4 | 1.97 | [7.8](https://boardgamegeek.com/boardgame/417197/rebirth) | 无 |
| [自然和弦](#自然和弦-Harmonies) | A | 轻策·竞争 | 拼图 | 1,**2,3**,4 | 2.01 | [8.0](https://boardgamegeek.com/boardgame/414317/harmonies) | [有](https://zh-cn.boardgamearena.com/gamepanel?game=harmonies) |
| [卡卡颂](#卡卡颂-Carcassonne) | A | 轻策·竞争 | 拼图 | **2**,3,4,5 | 1.88 | [7.4](https://boardgamegeek.com/boardgame/822/carcassonne) | [有](https://zh-cn.boardgamearena.com/gamepanel?game=carcassonne) |
| [铁路环游](#铁路环游-Ticket-to-Ride) | A | 轻策·竞争 | 卡牌·收集 | 2,3,**4**,5 | 1.82 | [7.4](https://boardgamegeek.com/boardgame/9209/ticket-to-ride) | [有](https://zh-cn.boardgamearena.com/gamepanel?game=tickettoride) |
| [璀璨宝石·宝可梦](#璀璨宝石·宝可梦-Splendor-Pokemon) | A | 轻策·竞争 | 运营 | 2,**3**,4 | 1.85 | [7.9](https://boardgamegeek.com/boardgame/406291/seupeulrendeo-pokemon-splendor-pokemon) | 无 |
| [璀璨宝石](#璀璨宝石-Splendor) | A | 轻策·竞争 | 运营 | 2,**3**,4 | 1.77 | [7.4](https://boardgamegeek.com/boardgame/148228/splendor) | [有](https://zh-cn.boardgamearena.com/gamepanel?game=splendor) |
| [无间风云](#无间风云-Good-Cop-Bad-Cop) | A | 聚会·分组 | 推理 | 4,5,**6**,7,**8** | 1.26 | [6.5](https://boardgamegeek.com/boardgame/153064/good-cop-bad-cop) | [有](https://zh-cn.boardgamearena.com/gamepanel?game=goodcopbadcop) |
| [马戏星探](#马戏星探-SCOUT) | A | 聚会·竞争 | 卡牌 | 2,3,**4**,5 | 1.40 | [7.8](https://boardgamegeek.com/boardgame/291453/scout) | 无 |
| [骷髅王](#骷髅王-Skull-King) | A | 聚会·竞争 | 卡牌·赌狗 | 2,3,**4**,**5**,**6**,7,8 | 1.73 | [7.5](https://boardgamegeek.com/boardgame/150145/skull-king) | [有](https://zh-cn.boardgamearena.com/gamepanel?game=skullking) |
| [海盐折纸](#海盐折纸-Sea-Salt-Paper) | A | 轻策·竞争 | 卡牌·收集 | **2**,3,4 | 1.50 | [7.5](https://boardgamegeek.com/boardgame/367220/sea-salt-and-paper) | [有](https://zh-cn.boardgamearena.com/gamepanel?game=seasaltpaper) |
| [花砖物语](#花砖物语-Azul) | A | 轻策·竞争 | 拼图·收集 | **2**,3,4 | 1.78 | [7.7](https://boardgamegeek.com/boardgame/230802/azul) | [有](https://zh-cn.boardgamearena.com/gamepanel?game=azul) |
| [格格不入](#格格不入-Blokus) | A | 轻策·竞争 | 棋类·拼图 | 2,3,**4** | 1.73 | [6.9](https://boardgamegeek.com/boardgame/2453/blokus) | 无 |
| [三角格格不入](#三角格格不入-Blokus-Trigon) | A | 轻策·竞争 | 棋类·拼图 | 2,**3**,**4** | 1.92 | [6.9](https://boardgamegeek.com/boardgame/21550/blokus-trigon) | 无 |
| [战争之匣](#战争之匣-War-Chest) | A | 轻策·竞/组 | 棋类 | **2**,3,4 | 2.32 | [7.8](https://boardgamegeek.com/boardgame/249259/war-chest) | [有](https://zh-cn.boardgamearena.com/gamepanel?game=warchest) |
| [噤声寻宝记·地下墓穴](#噤声寻宝记·地下墓穴-Clank-Catacombs) | A | 轻策·竞争 | 卡牌·拼图·赌狗 | 2,**3**,4 | 2.49 | [8.2](https://boardgamegeek.com/boardgame/365717/clank-catacombs) | 无 |
| [火力狂飙](#火力狂飙-Heat-Pedal-to-the-Metal) | A | 轻策·竞争 | 卡牌·运营 | 1,2,3,4,**5**,**6** | 2.20 | [8.0](https://boardgamegeek.com/boardgame/366013/heat-pedal-metal) | [有](https://zh-cn.boardgamearena.com/gamepanel?game=heat) |
| [礼尚往来](#礼尚往来-That’s-Not-a-Hat) | A | 聚会·竞争 | 猜词·卡牌 | 3,4,**5**,6,7,8 | 1.08 | [7.0](https://boardgamegeek.com/boardgame/375651/thats-not-a-hat) | 无 |
| [罪案疑云·天使之城](#罪案疑云·天使之城-Detective-City-of-Angels) | A | 轻策·竞争 | 推理 | 1,2,**3**,**4**,5 | 2.35 | [7.8](https://boardgamegeek.com/boardgame/218074/detective-city-of-angels) | 无 |
| [小城大案·罪恶都市](#小城大案·罪恶都市-Micromacro-Crime-City) | A | 聚会·合作 | 推理 | 1,**2**,3,4 | 1.11 | [7.4](https://boardgamegeek.com/boardgame/318977/micromacro-crime-city) | 无 |
| [时空神探·巴黎1920](#时空神探·巴黎1920-Kronologic-Paris-1920) | A | 轻策·竞争 | 推理·纸笔 | 1,2,**3**,4 | 2.05 | [7.5](https://boardgamegeek.com/boardgame/402111/kronologic-paris-1920) | 无 |
| [荣耀之城](#荣耀之城-Citadels) | A | 聚会·竞争 | 推理·运营 | 2,3,4,**5**,6,7,8 | 2.05 | [7.2](https://boardgamegeek.com/boardgame/205398/citadels) | [有](https://zh-cn.boardgamearena.com/gamepanel?game=citadels) |
| [彩虹数列](#彩虹数列-TEN) | A | 聚会·竞争 | 赌狗·收集 | 1,2,3,**4**,5 | 1.45 | [7.0](https://boardgamegeek.com/boardgame/335609/ten) | 无 |
| [画物语](#画物语-Dixit) | A | 聚会·竞争 | 猜词·卡牌 | 3,4,**5**,**6**,7,8 | 1.19 | [7.2](https://boardgamegeek.com/boardgame/39856/dixit) | 无 |
| [印加宝藏](#印加宝藏-Diamant) | B | 聚会·竞争 | 赌狗 | 3,4,5,**6**,**7**,**8** | 1.11 | [6.8](https://boardgamegeek.com/boardgame/15512/diamant) | [有](https://zh-cn.boardgamearena.com/gamepanel?game=incangold) |
| [动物元老院](#动物元老院-Zoo-Vadis) | B | 聚会·竞争 | 运营 | 3,4,**5**,6,7 | 2.09 | [7.4](https://boardgamegeek.com/boardgame/368061/zoo-vadis) | 无 |
| [七来运转](#七来运转-Flip-7) | B | 聚会·竞争 | 赌狗·卡牌 | 3,4,**5**,**6**,7,8 | 1.04 | [7.2](https://boardgamegeek.com/boardgame/420087/flip-7) | [有](https://zh-cn.boardgamearena.com/gamepanel?game=flipseven) |
| [快艇骰子](#快艇骰子-Yahtzee) | B | 聚会·竞争 | 赌狗·纸笔 | 2,**3**,**4**,5,6,7,8,9,10 | 1.17 | [5.6](https://boardgamegeek.com/boardgame/2243/yahtzee) | [有](https://zh-cn.boardgamearena.com/gamepanel?game=yatzy) |
| [遥远之地](#遥远之地-Faraway) | B | 轻策·竞争 | 卡牌·收集 | 2,**3**,4,5,6 | 1.95 | [7.5](https://boardgamegeek.com/boardgame/385761/faraway) | [有](https://zh-cn.boardgamearena.com/gamepanel?game=faraway) |
| [城堡嘉年华](#城堡嘉年华-Castle-Combo) | B | 轻策·竞争 | 卡牌·拼图 | **2**,3,4,5 | 1.74 | [7.7](https://boardgamegeek.com/boardgame/416851/castle-combo) | [有](https://zh-cn.boardgamearena.com/gamepanel?game=castlecombo) |
| [马尼拉](#马尼拉-Manila) | B | 聚会·竞争 | 赌狗·运营 | 3,**4**,5 | 2.04 | [7.0](https://boardgamegeek.com/boardgame/15817/manila) | 无 |
| [谁是牛头王](#谁是牛头王-Take-5) | B | 聚会·竞争 | 卡牌·赌狗 | 2,3,4,**5**,**6**,7,8,9,10 | 1.19 | [7.0](https://boardgamegeek.com/boardgame/432/take-5) | [有](https://zh-cn.boardgamearena.com/gamepanel?game=sechsnimmt) |
| [拉密](#拉密-Rummikub) | B | 聚会·竞争 | 棋类·收集 | 2,3,**4** | 1.71 | [6.5](https://boardgamegeek.com/boardgame/811/rummikub) | 无 |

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
.bg-enhanced-table { font-size: 13.5px; }
.bg-enhanced-table th,
.bg-enhanced-table td {
  padding: 7px 6px !important;
  white-space: nowrap;
}
.bg-enhanced-table td:first-child {
  white-space: normal;
  min-width: 128px;
}
.bg-enhanced-table td:nth-child(6),
.bg-enhanced-table td:nth-child(7) { font-variant-numeric: tabular-nums; }
#bg-light-count { font-size: 12.5px; opacity: 0.78; font-weight: 500; }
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
.bg-st-light { background: rgba(59, 120, 184, 0.13); color: #2b5f94; }
.bg-st-light.matched { background: rgba(59, 120, 184, 0.28); }
.bg-st-party { background: rgba(217, 119, 87, 0.15); color: #b54d2b; }
.bg-st-party.matched { background: rgba(217, 119, 87, 0.30); }
.bg-md-vs   { background: rgba(110, 125, 145, 0.14); color: #475569; }
.bg-md-vs.matched { background: rgba(110, 125, 145, 0.28); }
.bg-md-team { background: rgba(126, 91, 166, 0.15); color: #64408f; }
.bg-md-team.matched { background: rgba(126, 91, 166, 0.30); }
.bg-md-coop { background: rgba(54, 144, 114, 0.15); color: #226b54; }
.bg-md-coop.matched { background: rgba(54, 144, 114, 0.30); }
[data-theme="dark"] .bg-st-light { background: rgba(98, 164, 232, 0.18); color: #8ec5ff; }
[data-theme="dark"] .bg-st-light.matched { background: rgba(98, 164, 232, 0.34); }
[data-theme="dark"] .bg-st-party { background: rgba(235, 144, 112, 0.18); color: #f5aa8e; }
[data-theme="dark"] .bg-st-party.matched { background: rgba(235, 144, 112, 0.35); }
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
.bg-m-set    { background: rgba(217, 130, 43, 0.15); color: #a85d12; }
.bg-m-set.matched { background: rgba(217, 130, 43, 0.30); }
.bg-m-deduce { background: rgba(142, 84, 196, 0.15); color: #6d38a3; }
.bg-m-deduce.matched { background: rgba(142, 84, 196, 0.30); }
.bg-m-word   { background: rgba(199, 78, 138, 0.14); color: #9e2c66; }
.bg-m-word.matched { background: rgba(199, 78, 138, 0.29); }
.bg-m-luck   { background: rgba(209, 73, 91, 0.14);  color: #a8283b; }
.bg-m-luck.matched { background: rgba(209, 73, 91, 0.29); }
.bg-m-write  { background: rgba(58, 134, 148, 0.15); color: #246570; }
.bg-m-write.matched { background: rgba(58, 134, 148, 0.30); }
.bg-m-chess  { background: rgba(130, 116, 82, 0.16); color: #615435; }
.bg-m-chess.matched { background: rgba(130, 116, 82, 0.31); }
[data-theme="dark"] .bg-m-card   { background: rgba(70, 175, 240, 0.18); color: #7ec8f8; }
[data-theme="dark"] .bg-m-card.matched { background: rgba(70, 175, 240, 0.35); }
[data-theme="dark"] .bg-m-tile   { background: rgba(75, 195, 148, 0.18); color: #7ce0b8; }
[data-theme="dark"] .bg-m-tile.matched { background: rgba(75, 195, 148, 0.35); }
[data-theme="dark"] .bg-m-engine { background: rgba(125, 138, 240, 0.20); color: #a5b0ff; }
[data-theme="dark"] .bg-m-engine.matched { background: rgba(125, 138, 240, 0.37); }
[data-theme="dark"] .bg-m-set    { background: rgba(240, 165, 85, 0.18); color: #f5bb7a; }
[data-theme="dark"] .bg-m-set.matched { background: rgba(240, 165, 85, 0.35); }
[data-theme="dark"] .bg-m-deduce { background: rgba(178, 124, 232, 0.20); color: #cfa6f7; }
[data-theme="dark"] .bg-m-deduce.matched { background: rgba(178, 124, 232, 0.37); }
[data-theme="dark"] .bg-m-word   { background: rgba(235, 125, 180, 0.18); color: #f2a0ca; }
[data-theme="dark"] .bg-m-word.matched { background: rgba(235, 125, 180, 0.35); }
[data-theme="dark"] .bg-m-luck   { background: rgba(235, 112, 128, 0.18); color: #f79aa7; }
[data-theme="dark"] .bg-m-luck.matched { background: rgba(235, 112, 128, 0.35); }
[data-theme="dark"] .bg-m-write  { background: rgba(95, 185, 200, 0.18); color: #87d4e0; }
[data-theme="dark"] .bg-m-write.matched { background: rgba(95, 185, 200, 0.35); }
[data-theme="dark"] .bg-m-chess  { background: rgba(185, 170, 132, 0.20); color: #cfc2a1; }
[data-theme="dark"] .bg-m-chess.matched { background: rgba(185, 170, 132, 0.36); }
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
(function initBgLightTable() {
  const box = document.getElementById('bg-light-filter');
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
    '收集': 'bg-m-set', '推理': 'bg-m-deduce', '猜词': 'bg-m-word',
    '赌狗': 'bg-m-luck', '纸笔': 'bg-m-write', '棋类': 'bg-m-chess'
  };

  function parsePlayers(txt) {
    const out = new Set();
    const cleaned = txt.replace(/(\d+)\s*,?\s*(?:\.\.\.|…)\s*,?\s*(\d+)/g, (_, a, b) => {
      const s = Number(a), e = Math.min(Number(b), 12);
      const arr = [];
      for (let i = s; i <= e; i++) arr.push(i);
      return arr.join(',');
    });
    (cleaned.match(/\d+/g) || []).forEach(n => out.add(Number(n)));
    return Array.from(out);
  }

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
    const allNums = parsePlayers(tds[4].textContent);
    const bestNums = Array.from(tds[4].querySelectorAll('strong')).flatMap(s => parsePlayers(s.textContent));
    const wRaw = parseFloat(tds[5].textContent.trim());
    const bRaw = parseFloat(tds[6].textContent.trim());
    const weight = Number.isFinite(wRaw) ? wRaw : NaN;
    const bgg = Number.isFinite(bRaw) ? bRaw : NaN;
    const hasBga = tds[7].textContent.trim().includes('有');

    const style = cat.startsWith('聚会') ? '聚会' : '轻策';
    const modes = [];
    const modePills = [];
    if (cat.includes('竞')) { modes.push('竞争'); modePills.push({ lbl: '竞争', v: '竞争', cls: 'bg-md-vs' }); }
    if (cat.includes('组')) { modes.push('分组'); modePills.push({ lbl: '分组', v: '分组', cls: 'bg-md-team' }); }
    if (cat.includes('合')) { modes.push('合作'); modePills.push({ lbl: '合作', v: '合作', cls: 'bg-md-coop' }); }
    
    tds[1].innerHTML = '<span class="bg-tier-badge bg-tier-' + tier + '" data-f="tier" data-v="' + tier + '" title="点击筛选评级">' + tier + '</span>';
    const stCls = style === '聚会' ? 'bg-st-party' : 'bg-st-light';
    tds[2].innerHTML = '<span class="bg-tag-wrap">' +
      '<span class="bg-cat-pill ' + stCls + '" data-f="style" data-v="' + style + '" title="点击筛选风格">' + style + '</span>' +
      modePills.map(mp => '<span class="bg-cat-pill ' + mp.cls + '" data-f="mode" data-v="' + mp.v + '" title="点击筛选模式">' + mp.lbl + '</span>').join('') +
      '</span>';
    tds[3].innerHTML = '<span class="bg-mech-wrap">' + mechs.map(m => '<span class="bg-mech-tag ' + (MECH_CLS[m] || '') + '" data-f="mech" data-v="' + m + '" title="点击筛选机制">' + m + '</span>').join('') + '</span>';
    enhancePlayerCell(tds[4], new Set(bestNums));
    
    return { tr, idx, tier, cat, style, modes, mechs, allNums, bestNums, weight, bgg, hasBga };
  });

  const WMIN_DEF = 1.0, WMAX_DEF = 2.5;
  const BMIN_DEF = 5.5, BMAX_DEF = 8.5;
  const state = { style: 'all', modes: new Set(), mechs: new Set(), tier: 'all', bMin: BMIN_DEF, bMax: BMAX_DEF, wMin: WMIN_DEF, wMax: WMAX_DEF, players: new Set(), bestOnly: false, bga: false, sort: 'default' };
  const countEl = document.getElementById('bg-light-count');
  const bestChk = document.getElementById('bg-light-best-chk');
  const bMinEl = document.getElementById('bg-light-bmin');
  const bMaxEl = document.getElementById('bg-light-bmax');
  const wMinEl = document.getElementById('bg-light-wmin');
  const wMaxEl = document.getElementById('bg-light-wmax');

  function matchOnePlayer(nums, val) {
    if (val === '>8') return nums.some(n => n > 8);
    return nums.includes(Number(val));
  }

  function cmpNum(a, b, asc) {
    const na = Number.isNaN(a), nb = Number.isNaN(b);
    if (na && nb) return 0;
    if (na) return 1;
    if (nb) return -1;
    return asc ? a - b : b - a;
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

    const bNarrowed = state.bMin > BMIN_DEF + 1e-6 || state.bMax < BMAX_DEF - 1e-6;
    const wNarrowed = state.wMin > WMIN_DEF + 1e-6 || state.wMax < WMAX_DEF - 1e-6;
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
      if (Number.isNaN(it.bgg)) {
        if (bNarrowed) return false;
      } else {
        if (it.bgg < state.bMin - 1e-6 || it.bgg > state.bMax + 1e-6) return false;
      }
      if (Number.isNaN(it.weight)) {
        if (wNarrowed) return false;
      } else {
        if (it.weight < state.wMin - 1e-6 || it.weight > state.wMax + 1e-6) return false;
      }
      if (state.players.size > 0) {
        const pool = state.bestOnly ? it.bestNums : it.allNums;
        for (const p of state.players) {
          if (!matchOnePlayer(pool, p)) return false;
        }
      }
      return true;
    });
    
    if (state.sort === 'weight-asc') visible.sort((a, b) => cmpNum(a.weight, b.weight, true) || a.idx - b.idx);
    else if (state.sort === 'weight-desc') visible.sort((a, b) => cmpNum(a.weight, b.weight, false) || a.idx - b.idx);
    else if (state.sort === 'bgg-asc') visible.sort((a, b) => cmpNum(a.bgg, b.bgg, true) || a.idx - b.idx);
    else if (state.sort === 'bgg-desc') visible.sort((a, b) => cmpNum(a.bgg, b.bgg, false) || a.idx - b.idx);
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
    if (btn.id === 'bg-light-reset-btn') {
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


## 七大奇迹 7 Wonders

**主要特征**：多人竞争；卡牌收集，资源运营，种族选择；人数灵活，并行操作。

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Board-Game-Light-Fun/7-wonders.jpg)

《七大奇迹》是我迄今为止最爱的桌游，他有几个让我沉迷的特点：

+   顺逆时针的卡牌传递模式。从万千卡牌中选择适合自身的发展，并能掌握下家的手牌信息。
+   无人打扰的独立发育模式。可以选择绿牌科技流、红牌打架流、蓝牌得分流等，甚至是赚钱流。
+   灵活的人数增减模式。$3-7$ 人的游玩体验都挺不错，灵活性吊打一众桌游。
+   独特的邻家互动模式。资源可以找上下家买，缓解了部分桌游资源卡手的问题，增加了和上下家的互动性。
+   不折不扣的并行模式。选牌+出牌+算分都能并行操作，大大提速单局游戏时长。
+   清晰而不冗杂的计分模式。流派和计分手段保持了德式桌游的丰富，结算分数时又清晰简单。

目前我觉得主要以下几个瑕不掩瑜的缺点：   

+   7 个奇迹的种族技能强度不平衡——当然在我们的低端局里这个问题被无限缩小。
+   如果上家不想赢专卡你，你会获得很糟糕的游戏体验。特别是顺时针上家，能恶心你整整两个时代。
+   玩家多的时候，打架情况受制于己方所处的位置。两侧都招兵买马，或两侧都摆烂，对己方的影响相差过大。

七大奇迹的领袖扩展加强了游戏的变化和可玩性，并带来了两个全新的种族面板。

## X 行星之谜 The Search for Planet X

**主要特征**：多人竞争；推理，纸笔；宇宙背景，依赖 APP 获取答案。

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Board-Game-Light-Fun/the-search-for-planet-x-1.jpg)

《X 行星之谜》宇宙漫游的背景和推理解密的主题都很符合我的口味，而且它把这两点有机地结合在了一起：清晰简单的搜寻规则，趣味十足的行星会议（猜测和揭示环节），紧张刺激地定位 X 行星（猜错有大量惩罚）。

《X 行星之谜》的一大特色是游依赖于官方提供的 APP 进行 X 行星的初始设置和每一步的结果校验。玩家们一步步向 APP 发出搜寻指令并获得对应结果，用纸笔记录线索（包括自己的搜寻结果和其他人的搜寻行为），以最终定位 X 行星的位置并赚取高分。这种模式我还玩过《时空神探》，解密工具设计得很高级但可玩性远远不及。

由于这款桌游暂无 BGG 或其他官方渠道游玩，我的一个狂热桌友自己制作了联机版：[X 行星之谜](https://planetx-online.top/)。

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Board-Game-Light-Fun/the-search-for-planet-x-2.png)

## 炸弹克星 Bomb Busters

**主要特征**：多人合作；数字，推理，闯关；适合聚会和推新。

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Board-Game-Light-Fun/bomb-busters.jpg)

《炸弹克星》的名字很容易和毛线桌游《爆炸猫》搞混，但实际上这款游戏很新，与《爆炸猫》在重度和游戏性上都有着天壤之别。**我的癖好是德式 >> 美式，竞争 >> 合作，但我愿意将这款合作游戏摆到非常高的位置。** 游戏是经典的多关卡难度递增模式，所有关卡的玩法核心很接近：大家要严格保证自己手牌的数字递增，通过猜测每一方的手牌去两两配对相同数字来 “拆弹”，但对于危险的黄线或红线数字要尽量规避，随机性和推理性并存；每一关又有独自的特色，甚至会修改某个核心机制，初玩时总让人眼前一亮。我觉得 **这是一款非常适合给四个人在桌游店推新的游戏**，大家花掉一个下午的时间来闯关，有时不担责任甩锅队友，有时嘻嘻哈哈压力队友，有时紧张兮兮生怕爆炸。从这里我们也能看出来，游戏稍显颓势的地方就是重开性不足，特别是固定搭子一起玩通关后。

锐评一下当前《炸弹克星》的桌游配置：我觉得线下游玩的唯一问题是数字牌的材质是塑料，手动混洗的时候手感不佳；如果出个豪华版把数字牌换成麻将材质就好了，这样也不需要多余的塑料架子来辅助站立了。

## 谍报风云 Decrypto

**主要特征**：分两组竞争；猜词（重词汇区分）；适合聚会和推新，考验默契。

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Board-Game-Light-Fun/decrypto.jpg)

《谍报风云》作为我最爱的词汇类游戏，具备一个很大的特点：一局游戏只需花费 $4 \times 2$ 张词条，可能能持久地玩上一个小时。由此推算，即使不想遇到重复的词，标准包提供的词汇依然能玩很久。

我理解游戏中的数字应该都处于精心设计后的最佳状态：

+   双方各有 $4$ 个词，不多不少，正好看得过来。
+   每次抽出 $3$ 个来描述，其实变相要求队友还能识别出未被选中的词，降低描述的抽象性。
+   排列一共有 $A_4^3=24$ 种情况，盲猜的效率较低/排列的可能性较多，同时卡片能保持合理的数量。

玩了几局后，双方都倾向于描绘得尽可能的抽象，会促使大家更深入地去理解这些看似普通的词汇。首先你需要让队友能判断出这次的三个词描述的是哪三个词汇，接下来就可以描述地尽量阴间，连队友都不能放过，这样才能让对手的提示卡上写满毫不相关的词汇。某个描述词有歧义完全没关系，你只要保证队友能通过排除法猜出来。

我觉得这个游戏的六人局反而比四人局好玩，因为每方猜词的人从一个变成了两个，描述词合理性的判别从 1v1 变成了 3 人投票，能直观地看出来“谁的思维更怪”。**词向量**或许是判定谁是责任方最好的工具。

在这里我可以举几个大家思维有别的例子：

+ 想象排除法剩下《黄金》和《家庭》两个词汇，队友给出了“每天”的提示，该选择哪个？
+ 想象总共有《鸽子》、《编织》、《小屋》和《衣领》四个词汇。
  + 队友给出了“白的”、“黑的”、“高的”的提示应该选哪个？
  + 队友给出了“闪电”、“偶尔更换”和“经常更换”的提示应该选哪个？

揭晓谜底：

+ 描述者（女性）认为显然是黄金（首饰每天戴着），我和另一个队友（都是男性）认为显然是家庭。
+ 描述者认为白的是衣领（比鸽子程度深），高的是小屋，黑的剩下编织；队友和事后复盘的我都觉得鸽子的白色意向更深，小屋和衣领都可以高但小屋显然更黑，所以高的是衣领。
+ 假设闪电和编织已对应上（想吐槽这个脑回路也是有点东西）。描述者本意“偶尔更换”是小屋，可能对应了租房；队友和事后复盘的我觉得是鸽子（用于信鸽场景）。

## 行动代号 Codenames

**主要特征**：分两组竞争；猜词（重词汇联想）；适合聚会和推新，考验默契，队长任务重。

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Board-Game-Light-Fun/codenames.jpg)

《行动代号》是一款词汇类桌游，非常考验队长对词汇的联想能力（特别是将多个词汇聚合的能力）以及队友对队长的理解能力。先手目标 $9$ 个词后手目标 $8$ 个词，双方的对抗会非常激烈，有时候多出一个词就是获胜的关键。刚玩时我很不理解为什么队友的猜词数量最多能到队长指示的数量 $+1$，玩过两局才慢慢明白这个参数的精妙。当某一回合队长试图包裹大量词汇但被队友中断时，队友可以在后面几回合慢慢再尝试本回合的词语。

《行动代号》和《谍报风云》都是我非常喜欢的桌游，他们的相同点很鲜明：

+ 都是分两组对抗的桌游，只要凑齐 $4$ 个人就能完整游戏，而且任意扩展至多人。
+ 规则简单易学，无算分门槛，非常适合参与者桌游基础不一的聚会场景。
+ 两者都高度依赖词库。官方准备的词库已经非常充分，一般不会重开到山穷水尽的时候。
+ 都是要在组内对队长的抽象信息进行揣摩，这也意味着 **结束后的“分锅大会”一定很热闹**。

这两者的不同点也很鲜明：

+ 《谍报风云》是组内轮流当 C 位，而《行动代号》的全程有一个固定的 C 位，**后者对队长的要求很高**。
+ 《行动代号》的单局游戏时间非常可控，而《谍报风云》的终局触发机制方差很大。
+ 《谍报风云》里要从一无所知开始慢慢探索对方的词汇，适合那种探索欲和解谜欲很强的人；《行动代号》里一开始本方和对方的词汇都已全部公开，没有黑盒，只需要联想（队长）和揣摩（队员）。

## 猜字解底

**主要特征**：多人竞争；猜词；国产聚会词游，适合推新。

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Board-Game-Light-Fun/cai-zi-jie-di.jpg)

《猜字解底》是 $2025$ 年由游卡网络发行、鄢超设计的国产聚会猜词桌游，支持 $2 \sim 6$ 人（常见 $3 \sim 6$ 人）游玩，单局时长约 $10 \sim 20$ 分钟，目前暂未被 BGG 收录。


<!-- TODO: 待补充具体规则亮点与个人玩后感 -->

## 欢迎来到月球 Welcome to the Moon

**主要特征**：多人竞争；数字，成套收集，闯关；支持任意人数，适合聚会和推新，可以全程抄袭高手。

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Board-Game-Light-Fun/welcome-to-the-moon.jpg)

《欢迎来到月球》是《欢迎来到》的进阶与融合版，借用了美式的思路，采用八关独立但又相互串联的闯关结构，每一关都有独特的图纸布局、得分方式和额外机制。例如某一章会加入“能源线路连通”、某一章加入“轨道飞船移动”，甚至还有章节引入小游戏式的目标系统，让玩家在熟悉基础机制后不断获得新鲜感。

本作同样支持任意人数并行游玩，但由于关卡花样更多、内容更复杂，新手上手并不如《欢迎来到》顺滑。作为休闲类的聚会桌游，一整套流程体验下来用时太长不太划算，所以我更愿意拆开成单独的关卡和朋友们玩。尽管我只带朋友玩过前两关，其设计感、趣味性都是非常在线的，这也是为什么我将其排在原版之前来推荐。

## 欢迎来到 Welcome to

**主要特征**：多人竞争；数字，成套收集；支持任意人数，适合聚会和推新，可以全程抄袭高手。

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Board-Game-Light-Fun/welcome.jpg)

见识到了号称能同时容纳 100 个人进行的纸笔游戏~

游戏流程很简单，一共有三叠牌，每张牌的正面是数字 $1 \sim 15$，背面是种树/泳池/施工/升级/扩建五种图案中的一种。每轮每叠牌都会翻出一张数字+一种图案，每名玩家并行地三选一，并在自己的图纸里完成规划。

游戏偏重娱乐性，决策性不强，得分方式多样——玩家可以自由选择喜欢的流派来得分，只需遵守基本的房号递增的原则即可。纸笔操作强化了线下体验，可擦拭笔迹的布的质量也很不错。由于玩家之间彼此独立（除了竞争施工标记和任务分数），不存在卡资源的现象，你甚至可以完全复制某位玩家的行动来获得一样的分数。

完全并行有利有弊，利是加速了游戏整体进程、适配多人游玩，弊是玩家之间的交流性不足。线下玩的时候，我没有精力去研究别人的图纸，只能大致记忆一下大家的街区情况来判断三个任务的走向。

## 卡斯卡迪亚之旅 Cascadia

**主要特征**：多人竞争；拼图，资源运营，艺术性；休闲向算分。

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Board-Game-Light-Fun/cascadia.jpg)

《卡斯卡迪亚之旅》是一款兼具艺术性和游戏性的桌游。整体玩法是拼图，从《卡卡颂》的四角拓展为六角、共同拼图改为各自拼图，减少了不确定性，增加了趣味性和休闲感。每位玩家要在适宜的地形上养小动物，不同小动物需要摆出所需的形状才能得分，大名鼎鼎的《自然和弦》想必就是借鉴了这一机制。

这款游戏我总共只玩过两把（三人局和四人局），属于固定搭子里重开性不高但非常适合推新的休闲向桌游。

## 天合小队 Sky Team

**主要特征**：双人合作；骰子工放，静默推理；2024 德国年度游戏，紧凑刺激。

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Board-Game-Light-Fun/sky-team.jpg)

《天合小队》是 $2023$ 年推出、并斩获 $2024$ 德国年度游戏大奖（Spiel des Jahres）的纯双人合作桌游。两名玩家分别扮演客机的机长与副驾驶，需要在 $7$ 轮内默契配合，将飞机安全降落在世界各地的机场。每轮开始前双方可以在档板外简单讨论战术，一旦在档板后掷出各自的 $4$ 颗骰子，**整个回合便进入完全静默状态**——两人轮流把骰子填入驾驶舱的引擎推力、机身平衡、无线电、襟翼、起落架、刹车与咖啡等槽位，既要同步校准机身倾角防止侧翻、精准控制航速和进近距离，又要在着陆前逐项放下襟翼与起落架并留出足够制动力。

本作在 BGG 上人气极高（总榜前四十、评分超 $8.0$，且已上线 BGA），公认把“有限沟通合作”与“骰子工放精算”结合得近乎完美：单局仅需 $15 \sim 20$ 分钟，每一次放骰既是在执行操作，也是在向搭档传递手头点数的无声暗号；基础盒内还自带从蒙特利尔到东京、加德满都等 $21$ 个难度递增的机场剧本与风向、燃油、实习生、结冰刹车等模块，重开性与紧张感拉满，堪称近几年双人合作桌游的标杆之作。

## 拼布艺术 Patchwork

**主要特征**：双人竞争；拼图，几何；适合情侣等双人场景。

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Board-Game-Light-Fun/patch-work.jpg)

《拼布艺术》是一款二人限定的桌游，经常出现在情侣桌游推荐榜的前列。重度只有 $1.6$，非常适合给没玩过桌游的玩家推新。每位玩家各自维护一张 $9 \times 9$ 的画布，按一定规则和方向从选购几何图形拼到自己的画布上。几何图形越是奇形怪状往往就越便宜，如果能严丝合缝拼上就很有成就感。由于整个几何图形的列表在一开始就已经给出，这个游戏可以玩得很休闲也可以玩得比较策略。我们没有购买线下版桌游，BGA 上的体验挺不错。

## 国家公园 Parks

**主要特征**：多人竞争；资源运营，成套收集，艺术性；休闲向算分。

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Board-Game-Light-Fun/parks.png)

（美国）《国家公园》是一款兼具高趣味性和高收藏价值的桌游，和《卡斯卡迪亚之旅》、《展翅翱翔》风格接近接近（我的排名也接近）。这个游戏的 token 细节设计得不错，比如箭头型方便拼接的天气牌 和 精致的资源标记（太阳，水滴，山峰，树林，动物等）。在购买公园牌、水壶牌或拿取资源时，有一种更立体充实的资源收集感。

国家公园的重度很低，主要表现在每回合决策空间很小（棋子二选一，且往往是走一两步空位），很适合桌游咸鱼来休闲——这也是我打 S 的原因。照相机和篝火的设定有点意思，而天气系统和水壶牌给游戏增加了趣味性和随机性，玩到最后大家都会有相对好看的得分。不过这也导致游戏玩法的丰富性不够，玩久了容易腻。

在玩家互动性方面，国家公园控制得很微妙——采用 人物产生互动和冲突 和 资源独立收集并算分 的双形态。有时候会被上家走位卡住关键格子让人很恼火，所以我觉得国家公园不适宜超过五个人玩。

## 展翅翱翔 Wingspan

**主要特征**：多人竞争；卡牌收集，资源运营，艺术性；休闲向算分。

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Board-Game-Light-Fun/wingspan-1.jpg)

《展翅翱翔》是一款兼具艺术性和玩法性的桌游，在圈子里大名鼎鼎，拿过很多奖，所以我们很早就接触到了。其同时具有 steam 和 BGA 两个版本，后者的在线游玩桌数都是几千级别的。正因为高人气，这款桌游陆续出了《欧洲篇》、《大洋洲篇》和《亚洲篇》，甚至在 2024 龙年推出了《龙翼翱翔》版本。

这款游戏的评分里艺术加成是非常大的。用纸板搭成的鸟屋，大量手绘的鸟儿，鸟蛋和饲料等辅助道具，给人一种身临其境之感。所以我们在游玩时往往不会过分追求得分，而是重在体验。

对于追求德式体验的我来说，这款游戏存在以下缺点：

+ 标准版里有四张非常超模的卡（双领鸻、弗式鸥、渡鸦和奇瓦瓦渡鸦），被世界桌游大赛 WSBG ban 掉。
+ 整个游戏是串行的，但玩家之间的交互非常少，大家都是闷头构筑自己的体系。
+ 初始任务卡设计得比较古怪（如“收集名字里带颜色/人名的鸟”），而且任务卡分值偏少总是被忽略。
+ 每个季节过后动数都会减一，总是刚刚构筑完一套自己的体系就要结束游戏了，后期没有爽够。
+ BGA 上翻译得不够彻底（采用了牌面原版+鼠标悬浮出中文的形式），我推新时萌新们常常望而却步。

正因如此，这款游戏我们重开的次数很少。但我认为它仍然是非常不错的推新桌游，特别是喜欢艺术的玩家。

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Board-Game-Light-Fun/wingspan-2.jpg)

## 森森不息 Forest Shuffle

**主要特征**：多人竞争；卡牌收集，成套收集，艺术性；休闲向算分。

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Board-Game-Light-Fun/forest-shuffle.jpg)

《森森不息》是一个非常火的艺术性+休闲向算分的桌游，我目前只在线上（BGA）玩过。其使用了独特的“树四周拼动物卡牌”机制，完成游戏后真能给予玩家一种构建出优美森林的成就感。卡牌上的动物围绕着这个体系设计，如树顶多为鸟和蝴蝶，树底多为昆虫和爬行动物，树的两侧多为哺乳类动物。不过说到底，**这个桌游的本质其实就是成套收集**，很多卡牌之间都会有联动 combo 来增加行动数或者增加终局计分。

此类休闲向的轮抽游戏对德式重策玩家不太友好，因为超过两人游玩时整体呈现混乱博弈：你可能会因为位次不好而收集困难（如你和上家在收集同一套物种），或者没人愿意牺牲自己去卡当前高分。

## 星际探险队·深海任务 The Crew: Mission Deep Sea

**主要特征**：多人合作；数字，卡牌打出，推理，闯关；适合聚会和推新。

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Board-Game-Light-Fun/crew-mission-deep-sea-1.jpg)

《星际探险队·深海任务》是《星际探险队》（第九行星任务）的扩展，我们很早就接触到了这款合作型桌游。这是一个扑克游戏，由四色 $1 \sim 9$ 和四张大小王构成。这个游戏的基本规则很简单：从上轮赢家（第一轮是队长）开始轮流出牌，从二号位开始必须严格与一号位的颜色相同（如果做不到就能任意出牌），同色里最大者视为赢家并吃下这一墩，持续整个过程直到手牌打完。每人会配备一个声呐，用于在一局的任意时刻标识一次手牌信息。在整局游戏的关键是利用游戏机制和出牌行为做出暗示，大家齐心合力解读各自的手牌情况最终完成目标。

这个游戏设计了难度层层递进的关卡，每局开始时会抽取指定难度之和的任务卡，或者被指派一些特殊任务（如队长需要接下所有任务，声呐不可用，计时等等），适合一大伙人消磨一下午时光看看谁脑子不灵光。

最开始在线下接触这款桌游时，我们通常作为大型桌游结束后的收尾甜点，玩得关数不多所以 get 不到乐趣。后来机缘巧合拉着同伴专门腾出时间在线上 BGA 游玩，这才慢慢感受到了设计者的良苦用心。有些任务卡各自难度不高但组合起来会让难度变得异常得大，卡关情况时有发生。线下卡关最久的如上图，四人必须各领一个任务而任务之间存在一些关联；线上卡关最久的是一个特殊任务，每回合永远不能先手打粉色牌。

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Board-Game-Light-Fun/crew-mission-deep-sea-2.jpg)

## 并购风云 Acquire

**主要特征**：多人竞争；资源运营，卡牌打出，拼图；适合聚会和推新。

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Board-Game-Light-Fun/acquire.jpg)

《并购风云》作为一款 1963 年发行的游戏，能经久不衰足以证明其设计的优秀。整个游戏由玩家轮流放置板块推动，过程中会触发连锁酒店的构建、扩展和并购，同时通过购买/出售这些酒店的股票来盈利。游戏的核心在于对酒店规模发展的预判和股票投资的时机把握，既要积极扩张自己的酒店，也要适时投资对手的酒店来分一杯羹。

玩家需要同时把控当前现金流和未来增长潜力，如果前期只进行长远投资，现金用完+手牌不行的情况下只能慢慢被蚕食。好在“随机抽取板块”和“每回合最多购买三张卡牌”这两个设定足够友好，我们的两次线下游戏都用在了推新场景，一把玩下来大家的经济差距不会太大。《并购风云》虽然规则简单但场面足够混沌、决策足够复杂，并购的触发和判定逻辑有点像《两河流域》，不同的触发时机和触发位置会极大地影响酒店潜力和股东收益。

## 璀璨宝石·对决 Splendor Duel

**主要特征**：双人竞争；资源运营，成套收集；璀璨宝石成功的双人改版。

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Board-Game-Light-Fun/splendor-duel.jpg)

《璀璨宝石·对决》在保留原版核心玩法的基础上，为双人对弈做了精心优化。

+ 除了总分 $\ge 20$ 的胜利条件外，还增加了皇冠数 $\ge 10$ 或单颜色分数 $\ge 10$ 的胜利条件，使玩法更加灵活。
+ 引入了特殊的 token 版图、连续拾取规则和卷轴机制，强化了拿取 token 的策略性。
+ 在一些卡牌上增加了获得新回合、拿取颜色一致的 token、拿取卷轴、窃取对手 token 等功能性效果。

相比原版，《璀璨宝石·对决版》在保持原版优雅简洁的同时减少了二人对决时的运气成分，增强了互动性和策略深度，提供了更加紧张刺激的对弈体验，受到了广泛好评（评分高于原版）。我玩得局数不多，理解还不够深刻。

## 冠军挑战者 Challengers

**主要特征**：多人竞争；卡牌管理；分组对战，适合聚会。

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Board-Game-Light-Fun/challengers.jpg)

《冠军挑战者》是一个非常休闲的卡牌构筑和对战游戏。总共进行若干轮，每轮两两分组对战，胜者能够加积分但无论胜负都能进行下一轮卡牌构筑，这类模式通常被称为“自走棋”。底层对战逻辑很简单，双方将手牌混洗，轮流对对手牌堆顶亮着的牌进行“进攻”，正好拿下胜利的那张牌牌放在牌堆顶供对手下一轮进攻，如此重复直到某个人无牌可进攻或板凳席（存放已退场的卡牌）种类数超过 $6$ 种。不同系列的卡牌会带来不同的数值和机制，尽量收集相同系列的卡牌能够让牌之间形成更大的 combo。总结来说这是款随机性大、玩起来很欢乐的游戏。

+ 基础版里总共分为城堡、电影、游乐场、鬼屋、太空和海难六个系列的卡牌。
+ 沙滩杯的扩展里引入了沙滩俱乐部、童话森林、大学、玩具店和山顶卡组六个系列的卡牌。

这个游戏重度不高、过程欢乐，很适合推新。不过我只推荐偶数玩家游玩，不然会引入机器人和轮空的人战斗。

## 卡波 CABO

**主要特征**：多人竞争；卡牌管理，记忆力；只适合线下，适合聚会。

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Board-Game-Light-Fun/cabo.jpg)

《CABO》是一款 **只适合线下** 的极低重度、高随机、考记忆的欢乐桌游，其中最难能可贵的一点是 **游玩方便**，一副普通扑克即可满足要求。游戏的核心机制是每位玩家维护面前的若干张纸牌（初始时是暗置的四张），每回合轮流选择一项操作：将弃牌堆顶和任意一张面前的牌交换；从剩余的牌堆里摸一张，如果点数符合要求（偏大的点数）可通过弃掉此牌来查看己方任意一张牌、查看敌方任意一张牌、和敌方交换任意一张牌等操作，也可以选择将其暗置换入眼前的纸牌。当某一方觉得自己纸牌点数之和足够小时可以宣布“CABO”，绕一圈后本局游戏结束。

每局的游戏是比较清晰的，玩家会通过摸到特殊点数的牌或进行交换操作来搞清楚自己面前的牌，在凑到满意的点数后尽快结束游戏。觉得记住区区几张暗置牌非常容易？线下实际游玩时大家总是会忘记曾经看过的牌。

## 郎中闯江湖 Quacks

**主要特征**：多人竞争；赌狗，卡牌管理；适合聚会。

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Board-Game-Light-Fun/quacks.jpg)

早就听闻《郎中闯江湖》是个赌狗类桌游，本以为是和 FLIP7 和 21 点类似的无脑抽卡桌游，实际体验下来趣味性超过预期。游戏分为九大轮，每一轮都要进行一次药物炼制（即玩家们并行执行某种赌狗类抽卡），结束后会根据炼制结果获得对应的钱财和道具，前者可以去市场采购新一轮药材以强化未来的药物炼制。总之这个桌游同时结合了卡牌构筑（虽然构筑的是小块的药材塑料片）和赌狗抽卡，选购药材时会简单考察策略性，而赌狗抽卡环节保持了赌狗游戏里的人性考验：我是要多抽一次来白嫖更多的收益，还是见好就收防止整个锅爆炸导致惩罚。

这个游戏的数值和机制设计非常合理。不同能力的药材被精心定价，一把玩下来平衡性没有太大问题。更令人惊艳的是，它会在实时计分的格子上增加一些老鼠尾巴，每轮开始时如果你的当前得分低于领先者，能够获得等同于差距格子里的老鼠个数的起始位置偏移，通过这种方式来进行弱者保护，增加聚会时所有人的参与感。

## 重筑家园 Rebirth

**主要特征**：多人竞争；拼图，卡牌打出；混沌博弈。

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Board-Game-Light-Fun/rebirth.jpg)

《重筑家园》是一款2024年新推出的文明建设类拼图游戏，整体玩法和《卡卡颂》很接近但“地基”已事先确定。游戏融合了引擎构筑和资源管理，每轮玩家通过放置六边形板块来扩展自己的领地。游戏的特色在于其"连锁反应"机制——每个新放置的板块会触发相邻建筑的技能，精心规划的板块放置能产生强大的 combo 效果。

玩家需要平衡短期收益和长期发展，既要合理规划地盘，又要快速抢夺任务卡（得分机制和《欢迎来到》相同）。游戏在多人对局中呈现出很经典的"混沌博弈"特性。版图状态变化频繁，玩家间的互动性强，精心规划的策略可能因为对手的板块放置而被打乱。这种高互动性既增加了游戏的趣味性，也带来了一定的不可预测性。

## 自然和弦 Harmonies

**主要特征**：多人竞争；拼图，成套收集，艺术性；休闲向算分。

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Board-Game-Light-Fun/harmonies.jpg)

《自然和弦》是 2024 年非常火的游戏，我在 BGA 上和线下都体验过，但玩的局数很少。它的风格和《卡斯卡迪亚之旅》、《森森不息》很接近：艺术气息浓厚，每位玩家都会拼出自己构筑的一个世界；玩家之间的互动比较少，主要是公共资源的轮流拿取；竞争性不是很强，任务卡和 token 组的随机性较强。相比之下《自然和弦》的策略性会更强一些，因为开局拿 token 时你就要对整块空地有个初步规划，而且要根据对手行动、刷出来的任务卡和 token 组来实时调整自己的策略。它的终局条件也有点耐人寻味，速铺流的玩家 A 可能会完全打乱精心铺地的玩家 B 的规划，有点像《欢迎来到》里数字乱填的玩家多次触发停工让精心规划的玩家来不及做完任务。

《自然和弦》看起来兼具了休闲性和策略性，但这种模糊性导致了我给予其的评分要低于竞品。如果我想玩一个休闲的桌游，就不想在开局思考那么多规划（开局可以乱玩，但后期肯定会懊悔自己的糟糕起手，仍然导致游戏体验的降低）；如果我想玩一个策略性强的桌游，就不希望引入过多的随机性和混沌性（超过二人时）。

## 卡卡颂 Carcassonne

**主要特征**：多人竞争；拼图，艺术性；适合聚会。

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Board-Game-Light-Fun/carcassonne-1.jpg)

卡卡颂是一款经典的不能再经典的拼图式桌游。尽管玩法不是特别复杂，拼图后带来的趣味性还是很让人着迷的。游戏终局后的图案往往不是开始时能预料的，所以尽可能的找一张大一点的桌子或者地毯。

根据我的游玩体验，总结出几个比较有代表性的场景：

+   最有成就感的场景就是把寺庙周围的八个格子硬生生地填满了（即使在对手的百般阻挠下）。
+   最欣喜若狂的场景是一个无限扩大的城市在获得某个关键卡牌后终于闭合了。
+   最无奈的场景是盼望着某几张牌，结果一直摸到两端含路的牌，被迫不断修路。
+   最恶心的场景是明明再来一块常见的牌就能拼完城市，结果被对手在旁边放了块导致永远不可能闭合。

经典桌游都会存在一个小问题，就是不同版本之间的规则会有出入。例如城堡得分计算中，到底是有红旗的城市多算分还是门外有道路的棋子多算分，或者最小闭合的城堡（大小为 $2$）到底是否翻倍计分。这个游戏在不加扩展前玩到后来套路比较恒定，我们的“高玩们”前期就在疯狂押宝草原，各种勾心斗角和小草原拼运气连入大草原。这种内卷下限低，我看前期玩农民的人多了就会放弃最大草原改为刷分，往往也能偷到第一。

一直想入手个《卡卡颂·大盒版》（包含全扩）以作纪念，国内版高达 $700^+$ 还一直断货，终于在 2025 年蹭到了亚马逊的活动，以 $300^+$ 入手了德文版（事实上这个游戏在版图里完全没有文字）。全扩规则可参考 [莫雷尔的视频](https://www.bilibili.com/video/BV1PZ4y187Hf)，扩展的推荐程度和他的讲解顺序接近，即最推荐最大的两个扩展《主教堂和餐馆》和《小猪与建筑师》。

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Board-Game-Light-Fun/carcassonne-2.jpg)

## 铁路环游 Ticket to Ride

**主要特征**：多人竞争；成套收集，拼图；适合聚会和推新。

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Board-Game-Light-Fun/ticket-to-ride-1.jpg)

《铁路环游》是桌游圈的经典入门作品，规则简单但策略丰富。基础版要追溯到 2004 年，玩家通过收集不同颜色的车厢卡来连接美国的大城市，完成秘密任务卡获得高分。后来陆续推出了欧洲、北欧各国、亚洲、荷兰、非洲等大量扩展地图。游戏最大的优点是规则清晰上手简单，但玩好需要良好的路线规划和风险预判。

游戏的互动性体现在对关键路线的争夺上，有时候故意卡住对手的关键连接能带来巨大优势。我只在 BGA 上和伙伴们小玩过两把，不知道基础地图会有什么技巧。可以想象不同人数下（特别是双人和多人）的策略差异明显。

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Board-Game-Light-Fun/ticket-to-ride-2.jpg)

## 璀璨宝石·宝可梦 Splendor: Pokémon

**主要特征**：多人竞争；资源运营，卡牌收集，成套收集；进化机制改版，颜值高且推新极佳。

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Board-Game-Light-Fun/splendor-pokemon.jpg)

《璀璨宝石·宝可梦》是 $2023$ 年在韩国及港澳台等地推出的官方宝可梦联名改版（BGG 均分 $7.9$，高于原版）。游戏保留了原版《璀璨宝石》拿取指示物（改为红白球、超级球、高级球、大师球等精灵球筹码）与购买三阶卡牌积累永久折扣的骨架，并紧扣主题加入了两大核心改动：一是**免费进化机制**——每回合结束后，只要玩家场上已集齐桌面某张更高阶宝可梦的前置形态和指定颜色数量，就可以直接从市场免费“进化”收服它，显著加快了中后期爆发节奏；二是加入了**稀有（紫）与传说（粉）高分宝可梦卡**，取代原版贵族板块并可直接预定或高价捕获，率先达到 $18$ 分触发终局。

社区普遍认为《璀璨宝石·宝可梦》远非简单换皮：进化机制为原本略显线性的购牌节奏注入了清晰的规划目标与爽点，精灵球亚克力筹码和全套宝可梦立绘也让它在颜值和推新亲和力上远超原版；唯一遗憾是发行区域受限，正版市价普遍高于普通版。

## 璀璨宝石 Splendor

**主要特征**：多人竞争；资源运营，卡牌收集，成套收集；适合聚会和推新。

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Board-Game-Light-Fun/splendor.jpg)

《璀璨宝石》是一款经典的引擎构筑游戏，规则简单但策略丰富。玩家通过收集宝石 token 来购买发展卡，发展卡不仅提供永久宝石折扣，还能积累声望分数。游戏节奏明快，通常 20-30 分钟就能结束一局，重开率很高。游戏的魅力在于简单的规则下蕴含的深度：是要快速凑齐贵族拜访的条件，还是稳扎稳打构建高效的引擎；是要专注某种颜色专精，还是要均衡发展；何时该卡对手的关键牌（存在多人游戏里经典的你卡还是我卡之间的博弈）。

总结来说，《璀璨宝石》规则清晰、token 质感好、卡牌的美术风格统一，很适合作为桌游推新。宝可梦有一款联名的桌游《璀璨宝石·宝可梦》，在保留原版的玩法上引入了进化机制，据说改得不错。值得一提的是，我早期接触桌游时玩过 100 游出的高仿版《宝石商人》，吐槽一下里面的贵族卡数值不太合理，属于是抄都抄不明白。

## 无间风云 Good Cop Bad Cop

**主要特征**：多人合作；角色扮演；适合聚会。

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Board-Game-Light-Fun/good-cop-bad-cop.jpg)

在《无间风云》里，玩家都身处一个警匪交织的危险城市。每个人都有一个秘密身份，不是蓝方警探，就是红方卧底。其中，警探们的“探长”和卧底们的“主谋”是双方阵营的核心领袖——游戏的核心目标就是保护己方老大，并找机会干掉对方的老大。游戏开局时每人会分配三张代表身份倾向的牌，最终哪一方颜色更多，你就属于哪一方（一些装备牌可能会变换身份）。这个游戏很轻的原因在于，每一方的普通角色都只有一血，强如老大也只有两血。

虽然《无间风云》在 BGG 上评分不是很高，我喜欢它如下几个优点：

+ **上手简单，适合推新**。行动规则通俗易懂，$5$ 分钟即可介绍完毕，一局游戏大约 $20$ 分钟就能分出胜负。
+ **过程充满戏剧性**。游戏的核心乐趣不在于复杂的逻辑推理，而在于观察和“嘴炮”——通过调查到的蛛丝马迹和玩家的反应，来猜忌和揪出敌方首领。装备牌带来的意外性和“神反转”也让场面时常充满戏剧性。
+ **不绑定嘴炮**。作为不公开身份类的游戏，它不像狼人杀一样完全绑定嘴炮，一切都可以根据行动来推理。

## 马戏星探 SCOUT

**主要特征**：多人竞争；卡牌打出，数字；适合聚会和推新。

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Board-Game-Light-Fun/scout.jpg)

《SCOUT》是一种多人扑克的变种，其最大的特色是 **双向数字** 和 **不可重排** 的设定：游戏开始时你可以决定使用正向或者反向，之后你要严格按照当前的手牌的顺序来打出顺子或对子。玩家每轮必须打出比上家更大或更长的牌组来赢得回合，否则会失去出牌权且必须抽取一张插入己方牌库，当某一方打完手牌时一局游戏结束。这种固定顺序的机制带来了全新的思考方式，需要玩家在出牌时机和牌组组合间找到平衡。有时候你为了攒一波大牌选择隐忍补牌，但憋太久可能会让其他玩家偷鸡打光手牌。一次性小车的设定也很有意思，能带给玩家一轮爆发的机会。

我手上的这盒《SCOUT》是在日本旅游时购入——这可能是迄今为止我们在线下开得次数最多的桌游，得益于其明显的优点：**机制有趣**、**盒小容易携带**、**节奏快互动性强**，很适合重策结束之余玩几把放松一下。因为游戏是积分制，我们通常会轮流当一把先手来结算总分，经常会出现戏剧性场面。开得太多到后来我反而有些抵触心理。

## 骷髅王 Skull King

**主要特征**：多人竞争；卡牌打出，数字；吃墩叫牌，适合聚会。

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Board-Game-Light-Fun/skull-king.jpg)

《骷髅王》是 $2013$ 年发行的海盗主题吃墩叫牌游戏（Grandpa Beck's Games 新版广为流传）。整局共进行 $10$ 轮，第 $n$ 轮每人发 $n$ 张牌；看牌后所有玩家同时伸手亮拳，竞猜自己本轮能精准吃下的墩数。恰好命中即可得分，多吃或少吃都会按差值扣分；如果敢叫 $0$ 墩并成功一墩不吃，还能按当前轮数倍增斩获高分（反之直接重扣）。核心牌库在四色 $1 \sim 14$ 数字牌（黑色为王牌花色）的基础上，加入了逃跑、海盗、美人鱼与骷髅王四类特殊牌，形成经典的三角克制链（海盗胜数字、骷髅王胜海盗、美人鱼反杀骷髅王），新版还附带海怪、白鲸与战利品等可选模块。

桌游社区普遍将《骷髅王》视作最热闹的多人吃墩聚会款之一，节奏轻快、同时叫牌与临门翻车的节目效果很强，在 $4 \sim 6$ 人局尤为出彩，目前也可在 BGA 线上游玩；相应的，发牌运气与高人数下的场面混沌度都明显高于纯合作推理向的《星际探险队》。

## 海盐折纸 Sea Salt & Paper

**主要特征**：多人竞争；卡牌收集，成套收集，艺术性；适合聚会和推新。

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Board-Game-Light-Fun/sea-salt-paper.jpg)

《海盐折纸》以其独特的手绘折纸风格吸引眼球，规则简单、得分结构清晰：玩家通过收集相同颜色或类型的卡牌来组成得分组合，同时要判断何时喊出"最后一轮"来获得额外奖励。这应该是成套收集里最简单的桌游了，重度类似于 faraway，算是《自然和弦》、《森森不息》的推新版。当然和很多桌游一样，二人对弈时博弈性很强（既要构建自己的组合又要干扰对手的计划）而多人游戏时就比较混沌，会出现谁要站出来去卡领先方的问题。

正版的小盒不贵，不过我是在 BGA 线上游玩。整体体验轻松愉快，适合作为暖场游戏或休闲对局。

## 花砖物语 Azul

**主要特征**：多人竞争；拼图，成套收集，艺术性；适合聚会和推新。

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Board-Game-Light-Fun/azul-1.jpg)

《花砖物语》是极具代表性的拼砖游戏。玩家从厂房抽选颜色瓷砖摆放到自己墙格中，不仅要考虑自己得分，也要阻止别人。实物 token 以其精美的树脂花砖组件闻名，颜色绚丽、质感良好。游戏机制简单但决策深刻 ：拿取的花砖多余部分会落入地板行扣分，如何在完成墙面和避免扣分间平衡是关键。大于二人游戏时会变得非常混沌，大家往往混沌到最后几轮再开始计算，常见剧情是玩家在努力避开一坨非常大的自己无法接收的颜色。

这个游戏我在线上和线下都游玩过，我更喜欢在线下摸着花砖游玩，而且在盲抽袋的加持下 set up 非常容易。

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Board-Game-Light-Fun/azul-2.jpg)

## 格格不入 Blokus

**主要特征**：多人竞争；拼图，几何，棋类；经典入门抽象棋。

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Board-Game-Light-Fun/blokus.jpg)

《格格不入》是 Bernard Tavitian 于 $2000$ 年设计的经典空间几何抽象棋。棋盘为 $20 \times 20$ 方格，四名玩家各持 $21$ 块由 $1 \sim 5$ 格组成的多格骨牌（Polyomino），从棋盘四角出发轮流落子。核心规则极简却苛刻：**同色棋块之间只能顶点相接（角碰角），绝对不能共边（边碰边）**，而与对手颜色则可任意贴合。所有人都无法继续落子时终局，剩余方格数最少者胜（清空全部 $21$ 块另有额外加分）。

作为风靡全球的家庭与推新常青树，《格格不入》公认的魅力在于一分钟即可讲清规则，完全没有文字障碍与随机抽牌，前期抢占中腹通道、中后期互相锁死角落的空间博弈非常纯粹，四人局的攻防格局最为完整；短板则是开局定式相对固定，且多人局后期容易出现集体围堵领先者的局面。


## 三角格格不入 Blokus Trigon

**主要特征**：多人竞争；拼图，几何，棋类；六边形网格进阶版。

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Board-Game-Light-Fun/blokus-trigon.jpg)

《三角格格不入》是《格格不入》在 $2006$ 年推出的六边形网格衍生版。棋盘改为六边形大格网，棋块则换成 $22$ 块由 $1 \sim 6$ 个正三角形拼成的斜边多三角块（Polyiamond），并天然支持 $2 \sim 4$ 人游玩（三人局可直接启用内圈对称区域，避免了原版三人局的尴尬）。由于三角形边角呈 $60^\circ / 120^\circ$ 斜向排布，每块棋子的朝向与切入角度比方形网格丰富得多；线下游玩时也有人会按规则严格程度区分不同难度（例如严禁同色角碰边，或放宽为允许角碰边），借此调节盘面的封堵节奏。

BGG 社区普遍认为它在保留原版极简上手门槛的同时，凭借三角斜边带来了更高的空间构型变化与策略纵深（重度略高于原版），尤其是对 $3$ 人局的良好适配广受好评；相应的，斜向几何的视觉判读比直角方格更费眼力，棋块数量与形态的增加也略微拉高了单步思考时间。


## 战争之匣 War Chest

**主要特征**：分两组竞争；棋类；适合精通某项传统棋类的玩家。

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Board-Game-Light-Fun/war-chest.jpg)

《战争之匣》将卡牌构筑与区域控制巧妙结合，创造出了独特的策略体验。游戏开始时玩家从公共池中轮抽组建自己的军队，每个单位都有独特的技能和行动方式。通过袋构筑机制，玩家每回合从袋中抽取指令币来激活对应单位进行操作，既要考虑单位的战场部署，又要管理抽袋概率。游戏最大的亮点是高度的不对称性和丰富的策略维度。不同单位的组合能产生各种战术配合，而版图控制的目标迫使玩家在进攻和防守间找到平衡。

《战争之匣》在传统棋类的基础上增加了很多现代桌游的元素，适合 1v1 或者 2v。我在前几把里津津有味地探索兵种之间的 combo，但玩着玩着就发现它和传统棋类一样具有森严的等级制度。在大家都不具备充足经验的情况下，往往谁的搜索步数多，所以如果你和桌游搭子之间有很大的棋力差距，很快会失去对这个游戏的兴趣。

## 噤声寻宝记·地下墓穴 Clank!: Catacombs

**主要特征**：多人竞争；拼图，卡牌构筑；卡牌驱动的策略类拼图桌游。

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Board-Game-Light-Fun/clank_catacombs.jpg)

《噤声寻宝记》原作的地城是固定版图，《地下墓穴》则由随机抽取的板块在探索中逐步拼接而成，每局地图都不一样。游戏内核是卡牌构筑+地城探险：所有人从相同的起始牌库出发，途中购买新卡强化移动、战力和收入，不断深入地城抢神器和宝藏；很多强力牌会制造噪音（Clank!），噪音方块进龙袋后，会在龙暴怒时被抽出来咬人，而只有带着宝物活着逃回地面的人才能计分。游戏中我最喜欢的设计是：当某位玩家成功逃回地面或死在地穴时，他会在轮到他的回合化身巨龙进行一次打击，从而加速游戏结束的进程，防止优势玩家在地穴刷分。

这套系统把卡牌构筑与赌狗推险结合得相当巧妙：牌库强化提供了长线节奏规划，龙袋的威胁与深处的神器又不断诱惑玩家再多贪一步。社区普遍认为《地下墓穴》是系列中重开性最高的一作，随机板块彻底避免了固定版图的“背板最优解”；不过相对的，板块图标与细碎规则比原版更多，推新门槛高于《郎中闯江湖》这类纯赌狗游戏，而且死在深处直接零分的惩罚也较为严苛。

## 火力狂飙 Heat: Pedal to the Metal

**主要特征**：多人竞争；赛车；不是很重的策略类桌游

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Board-Game-Light-Fun/heat.jpg)

Heat 是一个上限很高的游戏，需要合理地控温、控牌、控冲刺，来让赛车跑得最快。精心设计的地图、灵活的过热机制、微缩的赛车模型，都给人很强的代入感。我们很早接触这个游戏但后来玩得很少，可能因为：

+   Heat 的高上限不在于即时决策而在于控制。我玩桌游更偏向娱乐，完全不想去记牌控牌。
+   Heat 给予落后者过多的补偿机制（无条件加速降温），非高玩间拉不开差距，过程欢乐，结局比较随机。

再次拾起这个游戏时我们已加上扩展，数值爆炸或效果爆炸的黑白牌赋予了游戏更高的灵活性。

## 礼尚往来 That's Not a Hat

**主要特征**：多人竞争；猜词；适合聚会和推新。

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Board-Game-Light-Fun/its-not-a-hat.jpg)

《礼尚往来》这个游戏的规则很简单，每张卡牌的正面印有一个图案，背面印有顺时针或逆时针的方向。卡牌在正常情况下都是暗置的，当前玩家要按照当前卡牌的背面方向指示传递给相邻玩家，并用一句话描述卡牌上的图案。接收者可以选择质疑，此时这张牌会被明置，根据猜对或者猜错惩罚对应的玩家。

简单的图案、场上等同于游戏人数的稀少卡牌、清晰甚至幼稚的规则——相信大家会和刚接触这个游戏的我一样，觉得能很轻易地记住全场流动的卡牌。玩了几把后我就意识到不对劲。这个游戏应该是巧妙地利用了人类记忆的弱点，除非我们刻意按某种规则来强行记忆，否则卡牌多次旋转后很容易就会忘记原始图案。

## 罪案疑云·天使之城 Detective City of Angels

**主要特征**：多人竞争；推理；适合推理聚会，有参与游戏的 DM。

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Board-Game-Light-Fun/detective_city_of_angels.jpg)

《罪案疑云·天使之城》是 1940 年代洛杉矶黑色电影风格的推理游戏。一名玩家扮演“幕后黑手” Chisel，手捧案件手册控制所有嫌疑人的应答；其他玩家扮演侦探，消耗行动点在版图上移动、搜查地点、问讯证人，共同推进游戏进度。侦探彼此是竞争关系，率先交出正确结案报告者胜。侦探问讯时，幕后黑手通过应答卡操纵嫌疑人在几种答复中选一种：他可以选择撒谎，但存在一些机制使得每名侦探有几次逼问真相的机会。

问讯环节是绝对的亮点：侦探可以当场质疑“你在撒谎”，质疑成功就能逼出真话并拿到该证人的把柄，质疑失败则反被 Chisel 拿捏——这一来一回的心智博弈，比《小城大案》的纯观察推理刺激得多，有点像有裁判的剧本杀。缺点也很明确：每个案件只能玩一次，剧透即作废；Chisel 的水平决定全场体验；少数事件是破案关键，所以调查的选择有运气成分。如果喜欢推理主题，又不喜欢《小城大案》这种合作模式，可以考虑玩这款游戏。

## 小城大案·罪恶都市 Micromacro Crime City

**主要特征**：多人合作；推理，闯关；适合人数少的聚会，特别是情侣。

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Board-Game-Light-Fun/micromacro-crime-city.jpg)

《小城大案》以其独特的巨幅犯罪城市地图和创意玩法脱颖而出。玩家在一张详细描绘城市各个角落的地图上，通过观察和推理来解决各种案件。每个案件都是一个独立的故事，需要玩家追踪人物的行动轨迹、发现关键线索、还原事件真相。游戏的魅力在于那种“侦探破案”的沉浸感。看着地图上密密麻麻的细节，一点点拼凑出案件的完整经过，很有成就感。案件难度循序渐进，后期案件还需要结合多个时间线的信息来推理。

这款游戏非常适合喜欢解谜和推理游戏的玩家，单人游玩和双人合作都很不错。体验下来主要有两个缺点，一是这张大地图对空间、灯光、视力和腰都有很大的要求，二是重开性约等于零所以不适合买来收藏。

## 时空神探·巴黎1920 Kronologic Paris 1920

**主要特征**：多人竞争；推理，纸笔；简易版的《X 行星之谜》。

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Board-Game-Light-Fun/kronologic-paris-1920.jpg)

《时空神探·巴黎1920》是 2024 年推出的纯物理逻辑推理游戏，背景设在巴黎歌剧院。案件的核心是还原一张“时间 $\times$ 地点 $\times$ 人物”的完整行程表：玩家轮流把某张人物打孔卡叠放到对应的地点板块上执行调查，每次调查都会同时给出两条线索——一条所有玩家共享（例如该地点在某时刻总共有几人），另一条透过孔洞仅由提问者自己看到（例如某位角色在该时刻的精确位置）。玩家在各自档板上整理排除，率先锁定案情答案者获胜。

这套“打孔卡叠放生成公私双轨信息”的物理机关在圈内颇受好评，最大的卖点就是完全摆脱了 APP 依赖，而且单局时间控制在 $30$ 分钟左右，门槛比《X 行星之谜》更低。不过社区讨论中常见的短板也很明确：基础盒只有三大剧本（共 $15$ 个案件），剧本通关后重开性远不如能无限随机生成的《X 行星之谜》，且整体推演链条偏轻，定位更接近面向新手或短时局的轻量推理作品。

## 荣耀之城 Citadels

**主要特征**：多人竞争；身份隐藏，资源运营；人数弹性大，适合聚会。

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Board-Game-Light-Fun/citadels.jpg)

《荣耀之城》是 Bruno Faidutti 设计的经典角色轮抽+城市建设游戏。每轮玩家依次秘密挑选角色卡（经典 $8$ 角色包括刺客、盗贼、魔术师、国王、主教、商人、建筑师、军阀），随后按角色编号顺序执行回合：获取金币或地区卡，并出资兴建建筑。角色之间存在强烈的直接克制，例如刺客可以直接令某角色跳过一整轮、盗贼偷光目标的金币、军阀付钱拆毁对手建筑。有玩家建满 $8$ 座建筑（少人局为 $7$ 座）后触发终局，按建筑造价与五色集齐等奖励计分。

作为问世二十余年的常青树，《荣耀之城》最公认的优势在于规则简洁、$2 \sim 8$ 人弹性极大，且 $2016$ 年新版直接内置了多达 $27$ 个可选角色与大量特殊地区卡，重开变化非常充足，目前也可在 BGA 线上游玩。社区中争议最大的点则是其强烈的“针对（Take-that）”体验——被刺客盲狙跳过一整回合或被盗贼洗劫往往挫败感极强，且 $6$ 人以上高人数局的单轮等待时间会明显拉长。

## 彩虹数列 TEN

**主要特征**：多人竞争；赌狗，成套收集，数字；适合聚会和推新。

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Board-Game-Light-Fun/ten.jpg)

《彩虹数列》把赌狗翻牌、成套收集与轻量拍卖揉进了一盒小巧的卡牌里。牌库包含四色 $1 \sim 9$ 的数字牌、货币牌与万能牌：轮到你的回合时可以不断翻牌，数字牌累加点数，货币牌会抵消数字点数并累加货币值，但**数字总和或货币总和任一超过 $10$ 都会直接爆掉**，本回合白干且翻出的数字牌全部流入公共市场。如果在爆掉前见好就收，则需二选一——拿走全部数字牌（并可花货币从市场买回一张），或者只拿货币留待后用；翻出万能牌时更会立刻触发一轮全场暗标拍卖。终局按每种颜色的最长连续顺子计分，凑齐整套更有额外加分。

桌游圈对《彩虹数列》的普遍评价是“有真实决策的进阶赌狗”：货币牌的“减点续命”和公开市场的补缺机制，让它比纯二选一的《印加宝藏》多了不少博弈和互动，万能牌拍卖也常能制造出不错的聚会氛围。短板在于核心回合框架依然围绕“翻或停”展开，策略天花板有限，更适合作为 $15 \sim 30$ 分钟的暖场或收尾小品。

## 画物语 Dixit

**主要特征**：多人竞争；艺术性，猜词；适合聚会，吃脑洞和默契。

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Board-Game-Light-Fun/dixit.jpg)

《画物语》几乎是现代艺术向聚会桌游的代名词，核心组件是一叠风格奇幻、意象丰富的手绘大卡。每轮由一名玩家担任讲述者，暗选一张手牌并给出一个线索（可以是一个词、一句话、甚至一句歌词或哼唱），其余玩家各自挑一张最贴合该线索的手牌混入其中，洗混亮出后由大家暗投哪张才是讲述者的原牌。本作最精妙的规则在于计分限制：**如果所有人都猜中，或者没有任何人猜中，讲述者本轮一分不得**，逼着讲述者把描述精准拿捏在“似懂非懂”的微妙尺度上。

在桌游社区中，《画物语》的美术水准和破冰能力公认属于第一梯队，庞大的扩展画包库也保证了极高的视觉新鲜感（配合《奥德赛》版本可支持至 $12$ 人）。但它也是公认极其“挑人群”的游戏：胜负几乎没有传统策略维度，完全依赖玩家之间的脑洞契合度与熟人默契，遇上风格对频的聚会气氛极佳，若桌上以偏爱严谨算分的玩家居多则容易冷场。


## 印加宝藏 Diamant

**主要特征**：多人竞争；赌狗；适合聚会。

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Board-Game-Light-Fun/diamant.jpg)

《印加宝藏》（美版名 *Incan Gold*）是极其纯粹的洞穴探险赌狗游戏。游戏共进行五轮，每轮逐张翻开探险卡：翻到宝石卡时，在洞玩家平分宝石、余数留在路上；翻到同一种灾难卡的第二张时，仍在洞中的玩家会直接失去本轮全部收获。每次翻牌前所有玩家同时暗选“继续前进”还是“见好就收”，撤离的玩家不仅能把宝石安全存入帐篷，还能平分路上残留的余宝，若某回合只有一人独自撤离甚至能独吞沿途的高分神器。

这款游戏公认的特点就是“极简规则、极致情绪”：两分钟就能讲完规则，轻松支持 $3 \sim 8$ 人同乐，BGA 上也有线上版，非常适合聚会破冰或作为大型桌游间的调剂。相应的，每回合本质上只有一个二元抉择，策略深度几乎为零，乐趣高度依赖现场读人和看同伴“贪心爆雷”的节目效果。（注：配图右侧线上结算截图出自民间仿制版《印加猫猫》。）

## 动物元老院 Zoo Vadis

**主要特征**：多人竞争；嘴炮，种族选择；人数弹性大，适合谈判爱好者。

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Board-Game-Light-Fun/zoo-vadis.jpg)

《动物元老院》是 Reiner Knizia 在 $2023$ 年对自己 $1992$ 年经典谈判游戏《你往何处去》（*Quo Vadis?*）的全面重制版。玩家扮演不同动物阵营，试图把自己的动物棋子从入口展区逐级推进到顶层的明星展区。每次晋升都必须通过当前展区的多数投票，于是拉票、交易桂冠（既是分数也是筹码）、交换承诺贯穿整局；新版还加入了非对称的动物技能（特点是只能用在其他玩家身上，天然催生交易）以及可用一枚桂冠收买的中立孔雀。终局不仅比拼桂冠总数，还硬性要求至少有一只动物成功进入明星展区才有资格获胜。

BGG 社区对《动物元老院》的评价相当高，普遍认为它在 $30 \sim 40$ 分钟的时长内把纯粹的谈判博弈做到了极高的精致度，新版对 $3$ 人局的适配和阵营技能设计也广受好评。不过它也是一部典型的纯嘴炮向作品，几乎没有任何隐蔽信息或资源引擎可言，所有胜负都发生在桌面上的讨价还价与临时同盟之中，对不爱谈判的玩家并不友好。

## 七来运转 Flip 7

**主要特征**：多人竞争；赌狗，数字；适合聚会。

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Board-Game-Light-Fun/flip-7.jpg)

《七来运转》是 $2024$ 年迅速爆红的轻量赌狗卡牌游戏（还入围了 $2025$ 年德国年度游戏大奖）。它的牌库构成非常巧妙：数字 $1 \sim 12$ 中，数字 $n$ 恰好有 $n$ 张（再加上 $1$ 张 $0$、若干加分/翻倍修正牌和特殊行动牌）。游戏流程类似二十一点，玩家轮流选择“继续要牌”或“停牌落袋”——一旦翻出与自己面前重复的数字就会立刻爆掉本轮归零；如果成功集齐 $7$ 张不重复的数字牌，则会立即结束本轮并额外获得 $+15$ 分。行动牌（冰冻强迫停牌、连翻三张、第二次机会免爆）则不断在场上制造反转，先达到 $200$ 分触发终局。

社区普遍将它视作新一代聚会毛线爆款：规则一分钟即可上手，三角分布的牌库设计让爆牌概率直观可感，高分牌风险大、低分牌安全但收益低，心理拉扯感很直接，BGA 上也非常热门。短板则和多数纯赌狗游戏一致，随机性极高、决策面窄，核心卖点是多人围观爆牌与甩功能牌的欢乐氛围。

## 快艇骰子 Yahtzee

**主要特征**：多人竞争；赌狗，数字，纸笔；纸笔骰游鼻祖。

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Board-Game-Light-Fun/yahtzee-1.jpg)

《快艇骰子》是 $1956$ 年问世的经典纸笔掷骰游戏（BGA 上以北欧规则变体 *Yatzy* 的名称提供线上版），堪称现代 Roll & Write 品类的鼻祖。每局共进行 $13$ 轮，每轮玩家掷 $5$ 颗六面骰，最多可重掷两次并任意锁定想要保留的骰子，随后在计分表上挑选一个尚未填写的空格记分：上半区为 $1 \sim 6$ 点累加（总计 $\ge 63$ 分可获 $+35$ 分奖励），下半区涵盖三条、四条、葫芦、小顺、大顺、全选以及五颗同点的 $50$ 分“快艇（Yahtzee）”。

社区对《快艇骰子》的定位非常清晰——极致的零门槛国民休闲游戏，几乎不挑人数，几秒钟就能教完规则，适合随手摸几把或在线消磨时间；但它完全没有玩家间直接互动，核心决策仅限于概率期望取舍与空格止损，整体策略上限和耐玩度都较为有限。

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Board-Game-Light-Fun/yahtzee-2.jpg)

## 遥远之地 Faraway

**主要特征**：多人竞争；卡牌打出，成套收集；休闲向算分。

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Board-Game-Light-Fun/faraway-1.jpg)

《遥远之地》是 $2024$ 年法国金鹅奖进阶组得主，规则核心极具辨识度。游戏共进行 $8$ 轮，每轮所有玩家同时从手牌暗选一张地区卡从左往右摆在面前：打出数字越小的玩家，下一轮从公共市场补牌的顺位越靠前；而只要打出的数字大于上一张，就能额外获得一张提供永久图标或分数的圣地卡。真正让这款游戏出圈的是终局的 **逆序结算机制**：所有地区卡扣置后，从右往左一张张翻开计分，每张卡的得分条件只能统计它右侧（以及圣地卡上）已经翻开的图标，越早打出的高分卡越依赖后半程的精准铺垫。

桌游圈公认《遥远之地》在 $15 \sim 20$ 分钟的体量里塞进了极高的巧思，逆向规划的脑力体验非常新鲜，且 BGA 线上版免去了手算的繁琐。常见评价也指出它的体验随人数变化较大：二人局下对顺位和公共牌列的卡位博弈感很强，而 $4 \sim 6$ 人局由于同时暗出牌，很难针对性卡人，整体偏向各自规划与抽牌博弈。

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Board-Game-Light-Fun/faraway-2.jpg)

## 城堡嘉年华 Castle Combo

**主要特征**：多人竞争；卡牌收集，拼图；轻量休闲。

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Board-Game-Light-Fun/castle-combo.jpg)

《城堡嘉年华》是 $2024$ 年颇受好评的轻量卡牌拼图游戏。桌面分城堡与村庄两排公共牌列，信使停在哪一排，当前玩家就只能从那一排买牌（可花费钥匙移动信使或刷新整排牌列）。买到的角色卡需要按正交相邻的规则摆进自己面前的 $3 \times 3$ 网格中，入场立即结算即时效果（赚金币、拿钥匙、提供买牌折扣等），放满 $9$ 张卡后统一结算每张卡底部的条件分（如按同盾徽数量、所在行列或相邻角色计分）。

在社区评价中，《城堡嘉年华》主打的就是“短平快、丝滑连招”：一局通常只需 $15 \sim 25$ 分钟，金币与钥匙的双重小经济配合 $3 \times 3$ 空间排布，决策节奏非常紧凑，BGA 上的开桌量也一直居高不下。不过它的定位非常纯粹——几乎没有直接玩家交互，且受限于轻量卡池与固定 $9$ 步流程，耐玩度与策略纵深不及中重策引擎构筑游戏。

## 马尼拉 Manila

**主要特征**：多人竞争；赌狗，拍卖；适合聚会。

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Board-Game-Light-Fun/manila.jpg)

《马尼拉》是 $2005$ 年的经典投机竞速桌游，玩家在三条满载货物（肉豆蔻、丝绸、人参、玉石）的货船之间押注盈利。每轮先通过竞拍选出“港务局长”：中标者决定三条货船的出发位置、以原价购入一张股票，并执掌本轮的三次掷骰推进。随后大家轮流派出手下占据各类收益位——登上船舱等待到港分钱、押注港口或修船厂、甚至当海盗半路劫船，或是花钱买保险对冲翻船风险。每轮货船抵达港口都会推高对应货物的股价，当任意一种货物股价涨到顶时游戏结束，资产最多者胜。

社区对《马尼拉》的共识非常鲜明：它把拍卖定价、风险对冲与掷骰赌博捏合得极富趣味性，港务局长的出价博弈以及“船快到岸还是快沉了”的集体围观掷骰，很能烘托 $4 \sim 5$ 人聚会的气氛。不过底层推进完全由骰子决定，策略只能优化期望而无法对抗极端的骰运波动，本质上依然是一款偏重热闹与随机性的投机游戏。

## 谁是牛头王 Take-5

**主要特征**：多人竞争；数字，卡牌打出；人数弹性大，适合聚会。

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Board-Game-Light-Fun/take-5.jpg)

《谁是牛头王》（原名 *6 nimmt!*）是 Wolfgang Kramer $1994$ 年的经典聚会卡牌。牌库共有 $1 \sim 104$ 的唯一数字牌，每张牌印有 $1 \sim 7$ 个不等的牛头（负分）。每轮所有玩家同时暗选一张手牌亮出，按数字从小到大依次接入桌面四行牌列中“行尾数字小于它且差值最小”的那一行末尾。如果某张牌成了该行的第 $6$ 张，打出者就必须收走前 $5$ 张并吃下上面的所有牛头；如果打出的数字比四行行尾都小，则必须任选一整行收走。

这款游戏之所以能畅销三十余年，核心在于极低的学习成本与 $2 \sim 10$ 人的超广人数覆盖（BGA 同样常年热门）。社区里有一个非常经典的共识：它在 $3 \sim 5$ 人局其实带有一定的记牌、算安全区间与心理博弈；但到了 $7 \sim 10$ 人的大聚会局，场上变量彻底失控，几乎变成纯看运气和笑点的“灾难模拟器”。

## 拉密 Rummikub

**主要特征**：多人竞争；数字，卡牌打出；经典数字麻将。

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Board-Game-Light-Fun/rummikub.jpg)

《拉密》诞生于上世纪七十年代，俗称“以色列麻将”或“数字麻将”。整套牌由四色 $1 \sim 13$ 各两副外加两张百搭牌组成。每名玩家首次出牌需要完成“破冰”（打出点数之和 $\ge 30$ 的合法牌组，即至少三张的同色顺子或异色同数）；破冰之后，玩家每回合不仅能把手牌拼上桌面，还可以**任意拆分、重组桌面上所有已有的合法组合**，只要回合结束时桌面所有牌组依然合法即可，出不了牌则需摸一张，率先清空手牌者胜。

作为风靡全球半个世纪的家庭桌游常青树，《拉密》公认的魅力在于“桌面全员共享重构”带来的强烈逻辑拼图感，且规则极易向长辈或非桌游玩家普及。但它在线下聚会中的老毛病同样人尽皆知：后期桌面牌组极其庞大时，非常容易触发分析瘫痪（AP），单人盯着桌面拆解数分钟会让其余玩家的等待体验明显变差。
