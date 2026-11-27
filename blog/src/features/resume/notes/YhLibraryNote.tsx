import { H2 } from '../doc/Doc';
import styles from './Note.module.css';

const modules: [string, string, string][] = [
  ['Framing', 'IFrameCodec (Delimiter · LengthPrefixed · FixedSize), FramedStreamClient', '49'],
  ['Serialization', 'JSON · XML · YAML · Protobuf · MessagePack, IBinarySerializer', '61'],
  ['Http', 'ApiClient: 재시도, multipart, 인증', '65'],
  ['Grpc', 'GrpcChannelFactory: deadline, 인증 메타데이터, 재시도 설정', '26'],
  ['Sockets', 'TCP 프레임 클라이언트·서버, UDP', '21'],
  ['Serial', 'RS-232 래퍼', '—'],
  ['Mdb', '자판기 버스(MDB) 프레임·체크섬, 전송 계층과 분리된 IMdbTransport', '40'],
  ['Native', 'P/Invoke 도우미: NativeDll, 마샬링 RAII, Win32/HRESULT', '42'],
  ['Shared', '공통 상수 (AuthScheme, RetryDefaults)', '—'],
];

export function YhLibraryNote() {
  return (
    <>
      <H2>배경</H2>
      <p>
        키오스크 일을 하면서 RS232, MDB, TCP 같은 장비 통신과 프레이밍·직렬화 코드를 반복해서 다뤘습니다. 이 코드를
        .NET 10 라이브러리로 나눠 정리하고, 모듈마다 테스트를 붙였습니다.
      </p>

      <H2>구조</H2>
      <p>
        Serial, Mdb, Sockets는 모두 Framing 위에서 동작합니다. 장비마다 다른 것은 프레임 규칙(구분자, 길이 접두,
        고정 길이)이라서, 그 부분만 <code className={styles.inline}>IFrameCodec</code> 구현으로 바꿔 끼우게 했습니다.
        MDB는 전송 계층을 <code className={styles.inline}>IMdbTransport</code>로 분리해 실제 포트 없이도 테스트할 수 있습니다.
      </p>
      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <caption>9개 모듈과 MSTest 테스트 수 (합계 304)</caption>
          <thead><tr><th scope="col">모듈</th><th scope="col">내용</th><th scope="col">테스트</th></tr></thead>
          <tbody>
            {modules.map(([name, desc, tests]) => (
              <tr key={name}><th scope="row">{name}</th><td>{desc}</td><td>{tests}</td></tr>
            ))}
          </tbody>
        </table>
      </div>

      <H2>구성</H2>
      <p>
        .slnx 솔루션과 Central Package Management로 패키지 버전을 한곳에서 관리하고, net10.0-windows WPF 데모 앱을
        함께 두었습니다. 직렬화기는 기본값, 호출자 옵션, <code className={styles.inline}>CreateDefaultOptions()</code> 세
        가지 방식으로 만들 수 있습니다.
      </p>
    </>
  );
}
