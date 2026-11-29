import { useEffect, useState } from 'react';
import { fetchProblems } from '../api/problems';
import type { Difficulty, Problem } from '../api/types';

const DIFF_TEXT: Record<Difficulty, string> = {
  beginner: '入门',
  easy: '简单',
  medium: '中等',
  hard: '困难',
};

interface Props {
  onSelect: (id: string) => void;
}

function formatRate(p: Problem): string {
  if (p.totalSubmissions === 0) return '—';
  return `${(p.acceptance * 100).toFixed(1)}%`;
}

function formatTotal(p: Problem): string {
  if (p.totalSubmissions === 0) return '0';
  return p.totalSubmissions.toLocaleString();
}

export function ProblemsPage({ onSelect }: Props) {
  const [problems, setProblems] = useState<Problem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchProblems()
      .then(setProblems)
      .catch((e) => setError(e instanceof Error ? e.message : '加载失败'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="section-page">
      <div className="section-page-header">
        <h1>题库</h1>
        <span className="section-page-sub">{problems.length} 道题</span>
      </div>

      {loading && <p className="muted">加载中…</p>}
      {error && <p className="error">{error}</p>}

      {!loading && !error && (
        <div className="problem-table-wrap">
          <table className="problem-table">
            <thead>
              <tr>
                <th>编号</th>
                <th>标题</th>
                <th>难度</th>
                <th>标签</th>
                <th className="num">提交数</th>
                <th className="num">通过率</th>
              </tr>
            </thead>
            <tbody>
              {problems.map((p) => (
                <tr key={p.id} onClick={() => onSelect(p.id)}>
                  <td className="problem-id-cell">#{p.id}</td>
                  <td className="problem-title-cell">{p.title}</td>
                  <td>
                    <span className={`badge badge-${p.difficulty}`}>{DIFF_TEXT[p.difficulty]}</span>
                  </td>
                  <td>
                    {p.tags.map((t) => <span key={t} className="tag">{t}</span>)}
                  </td>
                  <td className="num">{formatTotal(p)}</td>
                  <td className={`num ${p.totalSubmissions === 0 ? 'cell-empty' : ''}`}>
                    {formatRate(p)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}