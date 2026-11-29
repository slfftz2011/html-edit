import type { ThemeName, View } from '../types';

interface Props {
  view: View;
  onViewChange: (v: View) => void;
  onRun: () => void;
  onReset: () => void;
  onClear: () => void;
  onDownload: () => void;
  theme: ThemeName;
  setTheme: (t: ThemeName) => void;
}

const THEMES: { key: ThemeName; label: string }[] = [
  { key: 'light', label: '浅色' },
  { key: 'dark', label: '深色' },
  { key: 'bright', label: '明亮' },
];

const VIEWS: { key: View; label: string }[] = [
  { key: 'editor', label: '编辑器' },
  { key: 'problems', label: '题库' },
  { key: 'examples', label: '示例' },
  { key: 'resources', label: '资源' },
];

export function Toolbar(props: Props) {
  const { view, onViewChange, onRun, onReset, onClear, onDownload, theme, setTheme } = props;

  return (
    <header className="toolbar">
      <div className="toolbar-brand">
        <span className="brand-mark" aria-hidden>&lt;/&gt;</span>
        <span className="brand-name">HTML Edit</span>
      </div>

      <nav className="view-switch" aria-label="视图切换">
        {VIEWS.map((v) => (
          <button
            key={v.key}
            type="button"
            className={`view-btn ${view === v.key ? 'is-active' : ''}`}
            onClick={() => onViewChange(v.key)}
          >
            {v.label}
          </button>
        ))}
      </nav>

      {view === 'editor' && (
        <div className="toolbar-actions">
          <button className="btn btn-primary" onClick={onRun} title="Ctrl / Cmd + Enter">
            <span className="btn-icon" aria-hidden>▶</span>
            运行
          </button>
          <button className="btn" onClick={onReset}>重置</button>
          <button className="btn" onClick={onClear}>清空</button>
          <button className="btn" onClick={onDownload}>下载</button>
        </div>
      )}

      <div className="theme-switch" role="group" aria-label="切换主题">
        {THEMES.map((t) => (
          <button
            key={t.key}
            type="button"
            className={`theme-dot ${theme === t.key ? 'is-active' : ''}`}
            onClick={() => setTheme(t.key)}
            title={t.label}
            aria-label={t.label}
            aria-pressed={theme === t.key}
          >
            <span className={`dot dot-${t.key}`} />
          </button>
        ))}
      </div>
    </header>
  );
}