# 色辨 ChromaCheck 技术架构文档

> **规范遵循**：本文档为 [SPEC.md](./SPEC.md) 的子主题分册；若与 SPEC 冲突，以 SPEC 为准。
> **实现状态**：v1.0–v1.18.1 已实现（按 [SPEC.md](./SPEC.md) §0.3 分类清单）；纯前端、无服务端 API 路由。权威总纲见 [SPEC.md](./SPEC.md)，任务清单见 [tasks.md](./tasks.md)。
> **原型定位**：`prototype/` 为独立的高保真原型与设计验证参考（含早期 JS 移植源），**非应用运行依赖**；应用源码以 `lib/` 与 `components/` 为准，删除 `prototype/` 不影响构建与运行。

| 项目 | 内容 |
|------|------|
| 文档版本 | v1.18.1 |
| 创建日期 | 2026-09-03 |
| 技术负责人 | ChromaCheck 团队 |

---

## 1. 架构总览

### 1.1 架构风格

本项目采用 **客户端渲染（CSR）为主 + 静态生成（SSG）为辅** 的混合架构：

- **营销/科普页面**（首页、科普文章）：使用 SSG 静态生成，利于 SEO 和首屏加载。
- **检测/结果页面**：使用 CSR 客户端渲染，检测过程涉及大量交互和状态管理，无需 SEO。
- **公开文本接口**：现有 Route Handler 仅 `app/llms.txt/route.ts` 与 `app/llms-full.txt/route.ts` 两个静态 GEO 索引；业务 API（数据上报 / 题库远程更新）为历史规划，当前不实现。

### 1.2 架构图

```
┌─────────────────────────────────────────────────────────┐
│                        客户端 (Browser)                    │
│                                                           │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────────┐ │
│  │  首页/科普   │  │  检测模块    │  │   结果/报告模块  │ │
│  │  (SSG)      │  │  (CSR)      │  │    (CSR)        │ │
│  └──────┬──────┘  └──────┬──────┘  └────────┬────────┘ │
│         │                │                    │          │
│         └────────────────┼────────────────────┘          │
│                          │                               │
│              ┌───────────┴───────────┐                   │
│              │    React Context       │                   │
│              │    (全局状态管理)       │                   │
│              └───────────┬───────────┘                   │
│                          │                               │
│         ┌────────────────┼────────────────┐              │
│         ▼                ▼                ▼              │
│  ┌────────────┐  ┌────────────┐  ┌──────────────┐      │
│  │  题库数据   │  │  判读引擎   │  │  本地存储      │      │
│  │  (静态JSON) │  │  (纯函数)   │  │  (localStorage)│     │
│  └────────────┘  └────────────┘  └──────────────┘      │
└─────────────────────────────────────────────────────────┘
                          │
                          │ HTTPS（由托管平台提供）
                          ▼
┌─────────────────────────────────────────────────────────┐
│                      服务端 (Vercel)                       │
│                                                           │
│  ┌──────────────┐  ┌──────────────┐  ┌───────────────┐ │
│  │  Next.js SSR │  │  API Routes  │  │  静态资源 CDN  │ │
│  │  / SSG 渲染  │  │  (可选上报)  │  │  (检测图/图片) │ │
│  └──────────────┘  └──────┬───────┘  └───────────────┘ │
│                             │                             │
│                             ▼                             │
│                    ┌───────────────┐                      │
│                    │  可选数据库    │                      │
│                    │ (Vercel KV /  │                      │
│                    │   Postgres)    │                      │
│                    └───────────────┘                      │
└─────────────────────────────────────────────────────────┘
```

> 注：图中 `API Routes` 与 `可选数据库` 均为**未实现规划**。当前应用仅 `app/llms.txt/route.ts`、`app/llms-full.txt/route.ts` 两个 Route Handler，无数据库（详见 SPEC §2.3）。

### 1.3 设计原则

1. **隐私优先**：默认纯前端运行，不收集用户数据；除 GA4 外无服务端上报通道。
2. **性能优先**：检测图预加载、代码分割、懒加载，确保检测流程流畅。
3. **可维护性**：题库数据与判读逻辑分离，组件单一职责，类型全覆盖。
4. **可访问性**：遵循 WCAG 2.1 AA 标准，支持键盘导航、屏幕阅读器。
5. **渐进增强**：核心检测功能在低配置设备上也能正常运行。

---

## 2. 前端架构

### 2.1 技术选型理由

| 技术 | 选型理由 | 替代方案 |
|------|----------|----------|
| Next.js 16 App Router | SSR/SSG/CSR 混合渲染、文件路由、内置优化、Vercel 原生部署 | Nuxt.js、Remix、纯 React + Vite |
| TypeScript | 类型安全、减少运行时错误、IDE 智能提示、题库/结果数据结构复杂 | JavaScript |
| Tailwind CSS | 原子化 CSS、开发效率高、 bundle 体积小、设计系统一致性 | CSS Modules、styled-components |
| Canvas API | 路径追踪等需像素级绘制与交互（离屏 canvas 缓存） | SVG（性能较差） |
| 内联 SVG | 结果图表（雷达/条形）与检测图零依赖自绘，无额外 bundle | Recharts、ECharts（引入额外依赖） |

### 2.2 目录结构说明

```
> 下方为核心结构摘要（完整文件清单以仓库目录与 `README.md` 项目结构树为准，二者相互补充）。

app/                          # Next.js App Router 页面
├── layout.tsx                # 根布局（含 ThemeProvider、GoogleAnalytics、skip link）
├── page.tsx                  # 首页（含色觉模拟 CvdSimulator）
├── not-found.tsx             # 404
├── globals.css               # 全局样式 + 设计令牌 + prefers-reduced-motion
├── icon.svg                  # 站点图标
├── robots.ts / sitemap.ts / llms.txt/route.ts / llms-full.txt/route.ts   # SEO/GEO（v1.6；llms-full.txt 为 v1.17.0 补全）
├── guide/page.tsx            # 检测前指引（含屏幕校准提示 v1.7）
├── offline/page.tsx          # PWA 离线兜底页
├── test/
│   ├── page.tsx              # 模式选择（快速 / 标准 / 路径追踪 / 色相排列 / 进阶联合 / 信号灯 / 批量 / 儿童）
│   ├── ishihara/[mode]/page.tsx      # 石原氏测试（支持实体键盘数字键输入）
│   ├── path-tracking/[mode]/page.tsx # 路径追踪测试（v1.1）
│   ├── hue-arrangement/[mode]/page.tsx # 色相排列测试（v1.2）
│   ├── advanced/page.tsx     # 进阶联合检测（v1.3）
│   ├── signal/page.tsx       # 信号灯辨识专项（v1.7，不计入历史）
│   ├── batch/page.tsx        # 批量检测
│   └── child/page.tsx        # 儿童图形识别
├── result/[id]/page.tsx      # 结果页（按测试类型守卫渲染）
├── learn/
│   ├── page.tsx              # 科普列表
│   └── [slug]/page.tsx       # 科普详情
├── history/page.tsx          # 历史记录
└── privacy/page.tsx          # 隐私政策
components/
├── common/                   # Callout、Icon
├── home/                     # CvdSimulator、HomeFaq（双栏 12 条）
├── layout/                   # Footer（版本 + build）、Navbar、ThemeProvider、SkipLink、
│                             #   LangProvider（三语上下文）、SettingsButton / SettingsDialog / SettingsSwitchRow
├── analytics/                # GoogleAnalytics（GA4 注入与路由上报）
├── result/                   # AnswerReview、AxisChart、DriverCompliance、EyesSwitcher、
│                             #   HueArrangementSummary、PathTrackingSummary、ReportActions、ResultSummary、DimScenes
├── test/                     # AdvancedRunner、FunBits、HueArrangementGrid/Runner、IshiharaFlow/Plate、
│                             #   Numpad、PathTrackingCanvas(rAF 节流)、PathTrackingRunner、SignalRunner、
│                             #   TestProgress、TestRunner、useIshiharaFlow
├── history/ guide/ learn/    # 历史档案、检测指引、科普
├── offline/ privacy/ pwa/ seo/  # 离线兜底、隐私、PWA、SEO/结构化数据
└── NotFoundClient.tsx        # 404 客户端组件（ThemeToggle / LangToggle 已删除）
lib/
├── types.ts                  # 全局类型（以 ./SPEC.md §5 为权威）
├── questions.ts              # 石原氏题库（38 题）
├── questions/                # 子题库（path-tracking.ts、hue-arrangement.ts、signal.ts、child.ts）
├── child-scoring.ts          # 儿童图形识别判读（v1.7.9）
├── profile.ts / export-import.ts  # 本地档案、JSON 导入导出与汇总 CSV（v1.8.1）
├── privacy-data.ts           # 隐私政策长文内容
├── scoring.ts / scoring-text.ts   # 石原氏判读引擎 + 文案
├── path-scoring.ts           # 路径追踪判读（pathF1，F1 重合度，非 IoU；v1.1）
├── hue-scoring.ts            # 色相排列 TES 判读（v1.2）
├── signal-scoring.ts         # 信号灯辨识判读（v1.7）
├── advanced-scoring.ts       # 进阶联合交叉验证判读（v1.3）
├── ishihara.ts / path-field.ts  # 点阵生成、CVD 模拟、路径字段
├── storage.ts                # 本地存储（safeSet 降级 + 运行时类型守卫）
├── result-validation.ts      # TestResult / 档案结构白名单（storage 与导入共用，v1.18.1）
├── fun.ts / sharecard.ts / sharecard-canvas.ts / report-canvas.ts  # 趣味与报告 Canvas（v1.4）
├── analytics.ts              # GA4 衡量 ID 与上报辅助（v1.5.1）
├── license.ts                # 驾照辨色力合规映射（v1.7）
├── site.ts / seo-routes.ts   # SITE_URL 单一来源；SEO/GEO 可索引路由单一数据源
├── learn-data.ts / format.ts  # 科普数据与格式化
├── i18n/                      # 三语字典与查表（zh/tw/en × core/faq/ui/ui.flow/ui.guide/ui.result/result 七组 + lang/dict/t；SPEC §8.5）
└── *.test.ts                 # Vitest 单测（17 文件 128 例，node 环境）
docs/                         # 项目文档（SPEC.md 为权威总纲，tasks.md 为任务唯一来源）
```

### 2.3 状态管理

**不引入 Redux/Zustand 等外部状态管理库**，使用 React 内置方案：

| 状态类型 | 管理方式 | 说明 |
|----------|----------|------|
| 检测进行中状态 | React 组件本地状态（useState / useReducer） | 当前题目索引、答案等，仅在检测流程内共享 |
| 结果数据 | URL Search Params + localStorage | 检测完成后将结果 ID 存入 URL，结果页从 localStorage 读取详情 |
| UI 状态（主题、语言、设置） | React Context（`ThemeProvider` / `LangProvider`） | 主题、语言、色觉安全、趣味体验等，持久化到 `cc.settings.v1` |

**语言状态**：`LangProvider` 管理 `Lang = 'zh' | 'zh-TW' | 'en'`（偏好存独立键 `cc.lang.v1`，区别于 `cc.settings.v1`），`t()` 缺键回退简体中文；三语字典结构与回退链见 [SPEC.md §8.5](./SPEC.md)（v1.15.0 起简体中文默认 > 繁体中文 > 英语）。
| 组件局部状态 | `useState` / `useReducer` | 输入框值、展开/收起等 |



### 2.4 路由设计

| 路径 | 渲染方式 | 说明 |
|------|----------|------|
| `/` | SSG | 首页 |
| `/guide` | CSR | 检测前指引（含屏幕校准提示） |
| `/test` | CSR | 测试模式选择 |
| `/test/ishihara/[mode]` | CSR | 石原氏测试（`{quick\|standard}`，支持实体键盘数字键输入） |
| `/test/path-tracking/[mode]` | CSR | 路径追踪测试（v1.1） |
| `/test/hue-arrangement/[mode]` | CSR | 色相排列测试（v1.2） |
| `/test/advanced` | CSR | 进阶联合检测（v1.3） |
| `/test/signal` | CSR | 信号灯辨识专项（v1.7，结果不入历史） |
| `/test/batch` | CSR | 批量检测（多档案） |
| `/test/child` | CSR | 儿童图形识别 |
| `/offline` | SSG | PWA 离线兜底页 |
| `/privacy` | SSG | 隐私政策 |
| `/result/[id]` | CSR | 结果展示页（从 localStorage 按 ID 读取） |
| `/learn` | SSG | 科普文章列表 |
| `/learn/[slug]` | SSG | 科普文章详情 |
| `/history` | CSR | 历史记录 |
| `/robots.txt` `/sitemap.xml` `/llms.txt` `/llms-full.txt` | SSG Route Handler | SEO/GEO（v1.6；`llms-full.txt` 为 v1.17.0 补全） |

### 2.5 性能优化策略

1. **图片优化**：
   - 检测图由 `components/test/IshiharaPlate.tsx` 用 Canvas 点阵自绘（零图片请求），不使用 `next/image`，也无需预加载下一题图片。
   - 色觉模拟与 CVD 矩阵在客户端即时计算，避免外部图集资源。

2. **代码分割**：
   - 每个页面自动代码分割。
   - 重型交互组件（如路径追踪画布、色相排列网格）按需动态导入（`next/dynamic`）。
   - 结果图表组件懒加载。

3. **字体优化（v1.13.3 起真自托管）**：
   - `app/font-defs.ts` 用 `next/font/local` 注入 `app/fonts/` 下 8 个 latin 子集 woff2（Archivo 400–800 / IBM Plex Mono 400–600，来源 `@fontsource/*`），`display: 'swap'`；构建期**不访问** `fonts.gstatic.com`，离线 CI 可用。
   - CSS 变量分层：`--font-archivo` / `--font-plex-mono` 为中间变量，`globals.css` 的 `--font-sans` / `--font-mono` 组合 PingFang SC / Microsoft YaHei / system-ui 中文回退链。

4. **缓存策略**：
   - 静态资源（JS/CSS、自托管 woff2）设置长期缓存（`Cache-Control: public, max-age=31536000, immutable`）。
   - 科普文章为静态生成；当前未启用 ISR / `revalidate`（远期规划）。

5. **检测流程优化**：
   - 题库数据在进入检测页时一次性加载（JSON < 50KB）。
   - 答题数据直接写入 localStorage（无防抖，`lib/storage.ts` 的 `saveProgress()`），防止意外丢失。
   - 结果计算在客户端同步执行（< 10ms），无需网络请求。

---

## 3. 核心模块设计

### 3.1 题库数据模块

**设计目标**：题库数据与业务逻辑完全分离，支持热更新和版本管理。

**数据来源**：
- 石原氏检测图：使用公有领域版本（1917 年初版已过版权保护期）或自行绘制 SVG。
- 路径追踪图：基于标准石原氏路径图自行数字化。
- 色相排列色卡：基于 Munsell 色卡系统，使用 sRGB 近似值。

**题库版本管理**：

```typescript
// lib/questions.ts（38 题完整版，导出名以实码为准）
export const QUESTIONS: Question[] = [ /* ...题目数据 */ ];
export const HERO_PLATE: Question;                       // 首页 Hero 展示用图版
export function getQuestion(id: string): Question | undefined;
/** quick 取 quick:true 的 10 题；standard / advanced / child 取全部 38 题 */
export function getQuestions(mode: TestMode): Question[];
```

### 3.2 判读引擎

**设计目标**：纯函数、可测试、可追溯，判读规则与 UI 分离。

**石原氏判读算法**：

```
输入：用户答案数组（每题：题目ID、用户答案、答题时长）
输出：评估结果（总体结论、程度、判读稳定性、维度参考值；无轴命中时异常类型输出 null 未分型，见下）

判读逻辑（详见 ./SPEC.md §6，以 `lib/scoring.ts` 实现为准，原型仅作参考）：
1. 演示题校验：若演示题答错，标记"未理解测试要求"，降低置信度。
2. 按题目类型分组统计（现行题库仅 demonstration / vanishing / 3 题 normal）：
   - vanishing 题答错数 → 异常程度；演示题答错 → 降低置信度
   - transformation / classification / hidden 题在题库中不存在，相关分支不可达
3. 综合评分（base = round(min(100, wrong/total*130))）：
   - protanHit / deutanHit 恒为 0 → protan === deutan === base
   - tritan = round(base * 0.35)，为推算参考值，无独立题目
4. 总体结论（阈值用 `wrongRate = wrong / max(answered, 1)`；程度用 `rate = wrong / total`）：
   - 答题覆盖 < 50%（`answered < total * 0.5`）→ inconclusive
   - `vanishWrong >= 4` 或 `wrongRate >= 0.6` → suspected_blindness
   - `vanishWrong >= 2` 或 `wrongRate >= 0.3` 或 hidden 答对 >= 半数（不可达） → suspected_deficiency
   - 演示题错且 protan/deutan 匹配均为 0（恒真）且 `wrongRate < 0.3` → inconclusive
5. 类型与程度（详见 SPEC §6.4）：
   - 轴选择（v1.15.1）：protanHit === 0 && deutanHit === 0 → type = null（未分型）；有命中时按 deutanHit >= protanHit 选轴
   - 类型：suspected_blindness → *opia，suspected_deficiency → *anomaly
   - 程度：错误率 >= 0.7 重度，>= 0.4 中度，否则轻度
6. 置信度计算（详见 SPEC §6.5）：
   - 基础 100
   - 演示题错误 -25
   - 答题过快（< 1s）每题 -2
   - 答题矛盾（protan 与 deutan 命中并存）-15（当前不可达）
   - 答题覆盖不足（< 50%）-20
   - 最低 0
```

**判读引擎接口**：

```typescript
// lib/scoring.ts（实际位置；另有 path-scoring.ts / hue-scoring.ts / signal-scoring.ts / advanced-scoring.ts 分域）
export function scoreIshihara(
  answers: AnswerRecord[],
  questions: Question[],
  lang: Lang = 'zh'
): IshiharaResult;

export interface IshiharaResult {
  overall: Overall;                  // 'normal' | 'suspected_deficiency' | 'suspected_blindness' | 'inconclusive'
  type: DeficiencyType;              // 含 null（无轴命中时未分型，v1.15.1 起）
  severity: Severity;                // 'mild' | 'moderate' | 'severe' | null
  confidence: number;
  dimensions: {
    protan: number;    // 红色觉异常评分 0-100
    deutan: number;    // 绿色觉异常评分 0-100
    tritan: number;    // 蓝色觉异常评分 0-100
  };
  details: {
    correctCount: number;
    totalCount: number;
    errorPatterns: ErrorPattern[];
  };
}
```

### 3.3 路径追踪模块

**技术方案**：使用 HTML5 Canvas 绘制色点图，用户用鼠标/触摸描绘路径。

**核心逻辑**：

1. **画布渲染**：
   - 背景色点（干扰点）：随机分布，使用异常者无法区分的颜色。
   - 路径色点：组成连续路径，使用正常色觉可区分的颜色。
   - 色点大小、间距标准化。

2. **交互处理**：
   - `mousedown` / `touchstart`：开始绘制
   - `mousemove` / `touchmove`：记录轨迹点，绘制线条
   - `mouseup` / `touchend`：结束绘制

3. **判读算法**：
   - 将用户轨迹与标准路径进行点集匹配。
   - 用 `pathF1` 计算重合度（F1 思路，非 IoU）：覆盖率与精确率的调和平均。
   - 重合度 > 70% → 该类型色觉正常；< 30% → 疑似异常。

### 3.4 色相排列模块

**技术方案**：基于 Farnsworth-Munsell D15 测试简化版。

**核心逻辑**：

1. **色卡生成**：
   - 15 张可移动色卡 + 2 张固定首尾色卡。
   - 色卡在 Munsell 色相环上等距分布，明度和饱和度固定。
   - sRGB 值预先计算并校准。

2. **交互处理**：
   - **点击选中 + 交换**（无拖拽库依赖）：点击一张色卡选中，再点击另一张交换位置。
   - 移动端与桌面端统一交互，触控目标 ≥44px。

3. **判读算法（TES - Total Error Score）**：
   - 计算每张色卡与正确位置的偏差。
   - 相邻色卡偏差求和得到 TES。
   - TES < 20 → 正常；20-40 → 轻度异常；> 40 → 明显异常。
   - 偏差方向为 `'deutan' | 'tritan' | 'none'`，用于提示 D15 排列趋势，不能细分 protan / deutan 类型。

### 3.5 报告导出模块

**技术方案**（零外部依赖）：
- PNG 导出：`lib/report-canvas.ts` / `lib/sharecard-canvas.ts` 用原生 Canvas API 自绘报告与分享卡，`canvas.toDataURL('image/png')` 生成下载链接（无 `toBlob`）。
- PDF 导出：`window.print()` + 打印样式（`@media print`），浏览器另存为 PDF。

**优化**：
- 无第三方导出库（html2canvas/jsPDF 均未引入），bundle 零额外体积。
- 导出前隐藏不需要的元素（按钮、导航）。
- 设备像素比自适应，保证清晰度。

---

## 4. 数据与存储

### 4.1 本地存储设计

实现位于 `lib/storage.ts`，全部数据仅存于用户浏览器 localStorage（SSR 环境直接返回空值，不触库）。

**存储 Key 规范**（核心 3 键来自 `lib/storage.ts` 的 `K` 常量；全站共 7 个扁平键）：

```
cc.settings.v1     # 用户设置（AppSettings：主题 / 色觉安全 / 趣味模式）
cc.results.v1      # 检测结果列表（倒序数组，每条含完整判读分析）
cc.progress.v1     # 进行中的检测进度（模式 / 题号 / 答题记录 / 开始时间）
cc.lang.v1         # 界面语言偏好（lib/i18n/lang.ts）
cc.profiles.v1     # 本地档案列表（lib/profile.ts）
cc.activeProfile.v1 # 当前档案 ID（lib/profile.ts）
cc.batch.v1        # 批量检测名单（app/test/batch/page.tsx）
```

> `lib/storage.ts` 只负责前 3 个核心键；语言 / 档案 / 批量名单分别由 `lib/i18n/lang.ts`、`lib/profile.ts` 与 `app/test/batch/page.tsx` 管理。批量名单由页面直接读写（`try/catch`），其余核心写入走 `safeSet` 降级。

**容量与写入策略**：
- 结果列表最多保留 30 条，超出自动淘汰最旧（`saveResult` 按 `createdAt` 降序后截断）。
- 核心写入走 `safeSet`：配额满（QuotaExceededError）或隐私模式禁用时返回 `false` 并记录失败键，结果写入失败由历史页非阻断提示，草稿写入仍静默降级；批量名单写入失败由批量页自行捕获。
- 总存储量远小于 1MB 配额（结果记录为轻量 JSON）。

**读取容错（运行时校验）**：
- JSON 解析失败 → 返回空数组 / 默认设置 / `null`，不抛出。
- 结构不符的条目逐条过滤（`isTestResult` / `isProgress` 类型守卫），避免脏数据污染下游。
- 删除 / 清空操作同样包裹 try/catch，失败不影响页面流程。

**隐私**：
- 不存储个人身份信息，无需强加密；数据直接以 JSON 序列化存储，`v1` 后缀便于未来迁移。

### 4.2 可选服务端存储（远期）

如未来需要用户账号和云同步：

| 数据 | 存储方案 | 说明 |
|------|----------|------|
| 用户账号 | Auth.js (NextAuth) | 支持邮箱、微信、手机号登录 |
| 检测结果 | PostgreSQL (Vercel Postgres / Supabase) | 结构化数据，支持统计分析 |
| 匿名统计 | Vercel KV (Redis) | 每日检测次数、结果分布等聚合数据 |
| 文件存储 | Vercel Blob / S3 | 用户导出的报告（可选） |

**隐私保护**：
- 用户可随时导出和删除所有个人数据。
- 匿名统计数据不包含个人标识。
- 遵循 GDPR / 个人信息保护法要求。

---

## 5. API 设计

### 5.1 API 路由列表

> **现状（v1.18.1）**：纯前端应用**无任何服务端 API 路由**，`app/` 下仅 `app/llms.txt/route.ts` 与 `app/llms-full.txt/route.ts` 两个 Route Handler（SEO/GEO 纯文本索引）。下表接口均为 **v1.1+ 规划或历史设计，当前未实现**；访问统计仅由 GA4 `pageview` 上报（`lib/analytics.ts`），不走本站接口。

| 方法 | 路径 | 说明 | 状态 |
|------|------|------|------|
| GET | `/api/health` | 健康检查 | 规划中，未实现（见 tasks.md O-11） |
| POST | `/api/analytics/event` | 匿名事件上报 | **v1.9.0 已移除**，不再提供 |
| GET | `/api/questions/version` | 题库版本查询 | 规划中，未实现（见 tasks.md O-11） |
| GET | `/api/questions/:type` | 题库远程更新 | 远期规划，未实现 |

### 5.2 事件上报接口

```typescript
// POST /api/analytics/event —— 字段以 ./API.md §4.2 与 ./SPEC.md §5.6 为权威
// v1.9.0 已移除：该端点不再存在，以下保留作历史设计记录
interface AnalyticsEvent {
  eventId: string;          // 事件唯一 ID
  event: 'page_view' | 'cta_click' | 'answer_submit' | 'test_complete'
       | 'share' | 'download' | 'test_error' | 'learn_view';
  timestamp: string;
  mode?: 'quick' | 'standard';  // advanced 为 v1.1 规划（分析功能本身 v1.1）
  // 不含用户身份信息；其余上下文字段按需扩展
}

// 响应
{ "ok": true }
```

**隐私要求**：
- 默认不上报，用户在设置中明确开启后才上报。
- 不上报 IP 地址（Vercel 配置 `ip` 字段为 `0.0.0.0`）。
- 不上报 User-Agent 等可识别信息。
- 仅上报聚合统计所需的最少字段。

> **v1.5.1 实际**：服务端上报接口与 `analyticsEnabled` 开关均未实现（无服务端）。当前唯一统计为前端 Google Analytics 4：由 `components/analytics/GoogleAnalytics.tsx` 注入 gtag.js，衡量 ID 与上报辅助集中于 `lib/analytics.ts`，仅生产环境加载，采集匿名页面浏览指标，不含检测内容与 PII。

---

## 6. 安全设计

### 6.1 前端安全

| 风险 | 防护措施 |
|------|----------|
| XSS | React 默认转义；仅 `components/seo/JsonLd.tsx` 使用 `dangerouslySetInnerHTML`；`safeJson()` 转义 `< > &` 与 U+2028/U+2029（v1.17.0 修复历史 no-op），纵深防御脚本注入；无 Markdown 渲染库 |
| CSRF | 无服务端写入接口（v1.9.0 起移除 `/api/analytics/event`），不使用 Cookie 认证；GA4 上报为第三方统计，无本站 CSRF 面 |
| 依赖漏洞 | 维护者定期手动执行 `npm outdated` / `npm audit`；Dependabot 与 CI 漏洞扫描均未配置（见 `.github/SECURITY.md`） |
| 敏感信息泄露 | 前端代码中不包含 API Key、数据库连接等敏感信息 |

### 6.2 内容安全

- 配置 CSP（Content Security Policy）Header：
  ```
  default-src 'self';
  script-src 'self' 'unsafe-inline' https://www.googletagmanager.com;
  style-src 'self' 'unsafe-inline';
  img-src 'self' data: blob: https://www.google-analytics.com https://*.google-analytics.com;
  connect-src 'self' https://www.google-analytics.com https://*.google-analytics.com https://*.analytics.google.com;
  font-src 'self' data:;
  object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'self';
  ```
- 检测图资源同源，不引用外部图片。

### 6.3 合规

- **免责声明**：首页、检测前、结果页均有明确免责声明。
- **隐私政策**：提供完整的隐私政策页面，说明数据收集范围和用途。
- **Cookie 提示**：如使用分析 Cookie，需用户同意（默认仅使用必要 Cookie）。
- **无障碍**：遵循 WCAG 2.1 AA，色觉测试本身不依赖颜色作为唯一信息载体（有文字说明）。

---

## 7. 测试策略

### 7.1 单元测试（v1.7.6 已落地）

- **框架**：Vitest（node 环境，`vitest.setup.ts` 注入内存 Storage，无 jsdom/happy-dom）
- **实际覆盖**：17 个 `lib/*.test.ts` 平铺文件、共 128 例——
  - 判读引擎与题库（scoring / hue-scoring / path-scoring / signal-scoring / advanced-scoring / child-scoring / ishihara / path-field）
  - 存储与档案（storage / profile / export-import）、格式化与文案（format / scoring-text）、分享卡（sharecard）
- **运行**：`npm test`（vitest run）、`npm run test:watch`、`npm run test:coverage`（@vitest/coverage-v8）
- **实测覆盖率（2026-11-29 / v1.18.1）**：lines 84.67% / statements 84.67% / branches 82.52% / functions 87.09%，阈值 80 / 80 / 70 / 75 全绿。
- **后续目标**：组件测试未引入；E2E 本地连续三次通过，CI 三次由外部触发验证，不列入本轮任务清单。

### 7.2 集成 / E2E（已接入，本地三次稳定通过）

- `playwright.config.ts` + `e2e/main-flow.spec.ts` + `@playwright/test@1.65.1` + `npm run e2e` 均已落地；CI 在 `build-and-test` 中安装 Chromium 并执行 `npm run e2e`（见 `.github/workflows/ci.yml`）。
- **当前状态**：脚本与 CI 步骤齐备，本地 Chromium 连续三次运行 2/2 通过；CI 连续三次由外部触发验证；组件测试仍未引入 React Testing Library。

### 7.3 手动测试清单

- [ ] 各浏览器兼容性（Chrome、Safari、Firefox、Edge）
- [ ] 移动端触摸操作（iOS Safari、Android Chrome）
- [ ] 检测图色彩准确性（使用校色过的显示器对比标准图谱）
- [ ] 弱网环境（自托管字体 / 脚本资源加载失败处理；检测图为 Canvas 自绘，无图片请求）
- [ ] 无障碍（键盘导航、屏幕阅读器）
- [ ] 深色模式

---

## 8. CI/CD

### 8.1 持续集成

使用 GitHub Actions：

```yaml
# .github/workflows/ci.yml（节选，完整版以仓库文件为准）
name: CI
on:
  push:
    branches: [main, develop]
  pull_request:
    branches: [main, develop]
jobs:
  build-and-test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v5
      - uses: actions/setup-node@v5
        with:
          node-version: 22
      - run: npm ci                         # V-07：锁文件可复现，不配置 setup-node cache
      - run: npm run lint
      - run: npm run type-check
      - run: npm run check:openapi
      - run: npm run check:docs
      - run: npm test
      - run: npm run test:coverage
      - run: npm run build
      - run: npx playwright install --with-deps chromium
      - run: npm run e2e

  release:
    # v1.16.0 起：全绿 + push main 自动发布 GitHub Releases（规范 SPEC §8.6）
    needs: build-and-test
    if: github.event_name == 'push' && github.ref == 'refs/heads/main'
    permissions: { contents: write }
```

发布流程：`release` job 以测试门禁为前置，读仓库根 `VERSION` 创建 `v{VERSION}` tag 与 GitHub Release（notes 提取 CHANGELOG 当前版本节，同名 tag 已存在则跳过）；详见 [SPEC.md §8.6](./SPEC.md) 与 [DEPLOYMENT.md §9](./DEPLOYMENT.md)。

### 8.2 持续部署

- **Vercel 自动部署**：连接 GitHub 仓库，`main` 分支推送自动部署生产环境。
- **Preview 部署**：每个 PR 自动生成 Preview 环境，便于评审。
- **环境变量**：在 Vercel Dashboard 配置，不写入代码仓库。

---

## 9. 监控与运维

### 9.1 性能监控

- **Google Analytics 4**（v1.5.1 已接入）：唯一的统计通道，仅生产环境加载；`lib/analytics.ts` 只暴露 `GA_MEASUREMENT_ID` 与 `pageview`，采集匿名页面浏览指标，衡量 ID 可用 `NEXT_PUBLIC_GA_ID` 覆盖。
- 以下均为**规划项，当前未实现**：Vercel Analytics（PV/UV、跳出率）、Web Vitals（LCP/FID/CLS）、自定义指标（检测完成率 / 平均时长 / 导出率）。不存在 `trackEvent` 埋点或服务端事件上报。

### 9.2 错误监控

以下均为**规划项，当前未实现**：Sentry（前端错误捕获 / 性能追踪）、日错误率 > 1% 告警。现行只有页面错误边界与浏览器控制台可见的客户端异常。

### 9.3 日志

- 服务端日志：Vercel Logs（保留 1 小时，付费版更长）；纯前端应用无自定义业务日志。
- 客户端错误：现阶段仅浏览器控制台；Sentry / 自建收集为上述规划项。
- 日志中不记录用户个人信息和检测答案。

---

## 10. 扩展规划

> 任务清单见 [tasks.md](./tasks.md)。

## 11. 已知问题与待办（更新于 2026-11-29 / v1.18.1）

- **已知边界**：组件测试未引入；判读未分型（§6.4）；CI 连续三次运行由外部触发；本地 `next build` 可能受 IDE 安全删除护栏拦截（CI 不受影响）。生产依赖 critical 审计为 0，首页 CTA 与 E2E 断言一致，规范域名已收敛至 `chroma.appti.cn`，内容型文案三语齐全。
- **待办事项**：唯一来源为 [tasks.md](./tasks.md)。当前活跃项仅 O-10 / O-11 两个产品远景；本文件仅记录架构证据，不维护第二份状态。
- **验证基线**：17 文件 / 128 例 Vitest 实跑全绿；覆盖率 84.21% lines / 84.76% branches / 86.45% functions（2026-11-30 实测）；lint、type-check、check:docs、check:openapi 全绿；E2E 2026-11-30 复跑 2/2 通过（此前本地连续三次通过），CI 为外部触发验证。

## 12. 关键决策记录

| 版本 / 日期 | 决策 | 影响 |
|-------------|------|------|
| v1.0 / 2026-09-03 | 纯前端 + 本地优先，检测数据不上传 | 无服务端业务 API；结果仅存 localStorage |
| v1.5.1 | 仅接入 GA4 匿名 `page_view`，移除服务端事件上报 | 隐私承诺与现有统计口径一致 |
| v1.13.3 起 | 字体真自托管（`next/font/local` + 8 个 woff2） | 构建期不联网，禁止回退 `next/font/google` |
| v1.14.0 起 | 版本与 build 只在页脚展示 `V{ver}· build {yymmddhhmm}` | 页眉禁止版本号 |
| v1.15.0 | 三语优先级简中 > 繁中 > 英文 | 缺键回退简体，繁体用台湾用语 |
| v1.17.3 / 2026-11-27 | 7 个扁平存储键；任务状态单一来源 `docs/tasks.md` | 避免聚合结构与多份任务清单漂移 |
| v1.17.3~v1.17.6 | CI / Dockerfile 统一 `npm ci`，接入覆盖率、OpenAPI、文档与 E2E 门禁；首页 CTA 先进入 `/guide` | 锁文件可复现；E2E 本地连续三次通过，CI 三次由外部触发验证 |
