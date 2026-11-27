import { H2, Points } from '../doc/Doc';

export function DotNet5MigrationNote() {
  return (
    <>
      <H2>배경</H2>
      <p>
        포디리플레이코리아의 4D 리플레이 솔루션은 .NET Framework 4.8 기반 WPF·WinForms 프로젝트로 운영되고
        있었습니다. 2023년 5월, 이 프로젝트를 .NET 5로 옮기는 작업을 혼자 맡았습니다.
      </p>

      <H2>한 일</H2>
      <Points
        points={[
          { text: '.NET Upgrade Assistant로 운영 중인 .NET Framework 4.8 WPF·WinForms 프로젝트를 .NET 5로 전환했습니다.' },
          { text: '남아 있던 WinForms 화면을 WPF로 옮겨 UI 기술을 WPF 하나로 맞췄습니다.' },
          { text: 'GDI+ 등 .NET 5와 호환되지 않는 API를 대체 구현했습니다.' },
        ]}
      />

      <H2>결과</H2>
      <Points points={[{ text: '운영 중인 제품을 멈추지 않고 전환했습니다.', result: '.NET 5 전환 완료 (단독)' }]} />

      <H2>이후</H2>
      <p>
        엘케이벤쳐스에서는 6년 이상 운영된 .NET Framework·WinForms 키오스크 솔루션을 .NET 6·WPF·MVVM으로 다시
        작성하면서, 이때의 경험을 바탕으로 결제·카메라·이벤트 로직을 DI 서비스로 분리했습니다.
      </p>
    </>
  );
}
