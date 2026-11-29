import { useEffect, useState } from 'react';
import Editor from '@monaco-editor/react';
import { fetchProblem, submitCode } from '../api/problems';
import type { Difficulty, Problem, SubmissionResult, SubmissionStatus } from '../api/types';

const LANGUAGES = [
  { key: 'cpp', label: 'C++' },
  { key: 'python', label: 'Python 3' },
  { key: 'javascript', label: 'JavaScript' },
];

const MONACO_LANG: Record<string, string> = {
  cpp: 'cpp',
  python: 'python',
  javascript: 'javascript',
};

const DIFF_TEXT: Record<Difficulty, string> = {
  beginner: '入门',
  easy: '简单',
  medium: '中等',
  hard: '困难',
};

const STATUS_TEXT: Record<SubmissionStatus, string> = {
  pending: '等待判题',
  judging: '判题中',
  accepted: 'Accepted',
  wrong_answer: 'Wrong Answer',
  time_limit_exceeded: 'Time Limit Exceeded',
  memory_limit_exceeded: 'Memory Limit Exceeded',
  runtime_error: 'Runtime Error',
  compile_error: 'Compile Error',
  system_error: 'System Error',
};

interface Props {
  problemId: string;
  monacoTheme: string;
  onBack: () => void;
}

export function ProblemDetailPage({ problemId, monacoTheme, onBack }: Props) {
  const [problem, setProblem] = useState<Problem | null>(null);
  const [loading, setLoading] = useState(true);
  const [language, setLanguage] = useState('cpp');
  const [code, setCode] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<SubmissionResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setResult(null);
    setError(null);
    fetchProblem(problemId).then((p) => {
      if (cancelled) return;
      setProblem(p);
      if (p) setCode(p.templates?.[language] ?? '');
      setLoading(false);
    });
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [problemId]);

  const handleLanguageChange = (next: string) => {
    setLanguage(next);
    if (problem) setCode(problem.templates?.[next] ?? '');
  };

  const handleSubmit = async () => {
    if (!problem || submitting) return;
    setSubmitting(true);
    setResult(null);
    setError(null);
    try {
      const r = await submitCode({ problemId: problem.id, language, code });
      setResult(r);
    } catch (e) {
      setError(e instanceof Error ? e.message : '提交失败');
    } finally {
      setSubmitting(false);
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
          <span>时间 {problem.timeLimitMs} ms</span>
          <span>内存 {problem.memoryLimitMb} MB</span>
        </div>
      </header>

      <div className="problem-body">
        <article className="problem-statement">
          <section>
            <h2>题目描述</h2>
            <div className="prose">{problem.description}</div>
          </section>
          <section>
            <h2>输入格式</h2>
            <div className="prose">{problem.inputFormat}</div>
          </section>
          <section>
            <h2>输出格式</h2>
            <div className="prose">{problem.outputFormat}</div>
          </section>
          <section>
            <h2>样例</h2>
            {problem.samples.map((s, i) => (
              <div key={i} className="sample">
                <div className="sample-block">
                  <div className="sample-label">输入</div>
                  <pre>{s.input}</pre>
                </div>
                <div className="sample-block">
                  <div className="sample-label">输出</div>
                  <pre>{s.output}</pre>
                </div>
                {s.explanation && <p className="sample-explain">{s.explanation}</p>}
              </div>
            ))}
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
            <select
              className="lang-select"
              value={language}
              onChange={(e) => handleLanguageChange(e.target.value)}
            >
              {LANGUAGES.map((l) => (
                <option key={l.key} value={l.key}>{l.label}</option>
              ))}
            </select>
            <button
              className="btn btn-primary"
              onClick={handleSubmit}
              disabled={submitting}
            >
              {submitting ? '判题中…' : '提交'}
            </button>
          </div>

          <div className="problem-editor-body">
            <Editor
              height="100%"
              language={MONACO_LANG[language]}
              theme={monacoTheme}
              value={code}
              onChange={(v) => setCode(v ?? '')}
              options={{
                minimap: { enabled: false },
                fontSize: 14,
                automaticLayout: true,
                tabSize: 4,
                scrollBeyondLastLine: false,
                padding: { top: 12, bottom: 12 },
              }}
            />
          </div>

          {(result || error) && (
            <div className={`submission-panel ${result ? `is-${result.status}` : 'is-error'}`}>
              {error && <span>{error}</span>}
              {result && (
                <>
                  <strong>{STATUS_TEXT[result.status]}</strong>
                  {typeof result.timeMs === 'number' && <span>{result.timeMs} ms</span>}
                  {typeof result.memoryKb === 'number' && <span>{result.memoryKb} KB</span>}
                  <span>得分 {result.score}</span>
                </>
              )}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}