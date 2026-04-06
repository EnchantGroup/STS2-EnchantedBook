---
title: 附魔图鉴
description: 《杀戮尖塔2》全部附魔效果、来源与对象一览
prev:
  text: 什么是附魔？
  link: /guide/what-is-enchantment
outline: false
# 关闭右侧 aside，避免空栏占位；加宽见 custom.css → .doc-wide-enchantments
aside: false
pageClass: doc-wide-enchantments
---

# 附魔图鉴

本文整理自社区维基，便于离线查阅；游戏平衡与译文以版本与官方为准。

**参考**

- 中文：[杀戮尖塔2 灰机维基 · 附魔](https://sts2.huijiwiki.com/wiki/%E9%99%84%E9%AD%94)
- 英文：[Slay the Spire 2: Enchantments（wiki.gg）](https://slaythespire.wiki.gg/wiki/Slay_the_Spire_2:Enchantments)

## 机制提要

附魔是《杀戮尖塔2》中的常驻机制：通过**事件**、**先古之民（遗物）**、**商店遗物**等，为**牌组中的牌**或**即将加入牌组的奖励牌**附加**永久性、偏正面**的效果。**每张牌最多只能带一种附魔**（与 [什么是附魔？](./what-is-enchantment) 中说明一致）。

## 编者注（英文维基杂项）

以下为英文维基页上的机制说明摘录，便于理解表中未单独成行的细节：

- **灵巧（Adroit）**与遗物 **Kifuda（键札）**：游戏中 **X 按 3 计算**，尽管遗物描述未写明该 X。
- **克隆（Clone）**：休息处复制出的复制体**同样带克隆附魔**；每次在休息处选「克隆」时，可克隆牌数量会**翻倍**（持有 **Bing Bong** 时为三倍）。
- **黏腻（Goopy）**：牌组中所有 **Ultimate Defend** 的复制也会获得该附魔。
- **菲涅耳透镜（Fresnel Lens）**只能通过事件 **Drowning Beacon（溺水信标）** 获得。
- **严丝合缝（Perfect Fit）**：在**每场战斗开始时**洗入抽牌堆的那次洗牌**不触发**「置于抽牌堆顶」；换言之**不等同于**关键词 **先见（Innate）**。
- 某选项 **Confront with Truth（直面真相）** 还会向牌组加入 **Decay（衰败）**（见下表外说明）。
- **浸水缮写室（Waterlogged Scriptorium）**：选 **触手羽笔 / 多刺海绵** 时，可花 **65 金** 为 **1** 张牌附 **沉稳（Steady）**，或 **155 金** 为 **2** 张牌附魔。
- 牌组中的 **Ultimate Strike** **不会**被附魔。
- **亘古之石（Stone of All Time）**：在事件 **Hive** 中选 **Push（推）** 可花 **6 点生命**，为一张 **攻击牌** 附上 **雄劲 8（Vigorous 8）**。

### 关于 Decay（衰败）

英文维基在正文中提到：选择 **Confront with Truth** 时除其他效果外，还会向牌组加入带 **Decay** 的牌。该条目在表格中未单独列出，若你使用中文维基，请以 [灰机附魔页](https://sts2.huijiwiki.com/wiki/%E9%99%84%E9%AD%94) 与游戏内描述为准。

## 附魔一览

下表使用 **Element Plus** 的 `el-table`。**图标**列暂用统一占位符，可随后在 `enchantments-data.ts` 中改为图片 URL 或字符。

<ClientOnly>
  <EnchantmentsTable />
</ClientOnly>

---

*表内事件、遗物与卡牌名称以英文维基链接为准；中文站更新较快时，请以 [灰机维基](https://sts2.huijiwiki.com/wiki/%E9%A6%96%E9%A1%B5) 与游戏内文本为准。*
