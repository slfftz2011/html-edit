import type { Requirement } from '../judge/types';

export type Difficulty = 'beginner' | 'easy' | 'medium' | 'hard';

export interface Problem {
  id: string;
  title: string;
  difficulty: Difficulty;
  tags: string[];
  description: string;
  requirements: Requirement[];
  starterCode: string;
  hint?: string;
  acceptance: number;
  totalSubmissions: number;
}