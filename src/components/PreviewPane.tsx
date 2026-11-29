interface Props {
  html: string;
  runKey: number;
}

export function PreviewPane({ html, runKey }: Props) {
  return (
    <iframe
      key={runKey}
      title="preview"
      className="preview-frame"
      sandbox="allow-scripts allow-modals"
      srcDoc={html}
    />
  );
}