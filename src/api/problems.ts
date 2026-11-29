import type { Problem } from './types';
import { MOCK_PROBLEMS } from '../data/problems';

export async function fetchProblems(): Promise<Problem[]> {
  await new Promise((r) => setTimeout(r, 120));
  return MOCK_PROBLEMS;
}

export async function fetchProblem(id: string): Promise<Problem | null> {
  await new Promise((r) => setTimeout(r, 80));
  return MOCK_PROBLEMS.find((p) => p.id === id) ?? null;
}