import type { Problem } from './types';
import { MOCK_PROBLEMS } from '../data/problems';
import { fetchStats, type StatsMap } from './proxy';

export async function fetchProblems(): Promise<Problem[]> {
  const [problems, stats] = await Promise.all([
    Promise.resolve(MOCK_PROBLEMS),
    fetchStats().catch((): StatsMap => ({})),
  ]);

  return problems.map((p) => {
    const s = stats[p.id];
    if (!s) return p;
    return {
      ...p,
      acceptance: s.rate,
      totalSubmissions: s.total,
    };
  });
}

export async function fetchProblem(id: string): Promise<Problem | null> {
  const base = MOCK_PROBLEMS.find((p) => p.id === id) ?? null;
  if (!base) return null;

  const stats = await fetchStats().catch((): StatsMap => ({}));
  const s = stats[id];
  if (!s) return base;
  return { ...base, acceptance: s.rate, totalSubmissions: s.total };
}