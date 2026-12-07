# 快速开始

## 在线使用

打开 https://chroma.appti.cn ，可按导航进入：

1. `/guide`：阅读环境光线、屏幕校准与注意事项；
2. `/test`：选择石原氏快速 / 标准、路径追踪、色相排列（D15）、进阶联合、信号灯或儿童图形；
3. 完成答题后查看结果页，可导出 PNG、打印 PDF 或复制文字报告；
4. `/history` 查看本机历史，可导出 / 导入 JSON 或汇总 CSV。

驾驶场景可在指引页使用 `?scene=driver`，提示会贯穿测试与结果页。

## 本地运行

要求 Node.js 22 LTS（Next.js 16 最低 >= 20.9）。

```bash
git clone https://github.com/sutchan/ChromaCheck.git
cd ChromaCheck
npm ci
npm run dev
```

打开 http://localhost:3000。

## 构建与检查

```bash
npm run build && npm run start
npm run lint && npm run type-check && npm test
npm run test:coverage
npm run check:docs && npm run check:openapi
npx playwright install chromium && npm run e2e
```

更多部署方式见仓库 `docs/DEPLOYMENT.md`。
