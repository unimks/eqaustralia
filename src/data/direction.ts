// 디자인 방향 — 결정마다 근거(basis)와 근거를 본 곳(from).
// 2026-12-02 리뉴얼: 사용자가 밝고 심플한 화이트+밝은 노랑, 큰 교육 활동 사진, 넓은 여백, 어두운 배경 금지를 직접 지정.
// → 스킬 고정 규칙(전 섹션 실사 영상 배경·박스 금지·섹션 11개·섹션당 효과 5개)보다 유저 지시가 우선(SKILL 철칙 6). 그 결정을 여기 남긴다.
export type Pick = { value: string; basis: string; from: string };

export const direction: {
  purpose: 'brand';
  style: Pick;
  overrides: Pick;
  palette: Record<'paper' | 'cream' | 'yellow' | 'yellow-deep' | 'blue' | 'ink', Pick>;
  display: Pick;
  logo: Pick;
  photos: Pick;
  structure: Pick;
  effects: Pick[];
} = {
  purpose: 'brand',
  style: { value: '밝은 교육 브랜드 — 화이트 바탕, 노랑 포인트, 큰 사진, 넓은 여백', basis: '밝고 심플·세련, 화이트+밝은 노랑 중심, 어두운 배경 피함, 여행사·유학원이 아닌 국제 교육 브랜드', from: 'user:2026-12-02 지시' },
  overrides: { value: '영상 배경·박스 금지·11섹션·효과 5개 규칙 적용 안 함', basis: '유저가 화이트 바탕과 여백, 카드형 정보 정리를 원함 — 철칙 6에 따라 유저 지시 우선', from: 'user:2026-12-02 지시' },
  palette: {
    paper: { value: '#ffffff', basis: '화이트 중심', from: 'user:2026-12-02 지시' },
    cream: { value: '#fcf9ee', basis: 'EduQuest Discovery Workbook 표지 바탕 아이보리', from: 'user:2026-12-02 EQA 자료 — EduQuest_Discovery_Cover.png' },
    yellow: { value: '#ffe356', basis: '워크북 표지 노랑(밝은 노랑 지시와 일치)', from: 'user:2026-12-02 EQA 자료 — EduQuest_Discovery_Cover.png' },
    'yellow-deep': { value: '#e5bc2e', basis: '워크북 표지 아래 물결의 진노랑', from: 'user:2026-12-02 EQA 자료 — EduQuest_Discovery_Cover.png' },
    blue: { value: '#0052a3', basis: '명함 EDUQUEST AUSTRALIA·EQA 로고 파랑', from: 'user:2026-12-02 EQA 자료 — EduQuest BC.jpg' },
    ink: { value: '#1f2d29', basis: '워크북 표지 제목 글자색(검정 대신 짙은 녹회색)', from: 'user:2026-12-02 EQA 자료 — EduQuest_Discovery_Cover.png' },
  },
  display: { value: 'Pretendard Variable', basis: 'EQA 프로그램 안내서가 나눔고딕 계열 고딕 — 같은 결의 현대 한글 고딕, 한·영 모두 지원(영어 버전 대비)', from: 'user:2026-12-02 EQA 자료 — EQA 프로그램 최종/Document fonts' },
  logo: { value: '명함의 스탬프 글자 EQA + EDUQUEST AUSTRALIA 워드마크(투명 PNG로 추출)', basis: '업체가 실제 쓰는 로고', from: 'user:2026-12-02 EQA 자료 — EduQuest BC.jpg' },
  photos: { value: '교육 활동 사진은 Unsplash+·Unsplash, 서호주 현장은 대표 촬영·Beyond Perth', basis: '대표가 Unsplash+ 구독 확인, 실제 교육 활동 사진을 크게', from: 'user:2026-12-02 답변' },
  structure: { value: '평평한 메뉴 5개 + 상담·견적 버튼 고정, 샘플 일정 별도 메뉴', basis: '레퍼런스 1의 간결한 메뉴(Home/About/Study Tours/…/Contact + 상시 예약 버튼), 레퍼런스 2의 Sample itineraries·Get a quote', from: 'https://perthstudytours.au/' },
  effects: [
    { value: '스크롤 시 살짝 올라오는 리빌(0.7s)', basis: '밝고 활동적이되 차분한 교육 기관 인상', from: 'https://www.educatingadventures.com/' },
    { value: '사진 카드 호버 확대·화살표 이동', basis: '사진이 주인공인 카드 탐색', from: 'https://www.educatingadventures.com/' },
    { value: '제목 마지막 줄 노랑 형광펜 밑줄', basis: '노랑 포인트를 면적 대신 강조로 사용', from: 'user:2026-12-02 지시' },
  ],
};
