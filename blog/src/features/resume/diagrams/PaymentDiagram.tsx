import { cx } from '../../../utils/cx';
import styles from './Diagram.module.css';

const impls = ['KSNET', 'KICC', 'NICEPay', 'KakaoPay', '해외 단말', '현금'];

/** Payment module: abstract base, attribute-filtered implementations, fixed-IP proxy. */
export function PaymentDiagram() {
  return (
    <figure className={styles.figure}>
      <svg className={styles.svg} viewBox="0 0 720 300" role="img" aria-labelledby="payment-diagram-title">
        <title id="payment-diagram-title">
          키오스크 앱이 Attribute 리플렉션으로 결제 수단을 골라 추상 클래스 기반 구현체를 사용하고, 고정 IP가 필요한 결제사는 EC2 프록시를 거치는 구조
        </title>
        <defs>
          <marker id="pay-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M0 0 L8 4 L0 8 z" className={styles.head} />
          </marker>
          <marker id="pay-arrow-key" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M0 0 L8 4 L0 8 z" className={styles.headKey} />
          </marker>
        </defs>

        <rect x="20" y="24" width="160" height="54" rx="6" className={styles.box} />
        <text x="100" y="48" textAnchor="middle" className={styles.label}>키오스크 앱</text>
        <text x="100" y="66" textAnchor="middle" className={styles.sub}>매장 설정</text>

        <path d="M180 51 H 300" className={styles.edgeKey} markerEnd="url(#pay-arrow-key)" />
        <text x="240" y="40" textAnchor="middle" className={styles.edgeLabel}>Attribute 리플렉션</text>
        <text x="240" y="68" textAnchor="middle" className={styles.edgeLabel}>결제 수단 필터링</text>

        <rect x="304" y="24" width="200" height="54" rx="6" className={styles.key} />
        <text x="404" y="48" textAnchor="middle" className={cx(styles.label, styles.mono)}>abstract PaymentBase</text>
        <text x="404" y="66" textAnchor="middle" className={styles.sub}>승인 · 취소 공통 흐름</text>

        <path d="M404 78 V 118" className={styles.edge} markerEnd="url(#pay-arrow)" />
        <text x="414" y="104" className={styles.sub}>상속</text>

        {impls.map((name, i) => (
          <g key={name}>
            <rect x={20 + i * 115} y="122" width="105" height="40" rx="6" className={styles.box} />
            <text x={72 + i * 115} y="147" textAnchor="middle" className={styles.label}>{name}</text>
          </g>
        ))}
        <text x="700" y="180" textAnchor="end" className={styles.sub}>구현체 32개 · 30개국 이상 매장 배포</text>

        <path d="M362 162 V 230 H 430" className={styles.edge} markerEnd="url(#pay-arrow)" />
        <text x="372" y="196" className={styles.sub}>고정 IP 필요 시</text>

        <rect x="434" y="206" width="150" height="50" rx="6" className={styles.box} />
        <text x="509" y="228" textAnchor="middle" className={styles.label}>Proxy 서버</text>
        <text x="509" y="245" textAnchor="middle" className={styles.sub}>FastAPI · Docker · EC2</text>

        <path d="M584 231 H 616" className={styles.edge} markerEnd="url(#pay-arrow)" />
        <rect x="620" y="206" width="80" height="50" rx="6" className={styles.box} />
        <text x="660" y="228" textAnchor="middle" className={styles.label}>결제사</text>
        <text x="660" y="245" textAnchor="middle" className={styles.sub}>IP 화이트리스트</text>
      </svg>
      <figcaption className={styles.caption}>결제 모듈 구조 (클래스 이름은 설명용)</figcaption>
    </figure>
  );
}
