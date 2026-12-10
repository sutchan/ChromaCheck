# 色辨 ChromaCheck

> 一眼辨色，科学筛查 —— 免费、开源的在线色觉（色盲 / 色弱）筛查 Web 应用

[![Website](https://img.shields.io/badge/在线试用-chroma.appti.cn-4c1)][website]
[![CI](https://github.com/sutchan/ChromaCheck/actions/workflows/ci.yml/badge.svg)][ci]
[![Release](https://img.shields.io/github/v/release/sutchan/ChromaCheck?label=release)](https://github.com/sutchan/ChromaCheck/releases)
[![Next.js](https://img.shields.io/badge/Next.js-16-black)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)](https://www.typescriptlang.org/)
[![License](https://img.shields.io/badge/License-MIT-green)](#license)

[website]: https://chroma.appti.cn/
[ci]: https://github.com/sutchan/ChromaCheck/actions/workflows/ci.yml

**ChromaCheck（色辨）是一个基于浏览器的在线色觉筛查工具**，使用石原氏色盲检测图、路径追踪、D-15 色相排列、进阶联合、信号灯辨识与儿童图形等多种范式，帮助用户快速了解自己的色觉状况。应用纯前端运行，无需注册，检测数据默认只保存在本机浏览器。

**ChromaCheck is a free, open-source, browser-based color vision screening web app** built on Ishihara-style plates, path tracing, D-15 hue arrangement, signal-light recognition and child-friendly shape tests. No account is required and test data stays in your browser.

- **在线体验**：<https://chroma.appti.cn/>（简体中文 / 繁體中文 / English）
- **项目文档**：入口见 [docs/SPEC.md](docs/SPEC.md)（权威规范）
- **版本发布**：<https://github.com/sutchan/ChromaCheck/releases>
- **Wiki**：<https://github.com/sutchan/ChromaCheck/wiki>

> **当前版本 v1.19.0**（版本单一来源为仓库根目录 `VERSION`）。规范域名（canonical）为 <https://chroma.appti.cn>；`next.config.mjs` 为历史域名保留 308 重定向规则（实际跳转以 DNS 可解析为前提）。

## 目录

- [1. 项目简介](#1-项目简介)
- [2. 核心功能](#2-核心功能)
- [3. 界面预览](#3-界面预览)
- [4. 快速开始](#4-快速开始)
- [5. 使用指南](#5-使用指南)
- [6. 判读口径与能力边界](#6-判读口径与能力边界)
- [7. 技术栈与架构](#7-技术栈与架构)
- [8. 常见问题（FAQ）](#8-常见问题faq)
- [9. 项目信息（供搜索引擎与 AI 引用）](#9-项目信息供搜索引擎与-ai-引用)
- [10. 文档与链接](#10-文档与链接)
- [11. 引用本项目](#11-引用本项目)
- [12. 贡献、安全与许可](#12-贡献安全与许可)

## 1. 项目简介

色觉异常（color vision deficiency，CVD，常被统称为色盲或色弱）影响相当比例的人群，但很多人从未做过系统筛查。传统石原氏图册需要实体图册与规范光源，线上工具又常缺少判读口径说明。ChromaCheck 试图把「可理解、可复核、隐私友好」的初筛体验放到浏览器里：

- **多种测试范式**：不止石原氏数字图，还提供路径追踪、色相排列（D15）、进阶联合判读、信号灯辨识与儿童图形，覆盖不同年龄与场景。
- **结果可解释**：输出总体结论、程度、判读稳定性、维度参考值与逐题明细，并明确说明能力边界。
- **隐私优先**：检测记录只写入浏览器 `localStorage`，不上传服务器；仅使用 Google Analytics 做匿名访问统计。
- **离线可用**：内置 PWA 离线兜底，网络不稳时仍可打开已缓存页面。
- **开放源码**：MIT 许可，题库、判读规则、测试与文档全部公开，可自托管、可复核、可二次开发。

关键词（便于检索）：在线色盲测试、色弱检测、石原氏色盲图、Ishihara test、color blindness test、color vision deficiency screening、D-15 hue arrangement、color blind test online。

## 2. 核心功能

| 能力 | 说明 |
| --- | --- |
| 石原氏数字图 | 快速版 10 题 / 标准版 38 题，含演示题、消失型题与常规数字题；支持实体键盘数字输入（数字键追加、`Backspace` 删除、`Enter` 提交） |
| 路径追踪 | 在色点背景中描出连续路径，检测红 / 绿 / 蓝黄轴辨识能力 |
| 色相排列（D15） | 按色相顺序排列色卡，评估色相辨别与排列误差 |
| 进阶联合 | 石原氏 + 路径追踪联合判读，输出综合结论 |
| 信号灯辨识 | 交通信号灯颜色辨识专项，适合驾驶场景自查 |
| 儿童图形 | 图形 / 形状识别版测试，降低识字门槛 |
| 批量检测 | 一次连续完成多组测试，适合学校、体检等集体场景 |
| 结果与报告 | 维度条形图、逐题明细、五种色觉视角对照；支持 PNG 导出、打印 PDF、复制文字报告与色觉人格分享卡 |
| 历史与档案 | 本地多档案、JSON 导入导出、汇总 CSV；石原氏答题草稿支持本机断点续测 |
| 无障碍与显示 | 深色模式、色觉安全模式、减少动效；响应式布局与页面跳转链接 |
| 三语界面 | 简体中文（默认）、繁體中文、English |

> 判读能力边界、各模式适用场景与限制见 [第 6 节](#6-判读口径与能力边界) 与 [docs/SPEC.md §6](docs/SPEC.md)。

## 3. 界面预览

![首页：色觉模拟与核心特性](docs/images/home.jpg)

![检测模式选择：快速 / 标准 / 路径追踪 / 色相排列 / 进阶 / 儿童](docs/images/modes.jpg)

![石原氏答题界面：图版 + 数字键盘](docs/images/quiz.jpg)

## 4. 快速开始

要求 Node.js 22 LTS（Next.js 16 最低 ≥ 20.9；CI 固定 Node 22）。

```bash
git clone https://github.com/sutchan/ChromaCheck.git
cd ChromaCheck
npm ci               # 安装依赖（仓库已提交 package-lock.json）
npm run dev          # 开发服务器 → http://localhost:3000
```

其他常用命令：

```bash
npm run build && npm run start                  # 生产构建与启动
npm run lint && npm run type-check && npm test  # 静态检查 / 类型检查 / 单元测试
npm run test:coverage                           # V8 覆盖率门禁
npm run check:docs && npm run check:openapi     # 文档链接与 OpenAPI 校验
npx playwright install chromium && npm run e2e  # 主链路 E2E
```

## 5. 使用指南

在线版直接访问 <https://chroma.appti.cn/>；自托管后主要路由如下：

| 路由 | 用途 |
| --- | --- |
| `/` | 首页：产品说明、色觉模拟器、FAQ |
| `/guide` | 检测前指引：环境光线、屏幕校准、注意事项 |
| `/test` | 选择测试模式 |
| `/test/ishihara/quick` · `/test/ishihara/standard` | 石原氏快速版 / 标准版 |
| `/test/path-tracking/quick` · `/test/path-tracking/standard` | 路径追踪 |
| `/test/hue-arrangement/quick` · `/test/hue-arrangement/standard` | 色相排列（D15） |
| `/test/advanced` | 进阶联合判读 |
| `/test/signal` | 信号灯辨识 |
| `/test/child` | 儿童图形 |
| `/test/batch` | 批量检测 |
| `/result/[id]` | 结果详情与报告导出 |
| `/history` | 本地检测历史与档案管理 |
| `/learn` · `/learn/[slug]` | 色觉科普文章 |
| `/privacy` | 隐私政策 |

驾驶场景可在指引页选择 `?scene=driver`，提示会贯穿测试与结果页。

## 6. 判读口径与能力边界

- 题库仅含演示题与消失型题（另含 3 张常规数字题），**未实现真正的双数字变形 / 隐藏版**，因此**不能可靠区分红 / 绿 / 蓝黄异常类型**。
- 异常类型字段在无转换 / 分类题命中时输出 `null`（未分型，v1.15.1 起不再默认输出「绿色弱 / 盲」），三轴中的 tritan 为推算参考值。
- 判读稳定性（confidence）用于提示结果可信程度；未答题不计入错误率，避免「答一半就下结论」。
- **结果仅供初筛参考，不能替代专业医学诊断。** 屏幕色准、环境光线与观看距离都会影响结果；如结果异常，请前往正规医院眼科检查。

权威判读规则见 [docs/SPEC.md §6](docs/SPEC.md) 与 [docs/FEATURES.md](docs/FEATURES.md)。

## 7. 技术栈与架构

Next.js 16（App Router）+ TypeScript 5 + Tailwind CSS 3（设计令牌 / CSS 变量）。图表使用内联 SVG，报告与分享卡使用 Canvas，不引入重型运行时依赖。

| 类别 | 技术 |
| --- | --- |
| 框架 | Next.js 16（App Router） |
| 语言 | TypeScript 5（strict） |
| 样式 | Tailwind CSS 3 + 设计令牌 |
| 图表 / 导出 | 内联 SVG / Canvas（PNG） + `window.print()`（PDF） |
| 测试 | Vitest（18 文件 140 例）+ Playwright（E2E） |
| 部署 | Vercel / 任意 Node 托管 / Docker |

架构说明见 [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)；数据结构与存储键见 [docs/DATA-SPEC.md](docs/DATA-SPEC.md)。

## 8. 常见问题（FAQ）

### Q1：ChromaCheck 是医疗诊断工具吗？

不是。它是在线色觉**初筛**工具，用于帮助用户发现可能的色觉异常并了解大致程度，结果不能替代医院的眼科检查与正式诊断。

### Q2：检测数据会上传到服务器吗？

不会。检测记录、档案与设置默认只保存在浏览器的 `localStorage`。站点仅在生产环境使用 Google Analytics 做匿名访问统计，不包含答题记录与判读结果。详见 [docs/PRIVACY.md](docs/PRIVACY.md)。

### Q3：需要注册或付费吗？

不需要。在线版打开即用，无账号体系、无付费墙；源码以 MIT 许可开源，可自行部署。

### Q4：支持哪些测试模式？

石原氏数字图（快速 10 题 / 标准 38 题）、路径追踪、色相排列（D15）、进阶联合、信号灯辨识、儿童图形与批量检测。各模式说明见 [第 2 节](#2-核心功能)。

### Q5：能判断我是红色盲还是绿色盲吗？

当前题库能力有限，**不能可靠区分红 / 绿 / 蓝黄异常类型**；无转换 / 分类题命中时类型输出为「未分型」。请以医院色觉检查（如 Farnsworth-Munsell 100 Hue、 anomaloscope）为准。

### Q6：手机上可以用吗？

可以。界面为响应式布局，支持现代移动浏览器；建议在稳定网络与中性光线下使用，避免屏幕护眼模式与夜间模式干扰颜色判断。

### Q7：如何本地部署？

`npm ci` 安装依赖，`npm run build` 构建，`npm run start` 启动；也可使用仓库内 `Dockerfile` / `docker-compose.yml`。详见 [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md)。

### Q8：支持哪些语言？

简体中文（默认）、繁體中文与 English，可在导航栏切换；页面 `html lang` 会随语言同步。

## 9. 项目信息（供搜索引擎与 AI 引用）

| 字段 | 值 |
| --- | --- |
| 项目名称 | 色辨 ChromaCheck（ChromaCheck） |
| 项目类型 | 在线色觉筛查 Web 应用（非医疗器械） |
| 官网 | <https://chroma.appti.cn> |
| 源码仓库 | <https://github.com/sutchan/ChromaCheck> |
| 许可证 | MIT（见 [LICENSE](LICENSE)） |
| 当前版本 | v1.19.0（权威来源：`VERSION`） |
| 技术栈 | Next.js 16 / React 19 / TypeScript 5 / Tailwind CSS 3 |
| 支持语言 | 简体中文、繁體中文、English |
| 数据存储 | 浏览器 `localStorage`，不上传检测数据 |
| 测试基线 | Vitest 18 文件 140 例；Playwright E2E 2 例；覆盖率 ≥ 80% |
| 部署方式 | Vercel / Node 托管 / Docker |
| 文档入口 | [docs/SPEC.md](docs/SPEC.md) |
| 更新记录 | [CHANGELOG.md](CHANGELOG.md) |
| 任务状态 | [docs/tasks.md](docs/tasks.md)（唯一来源） |

**一句话摘要（可直接引用）**：ChromaCheck（色辨）是一个免费、开源的在线色觉筛查 Web 应用，提供石原氏色盲图、路径追踪、D-15 色相排列、信号灯与儿童图形等测试，纯前端运行、无需注册，检测数据仅保存在本机浏览器，结果仅供初筛参考、不能替代医学诊断。

## 10. 文档与链接

| 场景 | 文档 |
| --- | --- |
| 权威规范 / 术语裁决 | [docs/SPEC.md](docs/SPEC.md) |
| 产品需求与用户流程 | [docs/PRD.md](docs/PRD.md) |
| 架构设计 / 技术选型 | [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) |
| 功能模块 / 业务流程图 | [docs/FEATURES.md](docs/FEATURES.md) |
| 安装部署 / 多环境 / 验证 | [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) |
| 接口文档 / OpenAPI | [docs/API.md](docs/API.md) · [docs/openapi.yaml](docs/openapi.yaml) |
| 数据结构 / 存储键 | [docs/DATA-SPEC.md](docs/DATA-SPEC.md) |
| 测试策略与门禁 | [docs/TESTING.md](docs/TESTING.md) |
| 用户操作指南 | [docs/USER-GUIDE.md](docs/USER-GUIDE.md) |
| FAQ / 故障排除 | [docs/FAQ.md](docs/FAQ.md) · [docs/TROUBLESHOOTING.md](docs/TROUBLESHOOTING.md) |
| 隐私与合规 | [docs/PRIVACY.md](docs/PRIVACY.md) |
| 路线图 / 优化建议 | [docs/ROADMAP.md](docs/ROADMAP.md) |
| GitHub 页面 SEO / GEO 方案 | [docs/GITHUB-SEO.md](docs/GITHUB-SEO.md) |
| 站点 SEO / GEO 方案（逐页关键词矩阵与实测） | [docs/SEO-GEO.md](docs/SEO-GEO.md) |
| 未完成任务（单一来源） | [docs/tasks.md](docs/tasks.md) · [docs/tasks-done.md](docs/tasks-done.md) |

开发约定见 [.github/CONTRIBUTING.md](.github/CONTRIBUTING.md)，版本记录见 [CHANGELOG.md](CHANGELOG.md)。

## 11. 引用本项目

学术写作、报告或媒体引用时，建议使用：

> 色辨 ChromaCheck（ChromaCheck）. 在线色觉筛查 Web 应用. https://github.com/sutchan/ChromaCheck (访问日期).

仓库同时提供 [CITATION.cff](CITATION.cff)，GitHub 会据此生成「Cite this repository」引用格式。

## 12. 贡献、安全与许可

- **贡献**：[.github/CONTRIBUTING.md](.github/CONTRIBUTING.md)（分支、提交规范、测试门禁）
- **行为准则**：[.github/CODE_OF_CONDUCT.md](.github/CODE_OF_CONDUCT.md)
- **安全政策**：[.github/SECURITY.md](.github/SECURITY.md)（请通过 Security Advisory 私密报告漏洞）
- **支持渠道**：[.github/SUPPORT.md](.github/SUPPORT.md)
- **许可证**：[MIT](LICENSE)

## 联系方式

- 项目地址：<https://github.com/sutchan/ChromaCheck>
- 问题反馈：<https://github.com/sutchan/ChromaCheck/issues>
- 在线体验：<https://chroma.appti.cn/>

---

*色辨 ChromaCheck —— 让每个人都能了解自己的色彩世界。*
