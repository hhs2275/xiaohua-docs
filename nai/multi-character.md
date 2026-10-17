# 多角色提示词

## 最简形态

直接在**主提示词**中使用竖线 `|` 作为分隔符，将主提示词和角色框、角色框和角色框相互分开。

`[prompt]` 为主提示词，最简形态我们只需要在这里写，**不需要借助 `-K` 指令**：

```text
nai4-5 [普通选项指令] '[全局提示词 | 角色框1提示词 | 角色框2提示词]' -u '[negative prompt]'
```

也就是说：竖线**左边**是全局提示词（场景、画质、光线等所有人共用的），竖线**右边**每个角色框写一个人。

### 演示

<div class="chat">
  <div class="msg user">
    <div class="who">划划水</div>
    <div class="bubble"><code>nai4-5 -O '2girls, indoors, factory, night, fog, industrial lights, pipes, light particles, cardboard box, aesthetic, best quality, english text, text | girl, purple eyes, short hair, smile, open mouth, ruffled blouse, red blouse, pleated skirt, blonde hair, green scarf, hands on own hips, blunt bangs, blue skirt, medium skirt, small breasts, bob cut, target#pointing, long sleeves, red nails, fang, cowboy shot. She is being pointed at. | girl, very long hair, purple hair, curly hair, white jeans, white pants, golden shirt, cowboy shot, green eyes, turtleneck sweater, sleeveless turtleneck, side braid, medium breasts, sleeveless, ripped jeans, wavy mouth, blush, purple nails, open mouth, source#pointing at another, speech bubble. She is pointing at the other girl and scolding her. Text: Stop that!'</code></div>
  </div>
  <div class="msg bot">
    <div class="who">小划</div>
    <div class="bubble">当前队列中有 1 个任务，你有 1 个任务正在处理</div>
  </div>
  <div class="msg bot">
    <div class="who">小划</div>
    <div class="bubble"><a href="/images/multi-char-1.jpg" target="_blank"><img src="/images/multi-char-1.jpg" alt="两个女孩，金发女孩被紫发女孩指着，有 Stop that! 对话气泡" /></a></div>
  </div>
</div>

::: tip 留意提示词里的两个细节
- 每个角色框开头都用 `girl,` 重新起头，颜色、发型、服装等**各写各的**，避免串色；
- `target#pointing` 和 `source#pointing at another` 就是下面要讲的**动作标签**，用来指定谁指向谁。
:::

## 使用 `-K` 指令

::: warning 角色框数量上限
`nai4-5` 最多 **6 个**角色框，`nai5` 最多 **22 个**角色框。
:::

`-K` 的优势在于：**可以填每个角色框的相对位置，以及它自己的负面提示词。**

我们用分号 `;` 分割角色：

```text
-K '[角色框1提示词]@[位置]--uc:[角色框1负面提示词] ; [角色框2提示词]@[位置]--uc:[角色框2负面提示词] ; [角色框3提示词]@[位置]--uc:[角色框3负面提示词]'
```

### 位置

`nai4-5` 填 `A1` – `E5`，表示角色在图片中的相对位置：

| | A列 | B列 | C列 | D列 | E列 |
| --- | --- | --- | --- | --- | --- |
| 1行 | A1 | B1 | C1 | D1 | E1 |
| 2行 | A2 | B2 | C2 | D2 | E2 |
| 3行 | A3 | B3 | C3 | D3 | E3 |
| 4行 | A4 | B4 | C4 | D4 | E4 |
| 5行 | A5 | B5 | C5 | D5 | E5 |

### 位置演示

[![A1-E5 位置示意：画面被划分为 5 列 5 行共 25 个区域](/images/multi-char-2.jpg)](/images/multi-char-2.jpg)
<span class="shot-hint">画面被划分成 5 列 × 5 行，共 25 个位置（点击可放大）</span>

## 动作标签

我们还可以用**动作标签**进一步控制。

当多个角色发生互动时，你可以在每个角色的提示词中对动作标签（action tags）使用一种特殊语法：在 `hug` 这类动作标签前加上 `source#`、`target#` 或 `mutual#`，以此指定**谁是主动方、谁是被动方**。

- 一个角色正在拥抱另一个角色 → 在**主动方**的提示词里写 `source#hug`
- 被拥抱的那个角色 → 写 `target#hug`
- 两个角色**互相**拥抱 → 两边都使用 `mutual#hug`

::: warning 并不总是可靠
这套语法**并不总是可靠**，但在很多情况下都会很有帮助。
:::

### 演示

**互相拥抱** — 两边都写 `mutual#hug`：

<CopyCommand command="nai4-5 -O '2girls, indoors, factory, night, fog, industrial lights, pipes, light particles, cardboard box, aesthetic, best quality,' -K 'girl, purple eyes, short hair, smile, open mouth, ruffled blouse, red blouse, pleated skirt, blonde hair, green scarf, blunt bangs, blue skirt, medium skirt, small breasts, bob cut, long sleeves, red nails, foreshortening, fang, mutual#hug @B3 --uc: bad; girl, very long hair, purple hair, curly hair, white jeans, white pants, golden shirt, full body, green eyes, turtleneck sweater, sleeveless turtleneck, side braid, brown boots, white fur-trimmed boots, medium breasts, sleeveless, ripped jeans, purple nails, open mouth, mutual#hug@D3--uc:bad'  -u 'lowres, {bad}, error, fewer, extra, missing, worst quality, jpeg artifacts, bad quality, watermark, unfinished, displeasing, chromatic aberration, signature, extra digits, artistic error, username, scan, [abstract]'" />

[![互相拥抱：两个角色框里都写了 mutual#hug，位置分别在 B3 和 D3](/images/multi-char-mutual-hug.jpg)](/images/multi-char-mutual-hug.jpg)
<span class="shot-hint">两个角色框都写 <code>mutual#hug</code>（B3 / D3）→ 互相拥抱（点击可放大）</span>

**单方主动** — 一个写 `source#hug`，另一个写 `target#hug`：

<CopyCommand command="nai4-5 -O '2girls, indoors, factory, night, fog, industrial lights, pipes, light particles, cardboard box, aesthetic, best quality,' -K 'girl, purple eyes, short hair, smile, open mouth, ruffled blouse, red blouse, pleated skirt, blonde hair, green scarf, blunt bangs, blue skirt, medium skirt, small breasts, bob cut, long sleeves, red nails, foreshortening, fang, source#hug @B3 --uc: bad; girl, very long hair, purple hair, curly hair, white jeans, white pants, golden shirt, full body, green eyes, turtleneck sweater, sleeveless turtleneck, side braid, brown boots, white fur-trimmed boots, medium breasts, sleeveless, ripped jeans, purple nails, open mouth, target#hug@D3--uc:bad'  -u 'lowres, {bad}, error, fewer, extra, missing, worst quality, jpeg artifacts, bad quality, watermark, unfinished, displeasing, chromatic aberration, signature, extra digits, artistic error, username, scan, [abstract]'" />

[![单方主动：一个角色框写 source#hug，另一个写 target#hug，位置在 B3 和 D3](/images/multi-char-source-target-hug.jpg)](/images/multi-char-source-target-hug.jpg)
<span class="shot-hint">主动方 <code>source#hug</code> + 被动方 <code>target#hug</code>（B3 / D3）（点击可放大）</span>
