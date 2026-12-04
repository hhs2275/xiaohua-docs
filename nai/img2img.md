# 图生图 / 局部重绘和精准参考

## 以图画图（img2img）

**触发方式**：把指令和图片**一起发出去**，或者**回复一张图片**同时发指令就行了。

这里我们用到新的选项指令 `-n` 和 `-N`，**都是需要带参数的选项指令**。

::: tip 什么是指令的组成部分
前面的 `-O`、`-K`、`-u` 也都是**选项指令**。选项指令就是**可选使用**的，可以不写。

可以看 [进阶用法](./advanced) 的推荐格式，除了 `-K` 和 `-u`，我们推荐放在 `[普通选项指令]` 这里——**顺序不一定**，但是**参数必须跟着选项指令走**。

比如下面两种写法是**等价**的：

```text
nai4-5 -n 0 -N 0.7 -O ...
```

```text
nai4-5 -N 0.7 -n 0 -O ...
```
:::

### 两个参数

| 选项指令 | 参数范围 | 含义 | 默认值 |
| --- | --- | --- | --- |
| `-n` | 0 – 0.99 | **noise**，添加的噪点（影响细节改变多少） | `0` |
| `-N` | 0.01 – 0.99 | **strength**，修改幅度（数字越大，跟原图越不像） | `0.7` |

`-n` 和 `-N` 都可以**省略**，省略就使用默认值。

### 两种触发方式

[![图生图演示：左边是回复图片触发，右边是指令和图片一起发送触发](/images/img2img-1.jpg)](/images/img2img-1.jpg)
<span class="shot-hint">左边：<b>回复图片</b>的方式触发（注意消息右上角的 ↑ 引用标记）；右边：<b>指令和图片一起发送</b>（点击可放大）</span>

## 局部重绘

::: warning 模型支持
局部重绘目前**仅 `nai5c` 不支持**（`nai5`、`nai5m` 都支持）。
:::

**绘图指令**：见 [基础用法 → 绘图指令](./basic#绘图指令)。

**触发方式**：添加选项指令**大写 `-M`**，**不带参数**。

### 流程

1. 用户发送指令 `nai4-5 -M '[prompt]'`（这里把 tag 写好）；
2. 小划进入**收集图片**状态；
3. 用户发送**原图片**；
4. 小划发送**降低暗度的图片**；
5. 用户使用**白色涂抹**需要局部重绘的位置后发送图片；
6. 小划发送画好的图片。

### 演示

<div class="chat">
  <div class="msg user">
    <div class="who">划划水</div>
    <div class="bubble"><code>nai4-5 -M 'green eyes,girl,big eyes'</code></div>
  </div>
  <div class="msg bot">
    <div class="who">小划</div>
    <div class="bubble">请在 60 秒内发送需要局部重绘的原图。</div>
  </div>
  <div class="msg user">
    <div class="who">划划水</div>
    <div class="bubble"><a href="/images/inpaint-1.jpg" target="_blank"><img src="/images/inpaint-1.jpg" alt="原图：红眼黑发女生在教室" /></a></div>
  </div>
  <div class="msg bot">
    <div class="who">小划</div>
    <div class="bubble">已将原图调暗（当前尺寸：832x1216，预计花费：0 点数），请使用画图工具在需要重绘的区域涂上白色，然后在 120 秒内发送回来。<br><br><a href="/images/inpaint-2.jpg" target="_blank"><img src="/images/inpaint-2.jpg" alt="小划返回的调暗后的原图" /></a></div>
  </div>
  <div class="msg user">
    <div class="who">划划水</div>
    <div class="bubble"><a href="/images/inpaint-3.jpg" target="_blank"><img src="/images/inpaint-3.jpg" alt="用白色涂抹了眼睛区域" /></a></div>
  </div>
  <div class="msg bot">
    <div class="who">小划</div>
    <div class="bubble">当前队列中有 1 个任务，你有 1 个任务正在处理</div>
  </div>
  <div class="msg bot">
    <div class="who">小划</div>
    <div class="bubble"><a href="/images/inpaint-4.jpg" target="_blank"><img src="/images/inpaint-4.jpg" alt="重绘结果：眼睛从红色变成绿色" /></a></div>
  </div>
</div>

::: tip 只有涂白的地方会被重绘
演示里眼睛从红色变成了绿色，头发、衣服、背景**全部保持不变**——这就是局部重绘的意义。
:::

## 精准参考（Precise Reference）

::: warning 模型支持
- **V4.5** 支持 `nai4-5` 和 `nai4-5c`。
- **V5** 支持 `nai5` 和 `nai5c`。`nai5m` 暂未支持。
- 在 V5 中，精准参考 `-P` 和局部重绘 `-M` 每次只能选一个。
:::

精准参考可以用图片来做**角色参考（Character Reference）**或**风格参考（Style Reference）**。V5 还加了**服装参考（Outfit Reference）**，也可以在参考角色时开启「偏好同款服装」。[NovelAI V5 精准参考公告](https://journal.novelai.net/precise-reference-v5/)

可以用它来画**数据库没有的角色**或自己的 **OC**，也可以单独参考图片里的**风格**或**服装**。

效果比普通图生图**好很多**。

::: tip 点数怎么算
启用小划点数时，V4.5 和 V5 都按 **5 点 × 参考图张数 × 出图张数** 加收精准参考点数。比如用 2 张参考图画 1 张，精准参考就加收 10 点。NovelAI 官方的附加费另计，每张参考图为 5 Anlas。
:::

::: danger 角色参考图尽量用同一个人
想还原一个角色时，可以发多张同一人物的参考图。把不同角色放在一起参考，容易混合它们的特征。
:::

### 触发方式

在绘图指令里加上**大写的 `-P`**，和提示词一起发送。

```text
nai5 -P 'girl, full body'
```

1. 小划提示收图后，在 **60 秒内**发送参考图。可以一次发多张，也可以分次发，小划会回复收集结果。
2. 发完后回复「**开始**」或 `start`。收满上限也会自动结束收图，默认上限是 **6 张**，以小划的提示为准。
3. 要中途取消，回复「**取消**」或 `cancel`。

### 演示

下面用 `nai4-5` 演示收图和开始绘图的流程。

<div class="chat">
  <div class="msg user">
    <div class="who">划划水</div>
    <div class="bubble"><code>nai4-5 -P 'multiple views'</code></div>
  </div>
  <div class="msg bot">
    <div class="who">小划</div>
    <div class="bubble">请在 60 秒内发送精准参考图片。您可以发送「开始」结束收集，发送「取消」取消任务，最多 6 张。</div>
  </div>
  <div class="msg user">
    <div class="who">划划水</div>
    <div class="bubble"><a href="/images/precise-ref-1.jpg" target="_blank"><img src="/images/precise-ref-1.jpg" alt="角色三视图参考表：正面、侧面、背面" /></a></div>
  </div>
  <div class="msg bot">
    <div class="who">小划</div>
    <div class="bubble">成功收集 1 张图片，已收集 1 张图片</div>
  </div>
  <div class="msg user">
    <div class="who">划划水</div>
    <div class="bubble">开始</div>
  </div>
  <div class="msg bot">
    <div class="who">小划</div>
    <div class="bubble">当前队列中有 1 个任务，你有 1 个任务正在处理，预扣除 5 点数</div>
  </div>
  <div class="msg bot">
    <div class="who">小划</div>
    <div class="bubble"><a href="/images/precise-ref-2.jpg" target="_blank"><img src="/images/precise-ref-2.jpg" alt="生成结果：同一角色的全身立绘与三个 Q 版" /></a></div>
  </div>
</div>

::: tip 用一张三视图就能出这么多
一张转面参考表，还原出了同一个角色的**全身立绘**和**多个 Q 版**——这正是下面「用好转面参考表」要讲的。
:::

### `-p` 参数

用**小写的 `-p`** 给每张参考图设参数。按发图顺序每张图对应一组，组内用逗号分隔，组与组之间用分号分隔，整段参数用引号包起来。逗号和分号都可以用中文或英文标点。

同时用 `-u` 时，把 `-P` 和 `-p` 放在 `-u` 前面。

#### V5（`nai5` / `nai5c`）

V5 写成 `模式,强度`，**强度范围是 0 到 5**。默认值是 `sco,1`。沿用旧的三项写法时，小划会忽略第三项保真度。

| 模式 | 参考内容 | 偏好同款服装 |
| --- | --- | --- |
| `sco`（默认） | 角色和风格 | 开启 |
| `sc` / `cs` | 角色和风格 | 关闭 |
| `co` / `oc` | 角色 | 开启 |
| `c` | 只参考角色 | 关闭 |
| `s` | 只参考风格 | 不适用 |
| `o` | 只参考服装 | 不适用 |

有效模式里的字母可以换顺序，例如 `ocs` 和 `sco` 一样。每个字母只能用一次，`so` 和 `os` 都是无效模式。

```text
nai5 -P -p 'c,1;o,2' 'girl, full body'
```

先发**角色参考图**，再发**服装参考图**。第一张用 `c,1` 参考角色，第二张用 `o,2` 参考服装。

中间留空的组会保留位置，和后面省略的组一样使用默认值 `sco,1`。例如发 4 张图时，`-p 's,2;;o,1'` 的第 2、4 张都使用默认值。参数组数最多等于成功收图的张数。

如果「重画」提示参考图链接已过期或无法访问，重新发送带 `-P` 的指令，再上传参考图。

#### V4.5（`nai4-5` / `nai4-5c`）

V4.5 写成 `模式,强度,保真度`。模式可选 `cs`（角色和风格）、`c`（角色）或 `s`（风格）。**强度（Strength）和保真度（Fidelity）都是 0 到 1**，默认值是 `cs,1,1`。

```text
nai4-5 -P -p 'cs,1,0.9;c,0.8,0.9' 'girl, full body'
```

第一张图的 `cs,1,0.9` 表示参考角色和风格，强度为 1，保真度为 0.9。第二张图的 `c,0.8,0.9` 只参考角色，强度为 0.8，保真度为 0.9。

### 强度和保真度的效果

下图是 **V4.5** 的对比。

[![Strength 和 Fidelity 的效果对比矩阵：不同参数组合下角色与风格的还原程度](/images/precise-ref-3.jpg)](/images/precise-ref-3.jpg)
<span class="shot-hint">左侧为参考图，右侧 3×2 为不同 Strength / Fidelity 组合的效果（点击可放大）</span>

### 演示：分别参考角色和风格

这里用 **V4.5** 参考**第一张图**的角色形象，保真度给到 `1`，再参考**第二张图**的风格。

<div class="chat">
  <div class="msg user">
    <div class="who">划划水</div>
    <div class="bubble"><code>nai4-5 -P -p "c,0.7,1 ; s,0.7,0.5" 'girl,full body'</code></div>
  </div>
  <div class="msg bot">
    <div class="who">小划</div>
    <div class="bubble">请在 60 秒内发送精准参考图片。您可以发送「开始」结束收集，发送「取消」取消任务，最多 6 张。</div>
  </div>
  <div class="msg user">
    <div class="who">划划水</div>
    <div class="bubble"><a href="/images/precise-ref-1.jpg" target="_blank"><img src="/images/precise-ref-1.jpg" alt="第一张：角色参考图（三视图）" /></a></div>
  </div>
  <div class="msg bot">
    <div class="who">小划</div>
    <div class="bubble">成功收集 1 张图片，已收集 1 张图片</div>
  </div>
  <div class="msg user">
    <div class="who">划划水</div>
    <div class="bubble"><a href="/images/precise-ref-5.jpg" target="_blank"><img src="/images/precise-ref-5.jpg" alt="第二张：风格参考图" /></a></div>
  </div>
  <div class="msg bot">
    <div class="who">小划</div>
    <div class="bubble">成功收集 1 张图片，已收集 2 张图片</div>
  </div>
  <div class="msg user">
    <div class="who">划划水</div>
    <div class="bubble">开始</div>
  </div>
  <div class="msg bot">
    <div class="who">小划</div>
    <div class="bubble">当前队列中有 1 个任务，你有 1 个任务正在处理，预扣除 10 点数</div>
  </div>
  <div class="msg bot">
    <div class="who">小划</div>
    <div class="bubble"><a href="/images/precise-ref-6.jpg" target="_blank"><img src="/images/precise-ref-6.jpg" alt="生成结果：角色形象来自第一张，画风来自第二张" /></a></div>
  </div>
</div>

::: tip 参数怎么对应图片
`"c,0.7,1 ; s,0.7,0.5"` 里的**第一组** `c,0.7,1` 对应**第一张**图（只参考角色，保真度给满），**第二组** `s,0.7,0.5` 对应**第二张**图（只参考风格）。

所以结果里角色形象来自 ①，画风来自 ②。
:::

## 用好转面参考表

如果你想要一个**单一且灵活**的参考，让你能够生成许多不同的视图，那么使用包含**多个视图的转面参考表（turnaround reference sheet）**可能是你最好的选择。

在使用精准参考 Character Reference 的图像时，你可能会感兴趣的标签包括：

| 标签 | 作用 |
| --- | --- |
| `multiple views` | 会生成你角色的多个不同角度 |
| `turnaround` | 与 `multiple views` 结合使用时，通常会展示你角色的**正面和背面** |
| `reference sheet` | 会生成你角色的**设计表**，不过你可能还想使用 `no text` 来阻止 AI 在图像上写设计说明 |
| `cropped shoulders` | 与 `multiple views` 结合使用时，会给你角色**脸部的特写镜头** |
| `expressions` | 会生成你角色脸部的**多张特写**，带有不同的面部表情。加入几个用于特定面部表情的标签会带来更强的效果 |
