import DefaultTheme from 'vitepress/theme'
import CopyCommand from './CopyCommand.vue'
import './custom.css'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    // 正文里可以直接写 <CopyCommand command="..." />
    app.component('CopyCommand', CopyCommand)
  },
}
