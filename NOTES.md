# EduQuest Australia 홈페이지 — 작업 기록

- 주소: https://eqaustralia-gamma.vercel.app (Vercel uni-e36e/eqaustralia) · GitHub unimks/eqaustralia
- 2026-12-02 전면 리뉴얼(브랜치 redesign-2026-12 → main). 이전 버전(어두운 영상형 v1)은 git 기록에 있음.

## 방향 (근거는 src/data/direction.ts)
- 사용자 지시: 화이트+밝은 노랑, 밝고 심플·세련, 큰 교육 활동 사진, 넓은 여백, 어두운 배경 금지, 국제 교육 브랜드.
  → premium-brand-site 고정 규칙(영상 배경·박스 금지·11섹션·효과 5개)은 유저 지시 우선으로 적용 안 함.
- 색: 워크북 표지 노랑 #ffe356·아이보리 #fcf9ee·글자 #1f2d29, 명함 로고 파랑 #0052a3. 글꼴 Pretendard.
- 로고: 명함(Desktop/EQA/EQA 파일/EduQuest BC.jpg)에서 투명 PNG로 추출 → public/logo/ (원본 벡터 받으면 교체).
- 메뉴: perthstudytours.au 처럼 평평한 메뉴 + 상담·견적 버튼 고정. educatingadventures.com 의 Sample itineraries·Get a quote 구조.

## 구조
- 페이지(해시 주소): #/ · #/about · #/students(#exchange) · #/teachers · #/experiences · #/itineraries/{students|teachers} · #/contact
- 문구: src/i18n/ko.ts 한 곳. 영어 추가 = 같은 모양으로 en.ts 만들고 src/i18n/index.tsx 의 dict 에 넣기 → 헤더에 언어 버튼 자동 표시. 일정(tours.ts)은 이미 영어본 있음.
- 사실·수치: src/data/facts.ts, 대표 일정: src/data/tours.ts(제안서 원문, 학교 이름 금지·기관 방문은 "협의").
- 사진: Desktop/EQA 폴더에서 골라 public/img/e_*.webp. Getty(Unsplash+)는 대표가 구독 확인(2026-12-02). 출처 모르는 웹 이미지·셔터스톡·AI 이미지는 안 씀.

## 문의 폼
- FormSubmit → info@eqaustralia.com.au (명함 이메일, 대표 지시). info@ 메일함으로 온 "Activate Form" 링크를 한 번 눌러야 수신 시작.

## 대기
- [ ] info@eqaustralia.com.au FormSubmit 활성화
- [ ] 실제 프로그램 운영 사진 받으면 교체(특히 학생·교사 활동)
- [ ] 홈 첫 화면 사진 e_dunes 는 AI 생성 이미지(chatgpt.com, 2026-12-03 사장님 지정). 공식 오픈 전 실제 사진으로 바꾸거나 '연출 이미지' 표기 결정 필요(가이드라인 13)
- [ ] 로고 원본(벡터) 받으면 교체
- [ ] 영어 버전(en.ts)
- [ ] 도메인 eqaustralia.com.au 연결 시 index.html 의 noindex 제거

- 2026-12-03 사장님 지시로 헤더에 한국어|English 전환 추가(가이드라인 '영어 완성 전 언어 버튼 비공개' 대신). 영어 문구 src/i18n/en.ts — 사장님 검토 대기. ?lang=en 으로도 열림.

## 2026-12-03 학생 스터디 투어 '안전 관리 및 비상 대응' 항목
- 사장님 지시로 '기획부터 현지 운영까지' 아래 6번째 항목으로 추가. 기존 '현지 운영과 비상 대응'은 겹치지 않게 '현지 운영'으로 이름만 바꿈.
- 확정된 안전관리 정책·보험 조건이 없어 내용은 "출발 전 함께 확인 / 일정 확정 때 함께 정리"로만 씀.
- **확인 필요**: 실제 비상연락체계, 보험 종류·한도, 인솔 감독 비율이 정해지면 이 항목을 구체 문구로 바꿀 것.

## 2026-12-03 정식 공개 준비 (사장님 승인)
- 호스팅: VentraIP(cPanel). 업로드 파일 = dist/ 전체(.htaccess 포함) → public_html.
- 도메인: Crazy Domains에 그대로. A 레코드(@, www)만 VentraIP 서버 IP로 변경. 구글 메일 MX(smtp.google.com)·google-site-verification TXT 는 건드리지 않음.
- noindex·robots 차단·'시안' 고지 제거, canonical·og:image·JSON-LD url → https://eqaustralia.com.au, sitemap.xml 추가.
- 공개 후 할 일: AutoSSL 확인, 문의 폼 FormSubmit 활성화 메일 클릭, Google Search Console에 sitemap 제출, og.jpg 초록 로고로 교체.

## 2026-12-03 정식 공개 완료 — https://eqaustralia.com.au
- VentraIP Select Hosting(cPanel 사용자 eqaustra, 서버 s07af.syd7, IP 110.232.143.165). public_html 에 dist 업로드(10MB 미만 zip 3개로 나눠 올리고 풀기, zip 은 휴지통으로).
- Crazy Domains A 레코드 @·www → 110.232.143.165 (MX smtp.google.com·TXT 그대로). 
- AutoSSL: Let's Encrypt 발급(만료 2027-03-03, 자동 갱신). http→https, www→주소 하나 301 확인.
- 다시 올릴 때: `npm run build` → dist 를 zip 으로 나눠 cPanel 파일관리자 public_html 에 올리고 풀기(덮어쓰기). 해시 붙은 옛 assets 파일은 지워도 됨.
- 남은 일: FormSubmit 활성화(테스트 문의 1건 → info@ 메일의 Activate 클릭), Search Console sitemap 제출, 실제 사진 교체.

## 2026-12-04 페이지별 하단 노란 섹션 (사장님 승인)
- 문구는 ko.ts / en.ts 의 `bands`(페이지별 영어 소제목·제목·설명·버튼·링크). 컴포넌트는 `<CtaBand page="..." />` 하나.
- 학생·교사 페이지 버튼 → 샘플 일정, 나머지 → 문의. 문의 페이지는 버튼 없음. 테스트 src/i18n/bands.test.ts.

## 2026-12-05 회사 소개 'EQA 현지 운영 및 지원 서비스' 소개글 교체
- 사장님 새 원문 4문단으로 교체(ko.ts about.services.lead, 문단은 \n\n 로 나눔, About.tsx 가 문단별 <p> 로 그림). 영어(en.ts)는 그대로.
- 올리는 방법(빠름): VIPcontrol → Web Hosting → eqaustralia.com.au → cPanel 로 들어간 뒤, 바뀐 파일만 UAPI Fileman/upload_files(overwrite=1)로 public_html·public_html/assets 에 올림.
