---
layout: home
hero:
  name: Flappy Bird
  text: 在 micro:bit 上运行的 MakeCode 小游戏
  tagline: 用按钮控制小鸟，穿过不断靠近的障碍物
  actions:
    - theme: brand
      text: 快速开始
      link: /guide/quickstart
    - theme: alt
      text: 查看源码
      link: https://github.com/BOOMDEE/flappy-bird
features:
  - title: 面向 micro:bit
    details: 项目声明支持目标为 micro:bit，依赖 core、radio 和 microphone。
  - title: 两种源码视图
    details: 仓库同时包含 MakeCode 生成的 TypeScript 与 Python 实现，便于学习和编辑。
  - title: 规则简单清晰
    details: A/B 按钮控制上下移动，障碍物按固定节拍生成并向左移动，碰撞即结束。
---

## 项目简介

Flappy Bird 是一个可作为 MakeCode 扩展导入的 micro:bit 项目。仓库使用 PXT 配置（`pxt.json`），首选编辑器为积木编辑器（`blocksprj`）。

## 直达入口

- [在 MakeCode 中打开](https://makecode.microbit.org/)
- [阅读快速开始](/guide/quickstart)
- [查看 GitHub 仓库](https://github.com/BOOMDEE/flappy-bird)

> 文档只记录仓库 README、`pxt.json`、`main.ts`、`main.py`、`Makefile` 和测试文件中已实现的内容。
