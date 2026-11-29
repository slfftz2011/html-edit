import type { ExampleItem, ResourceItem, View } from '../types';

interface Props {
  view: Exclude<View, 'editor'>;
  examples: ExampleItem[];
  resources: ResourceItem[];
  onLoadExample: (code: string) => void;
  onBack: () => void;
}

export function SectionPage({ view, examples, resources, onLoadExample, onBack }: Props) {
  return (
    <div className="section-page">
      <div className="section-page-header">
        <button className="btn" onClick={onBack}>← 返回编辑器</button>
        <h1>{view === 'examples' ? '学习示例' : '学习资源'}</h1>
      </div>

      <div className="section-page-grid">
        {view === 'examples'
          ? examples.map((ex) => (
              <article key={ex.id} className="example-card">
                <h2>{ex.title}</h2>
                <p className="example-desc">{ex.desc}</p>
                <button
                  type="button"
                  className="btn btn-primary example-load"
                  onClick={() => onLoadExample(ex.code)}
                >
                  加载到编辑器 →
                </button>
              </article>
            ))
          : resources.map((r) => (
              <a
                key={r.id}
                className="example-card"
                href={r.url}
                target="_blank"
                rel="noreferrer"
              >
                <h2>{r.title}</h2>
                <p className="example-desc">{r.desc}</p>
                <span className="resource-link">打开链接 →</span>
              </a>
            ))}
      </div>
    </div>
  );
}