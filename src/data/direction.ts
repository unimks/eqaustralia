// 디자인 방향 — 결정마다 근거(basis)와 근거를 본 곳(from).
// 2026-12-02 리뉴얼: 사용자가 밝고 심플한 화이트+밝은 노랑, 큰 교육 활동 사진, 넓은 여백, 어두운 배경 금지를 직접 지정.
// → 스킬 고정 규칙(전 섹션 실사 영상 배경·박스 금지·섹션 11개·섹션당 효과 5개)보다 유저 지시가 우선(SKILL 철칙 6). 그 결정을 여기 남긴다.
export type Pick = { value: string; basis: string; from: string };

export const direction: {
  purpose: 'brand';
  style: Pick;
  overrides: Pick;
  palette: Record<'paper' | 'cream' | 'yellow' | 'yellow-deep' | 'green' | 'ink', Pick>;
  display: Pick;
  logo: Pick;
  photos: Pick;
  structure: Pick;
  effects: Pick[];
  shape: Pick;
} = {
  purpose: 'brand',
  style: { value: '밝은 국제 교육 브랜드 — 화이트 바탕, 노랑은 버튼·강조 영역에만, 큰 사진, 넓은 여백, 한·영 병기 소제목', basis: '밝고 심플·세련, 화이트+밝은 노랑 중심, 어두운 배경 피함, 여행사·유학원이 아닌 국제 교육 브랜드', from: 'user:2026-12-02 지시' },
  overrides: { value: '영상 배경·박스 금지·11섹션·효과 5개 규칙 적용 안 함', basis: '유저가 화이트 바탕과 여백, 카드형 정보 정리를 원함 — 철칙 6에 따라 유저 지시 우선', from: 'user:2026-12-02 지시' },
  // 2026-12-03 사장님이 지정한 컬러 팔레트 5색(화이트·옐로우·크림·그린·차콜). 이전 가이드라인 값(#FFE356·Light Grey·명함 파랑 포인트)을 대체한다.
  palette: {
    paper: { value: '#ffffff', basis: '화이트 — 기본 배경', from: 'user:2026-12-03 컬러 팔레트 지정' },
    yellow: { value: '#ffdc40', basis: '옐로우 — 메인 컬러(버튼·강조 영역)', from: 'user:2026-12-03 컬러 팔레트 지정' },
    cream: { value: '#f3f0e6', basis: '웜 아이보리 — 보조 배경·맨 위 패널·Vision 상자(옅은 노랑 #FFF8DC 대신)', from: 'user:2026-12-03 색 변경 지시(스크린샷 오전 9.12.18)' },
    green: { value: '#245844', basis: '그린 — 포인트(영문 소제목·링크·강조)', from: 'user:2026-12-03 컬러 팔레트 지정' },
    ink: { value: '#263238', basis: '차콜 — 본문', from: 'user:2026-12-03 컬러 팔레트 지정' },
    'yellow-deep': { value: '#e6bf1a', basis: '옐로우 #FFDC40 을 어둡게 — 흰 바탕 위 작은 글머리표·선택 테두리가 보이도록', from: 'user:2026-12-03 컬러 팔레트 지정' },
  },
  display: { value: 'Pretendard Variable', basis: 'EQA 프로그램 안내서가 나눔고딕 계열 고딕 — 같은 결의 현대 한글 고딕, 한·영 모두 지원(영어 버전 대비)', from: 'user:2026-12-02 EQA 자료 — EQA 프로그램 최종/Document fonts' },
  logo: { value: '명함의 스탬프 글자 EQA + EDUQUEST AUSTRALIA 워드마크(투명 PNG로 추출)', basis: '업체가 실제 쓰는 로고', from: 'user:2026-12-02 EQA 자료 — EduQuest BC.jpg' },
  photos: { value: '교육 활동 사진은 Unsplash+·Unsplash, 서호주 현장은 대표 촬영·Beyond Perth', basis: '대표가 Unsplash+ 구독 확인, 실제 교육 활동 사진을 크게', from: 'user:2026-12-02 답변' },
  structure: { value: '평평한 메뉴(Home·회사 소개·호주 알아보기·학생 스터디 투어·교사 연수·교육 체험) + 상담·견적 버튼 고정. 샘플 일정은 메뉴에서 빼고 홈·학생·교사 페이지의 링크로만', basis: '레퍼런스 1의 간결한 메뉴(Home/About/Study Tours/…/Contact + 상시 예약 버튼). 샘플 일정 메뉴 삭제는 사장님 지시', from: 'user:2026-12-03 지시' },
  // 가이드라인 5: 과한 애니메이션·그림자·그라데이션·둥근 모서리·카드·아이콘을 피한다 → 효과는 두 가지만.
  effects: [
    { value: '스크롤 시 살짝 올라오는 리빌(16px, 0.6s)', basis: '밝고 활동적이되 차분한 교육 기관 인상, 애니메이션 최소', from: 'user:2026-12-02 웹사이트 가이드라인 5' },
    { value: '사진 호버 시 아주 작은 확대(1.03)·화살표 이동', basis: '사진이 주인공인 탐색', from: 'https://www.educatingadventures.com/' },
  ],
  shape: { value: '맨 위 크림 패널(헤더 포함)+둥근 사진(14~20px), 번호 붙은 가운데 섹션 이름(01 — ABOUT US), Philosophy 선 아이콘 3개, Vision·Mission 색 상자 2개, What We Do 사진 3장. 그림자·그라데이션은 계속 쓰지 않음', basis: '사장님이 전체 페이지 디자인 시안을 직접 지정 — 가이드라인 5의 둥근 모서리·아이콘 제한보다 사장님 지시 우선', from: 'user:2026-12-03 디자인 시안(스크린샷 오전 9.00.08)' },
};
