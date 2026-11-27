import { H2, Points } from '../doc/Doc';
import styles from './Note.module.css';

export function MultiviewNote() {
  return (
    <>
      <H2>배경</H2>
      <p>
        태고의 달인 매장들이 YouTube로 방송하는 라이브를 한 화면에 모아 보는 웹입니다. ASP.NET Core(.NET 10) API와
        React 빌드를 컨테이너 하나로 Azure Container Apps에 올리고, 소리 있는 자동 재생이 필요한 경우를 위해 Tauri
        데스크톱 셸도 만들었습니다. 매장 추가는 <code className={styles.inline}>venues.json</code>만 고치면 되고,
        재시작 없이 반영됩니다(<code className={styles.inline}>reloadOnChange</code> + <code className={styles.inline}>ChangeToken.OnChange</code>).
      </p>

      <H2>문제 1. YouTube API 쿼터</H2>
      <p>
        YouTube Data API의 하루 한도는 10,000 unit이고, 라이브 검색에 흔히 쓰는 <code className={styles.inline}>search.list</code>는
        한 번에 100 unit입니다. 매장마다 1분 간격으로 확인하면 한도를 금방 넘습니다.
      </p>
      <Points
        points={[
          { text: <>채널 업로드 재생목록을 <code className={styles.inline}>playlistItems.list</code>(1 unit)로 읽고, 영상 최대 50개의 상태를 <code className={styles.inline}>videos.list</code>(1 unit)로 한 번에 확인하도록 설계했습니다.</>, result: '폴링 1회 비용 100 unit → 2 unit' },
          { text: '영업 중에는 60초, 영업 외에는 600초 간격으로 확인하고, 개점 30분 전부터 다시 60초로 돌립니다.' },
          { text: '폴링 결과는 모든 사용자가 공유하고, 수동 새로고침은 매장당 60초 쿨다운을 두었습니다.', result: '사용자 수가 늘어도 쿼터 사용량은 그대로' },
          { text: '서버 시작 시 예상 쿼터를 로그로 남기고, 여유가 20% 아래면 경고합니다. 복제본이 2개가 되면 쿼터도 두 배가 되므로 최대 복제본을 1로 고정했습니다.' },
        ]}
      />

      <H2>문제 2. 모바일에서 플레이어가 많을 때</H2>
      <p>
        한 화면에 9개 매장을 띄우면 모바일에서 스크롤할 때마다 플레이어가 새로 만들어지고 메모리가 크게 늘었습니다.
      </p>
      <Points
        points={[
          { text: '동시에 재생하는 타일을 최대 2개로 제한하고, 유지하는 플레이어를 최대 4개로 두어 오래된 것부터 회수(LRU)했습니다.' },
          { text: '앱이 백그라운드로 간 지 3분이 지나면 플레이어를 해제하고, 메모리 4GB 미만 기기에서는 1개만 재생합니다.' },
        ]}
      />
      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <caption>실제 매장 9곳 화면, iPhone 15 Pro 에뮬레이션, 20초 스크롤, 3~4회 평균</caption>
          <thead><tr><th scope="col">항목</th><th scope="col">전</th><th scope="col">후</th></tr></thead>
          <tbody>
            <tr><th scope="row">동시 재생</th><td>5</td><td>2</td></tr>
            <tr><th scope="row">20초 동안 만든 플레이어</th><td>23~25</td><td>4</td></tr>
            <tr><th scope="row">CPU</th><td>1.05 코어</td><td>0.84 코어 (−20%)</td></tr>
            <tr><th scope="row">최대 메모리</th><td>1,235MB</td><td>802MB (−35%)</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        데스크톱에서는 가장 긴 멈춤이 133ms에서 34ms로 줄었습니다. 대신 50초 동안 거칠게 스크롤하면 플레이어 생성이
        70회에서 100회로 늘었는데, 페이지 JS 메모리가 70MB에서 30MB로 줄어 이 비용은 감수했습니다. 실기기 확인은
        아직 남아 있습니다.
      </p>

      <H2>테스트와 배포</H2>
      <p>
        백엔드는 xUnit, 프론트엔드는 Vitest, E2E는 Playwright(Chromium·WebKit)로 테스트하고 GitHub Actions에서
        실행합니다. main 브랜치는 dev 환경에만 자동 배포하고, 운영(prod)에는 같은 이미지 태그를 직접 올립니다.
        Claude Code로 작성한 코드도 이 테스트와 변경 전후 측정을 통과해야 반영합니다.
      </p>
    </>
  );
}
