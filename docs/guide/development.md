# 开发与验证

## 项目文件

- `pxt.json`：项目名称、micro:bit 目标、依赖、源码和测试文件清单。
- `main.blocks`：积木编辑器项目内容。
- `main.ts`：TypeScript 版本的游戏逻辑。
- `main.py`：对应的 Python 版本逻辑。
- `test.ts`：当前仅包含测试占位说明；作为扩展使用时不会编译该文件。
- `Makefile`：提供 `build`、`deploy` 和 `test` 目标，分别调用 `pxt build`、`pxt deploy` 和 `pxt test`。

## 在 MakeCode 中编辑

README 建议直接在 MakeCode 中导入仓库后编辑。仓库元数据声明目标为 micro:bit，目标版本为 `5.0.12`，依赖为 `core`、`radio` 和 `microphone`。

## 本地验证

如果本机已安装 PXT CLI，可以在仓库根目录执行：

```bash
make build
make test
```

`make deploy` 会调用 `pxt deploy`，其具体部署目标由 PXT/micro:bit 环境决定。文档站本身使用 `docs/` 目录内的 VitePress 命令构建：

```bash
cd docs
npm ci
npm run docs:build
```
