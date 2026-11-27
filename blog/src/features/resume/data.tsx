import type {
  EditorTab,
  EmailParts,
  ExplorerNode,
  IconLink,
  InfoRow,
  Job,
  NoteMeta,
  SideProject,
  SkillRow,
} from '../../types/resume';
import { PaymentDiagram } from './diagrams/PaymentDiagram';
import { HybridDiagram } from './diagrams/HybridDiagram';

export const GITHUB_URL = 'https://github.com/ironhiro';
/** Fill in to show the LinkedIn icon; left empty it is hidden. */
export const LINKEDIN_URL = 'https://www.linkedin.com/in/yonghyun-cho-16b6a618b/';

export const email: EmailParts = { user: 'iuncehiro', domain: 'gmail.com' };

export const meta = {
  title: '조용현 · C#/.NET 개발자',
  description: 'C#·WPF 중심 Windows 애플리케이션 개발자 조용현의 이력서와 설계·트러블슈팅 노트.',
};

export const profile = {
  name: '조용현',
  nameEn: 'Yonghyun Cho · ironhiro',
  role: 'C#/.NET 개발자 · 경력 5년 6개월',
  intro: 'C#·WPF 위주로 개발을 맡아 왔지만, 회사마다 다른 도메인을 빠르게 소화해 개발팀을 이끌어 온 경험이 있습니다. 운영 중인 시스템을 한 번에 갈아엎기보다 점진적으로 개선하며, 팀원들과 시너지를 낼 수 있는 방식으로 일하고 싶습니다.',
};

export const notes: NoteMeta[] = [
  {
    slug: 'payment',
    file: 'Payment.md',
    title: '결제 구현체 32개를 추상 클래스와 Attribute로 정리하기',
    summary: '국내 VAN부터 해외 단말기까지 결제 구현체를 하나의 기반 클래스로 묶고, 리플렉션으로 결제 수단을 골라 쓰게 한 과정.',
  },
  {
    slug: 'dotnet5-migration',
    file: 'DotNet5Migration.md',
    title: '.NET Framework 4.8 → .NET 5 단독 마이그레이션',
    summary: '운영 중인 WPF·WinForms 프로젝트를 혼자 .NET 5로 옮기며 비호환 API를 대체한 기록.',
  },
  {
    slug: 'multiview',
    file: 'Multiview.md',
    title: 'YouTube API 폴링 비용 1/50, 모바일 메모리 35% 절감',
    summary: '라이브 여러 개를 한 화면에 띄우는 웹에서 API 쿼터와 모바일 리소스 문제를 푼 과정.',
  },
  {
    slug: 'yhlibrary',
    file: 'YhLibrary.md',
    title: '장비 통신 코드를 라이브러리로 정리하기',
    summary: '실무에서 다룬 RS232·MDB·TCP 통신과 프레이밍·직렬화를 .NET 10 라이브러리로 나눈 구조.',
  },
];

export const noteHref = (slug: string) => `/notes/${slug}`;

export const tabs: EditorTab[] = [
  { name: 'README.md', href: '/' },
  { name: 'Experience.md', href: '/experience' },
  { name: 'Projects.md', href: '/projects' },
];

export const explorer: ExplorerNode[] = [
  {
    name: 'Resume',
    icon: 'folder',
    children: tabs.map((t) => ({ name: t.name, icon: 'md' as const, href: t.href })),
  },
  {
    name: 'Notes',
    icon: 'folder',
    children: notes.map((n) => ({ name: n.file, icon: 'md' as const, href: noteHref(n.slug) })),
  },
];

export const links: IconLink[] = [
  { label: 'GitHub', href: GITHUB_URL, icon: 'github' as const },
  { label: 'LinkedIn', href: LINKEDIN_URL, icon: 'linkedin' as const },
].filter((l) => l.href);

export const skills: SkillRow[] = [
  { label: '주력', items: 'C#, .NET / .NET Framework, WPF, XAML, MVVM, DI, MSSQL' },
  { label: '장비 · 통신', items: 'RS232, MDB, TCP Socket, REST API, Named Pipe, P/Invoke, Canon EDSDK' },
  { label: '영상 · 서버', items: 'OpenCV, FFmpeg, LUT · ASP.NET Core, FastAPI, Docker, AWS EC2 · S3' },
  { label: '테스트 · 협업', items: 'xUnit, MSTest, Playwright, GitHub Actions, Git, Jira, Confluence, Notion, monday.com, log4net' },
];

export const jobs: Job[] = [
  {
    id: 'lkventures',
    company: '엘케이벤쳐스 (인생네컷)',
    role: '개발1팀 대리',
    period: '2023.09 ~ 2026.04',
    meta: '2년 8개월 · 정규직',
    about: "셀프 사진관 브랜드 '인생네컷' 운영사 · 키오스크 Windows 솔루션 개발, 결제 모듈 단독 담당 · 협업 도구: Notion → monday.com (전사 전환)",
    highlight: '결제 구현체 32개 단독 개발·유지보수, 30개국 이상 매장 배포 · WinForms 솔루션 .NET 6·WPF 재작성',
    items: [
      {
        title: '결제 모듈 단독 개발·유지보수',
        period: '2023.09 ~ 2026.04',
        tech: 'C#, .NET 6, RS232, MDB, REST, FastAPI, Docker, AWS EC2',
        collab: '결제사와 고정 IP 화이트리스트 등록',
        points: [
          {
            text: '결제 구현체를 추상 클래스(Abstract Class) 기반으로 전환하고, Attribute 기반 리플렉션으로 결제 수단을 필터링할 수 있도록 통합했습니다.',
            result: '2023년부터 신규 결제 수단 지속 연동 (미국 결제기·중국 간편결제·팔찌형 결제 등). 현재 구현체 32개, 30개국 이상 매장 배포',
          },
          { text: '국내 VAN(KSNET, KICC, NICEPay) · 간편결제(PAYCO, KakaoPay, MYPG) · 해외(QRIS, Global Payments, NZ Payments, Spectra, Nayax, PAX) · 현금' },
          { text: '결제사별 승인·취소 응답을 재현하는 테스트 도구 개발', result: '실물 단말기 없이 개발 PC에서 결제 흐름 검증' },
          {
            text: '고정 IP 등록이 필요한 결제사(KakaoPay 등)를 위해 FastAPI + Docker Proxy 서버를 AWS EC2에 배포하고 고정 IP를 결제사 화이트리스트에 등록',
            result: '고정 IP가 필요한 결제 수단은 모두 이 서버를 거쳐 결제',
          },
        ],
        note: { label: 'Payment.md', href: noteHref('payment') },
        figure: <PaymentDiagram />,
      },
      {
        title: '키오스크 솔루션 재작성',
        period: '2023.09 ~ 2026.04',
        tech: '.NET 6, WPF, MVVM, Microsoft.Extensions.DependencyInjection, Git Submodule',
        collab: '디자인팀(LUT·이벤트 리소스), 팀 내 공통 모듈 공유',
        points: [
          {
            text: '6년 이상 운영된 .NET Framework·WinForms 솔루션을 .NET 6·WPF·MVVM으로 다시 작성하며, ViewModel에 섞인 결제·카메라·이벤트·저장소 로직을 DI 서비스로 분리하고 제품마다 복사돼 있던 얼굴 추적·배경 제거·카메라 제어 코드를 Git Submodule로 공유',
            result: '결제기·이벤트 추가 시 기존 코드 대신 구현체 등록만 변경',
          },
          {
            text: '연 10건 이상 들어오던 이벤트를 스탬프·필터·릴레이·영상연동형 4가지 공통 코드로 묶음 (예: QR로 키오스크와 모바일 웹을 잇는 릴레이 촬영)',
            result: '새 이벤트는 리소스·설정 교체 위주로 제작',
          },
          { text: <>LUT 색 보정을 외부 <code>.cube</code> 파일로 분리</>, result: '디자인팀이 코드 수정 없이 파일 교체만으로 색감 변경' },
        ],
      },
      {
        title: '장비 연동·운영 개선',
        period: '2023.09 ~ 2026.04',
        tech: 'RS232, .NET CLI, ClickOnce, AWS S3',
        points: [
          { text: '장비 응답이 늦으면 화면까지 멈춰, 비동기 명령 큐와 타임아웃·재시도를 둔 공용 시리얼 매니저 작성', result: '응답 지연 중에도 UI 유지' },
          { text: '하드웨어 불량으로 분류되던 장비 오류를 시리얼 송수신 페이로드 디코딩으로 추적', result: 'SW 원인 확인 후 코드에서 수정' },
          {
            text: 'ClickOnce 배포 대상이 FTP에서 S3로 바뀌며 생긴 수동 업로드를 .NET CLI로 자동화',
            result: '수동 업로드 단계 제거, 업로드 후 체크섬으로 배포 파일 검증',
          },
        ],
      },
      {
        title: '포키2 하이브리드 전환',
        period: '2025.12 ~ 2026.04',
        tech: '.NET 8, WPF, WebView2 브리지 통신, Named Pipe IPC(하드웨어 연동)',
        collab: '프론트엔드 팀(React)과 네이티브↔웹 메시지 인터페이스 정의',
        points: [
          {
            text: 'WinForms 솔루션을 WPF + WebView2 하이브리드로 바꾸고, 웹 UI와 네이티브는 WebView2 브리지로, 하드웨어 연동은 Named Pipe로 통신하도록 분리',
            result: '프론트엔드 팀이 웹 UI를 키오스크 앱과 별도로 배포',
          },
        ],
        figure: <HybridDiagram />,
      },
    ],
  },
  {
    id: '4dreplay',
    company: '포디리플레이코리아',
    role: 'Product Division 사원',
    period: '2021.12 ~ 2023.08',
    meta: '1년 9개월 · 정규직',
    about: '다중 카메라 기반 4D 리플레이 영상 솔루션 기업 · WPF Windows 클라이언트 개발',
    highlight: '.NET Framework 4.8 → .NET 5 마이그레이션 단독 수행 · 4D 리플레이 WPF 클라이언트',
    items: [
      {
        title: 'Windows 클라이언트 개발',
        period: '2021.12 ~ 2023.08',
        tech: 'C#, WPF, .NET 5, .NET Upgrade Assistant, TCP Socket, VLC(RTSP), OpenCV, FFmpeg, DevExpress, P/Invoke',
        collab: 'Daemon 담당 개발자와 TCP 명령·응답 연동, Jira·Confluence로 일정·문서 관리',
        points: [
          {
            text: '.NET 5 마이그레이션 (단독, 2023.05): .NET Upgrade Assistant로 .NET Framework 4.8 WPF·WinForms 프로젝트를 .NET 5로 전환, WinForms 화면을 WPF로 이전하고 GDI+ 등 비호환 API 대체',
            result: '운영 중인 제품을 .NET 5로 전환 완료',
          },
          { text: '4D 리플레이 클라이언트: 카메라 제어·녹화·송출 명령을 TCP로 Daemon에 전달하는 WPF 기능 개발, VLC 래퍼 기반 RTSP 플레이어 메모리 누수 수정, OpenCV 색 보정 개선' },
          { text: 'Media Management (2022.08~10): 선택한 카메라·시간 범위 녹화 파일을 FFmpeg로 병합·트랜스코딩·백업 (진행률, 작업 취소)' },
          { text: '4D Golf PoC (2023.05~07): 스윙 클립 자동 생성 키오스크의 WPF 클라이언트 담당, C++ 영상 처리 모듈은 P/Invoke로 연결 (Daemon은 별도 담당)' },
          { text: '템플릿 편집기 (2022.02~04): 영상 편집 스크립트를 JSON으로 작성하는 DevExpress 편집기 (자동 저장, 예상 재생 시간 표시)' },
        ],
        note: { label: 'DotNet5Migration.md', href: noteHref('dotnet5-migration') },
      },
    ],
  },
  {
    id: 'geri',
    company: '구미전자정보기술원',
    role: '실감미디어센터 위촉연구원',
    period: '2020.08 ~ 2021.08',
    meta: '1년 1개월 · 계약직',
    about: '공공 연구기관',
    highlight: 'OpenHolo PAS C++/CUDA GPU 경로 추가 · Jetson Nano 객체 탐지',
    items: [
      {
        title: '연구 개발',
        tech: 'C++, CUDA, Python, Jetson Nano, YOLOv4',
        points: [
          { text: '오픈소스 홀로그램 라이브러리 OpenHolo의 PAS CPU 코드 정리 및 C++/CUDA GPU 경로 추가, Angular Spectrum 구현 참여 (2020.08~12)' },
          { text: 'Jetson Nano + YOLOv4 객체 탐지 Python 모듈 개발 (2021.02~03)' },
        ],
      },
    ],
  },
];

export const sideProjects: SideProject[] = [
  {
    id: 'yhlibrary',
    name: 'YhLibrary',
    period: '2026',
    links: [{ label: 'GitHub', href: 'https://github.com/ironhiro/YhLibrary' }],
    summary: '실무에서 다룬 장비 통신을 정리한 .NET 10 라이브러리',
    tech: '.NET 10, C#, RS232, MDB, TCP, gRPC, MSTest',
    points: [
      { text: 'RS232·MDB·TCP·gRPC 통신과 프레이밍·직렬화 코드를 9개 모듈로 나누고, Serial·Mdb·Sockets가 같은 프레임 코덱(IFrameCodec) 위에서 동작하게 정리', result: '장비마다 프레임 규칙만 바꿔 끼우는 구조' },
      { text: '모듈별 단위 테스트 작성', result: 'MSTest 304건' },
    ],
    note: { label: 'YhLibrary.md', href: noteHref('yhlibrary') },
  },
  {
    id: 'multiview',
    name: '태고 멀티뷰',
    period: '2026.09 ~',
    links: [{ label: 'multiview.ironhiro.dev', href: 'https://multiview.ironhiro.dev' }],
    summary: '여러 매장의 YouTube 라이브를 한 화면에서 보는 웹',
    tech: 'ASP.NET Core(.NET 10), React, TypeScript, Tauri, Docker, Azure Container Apps, GitHub Actions, xUnit, Vitest, Playwright',
    points: [
      { text: 'search.list(100 unit) 대신 업로드 재생목록과 videos.list를 묶어 방송 상태를 확인하고, 폴링 결과를 모든 사용자가 공유', result: '폴링 1회 비용 100 → 2 unit, 사용자가 늘어도 쿼터 사용량 그대로' },
      { text: '모바일에서 플레이어가 많아지면 느려지는 문제를 재생 슬롯 제한과 플레이어 LRU 회수로 해결 (iPhone 15 Pro 에뮬레이션 측정)', result: '최대 메모리 1,235MB → 802MB(−35%), CPU −20%' },
      { text: '매장 목록을 설정 파일로 분리', result: '코드 수정·재배포 없이 핫리로드로 매장 추가' },
      { text: 'xUnit·Vitest·Playwright(Chromium·WebKit) 테스트를 GitHub Actions에서 실행. Claude Code로 작성한 코드도 테스트와 변경 전후 측정을 통과해야 반영' },
    ],
    shots: [
      { src: '/shots/multiview.webp', alt: '태고 멀티뷰 데스크톱 화면: 3×3 그리드에 매장별 라이브 플레이어' },
      { src: '/shots/multiview-m.webp', alt: '태고 멀티뷰 모바일 화면', narrow: true },
    ],
    note: { label: 'Multiview.md', href: noteHref('multiview') },
  },
  {
    id: 'mashil',
    name: '마실',
    period: '2026',
    links: [{ label: 'toilets-dev.ironhiro.dev', href: 'https://toilets-dev.ironhiro.dev' }],
    summary: '공중화장실 공공데이터를 정제해 주변 화장실을 찾는 지도 웹·앱',
    tech: 'ASP.NET Core 10, EF Core 10, PostgreSQL 16 + PostGIS, React 19, Flutter(Android), Kakao 로컬 API, Docker, GitHub Actions',
    points: [
      { text: '전국 5만여 곳의 공공데이터를 매일 새벽 관리번호 기준으로 upsert하고, 손상 행·건수 변화가 기준을 넘으면 반영하지 않음. 좌표·주소가 빠진 곳은 Kakao 로컬 API 워커가 큐로 나눠 보완' },
      { text: '개방 시간 표기를 서버에서 요일·공휴일·자정 넘김까지 판정하도록 정리하고, 정규화하지 못한 값은 관리자 화면에서 매핑으로 처리', result: '판정 불가 9.5% → 0.2%' },
      { text: 'PostGIS ST_DWithin으로 현재 위치 주변 화장실 검색' },
      { text: '버전 태그를 푸시하면 dev에서 검증한 이미지를 다시 빌드하지 않고 prod에 배포, 헬스 체크 실패 시 이전 이미지로 자동 롤백' },
      { text: '대학 졸업 작품(Whereisit, 공중화장실 탐색 Android 앱)과 같은 주제를 현재 기술로 다시 구현' },
    ],
    shots: [
      { src: '/shots/mashil.webp', alt: '마실 데스크톱 화면: 왼쪽 주변 화장실 목록, 오른쪽 지도' },
      { src: '/shots/mashil-m.webp', alt: '마실 모바일 화면', narrow: true },
    ],
  },
];

export const education: InfoRow[] = [
  { label: '학력', value: '금오공과대학교 컴퓨터소프트웨어공학과 학사 졸업', meta: '2012.03 ~ 2020.08 · 학점 3.08/4.5' },
  { label: '자격 · 어학', value: '정보처리기사 (2025.12) · 컴퓨터활용능력 1급 (2019.03) · JLPT N1 (2025.01)' },
  { label: '병역', value: '보충역 복무 완료 (사회복무요원)', meta: '2014.11 ~ 2016.11' },
];

export const activities: InfoRow[] = [
  { label: '현장실습', value: '구미전자정보기술원 · GPU 기반 C/C++ 연산 고속화', meta: '2020.01 ~ 2020.06' },
  { label: '산학 연구과제', value: '금오공대 · 클라우드 기반 모듈식 BMS 적용 근거리 이동 수단용 이차전지 배터리 팩 개발', meta: '2019.11 ~ 2020.08' },
  { label: '멘토링', value: '교내 C/C++ 프로그래밍 멘토', meta: '2019.11 ~ 2020.01' },
  { label: '졸업 작품', value: 'Whereisit · 지역별 공중화장실 탐색 Android 앱 (6인 팀)' },
];
