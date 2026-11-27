import { PaymentDiagram } from '../diagrams/PaymentDiagram';
import { H2, Points } from '../doc/Doc';
import styles from './Note.module.css';

export function PaymentNote() {
  return (
    <>
      <H2>배경</H2>
      <p>
        인생네컷 키오스크의 결제 영역을 2023년 9월부터 2026년 4월까지 혼자 맡았습니다. 국내 VAN(KSNET, KICC, NICEPay),
        간편결제(PAYCO, KakaoPay, MYPG), 해외 단말(QRIS, Global Payments, NZ Payments, Spectra, Nayax, PAX), 현금까지
        구현체가 32개였고, 이 모듈은 30개국 이상 매장의 키오스크에 배포되어 있습니다. 결제기마다 통신 방식도 REST,
        RS232, MDB로 달랐습니다.
      </p>

      <H2>한 일</H2>
      <Points
        points={[
          { text: '결제 구현체를 추상 클래스(Abstract Class) 기반으로 전환해, 승인·취소 같은 공통 흐름을 기반 클래스에 두고 결제사별 차이만 구현체에 남겼습니다.' },
          { text: 'Attribute 기반 리플렉션으로 결제 수단을 필터링할 수 있도록 통합했습니다. 구현체에 붙인 Attribute를 읽어 매장에서 쓸 결제 수단만 골라 씁니다.' },
          { text: '결제사별 승인·취소 응답을 재현하는 테스트 도구를 만들어, 실물 단말기 없이 개발 PC에서 결제 흐름을 확인했습니다.' },
          { text: '고정 IP 등록이 필요한 결제사(KakaoPay 등)를 위해 FastAPI + Docker Proxy 서버를 AWS EC2에 배포하고, 고정 IP를 결제사 화이트리스트에 등록했습니다. 고정 IP가 필요한 결제 수단은 모두 이 서버를 거칩니다.' },
        ]}
      />
      <PaymentDiagram />

      <pre className={styles.code}><code>{`// 설명용 코드: 실제 클래스·Attribute 이름과 다릅니다.
[Payment("KSNET")]
public sealed class KsnetPayment : PaymentBase { /* 결제사별 통신만 구현 */ }

var payments = typeof(PaymentBase).Assembly.GetTypes()
    .Where(t => t.IsSubclassOf(typeof(PaymentBase)) && !t.IsAbstract)
    .Where(t => t.GetCustomAttribute<PaymentAttribute>() is { } a
                && enabledPayments.Contains(a.Name));`}</code></pre>

      <H2>결과</H2>
      <Points
        points={[
          { text: '2023년부터 미국 결제기, 중국 간편결제, 팔찌형 결제 등 신규 결제 수단을 계속 연동했습니다.', result: '현재 구현체 32개, 30개국 이상 매장 배포' },
          { text: '결제 흐름 확인이 단말기 유무에 묶이지 않게 됐습니다.', result: '실물 단말기 없이 개발 PC에서 검증' },
        ]}
      />

      <H2>운영 메모</H2>
      <p>
        매장 로그는 log4net으로 남겼습니다. Datadog도 검토했지만 매장마다 에이전트를 설치해야 해서, 비용과 키오스크
        PC 리소스 부담 때문에 보류했습니다.
      </p>
    </>
  );
}
