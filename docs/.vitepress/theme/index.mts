import type { EnhanceAppContext } from 'vitepress/client'
import ElementPlus from 'element-plus'
import zhCn from 'element-plus/es/locale/lang/zh-cn'
import 'element-plus/dist/index.css'
import 'element-plus/theme-chalk/dark/css-vars.css'
import DefaultTheme from 'vitepress/theme'
import EnchantmentsTable from './EnchantmentsTable.vue'
import Layout from './Layout.vue'
import RandomRedirect from './RandomRedirect.vue'
import './custom.css'

export default {
  extends: DefaultTheme,
  Layout,
  enhanceApp({ app }: EnhanceAppContext) {
    app.use(ElementPlus, { locale: zhCn, size: 'default' })
    app.component('RandomRedirect', RandomRedirect)
    app.component('EnchantmentsTable', EnchantmentsTable)
  },
}