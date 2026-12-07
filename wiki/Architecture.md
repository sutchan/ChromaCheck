# 架构与技术栈

## 技术栈

- Next.js 16（App Router）+ React 19
- TypeScript 5（strict）
- Tailwind CSS 3 + 设计令牌 / CSS 变量
- Vitest（单元测试）+ Playwright（E2E）
- Vercel / Node 托管 / Docker

## 目录

| 目录 | 内容 |
| --- | --- |
| `app/` | 路由与页面（首页、检测、结果、历史、科普、隐私） |
| `components/` | UI、测试、结果与分享卡组件 |
| `lib/` | 题库、判读、存储、SEO、校验与工具函数 |
| `public/` | 图标、分享图与静态资源 |
| `docs/` | 规范、架构、数据、测试与任务文档 |
| `prototype/` | 设计验证原型（不是生产实现） |

## 数据存储

检测记录、档案与设置保存在浏览器 `localStorage`，不上传服务器。存储键与结构见 `docs/DATA-SPEC.md`。生产环境仅使用 Google Analytics 做匿名访问统计，不包含答题记录与判读结果。

## 判读与页面

- 题库：`lib/questions.ts` / 各题型数据；
- 判读：`lib/scoring.ts` 与 SPEC §6；
- 路由清单：`lib/seo-routes.ts`；
- 结果校验：`lib/result-validation.ts`。

完整说明见仓库 `docs/ARCHITECTURE.md`。
