import { defineConfig } from 'vitepress'

export default defineConfig({
  lang: 'zh-CN',
  title: 'Flappy Bird',
  description: '基于 micro:bit MakeCode 的 Flappy Bird 示例项目文档',
  cleanUrls: true,
  themeConfig: {
    nav: [
      { text: '首页', link: '/' },
      { text: '快速开始', link: '/guide/quickstart' },
      { text: '游戏机制', link: '/guide/gameplay' },
      { text: '开发指南', link: '/guide/development' },
      { text: 'GitHub', link: 'https://github.com/BOOMDEE/flappy-bird' }
    ],
    sidebar: {
      '/guide/': [
        {
          text: '使用文档',
          items: [
            { text: '快速开始', link: '/guide/quickstart' },
            { text: '游戏机制', link: '/guide/gameplay' },
            { text: '开发与验证', link: '/guide/development' }
          ]
        }
      ]
    },
    search: { provider: 'local' },
    socialLinks: [{ icon: 'github', link: 'https://github.com/BOOMDEE/flappy-bird' }],
    footer: { message: '基于仓库源码整理，功能以项目实际内容为准。' }
  }
})
