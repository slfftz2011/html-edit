import { useEffect, useState } from 'react';
import Editor from '@monaco-editor/react';
import { fetchProblem } from '../api/problems';
import type { Difficulty, Problem } from '../api/types';
import { runJudge } from '../judge/runner';
import type { JudgeResult } from '../judge/types';
import { JudgeResultPanel } from './JudgeResultPanel';

const DIFF_TEXT: Record<Difficulty, string> = {
  beginner: '入门',
  easy: '简单',
  medium: '中等',
  hard: '困难',
};

interface Props {
  problemId: string;
  monacoTheme: string;
  onBack: () => void;
}

export function ProblemDetailPage({ problemId, monacoTheme, onBack }: Props) {
  const [problem, setProblem] = useState<Problem | null>(null);
  const [loading, setLoading] = useState(true);
  const [code, setCode] = useState('');
  const [judging, setJudging] = useState(false);
  const [result, setResult] = useState<JudgeResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setResult(null);
    setError(null);
    fetchProblem(problemId).then((p) => {
      if (cancelled) return;
      setProblem(p);
      setCode(p?.starterCode ?? '');
      setLoading(false);
    });
    return () => {
      cancelled = true;
    };
  }, [problemId]);

  const handleSubmit = async () => {
    if (!problem || judging) return;
    setJudging(true);
    setResult(null);
    setError(null);
    try {
      const r = await runJudge(code, problem.requirements);
      setResult(r);
    } catch (e) {
      setError(e instanceof Error ? e.message : '判题失败');
    } finally {
      setJudging(false);
    }
  };

  if (loading) {
    return <div className="section-page"><p className="muted">加载中…</p></div>;
  }

  if (!problem) {
    return (
      <div className="section-page">
        <p className="error">题目不存在</p>
        <button className="btn" onClick={onBack}>← 返回题库</button>
      </div>
    );
  }

  return (
    <div className="problem-page">
      <header className="problem-header">
        <button className="btn" onClick={onBack}>← 返回题库</button>
        <div className="problem-title">
          <span className="problem-id">#{problem.id}</span>
          <h1>{problem.title}</h1>
          <span className={`badge badge-${problem.difficulty}`}>{DIFF_TEXT[problem.difficulty]}</span>
        </div>
        <div className="problem-meta">
          <span>通过率 {(problem.acceptance * 100).toFixed(1)}%</span>
        </div>
      </header>

      <div className="problem-body">
        <article className="problem-statement">
          <section>
            <h2>题目描述</h2>
            <div className="prose">{problem.description}</div>
          </section>
          <section>
            <h2>验收标准</h2>
            <ul className="checklist">
              {problem.requirements.map((r) => (
                <li key={r.id}>{r.description}</li>
              ))}
            </ul>
          </section>
          {problem.hint && (
            <section>
              <h2>提示</h2>
              <div className="prose">{problem.hint}</div>
            </section>
          )}
        </article>

        <section className="problem-editor">
          <div className="problem-editor-header">
            <span className="problem-editor-label">HTML / CSS / JS</span>
            <button
              className="btn btn-primary"
              onClick={handleSubmit}
              disabled={judging}
            >
              {judging ? '评测中…' : '提交评测'}
            </button>
          </div>

          <div className="problem-editor-body">
            <Editor
              height="100%"
              language="html"
              theme={monacoTheme}
              value={code}
              onChange={(v) => setCode(v ?? '')}
              options={{
                minimap: { enabled: false },
                fontSize: 14,
                automaticLayout: true,
                tabSize: 2,
                scrollBeyondLastLine: false,
                padding: { top: 12, bottom: 12 },
              }}
            />
          </div>

          {error && (
            <div className="submission-panel is-error">
              <span>{error}</span>
            </div>
          )}

          {result && <JudgeResultPanel result={result} />}
        </section>
      </div>
    </div>
  );
}