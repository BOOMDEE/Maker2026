import { defineConfig } from 'vitepress'

export default defineConfig({
  lang: 'zh-CN',
  title: 'Maker2026',
  description: '2026 STEM 展评应急物资速递系统（ESP32）项目文档',
  cleanUrls: true,
  themeConfig: {
    logo: '🚀',
    nav: [
      { text: '首页', link: '/' },
      { text: '快速开始', link: '/guide/quick-start' },
      { text: '硬件与接线', link: '/guide/hardware' },
      { text: 'GitHub', link: 'https://github.com/BOOMDEE/Maker2026' }
    ],
    sidebar: [
      {
        text: '开始使用',
        items: [
          { text: '项目概览', link: '/' },
          { text: '快速开始', link: '/guide/quick-start' },
          { text: '安全测试', link: '/guide/safety' }
        ]
      },
      {
        text: '硬件与控制',
        items: [
          { text: '硬件与接线', link: '/guide/hardware' },
          { text: '控制逻辑', link: '/guide/control' }
        ]
      },
      {
        text: '开发参考',
        items: [
          { text: '开发与调试', link: '/guide/development' },
          { text: '参数参考', link: '/reference/parameters' }
        ]
      }
    ],
    outline: { level: [2, 3], label: '本页内容' },
    docFooter: { prev: '上一页', next: '下一页' },
    lastUpdated: true,
    search: { provider: 'local' },
    socialLinks: [{ icon: 'github', link: 'https://github.com/BOOMDEE/Maker2026' }],
    footer: { message: '基于仓库源码与 README 整理', copyright: 'BOOMDEE/Maker2026' }
  }
})
