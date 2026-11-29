import { useCallback, useRef, useState } from 'react';
import { CodeEditor } from './components/CodeEditor';
import { PreviewPane } from './components/PreviewPane';
import { Toolbar } from './components/Toolbar';
import { StatusBar } from './components/StatusBar';
import { SectionPage } from './components/SectionPage';
import { ProblemsPage } from './components/ProblemsPage';
import { ProblemDetailPage } from './components/ProblemDetailPage';
import { useTheme } from './hooks/useTheme';
import { useDraft } from './hooks/useDraft';
import { useHotkey } from './hooks/useHotkey';
import { INITIAL_CODE, EXAMPLES } from './data/examples';
import { RESOURCES } from './data/resources';
import type { View } from './types';

export default function App() {
  const { theme, setTheme, monacoTheme } = useTheme();
  const { code, setCode, clearDraft } = useDraft(INITIAL_CODE);
  const [runKey, setRunKey] = useState(0);
  const [view, setView] = useState<View>('editor');
  const [activeProblemId, setActiveProblemId] = useState<string | null>(null);
  const editorPaneRef = useRef<HTMLElement>(null);
  const previewPaneRef = useRef<HTMLElement>(null);

  const run = useCallback(() => setRunKey((k) => k + 1), []);
  useHotkey({ key: 'Enter', ctrl: true }, run);

  const reset = () => { clearDraft(); setCode(INITIAL_CODE); };
  const clear = () => { clearDraft(); setCode(''); };

  const loadExample = (exampleCode: string) => {
    setCode(exampleCode);
    setView('editor');
    setRunKey((k) => k + 1);
  };

  const download = () => {
    const blob = new Blob([code], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'index.html';
    a.click();
    URL.revokeObjectURL(url);
  };

  const toggleFullscreen = (el: HTMLElement | null) => {
    if (!el) return;
    if (document.fullscreenElement === el) {
      document.exitFullscreen();
    } else {
      el.requestFullscreen();
    }
  };

  const changeView = (v: View) => {
    setView(v);
    if (v !== 'problems') setActiveProblemId(null);
  };

  return (
    <div className="app">
      <Toolbar
        view={view}
        onViewChange={changeView}
        onRun={run}
        onReset={reset}
        onClear={clear}
        onDownload={download}
        theme={theme}
        setTheme={setTheme}
      />

      {view === 'editor' && (
        <main className="workspace">
          <section className="pane" ref={editorPaneRef}>
            <div className="pane-header">
              <span className="pane-title">HTML</span>
              <button
                className="pane-btn"
                onClick={() => toggleFullscreen(editorPaneRef.current)}
                title="全屏编辑区"
              >
                全屏
              </button>
            </div>
            <div className="pane-body">
              <CodeEditor value={code} onChange={setCode} theme={monacoTheme} />
            </div>
            <StatusBar code={code} />
          </section>

          <section className="pane" ref={previewPaneRef}>
            <div className="pane-header">
              <span className="pane-title">预览</span>
              <button
                className="pane-btn"
                onClick={() => toggleFullscreen(previewPaneRef.current)}
                title="全屏预览区"
              >
                全屏
              </button>
            </div>
            <div className="pane-body">
              <PreviewPane html={code} runKey={runKey} />
            </div>
          </section>
        </main>
      )}

      {(view === 'examples' || view === 'resources') && (
        <SectionPage
          view={view}
          examples={EXAMPLES}
          resources={RESOURCES}
          onLoadExample={loadExample}
          onBack={() => setView('editor')}
        />
      )}

      {view === 'problems' && (
        activeProblemId ? (
          <ProblemDetailPage
            problemId={activeProblemId}
            monacoTheme={monacoTheme}
            onBack={() => setActiveProblemId(null)}
          />
        ) : (
          <ProblemsPage onSelect={setActiveProblemId} />
        )
      )}
    </div>
  );
}