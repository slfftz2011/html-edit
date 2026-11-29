import Editor from '@monaco-editor/react';

interface Props {
  value: string;
  onChange: (value: string) => void;
  theme: string;
}

export function CodeEditor({ value, onChange, theme }: Props) {
  return (
    <div className="editor-container">
      <Editor
        height="100%"
        language="html"
        theme={theme}
        value={value}
        onChange={(v) => onChange(v ?? '')}
        options={{
          minimap: { enabled: false },
          fontSize: 14,
          wordWrap: 'on',
          automaticLayout: true,
          tabSize: 2,
          scrollBeyondLastLine: false,
          renderWhitespace: 'selection',
          padding: { top: 12, bottom: 12 },
          roundedSelection: true,
          smoothScrolling: true,
        }}
      />
    </div>
  );
}