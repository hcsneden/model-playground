import styles from './PromptPanel.module.css';

interface Props {
  panelId?: 'A' | 'B';
  response: string;
  isLoading: boolean;
  error: string;
  usage?: { input: number; output: number };
}

export default function PromptPanel({ panelId, response, isLoading, error, usage }: Props) {
  return (
    <div className={styles.panel}>
      <div className={styles.header}>
        <div className={styles.labelGroup}>
          <span className={styles.label}>Output</span>
          {panelId && <span className={styles.panelBadge}>{panelId}</span>}
        </div>
        {usage && (
          <span className={styles.tokenCount}>
            {usage.input.toLocaleString()} in / {usage.output.toLocaleString()} out
          </span>
        )}
      </div>
      <div className={styles.body}>
        {error ? (
          <p className={styles.error}>{error}</p>
        ) : isLoading ? (
          <p className={styles.empty}>Running…</p>
        ) : response ? (
          <pre className={styles.text}>{response}</pre>
        ) : (
          <p className={styles.empty}>model output will appear here</p>
        )}
      </div>
    </div>
  );
}
