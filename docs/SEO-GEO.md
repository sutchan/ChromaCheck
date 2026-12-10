# 站点 SEO / GEO 方案（v1.19.0）

> 本文是 `docs/SPEC.md` §8.7 的执行细则：逐页标题 / 描述 / 关键词矩阵、URL 与标题层级、内链、结构化数据、面向生成式引擎的可引用结构、性能与可访问性、优化前后对比与验证方法。
> 所有结论均可在本仓库复现：`lib/seo-pages.ts`（数据源）、`npm run check:seo`（实测门禁）、`reports/seo-check.json`（最近一次实测明细）。

## 1. 站点与索引边界

- 规范域名：`https://chroma.appti.cn`（`lib/site.ts` 的 `SITE_URL`）；旧域名 `chromacheck.app` / `chroma.ewuse.com` 在 `next.config.mjs` 做 308 永久重定向，不产生重复内容。
- 可索引页面 **18 个**：12 个静态页 + 6 篇科普文章。
- 私有页面 **4 个**（不入 sitemap、`noindex, follow`）：`/result/[id]`、`/history`、`/test/batch`、`/offline`。
- URL 结构：全小写、无参数、无语义化 slug 之外的动态段；检测模式固定为 `/test/<family>/<mode>`，canonical 统一指向 `standard`（`quick` 为同内容动态变体，避免重复内容）。

## 2. 逐页 title / description / 关键词矩阵

唯一主关键词用于避免页面间关键词互相蚕食；`lib/seo-pages.test.ts` 断言 title 与 primaryKeyword 全局唯一、description 50–160 字。

| 路径 | title（不含品牌后缀） | 主关键词 | 次关键词 | 结构化数据 |
|------|----------------------|----------|----------|------------|
| `/` | 在线色觉筛查与色盲色弱自测 | 在线色觉筛查 | 色盲测试 / 色弱测试 / 石原氏色盲图 / 免费色觉检测 | WebPage + FAQPage |
| `/test` | 色觉检测模式选择：六种测试怎么选 | 色觉检测模式 | 色盲测试怎么选 / 石原氏检测 / 路径追踪 / 色相排列 | CollectionPage + ItemList |
| `/guide` | 色觉检测前准备：光线、距离与作答 | 色觉检测准备 | 色盲测试注意事项 / 检测环境 / 屏幕色彩 | WebPage |
| `/learn` | 色盲与色弱科普：原理、遗传与应对 | 色盲色弱科普 | 色觉原理 / 色盲遗传 / 色盲职业限制 | CollectionPage + ItemList |
| `/privacy` | 隐私政策：数据只存在你的浏览器 | 色觉测试隐私 | 本地存储 / 匿名统计 / 数据不上传 | WebPage |
| `/test/ishihara/quick` | 3 分钟快速色盲测试（石原氏 10 题） | 快速色盲测试 | 3分钟色觉测试 / 石原氏10题 / 在线色盲筛查 | WebPage |
| `/test/ishihara/standard` | 石原氏色盲图标准版 38 题检测 | 石原氏色盲图 | 38题色盲测试 / 标准色觉检测 / Ishihara test | WebPage |
| `/test/advanced` | 进阶联合色觉检测：三模块交叉判读 | 联合色觉检测 | 多维度色觉测试 / 色盲综合检测 / path tracing | WebPage |
| `/test/hue-arrangement/standard` | D-15 色相排列测试（Farnsworth 简化版） | 色相排列测试 | D15 色卡 / Farnsworth D-15 / TES 色觉评估 | WebPage |
| `/test/path-tracking/standard` | 路径追踪色觉测试：辨色描线练习 | 路径追踪色觉测试 | 色盲路径图 / 辨色能力测试 / path tracing | WebPage |
| `/test/signal` | 信号灯辨识测试：驾驶色觉筛查 | 信号灯色觉测试 | 红绿色盲驾照 / 驾驶色觉筛查 / lantern test | WebPage |
| `/test/child` | 儿童色盲测试（5–10 岁图形版） | 儿童色盲测试 | 儿童色弱筛查 / 图形色觉检测 / 5-10岁 | WebPage |
| `/learn/what-is-color-blindness` | 色盲和色弱，其实不是一回事 | 色盲和色弱的区别 | 视锥细胞 / 色觉异常类型 | WebPage + Article |
| `/learn/ishihara-principle` | 石原氏检测图是怎么"骗过"眼睛的 | 石原氏色盲图原理 | 伪同色 / 色觉检测原理 | WebPage + Article |
| `/learn/inheritance` | 色觉异常会遗传吗？一张图看懂规律 | 色盲遗传 | X 染色体隐性遗传 / 色盲遗传规律 | WebPage + Article |
| `/learn/career-limits` | 哪些专业和职业对色觉有明确要求 | 色盲职业限制 | 色盲能考驾照吗 / 体检色觉要求 | WebPage + Article |
| `/learn/daily-tips` | 色觉异常者的 12 个生活小技巧 | 色弱日常技巧 | 辨色辅助 / 色盲生活建议 | WebPage + Article |
| `/learn/when-to-see-doctor` | 什么情况需要去医院做专业检查 | 色觉异常就医 | 色盲检查 / 眼科就诊时机 | WebPage + Article |

**跨页覆盖原则**：一个主关键词只归属一个页面；「色盲测试」类泛词由首页承接，长尾（快速 / 标准 / 儿童 / 信号灯）分配到具体模式页；文章页承接「原理 / 遗传 / 职业 / 就医」等信息型意图，与工具页形成「信息 → 工具」漏斗，不互相抢词。

## 3. URL、标题层级与内链

- **标题层级**：每页唯一 `<h1>`（由页面内容组件输出，实测 18/18 通过）；`h2` 用于章节（首页关键事实 / FAQ / 文章小节），`h3` 仅用于 FAQ 单条问题与文章小节内层，不跳级。
- **可见面包屑**：除首页外 17 个页面均输出 `<nav aria-label="面包屑导航">`，层级为「首页 / 栏目 / 当前页」，与 `BreadcrumbList` JSON-LD 完全一致（Google 要求结构化数据必须对应用户可见内容）。
- **内链结构**：首页 → 模式选择 / 检测前指引 / 科普列表 → 具体模式与文章；文章页底部「下一篇」形成文章互链闭环；模式选择页卡片覆盖全部 7 个检测入口；页脚提供隐私政策与科普入口。所有内链为站内相对路径，不产生重定向链。
- **锚文本**：使用页面主关键词或标题，不使用「点击这里」。

## 4. 抓取与索引配置

| 资产 | 实现 | 校验 |
|------|------|------|
| `sitemap.xml` | `app/sitemap.ts` 由 `SEO_ROUTES` 派生；`lastModified` 取 `SITE_CONTENT_UPDATED`，页面声明 `updated` 时覆盖 | `check:seo` 校验 URL 数量与域名；`lib/seo.test.ts` 校验集合一致 |
| `robots.txt` | `app/robots.ts`：默认放行，屏蔽 `/result/`、`/history/`、`/test/batch/`；显式声明 8 个 AI 抓取器；输出现 Sitemap 地址 | `check:seo` 校验声明完整性 |
| canonical | 每页 `alternates.canonical`，绝对域名 + 路径，无尾斜杠 | `check:seo` 逐页比对 |
| 私有页 | `noindex, follow` + robots 屏蔽 | `check:seo` 校验 3 个私有页（`/result/[id]` 需真实结果 ID，改由 layout 级约束覆盖） |
| 重定向 | 旧域名 308 到规范域名 | 部署侧验证 |

## 5. 结构化数据清单

| 类型 | 位置 | 关键字段 |
|------|------|----------|
| `WebApplication` / `WebSite` / `Organization` | 根布局（全站） | `@id` 互链、`name`、`url`、`inLanguage`、`offers`（免费） |
| `WebPage` / `CollectionPage` | 每个可索引页（`PageSchema`） | `@id={url}#webpage`、`isPartOf #website`、`about`（主关键词）、`breadcrumb @id` |
| `ItemList` | `/test`、`/learn`（内嵌于页面的 `mainEntity`） | 全部子页面名称与 URL |
| `FAQPage` | 首页（服务端 `FaqSchema`） | 12 组问答，`@id={site}/#faq` |
| `Article` | 6 篇文章 | `headline`、`datePublished`、`dateModified`、`author → Organization`、`mainEntityOfPage → #webpage` |
| `BreadcrumbList` | 除首页外全部页面 | `@id={url}#breadcrumb`，与可见导航同源 |

所有 JSON-LD 经 `safeJson()` 转义 `<`、`>`、`&`、U+2028/2029，阻断 `</script>` 断点注入。

## 6. 面向生成式引擎（GEO）的内容结构

1. **`/llms.txt`**：一句话定位 + 最后更新日期 + 按「主要页面 / 检测模式 / 科普文章」分组的标题、URL 与摘要 + 6 条关键事实 + Optional（全文索引、sitemap、robots）+ 引用须知。
2. **`/llms-full.txt`**：FAQ 全文、6 篇文章正文、隐私政策要点、医学免责声明，供需要完整上下文的引擎直接引用。
3. **首页「关于本站的关键事实」**：与 `SITE_FACTS` 同源的 SSR 简体列表，保证首页 HTML 与 llms 文件口径一致，避免 AI 摘要出现「已实现变形 / 分类题型」等失实表述。
4. **可引用性设计**：结论句前置（每段首句给出可独立引用的判断）、限定语随结论同段（「仅供筛查，不能替代眼科诊断」）、数字与口径成对出现（38 题 / 12 分钟 / 30 次记录）。
5. **结构化优先**：列表与表格承载可枚举信息（模式对比、关键词矩阵、FAQ），减少需要跨段推断的表述。
6. **免责边界**：`llms.txt` 末尾与 `llms-full.txt` 均声明「本站为筛查工具而非医疗机构；引用时应保留限定语」，降低被误引为诊断结论的风险。

## 7. 性能、移动端与可访问性

**已落地/已实测**
- 18 个可索引页全部为静态预渲染（`next build` 输出 `○` / `●`），无运行时图像生成；社交图是单张 1200×630 PNG。
- 所有页面输出 `<meta name="viewport">` 与 `<html lang="zh-Hant|zh-CN|en">`（随界面语言同步），`check:seo` 逐页校验。
- 可见面包屑使用语义化 `nav > ol > li`、`aria-current="page"`、分隔符 `aria-hidden="true"`；按钮类交互保留 `aria-expanded` / `aria-controls`。
- 色彩安全模式（`body.cvd-safe`）覆盖品牌色，兼顾色觉异常用户的对比度需求。

**尚未在本机验证（需在 CI 或线上补测）**
- Lighthouse / Core Web Vitals 实测分数（本机无稳定外网与浏览器跑分环境）；建议在 CI 增加 `lhci` 对首页、`/test`、`/learn` 三页跑分并设阈值。
- 真机移动端布局回归（375 / 414 宽度）；现有响应式规则由 CSS 断点保证，未做设备矩阵截图。
- Google Rich Results Test 与 Search Console 覆盖率（需线上域名与验证令牌）。

## 8. 优化前后对比

| 维度 | 优化前（v1.18.1） | 优化后（v1.19.0） | 验证方式 |
|------|------------------|------------------|----------|
| 页面 SEO 数据源 | 各页手写 metadata，4 个模式页缺 keywords，标题风格不一 | `PAGE_SEO` 单表 18 页，title / 主关键词全局唯一 | `lib/seo-pages.test.ts` 12 例 |
| 元描述 | 部分页面描述偏短或未含关键词 | 18 页描述 50–160 字，静态页必含主关键词 | `check:seo` 逐页长度校验 |
| 面包屑 | 仅 4 页输出 JSON-LD，**无可见导航**（违反结构化数据政策） | 17 页可见面包屑 + `BreadcrumbList`，`@id` 与页面 schema 互链 | `check:seo` 校验可见 nav 与类型 |
| 页面级结构化数据 | 仅文章有 `Article`，其余依赖站点级 | 18 页均有 `WebPage`/`CollectionPage`，集合页带 `ItemList` | `reports/seo-check.json` 明细 |
| 首页 FAQ | `FAQPage` 由客户端组件渲染，不执行 JS 的抓取器读不到 | 服务端 `FaqSchema` 输出，SSR HTML 直读 | 抓取首页 HTML 断言 `FAQPage` |
| sitemap 时间语义 | `lastModified` 与隐私页「最后更新」共用 `SITE_UPDATED` | 拆出 `SITE_CONTENT_UPDATED`，页面可覆盖 | `lib/seo.test.ts` |
| 审计 | 无全站实测脚本 | `npm run check:seo`：18 可索引页 + 3 私有页 + robots + llms | 本次实跑通过 |

**最近一次实测（2026-12-10，本机 `next start`）**：18 个可索引页与 3 个私有页全部通过；每页 H1 恰好 1 个、canonical 与规范域名一致、description 53–100 字、`title` 30–44 字（含品牌后缀）；结构化数据组合见 `reports/seo-check.json`。

## 9. 复现与持续校验

```bash
npm run build          # 18 页静态预渲染
npm run start          # 另开终端，默认 3000 端口
npm run check:seo      # 逐页实测 SSR HTML，结果写 reports/seo-check.json
npm test               # 含 lib/seo.test.ts（10 例）与 lib/seo-pages.test.ts（12 例）
```

新增或修改页面时：先在 `lib/seo-pages.ts` 登记（title / description / keywords / primaryKeyword / breadcrumb / schema），页面调用 `pageMetadata(path)`，再挂 `PageSchema` 与 `Breadcrumbs`，最后跑 `check:seo`。任何一项不满足都会以非 0 退出码阻断。
