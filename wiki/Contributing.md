# 贡献指南

## 分支与提交

- 当前仅维护 `main`；功能分支从 `main` 切出，向 `main` 提 PR。
- 提交遵循 Conventional Commits：`feat:` / `fix:` / `docs:` / `test:` / `refactor:` / `chore:`。

## 开发门禁

```bash
npm run lint
npm run type-check
npm test
npm run test:coverage
npm run check:docs
npm run check:openapi
npm run e2e
```

改动 UI 时同时检查 `prototype/` 是否需要同步；改动版本时按 `docs/SPEC.md` §8.2 同步 `VERSION`、`package.json`、`package-lock.json`、CHANGELOG 与文档版本位。

## 文档与任务

- 任务唯一来源：`docs/tasks.md`；
- 已完成任务归档：`docs/tasks-done.md`；
- 变更记录：`CHANGELOG.md`；
- 规范冲突以 `docs/SPEC.md` 为准。

## 行为与安全

参与贡献即表示同意遵守 `CODE_OF_CONDUCT.md`。安全漏洞请通过 GitHub Security Advisory 私密报告，不要公开 Issue。

完整版本见仓库 `.github/CONTRIBUTING.md`。
