import { defineConfig } from 'vitepress'
import sidebar from './sidebar.mts'

/** GitHub Pages 项目站路径：https://enchantgroup.github.io/STS2-EnchantedBook/ */
const base =
  typeof process !== 'undefined' && process.env.GITHUB_ACTIONS === 'true'
    ? '/STS2-EnchantedBook/'
    : '/'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  base,
  vite: {
    ssr: {
      noExternal: ['element-plus'],
    },
  },
  // 共享属性和其他顶层内容...
  /**
   * 卷首短路径：book/front_matter/<文件名>.md → /<文件名>
   * 在 front_matter 下新增页面时无需再逐条配置
   */
  rewrites: {
    'book/front_matter/:file': ':file',
    'guide/enchantments_guide': 'enchantments_guide',
  },
  head: [['link', { rel: 'icon', href: 'https://raw.githubusercontent.com/Miooowo/miowo_photobed/main/STS2/events/self_help_book-128px.png' }]],
  locales: {
    root: {
      label: '简体中文',
      lang: 'zh-CN',
      title: "杀戮尖塔2附魔书",
      description: "英雄联盟同人模组",
      themeConfig: {
        // https://vitepress.dev/reference/default-theme-config
        nav: [
          { text: '首页', link: '/' },
          { text: '开始阅读', link: '/colophon' },
          // { text: '支持创作者', link: 'https://afdian.com/a/cheesekitten' }
        ],
        sidebar,
        outlineTitle: "页面导航", // 右侧导航顶层标题
        outline: "deep", // 右侧导航标题显示 https://vitepress.dev/zh/reference/default-theme-config#outline
        docFooter: {
          prev: "上一页",
          next: "下一页",
        },
        socialLinks: [
          { icon: 'github', link: 'https://github.com/EnchantGroup/STS2-EnchantedBook' }
        ],
      }
    },
    en: {
      label: 'English',
      lang: 'en',
      link: '/en/',
      title: "Little Gwen Wiki",
      description: "League of Legends Fan Mod",
      themeConfig: {
        nav: [
          { text: 'Home', link: '/en/' },
          { text: 'Mod Introduction', link: '/en/guide' }
        ],

        sidebar: [
          {
            items: [
              { text: 'Mod Introduction', link: '/en/guide' },
            ]
          }
        ],

        socialLinks: [
          { icon: 'github', link: 'https://github.com/EnchantGroup/STS2-EnchantedBook' }
        ],
      }
    }
  }
})