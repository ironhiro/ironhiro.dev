import styles from './Diagram.module.css';

/** 포키2: web UI talks to the WPF host over the WebView2 bridge; hardware goes over Named Pipe. */
export function HybridDiagram() {
  return (
    <figure className={styles.figure}>
      <svg className={styles.svg} viewBox="0 0 720 150" role="img" aria-labelledby="hybrid-diagram-title">
        <title id="hybrid-diagram-title">
          React 웹 UI와 WPF 호스트는 WebView2 브리지로, WPF 호스트와 하드웨어 연동은 Named Pipe로 통신하는 구조
        </title>
        <defs>
          <marker id="hy-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0 0 L8 4 L0 8 z" className={styles.headKey} />
          </marker>
        </defs>

        <rect x="20" y="40" width="170" height="64" rx="6" className={styles.box} />
        <text x="105" y="67" textAnchor="middle" className={styles.label}>웹 UI (React)</text>
        <text x="105" y="86" textAnchor="middle" className={styles.sub}>프론트엔드 팀 · 별도 배포</text>

        <path d="M194 72 H 272" className={styles.edgeKey} markerStart="url(#hy-arrow)" markerEnd="url(#hy-arrow)" />
        <text x="233" y="60" textAnchor="middle" className={styles.edgeLabel}>WebView2</text>
        <text x="233" y="94" textAnchor="middle" className={styles.edgeLabel}>브리지</text>

        <rect x="276" y="40" width="170" height="64" rx="6" className={styles.key} />
        <text x="361" y="67" textAnchor="middle" className={styles.label}>WPF 호스트</text>
        <text x="361" y="86" textAnchor="middle" className={styles.sub}>.NET 8</text>

        <path d="M450 72 H 528" className={styles.edgeKey} markerStart="url(#hy-arrow)" markerEnd="url(#hy-arrow)" />
        <text x="489" y="60" textAnchor="middle" className={styles.edgeLabel}>Named</text>
        <text x="489" y="94" textAnchor="middle" className={styles.edgeLabel}>Pipe</text>

        <rect x="532" y="40" width="170" height="64" rx="6" className={styles.box} />
        <text x="617" y="67" textAnchor="middle" className={styles.label}>하드웨어 연동</text>
        <text x="617" y="86" textAnchor="middle" className={styles.sub}>장비 제어</text>
      </svg>
      <figcaption className={styles.caption}>포키2 통신 구조</figcaption>
    </figure>
  );
}
