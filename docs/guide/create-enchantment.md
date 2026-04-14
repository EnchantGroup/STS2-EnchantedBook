---
title: 如何创建附魔？
description: 基于现有 EnchantmentModel 示例归纳的附魔实现教程
prev:
  text: 什么是附魔？
  link: /guide/what-is-enchantment
next:
  text: 附魔图鉴
  link: /guide/enchantments_guide
---

# 如何创建附魔？


::: tip
如果你是来查游戏里有哪些附魔、它们从哪里来，请直接看[附魔图鉴](./enchantments_guide)。
:::

## 先看最小骨架

一个附魔类最少只需要继承 `EnchantmentModel`：

```csharp
namespace MegaCrit.Sts2.Core.Models.Enchantments;

public sealed class MyEnchantment : EnchantmentModel
{
}
```

这已经是一个合法的起点。仓库里的 `Clone` 和 `DeprecatedEnchantment` 就是空类，它们说明了一件事：并不是每个附魔都必须重写一堆方法，只有当你真的要限制目标、修改数值、添加触发或追加文案时，才需要继续覆写成员。

## 第一步：先决定“这张牌能不能被附魔”

最常见的筛选入口有两个：

- `CanEnchantCardType(CardType cardType)`：只按卡牌大类筛选，适合“只能附魔攻击牌/技能牌”这种规则。
- `CanEnchant(CardModel card)`：按卡牌完整信息筛选，适合看标签、费用、关键词、稀有度等更细的条件。

### 只按卡牌类型筛选

`Sharp` 和 `Vigorous` 都是典型写法，只允许附魔攻击牌：

```csharp
public override bool CanEnchantCardType(CardType cardType)
{
    return cardType == CardType.Attack;
}
```

当你的限制只有“攻击/技能/能力”这种粒度时，优先用这个入口，逻辑最直接。

### 需要额外条件时重写 `CanEnchant`

`Instinct` 和 `Goopy` 更接近真实开发时的常见情况。它们不是简单地看卡牌类型，而是继续检查：

- `Instinct`：不能是 `Unplayable`，不能是 `X` 费，而且基础费用必须大于 0。
- `Goopy`：必须先通过基类检查，再要求卡牌带有 `Defend` 标签。

可以归纳成下面这个模板：

```csharp
public override bool CanEnchant(CardModel card)
{
    if (!base.CanEnchant(card))
    {
        return false;
    }

    return /* 这里写你的额外条件 */;
}
```

如果你的附魔会排除某些特殊牌，优先把条件收在这里，不要把“能否附魔”的判断散落到 `OnPlay` 或数值计算函数里。

## 第二步：选对效果入口

下面这张表可以当成速查表用。你先决定附魔属于哪种效果，再去选对应的入口。

| 成员 | 适合解决的问题 | 现有样例 |
| --- | --- | --- |
| `ShowAmount` | 是否把附魔数值显示在卡牌上 | `Sharp`、`Nimble`、`Vigorous` |
| `HasExtraCardText` | 是否让卡牌额外显示附魔描述文本 | `Adroit`、`Momentum`、`Swift` |
| `CanEnchantCardType` | 按卡牌类型限制附魔目标 | `Sharp`、`Corrupted`、`RoyallyApproved` |
| `CanEnchant` | 按完整卡牌信息做更细筛选 | `Goopy`、`Instinct`、`Spiral` |
| `OnEnchant` | 附魔刚挂到牌上时立即修改牌本身 | `Steady`、`RoyallyApproved`、`Instinct` |
| `OnPlay` | 这张附魔牌被打出时触发效果 | `Adroit`、`Swift`、`Sown`、`Momentum` |
| `AfterCardPlayed` | 打牌结算后更新附魔状态或累计值 | `Goopy`、`Vigorous`、`Glam` |
| `EnchantDamageAdditive` | 额外增加伤害 | `Sharp`、`Momentum`、`Vigorous` |
| `EnchantDamageMultiplicative` | 按倍率修改伤害 | `Corrupted`、`Favored` |
| `EnchantBlockAdditive` | 额外增加格挡 | `Nimble`、`Goopy` |
| `EnchantPlayCount` | 修改复奏/额外打出次数 | `Glam`、`Spiral` |
| `CanonicalVars` | 声明动态变量，给卡牌文案或提示使用 | `Adroit`、`Glam`、`Spiral` |
| `RecalculateValues` | 重算动态变量的具体数值 | `Adroit` |
| `ExtraHoverTips` | 给附魔补充关键词或额外提示 | `Goopy`、`RoyallyApproved`、`Glam` |

## 常见实现模式

### 1. 纯数值增强：优先走 `Enchant*`

如果你的附魔只是“这张牌伤害更高”或“这张牌格挡更多”，优先从 `EnchantDamageAdditive`、`EnchantDamageMultiplicative`、`EnchantBlockAdditive` 这些入口开始。

`Sharp` 的思路最简单：

```csharp
public override bool ShowAmount => true;

public override decimal EnchantDamageAdditive(decimal originalDamage, ValueProp props)
{
    if (!props.IsPoweredAttack())
    {
        return 0m;
    }
    return base.Amount;
}
```

这里有两个值得直接照抄的习惯：

- 先判断 `props` 是否匹配你想改的那种数值。
- 不生效时返回“无影响”的值。加法型返回 `0m`，乘法型返回 `1m`。

`Corrupted` 则展示了倍率型写法：如果条件成立就返回 `1.5m`，不成立则返回 `1m`。

### 2. 打出时触发：优先看 `OnPlay`

当附魔效果是“打出这张牌时发生一件事”，`OnPlay` 往往就是主入口。

- `Adroit`：打出时获得格挡。
- `Swift`：第一次打出时抽牌，然后把附魔状态改成禁用。
- `Sown`：第一次打出时获得能量。
- `Momentum`：每次打出时累加本战斗的额外伤害。

`Adroit` 的结构很适合当模板：

```csharp
public override async Task OnPlay(PlayerChoiceContext choiceContext, CardPlay? cardPlay)
{
    await CreatureCmd.GainBlock(base.Card.Owner.Creature, base.DynamicVars.Block, cardPlay);
}
```

如果效果只触发一次，记得像 `Swift` 那样在触发后切状态：

```csharp
base.Status = EnchantmentStatus.Disabled;
```

### 3. 附魔瞬间改牌：用 `OnEnchant`

如果效果本质上是“把牌改造成另一张牌”，通常在 `OnEnchant` 完成最干净。

- `Steady`：直接给牌加上 `Retain`。
- `RoyallyApproved`：同时加 `Innate` 和 `Retain`。
- `Instinct`：附魔时立刻把费用降 1。
- `TezcatarasEmber`：让牌变成 0 费并加上 `Eternal`。

典型写法如下：

```csharp
protected override void OnEnchant()
{
    base.Card.AddKeyword(CardKeyword.Retain);
}
```

这种写法适合永久修改卡牌本体。只要附魔挂上，效果就立刻成立，不需要等到这张牌被打出。

### 4. 需要战斗内状态时，自己维护字段

有些附魔不是固定数值，而是会在战斗中变化。

- `Momentum`：每次打出后，后续伤害继续提高。
- `Glam`：每场战斗只额外复奏一次，之后就失效。
- `Vigorous`：第一次生效后就禁用。

这类写法通常包含两部分：

1. 一个私有字段保存战斗内状态。
2. 在 `OnPlay` 或 `AfterCardPlayed` 里更新状态。

`Momentum` 的关键点是把额外伤害单独记在字段里：

```csharp
private int _extraDamage;

public override Task OnPlay(PlayerChoiceContext choiceContext, CardPlay? cardPlay)
{
    _extraDamage += base.Amount;
    return Task.CompletedTask;
}
```

`Glam` 则展示了另一个常见习惯：如果字段会参与存档/同步语义，通常会像样例一样包一个属性，并在 setter 里调用 `AssertMutable()`，而不是到处直接改字段。

### 5. 需要动态文案时，补上 `CanonicalVars`

`Adroit`、`Glam`、`Spiral` 说明了一个重要点：当附魔文本里有动态数值时，只写逻辑还不够，还要把这个数值暴露给卡牌文案和提示系统。

`Adroit` 的关键成员有两个：

```csharp
protected override IEnumerable<DynamicVar> CanonicalVars =>
    new _003C_003Ez__ReadOnlySingleElementList<DynamicVar>(
        new BlockVar(0m, ValueProp.Move)
    );

public override void RecalculateValues()
{
    base.DynamicVars.Block.BaseValue = base.Amount;
}
```

可以把这套理解成：

- `CanonicalVars`：声明“这张附魔会用到哪些动态变量”。
- `RecalculateValues`：在合适的时机把实际数值写进去。

如果附魔还需要额外悬浮提示，可以像 `Goopy`、`RoyallyApproved`、`Glam` 那样继续补 `ExtraHoverTips`。

## 一个完整示例：做一个最简单的攻击增伤附魔

假设我们要做一个教学用附魔 `TutorialSharp`，效果是：

- 只能附魔攻击牌。
- 在卡牌上显示数值。
- 让这张牌额外造成 `X` 点伤害。

对应代码可以写成：

```csharp
using MegaCrit.Sts2.Core.Entities.Cards;
using MegaCrit.Sts2.Core.ValueProps;

namespace MegaCrit.Sts2.Core.Models.Enchantments;

public sealed class TutorialSharp : EnchantmentModel
{
    public override bool ShowAmount => true;

    public override bool CanEnchantCardType(CardType cardType)
    {
        return cardType == CardType.Attack;
    }

    public override decimal EnchantDamageAdditive(decimal originalDamage, ValueProp props)
    {
        if (!props.IsPoweredAttack())
        {
            return 0m;
        }

        return base.Amount;
    }
}
```

这个类之所以适合作为入门示例，是因为它把最常见的三件事都串起来了：

1. 用 `CanEnchantCardType` 限制附魔目标。
2. 用 `ShowAmount` 控制卡面显示。
3. 用 `EnchantDamageAdditive` 把附魔数值接进伤害计算。

如果你要在这个基础上继续扩展，通常会沿着下面几条路走：

- 想让它只对“可打出的攻击牌”生效，就继续补 `CanEnchant(CardModel card)`。
- 想让它第一次打出后失效，就补 `AfterCardPlayed` 并切 `base.Status = EnchantmentStatus.Disabled`。
- 想让它打出时再额外做点事，就补 `OnPlay`。
- 想让文案里显示特殊动态值，就补 `CanonicalVars` 和 `RecalculateValues`。

## 常见坑和调试建议

### 不要把“能否附魔”写到效果函数里

如果牌根本不该被选中，优先在 `CanEnchantCardType` 或 `CanEnchant` 里拦掉。这样逻辑集中，后面的 `OnPlay`、`EnchantDamageAdditive` 也更干净。

### 加法型和倍率型的“空返回值”不一样

- `EnchantDamageAdditive` / `EnchantBlockAdditive` 不生效时通常返回 `0m`。
- `EnchantDamageMultiplicative` 不生效时通常返回 `1m`。

这点在 `Sharp` 和 `Corrupted` 的对比里很明显。

### 一次性效果别忘了禁用状态

`Swift` 和 `Vigorous` 都依赖：

```csharp
base.Status = EnchantmentStatus.Disabled;
```

如果你的设计是“只生效一次”，但忘了切状态，战斗里就会一直重复触发。

### 需要永久成长时，别只改当前战斗对象

`Goopy` 在战斗后累计成长时，不只改了 `base.Amount`，还同步改了 `base.Card.DeckVersion.Enchantment.Amount`。这提醒我们：如果附魔的成长需要反映到牌组版本，别只改战斗中的临时对象。

### 需要动态文案时，别只写逻辑不写变量

像 `Adroit` 这种附魔，如果你只实现了 `OnPlay`，却没准备 `CanonicalVars` / `RecalculateValues`，卡牌文案里的动态值就不会完整。

### `AfterCardPlayed` 里先确认是不是这张牌

`Goopy`、`Vigorous`、`Glam` 都先判断：

```csharp
if (cardPlay.Card != base.Card)
{
    return Task.CompletedTask;
}
```

这是很值得保留的防线。很多“为什么别的牌打出时它也触发了”的问题，最后都能追到这里。

## 什么时候该用哪个入口？

最后把选择思路再压缩成一句话：

- 只改伤害或格挡：优先 `Enchant*`
- 打出时触发：优先 `OnPlay`
- 打出后更新状态：优先 `AfterCardPlayed`
- 附魔挂上时立刻改牌：优先 `OnEnchant`
- 目标筛选很复杂：优先 `CanEnchant`
- 文案里有动态数值：补 `CanonicalVars` 和 `RecalculateValues`

如果你拿不准，最稳妥的办法就是先在 `docs/Core/Enchantments` 里找一个最像你的现成样例，从最小骨架改起，而不是一上来把所有 override 都写满。
