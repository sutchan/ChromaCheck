// lib/sharecard-canvas.ts — 分享卡 Canvas 绘制原语（零依赖，移植自 prototype/sharecard.js）
// chromacheck v1.18.0
import type { Overall } from './types';
import { t, type DictKey, type Lang } from './i18n';

export const W = 720;
export const H = 960;

const VERDICT_COLOR: Record<Overall, string> = {
  normal: '#0e8a99',
  suspected_deficiency: '#e8a03c',
  suspected_blindness: '#f08b84',
  inconclusive: '#7c8798',
};

const VERDICT_KEY: Record<Overall, DictKey> = {
  normal: 'canvas.overallNormal',
  suspected_deficiency: 'canvas.overallWeak',
  suspected_blindness: 'canvas.overallBlind',
  inconclusive: 'canvas.overallInconclusive',
};

/** 判定标签：[颜色, 文案]；文案随语言变化 */
export function verdict(overall: Overall, lang: Lang = 'zh'): [string, string] {
  return [VERDICT_COLOR[overall], t(lang, VERDICT_KEY[overall])];
}

export function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxW: number,
  lh: number,
  maxLines = Number.POSITIVE_INFINITY,
): number {
  let line = '';
  const lines: string[] = [];
  for (const ch of text) {
    if (ctx.measureText(line + ch).width > maxW) {
      lines.push(line);
      line = ch;
    } else line += ch;
  }
  if (line) lines.push(line);
  // 超出行数上限时截断并加省略号，避免长文案把雷达 / 数值条挤出画布
  if (lines.length > maxLines) {
    lines.length = maxLines;
    lines[maxLines - 1] = lines[maxLines - 1].replace(/…$/, '') + '…';
  }
  lines.forEach((ln, k) => ctx.fillText(ln, x, y + k * lh));
  return y + lines.length * lh;
}

export function pt(idx: number, n: number, cx: number, cy: number, R: number, r: number): [number, number] {
  const a = -Math.PI / 2 + (idx / n) * Math.PI * 2;
  return [cx + Math.cos(a) * R * r, cy + Math.sin(a) * R * r];
}

export function drawRadar(
  ctx: CanvasRenderingContext2D,
  values: number[],
  labels: string[],
  cx: number,
  cy: number,
  R: number,
  color: string,
) {
  const n = values.length;
  ctx.strokeStyle = 'rgba(255,255,255,0.16)';
  ctx.lineWidth = 1;
  [0.25, 0.5, 0.75, 1].forEach((rr) => {
    ctx.beginPath();
    for (let i = 0; i < n; i++) {
      const p = pt(i, n, cx, cy, R, rr);
      i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]);
    }
    ctx.closePath();
    ctx.stroke();
  });
  for (let i = 0; i < n; i++) {
    const e = pt(i, n, cx, cy, R, 1);
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(e[0], e[1]);
    ctx.stroke();
  }
  ctx.beginPath();
  for (let j = 0; j < n; j++) {
    const p = pt(j, n, cx, cy, R, Math.max(0, Math.min(100, values[j])) / 100);
    j ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]);
  }
  ctx.closePath();
  ctx.fillStyle = 'rgba(75,61,240,0.38)';
  ctx.fill();
  ctx.strokeStyle = color;
  ctx.lineWidth = 2.5;
  ctx.stroke();
  ctx.fillStyle = color;
  for (let j = 0; j < n; j++) {
    const p = pt(j, n, cx, cy, R, Math.max(0, Math.min(100, values[j])) / 100);
    ctx.beginPath();
    ctx.arc(p[0], p[1], 4, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = 'rgba(255,255,255,0.72)';
  ctx.font = '13px Archivo, "PingFang SC", sans-serif';
  labels.forEach((lb, k) => {
    const q = pt(k, n, cx, cy, R, 1.22);
    ctx.textAlign = Math.abs(q[0] - cx) < 6 ? 'center' : q[0] > cx ? 'left' : 'right';
    ctx.fillText(lb, q[0], q[1] + 4);
  });
  ctx.textAlign = 'left';
}
