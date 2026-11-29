import type { JudgeResult } from '../judge/types';

interface Props {
  result: JudgeResult;
}

export function JudgeResultPanel({ result }: Props) {
  const passClass = result.passed ? 'is-pass' : 'is-fail';
  return (
    <div className="judge-result">
      <div className="judge-summary">
        <span className={`judge-score ${passClass}`}>{result.score}</span>
        <div className="judge-progress">
          <div
            className={`judge-progress-bar ${passClass}`}
            style={{ width: `${result.score}%` }}
          />
        </div>
        <span className="judge-summary-meta">
          {result.passedCount} / {result.total} · {result.durationMs}ms
        </span>
      </div>
      <div className="judge-items">
        {result.items.map((item) => (
          <div
            key={item.id}
            className={`judge-item ${item.passed ? 'is-pass' : 'is-fail'}`}
          >
            <span className="judge-icon" aria-hidden>
              {item.passed ? '✓' : '✗'}
            </span>
            <div className="judge-item-body">
              <div className="judge-item-desc">{item.description}</div>
              {item.message && <div className="judge-item-msg">{item.message}</div>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}