import { defineConfig } from 'vitepress'

export default defineConfig({
  title: '小划教程',
  description: '小划 AI 绘图机器人使用教程',
  lang: 'zh-CN',

  // README.md 是给维护者看的，不要变成一个页面
  srcExclude: ['README.md'],

  head: [
    ['meta', { name: 'theme-color', content: '#e85d86' }],
  ],

  markdown: {
    lineNumbers: true,

    // 行内代码里的 '{{' 必须转义。
    // markdown 渲染出的 <code>{{</code> 会被 Vue 模板编译器当成插值表达式，
    // 不成对的 '{{' 会一路和后文的 '}}' 配对，直接把整页编译搞挂。
    config(md) {
      const defaultCodeInline = md.renderer.rules.code_inline!
      md.renderer.rules.code_inline = (tokens, idx, options, env, self) => {
        if (!tokens[idx].content.includes('{{')) {
          return defaultCodeInline(tokens, idx, options, env, self)
        }
        const escaped = tokens[idx].content
          .replace(/\{\{/g, '&#123;&#123;')
          .replace(/</g, '&lt;')
          .replace(/>/g, '&gt;')
        return `<code>${escaped}</code>`
      }
    },
  },

  themeConfig: {
    // 目前只有「NAI 绘画」一栏，之后要加新章节再往这里加
    sidebar: {
      '/nai/': [
        {
          text: 'NAI 绘画',
          collapsed: false,
          items: [
            { text: '基础用法', link: '/nai/basic' },
            { text: '进阶用法', link: '/nai/advanced' },
            { text: '多角色提示词', link: '/nai/multi-character' },
            { text: '文本渲染', link: '/nai/text-render' },
            { text: '图生图 / 局部重绘 / 精准参考', link: '/nai/img2img' },
          ],
        },
      ],
    },

    outline: [2, 3],

    search: {
      provider: 'local',
      options: {
        translations: {
          button: {
            buttonText: '搜索教程',
            buttonAriaLabel: '搜索教程',
          },
          modal: {
            noResultsText: '没有找到相关内容',
            resetButtonTitle: '清除查询',
            footer: {
              selectText: '选择',
              navigateText: '切换',
              closeText: '关闭',
            },
          },
        },
      },
    },

    docFooter: { prev: '上一页', next: '下一页' },
    darkModeSwitchLabel: '外观',
    lightModeSwitchTitle: '切换到浅色模式',
    darkModeSwitchTitle: '切换到深色模式',
    sidebarMenuLabel: '菜单',
    returnToTopLabel: '回到顶部',
    outlineTitle: '本页目录',
  },
})
