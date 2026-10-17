# 基础用法

## 从文本生成图片（text2img）

输入 **绘图指令 + 提示词（prompt）** 即可开始绘制：

```text
nai4-5  nahida(genshen impact),1girl,solo,sit,swing,sitting on swing
```

::: warning 指令与提示词之间用空格隔开
`nai4-5` 和后面的提示词之间**必须用空格分开**，紧挨着写机器人会认不出你的提示词。
:::

::: tip 找不到减号？
此教程的指令和选项指令的短横 `-` 均为**减号**。如果在你的默认键盘上找不到，可以去**数字键盘**找减号。
:::

### 绘图指令

| 指令 | 对应模型 | 类型 |
| --- | --- | --- |
| `nai` | v3 | 全量模型 |
| `nai4` | v4 | 全量模型 |
| `nai4c` | v4 | 精选模型 |
| `nai4-5` | v4.5 | 全量模型 |
| `nai4-5c` | v4.5 | 精选模型 |
| `nai5` | v5 | 全量模型 |
| `nai5c` | v5 | 精选模型 |
| `nai5m` | v5 | 性价比款 |

::: tip 怎么选模型
- **带 `c` 的是精选模型**，不带的是**全量模型**；
- 精选模型**没有 NSFW 训练数据**，画常规内容优先用它；
- `nai5m` 是 `nai5` 的**性价比款**，只用 **60% 的消耗**就可以接近 `nai5` 的性能；
- 想要更新的模型，就用版本号更高的指令（`nai5` / `nai5c`）。
:::

### 提示词（prompt）

用提示词描述你想要的图像，规则如下：

- **关键词需要为英文**（`nai5` 初步支持了中文、日文、韩文）
- 多个提示词之间用**逗号** `,` 分隔
- 单个提示词可以由多个单词组成，单词之间用**空格**或**下划线** `_` 分隔

::: tip 角色名后面为什么要加括号
`nahida(genshen impact)` 这种写法，前半段是角色名，括号里是作品来源。带上作品来源能让模型更准确地认出这个角色，比只写角色名效果好很多。
:::

### 演示

[![基础用法演示 1：输入绘图指令后，机器人回报队列情况并返回生成的图片](/images/basic-usage-1.jpg)](/images/basic-usage-1.jpg)
<span class="shot-hint">输入指令 → 机器人回报队列 → 返回图片（点击可放大）</span>

::: tip 看到「队列」提示别慌
出图不是瞬时的，机器人会先告诉你当前排队情况，比如「当前队列中有 6 个任务，你有 1 个任务正在处理」——意思是**前面还有 5 个任务在画，你现在这个已经在画了**。人多时等久一点是正常的，不用重复发送指令。
:::

## 改变图片尺寸

```text
nai4-5 -r [尺寸]  [prompt]
```

- `-r` 是 `nai` 指令的**选项指令**，是可选的；
- `[尺寸]` 是**选项参数**（部分选项指令没有选项参数，属于开关这类的）。

::: warning 记得用空格隔开
`nai` 指令、选项指令、选项参数、提示词之间需要**空格**隔开。
:::

我们生成图片的**默认尺寸是 832x1216**，可以根据需求改成 `宽度x高度`。

| 方向 | 写法 | 尺寸 |
| --- | --- | --- |
| 竖图 | `portrait` | 832x1216（默认） |
| 横图 | `landscape` | 1216x832 |
| 方图 | `square` | 1024x1024 |

::: warning 尺寸影响点数
**大于 1024x1024 像素**的会**额外扣除点数**。
:::

例如，下面三条是等价的：

```text
nai4-5 -r 横图  nahida(genshen impact),1girl,solo,sit,swing,sitting on swing
```

```text
nai4-5 -r landscape  nahida(genshen impact),1girl,solo,sit,swing,sitting on swing
```

```text
nai4-5 -r 1216x832  nahida(genshen impact),1girl,solo,sit,swing,sitting on swing
```

## 负面提示词（negative prompt）

```text
nai4-5 -r [尺寸] [prompt] -u [negative prompt]
```

负面提示词的要求和提示词一致，同样用**英文**、**逗号**分隔。用于**排除不想要的标签**，常见的例如 `lowres, bad anatomy, bad hands...`（低分辨率、糟糕的解剖、糟糕的手……）这类我们不想要的内容。

例如：

```text
nai4-5 -r landscape  nahida(genshen impact),1girl,solo,sit,swing,sitting on swing -u lowres, bad anatomy, bad hands, extra digits, missing fingers, watermark, signature, username, blurry, worst quality, {bad}, error, fewer, extra, missing, jpeg artifacts, bad quality, unfinished, displeasing, chromatic aberration, artistic error, scan
```

## 重画

重复上一个 `nai` 绘画指令的参数，再画一张。

下面这些写法**都是合法的**：

- `重画`
- `重画2`、`重画二`、`重画两`
- `重画三张`、`重画3张`

::: warning
此功能暂不支持下文提到的「导演工具」。
:::

## 不会写英文提示词？

用不上英文也能把图画出来，小划准备了两个辅助指令。

### 搜索tag

```text
搜索tag 纳西妲
```

用来查角色的标准 tag。这里的 tag 由**所有使用者共同添加**，所以查到就是群里公认的准确写法，直接抄进提示词即可。

### 中译英

```text
中译英 女孩，坐在秋千上
```

把你想要的中文描述翻译成英文提示词，适合翻译**画面描述**（动作、场景、氛围等）。

::: warning 角色名一般不适用
中译英对**角色名字**一般不适用——机器翻出来的名字和标准 tag 往往对不上。角色名请配合 `搜索tag` 使用。
:::

### ai提示词

```text
ai提示词 纳西妲：Nahida，坐在秋千上
```

让 AI 直接帮你写出一整条排版好的、可以直接用的提示词，适合描述得比较具体、或者你懒得自己想结构的场景。

> 出于成本考虑，这个指令背后接的是 DeepSeek。

::: tip 配合使用
`搜索tag` 拿角色名 → `中译英` / `ai提示词` 补画面描述 → 拼成一条完整的 `nai` 指令发送。
:::

### 演示

[![基础用法演示 2：搜索tag、中译英、ai提示词三个辅助指令的实际效果](/images/basic-usage-2.jpg)](/images/basic-usage-2.jpg)
<span class="shot-hint">搜索tag → 中译英 → ai提示词（点击可放大）</span>

## 我要立即尝试

[➡️ **我要立即尝试**](https://qm.qq.com/q/HTkqIjn72K)
