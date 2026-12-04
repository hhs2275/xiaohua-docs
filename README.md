# 小划教程

小划 AI 绘图机器人的使用教程站，基于 [VitePress](https://vitepress.dev/) 构建。

## 加入 QQ 群

用 QQ 扫码加入「划划水の泡泡岛」（群号 `112879548`）。

<img src="./public/images/qq-group-qr.jpg" width="360" alt="划划水の泡泡岛 QQ 群入群二维码">

## 给 AI agent 看

本仓库配了一个项目级 skill：`.dsh/skills/xiaohua-docs/SKILL.md`

它写清楚了怎么写这个站——页面结构、聊天演示标记、图片压缩、构建验证，以及几条踩过的坑。让 agent 先读它再动手。

（`E:\1\.dsh\skills\xiaohua-docs\SKILL.md` 也有一份，给在上级目录打开工作区的 agent 用。）

## 常用命令

```bash
npm install       # 首次：装依赖
npm run dev       # 本地开发（自动热更新，默认 http://localhost:5173）
npm run build     # 构建静态站点到 .vitepress/dist
npm run preview   # 预览构建结果（默认 http://localhost:4173）
```

## 目录结构

```
小划教程/
├── .vitepress/
│   ├── config.mts        # 站点配置：侧边栏、搜索、标签文案
│   └── theme/
│       ├── index.ts      # 引入默认主题 + 自定义样式
│       └── custom.css    # 主题色、截图样式
├── public/
│   └── images/           # 聊天截图（放这里，所有页面共用）
├── index.md              # 首页
└── nai/                  # NAI 绘画
    ├── basic.md           # 基础用法
    ├── advanced.md        # 进阶用法（权重 / 数值强调）
    ├── multi-character.md # 多角色提示词（竖线 / -K / 动作标签）
    ├── text-render.md     # 文本渲染（-O / Text:）
    └── img2img.md         # 图生图 / 局部重绘 / 精准参考
```

## 可用的自定义样式

`custom.css` 里预置了几个 class，正文里可以直接用：

| 用途 | 写法 |
| --- | --- |
| 点击放大的截图 | `[![说明](/images/x.jpg)](/images/x.jpg)` |
| 图下方灰色说明 | `<span class="shot-hint">说明文字</span>` |
| 多图并排对比 | `<div class="weight-row"><figure>…</figure></div>` |
| 复刻 QQ 对话 | `<div class="chat"><div class="msg user"><div class="who">划划水</div><div class="bubble">…</div></div></div>` |

`chat` 里 `msg` 用 `user`（靠右、粉色气泡）或 `bot`（靠左、浅底气泡）。

## 带复制按钮的指令框

正文里直接写这个标签，就得到一个带「复制指令」按钮的代码框：

```html
<CopyCommand command="nai4-5 -r landscape 'girl, ...' -u 'lowres, ...'" />
```

⚠️ 注意事项：

- 指令里**不能出现英文双引号 `"`**（会截断属性）。用单引号 `'` 包提示词正好合适。
- 指令里的 `{bad}` 这类花括号**没问题**，属性值是当字符串传的，不会被 Vue 当插值。
- 组件定义在 `.vitepress/theme/CopyCommand.vue`，已在 `theme/index.ts` 全局注册。

## 加新内容

### 在当前页继续往下写

直接编辑 `nai/basic.md` 往下加 `##` 小节就行，比如再加一个「参数详解」。
**不用**为每个小节单独建页面。

### 加一页文档

新建 `.md` 文件，然后在 `.vitepress/config.mts` 的 `sidebar` 里加一行：

```ts
sidebar: {
  '/nai/': [
    {
      text: 'NAI 绘画',
      items: [
        { text: '基础用法', link: '/nai/basic' },
        { text: '新页面', link: '/nai/new-page' },   // ← 加这里
      ],
    },
  ],
},
```

### 加一个新章节

在根目录建新目录（如 `img2img/`），放一个 `.md`，然后在 `config.mts` 里加一个 sidebar 分组：

```ts
sidebar: {
  '/nai/': [ /* NAI 绘画 */ ],
  '/img2img/': [
    { text: '图生图', items: [{ text: '基础用法', link: '/img2img/basic' }] },
  ],
},
```

### 加一张截图

图片放进 `public/images/`，在 `.md` 里这样写（**用 `/` 开头的绝对路径，不要用相对路径**）：

```markdown
[![说明文字](/images/xxx.jpg)](/images/xxx.jpg)
<span class="shot-hint">图下面的说明文字</span>
```

外层那个 `[]()` 套一层是为了**点击可以看原图**，`shot-hint` 是图下方的灰色说明文字（样式在 `custom.css`）。

::: danger 换图必须改文件名
`public/` 里的文件**不会加内容指纹**，URL 永远不变。所以你把 `multi-char-3.jpg` 换成新图后，**浏览器会继续显示缓存的旧图**，看起来就像「根本没替换」。

换图时请**连带改文件名**（比如 `multi-char-3.jpg` → `multi-char-mutual-hug.jpg`），URL 变了才会真正刷新。

如果不想改名，就只能让读者自己 **Ctrl+F5 强制刷新**——不推荐。

:::

