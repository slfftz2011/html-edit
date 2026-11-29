import type { Problem, SubmissionPayload, SubmissionResult } from './types';
import { MOCK_PROBLEMS } from '../data/problems';

// 接入真实后端时：设置 VITE_API_BASE（如 https://api.example.com），并把 USE_MOCK 改为 false
const API_BASE = import.meta.env.VITE_API_BASE ?? '';
const USE_MOCK = true;

export async function fetchProblems(): Promise<Problem[]> {
  if (USE_MOCK) {
    await new Promise((r) => setTimeout(r, 200));
    return MOCK_PROBLEMS;
  }
  const res = await fetch(`${API_BASE}/api/problems`);
  if (!res.ok) throw new Error(`加载题目列表失败 (${res.status})`);
  return res.json();
}

export async function fetchProblem(id: string): Promise<Problem | null> {
  if (USE_MOCK) {
    await new Promise((r) => setTimeout(r, 150));
    return MOCK_PROBLEMS.find((p) => p.id === id) ?? null;
  }
  const res = await fetch(`${API_BASE}/api/problems/${id}`);
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`加载题目失败 (${res.status})`);
  return res.json();
}

export async function submitCode(payload: SubmissionPayload): Promise<SubmissionResult> {
  if (USE_MOCK) {
    await new Promise((r) => setTimeout(r, 1500));
    const accepted = Math.random() > 0.3;
    return {
      id: `sub-${Date.now()}`,
      problemId: payload.problemId,
      language: payload.language,
      status: accepted ? 'accepted' : 'wrong_answer',
      score: accepted ? 100 : 0,
      timeMs: Math.round(Math.random() * 120 + 5),
      memoryKb: Math.round(Math.random() * 4000 + 1000),
      createdAt: new Date().toISOString(),
    };
  }
  // 真实后端提交后通常只返回 submission id，再靠 fetchSubmission 轮询结果
  const res = await fetch(`${API_BASE}/api/submissions`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error(`提交失败 (${res.status})`);
  return res.json();
}

export async function fetchSubmission(id: string): Promise<SubmissionResult> {
  if (USE_MOCK) throw new Error('mock 模式请直接使用 submitCode 的返回值');
  const res = await fetch(`${API_BASE}/api/submissions/${id}`);
  if (!res.ok) throw new Error(`查询提交失败 (${res.status})`);
  return res.json();
}