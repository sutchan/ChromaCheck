# 已完成任务归档

> 来源：`./tasks.md`。已完成的条目从任务清单移入本文档，保留目标与实现摘要以便回溯。
> **最后更新：2026-12-10（全站 SEO / GEO 优化轮）**（当前版本 **v1.19.0**）：归档范围覆盖 T1–T6、C1–C9、R1/R2、审查遗留项 R3–R7（v1.11.1–v1.12.0）、R8 全量收口（§六）、v1.15.0 起见 §七、2026-11-27 两轮任务（§八 / §九）、2026-11-29 复核（§十一）、2026-11-30 提交与 CI 复核（§十二）、2026-11-30 v1.18.0 代码审查加固（§十三）、2026-12-07 v1.18.1 GitHub 页面 SEO / GEO（§十四）与 2026-12-10 v1.19.0 站点 SEO / GEO 重构（§十五）。未完成任务见 `./tasks.md`（当前仅 O-10 / O-11 两项 P3 阻塞远景）。

---

## 一、驾驶员场景色觉检测改进（T1–T6）

> 来源：2026-09-06 对 ChromaCheck v1.6.0 检测覆盖度评估；**已于 v1.7.0 完成（2026-09-06）**。

| 编号 | 任务 | 实现 | 验收 |
|------|------|------|------|
| T1 | 结果页「驾照辨色力参考」栏（P0） | `components/result/DriverCompliance.tsx` + `lib/license.ts` | 三类结果均显示正确参考文案与免责，可聚焦 |
| T2 | 信号灯辨识专项检测（P1） | `app/test/signal` + `lib/questions/signal.ts` + `lib/signal-scoring.ts` | 任务可完成，判读能区分「能 / 不能辨识三色信号」 |
| T3 | 色弱 vs 色盲语义澄清（P1） | `lib/scoring.ts` 判读文案 + `DriverCompliance` 说明 | 文案不再把「疑似色弱」等同于「不合格」 |
| T4 | 屏幕校准 / 环境光提示（P1） | `app/guide/page.tsx` 校准区块 | 指引页含校准提示与未校准免责 |
| T5 | 石原氏图版明度控制（P2） | `lib/ishihara.ts` 等亮度异色相 `PALETTE` | 模拟色觉下亮度差显著小于色相差 |
| T6 | 严肃场景隐藏趣味模块（P2） | `TestResult.scene` + `?scene=driver` + 结果页按场景隐藏 | 驾驶场景报告不含趣味称号 |

---

## 二、收敛待办（C3 / C4 / C6 / C7）

> **于 v1.7.9 完成（2026-10-13）**。

### C7 PWA 支持（原 P2 → 提升为 P0）

- 目标：离线可用、可安装到桌面。
- 实现：
  - `app/manifest.ts`：Web App Manifest（standalone、主题色、192/512/maskable 图标）。
  - `public/sw.js`：Service Worker，预缓存 `/`、`/guide`、`/test`、`/offline`；导航请求离线回退 `/offline`；静态资源 stale-while-revalidate。
  - `components/pwa/ServiceWorkerRegistrar.tsx`：仅生产环境注册，注册失败静默降级。
  - `public/icons/icon-192.png`、`icon-512.png`、`icon-maskable-512.png`：零依赖 PNG 编码脚本生成（品牌色底 + 三色叠加圆）。
  - `app/offline/page.tsx`：离线兜底页；根布局补 `appleWebApp` 配置。
- 验收：安装后可从桌面启动；断网时导航到已缓存页面或离线页。

### C4 儿童模式（原 P1 → 提升为 P0）

- 目标：图形识别替代数字题，适合 5–10 岁。
- 实现：
  - `lib/questions/child.ts`：10 题图形题库（含 2 道演示题），选项含「看不清 / 没有图形」，中英标签。
  - `lib/child-scoring.ts`：保守判读（错 0 正常 / 错 1–2 提示复查 / 错 ≥3 提示疑似），文案适配低龄。
  - `components/test/ChildPlate.tsx`：图形掩码点阵图（复用 `buildDots` + `PALETTE`）；`ChildShapeIcon.tsx` 图形图标。
  - `components/test/ChildRunner.tsx` / `ChildFlow.tsx`：答题流程（不显示对错）、判读、本地保存、跳转结果页。
  - `app/test/child/page.tsx` + 模式选择入口；`TestMode` 增加 `'child'`、`MODE_TEXT` 补「儿童版」、`TestResult.child` 与结果页 `ChildSummary`。
- 验收：儿童可仅凭图形完成 10 题；结果页显示答对题数与保守结论。

### C6 英文版 / i18n（原 P2 → 提升为 P1，本轮完成框架与核心页面）

- 目标：国际化第一步，界面文案双语化。
- 实现：`lib/i18n.ts` 中英字典（零第三方依赖）；`components/layout/LangProvider.tsx`（偏好存 `cc.lang.v1`，首屏中文避免 SSR 不一致）+ `LangToggle.tsx`；首页 `HomeContent`、模式选择 `TestSelectContent`、导航、儿童模式已双语。
- 边界：科普文章、历史 / 结果页部分区块与 FAQ 仍为中文，属后续迭代范围（已在 `./tasks.md` 标注）。

### C3 服务端匿名事件上报（P1）

- 目标：补齐规划中的服务端匿名事件上报。
- 实现：`app/api/analytics/event` 路由（事件名白名单、请求体 1KB 上限，仅保留事件名 / 测试类型 / 时长 / 结果摘要；不落库、不记录 IP 与 UA）；`lib/analytics.ts` 新增 `reportServerEvent()`。
- 隐私边界：仍不上传答题记录、判读结果与任何身份信息；口径同步至 `./PRIVACY.md`。

> **现状注记**：上述第一方上报实现已于 v1.9.0 由 §五 R1 全量移除，当前仓库不存在任何服务端上报通道，仅保留 GA4 匿名访问统计（见 ./PRIVACY.md）。本节保留为历史归档记录。

---

## 三、本地优先替代（C1 / C2 / C5 / C8，v1.8.0）

> 经 2026-10-14 产品决策：C1 / C2 / C5 / C8 采用「本地优先替代」方案，在纯前端落地，不引入服务端、不收集 PII，符合项目隐私定位。原「服务端账号 + 数据库」形态留作未来云账号模式的待办。

### C1 本地多档案（原 P0 → P2，本地优先替代）
- 目标：以本地档案替代云端账号，支持多成员 / 家庭共用同一设备。
- 实现：
  - `lib/profile.ts`：档案模型（昵称 / 头像 emoji / 关系标签），`localStorage` 存储（`cc.profiles.v1`）+ 当前档案（`cc.activeProfile.v1`）+ CRUD 与默认档案「本人」。
  - `components/history/ProfileSwitcher.tsx`：档案切换下拉 + 管理面板（新增 / 重命名 / 删除 / 设为当前）。
  - `lib/types.ts` 新增 `Profile`，`TestResult.profileId?`；`lib/storage.ts` 的 `saveResult` 自动把结果归属当前档案。
  - 历史页按档案筛选（含「全部档案」视图）。
- 验收：可建立多个档案、切换当前档案、结果自动归属；默认「本人」档案容纳旧记录。

### C2 历史导出 / 导入（原 P0 → P2，本地优先替代）
- 目标：跨设备备份与迁移（本地优先等效「云同步」）。
- 实现：`lib/export-import.ts` 导出 JSON 包（档案 + 结果），导入按 id 合并（档案冲突保留本地、结果冲突保留较新 createdAt）。
- 验收：导出文件可下载；导入可合并到另一设备 / 浏览器，重复导入不丢数据。

### C5 批量检测（原 P1 → P2，本地优先替代）
- 目标：面向学校 / 企业的批量筛查与汇总。
- 实现：`app/test/batch/page.tsx` 录入多名被测者（每行一姓名）→ 自动建档案 → 逐人标准检测 → 完成态追踪 → 汇总 CSV 导出（按档案分组，含 BOM 兼容 Excel）；检测选择页新增入口。
- 验收：批量名单生成档案；逐人测试后汇总表可导出，含姓名 / 关系 / 结论 / 类型 / 置信度 / 模式 / 时间。

### C8 家庭共享（原 P2，本地优先替代）
- 目标：家庭成员结果共享与查看。
- 实现：依托 C1 本地多档案 + C2 历史导出 / 导入；单成员结果可导出 / 导入。
- 验收：家庭成员各自档案独立，结果互不混淆；可通过导出 / 导入在家庭设备间共享。

---

## 四、i18n 覆盖补齐（C9，v1.9.0）

> 2026-10-15：C6 边界记录但**未登记到 `./tasks.md`** 的遗留范围（科普 / 历史 / 结果 / FAQ 仍为中文），由 v1.9.0 i18n 重构完成，现归档。

### C9 i18n 覆盖补齐（P2，2026-10-15 补录 → v1.9.0 完成）
- 目标：双语覆盖扩展到历史页、结果页、科普列表 / 正文、FAQ、隐私、指引、离线页。
- 实现：`lib/i18n.ts` → `lib/i18n/` 模块（`dict.ts` / `zh-core|zh-ui|zh-result` / `en-core|en-ui|en-result` / `t.ts` / `lang.ts`）；`uiText` 与各 scoring 模块接入 `lang` 参数；40 个客户端组件接入 `useLang()`；中英词条对称（ui 77 / result 18 / learn 10 组）。
- 验收：切换中英文后历史 / 结果 / 科普 / FAQ / 隐私 / 指引页文案同步切换；判读逻辑不随语言变化，语言偏好存 `cc.lang.v1`。

---

## 五、安全与审查遗留收口（R1 / R2，v1.9.0）

> 2026-10-15（实际随 v1.9.0 安全提交 `5030859` 落地）：代码库全面审查遗留项 R1 / R2 由并行会话在该安全提交中收口，现登记归档。

### R1 移除死代码事件上报（P0）
- 问题：`reportServerEvent()` 全仓库 0 调用、`app/api/analytics/event` 路由空转，但隐私页已披露该上报行为 → 实现与文案矛盾。
- 处理：移除 `reportServerEvent`、`/api/analytics/event` 路由与 `lib/analytics.ts` 相关逻辑；隐私文档同步去除「第一方匿名事件上报」口径，仅保留 GA4（生产环境）。
- 验收：仓库无服务端事件上报代码；隐私页口径与实现一致。

### R2 加固安全响应头（P0）
- 问题：CSP `frame-ancestors *` 允许任意站点 iframe 嵌入（点击劫持风险）。
- 处理：`next.config.mjs` 将 `frame-ancestors` 收紧为 `'self'`；`script-src` 仍含 `'unsafe-inline'`（Next.js 内联脚本运行所需，属已知约束）。
- 验收：`frame-ancestors 'self'`，消除跨站嵌入风险。

---

## 六、代码审查遗留项收口（R3–R7，v1.11.1–v1.12.0）

> 2026-10-15 全面审查遗留项 R3–R7 的收口实现，现登记归档（R8 部分完成，见末段）。

### R3 超 200 行拆分（v1.11.1–v1.11.2）
- `components/test/PathTrackingCanvas.tsx`（247）抽离 `pathCanvas.types.ts` / `pathCanvas.render.ts` / `pathCanvas.coords.ts` / `pathCanvas.keymap.ts`（键盘通道），降至 146 行。
- `components/layout/SettingsDialog.tsx`（236）抽离 `SettingsSwitchRow.tsx` 与 `settingsControls.ts`。
- i18n 字典 `zh-ui.ts`(271)/`en-ui.ts`(273) 按语义块拆为 `*.flow`/`*.result`/`*.guide` 子模块；并修复 vitest 误将 `zh-ui.test.ts` 当测试文件的问题（更名为 `*.flow.ts`）。

### R6 构建可复现（v1.11.2）
- 生成 `package-lock.json`（8072 行），`vitest` 与 `@vitest/coverage-v8` 钉死 `2.1.9`；CI 是否切回 `npm ci` 待决策（未改 CI）。

### R7 SEO metadata 补齐（v1.11.2）
- `app/test/batch/page.tsx` 新增 `layout.tsx` 提供标题/描述/canonical/OG（`robots: noindex`）；`app/not-found.tsx` 改为服务端壳，UI 移至 `components/NotFoundClient.tsx` 并补 `noindex`。

### R4 无障碍走查（v1.12.0）
- `IshiharaPlate` 的 `<canvas>` 加 `role="img"` + 类型化 `aria-label`（不剧透答案）；`AnswerReview` 表格 `<th>` 加 `scope="col"`、表加 `aria-label`；`Numpad` 加 `role="group"` + `aria-label`；`ChildPlate`/`SignalRunner` 经核验已具备。

### R5 测试覆盖率收窄（v1.12.0）
- 新增 6 模块单测：`child-scoring` / `format` / `scoring-text` / `path-field` / `ishihara` / `sharecard`(computeRadar)，套件由 73 → 97 例。
- 限制：vitest 为 node 环境，`sharecard`(`drawShareCard`)/`report-canvas`(`drawReport`) 的 Canvas 绘制依赖 DOM 不可单测；80% 覆盖率门禁未硬性达成，列为后续。

### R8 反模式（✅ 全量完成，v1.12.0 + v1.13.4）
- ✅ v1.12.0：将 `TestRunner` 与 `AdvancedRunner` 重复的 mounted 水合守卫 + 进度恢复逻辑提取为共享 hook `components/test/useResumeProgress.ts`。
- ✅ v1.13.4（R8a）：`app/history/page.tsx`（16 处内联 style 清零）与 `app/history/error.tsx` 收敛至 `globals.css` 语义类（`.history-*` / `.btn-sm` / `.hidden-input`），沿 `.faq-*` 页面级样式先例。
- ✅ v1.13.4（R8b）：`TestRunner` 改为复用 `IshiharaFlow`（`key=runKey` 重挂载保留「重新开始」语义，`IshiharaFlow` 新增可选 `id` prop），消除近乎逐行重复的答题流程 JSX；原「result props 透传 6+ 层」经 2026-11-06 复核已过时（现行经 Context 与 2–3 层回调，无深透传），销项。

---

## 七、v1.15.0–v1.16.0（2026-11-07）

### v1.15.0 三语国际化（提交 dad7953）
- 新增繁体（台湾）字典 `lib/i18n/tw-*.ts` 七组（OpenCC s2twp 转换生成并复核）；`Lang` 扩展 `zh | zh-TW | en`，`htmlLang()` 映射 BCP 47，语言偏好恢复兼容三语；SPEC 新增 §8.5 语言优先级规范（默认简体中文 > 繁体中文 > 英语）。

### v1.15.1 判读类型退化输出收敛（提交 dc363d9，审查报告 P0-1 代码部分）
- `lib/scoring.ts`：无转换/分类题命中时 `type` 输出 `null`（未分型），不再恒输出 deutan 系；`lib/license.ts` 未分型盲级映射「无法确认」（`license.untypedBlind*` 三语文案）；`analysis.abnormal` / `faq.a2` / `feat.dims.text` 三语对齐题库实况。

### v1.16.0 GitHub Releases 自动发布（提交 5e4e6da）
- CI workflow 新增 `release` job：push main 全绿后自动创建 `v{VERSION}` tag 与 GitHub Release（幂等，notes 提取 CHANGELOG）；SPEC 新增 §8.6 发布流程规范，DEPLOYMENT 新增 §9 版本发布章节。

---

## 八、2026-11-27 本轮任务完成归档（v1.17.3）

> 来源：`./tasks.md`。以下条目已达验收标准，按「保留完整信息」要求连同问题背景、实现与验收证据一并迁移归档。

### O-02 语言恢复时 `html lang` 同步（P0，已完成）
- **问题背景**：`app/layout.tsx` 初始硬编码 `lang="zh-CN"`；`LangProvider.tsx` 挂载后从 `cc.lang.v1` 恢复语言时未改写 `<html lang>`，仅主动 `setLang()` 才更新，繁中 / 英文用户首屏语义标记错误（WCAG 3.1.1）。
- **实现**：抽出 `lib/i18n/html-lang.ts` 的 `applyHtmlLang(lang, target?)`（调用 `htmlLang()` 写入 `document.documentElement.lang`）；`LangProvider` 挂载恢复与 `setLang()` 两条路径统一调用；新增 `lib/i18n/html-lang.test.ts` 断言 `zh→zh-CN`、`zh-TW→zh-TW`、`en→en` 与无 document 兜底。
- **验收**：`tsc` / ESLint / Vitest 全绿（111 例，含本项 4 例）；预期效果为三语 `html lang` 正确率 100%。

### V-01 OpenAPI 规范机器校验（P2，已完成）
- **背景**：`docs/openapi.yaml` 为手写 OpenAPI 3.1 规范，原无机器校验。
- **实现**：新增零依赖脚本 `scripts/check-openapi.mjs`，校验 OpenAPI 版本、paths 与 `app/**/route.ts` 双向对齐、每操作的 `operationId` / `responses` / `x-implementation.file` 存在性；`package.json` 增加 `check:openapi`，CI 增加同名步骤。
- **验收**：实跑通过（2 个路径与代码一致，0 错误）。

### V-02 文档链接与版本展示位一致性（P1，已完成）
- **背景**：新增 5 份分册并统一任务清单路径后，需确认交叉引用与版本展示位一致。
- **实现**：新增 `scripts/check-docs.mjs`，扫描 `README.md` + `docs/**/*.md` 的相对链接、当前版本展示位（跳过 CHANGELOG 与归档文档的历史版本），并校验 `.env.example` 覆盖代码读取的 `NEXT_PUBLIC_*`；结果写入 `reports/docs-check.json`；`package.json` 增加 `check:docs`，CI 增加同名步骤。
- **验收**：实跑通过（16 文件 / 90 链接 / 10 版本展示位 / 环境变量齐全，0 错误）。

### V-07 CI 安装命令决策（P2，已完成）
- **背景**：`tasks-done.md` §五 R6 留存「CI 是否切回 `npm ci` 待决策」。
- **决策**：切回 `npm ci`。依据：`package-lock.json` 已提交且当前与 `package.json` 一致；esbuild 安装脚本已由 `package.json.allowScripts` 批准，跨环境可复现性优于 `npm install`。
- **实现**：`.github/workflows/ci.yml` 的 `Install dependencies` 改为 `npm ci`；`Dockerfile` deps 阶段同步使用 `npm ci`。

### O-06 官方 Dockerfile 与 Compose 模板（P2，已完成）
- **背景**：仓库无 Dockerfile，README / DEPLOYMENT 要求用户自建。
- **实现**：新增多阶段 `Dockerfile`（`node:22-alpine`、`npm ci`、Next standalone 运行、非 root 用户）与 `docker-compose.yml`（端口映射、健康检查）；`docs/DEPLOYMENT.md` 由「需自建」改为「仓库已提供」。
- **验收**：文件与文档一致；Docker 构建冒烟受本机环境限制，留待 CI / 运维验证。

### O-07 结果容量提示与归档（P2，已完成）
- **背景**：结果上限 30 条静默覆盖最早记录、写入失败静默降级，用户无感知。
- **实现**：`lib/storage.ts` 导出 `RESULT_LIMIT` 与 `consumeWriteFailure()`，`safeSet` 失败时记录键；历史页 `#history-capacity` 显示「N/30」，达上限追加导出 JSON 建议；写入失败经现有 `Callout` 非阻断提示；zh / zh-TW / en 三语字典补 `history.capacity` / `history.capacityFull` / `history.writeFailed`。
- **验收**：`tsc` / ESLint / Vitest 全绿（storage 13 例）；界面验收待人工确认。

### O-08 `.env.example` 补齐站点验证变量（P2，已完成）
- **背景**：`app/layout.tsx` 读取两个站点验证变量但未进 `.env.example`。
- **实现**：`.env.example` 增加 `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` 与 `NEXT_PUBLIC_BING_SITE_VERIFICATION`；`scripts/check-docs.mjs` 增加代码读取变量与示例文件的静态比对，CI 通过 `check:docs` 覆盖。
- **验收**：实跑通过（环境变量漏配 0）。

---

## 九、v1.17.6 代码与验证收口（2026-11-27）

> 来源：`./tasks.md`。以下条目按用户决策完成并迁移归档，保留问题背景、实现与验收证据；当前未完成任务仅见 `./tasks.md`。

### O-01 Next.js 16 迁移与 `npm audit` 收敛（P0，已完成）
- **问题背景**：Next 14.x 在 `npm audit --omit=dev --audit-level=critical` 下被判 critical；用户明确要求迁移 Next 16 并完成回归，不接受 Next 14 审计告警例外。
- **实现**：`next` / `eslint-config-next` 升至 `16.4.6`，React / React DOM 升至 `19.3.1`，TypeScript `5.7.3`、ESLint `9.39.5`；新增 `eslint.config.mjs` 并改用 `eslint .`；动态路由 `app/test/ishihara/[mode]/page.tsx`、`app/test/path-tracking/[mode]/page.tsx`、`app/test/hue-arrangement/[mode]/page.tsx`、`app/learn/[slug]/page.tsx` 改为 `await params`；根布局补 `data-scroll-behavior="smooth"` 消除 Next 16 过渡警告。
- **验收**：`npm audit --omit=dev --audit-level=critical --json` 结果 `critical: 0`；`npm run lint` / `npm run type-check` / `npm test` / `npm run test:coverage` / `npm run build` 通过；生产冒烟确认 CSP、`X-Frame-Options: SAMEORIGIN`、`X-Content-Type-Options: nosniff`、`Referrer-Policy: strict-origin-when-cross-origin`、`Permissions-Policy: camera=(), microphone=(), geolocation=()` 与页脚 10 位 build 号。

### O-03 首页 CTA 与主链路 E2E（P1，已完成）
- **问题背景**：首页主 CTA 与 E2E 断言路由不一致；用户决策为首页先进入 `/guide`，再由指引页进入 `/test`。
- **实现**：`components/home/HomeContent.tsx` 的主 CTA 改为 `/guide`，`components/guide/GuideContent.tsx` 的 CTA 指向 `/test`；新增语义 id `#home-start-cta`、`#guide-start-cta`、`#mode-quick-link`；`e2e/main-flow.spec.ts` 按真实状态推进演示题反馈、章末过渡和正式答题，并对客户端导航冷启动抖动做受限重试、收集页面异常；`playwright.config.ts` 使用独立 `.tmp/e2e-results/<runId>` 输出目录。
- **验收**：本地连续三次 `npm run e2e -- --retries=0` 全通过（2/2），主流程耗时 45.8s / 45.9s / 37.3s，语言切换 `html lang` 回归通过，页面异常收集为空；CI 连续三次为外部触发验证项，不列入本轮未完成任务。覆盖率基线为 17 文件 / 116 例，lines/statements 89.53%、branches 84.3%、functions 87.64%（v1.17.8 增至 122 例，实测 84.67% / 82.52% / 87.09%，见 §十一）。

### O-05 内容型文案三语覆盖（P2，已完成）
- **问题背景**：科普、隐私、儿童图形、信号灯与趣味文案仅有简 / 英，繁体环境回退简体，违反三语词条齐全目标。
- **实现**：新增 `scripts/generate-tw-content.mjs` 与 `npm run i18n:tw`，用 `opencc-js` 的 `cn→twp` 生成 `zh-TW` 字段；补齐 `lib/fun.ts`、`lib/learn-data.ts`、`lib/privacy-data.ts`（含 `lib/privacy-data.tw.ts`）、`lib/questions/signal.ts`、`lib/questions/child.ts` 的 `SHAPE_LABEL_TW`，并更新对应渲染器；SSR metadata 保持简中。
- **验收**：新增 `lib/content-tw.test.ts` 覆盖繁体字段；`npm test` / `npm run type-check` 全绿，内容型文案三语齐全。

### O-09 规范域名收敛（P2，已完成）
- **问题背景**：`chromacheck.app`、`chroma.ewuse.com` 与规范域名并存，SEO / metadata 口径不一致；用户确认 `chroma.appti.cn` 为唯一规范域名。
- **实现**：`lib/site.ts` 的 `SITE_URL` 改为 `https://chroma.appti.cn`；`next.config.mjs` 增加旧域名重定向；metadata、sitemap、README、FAQ、OpenAPI 与项目文档同步。
- **验收**：生产冒烟中旧域名 Host 请求均返回 `308` 至 `https://chroma.appti.cn/guide`；`npm run check:docs` / `npm run check:openapi` 通过。

### V-03 `allowScripts` 跨环境生效（P2，已完成）
- **问题背景**：`allowScripts` 是否只在当前安装环境生效需实证。
- **实现 / 验证**：在全新目录 `.tmp/allow-scripts-check` 仅复制 `package.json` + `package-lock.json`，执行 `npm ci --no-audit --no-fund && npm install-scripts ls`，输出 `No packages with unreviewed install scripts.`，确认批准状态由锁文件随仓库迁移。

### V-04 Next 16 与 CSP / standalone 兼容性（P2，已完成）
- **问题背景**：升级 major 后需确认安全响应头、生产构建与页脚 build 号未退化。
- **实现 / 验证**：`next build` 成功生成 29 个静态页；`next start -p 3100` 生产冒烟确认 V-01 列出的安全响应头、`V1.17.6· build 2611271544` 页脚格式与旧域名 `308` 重定向均符合预期。

### V-06 PWA 离线缓存覆盖（P2，已完成）
- **问题背景**：需确认 Service Worker 预缓存路由与离线兜底可用。
- **实现 / 验证**：使用 `.tmp/offline-check.mjs` 检查缓存清单包含 `/`、`/guide`、`/offline`、`/test`；断网后 `/guide` 仍可见，离线兜底页正常渲染。

### O-04 弃用依赖与 `npm_config_cache_dir` 告警（P3，外部依赖归档）
- **背景**：`allowScripts` 已批准 esbuild；剩余为传递依赖弃用告警与部署平台的 `npm_config_cache_dir` 配置。
- **处理**：仓库侧可配置项已完成，平台侧需将 `npm_config_cache_dir` 改名为 `NPM_CONFIG_CACHE`；用户决策按外部依赖归档，不在本轮代码任务内。

### V-05 判读结果真机可读性（P3，外部依赖归档）
- **背景**：需在真机、不同色觉类型与专业仪器条件下验证 10 份样本的可读性。
- **处理**：用户决策归档为外部医学验证依赖，不在本轮代码任务内；现行文档不得据此宣称医学确定性。

---

## 十、附注：v1.8.1 对抗式审查整改（2026-10-14）

> 非任务清单条目，为 v1.8.1 发布后的审查整改：色相排列判读修正（D-15 不再输出不可达的 protan）、路径追踪重合度算法更名 `pathF1`（实为 F1 非 IoU）并按弧长等距重采样、结果结构 `version` 对齐 1.8.1、隐私政策如实披露当时的第一方上报与 GA4（v1.9.0 后第一方上报已移除） 及未成年人条款、结果文案去除虚假医学确定感。详见 `CHANGELOG.md` §1.8.1。

---

## 十一、2026-11-29 任务治理与全库复核（v1.17.8）

> 本轮为任务文档治理与项目审查，不新增版本；代码基线 v1.17.8（HEAD `14dd312`），工作区改动仅限文档、注释与元数据，无产品代码变更。

### 11.1 任务文档治理结论
- **迁移动作**：逐条核对 `tasks.md` 与本文档（§一–§九）后确认，O-01 ~ O-09、V-01 ~ V-07 全部已在本文档归档，任务清单中**没有已完成条目残留**，故本轮无条目迁移；`tasks.md` 仅保留 O-10 / O-11。
- **重复文档核实**：`docs/TASKS.md` 与 `docs/tasks.md` 为同一文件（仅大小写写法不同，3558 字节时期一致），不存在第二份任务清单，未做删除。
- **任务引用类口径修正（4 处文件、7 处文本；其余审查整改见 11.6）**：
  1. `SPEC.md §9`：实现状态指针段改为「截至 2026-11-29 仅 O-10 / O-11 保留开放，O-01~O-09 与 V-01~V-07 已完成归档」。
  2. `ROADMAP.md` O-07：状态改为已落地并归档（§八），界面观感纳入人工检查清单，不再作为代码待办。
  3. `ROADMAP.md` O-08：改为已完成——`scripts/check-docs.mjs` 比对 `NEXT_PUBLIC_*` 与 `.env.example`，随 `npm run check:docs` 进 CI。
  4. `DEPLOYMENT.md §5`：两处「CI 静态检查属 O-08 未完成部分」改为「由 `npm run check:docs` 覆盖，O-08 已完成」。
  5. `TESTING.md` 头部：覆盖率改写为本轮实测值；组件测试「规划中，未落地」改为「当前限制：未落地（按 SPEC §9 登记为非待办限制，不另立清单）」。

### 11.2 v1.17.8 代码修复补记（此前未单独归档）
- **判读口径**：石原氏错误率只按已作答题目统计；严重度按作答错误率计算；路径追踪与进阶联合两轴均无命中时返回 `type = null`；空标准路径不再产生 NaN。
- **数据安全**：导入包逐字段白名单校验，拒绝 null 元素、非数组档案与 `__proto__` / `constructor` / `prototype` 等原型污染键；CSV 导出对以 `= + - @` 开头的值加单引号前缀，防公式注入。
- **路由与交互**：Next 16 `searchParams` 改为 `await`；`?scene=driver` 从指引页经模式选择、石原氏 / 进阶贯通至结果页。
- **稳定性与可访问性**：IshiharaPlate 动画帧、SignalRunner / ReportActions 定时器补卸载清理；HomeFaq 的 FAQPage JSON-LD 恒为简体；译文不再充当 React key；页面壳与内容组件重复 DOM id 改为 `*-content`，主要容器补 kebab-case id。
- **回归**：新增 6 例（导入校验、CSV 注入、未答题口径、两轴未分型 ×2 等），基线升至 17 文件 / 122 例；README 技术栈徽章 Next 14 → 16。

### 11.3 本轮验收基线（2026-11-29 实测）
| 项 | 命令 | 结果 |
|----|------|------|
| 类型检查 | `npm run type-check` | 通过（0 错误） |
| 静态检查 | `npm run lint` | 通过（0 错误、0 告警） |
| 单元测试 | `npm test` | 17 文件 / 122 例全部通过 |
| 覆盖率 | `npm run test:coverage` | lines 84.67%、branches 82.52%、functions 87.09%，≥80% 门禁达标 |
| 生产构建 | `npm run build` | 成功，29 个路由（含 6 篇 SSG 学习文章、动态测试与结果页） |
| 文档校验 | `npm run check:docs` | 通过：16 文件 / 100 链接 / 14 版本展示位 |
| OpenAPI 校验 | `npm run check:openapi` | 通过：2 个路径与实现一致 |

### 11.4 环境限制（非仓库缺陷，不登记为任务）
- `npm audit --omit=dev --audit-level=critical` 在本机失败：当前 registry 为 `registry.npmmirror.com`，不实现 `/-/npm/v1/security/audits/quick`，返回 `[NOT_IMPLEMENTED]`。生产依赖审计以 CI / 平台侧结果为准。
- Playwright 1.65.1 需要 `chromium_headless_shell-1255`，本机缓存最初仅有 `chromium-1194/1254`，导致首轮 E2E 两例 `Executable doesn't exist`；已重新安装该浏览器后复跑（结论见 11.5）。

### 11.5 端到端测试结论（主链路 + 语言回归）
- 补齐 `chromium_headless_shell-1255` 后首次复跑：语言切换用例通过，主链路在 `/test` 点击「快速版」后 URL 停在 `/test`；服务端日志显示 `GET /test/ishihara/quick 200` 已返回，判断为 dev 模式冷编译 / hydration 期间首次点击被吞（用例注释已记录该已知现象），非功能缺陷。
- 再次复跑（同环境、Turbopack 缓存已热）：**2 例全部通过**，主链路 40.2s、语言切换 3.5s，整体 2.2m（含 webServer 编译）。
- 结论：本地 E2E 通过；CI 使用同一 `playwright.config.ts`（`npm run dev -- -p 3101` + `npm run e2e`）。若后续 CI 再现冷启动吞点击，建议在 `clickAndWaitForUrl` 首次失败后先 `page.reload()` 再重试，或将 webServer 改为 `build` + `start` 以消除按需编译时序（属测试健壮性优化，不单独立任务，观察后再定）。

### 11.6 全库审查发现与整改（2026-11-29）
| 级别 | 发现 | 处理 |
|------|------|------|
| P1 | `README.md`、`DEPLOYMENT.md`、`TROUBLESHOOTING.md` 均写 Node「最低 ≥ 18.17」，而 `next` 包 `engines` 为 `>=20.9.0`，属会误导部署的事实错误 | 三处统一改为「Next.js 16 最低 ≥ 20.9」；`package.json` 补 `engines.node = ">=20.9.0"` |
| P2 | `ARCHITECTURE.md` §7 / §11 与 `SPEC.md` §3 仍用 v1.17.6 时期覆盖率（89.53% / 84.3% / 87.64%）描述现状 | 改为 2026-11-29 实测 84.67% / 82.52% / 87.09%；`ROADMAP.md` O-03 的历史数字加时点标注 |
| P2 | `README.md` 写 `playwright.config.ts` baseURL 为 3000，实际为 3101 | 改为 3101 |
| P2 | `.github/workflows/ci.yml` 头部注释仍称项目为「Next.js 14 应用」 | 改为 Next.js 16.4.6 / React 19（O-01 于 v1.17.6 完成迁移） |
| P2 | `next.config.mjs` 注释写「旧域名 301」与「v1.14.0」，与 `permanent: true`（308）及当前版本不符 | 注释改为 308 与 v1.17.8 |
| P2 | `package.json` 缺 `license` 字段，仓库根已有 MIT `LICENSE`，GitHub 侧许可展示不一致 | 补 `"license": "MIT"` |
| P3（建议，未实施） | CI 未执行 `npm audit`；无 dependabot 配置；E2E 在 dev 冷启动时可能吞首次点击 | 记录于此，待用户决定后另行登记为任务 |
| — | `app/` 与 `components/` 未发现未登记的 `TODO` / `FIXME`；`npm ls --depth=0` 无 extraneous / missing / invalid | 无需处理 |

**审查总结**：未发现 P0 级缺陷；P1 均为文档与元数据事实偏差（已修），代码侧 `lint` / `type-check` / 122 例单测 / 覆盖率门禁 / 生产构建（29 路由） / 文档与 OpenAPI 校验 / E2E（2/2）全部通过。判读能力边界（未分型、非医学诊断）在 README、SPEC 与结果页保持一致的披露口径。

---

## 十二、2026-11-30 提交与 CI 复核（v1.17.8）

> 本轮仅做复核，无条目迁移——`tasks.md` 中已无已完成项（O-10 / O-11 仍阻塞）。证据承接 §十一。

- **提交与推送**：`335e422 docs: 刷新任务文档并修正审查发现的过期口径`（12 文件，+111 / −33），已推送 `origin/main`（`14dd312..335e422`）；工作区干净，与远程同步（0 ahead / 0 behind）。
- **云端 CI**：GitHub Actions `CI` run 63（`335e422`）completed / **success**（lint、type-check、单测、覆盖率、构建、文档与 OpenAPI 校验、E2E 全绿）；`release` job 未触发，未新增 tag / Release，版本仍为 v1.17.8。
- **任务复核**：O-10（云账号与跨设备同步）与 O-11（AI 辅助判读与开放 API）均为 P3、前置条件未满足，本轮无可实施项，维持阻塞；未新增任务。
- **验收口径**：本地结果仍为 2026-11-29 实测（§11.3），本轮新增证据仅为 CI run 63 全绿。

## 十三、2026-11-30 v1.18.0 代码审查与加固

> 本轮为全仓代码审查 / 重构交付，未从 `tasks.md` 迁入条目；`tasks.md` 仍仅保留 O-10 / O-11（P3 阻塞）。

### 13.1 修复与安全问题

- **判读维度分口径**：`lib/scoring.ts` 维度分原用 `wrong / total`，与 `wrongRate` / severity 的 `answeredWrong / answered` 口径不一致，导致「20 题只答 10 题且全对」时维度虚高到 65。统一为 `answeredWrong / max(answered,1)`，删除冗余 `wrong`；`hiddenRight` 更名为 `hiddenRead`。
- **题型与结果错位**：`lib/path-scoring.ts` / `lib/advanced-scoring.ts` 按数组顺序配对题目，题库顺序与结果顺序不一致时会串题误判类型；改为按 `questionId` 查找题目。
- **本地存储与导入校验**：新增 `lib/result-validation.ts`（TestResult / 档案结构白名单 + 稳定排序），`storage.ts` 的 `listResults` / `saveAllResults` 与 `export-import.ts` 的 `parseImport` 共用；设置项改为逐字段白名单（`theme` 仅 dark/light、`cvdSafe` 仅 true、`funMode` 仅 false 才关），脏值不再进入 DOM。
- **档案数组容错**：`lib/profile.ts` 的 `listProfiles` 过滤 null / 缺字段元素，单个脏条目不再导致整份档案回退默认；`uid()` 优先 `crypto.randomUUID`。
- **分享卡**：脚注 `canvas.stability` 模板漏传 `{m}` 导致生成图出现字面占位符，补 `testMode`；顶部点阵由左上移至右上，避免遮挡品牌行；雷达标题 / 圆心 / 半径与三轴条固定锚点重排，`wrapText` 增加 `maxLines` 截断。
- **无效断点恢复**：`PathTrackingRunner` / `HueArrangementRunner` 仅恢复 `startedAt`、不恢复进度，重做全部题却沿用旧开始时间导致 `durationMs` 虚高；移除（石原氏 `TestRunner` 保留断点续测）。
- **安全**：`Footer.tsx` 外链补 `rel="noopener noreferrer"`；确认生产代码 `dangerouslySetInnerHTML` 仅用于 JSON-LD 与主题内联脚本且经 `safeJson()` 转义。

### 13.2 规范对齐与拆分

- **语义化 id**：`cvd-simulator` / `cvd-option-*`、`numpad` / `numpad-key-*` / `numpad-clear` / `numpad-back`、`test-progress` / `test-progress-bar`、`export-png-btn` / `print-pdf-btn` / `copy-report-btn` / `share-card-btn`（原 `shareCardBtn`）/ `retest-link` / `view-history-link`；原型 `route-select`（原 `routeSel`）同步。
- **文件拆分**：全仓 164 个 ts/tsx/mjs/js 文件 0 个 >200 行；`lib/export-import.ts` 拆出 `result-validation.ts` 后约 170 行。
- **性能**：`IshiharaPlate` 增加模块级点阵 / 遮罩缓存（容量 12），切换 cvd 视角不再重复重建 1600 点与 `getImageData`。

### 13.3 验证与版本

- `npm run lint` / `type-check` / `build`（29 路由）/ `check:docs` / `check:openapi` 全绿；`npm test` 17 文件 **128 例**（新增 6 例）全通过；覆盖率 lines 84.21% / branches 84.76% / functions 86.45%；`npm run e2e -- --retries=0` 2/2 通过（主链路 29.8s、语言切换 2.3s）。
- 分享卡用临时 Playwright 脚本构造 localStorage 结果、访问 `/result/smoke-share` 实际导出 PNG 复核：雷达、三轴条、页脚无重叠，占位符已消除。注意 dev server 需用 `localhost` 访问，`127.0.0.1` 会被 Next 跨源策略拦截导致客户端不 hydrate。
- 版本按 SPEC §8.2 取 **1.18.0**（minor：新增语义 id 与修复，无破坏性），同步 `VERSION` / `package.json` / `package-lock.json` / CHANGELOG 新节 / README 徽章 / 14 份文档版本位；仅修改过的源码文件头注释 bump。
- 提交 `874db06 fix: 修复判读与存储校验并补齐语义化 id（v1.18.0）`（46 文件，+466 / −239），已推送 `origin/main`（`335e422..874db06`）；GitHub Actions `CI` run 46286448118 结论 **success**；`release` job 未触发，未新增 tag / Release。

## 十四、2026-12-07 v1.18.1 GitHub 页面 SEO / GEO 优化

> 本轮任务来自 `tasks.md` G-01 ~ G-08，全部完成后整体归档；`tasks.md` 已移除已完成条目，仅保留 O-10 / O-11 两项 P3 阻塞远景。

### 14.1 仓库元信息与社交预览

- **Description**：由 53 字纯中文改为 204 字中英双语，覆盖「在线色觉 / 色盲 / 色弱 / 石原氏 / 路径追踪 / D-15 / 免费开源 / 无需注册 / 本地数据」与 `color blindness test`、`color vision deficiency screening`、`Ishihara` 等英文检索词；首次 PowerShell PATCH 出现中文乱码，改用 Node UTF-8 JSON 重写并回读确认。
- **Homepage**：由不可解析的 `https://chroma.ewuse.com` 改为站点 canonical `https://chroma.appti.cn`（实测 HTTP 200，与 `lib/site.ts` 的 `SITE_URL` 一致）。
- **Topics**：由 10 个扩展到 20 个，新增 `color-blindness`、`color-vision-deficiency`、`deuteranopia`、`tritanopia`、`vision-screening`、`color-blindness-test`、`d15`、`ishihara-test`、`privacy-first`、`nextjs` 等。
- **社交预览**：新增 `docs/social/github-preview.html`（1280×640 深色品牌卡），用 Playwright 生成 `docs/images/github-social-preview.png`（1280×640，343,724 bytes），经 GitHub Settings → Social preview 上传；页面 `og:image` 已由默认 `opengraph.githubassets.com` 切换为 `repository-images.githubusercontent.com/1356525382/208d3c4c-0f55-4b2c-a002-9b2e4445fc24`。

### 14.2 README、引用与社区文件

- **README 重写**：199 行、12 个编号小节 + 目录，含中英简介、核心功能表、三张实机截图、快速开始、路由表、判读边界、技术栈、8 条 FAQ、项目事实表（供搜索引擎与 AI 引用）、文档索引、Citation、贡献 / 安全 / 许可。
- **CITATION.cff**：新增，`version: 1.18.1`、`date-released: 2026-12-07`，GitHub 仓库页可生成标准引用。
- **社区文件**：确认 `.github/CONTRIBUTING.md`、`CODE_OF_CONDUCT.md`、`SECURITY.md`、`SUPPORT.md`、PR / Issue 模板齐全；CONTRIBUTING 头部版本区间更新为 `v1.0–v1.18.x`，Node 最低版本改为 `>= 20.9`。
- **许可证**：维持 MIT（`LICENSE`，Copyright (c) 2026 ChromaCheck Contributors），与 `package.json` 一致。

### 14.3 Wiki、Release 与 CI

- **Wiki 初始化**：通过 GitHub 网页创建首页 `Home`，再克隆 `ChromaCheck.wiki.git` 批量写入 `Getting-Started`、`Scoring-and-Limits`、`Architecture`、`FAQ`、`Contributing` 与 `_Sidebar`；`/wiki` 不再 302 回仓库首页，首页渲染 `wiki-body`。源文件保留在仓库 `wiki/`，便于后续同步。
- **Release 说明**：`v1.18.0` body 由 CHANGELOG 原文改为五段式（摘要 / 变更 / 升级 / 验证 / 链接），2183 字符，含官网链接。
- **CI 模板**：`.github/workflows/ci.yml` 的 release job 增加五段式 notes 生成，写入 `RELEASE_NOTES_FINAL.md` 后发布；YAML 经 `yaml` 解析校验通过。

### 14.4 审计脚本与效果评估

- 新增 `scripts/check-github-seo.mjs`（`npm run check:github-seo`），只读公开 REST / HTML，校验 16 项：仓库名、描述长度与中英关键词、homepage、License、Topics 数量与核心词、Wiki 启用与首页内容、README 结构、README 双语关键词、最新 Release 与结构化小节、Release 官网链接、`og:image`、`og:description`。
- 脚本为 Node fetch 增加 25s 超时与 3 次退避重试；本机需 `HTTPS_PROXY` + `node --use-env-proxy` 才能访问 `github.com` HTML，API 域名可直连。
- **优化前后对比**：Topics 10 → 20；描述 53 字纯中文 → 204 字中英双语；Wiki 0 页 → 6 页；`og:image` 默认图 → 自定义 1280×640；README 175 行 13 个 H2 → 199 行 12 个编号小节 + 目录 + FAQ + 事实表 + Citation；Release 1666 字符 CHANGELOG 原文 → 2183 字符五段式。
- **评估口径**：推送前审计 14/16 通过（README 两项因远端仍是旧版失败）；推送后应 16/16。GitHub 搜索侧记录 `topic:color-blindness-test` 排名、`color vision deficiency in:description` / `color blind test in:description` 是否进入前 20，30 / 60 天后用同一查询复测；流量侧观察仓库 Traffic → Referring sites / Popular content 与官网来源。

### 14.5 版本与文档同步

- 版本按 SPEC §8.2 取 **1.18.1**（patch：文档、元信息与工具，无运行时行为变更）；同步 `VERSION`、`package.json`、`package-lock.json`、`CITATION.cff`、README、`docs/API.md` 示例与 13 份文档版本位。
- 新增 `docs/GITHUB-SEO.md`（关键词矩阵、About、README、社区文件、社交预览、Wiki、Release 模板、页面元信息、前后对比、效果评估、维护清单、风险边界）；`docs/SPEC.md` 文档清单由 16 份改为 17 份。
- `CHANGELOG.md` 新增 `[1.18.1] - 2026-12-07`；`docs/tasks.md` 与本文档同步：G-01 ~ G-08 全部归档，`tasks.md` 仅保留 P3 阻塞项。

### 14.6 验证

- `npm run check:docs`：17 文件 / 106 链接 / 14 版本展示位通过。
- `node --check scripts/check-github-seo.mjs` 通过；`yaml.parse(.github/workflows/ci.yml)` 通过。
- GitHub 侧实测：description / homepage / 20 Topics 已生效；社交预览缩略图与 `og:image` 已生效；Wiki 6 页可访问；`v1.18.0` Release 已为五段式。
- 提交 `2217d75 docs: 完成 GitHub 仓库 SEO/GEO 优化（v1.18.1）` 已推送 `origin/main`（`475aced..2217d75`）；GitHub Actions `CI` run [47869496921](https://github.com/sutchan/ChromaCheck/actions/runs/47869496921) 结论 **success**，release job 自动创建 `v1.18.1`（published 2026-12-07T16:43:04Z，body 1377 字符，五段式）。
- 推送后 `check:github-seo` 复跑 **16/16 通过**；`check:docs` 17 文件 / 106 链接 / 14 版本展示位通过；`lint`、`type-check` 通过。
- 本地访问 `github.com` HTML 需系统代理；脚本已支持 `GITHUB_TOKEN` 提高 API 限额，未设置时仍可匿名运行（可能遇到 403 限流）。



---

## 十五、2026-12-10 v1.19.0 全站 SEO / GEO 优化

> 本轮任务来自 `tasks.md` S-01 ~ S-07，全部完成后整体归档；`tasks.md` 仅保留 O-10 / O-11 两项 P3 阻塞远景。

| 编号 | 任务 | 实现 | 验收 |
|------|------|------|------|
| S-01 | 逐页 SEO 数据源与唯一性 | 新增 `lib/seo-pages.ts`（装配层）、`lib/seo-pages-static.ts`（12 静态页）、`lib/seo-pages-articles.ts`（6 文章）；`lib/seo-routes.ts` 改为派生 | `lib/seo-pages.test.ts` 12 例通过；18 页 title/主关键词全局唯一 |
| S-02 | 页面 metadata 统一生成 | 新增 `lib/page-metadata.ts` 的 `pageMetadata(path)`；12 个页面文件改为调用，删除手写 canonical/OG | `check:seo` 18/18 canonical 与规范域名一致 |
| S-03 | 可见面包屑 + BreadcrumbList | 重写 `components/seo/Breadcrumbs.tsx`（`nav > ol > li`、`aria-current`、`@id`）、新增 `PageBreadcrumbs.tsx`、`app/globals.css` 加 `.breadcrumbs` | 17 个非首页页面 SSR HTML 均含 `aria-label="面包屑导航"` 与 `BreadcrumbList` |
| S-04 | 页面级与 FAQ 结构化数据 | 新增 `PageSchema.tsx`（WebPage/CollectionPage + `/test`、`/learn` 的 ItemList）、`FaqSchema.tsx`（服务端 FAQPage）；`HomeFaq.tsx` 移除客户端 JSON-LD | 首页 SSR 含 `FAQPage`；18 页均含 `WebPage`/`CollectionPage` |
| S-05 | 时间语义与 sitemap 覆盖 | `lib/site.ts` 拆出 `SITE_CONTENT_UPDATED`；`sitemap.ts` 支持页面级 `updated`；`llms*.txt` 与 `Article.dateModified` 改用新常量 | `lib/seo.test.ts` 10 例通过 |
| S-06 | 实测门禁与方案文档 | 新增 `scripts/check-seo.mjs` + `npm run check:seo`；新增 `docs/SEO-GEO.md`（关键词矩阵、结构化数据清单、GEO 策略、性能/可访问性、前后对比与复现） | 实跑通过：18 可索引页 + 3 私有页；`reports/seo-check.json` 留档 |
| S-07 | 版本、文档与文件拆分 | bump 1.19.0（VERSION / package.json / package-lock.json / CITATION.cff / README）；`SPEC.md` §8.7 重写、文档清单 17→18；`lib/seo-pages.ts` 由 278 行拆为 71/175/45 三文件 | `type-check`、`lint`、`build`、`test`、`check:docs` 通过 |

### 15.1 优化前基线（实测盘点）

- 16 个路由（`app/**/page.tsx`），其中可索引 18 个 URL：12 静态页 + 6 篇文章；私有页 4 个。
- `/test/advanced`、`/test/ishihara/[mode]`、`/test/path-tracking/[mode]`、`/test/hue-arrangement/[mode]` **缺 keywords**；各页 metadata 手写、OG/canonical 口径不一。
- `components/seo/Breadcrumbs.tsx` **只输出 JSON-LD、无可见导航**，且仅 `/test`、`/guide`、`/learn`、`/privacy` 4 页使用 —— 违反「结构化数据必须对应用户可见内容」。
- 首页 `FAQPage` 由 `'use client'` 的 `HomeFaq` 的 `useMemo` 渲染，**不执行 JS 的抓取器读不到**。
- `sitemap` 的 `lastModified` 与隐私页「最后更新」共用 `SITE_UPDATED`（2026-10-15），语义混用。
- 无全站 SEO 实测脚本，只有 `lib/seo.test.ts` 的资产级断言。

### 15.2 优化后结果（2026-12-10 实测）

- `npm run check:seo`：**18 个可索引页 + 3 个私有页全部通过** —— 每页 title 唯一（30–44 字含品牌后缀）、description 53–100 字、canonical 与 `https://chroma.appti.cn` 一致、H1 恰好 1 个、JSON-LD 可解析且含 `WebPage`/`CollectionPage`、非首页页面含可见面包屑与 `BreadcrumbList`、私有页 noindex。
- 结构化数据类型分布：首页 `WebApplication + WebSite + Organization + WebPage + FAQPage`；`/test`、`/learn` 为 `CollectionPage`（含 `ItemList`）；其余工具页 `WebPage`；6 篇文章 `WebPage + Article`。
- `npm test`：**18 文件 140 例全通过**（新增 `lib/seo-pages.test.ts` 12 例；`lib/seo.test.ts` 同步日期语义）。
- `npm run build`：成功，18 个可索引页静态预渲染；`type-check`、`lint` 通过。
- `lib/seo-pages.ts` 拆分后 71 行，配套 `seo-pages-static.ts` 175 行、`seo-pages-articles.ts` 45 行，全库源文件重新满足 ≤200 行约束。

### 15.3 未在本机验证的项（后续在 CI / 线上补测）

- Lighthouse / Core Web Vitals 跑分（本机无稳定跑分环境）；建议 CI 增 `lhci` 对 `/`、`/test`、`/learn` 设阈值。
- 移动端真机矩阵（375 / 414 宽度）截图回归。
- Google Rich Results Test、Search Console 覆盖率与索引量（需线上域名与验证令牌）。
- `/result/[id]` 私有页的 noindex 由 layout 级约束覆盖，`check:seo` 未逐页抓取（需真实结果 ID）。
