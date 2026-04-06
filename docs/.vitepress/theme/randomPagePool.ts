/**
 * 「随便读个一段」随机跳转的候选路径（需与 docs 下真实页面一致）。
 * 新增文档后把路径加进对应语言数组即可。
 */
export const randomPagePoolByLocale: Record<string, readonly string[]> = {
  root: [
    '/colophon',
    '/copyright_page',
    '/contents',
    '/guide/what-is-enchantment',
    '/guide/enchantments_guide',
    '/markdown-examples',
    '/api-examples',
  ],
  en: ['/en/guide/what-is-enchantment'],
}
