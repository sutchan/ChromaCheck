# 变更日志

本文件记录 ChromaCheck 的版本变更，遵循 [Keep a Changelog](https://keepachangelog.com/) 规范。
版本号的单一来源为仓库根目录 `VERSION` 文件、`package.json` 与 `package-lock.json` 的 `version` 字段（当前 `1.19.1`）。

## [1.19.1] - 2026-12-18

### 文档

- 新增根目录 `PROMPT.md`「项目接力执行指令」：按 ChromaCheck 实际约定改写，明确 `docs/tasks.md` 唯一任务来源、`docs/tasks-done.md` 归档语义、无 `docs/STATE.md` 时的进度还原路径（§4 变更记录 + `CHANGELOG.md` + `git log`），验收命令与 `.github/workflows/ci.yml` 对齐。
- 随文档改动 bump 最小版本至 1.19.1，同步 `VERSION`、`package.json`、`package-lock.json`、`README.md` 展示位、`docs/tasks.md` 文档版本头与 13 份 docs 分册版本展示位，使 `npm run check:docs` 保持通过。
- 验证：`check:docs`（18 文件 / 107 链接 / 14 版本展示位）、`check:openapi`（2 路径）、`lint`、`type-check`、`npm test`（18 文件 140 例）通过；`build` / `e2e` / `check:seo` 本轮未复跑（文档变更，CI 承接）。

## [1.19.0] - 2026-12-10

### 站点 SEO / GEO 重构（全站 18 个可索引页）

- 新增 `lib/seo-pages.ts` 作为逐页 SEO 唯一数据源：12 个静态页 + 6 篇科普文章，每页配置唯一 title、唯一主关键词、4–5 个次关键词、50–160 字元描述、面包屑与结构化数据主类型；`lib/seo-routes.ts` 改为由其派生，`sitemap` / `llms.txt` / `llms-full.txt` 自动继承。
- 新增 `lib/page-metadata.ts` 的 `pageMetadata(path)`：canonical、Open Graph、Twitter、keywords、robots 一次生成，页面不再手写 metadata；文章页以 `type: 'article'` 输出。
- 新增 `components/seo/PageSchema.tsx`：每页输出 `WebPage` / `CollectionPage`（`@id={url}#webpage`、`about` 主关键词、引用 `#breadcrumb`），`/test` 与 `/learn` 附 `ItemList`。
- 重写 `components/seo/Breadcrumbs.tsx`：由「仅 JSON-LD」改为**可见面包屑 + BreadcrumbList**，17 个页面全部输出语义化 `nav > ol > li`、`aria-current`，`@id` 与页面 schema 对齐；`app/globals.css` 新增 `.breadcrumbs` 样式。
- 新增 `components/seo/FaqSchema.tsx`：首页 FAQPage 改为**服务端渲染**，修复此前由客户端组件生成、不执行 JS 的抓取器读不到的问题；`components/home/HomeFaq.tsx` 移除客户端 JSON-LD 与 `translate` 依赖。
- 新增 `components/seo/PageBreadcrumbs.tsx`，为检测运行器类页面提供统一面包屑容器。
- 标题改写为检索意图导向并去重（如「3 分钟快速色盲测试（石原氏 10 题）」「石原氏色盲图标准版 38 题检测」「D-15 色相排列测试（Farnsworth 简化版）」「儿童色盲测试（5–10 岁图形版）」）；补齐 4 个模式页缺失的 keywords。
- `lib/site.ts` 拆分 `SITE_CONTENT_UPDATED`（全站内容审阅日期，用于 sitemap / llms / Article `dateModified`）与 `SITE_UPDATED`（隐私政策最后更新），修正两者语义混用；`app/sitemap.ts` 支持页面级 `updated` 覆盖。
- 新增 `scripts/check-seo.mjs` 与 `npm run check:seo`：对 `next start` 起的站点逐页实测 SSR HTML，校验 title 唯一与长度、description 长度、canonical、唯一 H1、JSON-LD 类型与可解析性、可见面包屑、私有页 noindex，并校验 robots 的 AI 抓取器声明与 llms 资产；结果写入 `reports/seo-check.json`。
- 新增 `lib/seo-pages.test.ts`（12 例）：路径 / 标题 / 主关键词唯一性、描述长度、关键词数量、文章覆盖、schema 类型、面包屑派生；`lib/seo.test.ts` 同步 `SITE_CONTENT_UPDATED` 与 sitemap 覆盖逻辑。
- 新增 `docs/SEO-GEO.md`：逐页关键词矩阵、URL 与 H1–H6、内链、抓取配置、结构化数据清单、GEO 可引用结构、性能与可访问性、优化前后对比与复现方式；`docs/SPEC.md` §8.7 重写为两级数据源规范，文档清单 17 → 18 份。
- 验证：`type-check`、`lint`、`build`（18 页预渲染）通过；`npm test` 18 文件 140 例全绿；`npm run check:seo` 18 个可索引页 + 3 个私有页全部通过；`check:docs` 通过。

## [1.18.1] - 2026-12-07

### 文档与 GitHub 页面 SEO / GEO

- README 全量重写为 12 节结构：中英双语简介、能力表、三张界面预览、安装与使用、路由表、判读边界、技术栈、8 条 FAQ、可引用事实表、文档索引、引用格式与社区文件入口。
- 新增 `CITATION.cff`，GitHub 仓库页可生成标准引用格式；`docs/GITHUB-SEO.md` 记录关键词矩阵、About 配置、社交预览、Wiki、Release 模板、前后对比与效果评估方法。
- 仓库 About 更新：Description 改为 204 字中英双语；homepage 由 DNS 不可解析的 `chroma.ewuse.com` 修正为 `https://chroma.appti.cn`；Topics 由 10 个扩充至 20 个。
- 新增 1280×640 社交预览图 `docs/images/github-social-preview.png`（源文件 `docs/social/github-preview.html`），并在 GitHub 仓库设置中上传生效。
- Wiki 初始化并写入 6 个页面：Home、Getting-Started、Scoring-and-Limits、Architecture、FAQ、Contributing。
- v1.18.0 Release 说明补齐「摘要 / 变更 / 升级 / 验证 / 链接」五段结构；`.github/workflows/ci.yml` 的 release job 同步该模板，后续版本自动继承。
- 新增 `scripts/check-github-seo.mjs` 与 `npm run check:github-seo`，只读校验描述、官网、Topics、Wiki、README、Release、社交预览与 `og:description`。
- 修正 `.github/CONTRIBUTING.md` 的版本区间与 Node 最低版本口径（Next.js 16 最低 >= 20.9）。
- 验证：`check:docs` 17 文件 / 106 链接 / 14 版本展示位通过，`lint`、`type-check` 通过，`check:github-seo` 16/16 通过；CI run 47869496921 success，自动发布 `v1.18.1`。

## [1.18.0] - 2026-11-30

### 修复（全库代码审查与鲁棒性）

- 数据：新增 `lib/result-validation.ts`，本地读取与 JSON 导入共用 TestResult 完整结构白名单（id / schema / createdAt 可解析 / overall / severity / confidence / durationMs / answers 元素等）；缺字段或非法枚举的记录在进入列表与详情渲染前被过滤，避免 `answers.map` / `dimensions.xxx` 触发 TypeError。
- 设置：`loadSettings()` 改为逐字段白名单（theme 仅 light/dark、cvdSafe/funMode 仅布尔），localStorage 被改写时不再把非法主题写入 DOM。
- 档案：`listProfiles()` 过滤 null 与缺字段元素，单个脏条目不再导致整份档案回退默认；id 生成优先 `crypto.randomUUID`。
- 判读：维度参考分只按已作答题目统计（`answeredWrong / answered`），与错误率、severity 口径统一；20 题只答 10 题且全对时维度为 0，不再虚高到 65。
- 路径追踪 / 进阶联合：轴命中改为按 `questionId` 配对题库，题目顺序与结果顺序不一致时不再串题误判类型。
- 路径追踪 / 色相排列：移除无效的断点恢复（进度只存 startedAt、不存轨迹与已完成题），避免重做全部题目却沿用上次开始时间导致 duration 虚高；只有石原氏保留断点续测。
- 分享卡：雷达与三轴数值条改为固定底部锚点并限制描述行数（最多 4 行、超出省略），修复长文案时数值条压住页脚的问题；数值条宽度对越界维度值做上下界钳制。原型 `prototype/assets/js/sharecard.js` 同步同一布局。
- 分享卡脚注：`canvas.stability` 模板的 `{m}`（测试模式）此前未传值，导出图出现字面占位符，现按 `testMode` 填充；顶部点阵母题移至右上角，不再遮挡品牌行。
- 进度条：`total = 0` 时不再产出 `NaN%` 宽度。

### 性能

- 点阵图：新增遮罩（mask）与点阵（dots）模块级缓存，切换色觉模拟视角时复用同一批 1600 点与离屏遮罩，避免每次重建与 1.8MB `getImageData`。

### 语义化 id

- 首页色觉模拟容器 `cvd-simulator` / 选项组 `cvd-options` / 单个选项按钮；数字键盘 `numpad`、`numpad-key-*`、`numpad-clear`、`numpad-back`；进度条 `test-progress` / `test-progress-bar`。
- 结果页操作按钮补 `export-png-btn` / `print-pdf-btn` / `copy-report-btn`，原 camelCase `shareCardBtn` 改为 kebab-case `share-card-btn`；重测 / 历史链接补 `retest-link` / `view-history-link`。
- 原型 `routeSel` 改为 `route-select`，与 SPEC §8.1 的 kebab-case 约定一致。

### 安全

- 页脚 GitHub 外链 `rel` 由 `noreferrer` 补全为 `noopener noreferrer`。

### 测试与文档

- 新增 6 例回归测试（脏设置 / 缺字段结果 / 脏档案数组 / 维度口径 / 路径题序错位 / 导入缺字段），测试基线 17 文件 128 例。
- 版本单一来源同步 `1.18.0`；README 状态段、14 处文档版本展示位同步。

## [1.17.8] - 2026-11-27

### 修复（代码审查与鲁棒性）

- 判读：石原氏错误率只按已作答题目统计，未答题不再计入错误，避免「答 15 对 10」被误判为色盲；severity 同步按作答错误率计算。
- 判读：路径追踪 / 进阶联合在两轴均无命中时返回 `type = null`（未分型），与 SPEC §6.4 及石原氏口径一致；空标准路径不再产生 NaN。
- 数据：导入包逐字段白名单校验，拒绝 null 元素、非数组档案与 `__proto__` / `constructor` / `prototype` 键，阻断合并阶段 TypeError 与原型污染；CSV 导出对 `= + - @` 等公式前缀加单引号，防止表格软件执行。
- 路由：Next 16 的 `searchParams` 改为 `await` 读取；驾驶场景 `?scene=driver` 从指引页 → 模式选择 → 石原氏 / 进阶测试 → 结果全链路透传，结果页驾驶提示生效。
- 组件：IshiharaPlate 动画帧、SignalRunner / ReportActions 定时器补卸载清理；HomeFaq 的 FAQPage JSON-LD 恒为简体（SPEC §8.7）；译文不再作 React key。
- 语义化 id：页面壳与内容组件重复 id 改为 `*-content`；首页模拟器 / 事实块 / 特性 / 流程、指引步骤与校准网格、驾驶入口、驱动模式卡片及原型四页主要容器补 kebab-case id。
- 回归测试：新增 6 例（导入校验 / CSV 注入 / 未答题口径 / 两轴未分型 ×2），测试基线 17 文件 122 例。
- README Next.js 徽章由 14 修正为 16；版本展示位同步 v1.17.8。

## [1.17.7] - 2026-11-27

### 文档结构与命名规范统一

- `docs/SPEC.md` §8.3 固化 16 份文档的文件命名、章节顺序、编号、术语与格式规范，明确 `.md` 文档不拆分。
- 修正 `docs/API.md` 标题编号错位及相关交叉引用；统一 `docs/DEPLOYMENT.md` §7 子标题；补齐用户向文档头部说明与文档属性表。
- 整理 `docs/tasks-done.md` 归档章节顺序，保留历史记录；未完成任务仍以 `docs/tasks.md` 为唯一来源。
- 版本同步至 v1.17.7，包含 `VERSION`、包清单、README、CHANGELOG、文档分册、OpenAPI 与贡献约定。

## [1.17.6] - 2026-11-27

### 任务收口与依赖升级

- O-01：按用户决策从 Next.js 14 迁移至 Next.js 16.4.6 / React 19，ESLint 9 与扁平配置替代 `next lint`；生产依赖 `npm audit --omit=dev --audit-level=critical` 归零。
- O-03：首页主 CTA 改为先进入 `/guide`，与现有 Playwright 主链路断言一致。
- O-05：新增 `npm run i18n:tw` 与 `opencc-js` cn→twp 生成流程，补齐科普、隐私、儿童图形、信号灯和趣味文案的台湾繁体字段；新增 5 例三语覆盖回归。
- O-09：`chroma.appti.cn` 设为唯一规范域名；旧域名 `chromacheck.app` / `chroma.ewuse.com` 由 Next 永久重定向收敛，metadata / sitemap / OpenAPI / 文档同步。
- V-03：全新目录 `npm ci` 后 `npm install-scripts ls` 返回无待审脚本；V-04：生产构建、CSP / 安全响应头与页脚 10 位 build 号实跑通过；V-06：PWA 预缓存 `/`、`/guide`、`/offline`、`/test`，断网兜底可用。
- O-03：E2E 按真实答题状态推进演示题反馈与章末过渡，首页 CTA 已收敛至 `/guide`；本地连续三次 `npm run e2e -- --retries=0` 全通过，根布局补 `data-scroll-behavior="smooth"`，测试产物改写入 `.tmp/e2e-results/<runId>`。
- 测试基线更新为 17 文件 / 116 例，覆盖率 lines/statements 89.53%、branches 84.3%、functions 87.64%。
- 任务清单收口：O-01 / O-03 / O-05 / O-09 / V-03 / V-04 / V-06 归档，O-04 / V-05 按外部依赖归档，`tasks.md` 仅保留 O-10 / O-11。

## [1.17.5] - 2026-11-27

### 文档与记忆一致性收尾

- 修正测试文档残留的 15 文件 / 107 例口径，统一为实跑 16 文件 / 111 例；同步 Playwright 配置与运行命令到仓库实际文件（`playwright.config.ts`、`npm run e2e`）。
- 校正 Docker 排障、贡献指南依赖安装与 CI 注释：仓库已提供 `Dockerfile` / `docker-compose.yml`，CI 与 Docker 均固定 `npm ci`，E2E 已接入门禁。
- 将 E2E 首页 CTA 路由断言与 `HomeContent.tsx` 实际 `href` 不一致登记到唯一任务源 `docs/tasks.md` O-03；在 README、架构、测试文档与项目记忆中链接说明，不维护第二份任务清单。
- 同步 `VERSION` / `package.json` / `package-lock.json` / OpenAPI 与全部当前文档、记忆版本展示位至 v1.17.5。

## [1.17.4] - 2026-11-27

### 文档与记忆同步（README / ARCHITECTURE / API / memory）

- 按当前代码与 CI 实况更新 README、架构说明、API 文档和项目记忆：测试基线实跑 16 文件 / 111 例，覆盖率 88.96% lines / 84.3% branches / 87.64% functions；lint、type-check、check:docs、check:openapi 全绿。
- 补齐现行门禁事实：`npm ci`、check:docs / check:openapi / coverage / Playwright E2E 均已接入 CI；组件测试仍未引入，E2E 仅余 CI 连续三次稳定验收（O-03）。
- API 文档明确现行仅 `GET /llms.txt` 与 `GET /llms-full.txt` 两个静态 Route Handler，历史规划接口保留为未实现记录；OpenAPI `info.version` 同步至 `1.17.4`。
- 项目记忆索引与新增当前状态主题文件标注 2026-11-27 / v1.17.4，记录关键决策、已知问题与任务单一来源链接；历史记忆条目标记为历史快照。
- 版本同步：`VERSION` / `package.json` / `package-lock.json` 及全部当前文档版本展示位统一为 v1.17.4。

## [1.17.3] - 2026-11-27

### 文档（现行事实复核与一致性修正）

- 校正 Next.js 升级口径：`package.json` 与 `package-lock.json` 均已升至 14.2.35；O-01 标记为部分完成（门禁 / Preview 待验收），文档不再声称当前固定 14.2.15 或升级已完全闭环。
- 统一本地存储键口径为 7 个（补 `cc.batch.v1`），并说明批量名单由页面直接读写；修正 `pathF1` / IoU、PNG `toDataURL()`、站点验证环境变量、批量检测结果、首页 CTA、反向代理 `SAMEORIGIN` 等现行事实。
- 补齐 `llms-full.txt` 与本机静态分享图；将 Sentry / 错误率告警明确标注为规划项；同步 ROADMAP 与 `tasks.md` 的 O-04 / O-08 优先级，并修正归档头部「已清零」表述。
- 同步外部落地进展：Dockerfile / Compose 模板、`.env.example` 站点验证变量、V8 覆盖率配置、Playwright 配置 / 主链路用例与历史页容量 / 写入失败提示已提供；O-01 / O-03 / O-06 / O-07 / O-08 标记为部分完成，相关依赖 / 脚本 / CI / 构建 / E2E 验收仍待完成。
- 版本同步：`VERSION` / `package.json` / `package-lock.json`、README、CHANGELOG 及全部 docs 分册 / `.github/CONTRIBUTING.md` 统一为 v1.17.3；源码头注释仅更新本轮实际改动文件。

### 工程（本轮任务清单推进，2026-11-27）

- `next` / `eslint-config-next` 升至 `14.2.35`，重装依赖恢复 Next 类型声明；`npm audit --omit=dev` 仍判全部 Next 14.x 有 critical，是否跨 major 升级至 Next 16 转 P0 决策项（O-01）。
- O-02：`lib/i18n/html-lang.ts` 抽出 `applyHtmlLang()`，`LangProvider` 挂载恢复与主动切换统一写入 `<html lang>`；新增 `html-lang.test.ts` 三语断言。
- V-01 / V-02：新增 `scripts/check-openapi.mjs` 与 `scripts/check-docs.mjs`（含 `.env.example` 环境变量一致性），接入 `package.json` 与 CI；实跑 0 错误。
- O-03：`vitest.config.ts` 配置 v8 覆盖率与阈值，实跑 88.96% lines / 87.64% functions / 84.3% branches；新增 `playwright.config.ts` 与 `e2e/main-flow.spec.ts`，CI 接入 coverage 与 E2E 步骤。
- V-07 / O-06 / O-08：CI 与 Dockerfile 统一切 `npm ci`；新增多阶段 `Dockerfile` 与 `docker-compose.yml`；`.env.example` 补两个站点验证变量。
- O-07：`RESULT_LIMIT` 与 `consumeWriteFailure()` 支撑历史页「N/30」容量条、达上限导出建议与写入失败非阻断提示，补齐三语文案。
- 任务文档：`tasks.md` 收敛为 11 项未完成条目，O-02 / V-01 / V-02 / V-07 / O-06 / O-07 / O-08 连同完整问题背景、实现与验收证据归档至 `tasks-done.md` §八；O-05 与 O-09~O-11 / V-05 保留待办或阻塞标注。

## [1.17.2] - 2026-11-26

### 文档（系统性标准化，任务单一来源）

- 新增 `docs/FEATURES.md`（按模块的核心功能 / Mermaid 业务流程图 / 关键逻辑）、`docs/USER-GUIDE.md`（角色权限 / 操作流程图 / 详细步骤）、`docs/FAQ.md`、`docs/TROUBLESHOOTING.md`、`docs/openapi.yaml`（OpenAPI 3.1，仅描述真实存在的两个静态 GET 接口，业务 API 为零）。
- `docs/DEPLOYMENT.md`：补环境依赖清单、多环境部署方案与部署验证方法；环境变量表补齐两个站点验证变量，纠正「唯一环境变量」表述。
- `docs/ROADMAP.md` §11：新增优化建议与未来展望，按背景 / 方案 / 量化效果 / 优先级登记 O-01 ~ O-11 与 V-01 ~ V-07。
- 任务文档由 `docs/TASKS.md` 迁移为 `docs/tasks.md` 并改为唯一任务单；其他位置的任务型表述只保留证据与方案并链接至该文件，冗余任务文档已删除。
- `docs/SPEC.md` §8.3 固化任务单一来源硬约束与「任务型表述回流」规则；文档清单由 11 份更新为 16 份；README 增加文档索引表。
- `docs/API.md` 增加 OpenAPI 入口；全仓库 `TASKS.md` 引用统一为 `tasks.md`。
- 版本同步：`VERSION` / `package.json` / `package-lock.json`、README、CHANGELOG 及全部 docs 分册 / `.github/CONTRIBUTING.md` 统一为 v1.17.2；本次未改源码，源码头注释保持不变。

## [1.17.1] - 2026-11-22

### 文档（规范体系与记忆体系结构性治理）

- `docs/SPEC.md`：重写为权威总纲——新增规范优先级（L0–L3）与 11 份文档清单；按模块归类实现状态；统一术语、版本口径与 DOM id 示例；修正已失效的 PRD 引用、事件名冲突、旧类型名、`system` 主题与存储键口径；补齐路由现状表、6 键存储清单、三语验收项、CSP/构建号/CI 命令口径、SEO/GEO 与服务端规划标注。
- `docs/` 10 份分册：状态行统一为 `v1.0–v1.17.1`，文档版本表统一；修正 Vitest 14/97 → 15/107、API 域名与路径示例、架构图规划标注、ISR/防抖不实描述、`safeJson()` 转义口径、PRD 未实现项、DATA-SPEC 重复章节号与代码块格式、ROADMAP 未实现 P0 标注。
- `.codebuddy/memory/`：重写项目内索引为按主题归类 + 时效/可信度标注；校正 `review-2026-11-05.md` 中已失效的阈值、版本、lockfile、页脚格式与 `SITE_UPDATED` 条目；统一两套页脚记忆示例版本。仓库外主题索引同步标注 `lastVerified`。
- 版本同步：`VERSION` / `package.json` / `package-lock.json`、README、CHANGELOG 与全部 docs 分册统一为 v1.17.1；CHANGELOG 历史版本节保持原样。

## [1.17.0] - 2026-11-12

### 新增（SEO / GEO 完善）

- **路由单一数据源** `lib/seo-routes.ts`：sitemap / llms.txt / llms-full.txt / robots UA 清单统一派生；sitemap 补 `/test/child`，lastModified 改用内容审阅日期（非构建时间）。
- **GEO 资产**：重写 `/llms.txt`（覆盖全部可索引 URL、结构化关键事实、Optional 分区、更新时间、复用 SITE_URL）；新增 `/llms-full.txt`（12 组 FAQ + 6 篇科普正文 + 隐私政策全文）；首页新增 SSR 简体「关键事实」块（与 `SITE_FACTS` 同源）。
- **SEO**：新增静态 PNG 社交图 `public/og-default.png`（1200×630）替换 SVG（修复 Twitter/X / 微信预览无图；不引入运行时图像生成依赖）；根布局补 `verification`（环境变量驱动）、WebSite + Organization 结构化数据并 `@id` 互链、llms-full / sitemap 发现链接；4 个栏目页补 BreadcrumbList；科普 Article 补日期与实体互链；404 移除指向首页的 canonical；hue/path `quick` 变体 canonical 收敛到 `standard`。
- **AI 抓取策略**：robots.txt 显式放行 GPTBot / CCBot / ClaudeBot / PerplexityBot / Google-Extended / Applebot-Extended 等，私有路径统一 disallow。
- **事实一致性**：三语字典 `mode.standard.desc` / `cvd.desc` 去除与题库实况冲突的「转换 / 隐藏 / 分类 / 变形」题型描述。
- **安全修复**：`components/seo/JsonLd.tsx` 的 `safeJson()` 原 `\u003c` 等替换为 no-op（等于原字符），未真正阻断 `</script>` 逃逸；改为写入字面 JSON 转义序列并补回归测试。
- **回归测试**：新增 `lib/seo.test.ts`（10 例），`vitest.config.ts` 补 `@/` 别名以加载 app/ 模块；测试套件 14 文件 97 例 → 15 文件 107 例。
- 规范固化：SPEC 新增 §8.7「SEO / GEO 规范」；README / docs 状态行同步 v1.17.0。

## [1.16.3] - 2026-11-09

### 界面（首页 FAQ 与页脚精简）

- `components/home/HomeFaq.tsx`：删除左侧简介栏的「延伸阅读」链接块，移除不再使用的 `next/link` 引入；`/learn`、`/privacy` 入口仍由页脚提供。
- `app/globals.css`：删除配套的 `.faq-links` / `.faq-links-title` / `.faq-link` 死样式。
- `lib/i18n/{zh,tw,en}-faq.ts`：删除三语字典中已无引用的 `faq.linksTitle` 死键，保持三语键集合对称。
- `components/layout/Footer.tsx`：删除页脚「开始检测」链接（检测入口仍保留在页眉与首页 Hero），描述改为单行显示，窄屏以省略号兜底避免撑破布局。
- 版本同步：`VERSION` / `package.json` / `package-lock.json`、README、CHANGELOG 及全部 docs 分册 / `.github/CONTRIBUTING.md` 的版本与实现状态行统一为 v1.16.3；仅本次改动的 6 个源码 / 字典 / 样式文件更新头注释，其余源码头注释保持不变。

## [1.16.2] - 2026-11-07

### 文档（全量审查，逐项对齐代码实况）

- `README.md`：项目结构树补齐 `components/` 四个缺失域、`public/` / `scripts/` / `docs/images/`、Vitest 测试文件与配置清单；题库常规数字题 2 → 3 张；区分「在线试用入口」与 `lib/site.ts` 的规范域名；版本升至 v1.16.2。
- `docs/API.md`：Base URL 改为「无服务端 API + `SITE_URL` 规范域名 + 试用入口」，删除 `chromacheck.app/api` 为「规划域名」的不实表述。
- `docs/ARCHITECTURE.md`：§2.2 目录树移除已删除的 `ThemeToggle`、补组件域并改称「核心结构摘要」；§3.1 题库导出名改为 `QUESTIONS` / `getQuestions(mode)`；§3.2 `scoreIshihara` 补齐第三参数 `lang` 与题目类型 `Question[]`，修正 `IshiharaResult` 无效 TS 签名；常规数字题 2 → 3；§6.1 安全表删除未配置的 Dependabot / CI 漏洞扫描与已废止的 Origin 校验，并更正 XSS 描述（JsonLd 使用转义后的 `dangerouslySetInnerHTML`，无 Markdown 渲染库）。
- `docs/DATA-SPEC.md`：`IshiharaResult.type/severity` 类型签名补 `| null`；`ErrorPattern.type` 改 `string` 并列实际取值；`TestResult.version` 改 `1.9.0`，补 `child/scene/profileId` 等现行可选字段；`PathTrackingQuestion` 补 `kind/seed`；色相排列改 `fixedColors` 并补 `questionId/order`；存储键由「三个」改为六个并补档案键；结果结构版本与 i18n 字典类型化口径订正；常规数字题 2 → 3。
- `docs/SPEC.md`：`TestMode` 补 `child`；§3.5 进度点阵改为按题量（10/38）、色觉视角改用 `DICHROMAT` 键；§5.3 结果结构版本改 `1.9.0`、补 `child/profileId`；§5.4 存储键补齐六个；§5.7 信号灯补 `labelEn/promptEn`；§6.3 `wrongRate` 分母改 `max(answered,1)`；§6.4 改为「无轴命中即 `type = null`」；常规数字题 2 → 3。
- `docs/PRD.md`：F3 删除转换图/设计图题型、常规数字题 2 → 3 并修复表格断行；F4 题量改「标准 3 / 快速 1」；F6 判读算法描述对齐 `lib/scoring.ts` / `lib/advanced-scoring.ts`；F9 删除未实现的「对比历次结果」并补档案筛选与导出；§6.1 用现行 `Question` 结构替换早期草案。
- `docs/PRIVACY.md`：§2.1 补「本地档案」一行（`cc.profiles.v1` / `cc.activeProfile.v1`）。
- `docs/ROADMAP.md`：儿童模式 / 色觉模拟器 / 批量检测 / 家庭共享补「已实现」标注（本地优先实现，云同步/账号仍未实现）。
- `docs/DEPLOYMENT.md`：实现状态 v1.16.0 → v1.16.2。
- `.github/CONTRIBUTING.md`：分支流程由 `develop` 改为 `main`，Node 版本要求区分 CI 固定 22 与 Next.js 最低 18.17。
- `docs/DATA-SPEC.md` §8：删除从未实现的 `ISHIHARA_VERSION` / `STORAGE_VERSION` 规划常量，改述真实的 `schema` / `version` / `*.v1` 键后缀机制；§6.5 订正字典完整性校验方式（`Record<keyof ZH_*, string>` 与 `DICTS: Record<Lang, Dict>`）。
- 术语与格式：统一「未分型（type = null）」「三语（zh / zh-TW / en）」「规范域名 / 试用入口」表述；订正「38 题预期值均已清空」为「32 道消失题已清空」（演示题 / 常规题仍保留与答案相同的值，见 `lib/questions.ts`）；PRD「文档状态：初稿」改为「已落地，持续维护」；修复 PRD 表格断行、DATA-SPEC §6.1 引用块嵌在代码块内的格式问题。
- 版本同步：`VERSION` / `package.json` / `package-lock.json`（仅根版本）、README、CHANGELOG 及全部 docs 分册 / `.github/CONTRIBUTING.md` 的版本与实现状态行统一为 v1.16.2；未改动的源码文件头注释保持 v1.16.1 不变。

## [1.16.1] - 2026-11-07

### 文档（全面校订，对齐代码实况）
- `docs/TESTING.md`：判读类型期望改为「type 未分型（null）」（v1.15.1 口径）；§7.1 CI yaml 对齐实况（job 名 `build-and-test`、分支过滤、`release` job）；补 i18n 键完整性校验说明。
- `docs/ARCHITECTURE.md`：§8.1 CI yaml 对齐实况并补发布流程；lib/ 目录树与 layout 组件清单补 `i18n/` 与 `LangProvider`/`SettingsDialog`；§2.3 补三语语言状态说明；实现状态行补 v1.13.0–v1.16.0。
- `docs/DATA-SPEC.md`：新增 §6.5 i18n 字典数据结构；`IshiharaResult.type/severity` 改必填含 null 口径；存储键清单补 `cc.lang.v1`。
- `docs/ROADMAP.md`：§3.2 功能清单补「已实现」标注（导出/分享 v1.4、校准 v1.7.0、PWA v1.7.9、三语 v1.15.0）；§7 v1.1 行 i18n 更新为三语演进。
- `.github/CONTRIBUTING.md`：实现状态更新至 v1.16.1；新增「版本发布」小节（v1.16.0 自动发布流程）。
- `docs/tasks-done.md`：新增 §七，归档 v1.15.0 三语 / v1.15.1 判读收敛 / v1.16.0 自动发布。
- `docs/API.md`：修复 Markdown 表格被 blockquote 截断；Base URL 标注当前站点与规划域名。
- 注释类：9 个 i18n 字典与 `scoring-text.ts` 头注释升级并修正「zh / en」旧描述；README「中英操作提示」改「多语言」；PRIVACY 注明语言偏好独立键。

## [1.16.0] - 2026-11-07

### 新增（GitHub Releases 自动发布）
- CI workflow 新增 `release` job：`push` 到 `main` 且所有 job 全绿后，自动创建 `v{VERSION}` tag 与 GitHub Release（规范固化于 SPEC §8.6「发布流程」）。
- 版本单一来源为仓库根 `VERSION`；同名 tag 已存在则跳过（幂等，同一版本永不重复发布）。
- Release notes 自动提取 `CHANGELOG.md` 当前版本节，提取为空时回退占位说明。
- 权限最小化：`permissions: contents: write` + 内置 `github.token`，无第三方发布 Action。
- `docs/DEPLOYMENT.md` 新增 §9「版本发布」章节；README 部署节补充自动发布说明。

## [1.15.1] - 2026-11-07

### 修复（判读类型退化输出收敛，审查报告 P0-1 代码部分）
- `lib/scoring.ts`：无转换/分类题命中（`protanHit === 0 && deutanHit === 0`）时 `type` 输出 `null`（未分型），不再默认输出 deutan 系（历史行为恒为「绿色弱/盲」，属误导）；题库恢复转换/分类题后自动恢复类型判定。
- `lib/license.ts`：未分型盲级（`suspected_blindness` + `type` 为 null）映射为「无法确认」，不再误称「属于色弱而非色盲」；新增 `license.untypedBlind*` 三语文案。
- i18n 文案对齐题库实况（三语同步）：`analysis.abnormal` 删除「转换题与分类题典型表现」表述、`faq.a2` 改为「以消失型数字图为主筛查」、`feat.dims.text` 标注红/绿轴为推算值。
- `lib/scoring.test.ts`：2 处类型判定断言更新为 null。

## [1.15.0] - 2026-11-07

### 新增（多语言升级：简体中文 > 繁体中文 > 英语）
- 新增繁体中文（台湾）字典 `lib/i18n/tw-*.ts` 七组（core / faq / ui / ui.flow / ui.guide / ui.result / result），全量覆盖界面文案；由 OpenCC 台湾用语（s2twp）转换生成并复核，繁体与英文字典均受 TS 编译期键完整性校验。
- `Lang` 扩展为 `'zh' | 'zh-TW' | 'en'`：设置面板语言按钮自动支持三语；`htmlLang()` 映射 BCP 47（zh-CN / zh-TW / en）写入 `<html lang>`；语言偏好恢复兼容三语。
- 全局项目规范 SPEC 新增 §8.5 语言与国际化规范：默认语言简体中文，第二繁体中文，第三英语。

### 变更
- 修正石原氏标准版页 SEO 描述残留的旧题型文案（「转换 / 消失 / 隐藏 / 分类」→「消失型数字图」），对齐题库实况。
- 内容型文案（科普 / 隐私长文 / 信号灯 / 儿童图形标签）当前为简英双语，繁体回退简体展示；界面文案三语全量覆盖。

## [1.14.2] - 2026-11-06

### 改进（全量文档更新）
- 对 README、CHANGELOG、docs/ 全部 11 份文档、.github/ 全部社区文档与项目记忆索引做全量更新，消除与现行代码的失实描述。
- 判读口径：题库仅含 demonstration / vanishing（含 2 题 normal），无 transformation / classification / hidden 题；protanHit / deutanHit 恒为 0，异常类型判定恒落 deuteran*，tritan 为推算值。全部文档不再宣称可区分红/绿/蓝黄异常类型。
- 数据结构与符号：SPEC §5.1 的 `Question` / `PlateType` 定义、题库字段实况（`protan` / `deutan` 为已清空的预留字段、`difficulty` 为 `number`）、`scoreIshihara` 函数签名与 `pathF1`（F1 非 IoU）口径对齐 `lib/types.ts` 与 `lib/scoring.ts`；`IshiharaQuestion` / `IshiharaScoringResult` 标注为历史命名。
- **已知限制（需后续代码改动）**：本次仅更新文档，未改任何 `.ts` / `.tsx` 源码。用户可见的 i18n 文案（结果分析 `analysis.abnormal`、FAQ、模式描述、趣味章末科普、题型标签）仍按旧题型描述；`lib/scoring.ts` 的 `type` 退化输出亦未在代码中收敛。文档已统一声明「不能可靠区分异常类型」，但页面文案仍待对齐，详见 `.codebuddy/project-review.md` P0-1。
- 工程事实：Docker 命令补「需先自建 Dockerfile」前置说明；环境变量表收敛为 NEXT_PUBLIC_GA_ID（另 NEXT_PUBLIC_BUILD_ID 构建期注入）；CI / Node 版本 / e2e 未落地状态统一；各分册相对引用改为 ./XXX.md，「文档版本」表统一到当前项目版本。
- README：补实体键盘输入细节、断点续测、汇总 CSV、驾驶场景、漏列 lib 模块与错误边界；校正 FAQ 布局、五种色觉视角位置与历史/导出范围表述。
- 版本单一来源同步至 `1.14.2`（`VERSION` / `package.json` / `package-lock.json` / README / docs 各分册「实现状态」行与 SPEC 头注释）；页脚版本直读 `package.json`，无需改动。

## [1.14.1] - 2026-11-06

### 改进（文档全量校订）
- 对 `docs/`（SPEC + 8 个分册 + TASKS/tasks-done）、根目录 README / CHANGELOG、`.github/` 贡献/安全/支持文档逐行核对现行代码，修正约 90 处过时或失实描述；**仅文档变更，无功能代码改动**。
- 工程事实：CI 由 `checkout@v4` / `setup-node@v4` + Node 20 + `npm ci` + `cache: npm` 改为 `@v5` + Node 22 + `npm install` + 不启用缓存；仓库已提交 `package-lock.json`；Docker 示例改 `node:22-alpine` + `npm install`；`next.config.js` → `next.config.mjs`（`output: 'standalone'` 已配置）；E2E job / `npm run test:e2e` 标注为未落地。
- 架构与字体：检测图为 Canvas 点阵自绘（非 `next/image`）；字体改 `next/font/local` 自托管 8 个 woff2 与中文回退链中间变量；CSP 按 `next.config.mjs` 实际 GA4 白名单重写；部署环境变量表收敛为代码实际读取的 `NEXT_PUBLIC_GA_ID` 与构建期注入的 `NEXT_PUBLIC_BUILD_ID`；`/api/health` 相关健康检查改为首页。
- 判读与测试：权威实现由 `prototype/assets/js/scoring.js` 改为 `lib/scoring.ts`；路径重合度统一为 `pathF1`（F1，非 IoU）；阈值改为比例口径；Vitest 由「6 文件 52 例」统一为「14 文件 97 例，node 环境」，RTL / Playwright 标注为规划项。
- 数据结构：`AnswerRecord` 收敛为 3 字段、`TestMode` 四值、`TestResult` / `AppSettings` / `TestProgress` 对齐 `lib/types.ts` 与 `lib/storage.ts`；早期规划草案以引用块或 `<details>` 明确标注「未实现」；技术选型表剔除 shadcn / Recharts / @dnd-kit / html2canvas / jsPDF / Vercel Analytics 等未引入依赖。
- 隐私与范围：路由清单补齐 `/offline`、`/test/batch`、`/test/child`；统一为「除 GA4 外无服务端上报、历史为 30 条完整结果明文存储」；标准版题量统一 38 题；API 路由表标注规划中/未实现。
- 交叉引用：修正 8 个分册的 `docs/SPEC.md` 相对路径、`tasks.md` → `TASKS.md` 大小写、失效记忆文件引用与任务归档链接；ROADMAP 的 v1.0 标为历史规划阶段。
- 版本单一来源同步至 `1.14.1`（`VERSION` / `package.json` / `package-lock.json` / `README` / `docs/` 各分册「实现状态」行与 SPEC 头注释）；页脚版本直读 `package.json`，无需改动。

## [1.14.0] - 2026-11-06

### 新增（检测键盘输入）
- 石原氏检测支持实体键盘输入数字：`IshiharaFlow` 挂载全局 `keydown` 监听，输入框未聚焦时，数字键 `0–9` 直接追加答案、`Backspace` 删除、`Enter` 提交；输入框已聚焦时交由原生处理，避免重复输入与事件冲突。反馈（reveal）态下 `Enter` 跳到下一题。
- 输入框下方新增键盘操作提示文案（`test.keyboardHint`，中英双语）。
- 版本单一来源同步至 `1.14.0`（`VERSION` / `package.json` / `package-lock.json` / `README` / `docs/` 各分册「实现状态」行与 SPEC 头注释）；页脚版本直读 `package.json`，无需改动。

## [1.13.4] - 2026-11-06

### 改进（任务清单收口：R8a / R8b）
- R8a：历史页内联样式收敛——`app/history/page.tsx`（16 处内联 `style={{…}}` 清零）与 `app/history/error.tsx` 改用 `globals.css` 新增语义类（`.history-*` / `.btn-sm` / `.hidden-input`），沿 `.faq-*` 页面级样式先例、置于 `@layer components` 末尾确保覆盖 `.stack` / `.row` 默认值。
- R8b：`components/test/TestRunner.tsx` 不再内联复刻答题流程 JSX，改为复用 `IshiharaFlow`（`key=runKey` 重挂载保持「重新开始」语义；`IshiharaFlow` 新增可选 `id` prop 保留 runKey 实例标识）。原「result props 透传 6+ 层」经复核已过时——现行架构经 Context（`useLang` / `useSettings`）与 2–3 层回调 props 无深透传，一并销项。
- 验证：`tsc --noEmit`、`next lint`、Vitest 14 文件 97 例、离线 `next build`（8 个自托管 woff2 打包）全部通过。
- 任务文档：R8 全量归档至 `docs/tasks-done.md` §六；`docs/TASKS.md` 待办清零并记录 2026-11-06 时间戳。
- 版本单一来源同步至 `1.13.4`（`VERSION` / `package.json` / `package-lock.json` / `README` / `docs/SPEC.md` 状态行）。

## [1.13.3] - 2026-11-05

### 修复（CI 运行时）
- `.github/workflows/ci.yml`：`setup-node` 的 `node-version` 由已弃用的 `20` 升至 LTS `22`；`actions/checkout` 与 `actions/setup-node` 由 `v4` 升至 `v5`（动作自身运行时已迁移 Node 24），消除 GitHub Actions「Node.js 20 is deprecated / forced to run on Node.js 24」告警。
- 同步修正工作流注释：明确 `npm install` 安装策略与不启用 `cache` 的原因（避开 setup-node v5 依据 packageManager 字段的自动缓存检测），项目运行时固定 Node 22 LTS。
- 版本单一来源同步至 `1.13.3`：`VERSION` / `package.json` / `package-lock.json` / `README` / `docs/` 各分册「实现状态」行与 SPEC 头注释；页脚版本直读 `package.json`，无需改动。

### 修复（离线构建字体失败）
- 修复 EdgeOne / CI 构建失败：`next/font/google` 在**构建期**需访问 `fonts.gstatic.com`，离线环境返回 null 并报 `TypeError: Cannot read properties of null (reading '1')`（`app/layout.tsx`）。改为 `next/font/local` 真自托管。
- 8 个 latin 子集 woff2（Archivo 400–800 / IBM Plex Mono 400–600，取自 `@fontsource/*`）随仓库提交于 `app/fonts/`；字体定义抽至 `app/font-defs.ts`，构建期不再联网，生产环境亦自托管。
- 修复 CSS 字体变量覆盖缺陷：next/font 的 `variable` 与 `globals.css` `:root` 同名 `--font-sans` / `--font-mono` 作用于同一元素相互覆盖，会丢失中文回退链；改用中间变量 `--font-archivo` / `--font-plex-mono` 组合回退链。
- 验证：离线环境 `next build` 通过（29/29 静态页生成，8 个 woff2 产物已打包）；`tsc --noEmit`、`next lint`、Vitest 97 例全绿。
- 同步 `docs/SPEC.md` §3.2 字体规范；被改文件头注释升至 `1.13.3`。

## [1.13.2] - 2026-11-05

### 改进（首页常见问题）
- 首页 FAQ 区改为桌面双栏：左侧简介侧栏（标题 / 说明 / 问题总数 / 延伸阅读入口）随滚动吸附，右侧为整卡分隔式手风琴；修复原单列 `max-width: 760px` 造成的左侧大片留白与内容错位，`≤900px` 自动收为单栏。
- 手风琴由原生 `<details>` 改为受控按钮结构（`aria-expanded` / `aria-controls` / `role="region"`），补齐题号、`hidden` 面板与焦点环，支持同时展开多题；移除字面量与内联布局样式，样式集中至 `globals.css` 的 `.faq-*`。
- FAQ 文案由 5 条扩充至 12 条：新增检测前准备、能否替代体检、遗传与治疗、儿童适用性、结果波动原因、测后去向、辅助手段；`FAQPage` 结构化数据随问答列表自动同步。
- 文案抽离为 `lib/i18n/zh-faq.ts` / `en-faq.ts`（中英键集合对称，`DictKey` 编译期校验），`zh-core.ts` / `en-core.ts` 不再逼近 200 行上限；`dict.ts` 合并顺序改为 core → faq → ui → result。
- 版本单一来源同步至 `1.13.2`（`VERSION` / `package.json` / `README` / `docs/` 各分册「实现状态」行）。

### 审查修复（安全 / 规范 / 可达性 / 文档）
- 安全：JSON-LD 注入增加 `<` `>` `&` 与行/段分隔符转义（`components/seo/JsonLd.tsx` 的 `safeJson`），阻断 `</script>` 断点注入与脚本逃逸（纵深防御，即使数据为可信常量）。
- 规范：`components/test/ChildFlow.tsx` 的 `useCallback` 补齐缺失的 `lang` / `t` 依赖，消除 ESLint `react-hooks/exhaustive-deps` 警告。
- 可达性：为 `guide` / `learn` / `privacy` / `offline` 四个服务端页面补充语义化根容器 id（`guide-page` / `learn-page` / `privacy-page` / `offline-page`），对齐全局语义 id 规范，便于调试定位与端到端测试锚定。
- 文档：`docs/SPEC.md` §6.3 总体结论阈值对齐实际实现（`wrongRate` 比例阈值，与 `lib/scoring.ts` 及单元测试一致），并修正 SPEC 版本漂移（头注释 / 实现状态行 / §8.2 / 页脚统一至 `1.13.2`）。
- 全仓版本单一来源同步至 `1.13.2`（`VERSION` / `package.json` / `README` / `SPEC`，先前 `VERSION` 滞后于 `package.json` 与 `CHANGELOG`，本次校正）。

## [1.13.1] - 2026-11-03

### 代码健壮性 / 规范对齐
- 修复原型 `prototype/assets/js/data.js` 在历史提交中引入的重复/损坏内容（约 1006 行冗余），恢复为干净的数据定义；移除误提交的拆分产物（`data-articles.js`、`wireframes-catalog-base-1/2.js`、`wireframes-catalog-biz-1/2.js`），恢复 `wireframes-catalog-base.js`/`wireframes-catalog-biz.js` 为完整数组定义。
- 为 5 个测试运行页（`advanced`/`signal`/`hue-arrangement`/`ishihara`/`path-tracking`）补充路由级语义 id（`advanced-test-page` 等），便于调试定位与端到端测试锚定，对齐全局语义 id 规范。
- 文档体系同步至 v1.13.1（`docs/` 各分册「实现状态」行对齐当前版本；SPEC 记录 v1.13.0 科学性修正）。
- 原型 `prototype/` 按 `docs/SPEC.md §2.2` 界定为「设计验证参考，非发布源码」，其脚本为无打包器的经典全局脚本、依赖固定加载顺序；本次未对其超 200 行文件做机械拆分，以避免破坏参考原型且无法在本环境浏览器验证。提交版应用源码 `app/`/`components/`/`lib/` 均符合单文件 ≤200 行规范。

## [1.13.0] - 2026-11-03

### 科学性修正（色觉检测图）
- 修正 `lib/ishihara.ts` 色觉异常模拟矩阵：原 daltonize 矩阵可逆（秩 3），仅做色相偏移、仍保留可分辨性，预览会错误显示石原氏数字"清晰可见"。改为 Brettel/Vienot 1999 秩-2 二色觉投影矩阵，使等混淆色在模拟异常视觉下正确趋同/减弱。
- 路径追踪配色改为等亮度异色相混淆对（橙 `#b8732e` / 绿 `#4f9438`，正常空间 ΔL≈0.005、异常空间 2D 距离≈0.04），避免依赖亮度线索导致非色混淆筛查；原配色 ΔL≈0.13、且背景为单色，实为亮度描线任务。
- D15 色相排列：固定参考卡由"双蓝紫"（破坏色环闭合几何）改为色相远端（蓝紫 `#009ce0` 与粉红 `#d66ea3`，跨约 269°）；15 张可移动卡改为 CIELAB Lch 等亮度等彩度（L*≈60、C* 近似恒定）的蓝→红单调光谱渐变，消除亮度/彩度线索干扰纯色相判别。
- 题库：原 `transformation`/`classification`/`hidden` 题型渲染层仅绘制单数字，无法呈现"异常者读另一数字/隐藏数字浮现"，且 `hidden` 因 `answer=''` 渲染空白沦为 no-op；统一降级为 `vanishing`（红绿等混淆，正常可见、异常难辨），并清除不可见的 `protan`/`deutan` 预期键。本应用定位为初筛，未实现真正的双数字变形/隐藏版（`learn-data.ts` 已同步说明）。
- 修正 `learn-data.ts` 对变形/隐藏题型的夸大描述，与实现一致。
- 已知限制：单一红/绿对无法同时完美混淆 protan 与 deutan（二者混淆点不同），对红色盲(protan)消隐弱于红绿色盲(deutan)，与真实石原氏"分题型配色"一致；D15 的 TES 阈值(20/40)仍沿用经验值，未做本地样本标定。

## [1.12.3] - 2026-11-03

### 清理（页脚构建号规范收尾）
- 修正 `lib/site.ts` 过时注释：`SITE_UPDATED` 不再用于页脚（页脚已改 build 编号展示），现仅支撑隐私页「最后更新」。
- 删除 i18n 死键 `footer.updated`（页脚「更新于」展示已移除，全仓库无引用处）。
- 同步 `site.ts` / `zh-core` / `en-core` 头注释至 `1.12.3`，全局版本单一来源同步至 `1.12.3`。

## [1.12.2] - 2026-11-03

### 改进（页脚构建号）
- 页脚取消「更新于 {日期}」展示，改为构建号：`© · v{version} · build {yyyymmddhhmm} · {用途}`。
- 构建号由 `next.config.mjs` 在构建时按本地时间生成 `yyyymmddhhmm`，注入 `NEXT_PUBLIC_BUILD_ID`（自动暴露客户端）；`dev` / `build` 均生效，无需手工维护、杜绝脱节。
- `components/privacy/PrivacyContent.tsx` 的「最后更新」日期保留不变（合规需要，仍读 `lib/site.ts` 的 `SITE_UPDATED`）。
- 版本单一来源同步至 `1.12.2`。

## [1.12.1] - 2026-11-03

### 文档
- `docs/TASKS.md` 精简：移除已归档任务的残留索引（T1–T6 / C1–C9 详情），仅保留未完成待办清单（R8）；已完成任务统一见 `docs/tasks-done.md`（§一~§六）。
- 版本单一来源同步至 `1.12.1`。

## [1.12.0] - 2026-11-03

### 改进（R4 无障碍 / R5 测试 / R8 反模式）
- **R4 无障碍走查**：`IshiharaPlate` 的 `<canvas>` 加 `role="img"` 与类型化 `aria-label`（不剧透答案）；`AnswerReview` 表格 `<th>` 加 `scope="col"`、表加 `aria-label`；`Numpad` 加 `role="group"` + `aria-label`；新增 i18n 键 `ishihara.plateAria` / `test.numpadLabel`。`ChildPlate` / `SignalRunner` 经核验已具备 aria。
- **R5 测试覆盖**：新增 6 模块单测（child-scoring / format / scoring-text / path-field / ishihara / sharecard 的 `computeRadar`），`vitest` 套件 73 → 97 例。受 node 环境限制，`sharecard`（`drawShareCard`）/ `report-canvas`（`drawReport`）的 Canvas 绘制不可单测。
- **R8 反模式**：提取 `TestRunner` 与 `AdvancedRunner` 重复的 mounted 水合守卫 + 进度恢复逻辑为共享 hook `components/test/useResumeProgress.ts`，消除重复。

### 文档
- `docs/TASKS.md` §6 收敛至仅余 R8（R3–R7 已归档）；`docs/tasks-done.md` 新增 §六 归档 R3–R8。
- 版本单一来源同步至 `1.12.0`。

## [1.11.2] - 2026-11-02

### 修复（R3 / R6 / R7 收口）
- **R3 拆分收尾**：`components/test/PathTrackingCanvas.tsx` 在已抽离 `pathCanvas.types/render/coords` 基础上，再把键盘通道（光标移动 / Enter 落点 / Backspace 撤销 / Esc 清空）抽为 `pathCanvas.keymap.ts`，组件由 247 行降至 146 行，符合单文件 ≤200 行规则。
- **修复 vitest 误报**：i18n 数据分片 `zh-ui.test.ts` / `en-ui.test.ts` 被 vitest 的 `lib/**/*.test.ts` 匹配规则当成测试文件，报 `No test suite found`；更名为 `zh-ui.flow.ts` / `en-ui.flow.ts`（导出契约不变），测试套件由 10 收为 8、73 例全过。
- **R6 构建可复现**：生成 `package-lock.json`（8072 行），`vitest` 与 `@vitest/coverage-v8` 由 `^2.1.9` 钉死为 `2.1.9`。注：v1.10.1 曾因 CI 无 lockfile 而用 `npm install`；现 lockfile 入库后，CI 可择机切回 `npm ci`（本轮未改 CI）。
- **R7 SEO metadata 补齐**：`app/test/batch/page.tsx` 为客户端组件无法导出 metadata，新增 `app/test/batch/layout.tsx` 提供标题 / 描述 / canonical / OG（`robots: noindex`，工具页不索引）；`app/not-found.tsx` 由客户端组件改为服务端壳，UI 移至 `components/NotFoundClient.tsx`，404 页补上 `noindex` 元数据。

### 验证
- `tsc --noEmit` 干净；`vitest run` 8 文件 73 例全过；`next build` 29 路由全部成功生成（含 `/test/batch`、`/_not-found`、`/learn/[slug]`）。

## [1.11.1] - 2026-11-02

### 重构（R3 超 200 行拆分）
- 按单文件 ≤200 行规则拆分超行源码：`components/test/PathTrackingCanvas.tsx`（247）抽离 `pathCanvas.types.ts`（STEP 常量 + Props）、`pathCanvas.render.ts`（绘制纯函数）、`pathCanvas.coords.ts`（指针坐标归一化）；`components/layout/SettingsDialog.tsx`（236）抽离 `SettingsSwitchRow.tsx` 与 `settingsControls.ts`；i18n 字典 `lib/i18n/zh-ui.ts`（271）/ `en-ui.ts`（273）按语义块拆为 `*.test.ts` / `*.result.ts` / `*.guide.ts` 子模块，主文件合并导出。导出契约（`ZH_UI` / `EN_UI` / 组件 props）保持不变，仅内部模块拆分。

### 文档
- 版本单一来源同步至 `1.11.1`；修正 README 漂移的版本号（原误标 v1.10.2）。

## [1.11.0] - 2026-11-02

### 改进
- 首页常见问题（FAQ）界面升级：原生 `<details>` 卡片改为带旋转箭头指示器的手风琴。`app/globals.css` 新增 `.faq-list` / `.faq-item` / `.faq-q` / `.faq-a` / `.faq-marker` 样式——展开时高亮品牌色边框 + 阴影、hover 背景、`:focus-visible` 可见描边、内容淡入动画；首项默认展开以引导阅读。`components/common/Icon.tsx` 新增 `chevron` 图标。功能、文案与 `FAQPage` 结构化数据均不变。

### 文档
- 版本单一来源同步至 `1.11.0`。

## [1.10.2] - 2026-10-17

### 重构 / 清理
- 删除死代码：移除 `lib/questions.ts` 的 `TYPE_LABEL` 常量（已被 `components/test/TestProgress.tsx` 与 `components/result/AnswerReview.tsx` 的 `TYPE_LABEL_KEY` 取代）。
- 清理 i18n 字典中 11 个从未被引用的键（`nav.lang`、`child.noShape`、`common.analysisNote`、`guide.desc`、`guide.pageTitle`、`learn.title`、`learn.desc`、`learn.crumbHome`、`learn.crumbLearn`、`profile.avatar`、`profile.delete`），字典条目由 509 降至 498。说明：`child.noShape` 与 `SHAPE_LABEL.none` 重复；`guide.*` / `learn.*` 部分键对应服务端静态 `metadata`（已硬编码中文，无需字典条目）。
- 经脚本扫描确认：无孤儿文件、无未使用依赖、无 `console.*` / `debugger`；`app/globals.css` 的全部自定义类均被组件引用。

## [1.10.1] - 2026-10-17

### 修复
- CI 工作流（`.github/workflows/ci.yml`）：移除 `actions/setup-node` 的 `cache: npm`，安装步骤由 `npm ci` 改为 `npm install`。仓库不提交 lock 文件（`package-lock.json` / `yarn.lock`），而 `cache: npm` 与 `npm ci` 均要求 lock 文件存在，导致 `setup-node` 直接报 `Dependencies lock file is not found` 而使整个工作流失败。
- 设置弹窗显示不完整：弹窗遮罩改经 `createPortal` 挂载至 `document.body`。根因是 Navbar `header` 上的 `backdrop-filter: blur(10px)` 会成为 fixed 定位后代的包含块，使全屏遮罩被限制在 60px 高的头部内；Portal 到 body 后彻底绕过包含块与层叠上下文限制。
- 打开设置时锁定背景滚动（关闭后恢复）；遮罩顶部留白由 `10vh` 改为 `clamp(16px, 10vh, 72px)`，适配矮视口。
- 验证（Playwright 实测 1280×720 与 900×520）：遮罩父元素为 `BODY`，弹窗 420×441 完整居中，四组设置全部可见，Esc / 遮罩点击关闭正常。

### 文档
- `README.md` 追平实际版本：状态块收敛为单行，项目结构由逐文件罗列改为按目录职责概述（移除已删除的 ThemeToggle / LangToggle，补 lib/i18n/、设置面板等），移除占位联系方式。
- 版本单一来源同步至 `1.10.1`。

## [1.10.0] - 2026-10-17

### 新增
- 设置面板：右上角新增设置按钮（`components/layout/SettingsButton.tsx`，id `settings-button`，aria-haspopup/aria-expanded），点击弹出设置窗口（`components/layout/SettingsDialog.tsx`，`role="dialog"` + `aria-modal`，Esc / 点击遮罩关闭，打开即聚焦面板）。
- 原导航栏的中英切换、主题深浅、色觉安全、趣味体验四个开关统一迁移至设置弹窗，按「语言 / 主题外观 / 色觉安全 / 趣味体验」分组呈现；持久化机制不变（`cc.settings.v1` + `cc.lang.v1`）。

### 重构
- 删除 `components/layout/LangToggle.tsx` 与 `components/layout/ThemeToggle.tsx`（功能已并入设置弹窗，避免死代码）。
- i18n 字典 `theme.*` 键组替换为 `settings.*` 键组（中英对称，含设置项描述文案）。

### 文档
- 版本单一来源同步至 `1.10.0`。

## [1.9.1] - 2026-10-16

### 重构（R3 超 200 行拆分）
- `Profile` 接口由 `lib/types.ts` 迁移至 `lib/profile.ts`（领域归属更清晰），`components/history/ProfileSwitcher.tsx` 与 `lib/export-import.ts` 的 `Profile` 导入源同步调整。
- 历史页结果卡片抽取为 `components/history/HistoryCard.tsx`，`app/history/page.tsx` 由 212 → ~174 行。
- `lib/types.ts`（201 → ~191）、`app/history/page.tsx` 降至 200 行以内，满足单文件行数约束；`components/test/PathTrackingCanvas.tsx`（247）与 i18n 字典 `en-ui.ts` / `zh-ui.ts`（279 / 277，纯键值对数据）列为后续拆分待办。

### 文档
- `docs/TASKS.md` §6：R1 / R2 已由 v1.9.0 安全提交 5030859 收口，标记完成；R3 / R4 更新进展。
- `docs/tasks-done.md`：新增 §五 归档 R1 / R2 收口实现。
- 版本单一来源同步至 `1.9.1`。

## [1.9.0] - 2026-10-15

### 新增
- 国际化覆盖补齐（TASKS C9）：i18n 由单文件 `lib/i18n.ts` 重构为 `lib/i18n/` 模块（`dict.ts` / `zh-core|zh-ui|zh-result` / `en-core|en-ui|en-result` / `t.ts` / `lang.ts`）；`uiText` 与各 scoring 模块接入 `lang` 参数；40 个客户端组件接入 `useLang()`，覆盖历史 / 结果 / 科普（列表 + 正文）/ FAQ / 隐私 / 指引 / 离线页；中英词条对称（ui 77 / result 18 / learn 10 组）。

### 测试
- 新增 `lib/profile.test.ts`（11 例）与 `lib/export-import.test.ts`（10 例）：档案 CRUD / 默认档案回退 / 损坏数据不抛错；导出包结构 / 导入解析 / 冲突合并策略（档案保留本地、结果保留较新）/ 汇总 CSV（BOM、按档案分组、缺省 profileId 归默认）。测试总数 52 → 73，全部通过。

### 变更
- 收口版本漂移：代码文件头已标注 v1.9.0 而 `VERSION` / `package.json` 仍为 1.8.2，本次统一同步至 `1.9.0`。

## [1.8.2] - 2026-10-15

### 变更
- 页脚在版本号后新增「更新于 {日期}」展示：`components/layout/Footer.tsx` 读取 `lib/site.ts` 的 `SITE_UPDATED` 常量（更新日期唯一来源），格式为 `v{version} · 更新于 {SITE_UPDATED}`。
- 静态原型同步：产品页脚、原型外壳版本徽标及三份规范页（组件库/设计系统/交互标准）版本号后均追加「更新于 2026-10-15」。
- 修正文档版本展示漂移：README「当前项目版本」v1.7.9 → v1.8.2；SPEC §0 实现状态 v1.7.8 → v1.8.2。
- 结果结构 `version` 字段与改动文件头注释对齐 `1.8.2`。

### 文档
- `docs/TASKS.md`：修正过时的头部状态（v1.7.9 旧快照 / C1–C8 阻塞描述 → v1.8.2 全部完成），§5 完成结论补充 v1.8.1 审查整改说明，修正 tasks-done 章节引用（§四 → §三）。
- `docs/tasks-done.md`：更新时间戳与版本，新增 v1.8.1 审查整改附注。

## [1.8.1] - 2026-10-14

### 修复（对抗式审查整改）
- 隐私政策（`app/privacy/page.tsx`）与 `docs/PRIVACY.md` 对齐：如实披露第一方匿名事件上报（`/api/analytics/event`，不落库、不记录 IP/UA）与 Google Analytics，新增未成年人（儿童模式）条款。
- 色相排列判读 `lib/hue-scoring.ts`：收窄 `deviationAxis` 返回类型，D-15 不再输出不可达的 `protan`（红绿向统一归为 deutan，细分见进阶联合判读），修正误导性注释。
- 结果展示将"置信度"统一改为"判读稳定性（内部估计）"，消除虚假医学确定感（`ResultSummary.tsx` / `ReportActions.tsx` 文案与各 scoring 模块注释）。
- 路径追踪 `lib/path-scoring.ts`：重合度计算由 `pathOverlap` 更名为 `pathF1`（实为 F1 而非 IoU），重采样改为按累计弧长等距，避免采样不均导致的覆盖率偏差；明确 `TOL=0.07` 为归一化坐标容差（画布 7%）。
- 结果结构 `version` 由 `1.0.0` 对齐至 `1.8.1`（`hue-scoring` / `path-scoring` / `advanced-scoring` / `ChildFlow`），并标注向后兼容。
- 改动文件头注释版本号统一对齐 `1.8.1`；`docs/DATA-SPEC.md` 同步 `deviationDirection` 类型。

## [1.8.0] - 2026-10-14

### 新增（本地优先替代，无需服务端账号）
- 本地多档案 / 家庭共享（TASKS C1/C8）：`lib/profile.ts` 档案模型（昵称 / 头像 / 关系标签），`components/history/ProfileSwitcher.tsx` 切换与增删改；`TestResult.profileId` 由 `saveResult` 自动归属当前档案；历史页支持按档案筛选。
- 历史导出 / 导入（TASKS C2）：`lib/export-import.ts` 导出 JSON 包（档案 + 结果），导入按 id 合并（档案冲突保留本地、结果冲突保留较新），实现断点备份与跨设备迁移。
- 批量检测（TASKS C5）：新增 `/test/batch` 录入多名被测者、逐人标准检测、汇总 CSV 导出（按档案分组，含 BOM 兼容 Excel）；检测选择页新增入口。

### 文档
- `docs/TASKS.md`：C1 / C2 / C5 / C8 标注「本地优先替代已完成（v1.8.0）」；`docs/tasks-done.md` 归档实现摘要（§四）。
- 版本单一来源同步至 `1.8.0`。

## [1.7.9] - 2026-10-13

### 新增
- PWA 支持（TASKS C7）：`app/manifest.ts` 生成 Web App Manifest；`public/sw.js` Service Worker（预缓存首页 / 检测前指引 / 模式选择，导航请求回退 `/offline`，静态资源 stale-while-revalidate）；`components/pwa/ServiceWorkerRegistrar.tsx` 仅生产环境注册；零依赖脚本生成 `public/icons/icon-192.png`、`icon-512.png`、`icon-maskable-512.png`；根布局补 `appleWebApp` 配置。
- 儿童模式（TASKS C4）：`lib/questions/child.ts` 图形题库（10 题，含 2 道演示题）+ `lib/child-scoring.ts` 保守判读；`components/test/ChildPlate.tsx`（图形掩码点阵图）、`ChildShapeIcon.tsx`、`ChildRunner.tsx`、`ChildFlow.tsx`；新增 `/test/child` 与模式选择入口；`TestResult.child` 扩展与结果页 `ChildSummary` 区块；`TestMode` 增加 `'child'`，`MODE_TEXT` 补「儿童版」。
- 轻量 i18n（TASKS C6）：`lib/i18n.ts` 中英字典 + `components/layout/LangProvider.tsx` / `LangToggle.tsx`（偏好存 `cc.lang.v1`）；首页 `HomeContent`、模式选择 `TestSelectContent`、导航与儿童模式支持中英切换，零第三方依赖。
- 服务端匿名事件上报（TASKS C3）：`app/api/analytics/event` 路由（事件名白名单 + 1KB 体积上限，仅保留事件名 / 测试类型 / 时长 / 结果摘要，不落库、不记录 IP 与 UA）；`lib/analytics.ts` 新增 `reportServerEvent()`。

### 文档
- `docs/TASKS.md`：记录时间戳 2026-10-13，T1–T6 标注已完成；C1–C8 重新评估优先级与状态（C7 / C4 升 P0，C6 / C3 维持 P1，C1 / C2 / C5 / C8 因需服务端账号与数据库、与本地优先隐私定位冲突而阻塞）。
- 新增 `docs/tasks-done.md`：归档 T1–T6 与本次完成的 C3 / C4 / C6 / C7。
- 版本单一来源同步至 `1.7.9`（`VERSION`、`package.json`、改动文件头注释）。

## [1.7.8] - 2026-09-21

### 文档（SPEC 总纲对齐 v1.7.7 真实代码）
- 修复 SPEC 权威总纲长期脱节：头注释与底部版本声明由 `v1.0.6` 同步为 `v1.7.8`；§0 实现状态声明补全 v1.4 趣味包 / v1.5 38 板 / v1.5.1 GA4 / v1.6 SEO·GEO / v1.7 驾驶员场景 / v1.7.6 Vitest。
- §2.2 目录结构重写为真实模块清单（补 `hue-scoring`/`path-scoring`/`signal-scoring`/`advanced-scoring`/`fun`/`sharecard`/`report-canvas`/`analytics`/`license`/`site`/`path-field`/`scoring-text` + `lib/questions/` 子目录 + `*.test.ts`）。
- §3.2 字体改为 `next/font/google` 自托管（v1.7.4 起），不再写 CDN `<link>`。
- §5.2 `AnswerRecord` 对齐代码：移除未持久化的 `correct`/`expectedAnswer` 字段（判读时由 `isCorrect` 现场计算）。
- §5.3 `TestResult`：`ishihara` 改可选，补 `pathTracking?`/`hueArrangement?`/`scene?`（`'general'|'driver'`）。
- §5.4 `AppSettings` 补 `funMode: boolean`（v1.4，默认 true，存于 `cc.settings.v1` 内）。
- §8.2 版本单一来源 `1.7.2`→`1.7.8`，原型头版本 `v0.1.0`→`v0.1.2`。
- §8.4 测试门禁更新为 Vitest 已落地（39 判读例 + 13 storage 例，node 环境 + `vitest.setup.ts`），补安全响应头条目。
- §9 待办重写：已完成项列至 v1.7，推迟项更新为服务端上报/英文版/PWA/账号云同步。

### 版本同步
- 修复 `package.json` 版本（1.7.6）与 `VERSION`（1.7.7）不一致问题，统一至 `1.7.8`；README 状态行与 `npm test` 命令补全同步。

## [1.7.7] - 2026-09-09

### 修正（测试环境）
- 修复 Node 26 实验性 `localStorage` 与 DOM 模拟环境冲突导致 storage 用例全挂的问题：新增 `vitest.setup.ts` 注入内存版 `Storage`（`window` 指向 `globalThis`），全部用例统一跑 node 环境，移除 `jsdom` / `happy-dom` 依赖。

### 优化（可访问性与性能）
- `app/globals.css` 新增 `prefers-reduced-motion: reduce` 支持，尊重系统「减弱动态效果」偏好（WCAG 2.3.3）。
- 版本展示防脱节：`Footer` 版本号改为直读 `package.json`，不再硬编码。

### 版本同步
- 版本单一来源同步至 `1.7.7`（`VERSION`、`package.json`、改动文件头注释、README 状态行）。
- 同步 `docs/ARCHITECTURE.md` §4.1 存储规格与实际实现对齐（Key 规范 / 30 条上限 / safeSet 降级 / 运行时校验）。

## [1.7.6] - 2026-09-09

### 修正（判读引擎与存储健壮性）
- 修复石原氏判读误报：无隐含题时满分不再误判为「可疑色觉异常」（`scoring.ts` 增加 `hiddenTotal > 0` 前置条件）。
- `lib/storage.ts` 写路径统一 `safeSet` 降级（配额满 / 隐私模式静默失败），读取增加运行时校验（`isTestResult` / `isProgress` 类型守卫），损坏数据不再抛错。

### 新增（测试）
- 初始化 Vitest 测试套件：判读引擎全量单测（scoring / hue / path / signal / advanced，39 例）+ storage 13 例。

### 安全
- `next.config.mjs` 新增安全响应头：CSP、X-Frame-Options、X-Content-Type-Options、Referrer-Policy、Permissions-Policy。

### 优化（可访问性与性能）
- `HueArrangementGrid` 修复 `listbox` ARIA 误用（未实现键盘模式），改用 `group` + `aria-pressed`。
- `PathTrackingCanvas` 指针移动事件加 `requestAnimationFrame` 节流，消除高频重绘卡顿。
- `app/layout.tsx` 新增「跳到主内容」skip link（WCAG 2.4.1）。

## [1.7.5] - 2026-09-08

### 优化（导航结构）
- 将页眉导航的「科普」「隐私」入口移至页脚区，页眉仅保留「首页 / 开始检测 / 历史」，减少顶部干扰、突出核心检测流程（页脚已含「科普文章」「隐私政策」入口）。

### 版本同步
- 版本单一来源同步至 `1.7.5`（`VERSION`、`package.json`、改动文件头注释、`Footer` 展示版本、`README.md` 状态行）。
- 修正 `Footer` 展示版本长期停留在 `v1.7.0` 的脱节问题，现统一为 `v1.7.5`。

## [1.7.4] - 2026-09-07

### 优化（审查修复）
- 字体改为 `next/font/google` 自托管（Archivo / IBM Plex Mono），消除 `no-page-custom-font` 告警并去除运行时外部字体请求；同步移除手动 `<link>` 预连接。
- 移除根级 `app/loading.tsx` 全局加载骨架，避免每次路由切换闪现骨架屏。
- 首页 Hero 图版改用 `lib/questions.ts` 导出的 `HERO_PLATE` 常量，避免直接依赖完整题库导入。
- 新增 `lib/site.ts` 集中 `SITE_URL`，统一 `sitemap.ts` / `robots.ts` / `learn/[slug]` / 根布局的结构化数据域名来源。

### 版本同步
- 版本单一来源同步至 `1.7.4`（`VERSION`、`package.json`、改动文件头注释）。

## [1.7.3] - 2026-09-07

### 修正（答题流程与进阶模式恢复）
- 修复演示题作为最后一题时 `advanceFromReveal` 永不调用 `onDone`、测试卡死无法完成的问题（现末题直接提交结果）。
- 修复「恢复进度」功能整体失效：进度经 `useEffect` 异步写入 `initial`，而 `useIshiharaFlow` 的 `useState(initial?.index ?? 0)` 仅在首挂载生效，导致恢复总是从第一题开始。改用挂载门控（`mounted`），确保 `IshiharaFlow` 首挂载即带正确 `initial`。
- 修复进阶联合检测中途刷新后石原氏作答进度丢失：进阶模式现持久化并恢复石原氏阶段进度（`initial` 接入 `IshiharaFlow`，完成即清进度），与标准 / 快速版一致。

### 优化（SEO / 站点结构）
- 为 `/test/ishihara/[mode]`、`/test/hue-arrangement/[mode]`、`/test/path-tracking/[mode]`、`/test/advanced` 补充 `generateMetadata`（标题 / 描述 / canonical / OG）。
- 为色相排列与路径追踪动态路由补充 `generateStaticParams`。
- `app/sitemap.ts` 补全 `/test/ishihara/{quick,standard}`、`/test/advanced`、`/test/hue-arrangement/standard`、`/test/path-tracking/standard`。
- 新增 `app/loading.tsx` 路由级加载骨架。

### 版本同步
- 版本单一来源同步至 `1.7.3`（`VERSION`、`package.json`、改动文件头注释、`README.md` 状态行）。

## [1.7.2] - 2026-09-06

### 修正（文档版本同步、可访问性、代码拆分）
- 修正文档与代码版本脱节：`README.md` 状态行「当前项目版本」由 `v1.7.0` 同步为 `v1.7.2`（对齐 `VERSION`）；`docs/SPEC.md` §8.2 版本单一来源说明确认为 `1.7.2`。
- `app/page.tsx` 首页根容器补齐语义化 `id="home-page"`，与结果 / 指引 / 历史等页面一致。
- 拆分 5 个超 200 行源文件以符合「单文件 ≤200 行」规范（保持公开 API / 导出契约不变）：
  - `lib/sharecard.ts` 抽 Canvas 绘制原语至 `lib/sharecard-canvas.ts`；
  - `components/result/ReportActions.tsx` 抽报告绘制 `drawReport` 至 `lib/report-canvas.ts`；
  - `lib/ishihara.ts` 抽路径追踪（`standardPath` / `buildPathField` / `Path*`）至 `lib/path-field.ts`；
  - `components/test/IshiharaFlow.tsx` 抽答题状态与逻辑至 `components/test/useIshiharaFlow.ts`；
  - `lib/scoring.ts` 抽判读文案映射（`uiText` / 类型标签）至 `lib/scoring-text.ts`，并 re-export `uiText`。
- 版本单一来源同步至 `1.7.2`（`VERSION`、`package.json`、改动文件头注释）。

## [1.7.1] - 2026-09-06

### 优化（清理冗余代码与文件）
- 删除 `lib/analytics.ts` 中零引用的 `trackEvent`（其依赖的服务端事件上报尚未实现，GA4 页面统计由 `pageview` 覆盖）。
- 删除 `lib/advanced-scoring.ts` 中未使用的局部常量 `PATH_PASS`。
- 收敛仅模块内部使用、无外部引用的导出（去掉 `export` 关键字，收窄公共 API 面）：`lib/ishihara.ts` 的 `CVD_MATRIX`/`hexToRgb`/`rgbToCss`、`lib/hue-scoring.ts` 的 `TES_NORMAL`/`scoreHueArrangement`、`lib/fun.ts` 的 `TITLES`、`lib/path-scoring.ts` 的 `pathOverlap`、`lib/questions/hue-arrangement.ts` 的 `HUE_QUESTION`、`lib/questions/path-tracking.ts` 的 `PATH_QUESTIONS`。
- `docs/ARCHITECTURE.md` 补充消歧说明：`prototype/` 为独立设计参考、非应用运行依赖。

## [1.7.0] - 2026-09-06

### 新增（驾驶员场景色觉检测改进，对应 `docs/TASKS.md` T1–T6）
- **T1 驾照辨色力参考栏**：`lib/license.ts` 新增 `mapToLicense()`，依据《机动车驾驶证申领和使用规定》（公安部令第 172 号）第十二条「无红绿色盲」，将检测结果映射为合规结论 + 免责声明；`components/result/DriverCompliance.tsx` 在结果页渲染该参考栏（语义化 `id="driver-compliance"`）。
- **T2 信号灯辨识专项检测**：新增 `lib/questions/signal.ts`（9 题：红/绿/黄单灯辨色 + 信号含义）、`lib/signal-scoring.ts`（`scoreSignal`：辨色类任务须全对才算通过）、`components/test/SignalRunner.tsx` 与 `app/test/signal/page.tsx`；结果仅作驾驶场景参考，不计入历史。
- **T4 屏幕校准提示**：`app/guide/page.tsx` 新增「屏幕校准提示」区块（关闭护眼/夜间滤镜、标准色温亮度、控制环境光、演示题自检）与未校准免责提示。
- **T5 图版明度控制**：`lib/ishihara.ts` 的 `PALETTE` 重设计为判别型图版（转换/消失/隐藏/分类）采用「等亮度、异色相」配色，避免异常视觉仅凭亮度误读数字。
- **T6 严肃场景隐藏趣味模块**：`lib/types.ts` 新增 `Scene` 与 `TestResult.scene`；`?scene=driver` 经 `searchParams` 传入 `TestRunner` / `AdvancedRunner` 并写入结果；结果页在 driver 场景下隐藏「换眼睛」「三轴科普」等趣味元素，分享卡去除称号（`ReportActions` 新增 `plain`）。

### 修正 / 澄清
- **T3 色弱 vs 色盲语义澄清**：`lib/scoring.ts` 判读文案区分 dichromacy（色盲）与 anomalous（色弱），并明确「色弱一般不影响驾驶资格」；`DriverCompliance` 补充说明「色弱≠色盲、不代表不合格」。
- `app/test/page.tsx` 新增「驾驶 / 职业体检准备」入口（标准版驾驶场景 + 信号灯辨识，附场景参数）。
- `app/sitemap.ts` 纳入 `/test/signal`。

## [1.6.0] - 2026-09-05

### 新增（SEO 搜索引擎优化 / GEO 生成式引擎优化）
- `app/robots.ts`：自动生成 `robots.txt`，指向 sitemap，并屏蔽私有页面 `/result/`、`/history/`。
- `app/sitemap.ts`：自动生成 `sitemap.xml`，覆盖首页、各入口页与全部科普文章。
- `app/llms.txt/route.ts`：新增 `llms.txt`（GEO 约定），向生成式引擎提供站点索引、科普清单与关键事实的纯文本摘要；根布局 `<head>` 增加 `<link rel="alternate" href="/llms.txt">`。
- `components/seo/JsonLd.tsx`：通用 JSON-LD 注入组件。
- `app/layout.tsx`：注入 `WebApplication` 结构化数据（schema.org），并完善 `metadata`（robots 指令、`category`、`alternates.canonical`、`authors`、静态 SVG 社交分享图）。
- `components/home/HomeFaq.tsx` + 首页：新增常见问题区块与 `FAQPage` 结构化数据，提供可被引用的事实性问答。
- `app/learn/[slug]/page.tsx`：科普详情新增 `Article` 与 `BreadcrumbList` 结构化数据，并补全 per-page `metadata`。
- `app/learn/page.tsx`、`app/test/page.tsx`、`app/guide/page.tsx`、`app/privacy/page.tsx`：补全 per-page `metadata`（标题、描述、关键词、canonical、OG）。
- `app/result/[id]/layout.tsx`、`app/history/layout.tsx`：私有页面增加 `noindex` 声明。
- `public/og-default.svg`：1200×630 品牌社交分享图。

### 文档
- 版本单一来源同步至 `1.6.0`（`VERSION`、`package.json`、各改动文件头注释）。

## [1.5.1] - 2026-09-05

### 新增
- 接入 Google Analytics 4 匿名访问统计（衡量 ID `G-0F9QWS1PDX`）：新增 `lib/analytics.ts`（衡量 ID 单一来源 + `pageview`/`trackEvent` 上报辅助）与 `components/analytics/GoogleAnalytics.tsx`（`next/script` 注入 gtag.js，并随 App Router 路由变化补报 page_view）；根布局 `app/layout.tsx` 挂载该组件。
- 仅生产环境加载统计脚本；支持环境变量 `NEXT_PUBLIC_GA_ID` 覆盖，置为空字符串即全局停用。

### 文档
- `app/privacy/page.tsx`：新增「6. 匿名访问统计（Google Analytics）」，并更正「不嵌入追踪脚本 / 未启用匿名统计上报」的旧表述。
- `docs/PRIVACY.md` §2.2 更新为 GA4 实际采集范围与不上报清单，并标注 `analyticsEnabled` 服务端事件上报仍未实现。
- 版本单一来源同步至 `1.5.1`（`VERSION`、`package.json`、改动文件头注释）。

## [1.5.0] - 2026-09-05

### 新增
- 石原氏题库扩充至 38 板完整图谱（ROADMAP P1）：`lib/questions.ts` 在原有 24 题基础上新增 14 道检测图（plate 25–38，覆盖转换/消失/隐藏/分类/演示/常规题型），异常轴区分度与判读稳定性提升。
- 快速版维持 10 题核心集不变；标准版与进阶版（advanced）检测量由 24 题升级为 38 题。

### 文档
- 应用内与文档中「标准版 24 题」全部同步为「38 题」（模式选择页、首页、layout 元信息、进阶联合判读文案、SPEC/PRD/ROADMAP/README）。
- 版本单一来源同步至 `1.5.0`（`VERSION`、`package.json`、各改动文件头注释）。

## [1.4.0] - 2026-09-05

### 新增
- 趣味性体验包（SPEC §3.5，原型已验证，应用侧落地）：
  - 进度点阵仪式感（`components/test/FunBits.tsx` `ProgressDots`）：24 圆点三态（已完成/当前/未到），每完成 8 题触发脉冲 + 「已完成 N / 24 版」轻提示；硬约束：不表达对错。
  - 章末轻科普过渡（`ChapterCard`）：题型分 3 章（暖身/主体/深水），章节交替处插入过渡卡，回车或按钮继续。
  - 中性提交反馈：提交后恒显「✓ 已记录」420ms 缓冲（不随开关关闭）。
  - 色觉人格分享卡（`lib/sharecard.ts` + 结果页「分享卡 PNG」按钮）：Canvas 手绘雷达 + 称号 + 三轴条，本地 `toDataURL` 导出 PNG，零依赖。
  - 换一双眼睛（`components/result/EyesSwitcher.tsx`）：第 4 版转换图（标准答案 29）五种色觉视角切换，复用 `IshiharaPlate` 的 `cvd` 参数。
  - 三轴互动科普（`components/result/DimScenes.tsx`）：点维度条展开日常生活影响，含 `aria-expanded` 键盘可达。
  - 旅人隐喻称号（`lib/fun.ts` `TITLES`）：去污名化，仅本机展示。
  - `趣味`总开关（`AppSettings.funMode`，默认开）：导航栏 `ThemeToggle` 处切换，关闭后称号/章末过渡/里程碑仪式感回退中性，中性反馈恒开。
- 抽离 `lib/fun.ts` 集中趣味数据（章节/称号/三轴科普），`AppSettings` 新增 `funMode` 字段（`lib/types.ts`、`lib/storage.ts` 默认值 `true`）。

### 文档
- SPEC §3.5 / ROADMAP 趣味性体验包标注为 v1.4 已实现；README/页脚/版本单一来源同步至 `1.4.0`。

## [1.3.0] - 2026-09-05

### 新增
- 进阶联合检测（advanced 模式）：新增 `/test/advanced` 路由与 `AdvancedRunner` 组件，依次完成石原氏 24 题、路径追踪 3 题与色相排列 D15 三模块，联合判读交叉验证：
  - 三模块一致正常 → 置信度上调并注明交叉验证；
  - 石原氏异常且进阶模块方向一致 → 置信度上调；
  - 石原氏正常 / 样本不足但进阶模块异常 → 倾向疑似色弱（轻度，置信度下调）；
  - 结果分歧时在分析中注明建议复查。
- 新增 `lib/advanced-scoring.ts` 联合判读模块；`TestMode` 扩展 `'advanced'`；`uiText.mode` 补充「进阶版」。
- 从 `TestRunner` 抽取可复用 `IshiharaFlow` 答题流程组件（标准模式对外行为与持久化语义不变）；模式选择页启用「进阶版」入口；历史记录标签新增「进阶联合」。

### 文档
- SPEC / DATA-SPEC / PRD / PRIVACY / API / ARCHITECTURE / ROADMAP 实现状态声明同步（advanced 标注为 v1.3 已实现，推迟项仅剩匿名分析）。
- 版本单一来源同步至 `1.3.0`（`VERSION`、`package.json`、本文件）。

## [1.2.4] - 2026-09-05

### 文档
- 清理 `docs/ARCHITECTURE.md` 规划残留（与真实依赖/状态管理对齐，经 `package.json` 与代码核验）：§2.1 技术选型表删除虚构的 `shadcn/ui`、`Recharts`、`@dnd-kit`，新增「内联 SVG（零依赖自绘图表）」行；§2.3 状态管理将检测流程由虚构的 `TestContext` 改为组件本地状态（useState/useReducer），并删除 `TestContext` 数据结构接口代码块；§2.5 去除虚构的 `jsPDF`/`html2canvas`/`@dnd-kit` 动态导入。
- 版本单一来源同步至 `1.2.4`（`VERSION`、`package.json`、本文件）。

## [1.2.3] - 2026-09-05

### 文档
- 重写 `docs/ARCHITECTURE.md` §2.2 目录结构树，消除蓝图残留：移除虚构的 `components/ui/`（shadcn）、`common/Seo.tsx`、顶层 `types/` 目录，以及 `lib/questions`、`lib/scoring`、`lib/storage`、`lib/export` 子目录划分；改为与 `README.md` 一致的真实扁平结构（`lib/` 主模块 + `lib/questions/` 子题库、五域 `components/`）。同步补全 `app/` 真实条目（`not-found.tsx`、`icon.svg`、`result/[id]`、`privacy` 等）与组件真实清单。
- 版本单一来源同步至 `1.2.3`（`VERSION`、`package.json`、本文件）。

## [1.2.2] - 2026-09-05

### 文档
- 同步文档至 v1.2 实际实现（色相排列 D15 检测）：`docs/ARCHITECTURE.md` 结构树与路由表将 `hue-arrangement` 由「v1.1 规划，未实现」更正为「v1.2 已实现」，并补齐 `ishihara`/`hue-arrangement` 的 `[mode]` 动态路由段；`docs/SPEC.md` §5.3 与 `docs/PRD.md` 的 `TestResult` 注释将 `pathTracking`/`hueArrangement` 标注为已实现（v1.1 / v1.2）；`docs/API.md` 实现状态同步。
- 项目地址 `https://github.com/sutchan/ChromaCheck` 已在 README 与页脚正确引用。
- 版本单一来源同步至 `1.2.2`（`VERSION`、`package.json`、本文件）。

## [1.2.1] - 2026-09-05

### 文档
- 完善根目录 `.gitignore`：补齐 Next.js 标准忽略集（依赖、构建产物 `.next`/`.out`、类型检查缓存 `*.tsbuildinfo`/`next-env.d.ts`、调试日志、环境变量与密钥、测试覆盖率、托管平台 `.vercel`/`.turbo`/`.netlify`、编辑器/系统文件），并保留 `prototype/`、`docs/`、`.codebuddy/` 等应跟踪目录。
- 版本单一来源同步至 `1.2.1`（`VERSION`、`package.json`、本文件）。

## [1.2.0] - 2026-09-05

### 新增
- 色相排列检测模块（简化版 Farnsworth-Munsell D15）：新增 `/test/hue-arrangement/[mode]` 路由、`HueArrangementRunner` 与 `HueArrangementGrid` 组件（点击选中 + 点击交换，两端参考卡固定，初始排列确定性生成避免 SSR 闪烁）；移植原型 `CC.hueCards` 为 `lib/questions/hue-arrangement.ts`（D15 sRGB 色卡 + 种子打乱）；新增 `lib/hue-scoring.ts`（TES 相邻位置误差评分、偏差方向启发式、综合结果汇总）。
- `TestResult` 扩展可选 `hueArrangement` 字段；结果页新增色相排列摘要（TES、偏差方向、最终排列色条），结果总览统计位与历史标签按测试类型守卫渲染。
- PNG 导出报告为色相排列绘制最终排列色卡条；复制文本包含 TES 结果。
- 应用页脚新增 GitHub 仓库链接（`https://github.com/sutchan/ChromaCheck`）。

### 修复
- 应用页脚版本号由陈旧的 v1.0.0 同步为当前版本。

### 文档
- README 实现状态、功能清单、项目结构树与联系方式同步 v1.2.0；SPEC / DATA-SPEC / ARCHITECTURE / PRD / ROADMAP 实现状态声明同步（色相排列标注为 v1.2 已实现）。
- 版本单一来源同步至 `1.2.0`（`VERSION`、`package.json`、本文件）。

## [1.1.1] - 2026-09-04

### 文档
- 完善 `.github/` Community Health Files：新增 `CODE_OF_CONDUCT.md`、`SECURITY.md`、`SUPPORT.md`、`ISSUE_TEMPLATE/{bug_report,feature_request,config}.yml`、`PULL_REQUEST_TEMPLATE.md`，与既有 `CONTRIBUTING.md`、`workflows/ci.yml` 组成标准社区健康文件集合。
- `CONTRIBUTING.md` 行为准则段链接至 `CODE_OF_CONDUCT.md`。
- 版本单一来源同步至 `1.1.1`（`VERSION`、`package.json`、本文件）。

## [1.1.0] - 2026-09-04

### 新增
- 路径追踪检测模块（v1.1 首个功能）：新增 `/test/path-tracking/[mode]` 路由、`PathTrackingRunner` 与 `PathTrackingCanvas` 组件；移植原型 `renderPathField`/`standardPath` 为 `lib/ishihara.ts` 纯函数 `buildPathField`；新增 `lib/questions/path-tracking.ts` 题库（S 形/螺旋/之字形 3 题）与 `lib/path-scoring.ts`（重合度 IoU 评分 + 综合结果汇总）。
- `TestResult` 扩展可选 `pathTracking` 字段，`ishihara` 改为可选；结果页、摘要、导出报告与历史均按测试类型守卫渲染。
- 测试选择页新增「路径追踪」入口。

## [1.0.4] - 2026-09-04

### 文档
- 修复 `docs/SPEC.md` 内部版本引用脱节：§0 顶部注释「目标版本 v1.0.2」改为「当前版本 v1.0.4」；§8.2 版本单一来源处的「当前 `1.0.2`」「SPEC `v1.0.2`」同步为 `1.0.4`；底部版本声明 `v1.0.3`→`v1.0.4`。
- `docs/API.md`：概述补充「v1.0 为纯前端、无服务端 API，本节为 v1.1+ 规划」标注（与 PRIVACY 口径一致）；`AnalyticsEventRequest.testType` 移除未实现的 `advanced`（对齐 SPEC §5.5）。
- `docs/DATA-SPEC.md` §5 `TestResult` 对齐 SPEC §5.3 与 `lib/types.ts`：`testMode` 去 `advanced`，字段改为实际结构（`schema`/`version`/`createdAt`/`ishihara`/`analysis`/`confidenceNote`/`device`），路径追踪 / 色相排列标注为 v1.1 扩展；移除与代码不符的 `startTime`/`endTime`/`totalQuestions`/`ishiharaAssessment`/`overallAssessment` 旧字段。
- `docs/ARCHITECTURE.md` §1.1：API 路由条目标注「v1.1 规划，v1.0 为纯前端、无服务端 API 路由」。
- 版本单一来源同步至 `1.0.4`（`VERSION`、`package.json`、本文件）。

## [1.0.3] - 2026-09-04

### 文档
- 修复文档与 v1.0.2 实际代码脱节：重写 README 项目结构树为真实扁平结构（`lib/` 扁平模块 + `components/` 五域），删除未安装的 Prettier `npm run format` 引用。
- 同步 `docs/SPEC.md` 与代码：`§0` 移除「应用源码尚未编写 / npm 运行会失败」旧声明；`§5.3` 字段名 `mode`→`testMode` 并补全实字段；`§5.4` `AppSettings` 对齐代码（`theme` 仅 `light`/`dark` + `cvdSafe`，移除未实现的 `analyticsEnabled`/`system`）；`§5.5` `TestMode` 移除未实现的 `advanced`；`§8.4` 标注 CI 已建；`§9` 待建项改为已完成；底部版本 `v0.1.0`→`v1.0.3`。
- 版本单一来源同步至 `1.0.3`（`VERSION`、`package.json`、本文件）。

## [1.0.2] - 2026-09-04

### 修复
- 新增 `npm test` 脚本（委托 `tsc --noEmit` 类型检查作为正确性闸门），修复 CI 因缺失 test 脚本而失败。
- 更新 `.github/workflows/ci.yml` 过期注释（项目已是 Next.js 应用），并将 e2e 步骤改为内联跳过，避免 `npx playwright` 联网拉取。

## [1.0.1] - 2026-09-04

### 修复
- 消除首屏主题闪烁：根布局注入阻塞脚本，首屏渲染前预置 `data-theme` 与 `cvd-safe`，避免已保存深色 / 色觉安全模式的用户先闪浅色。
- 修正 `ThemeToggle` 语义化 id 误命名：`langBtn`→`cvdSafeBtn`、`settingsBtn`→`themeToggleBtn`。
- 修正 `lib/format.ts` 设备识别正则误抓 OS 版本号，改为按浏览器 token 提取真实版本。
- `TestRunner` 的「重新开始」补全重置 `reveal` 状态与单题计时起点 `qStartRef`。
- 补充站点图标 `app/icon.svg` 与 metadata 的 `icons`/`openGraph`/`twitter`，消除 favicon 与社交分享图 404。
- 为历史、科普、指引、隐私、模式选择、科普详情等页面根容器补齐语义化 `id`。

### 修正
- 文档治理收尾：更新 `docs/SPEC.md` §0 文档关系表，将 8 份分册状态由"待据本规范修订"更正为"已对齐 SPEC，生效"（此前已据 SPEC 完成修订）。
- 修复 README 贡献指南链接重复 `.github/` 路径（`.github/.github/` → `.github/`）。
- README 文档索引补充 `docs/SPEC.md`（权威总纲）与 `CHANGELOG.md` 条目。
- 版本单一来源同步至 `1.0.1`（`VERSION`、`package.json`、本文件）。

## [1.0.0] - 2026-09-04

### 新增
- 项目文档体系：`docs/` 下 PRD、技术架构、API、数据规范、部署、测试、贡献、隐私、路线图 9 份分册。
- 权威规范总纲 `docs/SPEC.md`：整合各分册与原型真实事实，并解决分册间字段/算法/范围冲突；确立其"单一事实来源"地位。
- 高保真静态原型 `prototype/`：石原氏点阵检测图生成、判读引擎、设计系统与组件库（纯 HTML/CSS/原生 JS，无构建依赖）。
- 缺失文件补全：`LICENSE`（MIT）、`.github/workflows/ci.yml`（CI 骨架，应用骨架未建前步骤安全跳过）。
- 版本单一来源：`VERSION` 与 `package.json.version`（当前 `1.0.0`）。

### 说明
- v1.0 应用已实现（Next.js 14 应用 + 高保真静态原型作为设计验证）；文档顶部"实现状态"均已更新为 v1.0 已实现。
- 原型文件头标记 `v0.1.0` 为原型内部迭代号，不随项目版本号同步刷写。
- 各文档头注释版本（v1.0.2）与 `VERSION` 的 `1.0.2` 一致。

[1.0.4]: https://github.com/ChromaCheck/ChromaCheck/releases/tag/v1.0.4
[1.0.3]: https://github.com/ChromaCheck/ChromaCheck/releases/tag/v1.0.3
[1.0.2]: https://github.com/ChromaCheck/ChromaCheck/releases/tag/v1.0.2
[1.0.1]: https://github.com/ChromaCheck/ChromaCheck/releases/tag/v1.0.1
[1.0.0]: https://github.com/ChromaCheck/ChromaCheck/releases/tag/v1.0.0
