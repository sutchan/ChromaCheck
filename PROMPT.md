# ChromaCheck 项目接力执行指令

> **路径**：`PROMPT.md` ｜ **文档版本**：v1.19.1 ｜ **最后更新**：2026-12-18
> 新执行者接手后按本文逐轮推进，直到 `docs/tasks.md` 中全部可执行任务完成且验收通过。

## 铁律

1. `docs/tasks.md` 是**唯一任务清单**（硬约束见 `docs/SPEC.md` §8.3）。不在其中的任务不做；`docs/tasks-done.md` 仅作归档，不维护状态、不重复登记。
2. 不虚构结果。命令失败、测试没过、接口报错，如实说明；验收结论必须来自真实命令输出。
3. 写操作（删除文件、发布、改线上数据、改配置、commit / push）前先说明目标与影响，等待用户确认后再动手。
4. 只做当前这一条任务。不顺手重构、不扩大范围、不跨项目引用资源。
5. 需要用户决策（技术选型、范围取舍、数据删改、是否发布、版本 bump 级别有歧义）时停下，用选项请用户拍板，不自行决定。
6. 任何文件改动后按 `docs/SPEC.md` §8.1 同步最小版本：以 `VERSION` 为权威，同步 `package.json`、`package-lock.json`、`README.md` 展示位、`CHANGELOG.md`、`docs/tasks.md` 文档版本头；只更新本次实际改动文件的头注释版本号，禁止全仓库批量刷写。

## 每轮开始

1. 读 `docs/tasks.md`，取第一条「未完成且未被阻塞」的任务；同时扫一眼 `docs/tasks-done.md`，确认没有同名任务残留。
2. 本项目**没有** `docs/STATE.md`。用 `docs/tasks.md` §4 变更记录、`CHANGELOG.md` 顶部小节与 `git log -3 --oneline` 还原「上轮停在哪」；已知坑查 `docs/tasks.md` §3 环境限制与 `docs/TROUBLESHOOTING.md`。
3. 先 `git status --short` 看清工作区，避免覆盖用户或其他会话的未提交改动。
4. 跑下方「基线验收」，确认绿灯再接新任务；基线红了先修基线，不接新任务。

## 执行中

- 拆成最小可验证步骤，每步做完立刻跑相关测试或构建。
- 改代码 / 文档前先读现有实现，沿用项目既有风格与命名；非必要不引入新依赖。
- 任务型表述（待办 / TODO / 待验证 / 待实施 / 未闭环 / 待决策）只能写进 `docs/tasks.md`；其他位置只保留问题证据与方案正文，并链接回任务清单。
- 临时文件一律放 `.tmp/`（已 gitignore，lint / 构建产物亦忽略），用完即删；禁止在仓库根散落一次性脚本与输出。
- 界面语种顺序为简体中文 → 繁體中文 → English；繁中词条由 `npm run i18n:tw` 生成，键完整性由 `npm run type-check` 门禁保证，不手写第三份字典。
- 校验脚本、产物统一放 `scripts/` 与 `reports/`（已 gitignore），不写仓库根。

## 每轮结束前

1. 更新 `docs/tasks.md`：完成项连同完整字段移入 `docs/tasks-done.md` 对应章节，受阻项写明原因与解除条件；当前清单不得保留已完成条目。
2. 在 `docs/tasks.md` §4 变更记录追加本轮条目（替代 STATE.md 的进度日志），按铁律 6 同步版本并更新 `CHANGELOG.md`。
3. 跑下方「完整验收」，贴出真实输出；失败项不得省略或粉饰。
4. 输出三行：**本轮完成** / **下一轮第一件事** / **阻塞项**。

## 停止条件

- `docs/tasks.md` 中可执行任务全部完成且验收通过 → 报告完成，列出关键交付物；O-10 / O-11 为 P3 阻塞远景，用户已确认维持阻塞，不算未完成项。
- 同一任务连续两轮无实质进展 → 停下，说明卡点并给出选项。
- 缺凭据、权限或外部依赖不可用（如 GitHub API 直连超时）→ 停下报告，不绕过、不伪造。

## 验收命令

基线验收（每轮开始，快速确认未破坏现状）：

```bash
npm run lint && npm run type-check && npm test && npm run check:docs
```

完整验收（每轮结束前，对齐 `.github/workflows/ci.yml`）：

```bash
npm ci
npm run lint
npm run type-check
npm run check:openapi
npm run check:docs
npm test
npm run test:coverage
npm run build
npx playwright install --with-deps chromium   # 首次运行需要
npm run e2e
```

本机坑：`npm test` 若报 `EPERM ... codebuddy-cn/client-tmp`（沙箱阻止写工作区外临时目录，会导致个别测试文件未执行），把 `TEMP` / `TMP` / `TMPDIR` 指向仓库 `.tmp/` 后重跑即可，非代码缺陷。

按需验收（涉及对应改动时才跑）：

```bash
npm run start                 # 另开终端，端口 3000
npm run check:seo             # 依赖上面的服务，实测 SSR HTML；结果写 reports/seo-check.json
npm run check:github-seo      # 需能访问 api.github.com；本机直连超时须走代理，不纳入本地必跑基线
```

环境限制（非仓库缺陷，不作为待办）：本机 `npm audit` 因镜像未实现审计端点无法复跑，以 CI 为准；Lighthouse / Core Web Vitals 与真机矩阵本机无法稳定跑分。

## 关键文件速查

| 用途 | 文件 |
|------|------|
| 唯一任务清单（未完成 / 实时指标 / 验收基线 / 变更记录） | `docs/tasks.md` |
| 已完成任务归档（只读，不维护状态） | `docs/tasks-done.md` |
| 权威规范（§8.1 版本、§8.3 任务单一来源、§8.4 CI） | `docs/SPEC.md` |
| 版本唯一来源 | `VERSION` |
| 变更日志 / 发布说明来源 | `CHANGELOG.md` |
| 测试策略与门禁 | `docs/TESTING.md` |
| 已知问题排查 | `docs/TROUBLESHOOTING.md` |
