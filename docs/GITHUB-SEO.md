# GitHub 仓库页面 SEO / GEO 方案

> **文档版本**：v1.18.1 ｜ **最后更新**：2026-12-07 ｜ **适用对象**：仓库维护者、文档与增长协作方

本方案用于把 `sutchan/ChromaCheck` 的 GitHub 仓库页从「代码托管页」升级为「可被搜索引擎收录、可被生成式引擎准确引用」的项目入口。所有改动均可通过仓库文件、GitHub REST API 或页面 HTML 复核，不依赖主观感受。

## 1. 目标与边界

- **搜索意图覆盖**：让「在线色盲测试 / 色弱检测 / 石原氏色盲图 / color blindness test / color vision deficiency / Ishihara test / D-15」等中英文查询能找到本项目。
- **生成式引擎可引用**：README 提供一句话摘要、事实表、FAQ、能力边界与引用格式，AI 引擎可直接摘取而不易误读。
- **转化路径清晰**：仓库页 → 在线体验（`https://chroma.appti.cn`）→ README 使用说明 → Release / Wiki / 文档。
- **不承诺医疗能力**：所有文案保持「初筛参考、不能替代医学诊断」的口径，不把筛查写成诊断。

## 2. 关键词矩阵

| 检索意图 | 中文关键词 | 英文关键词 | 主要落位 |
| --- | --- | --- | --- |
| 在线测试 | 在线色盲测试、色弱检测、色觉筛查 | color blindness test online、color blind test | 仓库描述、README 首段、页面标题 |
| 测试方法 | 石原氏色盲图、石原氏检测 | Ishihara test、Ishihara plates | 描述、Topics、功能表 |
| 专业范式 | 色相排列、D-15 | D-15 hue arrangement | 描述、Topics、功能表、FAQ |
| 人群与场景 | 儿童色觉测试、驾驶色觉自查 | color vision screening、vision screening | 功能表、使用指南、Topics |
| 技术与属性 | 开源、隐私优先、Next.js | open source、privacy-first、Next.js | 描述、Topics、技术栈表 |
| 类型细分 | 红色盲、绿色弱、蓝黄色弱 | deuteranopia、tritanopia | Topics、能力边界说明 |

关键词只落在真实具备的能力上；当前题库不能可靠分型，因此「红色盲 / 绿色盲判定」不作为承诺词，只作为 Topics 与边界说明中的检索入口。

## 3. 仓库元信息（About 区域）

| 字段 | 当前值 | 说明 |
| --- | --- | --- |
| 仓库名 | `ChromaCheck` | 保留品牌名。改名会破坏既有链接、CITATION 与外部引用，且品牌词已能被检索；关键词由描述与 Topics 承担 |
| Description | 见下方 | 204 字，中英双语，覆盖测试方法、开源/隐私属性与官网定位 |
| Website | `https://chroma.appti.cn` | 规范域名；旧域名 `chroma.ewuse.com` DNS 不可解析，已弃用 |
| Topics | 20 个 | 见 §3.2，覆盖能力、类型、技术与场景 |
| License | MIT | 与 `LICENSE` 一致 |
| Social preview | 自定义 1280×640 PNG | 见 §6 |

### 3.1 Description 原文

> 在线色觉（色盲/色弱）筛查工具：石原氏色盲图、路径追踪、D-15 色相排列、信号灯与儿童图形；免费开源、无需注册，数据仅存本机。Browser-based color blindness & color vision deficiency screening (Ishihara, D-15, path tracing) — open source, no signup, data stays local.

写法要点：首句给中文用户完整定位；第二句给英文检索意图；「免费开源、无需注册、数据仅存本机」回答高频决策问题；不使用「诊断」「治愈」等医疗承诺词。

### 3.2 Topics（20 个）

`accessibility`、`colorblind`、`typescript`、`vision-test`、`web-app`、`color-vision`、`health`、`ishihara`、`testing`、`color-blindness`、`color-vision-deficiency`、`deuteranopia`、`eye-health`、`nextjs`、`privacy-first`、`tritanopia`、`vision-screening`、`color-blindness-test`、`d15`、`ishihara-test`

其中 `color-blindness-test` 是组合检索词，实测 `topic:color-blindness-test` 仅返回本项目 1 条结果；`vision-screening` 返回 3 条，本项目位列第 3。Topics 只做真实相关标注，不堆砌无关热门词。

## 4. README 结构与 GEO 设计

README 采用「先结论、再证据、后入口」的 12 节结构：

| 节 | 内容 | SEO / GEO 作用 |
| --- | --- | --- |
| 1 项目简介 | 中英双语定位 + 关键词句 | 搜索引擎摘要与 AI 首段引用来源 |
| 2 核心功能 | 能力表 | 覆盖测试方法与应用场景长尾词 |
| 3 界面预览 | 三张真实界面图 | 提升可读性与可信度 |
| 4 快速开始 | 安装、构建、测试命令 | 承接开发者检索意图 |
| 5 使用指南 | 路由表与场景参数 | 说明产品实际可做什么 |
| 6 判读口径与能力边界 | 不能分型、非诊断 | 降低 AI 误引与用户误解风险 |
| 7 技术栈与架构 | 技术表 + 文档链接 | 覆盖 Next.js / TypeScript 检索 |
| 8 常见问题 | 8 条 FAQ | 直接命中问答式生成式检索 |
| 9 项目信息 | 可引用事实表 + 一句话摘要 | 为 AI 提供结构化、可核验事实 |
| 10 文档与链接 | 文档索引 | 建立站点内链与权威入口 |
| 11 引用本项目 | 引用格式 + `CITATION.cff` | 学术与媒体引用 |
| 12 贡献、安全与许可 | 社区文件入口 | 开源项目完整性信号 |

GEO 关键设计：事实表字段固定（名称、类型、官网、仓库、许可证、版本、技术栈、数据存储、测试基线、部署方式）；一句话摘要独立成段；FAQ 使用问句标题；能力边界与营销文案分离，避免 AI 把「初筛」总结成「诊断」。

## 5. 社区健康文件

以下文件已存在并与 README 互链：

- `LICENSE`（MIT）
- `.github/CONTRIBUTING.md`
- `.github/CODE_OF_CONDUCT.md`
- `.github/SECURITY.md`
- `.github/SUPPORT.md`
- `.github/PULL_REQUEST_TEMPLATE.md`
- `.github/ISSUE_TEMPLATE/bug_report.md`、`feature_request.md`、`config.yml`

本次同步修正 `CONTRIBUTING.md` 的版本区间与 Node 最低版本，避免与 `VERSION`、`package.json` 的 `engines` 冲突。

## 6. 社交预览图

| 项 | 值 |
| --- | --- |
| 源文件 | `docs/social/github-preview.html`（1280×640） |
| 成品 | `docs/images/github-social-preview.png`（1280×640，约 336 KB） |
| 上传位置 | GitHub → Settings → Social preview |
| 页面生效标志 | `og:image` 指向 `https://repository-images.githubusercontent.com/...`，不再是 `opengraph.githubassets.com` 默认图 |
| 设计要点 | 深色品牌底、产品名、主标题「在线色觉筛查」、测试方法副标题、4 个关键词 chip、官网地址、真实答题界面截图 |

图片小于 GitHub 建议的 1 MB 上限，比例为 2:1，适配 GitHub、X、LinkedIn 等平台的横幅裁切。

## 7. Wiki 内容

Wiki 用于承接「快速上手 / 判读边界 / 架构 / FAQ」等轻量文档，避免 README 过长。已发布页面（源文件见仓库 `wiki/`）：

| 页面 | 内容 |
| --- | --- |
| Home | 项目一句话介绍、在线体验、文档导航 |
| Getting-Started | 在线使用与本地部署最短路径 |
| Scoring-and-Limits | 判读口径、不能分型、非医疗诊断 |
| Architecture | 技术栈、目录结构、数据存储 |
| FAQ | 与 README FAQ 同步的高频问题 |
| Contributing | 开发、测试、提交与发布流程 |

Wiki 首页写入后，仓库页 Wiki 标签不再 302 回仓库首页；`scripts/check-github-seo.mjs` 以 `/wiki/Home` 是否渲染 `wiki-body` 判定是否真正初始化。

## 8. Release 说明模板

Release 说明采用固定五段，便于搜索结果摘要与 AI 抽取：

1. **摘要**：一句话说明版本与在线体验入口。
2. **变更**：保留 `CHANGELOG.md` 对应版本节原文。
3. **升级**：`git pull` / 重新构建 / Vercel 自动部署三种路径。
4. **验证**：CI 门禁清单（lint、类型、单测、覆盖率、构建、文档、OpenAPI、E2E）。
5. **链接**：官网、README、CHANGELOG、Wiki。

历史 `v1.18.0` 的 Release 说明已按此结构补齐；`.github/workflows/ci.yml` 的 release job 也已改为生成同样结构，后续版本自动继承。

## 9. 页面标题与元信息

GitHub 仓库页的 `<title>` 与 `og:description` 由仓库名 + Description 自动生成，因此描述质量直接决定搜索结果摘要。当前页面元信息应满足：

- `og:title` 含 `sutchan/ChromaCheck` 与中文/英文定位；
- `og:description` 含「色盲 / 色弱 / 色觉」与英文 `color blindness`；
- `og:image` 为自定义 `repository-images.githubusercontent.com` 地址；
- `twitter:card` 为 `summary_large_image`；
- canonical 指向 `https://github.com/sutchan/ChromaCheck`。

站点侧 `https://chroma.appti.cn` 的 title、description、`og:image` 由 `lib/site.ts` 与页面 metadata 统一管理，仓库页与站点页保持同一品牌名、同一 canonical 域名与同一能力边界。

## 10. 优化前后对比

数据采集时间：2026-12-07（优化前为当日审计快照，优化后为同日写入后复核）。

| 项目 | 优化前 | 优化后 | 复核方式 |
| --- | --- | --- | --- |
| Description | 53 字，纯中文，无英文检索词 | 204 字，中英双语 | REST `GET /repos/sutchan/ChromaCheck` |
| Website | `https://chroma.ewuse.com`（DNS 不可解析） | `https://chroma.appti.cn`（HTTP 200） | REST + `Invoke-WebRequest` |
| Topics | 10 个 | 20 个，含 8 个核心词 | REST `GET /repos/.../topics` |
| README | 175 行、13 个 H2、无目录/FAQ/事实表 | 199 行、12 个编号小节 + 目录 + FAQ + 事实表 + 引用 | `README.md` 行数与标题统计 |
| 社交预览 | GitHub 默认生成图 | 自定义 1280×640 PNG | 页面 `og:image` 域名 |
| Wiki | 未初始化，`/wiki` 302 回仓库首页 | 6 个页面 | `git ls-remote ...wiki.git` + `/wiki/Home` |
| Release 说明 | 1666 字符 CHANGELOG 原文 | 五段式结构化说明 | REST `GET /releases/latest` |
| 社区文件 | 已齐全 | 保留并修正版本口径 | `.github/` 目录 |
| 组合词检索 | `topic:color-blindness-test` 无结果 | 1 条结果，本项目第 1 | GitHub Search API |
| 细分主题检索 | `topic:vision-screening` 未覆盖 | 3 条结果，本项目第 3 | GitHub Search API |
| 描述词检索 | `color vision deficiency in:description` 前 20 未命中 | 共 209 条，仍未进前 20（受 stars / 活跃度影响） | GitHub Search API |

## 11. 效果评估方式

### 11.1 自动化门禁

```bash
npm run check:github-seo
```

脚本只读公开 API 与页面 HTML，检查仓库名、描述长度与中英文关键词、官网、许可证、Topics 数量与核心词、Wiki 初始化、README 结构、Release 结构、社交预览与 `og:description`，结果写入 `reports/github-seo.json`，任一失败退出码为 1。可选设置 `GITHUB_TOKEN` 提高 API 限额；本机访问 `github.com` HTML 需系统代理（`HTTPS_PROXY` + `node --use-env-proxy`）。

### 11.2 检索可见性

在 GitHub Search 中固定查询并记录结果：

| 查询 | 观察指标 |
| --- | --- |
| `topic:color-blindness-test` | 结果总数、本项目排名 |
| `topic:vision-screening` | 结果总数、本项目排名 |
| `color vision deficiency in:description` | 是否进入前 20 |
| `ishihara in:description` | 是否进入前 20 |
| `在线色盲 in:description` | 是否进入前 20 |

### 11.3 流量与转化（30 / 60 天）

- GitHub Insights → Traffic：Views、Unique visitors、Clones、Referring sites；
- GitHub Search 带来的 `github.com` referral；
- 站点 GA4：`github.com` referral 会话数、`/guide` 与 `/test` 入口转化；
- Release 下载/查看数；
- Wiki 页面访问量。

基线在优化上线当日记录，30 天与 60 天各复盘一次；若描述或 Topics 调整，先重跑 §11.1 再对比。

## 12. 维护清单

- 每次发版：CHANGELOG 新增版本节 → `VERSION` / `package.json` / `package-lock.json` 同步 → Release 自动生成。
- 每季度：复核 Topics 是否仍与真实能力一致；删除无效词，补充新能力词。
- README 事实表：版本、测试数量、覆盖率、支持语言变化时同步。
- 社交预览：品牌视觉或主标题变化时重生成 `github-social-preview.png` 并重新上传。
- Wiki：与 README 冲突时以 README / SPEC 为准，Wiki 只做摘要与导航。

## 13. 风险与边界

- GitHub 仓库页标题由平台生成，无法自定义 `<title>`；优化实际作用于 Description、README、Topics 与社交图。
- GitHub 搜索排名受仓库年龄、Star、外链与查询竞争影响，本方案只保证关键词覆盖与结构化，不承诺具体名次。
- 社交预览与 Wiki 初始化只能通过 GitHub 网页完成，REST API 无对应写接口；脚本只做只读校验。
- 所有医疗相关表述保持「初筛参考」，不因 SEO 需求加入诊断、治疗或分型承诺。
