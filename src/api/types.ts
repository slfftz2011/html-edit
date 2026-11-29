export type Difficulty = 'beginner' | 'easy' | 'medium' | 'hard';

export interface ProblemSample {
  input: string;
  output: string;
  explanation?: string;
}

export interface Problem {
  id: string;
  title: string;
  difficulty: Difficulty;
  tags: string[];
  description: string;
  inputFormat: string;
  outputFormat: string;
  samples: ProblemSample[];
  hint?: string;
  timeLimitMs: number;
  memoryLimitMb: number;
  acceptance: number;
  totalSubmissions: number;
  templates?: Record<string, string>;
}

export type SubmissionStatus =
  | 'pending'
  | 'judging'
  | 'accepted'
  | 'wrong_answer'
  | 'time_limit_exceeded'
  | 'memory_limit_exceeded'
  | 'runtime_error'
  | 'compile_error'
  | 'system_error';

export interface SubmissionPayload {
  problemId: string;
  language: string;
  code: string;
}

export interface SubmissionResult {
  id: string;
  problemId: string;
  language: string;
  status: SubmissionStatus;
  score: number;
  timeMs?: number;
  memoryKb?: number;
  message?: string;
  createdAt: string;
}