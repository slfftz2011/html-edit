import { useState } from 'react';
import type { ExampleItem, ResourceItem } from '../types';

interface Props {
  examples: ExampleItem[];
  resources: ResourceItem[];
  onLoadExample: (code: string) => void;
}

export function ResourceSection({ examples, resources, onLoadExample }: Props) {
  const [open, setOpen] = useState(true);

  return (
    <section className={`resource-section ${open ? 'is-open' : ''}`}>
      <button
        type="button"
        className="resource-toggle"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
      >
        <span className="resource-toggle-label">
          <span className="resource-toggle-icon" aria-hidden>📚</span>
          学习示例 & 学习资源
        </span>
        <span className={`chevron ${open ? 'is-open' : ''}`} aria-hidden>▾</span>
      </button>

      <div className="resource-body">
        <div className="resource-grid">
          <div className="resource-group">
            <h2>学习示例</h2>
            <ul className="resource-list">
              {examples.map((ex) => (
                <li key={ex.id}>
                  <button
                    type="button"
                    className="resource-card"
                    onClick={() => onLoadExample(ex.code)}
                  >
                    <span className="resource-card-title">{ex.title}</span>
                    <span className="resource-card-action">加载 →</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="resource-group">
            <h2>学习资源</h2>
            <ul className="resource-list">
              {resources.map((r) => (
                <li key={r.id}>
                  <a
                    className="resource-card"
                    href={r.url}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <span className="resource-card-title">{r.title}</span>
                    <span className="resource-card-desc">{r.desc}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}