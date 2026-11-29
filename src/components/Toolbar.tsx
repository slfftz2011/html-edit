import type { ThemeName } from '../types';

interface Props {
  onRun: () => void;
  onReset: () => void;
  onClear: () => void;
  onDownload: () => void;
  onFullscreen: () => void;
  theme: ThemeName;
  setTheme: (t: ThemeName) => void;
}

const THEMES: { key: ThemeName; label: string }[] = [
  { key: 'light', label: '浅色' },
  { key: 'dark', label: '深色' },
  { key: 'bright', label: '明亮' },
];

export function Toolbar(props: Props) {
  const { onRun, onReset, onClear, onDownload, onFullscreen, theme, setTheme } = props;

  return (
    <header className="toolbar">
      <div className="toolbar-brand">
        <span className="brand-mark" aria-hidden>&lt;/&gt;</span>
        <span className="brand-name">HTML Edit</span>
      </div>

      <div className="toolbar-actions">
        <button className="btn btn-primary" onClick={onRun} title="Ctrl / Cmd + Enter">
          <span className="btn-icon" aria-hidden>▶</span>
          运行
        </button>
        <button className="btn" onClick={onReset}>重置</button>
        <button className="btn" onClick={onClear}>清空</button>
        <button className="btn" onClick={onDownload}>下载</button>
        <button className="btn" onClick={onFullscreen}>全屏</button>
      </div>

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