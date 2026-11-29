// lib/result-validation.ts — TestResult 结构校验（本地存储与导入共用白名单）
// chromacheck v1.18.0
import type { AnswerRecord, TestResult } from './types';

/** 合法综合判定（与 Overall 类型保持一致，运行时兜底脏数据） */
export const VALID_OVERALLS = new Set(['normal', 'inconclusive', 'suspected_deficiency', 'suspected_blindness']);

const VALID_SEVERITIES = new Set(['mild', 'moderate', 'severe']);

export function isPlainRecord(x: unknown): x is Record<string, unknown> {
  return typeof x === 'object' && x !== null && !Array.isArray(x) && Object.getPrototypeOf(x) === Object.prototype;
}

/** 拒绝 __proto__ / constructor / prototype 键，避免导入内容参与合并时污染原型 */
export function hasUnsafeKeys(x: unknown): boolean {
  if (!isPlainRecord(x)) return true;
  return Object.keys(x).some((k) => k === '__proto__' || k === 'constructor' || k === 'prototype');
}

function isAnswerRecord(x: unknown): x is AnswerRecord {
  if (!isPlainRecord(x) || hasUnsafeKeys(x)) return false;
  return (
    typeof x.questionId === 'string' &&
    typeof x.userAnswer === 'string' &&
    typeof x.durationMs === 'number' &&
    Number.isFinite(x.durationMs)
  );
}

/**
 * 完整结构校验：结果会被列表 / 详情页直接渲染（answers.map、dimensions.xxx），
 * 仅校验 id 与 overall 会让缺字段的脏数据进入渲染层并触发 TypeError。
 */
export function isTestResult(x: unknown): x is TestResult {
  if (!isPlainRecord(x) || hasUnsafeKeys(x)) return false;
  const r = x;
  if (
    typeof r.id !== 'string' || r.id.length === 0 ||
    typeof r.schema !== 'string' ||
    typeof r.version !== 'string' ||
    typeof r.createdAt !== 'string' || Number.isNaN(Date.parse(r.createdAt)) ||
    typeof r.testMode !== 'string' || r.testMode.length === 0 ||
    typeof r.overall !== 'string' || !VALID_OVERALLS.has(r.overall) ||
    !(r.type === null || typeof r.type === 'string') ||
    !(r.severity === null || (typeof r.severity === 'string' && VALID_SEVERITIES.has(r.severity))) ||
    typeof r.confidence !== 'number' || !Number.isFinite(r.confidence) ||
    typeof r.durationMs !== 'number' || !Number.isFinite(r.durationMs) ||
    typeof r.analysis !== 'string' ||
    typeof r.confidenceNote !== 'string' ||
    typeof r.device !== 'string'
  ) {
    return false;
  }
  if (!Array.isArray(r.answers) || !r.answers.every(isAnswerRecord)) return false;
  for (const key of ['ishihara', 'pathTracking', 'hueArrangement', 'child'] as const) {
    if (r[key] !== undefined && !isPlainRecord(r[key])) return false;
  }
  return true;
}

/** 按 createdAt 倒序，时间相同保持稳定（避免同毫秒记录顺序抖动） */
export function byCreatedAtDesc(a: TestResult, b: TestResult): number {
  const ta = Date.parse(a.createdAt);
  const tb = Date.parse(b.createdAt);
  return tb - ta;
}
