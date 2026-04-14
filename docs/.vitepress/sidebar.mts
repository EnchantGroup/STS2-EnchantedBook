import type { DefaultTheme } from 'vitepress/theme'

/**
 * 使用数组形式：所有会显示侧栏的文档页共用同一套侧栏。
 * （若用对象键，须与「重写后的 URL 前缀」一致；/book/front_matter/ 已无法匹配 /colophon 等短路径。）
 */
const sidebar: DefaultTheme.Sidebar = [
  {
    text: '前页',
    collapsed: false,
    items: [
      { text: '扉页', link: '/colophon' },
      { text: '版权页', link: '/copyright_page' },
      { text: '目录', link: '/contents' },
      { text: '前言', link: '/foreword' },
    ],
  },
  {
    text: '第一编 · 附魔指南',
    collapsed: false,
    items: [
      { text: '什么是附魔？', link: '/guide/what-is-enchantment' },
      { text: '如何创建附魔？', link: '/guide/create-enchantment' },
      { text: '附魔图鉴', link: '/guide/enchantments_guide' },
    ],
  },
]

export default sidebar
