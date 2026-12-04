---
name: xiaohua-docs
description: Use when writing, editing, or extending the 小划教程 documentation site (小划 AI 绘图机器人使用教程, a VitePress site at E:\1\小划教程). Covers page structure, sidebar registration, the QQ-chat demo markup, image handling and compression, and the build/preview workflow.
whenToUse: 当用户要求「继续写小划教程」「加一节 XX」「补充某章内容」，或需要修改该 VitePress 文档站的页面、侧边栏、样式、演示图时使用。
---

# 小划教程文档站

一个 VitePress 文档站，内容是**小划**（QQ 群里的 AI 绘图机器人）的使用教程。

站点根目录：`E:\1\小划教程`

## 硬性规矩（先看这条）

1. **只写用户给的内容，不要自作主张扩充。** 用户多次强调「慢慢写」「我根本写不了这么快」。没让你加的小节、提示框、比喻、延伸解释，一律不加。
2. **不要自己发明目录结构。** 用户明确说过不要分太多栏目。内容默认都写进现有页面里往下加 `##`，只有用户说「新开一节」才建新文件。
3. **图片一律按用户原话的语义写说明**，不要凭对图片的猜测改写成别的意思。曾把「Stop that!」写成别的对话气泡，被明确指出。
4. **用户写的东西照抄，不要"修正"。** 如果觉得有疑点（比如选项指令大小写可能是笔误），**在回复里问**，不要直接改。
5. 演示图**必须直接放进聊天记录对应位置**，不要堆在页面下方用并排布局（除非用户明确要并排对比）。

## 目录结构

```
E:\1\小划教程\
├── .vitepress/
│   ├── config.mts          # 站点配置：侧边栏、搜索、markdown 钩子
│   └── theme/
│       ├── index.ts        # 默认主题 + 全局注册 CopyCommand
│       ├── CopyCommand.vue # 带「复制指令」按钮的代码框
│       └── custom.css      # 主题色、聊天样式、截图样式
├── public/
│   └── images/             # 所有图片（ASCII 文件名）
├── index.md                # 首页（只有 hero，无特性卡）
├── nai/                    # NAI 绘画
│   ├── basic.md            # 基础用法
│   ├── advanced.md         # 进阶用法（权重 / 数值强调）
│   ├── multi-character.md  # 多角色提示词
│   ├── text-render.md      # 文本渲染
│   └── img2img.md          # 图生图 / 局部重绘 / 精准参考
└── README.md               # 维护者说明（已从构建排除）
```

## 加内容的标准流程

### 1. 在现有页面加一节

直接编辑对应 `.md`，往下加：

```markdown
## 新小节标题

正文……

### 子小节

……
```

**不要**改 `config.mts` 的侧边栏。

### 2. 新建一页

1. 在 `nai/` 下新建 `<name>.md`，第一行写 `# 标题`
2. 在 `.vitepress/config.mts` 的 `sidebar['/nai/']` 数组里加一行：

```ts
{ text: '侧边栏显示的文字', link: '/nai/<name>' },
```

### 3. 加演示图

**先看图片内容**（用 `read_image`），按实际画面写 alt 和说明文字，不要编。

图片放进 `public/images/`，用 ASCII 文件名（如 `inpaint-1.jpg`，不要中文名）。

引用方式（点击可放大）：

```markdown
[![说明文字](/images/xxx.jpg)](/images/xxx.jpg)
<span class="shot-hint">图下方的灰色说明（点击可放大）</span>
```

### 4. 图片压缩

源图常常很大（PNG 可到 3MB+）。用 sharp 压到合理体积：

```js
const sharp = require("sharp");
await sharp(src)
  .resize({ width: 1400, withoutEnlargement: true })  // 带小字批注的图用 1400
  .jpeg({ quality: 88, mozjpeg: true })
  .toFile(dst);
```

经验值：
- 普通插图：`width: 832`、`quality: 90`
- 带文字批注的对比图：`width: 1400`、`quality: 88`
- 目标是**每张 100–350 KB**

安装 sharp（临时目录）：

```powershell
$tmp = "$env:TEMP\imgconv"
New-Item -ItemType Directory -Force -Path $tmp | Out-Null
cd $tmp; npm init -y; npm i sharp --no-fund --no-audit
# 脚本里 require(路径拼到 $tmp\node_modules\sharp)
```

**注意**：有些 `.png` 其实是 WebP 数据改了扩展名，`System.Drawing` 读不了，一律用 sharp。

## 正文可用的自定义标记

### 聊天记录（最常用）

复刻 QQ 群对话，**演示图直接放气泡里**：

```html
<div class="chat">
  <div class="msg user">
    <div class="who">划划水</div>
    <div class="bubble"><code>nai4-5 -M 'green eyes,girl'</code></div>
  </div>
  <div class="msg bot">
    <div class="who">小划</div>
    <div class="bubble">请在 60 秒内发送需要局部重绘的原图。</div>
  </div>
  <div class="msg user">
    <div class="who">划划水</div>
    <div class="bubble"><a href="/images/xxx.jpg" target="_blank"><img src="/images/xxx.jpg" alt="说明" /></a></div>
  </div>
  <div class="msg bot">
    <div class="who">小划</div>
    <div class="bubble">已将原图调暗……<br><br><a href="/images/yyy.jpg" target="_blank"><img src="/images/yyy.jpg" alt="说明" /></a></div>
  </div>
</div>
```

- `msg user` — 靠右、粉色气泡（用户发言）
- `msg bot` — 靠左、浅底气泡（小划发言）
- 文字气泡里带图：用 `<br><br>` 换行后接 `<img>`
- 多行文本用 `<br>`，空行用 `<br><br>`

### 多图并排

只在**需要横向对比**时用（如权重对比、流程四步图）：

```html
<div class="weight-row">
  <figure>
    <a href="/images/a.jpg" target="_blank"><img src="/images/a.jpg" alt="说明" /></a>
    <figcaption>① 原图</figcaption>
  </figure>
  <figure>
    <a href="/images/b.jpg" target="_blank"><img src="/images/b.jpg" alt="说明" /></a>
    <figcaption>② 结果</figcaption>
  </figure>
</div>
<span class="shot-hint">下方说明（点击可放大）</span>
```

手机上自动转竖排。

### 带复制按钮的指令框

```html
<CopyCommand command="nai4-5 -r landscape 'girl, ...' -u 'lowres, ...'" />
```

**注意**：
- 指令里如果有英文双引号 `"`，必须写成 `&quot;`
- 换行用 `&#10;`
- `{bad}` 这类花括号没问题（作为字符串传入）
- **聊天形式里不要再加这个按钮**——聊天里的指令本来就能选中复制

## 踩过的坑（重要）

### 1. `{{` 会让构建失败

行内代码里的 `{{` 会被 Vue 当成插值表达式。如果不成对，会和后面的 `}}` 配对，导致整页编译失败。

`config.mts` 里已加了 markdown-it 钩子自动转义，**正常写就行**。但如果你新写的页面报 `Error parsing JavaScript expression`，先查是不是行内代码里有单独的 `{` 或 `}}`。

### 2. 换图必须改文件名

`public/` 里的文件**不加内容指纹**，URL 不变。换图后浏览器会继续显示缓存的旧图，看起来像「根本没替换」。

**换图时连带改文件名**（如 `multi-char-3.jpg` → `multi-char-mutual-hug.jpg`）。

### 3. 预览服务要重启

- 新增页面后，`vitepress preview` 的路由表是旧的，**必须重启**
- 换图后也要重启（它会把 `dist` 的图片缓存进内存）
- 重启前先杀端口占用，否则 `EADDRINUSE`：

```powershell
$conns = Get-NetTCPConnection -LocalPort 4173 -State Listen -ErrorAction SilentlyContinue
if ($conns) { $conns | ForEach-Object { Stop-Process -Id $_.OwningProcess -Force } }
```

`job_kill` 有时不会杀掉真正的 node 进程，需要按 PID 手动杀。

### 4. 死链会导致构建失败

VitePress 默认检查死链。链接到还不存在的页面（比如提前写「详见 XX 节」）会构建失败。**等目标页面存在了再加链接。**

## 构建与验证

```powershell
cd E:\1\小划教程
npm run build       # 产出 .vitepress/dist
npm run preview -- --port 4173
```

验证清单（每次改完都过一遍）：

```powershell
$base = "http://localhost:4173"
# 1. 所有路由 200
foreach ($p in @("/", "/nai/basic.html", "/nai/advanced.html", "/nai/multi-character.html", "/nai/text-render.html", "/nai/img2img.html")) {
  (Invoke-WebRequest -Uri "$base$p" -UseBasicParsing).StatusCode
}
# 2. 图片 200
# 3. 页面里的 <h2 id> 和预期一致
```

## 术语与事实（写内容时保持一致）

### 绘图指令

| 指令 | 模型 | 类型 |
| --- | --- | --- |
| `nai` | v3 | 全量 |
| `nai4` / `nai4c` | v4 | 全量 / 精选 |
| `nai4-5` / `nai4-5c` | v4.5 | 全量 / 精选 |
| `nai5` / `nai5c` | v5 | 全量 / 精选 |
| `nai5m` | v5 | 性价比款（60% 消耗） |

带 `c` 是精选模型（无 NSFW 训练数据）。

### 选项指令

| 指令 | 参数 | 作用 |
| --- | --- | --- |
| `-r` | 尺寸 | 改变图片尺寸，默认 832x1216 |
| `-u` | 负面提示词 | negative prompt |
| `-O` | 无 | 禁用默认质量 tag（文本渲染必用） |
| `-K` | 多角色提示词 | nai4-5 最多 6 个角色框，nai5 最多 22 个 |
| `-M` | 无 | 局部重绘（nai5c 不支持） |
| `-P` | 无 | 精准参考（支持 nai4-5/c、nai5/nai5c，nai5m 暂未支持。附加点数为 5 × 参考图张数 × 出图张数） |
| `-p` | 参数 | V4.5 为模式、强度、保真度，默认 cs,1,1。V5 为模式、强度（0–5），默认 sco,1 |
| `-n` | 0–0.99 | noise，默认 0 |
| `-N` | 0.01–0.99 | strength，默认 0.7 |

### 其他指令

- `重画` / `重画2` / `重画三张` — 重复上一条指令
- `搜索tag <关键词>` — 查角色标准 tag
- `中译英 <中文>` — 翻译画面描述（角色名不适用）
- `ai提示词 <描述>` — AI 写提示词（接 DeepSeek）

### 权重语法

- `{tag}` ×1.05，`[tag]` ÷1.05，嵌套逐层相乘
- `1.5::rain, night ::` — 数值强调（nai4+）
- `-1::hat ::` — 负数值强调（nai4-5+）
- **数字结尾的 tag 要小心**：`1.5::bm94199::` 会触发 500 错误，要写成 `1.5::bm94199 ::`

## 回复用户的风格

- 中文，简洁
- 说清楚改了哪里、为什么
- 有疑点就**问**，不要自己决定
- 不要吹嘘工作量大，不要列一堆「我做了什么」的清单式总结
