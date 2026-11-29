const WORKER_URL = 'https://html-edit-proxy.slfftz520.workers.dev';

export interface StatsEntry {
  total: number;
  accepted: number;
  rate: number;
}

export type StatsMap = Record<string, StatsEntry>;

export interface SubmitPayload {
  problemId: string;
  passed: boolean;
  score: number;
  passedCount: number;
  total: number;
  items: { id: string; passed: boolean; description: string }[];
}

export async function submitJudgeResult(payload: SubmitPayload): Promise<void> {
  const res = await fetch(WORKER_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...payload, ts: Date.now() }),
  });
  if (!res.ok) {
    const text = await res.text().catch(() => '');
    throw new Error(`上报统计失败 (${res.status}) ${text}`);
  }
}

export async function fetchStats(): Promise<StatsMap> {
  const res = await fetch(`${WORKER_URL}/stats`);
  if (!res.ok) throw new Error(`加载统计失败 (${res.status})`);
  return res.json();
}