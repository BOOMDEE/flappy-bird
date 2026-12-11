# 快速开始

## 作为 MakeCode 扩展导入

1. 打开 [MakeCode for micro:bit](https://makecode.microbit.org/)。
2. 点击“新项目”。
3. 打开齿轮菜单，选择“扩展”。
4. 搜索并导入仓库地址：`https://github.com/BOOMDEE/flappy-bird`。

README 也提供了直接导入 URL 的方式：在 MakeCode 中点击“导入”，再选择“导入 URL”，粘贴上面的地址并确认。

## 运行游戏

项目创建小鸟并放在坐标 `(0, 2)`，随后进入持续循环。按下 **A** 按钮，小鸟向上移动一格；按下 **B** 按钮，小鸟向下移动一格。障碍物从右侧进入，遇到碰撞时游戏结束。

项目代码使用 micro:bit 的 5×5 LED 坐标和 `game`、`input`、`basic` API。具体行为以 MakeCode 目标版本为准。
