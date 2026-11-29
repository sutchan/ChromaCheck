// lib/storage.ts — 本地存储（历史 / 设置 / 进度），SSR 安全
// chromacheck v1.18.0
import type { AppSettings, TestResult } from './types';
import { getActiveProfileId } from './profile';
import { byCreatedAtDesc, isTestResult } from './result-validation';

const K = {
  results: 'cc.results.v1',
  settings: 'cc.settings.v1',
  progress: 'cc.progress.v1',
};

/** 历史结果上限（任务 O-07）：超出后按 createdAt 倒序淘汰最旧记录 */
export const RESULT_LIMIT = 30;

/** 最近一次 localStorage 写入失败的键；由历史页消费并提示，不打断检测流程 */
let lastWriteFailure: string | null = null;

/** 读取并清空写入失败标记（非阻断提示用） */
export function consumeWriteFailure(): string | null {
  const failed = lastWriteFailure;
  lastWriteFailure = null;
  return failed;
}

function isBrowser(): boolean {
  return typeof window !== 'undefined' && typeof window.localStorage !== 'undefined';
}

const DEFAULT_SETTINGS: AppSettings = { theme: 'light', cvdSafe: false, funMode: true };

/** 逐字段白名单：localStorage 可被同源脚本或用户改写，非法值不得进入 UI 状态 */
function parseSettings(raw: string): AppSettings {
  const parsed: unknown = JSON.parse(raw);
  if (typeof parsed !== 'object' || parsed === null) return { ...DEFAULT_SETTINGS };
  const s = parsed as Record<string, unknown>;
  return {
    theme: s.theme === 'dark' ? 'dark' : 'light',
    cvdSafe: s.cvdSafe === true,
    funMode: s.funMode === false ? false : true,
  };
}

export function loadSettings(): AppSettings {
  if (!isBrowser()) return { ...DEFAULT_SETTINGS };
  try {
    const raw = window.localStorage.getItem(K.settings);
    if (!raw) return { ...DEFAULT_SETTINGS };
    return parseSettings(raw);
  } catch {
    return { ...DEFAULT_SETTINGS };
  }
}

/** 写入降级：配额满 / 隐私模式禁用时静默失败，避免打断检测提交流程 */
function safeSet(key: string, value: string): boolean {
  try {
    window.localStorage.setItem(key, value);
    return true;
  } catch {
    lastWriteFailure = key;
    return false;
  }
}

export function saveSettings(s: AppSettings): void {
  if (!isBrowser()) return;
  safeSet(K.settings, JSON.stringify(s));
}

export function saveResult(r: TestResult): void {
  if (!isBrowser()) return;
  const withProfile: TestResult = r.profileId ? r : { ...r, profileId: getActiveProfileId() };
  const all = listResults();
  const map = new Map(all.map((x) => [x.id, x]));
  map.set(withProfile.id, withProfile);
  const arr = Array.from(map.values()).sort(byCreatedAtDesc);
  safeSet(K.results, JSON.stringify(arr.slice(0, RESULT_LIMIT)));
}

/** 全量覆盖历史（导入合并后使用），统一排序与截断 */
export function saveAllResults(arr: TestResult[]): void {
  if (!isBrowser()) return;
  const valid = arr.filter(isTestResult).sort(byCreatedAtDesc);
  safeSet(K.results, JSON.stringify(valid.slice(0, RESULT_LIMIT)));
}

export function listResults(): TestResult[] {
  if (!isBrowser()) return [];
  try {
    const raw = window.localStorage.getItem(K.results);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isTestResult);
  } catch {
    return [];
  }
}

export function getResult(id: string): TestResult | undefined {
  return listResults().find((r) => r.id === id);
}

export function deleteResult(id: string): void {
  if (!isBrowser()) return;
  const arr = listResults().filter((r) => r.id !== id);
  safeSet(K.results, JSON.stringify(arr));
}

export function clearResults(): void {
  if (!isBrowser()) return;
  try {
    window.localStorage.removeItem(K.results);
  } catch {
    /* 忽略：同 clearProgress */
  }
}

export interface TestProgress {
  mode: import('./types').TestMode;
  index: number;
  answers: import('./types').AnswerRecord[];
  startedAt: number;
}

function isProgress(x: unknown): x is TestProgress {
  if (!x || typeof x !== 'object') return false;
  const p = x as Record<string, unknown>;
  return (
    typeof p.mode === 'string' &&
    typeof p.index === 'number' &&
    Array.isArray(p.answers) &&
    typeof p.startedAt === 'number'
  );
}

export function saveProgress(p: TestProgress): void {
  if (!isBrowser()) return;
  safeSet(K.progress, JSON.stringify(p));
}

export function loadProgress(): TestProgress | null {
  if (!isBrowser()) return null;
  try {
    const raw = window.localStorage.getItem(K.progress);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    return isProgress(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

export function clearProgress(): void {
  if (!isBrowser()) return;
  try {
    window.localStorage.removeItem(K.progress);
  } catch {
    /* 忽略：removeItem 极少失败，失败不影响流程 */
  }
}
