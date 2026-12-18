---
categories: Fun
cover: https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/covers/Adventure-Animation.jpg
date: 2020-11-01 00:01:01
description: 本文汇总了我追过的 26 部动漫（涵盖冒险剧情向与日常温情向），提供多维打分筛选表，并为每部作品附上配图、简介与个人简评（略有剧透）。
tags: [Collection, Animation]
title: 动漫推荐
updated: 2026-12-13
---

本文由原先的《冒险动漫推荐》与《日常动漫推荐》两篇聚合而成，共收录 **26 部动漫**（冒险剧情向 19 部、日常温情向 7 部）。开头提供支持多维筛选与排序的综合评分表，下方按原有推荐顺序列出每部作品的评分卡、配图、简介与个人简评（略有剧透）。

## 综合打分表格

<div id="ani-filter" class="ani-filter-box">
  <div class="ani-filter-row">
    <span class="ani-flabel">大类</span>
    <button class="ani-chip active" data-f="cat" data-v="all">全部</button>
    <button class="ani-chip" data-f="cat" data-v="冒险">冒险</button>
    <button class="ani-chip" data-f="cat" data-v="日常">日常</button>
    <span class="ani-sep"></span>
    <span class="ani-flabel">冒险世界观</span>
    <button class="ani-chip active" data-f="world" data-v="all">不限</button>
    <button class="ani-chip" data-f="world" data-v="超自然">超自然</button>
    <button class="ani-chip" data-f="world" data-v="架空">架空</button>
    <button class="ani-chip" data-f="world" data-v="异世界">异世界</button>
    <span class="ani-sep"></span>
    <span class="ani-flabel">均分</span>
    <span class="ani-range">
      <input type="number" id="ani-smin" class="ani-rinput" step="0.1" min="1.0" max="5.0" value="3.0" aria-label="最小均分" />
      <span class="ani-rdash">–</span>
      <input type="number" id="ani-smax" class="ani-rinput" step="0.1" min="1.0" max="5.0" value="5.0" aria-label="最大均分" />
    </span>
  </div>
  <div class="ani-filter-row">
    <span class="ani-flabel">题材<span class="ani-fhint">(多选)</span></span>
    <button class="ani-chip active" data-f="tag" data-v="all">不限</button>
    <button class="ani-chip" data-f="tag" data-v="战斗">战斗</button>
    <button class="ani-chip" data-f="tag" data-v="情感">情感</button>
    <button class="ani-chip" data-f="tag" data-v="科幻">科幻</button>
    <button class="ani-chip" data-f="tag" data-v="奇幻">奇幻</button>
    <button class="ani-chip" data-f="tag" data-v="推理">推理</button>
    <button class="ani-chip" data-f="tag" data-v="犯罪">犯罪</button>
    <button class="ani-chip" data-f="tag" data-v="校园">校园</button>
    <button class="ani-chip" data-f="tag" data-v="成长">成长</button>
    <button class="ani-chip" data-f="tag" data-v="轻松">轻松</button>
  </div>
  <div class="ani-filter-row">
    <span class="ani-flabel">首播年份<span class="ani-fhint">(含各季)</span></span>
    <button class="ani-chip active" data-f="era" data-v="all">全部</button>
    <button class="ani-chip" data-f="era" data-v="2006-2010">2010前</button>
    <button class="ani-chip" data-f="era" data-v="2011-2015">2011–2015</button>
    <button class="ani-chip" data-f="era" data-v="2016-2019">2016–2019</button>
    <button class="ani-chip" data-f="era" data-v="2020-2026">2020+</button>
    <span class="ani-range">
      <input type="number" id="ani-ymin" class="ani-rinput ani-yinput" step="1" min="2006" max="2026" value="2006" aria-label="最早首播年份" />
      <span class="ani-rdash">–</span>
      <input type="number" id="ani-ymax" class="ani-rinput ani-yinput" step="1" min="2006" max="2026" value="2026" aria-label="最晚首播年份" />
    </span>
  </div>
  <div class="ani-filter-foot">
    <div class="ani-sort-group">
      <span class="ani-flabel">排序</span>
      <button class="ani-chip active" data-sort="default">默认推荐</button>
      <button class="ani-chip" data-sort="avg-desc">均分 ↓</button>
      <button class="ani-chip" data-sort="set-desc">设定 ↓</button>
      <button class="ani-chip" data-sort="plot-desc">剧情 ↓</button>
      <button class="ani-chip" data-sort="char-desc">人物 ↓</button>
      <button class="ani-chip" data-sort="depth-desc">深度 ↓</button>
      <button class="ani-chip" data-sort="art-desc">作画 ↓</button>
      <button class="ani-chip" data-sort="date-desc">首播 ↓</button>
    </div>
    <div class="ani-meta-right">
      <span id="ani-count">显示 26 / 26 部</span>
      <button class="ani-reset" id="ani-reset-btn">重置</button>
    </div>
  </div>
</div>

| 番剧 | 分类 | 题材 | 设定 | 剧情 | 人物 | 深度 | 作画 | 均分 | 首播 |
| :--: | :--: | :--: | :--: | :--: | :--: | :--: | :--: | :--: | :--: |
| [命运石之门](#命运石之门) | 冒险·超自然 | 科幻·情感 | 5.0 | 5.0 | 4.0 | 3.5 | 3.5 | 4.2 | 2011 / 2018 |
| [进击的巨人](#进击的巨人) | 冒险·架空 | 战斗·成长 | 5.0 | 5.0 | 4.5 | 4.0 | 3.5 | 4.4 | 2013 / 2017 / 2018 / 2019 / 2020 / 2022 / 2023 |
| [死亡笔记](#死亡笔记) | 冒险·超自然 | 推理·犯罪 | 5.0 | 4.0 | 4.5 | 4.5 | 3.5 | 4.3 | 2006 |
| [鬼灭之刃](#鬼灭之刃) | 冒险·架空 | 战斗·成长 | 4.0 | 4.5 | 4.5 | 3.0 | 4.0 | 4.0 | 2019 / 2021 / 2023 / 2024 / 2025 |
| [刀剑神域](#刀剑神域) | 冒险·异世界 | 科幻·情感 | 4.0 | 4.5 | 4.5 | 3.5 | 3.5 | 4.0 | 2012 / 2014 / 2018 / 2019 |
| [JOJO的奇妙冒险](#JOJO的奇妙冒险) | 冒险·超自然 | 战斗·奇幻 | 4.5 | 5.0 | 4.5 | 3.0 | 3.5 | 4.1 | 2012 / 2014 / 2016 / 2018 / 2021 / 2026 |
| [咒术回战](#咒术回战) | 冒险·架空 | 战斗·奇幻 | 4.5 | 4.5 | 4.0 | 3.0 | 3.5 | 3.9 | 2020 / 2023 / 2026 |
| [天狼 Sirius the Jaeger](#天狼-Sirius-the-Jaeger) | 冒险·架空 | 战斗·奇幻 | 4.5 | 4.5 | 4.0 | 3.0 | 4.0 | 4.0 | 2018 |
| [darling in the franxx](#darling-in-the-franxx) | 冒险·架空 | 科幻·战斗·情感 | 4.5 | 5.0 | 3.5 | 4.0 | 3.5 | 4.1 | 2018 |
| [罪恶王冠](#罪恶王冠) | 冒险·架空 | 科幻·战斗·情感 | 4.5 | 4.5 | 3.5 | 4.0 | 3.0 | 3.9 | 2011 |
| [异度侵入 ID:INVADED](#异度侵入-ID-INVADED) | 冒险·超自然 | 科幻·推理 | 5.0 | 4.5 | 3.5 | 3.5 | 3.5 | 4.0 | 2020 |
| [Fate Stay Night](#Fate-Stay-Night) | 冒险·架空 | 奇幻·战斗·情感 | 4.0 | 3.5 | 3.5 | 3.5 | 5.0 | 3.9 | 2014 / 2015 |
| [某科学的超电磁炮](#某科学的超电磁炮) | 冒险·超自然 | 科幻·校园 | 5.0 | 4.0 | 4.5 | 2.5 | 3.5 | 3.9 | 2009 / 2013 / 2020 |
| [Overlord](#Overlord) | 冒险·异世界 | 奇幻·战斗 | 4.0 | 4.0 | 3.5 | 3.5 | 3.5 | 3.7 | 2015 / 2018 / 2022 |
| [宝石之国](#宝石之国) | 冒险·异世界 | 奇幻·战斗·成长 | 4.0 | 3.5 | 4.5 | 4.0 | 3.0 | 3.8 | 2017 |
| [六花的勇者](#六花的勇者) | 冒险·异世界 | 奇幻·推理 | 4.0 | 3.5 | 4.5 | 3.5 | 3.0 | 3.7 | 2015 |
| [博多豚骨拉面](#博多豚骨拉面) | 冒险·超自然 | 推理·犯罪 | 5.0 | 4.0 | 3.5 | 3.0 | 3.0 | 3.7 | 2018 |
| [Re:从零开始的异世界生活](#Re-从零开始的异世界生活) | 冒险·异世界 | 奇幻·情感 | 5.0 | 4.0 | 3.5 | 2.5 | 3.0 | 3.6 | 2016 / 2020 / 2021 / 2024 / 2025 / 2026 |
| [魔法禁书目录](#魔法禁书目录) | 冒险·超自然 | 奇幻·科幻 | 4.5 | 3.5 | 4.0 | 2.5 | 3.0 | 3.5 | 2008 / 2010 / 2018 |
| [Clannad](#Clannad) | 日常 | 情感·成长·校园 | 3.0 | 4.5 | 4.5 | 5.0 | 2.5 | 3.9 | 2007 / 2008 |
| [ReLIFE](#ReLIFE) | 日常 | 成长·情感·校园 | 4.5 | 4.0 | 4.0 | 4.0 | 3.5 | 4.0 | 2016 / 2018 |
| [工作细胞](#工作细胞) | 日常 | 轻松 | 5.0 | 3.0 | 3.5 | 3.0 | 3.5 | 3.6 | 2018 / 2021 |
| [干物妹！小埋](#干物妹！小埋) | 日常 | 轻松·校园 | 4.0 | 3.5 | 4.5 | 2.5 | 3.5 | 3.6 | 2015 / 2017 |
| [月色真美](#月色真美) | 日常 | 情感·校园 | 3.0 | 3.0 | 5.0 | 2.5 | 3.0 | 3.3 | 2017 |
| [白色相簿](#白色相簿) | 日常 | 情感·校园 | 3.0 | 3.0 | 5.0 | 2.5 | 3.0 | 3.3 | 2013 |
| [欢迎来到实力主义至上的教室](#欢迎来到实力主义至上的教室) | 日常 | 校园·推理 | 4.5 | 3.0 | 4.0 | 2.0 | 3.0 | 3.3 | 2017 / 2022 / 2024 / 2026 |

<style>
.ani-filter-box {
  margin: 14px 0 12px;
  padding: 12px 14px;
  border-radius: 10px;
  background: rgba(128, 138, 156, 0.07);
  border: 1px solid rgba(128, 138, 156, 0.22);
  font-size: 13px;
  line-height: 1.5;
}
.ani-filter-row, .ani-filter-foot {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
}
.ani-filter-row + .ani-filter-row { margin-top: 8px; }
.ani-filter-foot {
  margin-top: 10px;
  padding-top: 9px;
  border-top: 1px dashed rgba(128, 138, 156, 0.28);
  justify-content: space-between;
}
.ani-sort-group, .ani-meta-right {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
}
.ani-flabel {
  font-weight: 600;
  opacity: 0.72;
  margin-right: 2px;
  font-size: 12px;
}
.ani-fhint {
  font-weight: 400;
  opacity: 0.8;
  font-size: 11px;
  margin-left: 1px;
}
.ani-sep {
  width: 1px;
  height: 14px;
  background: rgba(128, 138, 156, 0.3);
  margin: 0 4px;
}
.ani-chip {
  padding: 2px 10px;
  border-radius: 999px;
  border: 1px solid rgba(128, 138, 156, 0.35);
  background: transparent;
  color: inherit;
  font-size: 12.5px;
  cursor: pointer;
  transition: all 0.15s ease;
}
.ani-chip:hover { border-color: #49b1f5; color: #49b1f5; }
.ani-chip.active { background: #3b78b8; border-color: #3b78b8; color: #fff; font-weight: 600; }
.ani-range {
  display: inline-flex;
  align-items: center;
  gap: 4px;
}
.ani-rinput {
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
.ani-yinput { width: 52px; }
.ani-rinput::-webkit-outer-spin-button,
.ani-rinput::-webkit-inner-spin-button { -webkit-appearance: none; margin: 0; }
.ani-rinput:focus { outline: none; border-color: #3b78b8; }
.ani-rdash { opacity: 0.6; font-size: 12px; }
#ani-count { font-size: 12.5px; opacity: 0.78; font-weight: 500; font-variant-numeric: tabular-nums; }
.ani-reset {
  padding: 2px 9px;
  border-radius: 6px;
  border: 1px solid rgba(128, 138, 156, 0.35);
  background: transparent;
  color: inherit;
  font-size: 12px;
  cursor: pointer;
}
.ani-reset:hover { border-color: #d9534f; color: #d9534f; }
.ani-enhanced-table { font-size: 13.5px; }
.ani-enhanced-table th,
.ani-enhanced-table td {
  padding: 7px 6px !important;
  white-space: nowrap;
}
.ani-enhanced-table td:first-child {
  white-space: normal;
  min-width: 120px;
}
.ani-enhanced-table td:last-child {
  white-space: normal;
  min-width: 96px;
  max-width: 158px;
}
.ani-year-wrap {
  display: inline-flex;
  flex-wrap: wrap;
  gap: 3px;
  justify-content: center;
  align-items: center;
}
.ani-year-pill {
  display: inline-block;
  padding: 1px 5px;
  border-radius: 4px;
  font-size: 11px;
  line-height: 1.4;
  font-variant-numeric: tabular-nums;
  background: rgba(128, 138, 156, 0.13);
  color: inherit;
  cursor: pointer;
  transition: transform 0.12s ease, box-shadow 0.12s ease, opacity 0.12s ease;
}
.ani-year-pill:hover { transform: translateY(-1px); color: #3b78b8; }
[data-theme="dark"] .ani-year-pill:hover { color: #8ec5ff; }
.ani-year-pill.matched { background: rgba(59, 120, 184, 0.18); color: #2b5f94; box-shadow: inset 0 0 0 1.2px currentColor; font-weight: 700; }
[data-theme="dark"] .ani-year-pill.matched { background: rgba(98, 164, 232, 0.24); color: #8ec5ff; }
.ani-year-wrap.has-filter > :not(.matched) { opacity: 0.42; }
.ani-enhanced-table td:nth-child(n+4) { font-variant-numeric: tabular-nums; }
.ani-score-hi { font-weight: 700; color: #d9534f; }
[data-theme="dark"] .ani-score-hi { color: #f79aa7; }
.ani-avg-badge {
  display: inline-block;
  min-width: 34px;
  padding: 1px 6px;
  border-radius: 6px;
  font-weight: 700;
  font-size: 12px;
  color: #fff;
  text-align: center;
  font-variant-numeric: tabular-nums;
}
.ani-avg-s { background: #d9534f; }
.ani-avg-a { background: #3b78b8; }
.ani-avg-b { background: #7b8794; }
.ani-pill-wrap {
  display: inline-flex;
  flex-wrap: nowrap;
  gap: 3px;
  justify-content: center;
  align-items: center;
}
.ani-cat-pill, .ani-tag-pill {
  display: inline-block;
  padding: 1px 6px;
  font-size: 11.5px;
  line-height: 1.45;
  font-weight: 500;
  white-space: nowrap;
  cursor: pointer;
  transition: transform 0.12s ease, box-shadow 0.12s ease, opacity 0.12s ease;
}
.ani-cat-pill { border-radius: 999px; }
.ani-tag-pill { border-radius: 4px; }
.ani-cat-pill:hover, .ani-tag-pill:hover { transform: translateY(-1px); filter: brightness(0.95); }
.ani-cat-pill.matched, .ani-tag-pill.matched { box-shadow: inset 0 0 0 1.5px currentColor; font-weight: 700; filter: saturate(1.3) contrast(1.08); }
.ani-pill-wrap.has-filter > :not(.matched) { opacity: 0.45; }
.ani-c-adv { background: rgba(59, 120, 184, 0.13); color: #2b5f94; }
.ani-c-day { background: rgba(54, 144, 114, 0.15); color: #226b54; }
.ani-w-sup { background: rgba(126, 91, 166, 0.15); color: #64408f; }
.ani-w-alt { background: rgba(209, 73, 91, 0.14);  color: #a8283b; }
.ani-w-ise { background: rgba(217, 130, 43, 0.15); color: #a85d12; }
[data-theme="dark"] .ani-c-adv { background: rgba(98, 164, 232, 0.18); color: #8ec5ff; }
[data-theme="dark"] .ani-c-day { background: rgba(82, 189, 152, 0.18); color: #7ee0be; }
[data-theme="dark"] .ani-w-sup { background: rgba(169, 134, 214, 0.20); color: #cbb2f0; }
[data-theme="dark"] .ani-w-alt { background: rgba(235, 112, 128, 0.20); color: #f79aa7; }
[data-theme="dark"] .ani-w-ise { background: rgba(240, 165, 85, 0.18);  color: #f5bb7a; }
.ani-t-act  { background: rgba(209, 73, 91, 0.14);  color: #a8283b; }
.ani-t-emo  { background: rgba(219, 88, 142, 0.14); color: #a62b63; }
.ani-t-sci  { background: rgba(29, 132, 196, 0.14); color: #156599; }
.ani-t-fan  { background: rgba(142, 84, 196, 0.15); color: #6d38a3; }
.ani-t-mys  { background: rgba(88, 101, 212, 0.14); color: #3f4cb3; }
.ani-t-cri  { background: rgba(110, 125, 145, 0.15); color: #475569; }
.ani-t-sch  { background: rgba(42, 157, 114, 0.14); color: #1c7554; }
.ani-t-gro  { background: rgba(217, 130, 43, 0.15); color: #a85d12; }
.ani-t-sol  { background: rgba(181, 142, 34, 0.16); color: #8a680c; }
[data-theme="dark"] .ani-t-act { background: rgba(235, 112, 128, 0.18); color: #f79aa7; }
[data-theme="dark"] .ani-t-emo { background: rgba(240, 125, 175, 0.18); color: #f5a3c7; }
[data-theme="dark"] .ani-t-sci { background: rgba(70, 175, 240, 0.18);  color: #7ec8f8; }
[data-theme="dark"] .ani-t-fan { background: rgba(178, 124, 232, 0.20); color: #cfa6f7; }
[data-theme="dark"] .ani-t-mys { background: rgba(125, 138, 240, 0.20); color: #a5b0ff; }
[data-theme="dark"] .ani-t-cri { background: rgba(160, 174, 192, 0.18); color: #cbd5e1; }
[data-theme="dark"] .ani-t-sch { background: rgba(75, 195, 148, 0.18);  color: #7ce0b8; }
[data-theme="dark"] .ani-t-gro { background: rgba(240, 165, 85, 0.18);  color: #f5bb7a; }
[data-theme="dark"] .ani-t-sol { background: rgba(220, 185, 78, 0.18);  color: #ebd07c; }
.ani-empty-row td { text-align: center; padding: 20px !important; opacity: 0.65; }
.ani-card {
  margin: 10px 0 14px;
  padding: 11px 14px;
  border-radius: 10px;
  background: rgba(128, 138, 156, 0.06);
  border: 1px solid rgba(128, 138, 156, 0.20);
  font-size: 13px;
  line-height: 1.5;
}
.ani-card-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding-bottom: 8px;
  margin-bottom: 9px;
  border-bottom: 1px dashed rgba(128, 138, 156, 0.25);
}
.ani-card-tags {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 5px;
}
.ani-card-tags span {
  display: inline-block;
  padding: 1px 8px;
  border-radius: 999px;
  font-size: 11.5px;
  background: rgba(128, 138, 156, 0.13);
  color: inherit;
  opacity: 0.9;
}
.ani-card-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  font-size: 12px;
}
.ani-card-date {
  opacity: 0.75;
  font-variant-numeric: tabular-nums;
}
.ani-back-top {
  font-size: 11.5px;
  opacity: 0.72;
  text-decoration: none !important;
  color: inherit !important;
  padding: 1px 6px;
  border-radius: 5px;
  border: 1px solid rgba(128, 138, 156, 0.30);
  transition: all 0.15s ease;
}
.ani-back-top:hover { opacity: 1; border-color: #3b78b8; color: #3b78b8 !important; }
[data-theme="dark"] .ani-back-top:hover { border-color: #8ec5ff; color: #8ec5ff !important; }
.ani-bars {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 8px 12px;
}
@media (max-width: 680px) {
  .ani-bars { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
.ani-bar {
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
}
.ani-bar b {
  font-weight: 600;
  font-size: 12px;
  opacity: 0.76;
  flex: 0 0 auto;
}
.ani-bar i {
  position: relative;
  display: block;
  flex: 1 1 auto;
  height: 7px;
  border-radius: 999px;
  background: rgba(128, 138, 156, 0.22);
  overflow: hidden;
  font-style: normal;
}
.ani-bar i::after {
  content: "";
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: var(--p, 0%);
  border-radius: 999px;
  background: #3b78b8;
}
.ani-bar.hi i::after { background: #d9534f; }
.ani-bar.low i::after { background: #8c99a6; }
[data-theme="dark"] .ani-bar i::after { background: #62a4e8; }
[data-theme="dark"] .ani-bar.hi i::after { background: #eb7080; }
[data-theme="dark"] .ani-bar.low i::after { background: #8f9ead; }
.ani-bar em {
  font-style: normal;
  font-size: 12px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  opacity: 0.88;
  flex: 0 0 auto;
}
.ani-bar.hi em { color: #d9534f; opacity: 1; }
[data-theme="dark"] .ani-bar.hi em { color: #f79aa7; }
</style>
<script data-pjax>
(function initAniTable() {
  const box = document.getElementById('ani-filter');
  if (!box || box.dataset.bound === '1') return;
  let el = box.nextElementSibling;
  while (el && el.tagName !== 'TABLE' && !el.querySelector('table')) el = el.nextElementSibling;
  const table = el ? (el.tagName === 'TABLE' ? el : el.querySelector('table')) : null;
  if (!table || !table.tBodies[0]) return;
  box.dataset.bound = '1';
  table.classList.add('ani-enhanced-table');

  const tbody = table.tBodies[0];
  const origRows = Array.from(tbody.rows);
  const total = origRows.length;

  const WORLD_CLS = { '超自然': 'ani-w-sup', '架空': 'ani-w-alt', '异世界': 'ani-w-ise' };
  const TAG_CLS = {
    '战斗': 'ani-t-act', '情感': 'ani-t-emo', '科幻': 'ani-t-sci',
    '奇幻': 'ani-t-fan', '推理': 'ani-t-mys', '犯罪': 'ani-t-cri',
    '校园': 'ani-t-sch', '成长': 'ani-t-gro', '轻松': 'ani-t-sol'
  };

  const YMIN_DEF = 2006, YMAX_DEF = 2026;
  const ERA_RANGES = {
    'all': [YMIN_DEF, YMAX_DEF],
    '2006-2010': [2006, 2010],
    '2011-2015': [2011, 2015],
    '2016-2019': [2016, 2019],
    '2020-2026': [2020, 2026]
  };

  const items = origRows.map((tr, idx) => {
    const tds = tr.cells;
    const catParts = tds[1].textContent.trim().split(/[·、,/，\s]+/).filter(Boolean);
    const cat = catParts[0] || '冒险';
    const world = catParts[1] || '';
    const tags = tds[2].textContent.trim().split(/[·、,/，\s]+/).filter(Boolean);
    const setScore = parseFloat(tds[3].textContent.trim()) || 0;
    const plotScore = parseFloat(tds[4].textContent.trim()) || 0;
    const charScore = parseFloat(tds[5].textContent.trim()) || 0;
    const depthScore = parseFloat(tds[6].textContent.trim()) || 0;
    const artScore = parseFloat(tds[7].textContent.trim()) || 0;
    const avgScore = parseFloat(tds[8].textContent.trim()) || 0;
    const dateRaw = tds[9].textContent.trim();
    const years = Array.from(new Set((dateRaw.match(/\d{4}/g) || []).map(Number))).sort((a, b) => a - b);
    const firstYear = years.length ? years[0] : 0;
    const latestYear = years.length ? years[years.length - 1] : 0;

    const catCls = cat === '日常' ? 'ani-c-day' : 'ani-c-adv';
    tds[1].innerHTML = '<span class="ani-pill-wrap">' +
      '<span class="ani-cat-pill ' + catCls + '" data-f="cat" data-v="' + cat + '" title="点击筛选大类">' + cat + '</span>' +
      (world ? '<span class="ani-cat-pill ' + (WORLD_CLS[world] || '') + '" data-f="world" data-v="' + world + '" title="点击筛选冒险世界观">' + world + '</span>' : '') +
      '</span>';
    tds[2].innerHTML = '<span class="ani-pill-wrap">' + tags.map(t =>
      '<span class="ani-tag-pill ' + (TAG_CLS[t] || '') + '" data-f="tag" data-v="' + t + '" title="点击筛选题材">' + t + '</span>'
    ).join('') + '</span>';

    [3, 4, 5, 6, 7].forEach(i => {
      const v = parseFloat(tds[i].textContent.trim());
      if (v >= 5.0 - 1e-6) tds[i].classList.add('ani-score-hi');
    });

    const avgCls = avgScore >= 4.1 - 1e-6 ? 'ani-avg-s' : (avgScore >= 3.9 - 1e-6 ? 'ani-avg-a' : 'ani-avg-b');
    tds[8].innerHTML = '<span class="ani-avg-badge ' + avgCls + '">' + avgScore.toFixed(1) + '</span>';
    tds[9].innerHTML = '<span class="ani-year-wrap">' + years.map(y =>
      '<span class="ani-year-pill" data-f="year-exact" data-v="' + y + '" title="点击筛选 ' + y + ' 年首播（含多季）">' + y + '</span>'
    ).join('') + '</span>';

    return { tr, idx, cat, world, tags, setScore, plotScore, charScore, depthScore, artScore, avgScore, years, firstYear, latestYear };
  });

  const SMIN_DEF = 3.0, SMAX_DEF = 5.0;
  const state = { cat: 'all', world: 'all', tags: new Set(), era: 'all', yMin: YMIN_DEF, yMax: YMAX_DEF, sMin: SMIN_DEF, sMax: SMAX_DEF, sort: 'default' };
  const countEl = document.getElementById('ani-count');
  const sMinEl = document.getElementById('ani-smin');
  const sMaxEl = document.getElementById('ani-smax');
  const yMinEl = document.getElementById('ani-ymin');
  const yMaxEl = document.getElementById('ani-ymax');

  function matchEraFromRange(yMin, yMax) {
    for (const [k, [lo, hi]] of Object.entries(ERA_RANGES)) {
      if (yMin === lo && yMax === hi) return k;
    }
    return '';
  }

  function syncChips() {
    box.querySelectorAll('.ani-chip[data-f]').forEach(b => {
      const k = b.dataset.f, v = b.dataset.v;
      if (k === 'tag') b.classList.toggle('active', v === 'all' ? state.tags.size === 0 : state.tags.has(v));
      else b.classList.toggle('active', state[k] === v);
    });
    box.querySelectorAll('.ani-chip[data-sort]').forEach(b => b.classList.toggle('active', b.dataset.sort === state.sort));
  }

  function applyFilterAction(key, val, toggleSingle) {
    if (key === 'tag') {
      if (val === 'all') state.tags.clear();
      else if (state.tags.has(val)) state.tags.delete(val);
      else state.tags.add(val);
    } else if (key === 'world') {
      state.world = (toggleSingle && state.world === val) ? 'all' : val;
      if (state.world !== 'all' && state.cat === '日常') state.cat = 'all';
    } else if (key === 'cat') {
      state.cat = (toggleSingle && state.cat === val) ? 'all' : val;
      if (state.cat === '日常') state.world = 'all';
    } else if (key === 'era') {
      const next = (toggleSingle && state.era === val) ? 'all' : val;
      state.era = next;
      const [lo, hi] = ERA_RANGES[next] || [YMIN_DEF, YMAX_DEF];
      state.yMin = lo; state.yMax = hi;
      yMinEl.value = String(lo);
      yMaxEl.value = String(hi);
    } else if (key === 'year-exact') {
      const y = Number(val);
      if (state.yMin === y && state.yMax === y) {
        state.yMin = YMIN_DEF; state.yMax = YMAX_DEF;
      } else {
        state.yMin = y; state.yMax = y;
      }
      state.era = matchEraFromRange(state.yMin, state.yMax);
      yMinEl.value = String(state.yMin);
      yMaxEl.value = String(state.yMax);
    } else {
      state[key] = (toggleSingle && state[key] === val) ? 'all' : val;
    }
    syncChips();
    render();
  }

  function render() {
    const emptyRow = tbody.querySelector('.ani-empty-row');
    if (emptyRow) emptyRow.remove();

    const hasYearFilter = state.yMin > YMIN_DEF || state.yMax < YMAX_DEF;
    let visible = items.filter(it => {
      if (state.cat !== 'all' && it.cat !== state.cat) return false;
      if (state.world !== 'all' && it.world !== state.world) return false;
      for (const t of state.tags) {
        if (!it.tags.includes(t)) return false;
      }
      if (hasYearFilter && !it.years.some(y => y >= state.yMin && y <= state.yMax)) return false;
      if (it.avgScore < state.sMin - 1e-6 || it.avgScore > state.sMax + 1e-6) return false;
      return true;
    });

    if (state.sort === 'avg-desc') visible.sort((a, b) => b.avgScore - a.avgScore || a.idx - b.idx);
    else if (state.sort === 'set-desc') visible.sort((a, b) => b.setScore - a.setScore || b.avgScore - a.avgScore || a.idx - b.idx);
    else if (state.sort === 'plot-desc') visible.sort((a, b) => b.plotScore - a.plotScore || b.avgScore - a.avgScore || a.idx - b.idx);
    else if (state.sort === 'char-desc') visible.sort((a, b) => b.charScore - a.charScore || b.avgScore - a.avgScore || a.idx - b.idx);
    else if (state.sort === 'depth-desc') visible.sort((a, b) => b.depthScore - a.depthScore || b.avgScore - a.avgScore || a.idx - b.idx);
    else if (state.sort === 'art-desc') visible.sort((a, b) => b.artScore - a.artScore || b.avgScore - a.avgScore || a.idx - b.idx);
    else if (state.sort === 'date-desc') visible.sort((a, b) => b.firstYear - a.firstYear || b.latestYear - a.latestYear || a.idx - b.idx);
    else visible.sort((a, b) => a.idx - b.idx);

    const visSet = new Set(visible.map(v => v.tr));
    const hasCatFilter = state.cat !== 'all' || state.world !== 'all';
    const hasTagFilter = state.tags.size > 0;
    items.forEach(it => {
      const show = visSet.has(it.tr);
      it.tr.style.display = show ? '' : 'none';
      if (show) {
        const catWrap = it.tr.cells[1].querySelector('.ani-pill-wrap');
        const tagWrap = it.tr.cells[2].querySelector('.ani-pill-wrap');
        const yearWrap = it.tr.cells[9].querySelector('.ani-year-wrap');
        if (catWrap) catWrap.classList.toggle('has-filter', hasCatFilter);
        if (tagWrap) tagWrap.classList.toggle('has-filter', hasTagFilter);
        if (yearWrap) yearWrap.classList.toggle('has-filter', hasYearFilter);
        it.tr.querySelectorAll('[data-f="cat"]').forEach(el => el.classList.toggle('matched', state.cat === el.dataset.v));
        it.tr.querySelectorAll('[data-f="world"]').forEach(el => el.classList.toggle('matched', state.world === el.dataset.v));
        it.tr.querySelectorAll('[data-f="tag"]').forEach(el => el.classList.toggle('matched', state.tags.has(el.dataset.v)));
        it.tr.querySelectorAll('[data-f="year-exact"]').forEach(el => {
          const y = Number(el.dataset.v);
          el.classList.toggle('matched', hasYearFilter && y >= state.yMin && y <= state.yMax);
        });
      }
    });
    visible.forEach(it => tbody.appendChild(it.tr));

    if (visible.length === 0) {
      const tr = document.createElement('tr');
      tr.className = 'ani-empty-row';
      tr.innerHTML = '<td colspan="10">没有符合当前筛选条件的动漫，可点击右侧「重置」查看全部。</td>';
      tbody.appendChild(tr);
    }
    countEl.textContent = '显示 ' + visible.length + ' / ' + total + ' 部';
  }

  box.addEventListener('click', (e) => {
    const btn = e.target.closest('button');
    if (!btn) return;
    if (btn.id === 'ani-reset-btn') {
      state.cat = 'all'; state.world = 'all'; state.tags.clear();
      state.era = 'all'; state.yMin = YMIN_DEF; state.yMax = YMAX_DEF;
      state.sMin = SMIN_DEF; state.sMax = SMAX_DEF; state.sort = 'default';
      sMinEl.value = SMIN_DEF.toFixed(1);
      sMaxEl.value = SMAX_DEF.toFixed(1);
      yMinEl.value = String(YMIN_DEF);
      yMaxEl.value = String(YMAX_DEF);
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

  function onRangeInput() {
    const sMin = parseFloat(sMinEl.value), sMax = parseFloat(sMaxEl.value);
    state.sMin = Number.isFinite(sMin) ? sMin : -Infinity;
    state.sMax = Number.isFinite(sMax) ? sMax : Infinity;
    render();
  }
  function onYearRangeInput() {
    const yMin = parseInt(yMinEl.value, 10), yMax = parseInt(yMaxEl.value, 10);
    state.yMin = Number.isFinite(yMin) ? yMin : YMIN_DEF;
    state.yMax = Number.isFinite(yMax) ? yMax : YMAX_DEF;
    state.era = matchEraFromRange(state.yMin, state.yMax);
    syncChips();
    render();
  }
  sMinEl.addEventListener('input', onRangeInput);
  sMaxEl.addEventListener('input', onRangeInput);
  yMinEl.addEventListener('input', onYearRangeInput);
  yMaxEl.addEventListener('input', onYearRangeInput);

  render();
})();
</script>

## 冒险与剧情向

### 命运石之门

<div class="ani-card">
  <div class="ani-card-head">
    <div class="ani-card-tags"><span>时间旅行</span><span>剧情</span><span>爱情</span></div>
    <div class="ani-card-meta"><span class="ani-card-date">补完：2017.07.12（第一季）</span><span class="ani-avg-badge ani-avg-s">4.2</span><a class="ani-back-top" href="#综合打分表格">↑ 总表</a></div>
  </div>
  <div class="ani-bars">
    <div class="ani-bar hi"><b>设定</b><i style="--p:100%"></i><em>5.0</em></div>
    <div class="ani-bar hi"><b>剧情</b><i style="--p:100%"></i><em>5.0</em></div>
    <div class="ani-bar"><b>人物</b><i style="--p:80%"></i><em>4.0</em></div>
    <div class="ani-bar low"><b>深度</b><i style="--p:70%"></i><em>3.5</em></div>
    <div class="ani-bar low"><b>作画</b><i style="--p:70%"></i><em>3.5</em></div>
  </div>
</div>

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Adventure-Animation/%E5%91%BD%E8%BF%90%E7%9F%B3%E4%B9%8B%E9%97%A8.jpg)

**剧情简介**：“这一切都是命运石之门的选择！”男主冈部是一个疯狂而中二的科学家，一直致力于时间机器的开发。在一次意外中他切入了另外一条世界线，从而开始了时间旅行；在助手牧濑红莉栖的帮助下，他成功掌握了时空跳跃的方法，并不断与未来试图窃取时间机器统治世界的 SERN 作斗争。然而由于世界线的收束，他发现无论怎样改变过去，这条世界线里他的青梅竹马真由里都会死去……一次次尝试后他终于跳回了原来的世界线，却意外发现此线他的知音牧濑必定会死亡。最终男主成功解决了这个“送命题”，跳到了美好的 R 世界线。

**个人简评**：石头门绝对是浑然一体的神作！初看前几集可能会因为不知所云而弃坑，但只要坚持下去，所有剧情会连成一条直线，之前的种种伏笔都跃然纸上，爱好科幻的话绝对不能错过。这部番里的爱情也特别深刻：冈部每次时空跳跃时只有自己保留记忆，但无论他位于何时何地，都有一个理解他的牧濑在倾听他、协助他。毫无疑问，无论在哪个世界线，牧濑红莉栖都是他最信赖的人——**陪伴是最长情的告白**。

### 进击的巨人

<div class="ani-card">
  <div class="ani-card-head">
    <div class="ani-card-tags"><span>剧情</span><span>战斗</span></div>
    <div class="ani-card-meta"><span class="ani-card-date">补完：2019.07.07-08.06（1-3季）</span><span class="ani-avg-badge ani-avg-s">4.4</span><a class="ani-back-top" href="#综合打分表格">↑ 总表</a></div>
  </div>
  <div class="ani-bars">
    <div class="ani-bar hi"><b>设定</b><i style="--p:100%"></i><em>5.0</em></div>
    <div class="ani-bar hi"><b>剧情</b><i style="--p:100%"></i><em>5.0</em></div>
    <div class="ani-bar"><b>人物</b><i style="--p:90%"></i><em>4.5</em></div>
    <div class="ani-bar"><b>深度</b><i style="--p:80%"></i><em>4.0</em></div>
    <div class="ani-bar low"><b>作画</b><i style="--p:70%"></i><em>3.5</em></div>
  </div>
</div>

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Adventure-Animation/%E8%BF%9B%E5%87%BB%E7%9A%84%E5%B7%A8%E4%BA%BA.jpg)

**剧情简介（严重剧透预警）**：《进击的巨人》构建了一个人与巨人战斗的庞大世界观：

+ **第一季**：人类在巨人面前极其弱小，建造起高达 50 米的城墙以牺牲自由换取和平。10 岁的少年艾伦·耶格尔对墙外世界充满好奇，一心想加入调查军团。某天越过墙壁的超大型巨人出现，“和平”瞬间土崩瓦解，艾伦与青梅竹马三笠、好友阿尔敏进入新兵训练营，踏上了与巨人战斗之路。
+ **第二季**：艾伦在意外中发现自己也能变成巨人。起初大家对他极不信任，他靠真诚一步步重获认可，协同调查军团抵御巨人入侵；与此同时，巨人的起源迷雾重重，人类内部也潜伏着巨人的奸细……
+ **第三季**：埃尔文团长指挥调查军团与巨人展开殊死搏斗，巨人的真相逐渐揭开——原来巨人是人变的，墙外还有更广阔的世界……

**个人简评**：**《进击的巨人》是名副其实的神作**，有战斗、有剧情、有催泪、有人性，令人叹为观止。作者的伟大之处在于从一开始就构思好了整个世界观，前两季埋下的大量伏笔揭晓时全都在情理之中，剧情让人欲罢不能，连追三季大呼过瘾。人物刻画同样极为出色：

+ 艾伦虽然前期深陷情商低、脑筋直的常规男主套路，让人看得有点窝火；
+ 阿尔敏的成长最令我喜欢——作为全剧智商担当，他原本性格懦弱腼腆，却在一次次历练中学会坚强，第三季甚至拼死保护艾伦，让人敬佩至极；
+ 三笠对艾伦呵护备至，武艺高强又心思细腻、懂得感恩；还有外表冷酷内心温柔的利威尔兵长、当机立断取舍得当的埃尔文团长……

### 死亡笔记

<div class="ani-card">
  <div class="ani-card-head">
    <div class="ani-card-tags"><span>剧情</span><span>犯罪</span><span>推理</span></div>
    <div class="ani-card-meta"><span class="ani-card-date">补完：2020.11.08</span><span class="ani-avg-badge ani-avg-s">4.3</span><a class="ani-back-top" href="#综合打分表格">↑ 总表</a></div>
  </div>
  <div class="ani-bars">
    <div class="ani-bar hi"><b>设定</b><i style="--p:100%"></i><em>5.0</em></div>
    <div class="ani-bar"><b>剧情</b><i style="--p:80%"></i><em>4.0</em></div>
    <div class="ani-bar"><b>人物</b><i style="--p:90%"></i><em>4.5</em></div>
    <div class="ani-bar"><b>深度</b><i style="--p:90%"></i><em>4.5</em></div>
    <div class="ani-bar low"><b>作画</b><i style="--p:70%"></i><em>3.5</em></div>
  </div>
</div>

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Adventure-Animation/%E6%AD%BB%E4%BA%A1%E7%AC%94%E8%AE%B01.jpg)

**剧情简介**：日本警视厅厅长夜神总一郎的儿子夜神月在高中时就有极强的推理能力和正义感，想要构建没有犯罪的完美世界。某天死神路克把死亡笔记本掉在人间，被夜神月捡到——只要写上人名并回忆其相貌就能控制死亡时间与死因。于是夜神月开始不断杀戮新闻里的凶恶罪犯，被称为“基拉”。神秘人物 $L$ 来到日本追查基拉，夜神月却机缘巧合加入了由 $L$ 和他父亲组成的“基拉作战指挥部”，两人你来我往明争暗斗，中途还出现了能力更强的第二基拉……最终 $L$ 棋差一招被杀，但他的继承者又卷土重来。

**个人简评**：作者在死亡笔记本的规则设定上下足了功夫，不仅讲清如何杀人、转借、见到死神等基本问题，还列举了大量细节来封堵漏洞、提高剧情严密性。

夜神月是充满争议的亦正亦邪角色，双商超群（和 $L$ 同为日本高考第一名），推理和决断能力极强；主流观点视他为连环杀人犯，但我依然很尊重和钦佩他的执念，他配得上“基拉”这个称号（最终棋差一招实在难受）。其他角色也刻画深刻：夜神总一郎代表“绝对正义”，被解职后身处险境仍拒绝用枪；$L$ 秉持传统正义，多次用直觉和间接证据锁定夜神月却因证据不足与惺惺相惜而犹豫，终遭杀害；最惨的当属第二基拉弥海砂，两次用余下一半寿命换取死神之眼，却一直被夜神月利用和伤害。

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Adventure-Animation/%E6%AD%BB%E4%BA%A1%E7%AC%94%E8%AE%B02.jpg)

### 鬼灭之刃

<div class="ani-card">
  <div class="ani-card-head">
    <div class="ani-card-tags"><span>剧情</span><span>冒险</span><span>战斗</span></div>
    <div class="ani-card-meta"><span class="ani-card-date">补完：2019.09</span><span class="ani-avg-badge ani-avg-a">4.0</span><a class="ani-back-top" href="#综合打分表格">↑ 总表</a></div>
  </div>
  <div class="ani-bars">
    <div class="ani-bar"><b>设定</b><i style="--p:80%"></i><em>4.0</em></div>
    <div class="ani-bar"><b>剧情</b><i style="--p:90%"></i><em>4.5</em></div>
    <div class="ani-bar"><b>人物</b><i style="--p:90%"></i><em>4.5</em></div>
    <div class="ani-bar low"><b>深度</b><i style="--p:60%"></i><em>3.0</em></div>
    <div class="ani-bar"><b>作画</b><i style="--p:80%"></i><em>4.0</em></div>
  </div>
</div>

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Adventure-Animation/%E9%AC%BC%E7%81%AD%E4%B9%8B%E5%88%83.jpg)

**剧情简介**：卖炭少年灶门炭治郎平凡幸福的日常在恶鬼袭击那天彻底破碎——母亲与四个弟妹惨遭杀害，唯一生还的妹妹祢豆子异变成了鬼。在猎鬼人指引下，炭治郎背起尚存理智的妹妹踏上旅程，历经艰苦剑术修行与赌命试炼加入“鬼杀队”，结识了胆怯却擅长昏睡中出剑的我妻善逸、赤裸上身双刀流的嘴平伊之助等伙伴，并将联合传说中的“柱”们向鬼王鬼舞辻无惨发起总攻。

**个人简评**：《鬼灭之刃》营造了一个存在食人鬼的架空世界，炭治郎为了替父母报仇、让妹妹变回人类毅然踏入险境，在历练中不断变强并揭开身世。炭治郎真正兼顾了温柔与强大——面对穷凶极恶的鬼毫不犹豫拼死斩杀，却在挥刀后仍会为鬼吊唁，祈祷他们早日升天。为了体现战斗的真实与残酷，很多画面都非常壮烈，剧情大开大阖。

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Adventure-Animation/%E9%AC%BC%E7%81%AD%E4%B9%8B%E5%88%832.jpg)

### 刀剑神域

<div class="ani-card">
  <div class="ani-card-head">
    <div class="ani-card-tags"><span>冒险</span><span>爱情</span><span>剧情</span></div>
    <div class="ani-card-meta"><span class="ani-card-date">补完：2017.09.18（第一季）</span><span class="ani-avg-badge ani-avg-a">4.0</span><a class="ani-back-top" href="#综合打分表格">↑ 总表</a></div>
  </div>
  <div class="ani-bars">
    <div class="ani-bar"><b>设定</b><i style="--p:80%"></i><em>4.0</em></div>
    <div class="ani-bar"><b>剧情</b><i style="--p:90%"></i><em>4.5</em></div>
    <div class="ani-bar"><b>人物</b><i style="--p:90%"></i><em>4.5</em></div>
    <div class="ani-bar low"><b>深度</b><i style="--p:70%"></i><em>3.5</em></div>
    <div class="ani-bar low"><b>作画</b><i style="--p:70%"></i><em>3.5</em></div>
  </div>
</div>

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Adventure-Animation/%E5%88%80%E5%89%91%E7%A5%9E%E5%9F%9F.jpg)

**剧情简介**：完全潜行式虚拟现实游戏 SAO 正式上线，内测玩家桐人使用 NERvGear 登入四小时后，“登出”指令突然消失。游戏设计者宣布这是死亡游戏，唯有打倒“艾恩葛朗特”顶楼头目达成完全攻略才能离开。桐人一路攻略，与血盟骑士团副团长亚丝娜坠入爱河，并最终击败设计者解放了玩家。然而亚丝娜却被须乡囚禁在另一款游戏 ALO 中并面临强行结婚，桐人立即登入 ALO 拯救自己的公主。

**个人简评**：作者很早就精准预言了 VR 与 AR 技术的发展潜力，基于此的冒险设定非常有趣。可惜 SAO 的 100 层还没攻完就结束了，有点遗憾呢 QAQ。由于太憎恶须乡，不想看女主受辱也不想看桐人在 ALO 拼命挣扎，我就跳过了 ALO 部分直接看了结尾 ┭┮﹏┭┮，好在最后他们幸福地在一起了，还有一个萌炸的孩子~ 特别特别喜欢亚丝娜这个形象 (≧o≦)！她坐在桐人肩上去森林里逛的那一幕真是萌炸啦，啊啊啊好想偷偷吻一下右图！

### JOJO的奇妙冒险

<div class="ani-card">
  <div class="ani-card-head">
    <div class="ani-card-tags"><span>冒险</span><span>战斗</span><span>剧情</span></div>
    <div class="ani-card-meta"><span class="ani-card-date">补完：2017.09.18（第四、五季）</span><span class="ani-avg-badge ani-avg-s">4.1</span><a class="ani-back-top" href="#综合打分表格">↑ 总表</a></div>
  </div>
  <div class="ani-bars">
    <div class="ani-bar"><b>设定</b><i style="--p:90%"></i><em>4.5</em></div>
    <div class="ani-bar hi"><b>剧情</b><i style="--p:100%"></i><em>5.0</em></div>
    <div class="ani-bar"><b>人物</b><i style="--p:90%"></i><em>4.5</em></div>
    <div class="ani-bar low"><b>深度</b><i style="--p:60%"></i><em>3.0</em></div>
    <div class="ani-bar low"><b>作画</b><i style="--p:70%"></i><em>3.5</em></div>
  </div>
</div>

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Adventure-Animation/JOJO.jpg)

**剧情简介**：

+ **第四部《不灭钻石》**：乔瑟夫·乔斯达的私生子东方仗助在杜王町的奇遇。他的替身“疯狂钻石”能修复一切未死亡物体（唯独不能修复自身），与广濑康一、虹村亿泰以及前来的空条承太郎一同守护小镇安危。
+ **第五部《黄金之风》**：DIO 之子乔鲁诺·乔巴纳在意大利的奇遇。厌恶黑帮恶行的他立志混入高层净化组织，凭借可将无生命体变为生命的“黄金体验”，与布加拉提小队（布加拉提、阿帕基、米斯达、纳兰迦、福葛）经历种种奇妙冒险。
+ **第六部《石之海》**：空条承太郎 19 岁的女儿徐伦因遭诬陷进入女子监狱，前来探望的父亲却被夺走记忆与替身能力，徐伦放弃越狱机会，留在“石造的大海”中与敌人斗智斗勇。

**个人简评**：非常喜欢 JOJO 后几部的替身设定，每个人的能力都各有妙用，编剧充分挖掘了各种应用场景，让剧情既荒诞又合乎情理，人物性格也入木三分。一开始完全接受不了浮夸怪诞的画风，还时不时给你来个变色，习惯了也就那样。JOJO 细节表达极具特色，诞生了无数名梗和金句：

+ **JOJO 立**：人物站立姿势略奇怪，却有难以模仿的潇洒之感；
+ **JOJO 的奇妙比喻**：“就像是穿着新内裤迎接新年来到的早晨一样爽呢”，“快让她像冬眠的鲶鱼一样安静下来”，“就像掰断铅笔时发出咔的一声一样理所当然”……
+ “JOJO，我不想再做人了！” / “人类的赞歌就是勇气的赞歌！人类的伟大之处就是勇气的伟大之处！”

### 咒术回战

<div class="ani-card">
  <div class="ani-card-head">
    <div class="ani-card-tags"><span>冒险</span><span>战斗</span><span>剧情</span></div>
    <div class="ani-card-meta"><span class="ani-card-date">补完：2019.05</span><span class="ani-avg-badge ani-avg-a">3.9</span><a class="ani-back-top" href="#综合打分表格">↑ 总表</a></div>
  </div>
  <div class="ani-bars">
    <div class="ani-bar"><b>设定</b><i style="--p:90%"></i><em>4.5</em></div>
    <div class="ani-bar"><b>剧情</b><i style="--p:90%"></i><em>4.5</em></div>
    <div class="ani-bar"><b>人物</b><i style="--p:80%"></i><em>4.0</em></div>
    <div class="ani-bar low"><b>深度</b><i style="--p:60%"></i><em>3.0</em></div>
    <div class="ani-bar low"><b>作画</b><i style="--p:70%"></i><em>3.5</em></div>
  </div>
</div>

**剧情简介**：人类产生的负面情感化为诅咒潜入日常，成为蔓延世界的祸源。普通高中生虎杖悠仁某天为救同伴吃下了特级咒物“两面宿傩之指”，让诅咒寄宿于自己灵魂之中；随后在最强咒术师五条悟的指引下进入「东京都立咒术高等专门学校」，结识众多队友并踏上无法回头的征程。

**个人简评**：《咒术回战》的框架和《天狼》《鬼灭之刃》类似，都是主角团在黑暗势力蔓延的世界里历练成长、守护人类。主角团各负绝技各具特色（钉崎野蔷薇、伏黑惠、五条悟、夜蛾正道等），此外还有「京都府立咒术高等专门学校」与主角团亦敌亦友、勾心斗角。不过作为最强咒术师，五条悟的一切都过于无敌，直接把这部番拉成了爽番 = =。

### 天狼 Sirius the Jaeger

<div class="ani-card">
  <div class="ani-card-head">
    <div class="ani-card-tags"><span>冒险</span><span>战斗</span><span>剧情</span></div>
    <div class="ani-card-meta"><span class="ani-card-date">补完：2018.09.29</span><span class="ani-avg-badge ani-avg-a">4.0</span><a class="ani-back-top" href="#综合打分表格">↑ 总表</a></div>
  </div>
  <div class="ani-bars">
    <div class="ani-bar"><b>设定</b><i style="--p:90%"></i><em>4.5</em></div>
    <div class="ani-bar"><b>剧情</b><i style="--p:90%"></i><em>4.5</em></div>
    <div class="ani-bar"><b>人物</b><i style="--p:80%"></i><em>4.0</em></div>
    <div class="ani-bar low"><b>深度</b><i style="--p:60%"></i><em>3.0</em></div>
    <div class="ani-bar"><b>作画</b><i style="--p:80%"></i><em>4.0</em></div>
  </div>
</div>

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Adventure-Animation/%E5%A4%A9%E7%8B%BC.jpg)

**剧情简介**：故事发生在昭和初期，是一场狼人与吸血鬼之间的冤仇。身为狼人与人类混血的主人公尤里被吸血鬼摧毁了故乡，成为专职狩猎吸血鬼的“猎人”。随着剧情推进，尤里的身世之谜逐步揭开，他也与久未蒙面的哥哥重逢，并围绕天狼族圣器“天狼之匣”与吸血鬼展开殊死搏斗。

**个人简评**：很喜欢《天狼》的作画风格和剧情展开，完全被帅气的尤里迷住（啊尤里真是太帅帅帅帅了，疯狂舔屏！）。狼人在危机时刻迸发强大力量的设定很好叙事，尤里的哥哥也深入人心——即便套路，他仍是武艺高强的战士、温柔的哥哥、顾全大局懂得牺牲的天狼族人。最遗憾的是前期铺得太开，最后收势不住赶紧刹车，有种烂尾的感觉。

### darling in the franxx

<div class="ani-card">
  <div class="ani-card-head">
    <div class="ani-card-tags"><span>科幻</span><span>剧情</span><span>战斗</span><span>情感</span></div>
    <div class="ani-card-meta"><span class="ani-card-date">补完：2018.07.08</span><span class="ani-avg-badge ani-avg-s">4.1</span><a class="ani-back-top" href="#综合打分表格">↑ 总表</a></div>
  </div>
  <div class="ani-bars">
    <div class="ani-bar"><b>设定</b><i style="--p:90%"></i><em>4.5</em></div>
    <div class="ani-bar hi"><b>剧情</b><i style="--p:100%"></i><em>5.0</em></div>
    <div class="ani-bar low"><b>人物</b><i style="--p:70%"></i><em>3.5</em></div>
    <div class="ani-bar"><b>深度</b><i style="--p:80%"></i><em>4.0</em></div>
    <div class="ani-bar low"><b>作画</b><i style="--p:70%"></i><em>3.5</em></div>
  </div>
</div>

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Adventure-Animation/%E5%9B%BD%E5%AE%B6%E9%98%9F.jpg)

**剧情简介**：“他们拥有梦想。总有一天，飞向广阔天空的梦想。知晓被玻璃遮盖的这片天空有多么遥远。”遥远的未来，人类开采岩浆能源并将城市转入地下，经改造得以永生却令生育沦为多余；为对抗开采引发的“叫龙”袭击，人类在荒废大地上建立移动要塞“种植园”，培养“孩子们”驾驶兵器“弗兰克斯”出战。曾被称为神童的 016 号少年广失去了驾驶能力，直到某天遇见额头长着两根艳丽双角的神秘少女 02，从此踏上拯救世界的道路。

**个人简评**：这种战斗 + 情感 + 未来幻想的番正合我胃口咩……国家队世界观铺得很宏大，对未来科技高度发达后“改造身体、抑制情感、换取永生是否还能称之为人”以及无节制开采能源逼出叫龙的讽刺都挺有深意。13 部队的孩子们本被严格禁止产生情感，却在广和莓的带领下经历危难、缔结羁绊，最终幸存下来重新学会耕种与繁衍、变回真正的人类，是一个温情美妙的故事。爱情线同样瞩目——广与莓青梅竹马，却一眼爱上“天降”02，后来才揭晓两人儿时在槲寄生树下的约定。

当然也有明显缺憾：核心机甲“弗兰克斯”画得特别丑，前几集打斗粗糙差点劝退；而且最后几集铺得太大，人类和叫龙联手打外星人有点收不住，坑没填好。

### 罪恶王冠

<div class="ani-card">
  <div class="ani-card-head">
    <div class="ani-card-tags"><span>科幻</span><span>剧情</span><span>战斗</span><span>情感</span></div>
    <div class="ani-card-meta"><span class="ani-card-date">补完：2017.10.09</span><span class="ani-avg-badge ani-avg-a">3.9</span><a class="ani-back-top" href="#综合打分表格">↑ 总表</a></div>
  </div>
  <div class="ani-bars">
    <div class="ani-bar"><b>设定</b><i style="--p:90%"></i><em>4.5</em></div>
    <div class="ani-bar"><b>剧情</b><i style="--p:90%"></i><em>4.5</em></div>
    <div class="ani-bar low"><b>人物</b><i style="--p:70%"></i><em>3.5</em></div>
    <div class="ani-bar"><b>深度</b><i style="--p:80%"></i><em>4.0</em></div>
    <div class="ani-bar low"><b>作画</b><i style="--p:60%"></i><em>3.0</em></div>
  </div>
</div>

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Adventure-Animation/%E7%BD%AA%E6%81%B6%E7%8E%8B%E5%86%A0.jpg)

**剧情简介**：2029 年日本爆发天启病毒陷入无政府状态，由超国家组织“GHQ”武力介入统治。普通高中生樱满集意外搭救少女楪祈，右手获得了 **取出别人体内“空洞”** 的力量（空洞是反映个人性格的专属武器，取出时本人休克，破坏则会死亡），由此加入葬仪社追随年轻首领恙神涯为解放日本而战。女二之死让集不再善良，他选择成为冷血残酷的“王”（印证标题“罪恶王冠”），并在革命深入后发现一切祸患竟源自父母、姐姐与恙神涯，而自己爱上的楪祈也只是姐姐的复制品……

**个人简评**：一气呵成追完！主流评价认为《罪恶王冠》塞了太多元素导致后期逻辑混乱、有些烂尾，但我依然想把它抬到“神作”高度，印象最深的有四点：

1. **空洞设定**：类似《超电磁炮》的超能力，每人专属、充满新鲜感；恙神涯能看穿空洞，樱满集能取出空洞，让剧情层次陡增。
2. **心理转变**：樱满集从单纯善良到亲历部下违命、喜欢自己的女二牺牲，最终坚定“淘汰弱者以成全多数人幸福”的残酷统治理念，心理变化极其丰满。
3. **人物之间复杂的情感纠葛**。
4. **由“天启病毒”导出的“救赎”主题**。

### 异度侵入 ID:INVADED

<div class="ani-card">
  <div class="ani-card-head">
    <div class="ani-card-tags"><span>剧情</span><span>战斗</span><span>推理</span></div>
    <div class="ani-card-meta"><span class="ani-card-date">补完：2020.07</span><span class="ani-avg-badge ani-avg-a">4.0</span><a class="ani-back-top" href="#综合打分表格">↑ 总表</a></div>
  </div>
  <div class="ani-bars">
    <div class="ani-bar hi"><b>设定</b><i style="--p:100%"></i><em>5.0</em></div>
    <div class="ani-bar"><b>剧情</b><i style="--p:90%"></i><em>4.5</em></div>
    <div class="ani-bar low"><b>人物</b><i style="--p:70%"></i><em>3.5</em></div>
    <div class="ani-bar low"><b>深度</b><i style="--p:70%"></i><em>3.5</em></div>
    <div class="ani-bar low"><b>作画</b><i style="--p:70%"></i><em>3.5</em></div>
  </div>
</div>

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Adventure-Animation/%E5%BC%82%E5%BA%A6%E4%BE%B5%E5%85%A5.png)

**剧情简介**：利用杀意检测系统“罔象女”侦查犯罪的组织通称“仓”。神探酒井户作为“罔象女”的操作员潜入犯人深层心理构成的“杀意世界（井）”展开推理，不断追寻频发的凶恶案件以及幕后连续杀人鬼制造者“约翰·沃克”的踪迹。

**个人简评**：经典的快节奏推理番，看得根本停不下来。“操作员通过睡眠入侵犯人精神世界进行推理”这个设定很精彩，期待第二季！

### Fate Stay Night

<div class="ani-card">
  <div class="ani-card-head">
    <div class="ani-card-tags"><span>剧情</span><span>战斗</span><span>爱情</span></div>
    <div class="ani-card-meta"><span class="ani-card-date">补完：2017.11.03</span><span class="ani-avg-badge ani-avg-a">3.9</span><a class="ani-back-top" href="#综合打分表格">↑ 总表</a></div>
  </div>
  <div class="ani-bars">
    <div class="ani-bar"><b>设定</b><i style="--p:80%"></i><em>4.0</em></div>
    <div class="ani-bar low"><b>剧情</b><i style="--p:70%"></i><em>3.5</em></div>
    <div class="ani-bar low"><b>人物</b><i style="--p:70%"></i><em>3.5</em></div>
    <div class="ani-bar low"><b>深度</b><i style="--p:70%"></i><em>3.5</em></div>
    <div class="ani-bar hi"><b>作画</b><i style="--p:100%"></i><em>5.0</em></div>
  </div>
</div>

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Adventure-Animation/UBW2.jpg)

> 上图右侧是女朋友送我的 Saber 手办！

**剧情简介**：宏幅巨制 Fate 系列的代表动画之一。圣杯是传说中可实现一切愿望的宝物，由 7 名魔术师（Master）分别与 7 位分属不同职阶的英灵使魔（Servant）缔结契约互相厮杀，唯有最后胜出的一组能获得圣杯。卫宫切嗣的养子卫宫士郎偶然与剑士 Saber 缔结契约卷入圣杯战争，与另一位 Master 远坂凛“相爱相杀”，在惊险争夺中不断叩问并坚定自己的理想。

**个人简评**：这一期 Fate 实在制作精良，连一片雪、一团火焰都有炫酷的 3D 效果，帧数爆炸！圣杯战争的设定很宏大，可惜 TV 集数有限，剧情转折偏快还有提升空间。最触动我的是卫宫士郎的“理想”——他一直渴望“让所有人都能活着幸福”，哪怕认清所谓“正义”往往要牺牲少数人成全多数人，直到最后也未曾放弃追寻内心。哎，番里的男主怎么都这样呀，心地善良敢于吃苦，~~虽然情商低但都可以把妹归~~。下图是我曾经的桌面，为吾王和远坂凛打 call！！！

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Adventure-Animation/UBW1.jpg)

### 某科学的超电磁炮

<div class="ani-card">
  <div class="ani-card-head">
    <div class="ani-card-tags"><span>科幻</span><span>剧情</span><span>校园</span></div>
    <div class="ani-card-meta"><span class="ani-card-date">补完：2017.06（1-2季） / 2020.10.27（超炮 T）</span><span class="ani-avg-badge ani-avg-a">3.9</span><a class="ani-back-top" href="#综合打分表格">↑ 总表</a></div>
  </div>
  <div class="ani-bars">
    <div class="ani-bar hi"><b>设定</b><i style="--p:100%"></i><em>5.0</em></div>
    <div class="ani-bar"><b>剧情</b><i style="--p:80%"></i><em>4.0</em></div>
    <div class="ani-bar"><b>人物</b><i style="--p:90%"></i><em>4.5</em></div>
    <div class="ani-bar low"><b>深度</b><i style="--p:50%"></i><em>2.5</em></div>
    <div class="ani-bar low"><b>作画</b><i style="--p:70%"></i><em>3.5</em></div>
  </div>
</div>

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Adventure-Animation/%E8%B6%85%E7%82%AE3.jpg)

**剧情简介**：《魔法禁书目录》外传，聚焦科学侧大本营“学园都市”的种种事件。这里的学生拥有空间移动、超电磁炮、空力使等各色超能力；剧情围绕善良傲娇的顶尖超能力者御坂美琴展开，她在看似轻松的校园日常里逐渐发现学园都市高层的阴谋，不断追寻内心并扛起属于自己的责任。

**个人简评**：超炮虽是魔禁番外，人气却远高于正传。它大幅减少了魔法侧戏份，更聚焦校园生活、超能力设定以及四名主角间的友情；支线没那么庞杂，观感比魔禁好太多。人物刻画也很生动——傲娇的御坂、坏坏的黑子……表白泪爷和御坂~

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Adventure-Animation/%E8%B6%85%E7%82%AE1.jpg)

### Overlord

<div class="ani-card">
  <div class="ani-card-head">
    <div class="ani-card-tags"><span>冒险</span><span>剧情</span><span>战斗</span></div>
    <div class="ani-card-meta"><span class="ani-card-date">补完：2019.10（第一、二季）</span><span class="ani-avg-badge ani-avg-b">3.7</span><a class="ani-back-top" href="#综合打分表格">↑ 总表</a></div>
  </div>
  <div class="ani-bars">
    <div class="ani-bar"><b>设定</b><i style="--p:80%"></i><em>4.0</em></div>
    <div class="ani-bar"><b>剧情</b><i style="--p:80%"></i><em>4.0</em></div>
    <div class="ani-bar low"><b>人物</b><i style="--p:70%"></i><em>3.5</em></div>
    <div class="ani-bar low"><b>深度</b><i style="--p:70%"></i><em>3.5</em></div>
    <div class="ani-bar low"><b>作画</b><i style="--p:70%"></i><em>3.5</em></div>
  </div>
</div>

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Adventure-Animation/Overlord.jpg)

**剧情简介**：虚拟现实体感网游《YGGDRASIL》即将停服，玩家铃木悟在等待系统强制登出时意外穿越至异世界，还化身为拥有骷髅外表的最强魔法师。NPC 们纷纷拥有了自我意志，纳萨力克之外则是从未见过的全新异世界；主人公为寻找曾经的同伴，以公会名“安兹·乌尔·恭”自称，率领绝对忠诚的部下向新地域进军。

**个人简评**：刚开始看时骨王的外貌有点劝退，但很快就被他坏坏贱贱的性格圈粉。Overlord 世界观极其宏大，能充分领略作者天马行空的想象力；看这部番很像读“爽文”，明明手握无限强大的战力，却依然小心翼翼、步步为营地攻略各个世界。

### 宝石之国

<div class="ani-card">
  <div class="ani-card-head">
    <div class="ani-card-tags"><span>剧情</span><span>战斗</span><span>人性</span></div>
    <div class="ani-card-meta"><span class="ani-card-date">补完：2018.07.24</span><span class="ani-avg-badge ani-avg-b">3.8</span><a class="ani-back-top" href="#综合打分表格">↑ 总表</a></div>
  </div>
  <div class="ani-bars">
    <div class="ani-bar"><b>设定</b><i style="--p:80%"></i><em>4.0</em></div>
    <div class="ani-bar low"><b>剧情</b><i style="--p:70%"></i><em>3.5</em></div>
    <div class="ani-bar"><b>人物</b><i style="--p:90%"></i><em>4.5</em></div>
    <div class="ani-bar"><b>深度</b><i style="--p:80%"></i><em>4.0</em></div>
    <div class="ani-bar low"><b>作画</b><i style="--p:60%"></i><em>3.0</em></div>
  </div>
</div>

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Adventure-Animation/%E5%AE%9D%E7%9F%B3%E4%B9%8B%E5%9B%BD.jpg)

**剧情简介（摘自百度百科）**：

+ **关于成长**：最年少的宝石磷叶石硬度仅有 3.5，脆弱不适战斗，堪称吊车尾。满三百岁时被交付编纂博物志的工作，在看见世界与经历巨变后，他获得了梦寐以求的“强大”，却并非自己原本期望的模样。
+ **关于友情**：体表会散播毒液的辰砂为了不连累他人独自自我封闭；被辰砂救下的磷叶石许下“接下来由我来救你”的约定，一边编纂博物志一边为辰砂寻找适合的工作。
+ **关于战斗**：来自月球的神秘敌人“月人”不断掳走美丽宝石并加工成武器反过来加害同伴，二十八位宝石能否赢得这场无止境的战斗？

**个人简评**：被豆瓣和 B 站高分吸引入坑，高分番果然以表达内涵见长。设定非常有趣——宝石人们（都是萌妹子哈哈哈）按真实宝石的硬度与韧度决定实力，内部分工明确（医生、裁缝、战斗者、议长等）。主角**磷叶石**特别让人揪心，原本脆得什么都干不了却一心想找到自己的位置；磕磕绊绊成长、断手断足后与金熔合成合金，战力从垫底升至顶尖，却也渐渐失去了当年那份天真幼稚……

### 六花的勇者

<div class="ani-card">
  <div class="ani-card-head">
    <div class="ani-card-tags"><span>冒险</span><span>剧情</span><span>推理</span></div>
    <div class="ani-card-meta"><span class="ani-card-date">补完：2017.11.22</span><span class="ani-avg-badge ani-avg-b">3.7</span><a class="ani-back-top" href="#综合打分表格">↑ 总表</a></div>
  </div>
  <div class="ani-bars">
    <div class="ani-bar"><b>设定</b><i style="--p:80%"></i><em>4.0</em></div>
    <div class="ani-bar low"><b>剧情</b><i style="--p:70%"></i><em>3.5</em></div>
    <div class="ani-bar"><b>人物</b><i style="--p:90%"></i><em>4.5</em></div>
    <div class="ani-bar low"><b>深度</b><i style="--p:70%"></i><em>3.5</em></div>
    <div class="ani-bar low"><b>作画</b><i style="--p:60%"></i><em>3.0</em></div>
  </div>
</div>

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Adventure-Animation/%E5%85%AD%E8%8A%B1%E7%9A%84%E5%8B%87%E8%80%85.jpg)

**剧情简介**：魔神即将苏醒，命运之神照例选出六名“六花勇者”拯救世界。自称地表最强的少年亚德雷获选后与公主娜榭塔妮亚结伴赶赴集合点，然而现场集结的却有七位勇者！雾幻结界骤然启动将七人困在森林，众人意识到混入了内奸而人人自危，毫无背景的亚德雷首当其冲遭到猜疑与追杀，必须在绝境中证明清白并揪出真凶。

**个人简评**：全片主旋律就是一场大型推理——谁才是假冒的“六花”？在猜疑与推理之余，“信任”显得尤为动人：凶魔与人类混血的芙雷米在亚德雷的信任下融入集体，亚德雷四面楚歌时又凭细节赢得汉斯信任并摆脱嫌疑。亚德雷没有天赐异能，全靠自身执着努力才被选为六花，非常动容。可惜好不容易揪出内奸走出森林，居然又来了一个六花？？？然后动画就完结了 QAQ，原作铺得很大，真想看第二季……

### 博多豚骨拉面

<div class="ani-card">
  <div class="ani-card-head">
    <div class="ani-card-tags"><span>剧情</span><span>犯罪</span><span>友情</span></div>
    <div class="ani-card-meta"><span class="ani-card-date">补完：2018.04</span><span class="ani-avg-badge ani-avg-b">3.7</span><a class="ani-back-top" href="#综合打分表格">↑ 总表</a></div>
  </div>
  <div class="ani-bars">
    <div class="ani-bar hi"><b>设定</b><i style="--p:100%"></i><em>5.0</em></div>
    <div class="ani-bar"><b>剧情</b><i style="--p:80%"></i><em>4.0</em></div>
    <div class="ani-bar low"><b>人物</b><i style="--p:70%"></i><em>3.5</em></div>
    <div class="ani-bar low"><b>深度</b><i style="--p:60%"></i><em>3.0</em></div>
    <div class="ani-bar low"><b>作画</b><i style="--p:60%"></i><em>3.0</em></div>
  </div>
</div>

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Adventure-Animation/%E8%B1%9A%E9%AA%A8%E6%8B%89%E9%9D%A2.jpg)

**剧情简介**：在博多这座“民风淳朴”的城市里，地下犯罪暗流涌动——只要有钱就能雇佣杀手，甚至流传着“专杀杀手的杀手”的都市传说。杀手、侦探、复仇专家、情报商人、拷问师的故事交织汇聚；自小被训练成冷酷杀手的林宪明在博多逐渐收获了友情甚至爱情（emmmm 假装是吧），他不为人知的过往与对安稳生活的憧憬也随之展开。

**个人简评**：2018 年 1 月最火新番之一，带犯罪和推理的杀手群像设定很对胃口。推理虽不算极度专业，但埋伏笔、揭伏笔的设计相当巧妙。男主马场善治是令杀手谈虎色变的“仁和加武士”，私下却善良温情爱打棒球，被弹幕封为“热心市民马先生”，超喜欢这个角色！略可惜的是没有真正意义上的女主，另一位主角林宪明喜欢女装（顺应 ACG 潮流广受好评？我总觉得怪怪的 QAQ），在马场照顾下还各种发糖。主角团强到离谱（大家“团宠林林”），遇危机根本不用担心，敌人找帮手甚至常找到林林后援团里，令人感叹“世界真小”。

### Re:从零开始的异世界生活

<div class="ani-card">
  <div class="ani-card-head">
    <div class="ani-card-tags"><span>奇幻</span><span>剧情</span><span>爱情</span></div>
    <div class="ani-card-meta"><span class="ani-card-date">补完：2017.09.12</span><span class="ani-avg-badge ani-avg-b">3.6</span><a class="ani-back-top" href="#综合打分表格">↑ 总表</a></div>
  </div>
  <div class="ani-bars">
    <div class="ani-bar hi"><b>设定</b><i style="--p:100%"></i><em>5.0</em></div>
    <div class="ani-bar"><b>剧情</b><i style="--p:80%"></i><em>4.0</em></div>
    <div class="ani-bar low"><b>人物</b><i style="--p:70%"></i><em>3.5</em></div>
    <div class="ani-bar low"><b>深度</b><i style="--p:50%"></i><em>2.5</em></div>
    <div class="ani-bar low"><b>作画</b><i style="--p:60%"></i><em>3.0</em></div>
  </div>
</div>

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Adventure-Animation/%E4%BB%8E%E9%9B%B6%E5%BC%80%E5%A7%8B%E7%9A%84%E5%BC%82%E4%B8%96%E7%95%8C%E7%94%9F%E6%B4%BB.jpg)

**剧情简介**：中二少年菜月昴突然被召唤到魔法异世界，唯一的能力就是“读档”——死后会回退到之前的随机存档点。他先后结识了王选候选人爱蜜莉雅以及罗兹瓦尔城堡里的女侍蕾姆；竭力帮助爱蜜莉雅参选却反招反感的他，凭借死亡回归“预知”即将降临的灾难，毅然踏上联合各路竞争者、化解危机的道路。

**个人简评**：“死去读档”的设定相当有趣，可惜菜月昴没有其他战力，只能眼睁睁看着他四处碰壁一次次被打回原形。最有意思的当属“CP 之争”——菜月昴一直喜欢爱蜜莉雅，后期却常与蕾姆并肩、冒死相救而变得极为亲近 QAQ。三次元里蕾姆人气爆棚，造型可爱又体贴温柔，表白右图的蕾姆！！！

### 魔法禁书目录

<div class="ani-card">
  <div class="ani-card-head">
    <div class="ani-card-tags"><span>奇幻</span><span>剧情</span></div>
    <div class="ani-card-meta"><span class="ani-card-date">补完：2017.06.29（魔禁1-2）</span><span class="ani-avg-badge ani-avg-b">3.5</span><a class="ani-back-top" href="#综合打分表格">↑ 总表</a></div>
  </div>
  <div class="ani-bars">
    <div class="ani-bar"><b>设定</b><i style="--p:90%"></i><em>4.5</em></div>
    <div class="ani-bar low"><b>剧情</b><i style="--p:70%"></i><em>3.5</em></div>
    <div class="ani-bar"><b>人物</b><i style="--p:80%"></i><em>4.0</em></div>
    <div class="ani-bar low"><b>深度</b><i style="--p:50%"></i><em>2.5</em></div>
    <div class="ani-bar low"><b>作画</b><i style="--p:60%"></i><em>3.0</em></div>
  </div>
</div>

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Adventure-Animation/%E9%AD%94%E7%A6%812.jpg)

**剧情简介**：世界分为科学侧与魔法侧。在学园都市上学的上条当麻拥有“将一切异能无效化”的右手，某天意外“收养”了脑中藏有十万三千本魔道书的英国清教少女茵蒂克丝，从此卷入科学侧与魔法侧的一系列激烈碰撞。

**个人简评**：魔禁的想象力特别丰富，大脑洞配上单纯善良的主角，衍生出许多刺激有趣的故事。遗憾的是原作规模过于庞大，世界观越滚越大容易让人审美疲劳；至于后来出的魔禁 3 更是惨不忍睹，剧情跳跃太快毫无逻辑……

## 日常与温情向

### Clannad

<div class="ani-card">
  <div class="ani-card-head">
    <div class="ani-card-tags"><span>爱情</span><span>成长</span><span>人生</span></div>
    <div class="ani-card-meta"><span class="ani-card-date">补完：2017.08.07</span><span class="ani-avg-badge ani-avg-a">3.9</span><a class="ani-back-top" href="#综合打分表格">↑ 总表</a></div>
  </div>
  <div class="ani-bars">
    <div class="ani-bar low"><b>设定</b><i style="--p:60%"></i><em>3.0</em></div>
    <div class="ani-bar"><b>剧情</b><i style="--p:90%"></i><em>4.5</em></div>
    <div class="ani-bar"><b>人物</b><i style="--p:90%"></i><em>4.5</em></div>
    <div class="ani-bar hi"><b>深度</b><i style="--p:100%"></i><em>5.0</em></div>
    <div class="ani-bar low"><b>作画</b><i style="--p:50%"></i><em>2.5</em></div>
  </div>
</div>

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Daily-Animation/Clannad.jpg)

**剧情简介**：冈崎朋也凭篮球特长考入高中，却因与父亲打架右肩受伤不得不痛苦放弃篮球梦，从此整天和基友阳平厮混，成了翘课打架的“不良少年”。古河渚善解人意却自小体弱多病，高三因出勤天数不够被迫留级，交不到知心朋友只能默默藏起痛苦。在樱花飞散的坡道上，两人邂逅了，彼此的人生轨迹就此天翻地覆。

**个人简评**（另附：[我的读后感链接](http://www.cnblogs.com/jiangshibiao/p/7284474.html)）：Clannad 是我挚爱的神作！全剧共分两部：

+ **第一部**：讲述朋也与古河渚在校园相识相恋，整体节奏欢乐轻快，也为第二季埋下不少铺垫。
+ **第二部（After Story）**：才是 Clannad 的精华。毕业成家后的朋也与渚直面现实生活的重压与残酷，尽管朋也拼尽全力，却先后失去妻子古河渚与唯一的牵挂——女儿汐，精神彻底垮塌。

看完全片我明白了很多道理，比如第一季里父亲当年失去妻子的心境、人生的无常，以及如何学会坚强地活下去。整篇故事浑然一体、深藏哲理，鲜有番剧能企及这样的高度；第二部画风一转变得格外沉郁（我是不会说我哭了好多好多次的）。**“如果再让你选择，你会在樱花树下叫住我吗？会！”**

### ReLIFE

<div class="ani-card">
  <div class="ani-card-head">
    <div class="ani-card-tags"><span>成长</span><span>友情</span><span>爱情</span></div>
    <div class="ani-card-meta"><span class="ani-card-date">补完：2020.11.11（第一季13话）</span><span class="ani-avg-badge ani-avg-a">4.0</span><a class="ani-back-top" href="#综合打分表格">↑ 总表</a></div>
  </div>
  <div class="ani-bars">
    <div class="ani-bar"><b>设定</b><i style="--p:90%"></i><em>4.5</em></div>
    <div class="ani-bar"><b>剧情</b><i style="--p:80%"></i><em>4.0</em></div>
    <div class="ani-bar"><b>人物</b><i style="--p:80%"></i><em>4.0</em></div>
    <div class="ani-bar"><b>深度</b><i style="--p:80%"></i><em>4.0</em></div>
    <div class="ani-bar low"><b>作画</b><i style="--p:70%"></i><em>3.5</em></div>
  </div>
</div>

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Daily-Animation/ReLIFE.jpg)

**剧情简介**：27 岁的海崎新太是一名失败的上班族，前辈自尽带来巨大压力，离职后在家里穷困潦倒。某天名叫夜明了的男人拦住他，邀请他参与“重生实验”——服药恢复年轻模样重读一年高三，实验期间生活开销由研究所全包。迫于生计同意的新太，在高三校园里经历了一段段温情故事。

**个人简评**：重生实验只维持一年，结束后所有接触过他的人都会失去关于他的记忆。随着与同班伙伴的感情日益深厚，新太意识到自己终将成为他们记忆里消散的幻影，主旋律由此蒙上一层忧伤。新太的成熟与克制特别令我动容——哪怕意识到自己喜欢上了日代，他依然忍痛克制，只因不愿让对方一年后的高三记忆变得充满空白……**太温柔了吧！** 虽然底色忧伤，日常剧情却充满欢乐与温暖；画风很萌，关键时刻切换夸张卡通表情既有趣又流畅。

### 工作细胞

<div class="ani-card">
  <div class="ani-card-head">
    <div class="ani-card-tags"><span>日常</span><span>卖萌</span><span>医学科普</span></div>
    <div class="ani-card-meta"><span class="ani-card-date">补完：2018.09.17</span><span class="ani-avg-badge ani-avg-b">3.6</span><a class="ani-back-top" href="#综合打分表格">↑ 总表</a></div>
  </div>
  <div class="ani-bars">
    <div class="ani-bar hi"><b>设定</b><i style="--p:100%"></i><em>5.0</em></div>
    <div class="ani-bar low"><b>剧情</b><i style="--p:60%"></i><em>3.0</em></div>
    <div class="ani-bar low"><b>人物</b><i style="--p:70%"></i><em>3.5</em></div>
    <div class="ani-bar low"><b>深度</b><i style="--p:60%"></i><em>3.0</em></div>
    <div class="ani-bar low"><b>作画</b><i style="--p:70%"></i><em>3.5</em></div>
  </div>
</div>

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Daily-Animation/%E5%B7%A5%E4%BD%9C%E7%BB%86%E8%83%9E.jpg)

**剧情简介**：故事舞台就在人体之内——红细胞、白细胞、杀手 T 细胞、血小板乃至各类病毒细菌全被巧妙拟人化，化作一个个性格鲜明的角色。日常向的剧情带观众跟随各种细胞了解它们的职责与行动，将科学与艺术结合，夹带轻松愉快的医学科普，**非常易于接受**。

**个人简评**：赋予细胞人类性格后，剧情简直天马行空：红细胞的路痴属性、白细胞的护妻属性，还有靠萌火出圈的血小板（热播后各种帽子抱枕衣服周边满天飞，血小板实在太萌了~）。每集看标题我都会猜作者会怎么拟人化新细胞，非常好玩。对了，红细胞的声优还是花泽香菜诶！耳边瞬间响起《恋爱循环》！

### 干物妹！小埋

<div class="ani-card">
  <div class="ani-card-head">
    <div class="ani-card-tags"><span>日常</span><span>校园</span></div>
    <div class="ani-card-meta"><span class="ani-card-date">补完：2017.12.28</span><span class="ani-avg-badge ani-avg-b">3.6</span><a class="ani-back-top" href="#综合打分表格">↑ 总表</a></div>
  </div>
  <div class="ani-bars">
    <div class="ani-bar"><b>设定</b><i style="--p:80%"></i><em>4.0</em></div>
    <div class="ani-bar low"><b>剧情</b><i style="--p:70%"></i><em>3.5</em></div>
    <div class="ani-bar"><b>人物</b><i style="--p:90%"></i><em>4.5</em></div>
    <div class="ani-bar low"><b>深度</b><i style="--p:50%"></i><em>2.5</em></div>
    <div class="ani-bar low"><b>作画</b><i style="--p:70%"></i><em>3.5</em></div>
  </div>
</div>

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Daily-Animation/%E5%B0%8F%E5%9F%8B.jpg)

**剧情简介**：纯粹却拍得极棒的日常番。土间埋在外是高颜值、高智商、体育一流的完美女神；可只要一踏进家门，立刻切换成裹在仓鼠披风里的“干物妹”，整天宅家打游戏、吃薯片喝可乐——全靠有个极度宠她的哥哥包办做饭洗衣打扫卫生、百依百顺。

**个人简评**：两种形态的小埋形成了强烈的反差萌，而且还能无缝瞬间切换（同学海老名一来拜访秒变高冷女神，令人直呼“美女你谁？”），借由琐碎日常把这种反差发挥到极致。在家懒散打游戏有哥哥宠、出门风度翩翩还是高颜值学霸，这肯定是众多妹子向往的理想生活 (#^.^#)。

### 月色真美

<div class="ani-card">
  <div class="ani-card-head">
    <div class="ani-card-tags"><span>恋爱</span><span>校园</span></div>
    <div class="ani-card-meta"><span class="ani-card-date">补完：2017.09.24</span><span class="ani-avg-badge ani-avg-b">3.3</span><a class="ani-back-top" href="#综合打分表格">↑ 总表</a></div>
  </div>
  <div class="ani-bars">
    <div class="ani-bar low"><b>设定</b><i style="--p:60%"></i><em>3.0</em></div>
    <div class="ani-bar low"><b>剧情</b><i style="--p:60%"></i><em>3.0</em></div>
    <div class="ani-bar hi"><b>人物</b><i style="--p:100%"></i><em>5.0</em></div>
    <div class="ani-bar low"><b>深度</b><i style="--p:50%"></i><em>2.5</em></div>
    <div class="ani-bar low"><b>作画</b><i style="--p:60%"></i><em>3.0</em></div>
  </div>
</div>

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Daily-Animation/%E6%9C%88%E8%89%B2%E7%9C%9F%E7%BE%8E.jpg)

**剧情简介**：爱读书的文静少年安昙小太郎自幼练习神社祭典音乐与舞蹈；田径部少女水野茜热爱跑步，紧张时会捏着红薯吉祥物念消除紧张的咒语。两个腼腆的初中生渐渐萌生好感却迟迟不敢表白，随后便是一路甜到发齁的虐狗情节……

**个人简评**：起初两位小朋友害羞到见个面都要脸红半天，始于网聊、互相鼓励去看彼此的表演和比赛；中途虽有体育部比良拓海和西尾千夏带来的小小“感情危机”，结局甚至挺过了终极 Boss——异地恋并成功结婚！没有狗血套路，只有最纯粹的校园恋爱 QAQ，相信大家都向往过这样单纯的恋爱吧。

### 白色相簿

<div class="ani-card">
  <div class="ani-card-head">
    <div class="ani-card-tags"><span>恋爱</span><span>校园</span></div>
    <div class="ani-card-meta"><span class="ani-card-date">补完：2017.11.15</span><span class="ani-avg-badge ani-avg-b">3.3</span><a class="ani-back-top" href="#综合打分表格">↑ 总表</a></div>
  </div>
  <div class="ani-bars">
    <div class="ani-bar low"><b>设定</b><i style="--p:60%"></i><em>3.0</em></div>
    <div class="ani-bar low"><b>剧情</b><i style="--p:60%"></i><em>3.0</em></div>
    <div class="ani-bar hi"><b>人物</b><i style="--p:100%"></i><em>5.0</em></div>
    <div class="ani-bar low"><b>深度</b><i style="--p:50%"></i><em>2.5</em></div>
    <div class="ani-bar low"><b>作画</b><i style="--p:60%"></i><em>3.0</em></div>
  </div>
</div>

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Daily-Animation/%E7%99%BD%E8%89%B2%E7%9B%B8%E7%B0%BF.jpg)

**剧情简介（摘自百度百科）**：北原春希为了制造学生时代最后的回忆加入轻音乐同好会，乐队却因感情纠葛崩溃。为了能在学园祭成功演出，春希先后劝诱了学院偶像小木曾雪菜与拥有天才音乐才能的问题学生冬马和纱加入。原本毫不相干的三人拼尽全力在学园祭大获成功，但此后各自的爱恋却走向了残酷的悲剧……

**个人简评**：“又到了白色相簿的季节——”经典的胃疼动漫。全剧大致分两段：前半段三人融洽相处、为学园祭刻苦排练建立深厚友谊；后半段雪菜与冬马双双爱上春希，春希在迷茫中摇摆抉择。人物刻画极为细腻：雪菜甜美可爱却害怕背叛、渴望永恒友谊，大胆追求春希；冬马孤高冷艳热爱钢琴，却始终说不出口，看着两人形影不离内心煎熬，最终选择远赴他乡，春希幡然醒悟时已成了“届不到的爱恋”。冬马与雪菜之争催生了“白学家”这一群体，最后我的结论是：~~雪菜适合当女朋友，冬马适合当妻子。~~

### 欢迎来到实力主义至上的教室

<div class="ani-card">
  <div class="ani-card-head">
    <div class="ani-card-tags"><span>校园</span><span>推理</span><span>烧脑</span></div>
    <div class="ani-card-meta"><span class="ani-card-date">补完：2017.10.11</span><span class="ani-avg-badge ani-avg-b">3.3</span><a class="ani-back-top" href="#综合打分表格">↑ 总表</a></div>
  </div>
  <div class="ani-bars">
    <div class="ani-bar"><b>设定</b><i style="--p:90%"></i><em>4.5</em></div>
    <div class="ani-bar low"><b>剧情</b><i style="--p:60%"></i><em>3.0</em></div>
    <div class="ani-bar"><b>人物</b><i style="--p:80%"></i><em>4.0</em></div>
    <div class="ani-bar low"><b>深度</b><i style="--p:40%"></i><em>2.0</em></div>
    <div class="ani-bar low"><b>作画</b><i style="--p:60%"></i><em>3.0</em></div>
  </div>
</div>

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Daily-Animation/%E5%AE%9E%E5%8A%9B%E8%87%B3%E4%B8%8A.jpg)

**剧情简介**：全国首屈一指的名门校“高度育成高等学校”宛如乐园，却唯有优秀者才能享受优待。主人公绫小路清隆被分入最底层的 D 班，遇见成绩优异却性格难搞的堀北铃音等同学，开始向“升入 A 班”的目标迈进——感受被路哥支配的恐惧吧，一切都是路哥的棋子！

**个人简评**：在这所校园里人人勾心斗角、不择手段，虽然价值观有点扭曲（？？？），但看似日常的校园活动全都暗藏杀机、十分烧脑。原作小说评价很高，不过动画较难完全还原高智商心理博弈，TV 版呈现略显可惜。即便如此，还是要给路哥打 CALL！

## 剧场版随笔

### 千与千寻（2016 年末观影笔记）

> 迁自早年博客（2016-12-31），不在上方番剧五维评分体系内，留作剧场版观影随笔。

第一次看 2001 年的《千与千寻》，被画面感与配乐深深打动，当年顺着影片进程记下过几处印象最深的意象与隐喻（部分参考了外部影评）：片头神龛的敬畏与伏笔、父母变猪暗喻人类贪欲与暴食、不融入社会与不劳动便会被淘汰的警示、锅炉爷爷映照底层劳动者的慈祥与单调忙碌、千寻在小玲教导下从失礼到懂礼的成长、汤婆婆收走名字签契约映射雇佣关系与自我异化、无脸男获善待后的报答，以及唯有身为人类的小千去清理被自行车与旧家电污染的河神（腐烂神）——自然遭人类破坏后，终究仍须由人类亲手治理。
