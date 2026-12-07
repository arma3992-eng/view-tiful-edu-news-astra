'use strict';
// View-tiful Edu user-approved article batch; fixed KST publishing timestamps.
(()=>{
const stories=[
  {
    "id": "university-ai-subscription-20261207",
    "navCategory": "digital",
    "category": "AI·디지털교육",
    "title": "대학생 AI 공동구독 2027년 3월 추진…167개 대학 참여 희망",
    "image": "vte20261207_01_university-ai-subscription",
    "summary": [
      "정부와 대학이 AI 구독 비용을 분담하는 지원사업을 추진한다.",
      "수요조사 참여 희망 대학은 167개교이며 최종 선정 수는 아니다.",
      "서비스 제공 목표는 2027년 3월이다."
    ],
    "description": "정부와 대학이 AI 구독 비용을 분담하는 지원사업을 추진한다.",
    "alt": "대학생 AI 공동구독 2027년 3월 추진…167개 대학 참여 희망",
    "imageCaption": "View-tiful Edu 데이터 시각화·편집 그래픽 · AI 생성 삽화 포함(실제 현장 사진 아님) · 기사 발표 시점 기준",
    "readingLabel": "AI·디지털교육 · 2분 읽기",
    "publishedAt": "2026-12-07T16:40:13+09:00",
    "updatedAt": "2026-12-07T19:41:09+09:00",
    "vtnVideo": {"src": "assets/videos/vtn-05-university-ai-subscription.mp4", "poster": "assets/vte20261207_01_university-ai-subscription.jpg", "host": "티유", "seconds": 54.0473}
  },
  {
    "id": "wee-prevention-20261207",
    "navCategory": "school-policy",
    "category": "학교·교육정책",
    "title": "위(Wee) 프로젝트 개편 참여 교육청 4곳에서 15곳으로…학생 마음건강 예방 지원",
    "image": "vte20261207_07_wee-prevention",
    "summary": [
      "학생 마음건강 사업 성과공유회 일정이 공개됐다.",
      "교육부 자료에 따르면 개편 참여 교육청은 2024년 4곳, 2025년 9곳, 2026년 15곳이다.",
      "사업 규모와 학생 마음건강 개선 효과는 별개다."
    ],
    "description": "학생 마음건강 사업 성과공유회 일정이 공개됐다.",
    "alt": "위(Wee) 프로젝트 개편 참여 교육청 4곳에서 15곳으로…학생 마음건강 예방 지원",
    "imageCaption": "View-tiful Edu 데이터 시각화·편집 그래픽 · AI 생성 삽화 포함(실제 현장 사진 아님) · 기사 발표 시점 기준",
    "readingLabel": "학교·교육정책 · 2분 읽기",
    "publishedAt": "2026-12-07T16:40:13+09:00"
  },
  {
    "id": "busan-vocational-competition-20261207",
    "navCategory": "school-policy",
    "category": "학교·교육정책",
    "title": "부산 특성화고 경쟁률 0.99→1.14대 1…반도체·항공정비 학과에 쏠린 관심",
    "image": "vte20261207_08_busan-vocational-competition",
    "summary": [
      "부산시교육청을 인용한 연합뉴스 보도에 따르면 부산 특성화고 31개교의 경쟁률이 전년도보다 높아졌다.",
      "연합뉴스 보도 기준 지원자는 5,544명에서 6,226명으로 늘었다.",
      "경쟁률은 최종 등록·충원율이 아니다."
    ],
    "description": "부산시교육청을 인용한 연합뉴스 보도에 따르면 부산 특성화고 31개교의 경쟁률이 전년도보다 높아졌다.",
    "alt": "부산 특성화고 경쟁률 0.99→1.14대 1…반도체·항공정비 학과에 쏠린 관심",
    "imageCaption": "View-tiful Edu 데이터 시각화·편집 그래픽 · AI 생성 삽화 포함(실제 현장 사진 아님) · 기사 발표 시점 기준",
    "readingLabel": "학교·교육정책 · 2분 읽기",
    "publishedAt": "2026-12-07T16:40:13+09:00"
  },
  {
    "id": "gyeonggi-winter-admissions-20261207",
    "navCategory": "admissions",
    "category": "입시·수능",
    "title": "경기 겨울방학 대입상담 8일부터 접수…학교 밖 청소년도 신청 가능",
    "image": null,
    "summary": [
      "대면상담 접수는 12월 8일 오후 3시부터다.",
      "화상상담 접수는 12월 15일 오후 3시부터다.",
      "세부 신청 대상은 경기진학정보센터에서 확인해야 한다."
    ],
    "description": "대면상담 접수는 12월 8일 오후 3시부터다.",
    "alt": "",
    "imageCaption": "",
    "readingLabel": "입시·수능 · 2분 읽기",
    "publishedAt": "2026-12-07T16:40:13+09:00"
  },
  {
    "id": "school-generative-ai-guide-20261207",
    "navCategory": "digital",
    "category": "AI·디지털교육",
    "title": "초·중·고 생성형 AI 활용 가이드 추진…학생용·교사용 분리",
    "image": "vte20261207_02_school-generative-ai-guide",
    "summary": [
      "교육부와 과기정통부가 학교용 안내서를 준비한다.",
      "학생용과 교사용을 구분한다.",
      "2027학년도 1학기 활용 목표이며 최종 배포일은 확인이 필요하다."
    ],
    "description": "교육부와 과기정통부가 학교용 안내서를 준비한다.",
    "alt": "초·중·고 생성형 AI 활용 가이드 추진…학생용·교사용 분리",
    "imageCaption": "View-tiful Edu 데이터 시각화·편집 그래픽 · AI 생성 삽화 포함(실제 현장 사진 아님) · 기사 발표 시점 기준",
    "readingLabel": "AI·디지털교육 · 2분 읽기",
    "publishedAt": "2026-12-07T16:40:13+09:00",
    "updatedAt": "2026-12-07T19:41:09+09:00",
    "vtnVideo": {"src": "assets/videos/vtn-06-school-generative-ai-guide.mp4", "poster": "assets/vte20261207_02_school-generative-ai-guide.jpg", "host": "뷰리·티유", "seconds": 49.1624}
  },
  {
    "id": "special-education-ai-20261207",
    "navCategory": "digital",
    "category": "AI·디지털교육",
    "title": "장애학생 맞춤형 AI 수업 계획에 교사 개발 웹앱과 디지털 교육자료 포함",
    "image": "vte20261207_09_special-education-ai",
    "summary": [
      "국립특수교육원이 공개한 특수교육 세미나 일정에는 AI 접근성과 수업 설계가 포함됐다.",
      "교사 개발 웹앱 등이 발표 예정 사례에 포함됐다.",
      "실제 학습 효과와 앱 공개 여부는 추가 확인이 필요하다."
    ],
    "description": "국립특수교육원이 공개한 특수교육 세미나 일정에는 AI 접근성과 수업 설계가 포함됐다.",
    "alt": "장애학생 맞춤형 AI 수업 계획에 교사 개발 웹앱과 디지털 교육자료 포함",
    "imageCaption": "View-tiful Edu 데이터 시각화·편집 그래픽 · AI 생성 삽화 포함(실제 현장 사진 아님) · 기사 발표 시점 기준",
    "readingLabel": "AI·디지털교육 · 2분 읽기",
    "publishedAt": "2026-12-07T16:40:13+09:00"
  },
  {
    "id": "education-budget-2027-20261207",
    "navCategory": "school-policy",
    "category": "학교·교육정책",
    "title": "2027 교육부 예산 119조 2,288억 원 확정…학교와 대학에 달라지는 지원",
    "image": "vte20261207_03_education-budget-2027",
    "summary": [
      "2027년도 교육부 예산이 12월 2일 국회에서 확정됐다.",
      "전년 본예산 대비 12조 8,681억 원 증가했다.",
      "시설·보육·지역대학·AI 인재양성 지원 등에 주목할 필요가 있다."
    ],
    "description": "2027년도 교육부 예산이 12월 2일 국회에서 확정됐다.",
    "alt": "2027 교육부 예산 119조 2,288억 원 확정…학교와 대학에 달라지는 지원",
    "imageCaption": "View-tiful Edu 데이터 시각화·편집 그래픽 · AI 생성 삽화 포함(실제 현장 사진 아님) · 기사 발표 시점 기준",
    "readingLabel": "학교·교육정책 · 2분 읽기",
    "publishedAt": "2026-12-07T16:40:13+09:00",
    "updatedAt": "2026-12-07T19:41:09+09:00",
    "vtnVideo": {"src": "assets/videos/vtn-07-education-budget-2027.mp4", "poster": "assets/vte20261207_03_education-budget-2027.jpg", "host": "티유", "seconds": 48.3527}
  },
  {
    "id": "rural-school-study-20261207",
    "navCategory": "school-policy",
    "category": "학교·교육정책",
    "title": "농어촌유학 학생 408명에서 1,128명으로…작은 학교와 지역의 상생 과제",
    "image": "vte20261207_04_rural-school-study",
    "summary": [
      "농어촌유학 참여 학생은 2023년 408명에서 2025년 1,128명으로 늘었다.",
      "참여 학교도 75개교에서 176개교로 증가했다.",
      "참여 증가와 폐교 방지 효과는 구분해야 한다."
    ],
    "description": "농어촌유학 참여 학생은 2023년 408명에서 2025년 1,128명으로 늘었다.",
    "alt": "농어촌유학 학생 408명에서 1,128명으로…작은 학교와 지역의 상생 과제",
    "imageCaption": "View-tiful Edu 데이터 시각화·편집 그래픽 · AI 생성 삽화 포함(실제 현장 사진 아님) · 기사 발표 시점 기준",
    "readingLabel": "학교·교육정책 · 2분 읽기",
    "publishedAt": "2026-12-07T16:40:13+09:00",
    "updatedAt": "2026-12-07T19:41:09+09:00",
    "vtnVideo": {"src": "assets/videos/vtn-08-rural-school-study.mp4", "poster": "assets/vte20261207_04_rural-school-study.jpg", "host": "뷰리", "seconds": 52.5061}
  },
  {
    "id": "international-ai-talent-forum-20261207",
    "navCategory": "digital",
    "category": "AI·디지털교육",
    "title": "AI 시대 대학과 학교의 역할은…국제 인재양성 포럼 논의 과제",
    "image": null,
    "summary": [
      "교육부가 12월 2일 국제 AI 인재양성 포럼의 12월 3일 개최 계획을 발표했다.",
      "대학과 학교의 역할, 미래 역량을 다룬다.",
      "포럼 의제와 정책 시행 확정은 구분해야 한다."
    ],
    "description": "교육부가 12월 2일 국제 AI 인재양성 포럼의 12월 3일 개최 계획을 발표했다.",
    "alt": "",
    "imageCaption": "",
    "readingLabel": "AI·디지털교육 · 2분 읽기",
    "publishedAt": "2026-12-07T16:40:13+09:00"
  },
  {
    "id": "csat-ai-watermark-review-20261207",
    "navCategory": "admissions",
    "category": "입시·수능",
    "title": "수능 AI 차단 시험지, 도입 확정 아니다…정부가 밝힌 검토 단계",
    "image": null,
    "summary": [
      "국무조정실이 12월 2일 기술 검토 상황을 설명했다.",
      "워터마크 시험지 도입과 시범 적용은 결정되지 않았다.",
      "수험생은 현재 공표된 시험 규칙을 따라야 한다."
    ],
    "description": "국무조정실이 12월 2일 기술 검토 상황을 설명했다.",
    "alt": "",
    "imageCaption": "",
    "readingLabel": "입시·수능 · 2분 읽기",
    "publishedAt": "2026-12-07T16:40:13+09:00"
  },
  {
    "id": "youth-digital-safety-20261207",
    "navCategory": "digital",
    "category": "AI·디지털교육",
    "title": "청소년 디지털 안전망…교육부와 플랫폼·금융기업 공동 대응 논의",
    "image": "vte20261207_11_youth-digital-safety",
    "summary": [
      "교육부가 디지털 세이프 포럼의 개최 계획을 발표했다.",
      "정부·교육청·민간기업 간 대응 방안이 논의 대상이다.",
      "새로운 의무교육이나 규제 시행이 확정된 것은 아니다."
    ],
    "description": "교육부가 디지털 세이프 포럼의 개최 계획을 발표했다.",
    "alt": "청소년 디지털 안전망…교육부와 플랫폼·금융기업 공동 대응 논의",
    "imageCaption": "View-tiful Edu 데이터 시각화·편집 그래픽 · 기사 발표 시점 기준",
    "readingLabel": "AI·디지털교육 · 2분 읽기",
    "publishedAt": "2026-12-07T16:40:13+09:00"
  },
  {
    "id": "incheon-vocational-fill-20261207",
    "navCategory": "school-policy",
    "category": "학교·교육정책",
    "title": "인천 직업계고 충원율 첫 100%…학령인구 감소 속 달라지는 고교 선택",
    "image": "vte20261207_12_incheon-vocational-fill",
    "summary": [
      "인천 직업계고 28개교가 신입생 정원을 모두 채웠다고 교육청이 밝혔다.",
      "마이스터고 2곳은 236명 모집에 761명이 지원했다.",
      "충원율 상승만으로 특정 정책의 효과를 단정할 수 없다."
    ],
    "description": "인천 직업계고 28개교가 신입생 정원을 모두 채웠다고 교육청이 밝혔다.",
    "alt": "인천 직업계고 충원율 첫 100%…학령인구 감소 속 달라지는 고교 선택",
    "imageCaption": "View-tiful Edu 데이터 시각화·편집 그래픽 · 기사 발표 시점 기준",
    "readingLabel": "학교·교육정책 · 2분 읽기",
    "publishedAt": "2026-12-07T16:40:13+09:00"
  },
  {
    "id": "csat-final-answers-2027-20261207",
    "navCategory": "admissions",
    "category": "입시·수능",
    "title": "2027학년도 수능 최종 정답 확정…이의심사 76개 문항 변경 없어",
    "image": null,
    "summary": [
      "최종 정답이 12월 1일 확정됐다.",
      "189건 중 154건(76개 문항)이 심사 대상이었다.",
      "성적 통지 예정일은 12월 11일이다."
    ],
    "description": "최종 정답이 12월 1일 확정됐다.",
    "alt": "",
    "imageCaption": "",
    "readingLabel": "입시·수능 · 2분 읽기",
    "publishedAt": "2026-12-07T16:40:13+09:00"
  },
  {
    "id": "gov24-elementary-care-20261207",
    "navCategory": "school-policy",
    "category": "학교·교육정책",
    "title": "초등돌봄 신청 창구 정부24로 통합…학교·지역 돌봄 조회와 신청",
    "image": "vte20261207_13_gov24-elementary-care",
    "summary": [
      "정부24에서 학교와 지역 초등돌봄 서비스 조회·신청을 지원한다.",
      "12월 1일 개시 일정이 발표됐다.",
      "신청 편의 개선과 돌봄 정원 확대는 별개다."
    ],
    "description": "정부24에서 학교와 지역 초등돌봄 서비스 조회·신청을 지원한다.",
    "alt": "초등돌봄 신청 창구 정부24로 통합…학교·지역 돌봄 조회와 신청",
    "imageCaption": "정부24 초등돌봄 신청 절차를 설명한 View-tiful Edu 개념도. 실제 화면과 메뉴는 정부24에서 확인할 수 있다.",
    "readingLabel": "학교·교육정책 · 2분 읽기",
    "publishedAt": "2026-12-07T16:40:13+09:00"
  },
  {
    "id": "question-based-lessons-20261207",
    "navCategory": "school-policy",
    "category": "학교·교육정책",
    "title": "학생의 질문이 수업의 출발점으로…123편 중 우수사례 9편 선정",
    "image": "vte20261207_14_question-based-lessons",
    "summary": [
      "질문 중심 수업 공모전에서 9편이 선정됐다.",
      "독서·토론과 과학 탐구 등 사례가 포함됐다.",
      "수상작은 에듀넷 공개 계획이며 전국 학습성과를 입증하지는 않는다."
    ],
    "description": "질문 중심 수업 공모전에서 9편이 선정됐다.",
    "alt": "학생의 질문이 수업의 출발점으로…123편 중 우수사례 9편 선정",
    "imageCaption": "View-tiful Edu 데이터 시각화·편집 그래픽 · 기사 발표 시점 기준",
    "readingLabel": "학교·교육정책 · 2분 읽기",
    "publishedAt": "2026-12-07T16:40:13+09:00"
  },
  {
    "id": "kindergarten-fee-notice-20261207",
    "navCategory": "school-policy",
    "category": "학교·교육정책",
    "title": "2027학년도 유치원 원비 인상률 상한 2.3%…교육부 최종 고시",
    "image": null,
    "summary": [
      "교육부는 직전 3개 연도 물가상승률의 기하평균을 기준으로 2027학년도 원비 인상률 상한을 2.3%로 정했다.",
      "교육과정비와 방과후과정비를 바탕으로 인상 가능액을 계산할 때 고시에 명시된 지원금을 제외한다.",
      "가정별 실제 납부액은 유치원 고지서에서 확인해야 한다."
    ],
    "description": "교육부는 직전 3개 연도 물가상승률의 기하평균을 기준으로 2027학년도 원비 인상률 상한을 2.3%로 정했다.",
    "alt": "",
    "imageCaption": "",
    "readingLabel": "학교·교육정책 · 2분 읽기",
    "publishedAt": "2026-12-07T16:40:13+09:00"
  },
  {
    "id": "digital-saessak-five-years-20261207",
    "navCategory": "digital",
    "category": "AI·디지털교육",
    "title": "디지털새싹 5년 누적 110만 명…AI 교육 기회 확대, 학습 효과는 어떻게 확인할까",
    "image": "vte20261207_05_digital-saessak-five-years",
    "summary": [
      "교육데이터 분석 제19호가 디지털새싹 5개년을 다뤘다.",
      "보고서 제목 기준 누적 규모는 약 110만 명이다.",
      "참여 규모를 학습 성취 개선과 동일시할 수 없다."
    ],
    "description": "교육데이터 분석 제19호가 디지털새싹 5개년을 다뤘다.",
    "alt": "디지털새싹 5년 누적 110만 명…AI 교육 기회 확대, 학습 효과는 어떻게 확인할까",
    "imageCaption": "View-tiful Edu 데이터 시각화·편집 그래픽 · AI 생성 삽화 포함(실제 현장 사진 아님) · 기사 발표 시점 기준",
    "readingLabel": "AI·디지털교육 · 2분 읽기",
    "publishedAt": "2026-12-07T16:40:13+09:00",
    "updatedAt": "2026-12-07T19:41:09+09:00",
    "vtnVideo": {"src": "assets/videos/vtn-09-digital-saessak-five-years.mp4", "poster": "assets/vte20261207_05_digital-saessak-five-years.jpg", "host": "티유", "seconds": 50.5992}
  },
  {
    "id": "my-chip-university-20261207",
    "navCategory": "school-policy",
    "category": "진로·대학",
    "title": "대학생이 설계한 반도체를 실제 칩으로…51개 대학 922명 참여한 실습 교육",
    "image": "vte20261207_15_my-chip-university",
    "summary": [
      "제2회 내 칩 경진대회가 11월 27일 개최됐다.",
      "2023년 사업 시작 이후 누적 참여 규모는 51개 대학 922명이다.",
      "실습 경험과 취업률 개선은 별도로 평가해야 한다."
    ],
    "description": "제2회 내 칩 경진대회가 11월 27일 개최됐다.",
    "alt": "대학생이 설계한 반도체를 실제 칩으로…51개 대학 922명 참여한 실습 교육",
    "imageCaption": "View-tiful Edu 데이터 시각화·편집 그래픽 · 기사 발표 시점 기준",
    "readingLabel": "진로·대학 · 2분 읽기",
    "publishedAt": "2026-12-07T16:40:13+09:00"
  },
  {
    "id": "apec-ai-education-20261207",
    "navCategory": "digital",
    "category": "AI·디지털교육",
    "title": "APEC 교육 리더스 프로그램, 11개 회원경제체 참여 계획에 교실 방문 포함",
    "image": null,
    "summary": [
      "교육부가 APEC 교육 리더스 프로그램 일정을 발표했다.",
      "11개 회원경제체 참여와 학교·연구현장 방문이 계획됐다.",
      "실제 정책 합의와 후속 자료는 확인이 필요하다."
    ],
    "description": "교육부가 APEC 교육 리더스 프로그램 일정을 발표했다.",
    "alt": "",
    "imageCaption": "",
    "readingLabel": "AI·디지털교육 · 2분 읽기",
    "publishedAt": "2026-12-07T16:40:13+09:00"
  },
  {
    "id": "daegu-depth-ai-assessment-20261207",
    "navCategory": "digital",
    "category": "AI·디지털교육",
    "title": "대구 AI 평가 플랫폼 DEPTH 개발 완료…2027년 학교 단위 시범 운영 추진",
    "image": "vte20261207_06_daegu-depth-ai-assessment",
    "summary": [
      "대구시교육청이 교사의 평가를 지원하는 플랫폼을 개발했다.",
      "중·고교 65곳 실증과 약 360명 채점관 활용이 소개됐다.",
      "최종 채점 책임은 교사에게 있다."
    ],
    "description": "대구시교육청이 교사의 평가를 지원하는 플랫폼을 개발했다.",
    "alt": "대구 AI 평가 플랫폼 DEPTH 개발 완료…2027년 학교 단위 시범 운영 추진",
    "imageCaption": "View-tiful Edu 데이터 시각화·편집 그래픽 · AI 생성 삽화 포함(실제 현장 사진 아님) · 기사 발표 시점 기준",
    "readingLabel": "AI·디지털교육 · 2분 읽기",
    "publishedAt": "2026-12-07T16:40:13+09:00",
    "updatedAt": "2026-12-07T19:41:09+09:00",
    "vtnVideo": {"src": "assets/videos/vtn-10-daegu-depth-ai-assessment.mp4", "poster": "assets/vte20261207_06_daegu-depth-ai-assessment.jpg", "host": "뷰리·티유", "seconds": 56.6073}
  }
];
const contents={
  "university-ai-subscription-20261207": {
    "sections": [
      {
        "paragraphs": [
          "교육부는 12월 6일 대학생 AI 공동구독 지원사업 추진 계획을 공개했다. 학생의 경제적 여건에 따른 AI 활용 격차를 줄이기 위해 정부 예산 약 200억 원과 대학의 비용 분담을 연결하는 방식이다.",
          "11월 수요조사에서 167개 대학이 참여 의향을 밝혔다. 신청 공고와 공동 협상·계약을 거쳐 내년 3월 제공하는 것이 목표다. 참여 의향은 선정 결과와 다르며, 이용 가능한 서비스와 학생별 조건은 아직 확정되지 않았다.",
          "구독 지원은 접근성을 높일 수 있지만, 수업별 활용 기준과 개인정보 보호, AI 답변의 검증 능력도 중요하다."
        ]
      }
    ],
    "sources": [
      {
        "name": "교육부 발표",
        "url": "https://www.korea.kr/briefing/pressReleaseView.do?newsId=156792435"
      },
      {
        "name": "뉴스핌",
        "url": "https://www.newspim.com/news/view/20261204000880"
      }
    ]
  },
  "wee-prevention-20261207": {
    "sections": [
      {
        "paragraphs": [
          "교육부는 12월 7~8일 학생 마음건강 사업 성과공유회를 열 계획이라고 발표했다. 사회정서교육과 조기 선별검사, 상담 운영 사례가 논의 대상이다.",
          "교육부 자료에 따르면 개편 참여 교육청은 2024년 4곳, 2025년 9곳, 2026년 15곳이다. 교육부는 개편 사업의 운영 사례를 성과공유회에서 다룰 예정이다.",
          "일상적인 예방 상담 확대가 실제 학생 건강 개선으로 연결되는지는 상담 이용률과 후속 지원 결과 등 별도 지표로 확인해야 한다."
        ]
      }
    ],
    "sources": [
      {
        "name": "교육부",
        "url": "https://www.korea.kr/briefing/pressReleaseView.do?newsId=156792436"
      },
      {
        "name": "뉴스핌",
        "url": "https://www.newspim.com/news/view/20261204000874"
      }
    ]
  },
  "busan-vocational-competition-20261207": {
    "sections": [
      {
        "paragraphs": [
          "부산시교육청을 인용한 연합뉴스 보도에 따르면 2027학년도 부산 특성화고 31개교의 입학 경쟁률은 1.14대 1로, 전년도 0.99대 1보다 높았다. 지원자는 682명 늘었다.",
          "금샘고 반도체 제조공정과와 부산전자공고 반도체과 등의 높은 경쟁률도 소개됐다. 산업 수요와 학생의 학과 선택이 어떻게 연결되는지 살펴볼 계기다.",
          "다만 지원자 증가가 취업 성과를 뜻하지 않는다. 신입생 등록 일정은 12월 14~16일로 안내됐으며 최종 충원율은 등록 이후 확인해야 한다."
        ]
      }
    ],
    "sources": [
      {
        "name": "연합뉴스",
        "url": "https://www.yna.co.kr/view/AKR20261204075100051"
      },
      {
        "name": "부산교육청 고입 일정",
        "url": "https://home.pen.go.kr/hischool/cm/cntnts/cntntsView.do?cntntsId=1853&mi=12453"
      }
    ]
  },
  "gyeonggi-winter-admissions-20261207": {
    "sections": [
      {
        "paragraphs": [
          "경기진학정보센터는 대면상담을 12월 8일 오후 3시부터, 화상상담을 12월 15일 오후 3시부터 각각 선착순으로 접수한다고 안내했다. 센터 홈페이지의 ‘진학상담신청’ 메뉴에서 신청할 수 있다.",
          "대면상담은 2027년 1월 18~22일 수원·의정부에서, 화상상담은 1월 4일부터 2월 5일까지 평일에 운영될 예정이다. 학교 밖 청소년과 다문화 학생도 안내 대상에 포함된다.",
          "경기도교육청 보도자료는 도내 고3 학생, 다문화 학생, 학교 밖 청소년을 대상으로 명시했다. 센터 신청 안내는 ‘경기도 소재 고등학교 학생’으로 표기하므로 고1·고2 학생은 신청 전 센터에서 해당 여부를 확인해야 한다."
        ]
      }
    ],
    "sources": [
      {
        "name": "경기진학정보센터 · 상담 신청 안내",
        "url": "https://more.goe.go.kr/jinhak/index.do?mi=4653"
      },
      {
        "name": "경기도교육청 · 겨울방학 상담 운영 보도자료",
        "url": "https://www.goe.go.kr/goe/na/ntt/selectNttInfo.do?mi=10102&nttSn=2384019"
      }
    ]
  },
  "school-generative-ai-guide-20261207": {
    "sections": [
      {
        "paragraphs": [
          "12월 4일 양 부처의 AI 인재양성 협력 TF에서는 학교용 생성형 AI 안내서 개발과 대학 간 교육·연구 협력 방안이 논의됐다.",
          "학생용은 책임 있는 활용 사례, 교사용은 수업 설계 시 고려 사항에 초점을 맞춘다. 학교에서 AI가 제시하는 정보를 검토하고 과목별 활용 규칙을 지키는 교육이 중요하다.",
          "두 부처는 2026년 말까지 최종안을 확정해 학교에 배포할 계획이라고 밝혔다. 연합뉴스는 2027학년도 1학기부터 활용할 예정이라고 전했다. 최종 내용과 실제 배포일은 후속 공지에서 확인할 수 있다."
        ]
      }
    ],
    "sources": [
      {
        "name": "교육부",
        "url": "https://www.korea.kr/briefing/pressReleaseView.do?newsId=156792347"
      },
      {
        "name": "과기정통부",
        "url": "https://www.korea.kr/briefing/pressReleaseView.do?newsId=156792405"
      },
      {
        "name": "연합뉴스 · 학교 활용 목표",
        "url": "https://www.yna.co.kr/amp/view/AKR20261204061300530"
      }
    ]
  },
  "special-education-ai-20261207": {
    "sections": [
      {
        "paragraphs": [
          "국립특수교육원과 네이버 커넥트재단은 12월 5일 장애학생 맞춤형 AI 교육 세미나를 개최할 계획이라고 발표했다. 발표 예정 내용에는 장애 유형별 교수·학습 모델, 디지털 자료와 교육과정 연계, 교사가 개발한 웹앱 등이 포함됐다. 공개 일정에는 사례 발표 6건이 편성됐고, 특수교사·일반교사·교육전문직 등 약 130명을 행사 대상으로 안내했다.",
          "특수교육에서는 기술 도입 자체보다 학생별 접근성, 이해 가능성, 개별 학습 목표와의 연결이 중요하다. 발표 계획만으로 학습 성과가 입증됐다고 볼 수 없다.",
          "실제 발표자료와 웹앱 공개 여부, 개인정보 보호 및 현장 적용 결과는 후속 확인 사항이다."
        ]
      }
    ],
    "sources": [
      {
        "name": "교육부",
        "url": "https://www.korea.kr/briefing/pressReleaseView.do?newsId=156792289"
      },
      {
        "name": "연합뉴스",
        "url": "https://www.yna.co.kr/view/AKR20261203161000530"
      }
    ]
  },
  "education-budget-2027-20261207": {
    "sections": [
      {
        "paragraphs": [
          "교육부는 12월 3일 내년도 소관 예산 및 기금운용계획의 국회 의결 결과를 발표했다. 2026년 본예산 106조 3,607억 원과 비교하면 2027년 확정액은 119조 2,288억 원이다. 두 금액을 기준으로 계산한 증가율은 약 12.1%다.",
          "주요 신규 사업에는 대학생 AI 공동구독 지원(200억 원)과 대학생 첫 경력 프로젝트(4,650억 원), 사립대 이공계 기반 구축(6,000억 원)이 포함됐다.",
          "예산 편성이 학생 개개인의 지원 자격을 확정하는 것은 아니다. 학교와 대학은 사업별 공고와 실제 집행 기준을 확인해야 한다. 기금과 예산 항목을 중복 합산하지 않도록 주의해야 한다."
        ]
      }
    ],
    "sources": [
      {
        "name": "교육부 확정 예산",
        "url": "https://www.korea.kr/briefing/pressReleaseView.do?newsId=156792069"
      },
      {
        "name": "예산 설명자료",
        "url": "https://eiec.kdi.re.kr/policy/materialView.do?num=290686"
      }
    ]
  },
  "rural-school-study-20261207": {
    "sections": [
      {
        "paragraphs": [
          "교육부와 농림축산식품부는 12월 2일 농어촌유학 활성화 공동 포럼 개최 계획을 공개했다. 발표 자료에 따르면 참여 학생은 2023년 408명, 2024년 711명, 2025년 1,128명이다. 같은 기간 참여 학교는 75곳, 116곳, 176곳이었다. NBS한국농업방송은 포럼이 12월 3일 세종에서 열렸다고 보도했다.",
          "이러한 변화는 소규모 학교와 지역 교육환경을 살펴볼 계기가 된다. 다만 유학 참여가 실제로 폐교를 막거나 지역 정주를 늘렸는지는 별도 분석이 필요하다.",
          "지역별 운영 기간, 주거 및 생활 지원 조건, 학생의 적응과 학습 경험을 함께 확인해야 한다."
        ]
      }
    ],
    "sources": [
      {
        "name": "농림축산식품부 · 참여 학생과 학교 수 원표",
        "url": "https://www.mafra.go.kr/bbs/home/792/611898/download.do"
      },
      {
        "name": "교육부 공동 발표",
        "url": "https://www.korea.kr/briefing/pressReleaseView.do?newsId=156791940"
      },
      {
        "name": "NBS한국농업방송 · 포럼 현장 보도",
        "url": "https://www.youtube.com/watch?v=wTQ_lNK31jU"
      }
    ]
  },
  "international-ai-talent-forum-20261207": {
    "sections": [
      {
        "paragraphs": [
          "교육부는 12월 2일 국제 AI 인재양성 및 교육 포럼을 다음 날 개최할 계획이라고 발표했다. 산업 현장의 인재 수요와 교육 혁신, 대학과 학교의 역할이 의제로 제시됐다.",
          "AI 도구 사용법과 함께 독립적인 판단 및 문제해결 역량을 어떻게 기를 것인지는 교육과정의 중요한 과제다.",
          "공개된 행사 의제와 실제 발표 결과는 구분해야 한다. 구체적인 교육과정·정책 변화는 후속 발표로 확인할 필요가 있다."
        ]
      }
    ],
    "sources": [
      {
        "name": "교육부",
        "url": "https://www.korea.kr/briefing/pressReleaseView.do?newsId=156791942"
      },
      {
        "name": "연합뉴스",
        "url": "https://www.yna.co.kr/amp/view/AKR20261202058100530"
      }
    ]
  },
  "csat-ai-watermark-review-20261207": {
    "sections": [
      {
        "paragraphs": [
          "국무조정실은 12월 2일 수능 부정행위 예방을 위해 AI 인식 차단 워터마크 등 대안을 검토하고 있으나 도입을 결정한 것은 아니라고 설명했다.",
          "시험지 변경과 모의평가 시범 적용 여부 및 일정은 확정되지 않았다.",
          "기술 효과와 공정성, 접근성 등을 함께 검증해야 한다. 새로운 규칙은 평가원과 관계기관의 후속 공지를 확인해야 한다."
        ]
      }
    ],
    "sources": [
      {
        "name": "국무조정실 보도설명",
        "url": "https://m.korea.kr/briefing/actuallyView.do?newsId=148976994"
      },
      {
        "name": "JTBC",
        "url": "https://news.jtbc.co.kr/article/NB12330886"
      }
    ]
  },
  "youth-digital-safety-20261207": {
    "sections": [
      {
        "paragraphs": [
          "교육부는 청소년 디지털 안전을 주제로 12월 1일에 열기로 한 2026 디지털 세이프 포럼의 계획을 발표했다. 학교와 가정, 정부와 기업이 사이버폭력과 온라인 도박 등에 공동으로 대응하는 방안을 의제로 제시했다.",
          "교육부, 16개 시도교육청, 범부처 실무협의체의 협력과 플랫폼·금융기업의 참여가 발표됐다. 행사의 개최와 구체적인 신규 규제 확정은 구분해야 한다.",
          "학교에서 안전한 디지털 활용 역량을 기르는 동시에 위험 상황의 상담·신고와 대응 체계를 확인할 필요가 있다."
        ]
      }
    ],
    "sources": [
      {
        "name": "교육부 포럼 개최 발표",
        "url": "https://www.korea.kr/briefing/pressReleaseView.do?newsId=156791691"
      },
      {
        "name": "연합뉴스",
        "url": "https://www.yna.co.kr/amp/view/AKR20261201069000530"
      }
    ]
  },
  "incheon-vocational-fill-20261207": {
    "sections": [
      {
        "paragraphs": [
          "인천광역시교육청은 2027학년도 입학전형에서 마이스터고 2곳과 특성화고 26곳이 추가 모집 없이 신입생 정원을 충족했다고 밝혔다. 두 마이스터고 합산 경쟁률은 약 3.22대 1이다.",
          "교육청 자료에 따른 충원율은 2023학년도 93.7%, 2024학년도 98%, 2025학년도 99%, 2026학년도 99.1%, 2027학년도 100%다.",
          "학과 개편 및 취업 지원의 효과를 평가하려면 학교별 모집 상황과 졸업생 진로를 함께 살펴야 한다."
        ]
      }
    ],
    "sources": [
      {
        "name": "인천광역시교육청",
        "url": "https://www.ice.go.kr/ice/na/ntt/selectNttInfo.do?mi=11620&nttSn=3390165"
      },
      {
        "name": "연합뉴스",
        "url": "https://www.yna.co.kr/amp/view/AKR20261201120500065"
      }
    ]
  },
  "csat-final-answers-2027-20261207": {
    "sections": [
      {
        "paragraphs": [
          "한국교육과정평가원은 12월 1일 2027학년도 수능 최종 정답을 확정했다. 총 189건의 이의신청 중 문제·정답과 무관한 의견, 취소·중복 신청 등을 제외한 154건이 심사 대상이었다. 해당 76개 문항의 문제나 정답은 변경되지 않았다.",
          "전체 접수 건수는 전년 675건보다 약 72% 줄었다. 이의신청 건수만으로 시험 난이도나 출제 품질의 개선을 판단할 수는 없다.",
          "수험생은 확정 정답을 확인하고 12월 11일 성적 통지 이후 대학별 정시 전형 기준을 살펴야 한다."
        ]
      }
    ],
    "sources": [
      {
        "name": "평가원 발표(정책브리핑)",
        "url": "https://www.korea.kr/briefing/pressReleaseView.do?newsId=156791792"
      },
      {
        "name": "연합뉴스",
        "url": "https://www.yna.co.kr/amp/view/AKR20261201152500530"
      },
      {
        "name": "인천광역시교육청 · 2027학년도 수능 일정 자료집",
        "url": "https://www.ice.go.kr/upload/ice/na/bbs_1482/2026/04/b38c68a1f07bfba215f2107e1e040910.pdf#page=34"
      }
    ]
  },
  "gov24-elementary-care-20261207": {
    "sections": [
      {
        "paragraphs": [
          "행정안전부와 관계부처는 12월 1일 오전 8시부터 초등돌봄 통합 서비스 ‘온동네 돌봄’을 제공한다고 발표했다. 학교와 지역의 돌봄 서비스를 정부24에서 조회하고 신청할 수 있도록 창구를 정비하는 방식이다.",
          "통합 창구는 이용자의 정보 탐색 부담을 줄일 수 있지만 모든 지역의 정원이 확대되거나 신청이 자동 승인되는 것은 아니다.",
          "학부모는 정부24의 실제 신청 화면과 지역별 이용 조건 및 접수 가능 여부를 확인해야 한다."
        ]
      }
    ],
    "sources": [
      {
        "name": "행정안전부",
        "url": "https://www.mois.go.kr/frt/bbs/type010/commonSelectBoardArticle.do?bbsId=BBSMSTR_000000000008&nttId=131335"
      },
      {
        "name": "연합뉴스",
        "url": "https://www.yna.co.kr/view/AKR20261130015400530"
      }
    ]
  },
  "question-based-lessons-20261207": {
    "sections": [
      {
        "paragraphs": [
          "교육부는 11월 30일 올해 두 번째 질문 중심 수업 공모전 결과를 발표했다. 교사가 제출한 123편 가운데 대상 1편, 최우수상 2편, 우수상 2편, 장려상 4편이 선정됐다.",
          "경기 중흥초의 대상 사례는 독서 후 학생의 질문을 토론과 생활 속 활동으로 이어가는 방식이다. 다른 학교의 사례에는 문학과 인간관계, 일상 화학 현상의 탐구가 포함됐다.",
          "교육부는 수상작을 에듀넷에 공개할 계획이라고 밝혔다. 수업에서는 학생이 질문을 구체화하고 답을 찾은 근거를 설명하는 과정에 주목할 수 있다."
        ]
      }
    ],
    "sources": [
      {
        "name": "교육부 · 질문 중심 수업 우수사례 공모전 결과 및 수상작",
        "url": "https://www.korea.kr/briefing/pressReleaseView.do?newsId=156791473"
      },
      {
        "name": "연합뉴스",
        "url": "https://www.yna.co.kr/view/AKR20261130036400530"
      }
    ]
  },
  "kindergarten-fee-notice-20261207": {
    "sections": [
      {
        "paragraphs": [
          "교육부가 11월 30일 게시한 고시 제2026-24호는 2027학년도 유치원 원비 인상률 상한을 2.3%로 정했다. 직전 3개 연도의 소비자 물가상승률 기하평균을 소수점 첫째 자리까지 반올림한 값이다. 고시는 발령한 날부터 시행하며 2028년 2월 28일까지 효력을 가진다.",
          "기준 기간은 2026학년도 전체다. 재원 유아 1인당 월평균 교육과정비와 방과후과정비를 각각 계산하고, 그 합에서 고시가 명시한 시도교육청 지원금 5만 원과 단계적 무상교육 지원금 11만 원을 제외한 뒤 2.3%를 곱해 인상 가능액을 구한다. 같은 날 게시된 2026학년도 일부개정 고시의 상한은 2.6%다.",
          "학부모는 유치원에 교육과정비와 방과후과정비, 적용 지원금, 실제 납부액을 각각 확인할 수 있다."
        ]
      }
    ],
    "sources": [
      {
        "name": "2027학년도 교육부 고시",
        "url": "https://www.moe.go.kr/boardCnts/viewRenew.do?boardID=141&boardSeq=107917&lev=0&m=040401&s=moe"
      },
      {
        "name": "2026학년도 개정 고시",
        "url": "https://www.moe.go.kr/boardCnts/viewRenew.do?boardID=141&boardSeq=107916&lev=0&m=040401&s=moe"
      }
    ]
  },
  "digital-saessak-five-years-20261207": {
    "sections": [
      {
        "paragraphs": [
          "교육부와 한국교육개발원은 11월 29일 공개한 교육데이터 분석 제19호에서 2022~2026년 디지털새싹 사업을 돌아봤다. 자료 제목에 제시된 누적 규모는 약 110만 명이다.",
          "사업은 학교 밖에서도 초·중·고 학생이 AI와 소프트웨어를 접할 기회를 제공한다. 누적 참여 규모는 반복 참여를 제외한 실제 인원이나 학업 성과와는 구분해야 한다.",
          "향후 지역별 기회, 교육 소외계층의 접근성, 수업 전후 역량 변화 등을 살펴볼 필요가 있다."
        ]
      }
    ],
    "sources": [
      {
        "name": "교육부 분석 자료 발간",
        "url": "https://www.moe.go.kr/boardCnts/viewRenew.do?boardID=294&boardSeq=107886&lev=0&m=020402&s=moe"
      },
      {
        "name": "한국과학창의재단 사업 공모",
        "url": "https://www.kosac.re.kr/menus/274/bns/PBANC_00000000000390"
      }
    ]
  },
  "my-chip-university-20261207": {
    "sections": [
      {
        "paragraphs": [
          "과학기술정보통신부는 11월 27일 제2회 내 칩 경진대회를 열고 학생들의 설계·제작 성과를 소개했다. 사업 시작 이후 누적 참여 규모는 51개 대학 922명이다.",
          "이번 대회에는 43팀 108명이 참여했으며 14팀이 본선에서 설계 및 성능 평가를 발표했다. 제작 지원에는 공공 연구·교육 인프라가 활용된다.",
          "반도체 분야를 고민하는 학생은 대학별 교육과정뿐 아니라 설계 실습, 제작 시설 접근성, 측정·검증 과정의 지원 여부를 살펴볼 필요가 있다."
        ]
      }
    ],
    "sources": [
      {
        "name": "과기정통부",
        "url": "https://www.korea.kr/briefing/pressReleaseView.do?newsId=156791247"
      },
      {
        "name": "과학기술정보통신부 · 대회 결과와 참가 자격",
        "url": "https://www.korea.kr/common/download.do?fileId=198598510&tblKey=GMN"
      }
    ]
  },
  "apec-ai-education-20261207": {
    "sections": [
      {
        "paragraphs": [
          "교육부는 11월 29일 서울에서 11월 30일부터 12월 2일까지 APEC 교육 리더스 프로그램을 진행할 계획이라고 밝혔다. 11개 회원경제체가 참여하는 교육정책 교류 행사로 안내됐다.",
          "공개 일정에는 서울 명지중학교 수업 참관과 서울대 교육 AI 연구 현장 방문이 포함됐다. 정책 요약서를 정리해 공유하는 방안도 발표됐다.",
          "행사 개최 계획은 정책 합의나 특정 교육방식의 성과를 입증하지 않는다. 후속 자료에서 실제 사례와 교원 지원 방안을 확인할 필요가 있다."
        ]
      }
    ],
    "sources": [
      {
        "name": "교육부",
        "url": "https://www.moe.go.kr/boardCnts/viewRenew.do?boardID=294&boardSeq=107884&lev=0&m=020402&s=moe"
      },
      {
        "name": "연합뉴스",
        "url": "https://www.yna.co.kr/view/AKR20261127117600530"
      }
    ]
  },
  "daegu-depth-ai-assessment-20261207": {
    "sections": [
      {
        "paragraphs": [
          "대구시교육청은 11월 26일 서술형·논술형·구술형 평가 지원 도구 DEPTH의 개발 완료를 공개했다. 문항과 평가 기준의 초안을 지원하고 답안 자료를 디지털로 변환하는 기능을 포함한다.",
          "7월 중·고교 65곳에서 평가를 실시했고 11월 16일 약 360명의 채점관이 플랫폼을 활용했다. 교사 간 기준 차이를 점검하고 AI 비교 결과를 참고하되 최종 점수는 교사가 확정하는 구조다.",
          "2027년 학교 단위 시범 운영은 추진 계획이다. 채점 일치도, 오류, 학생 이의제기 절차와 실제 적용 범위는 후속 검증이 필요하다."
        ]
      }
    ],
    "sources": [
      {
        "name": "대구시교육청",
        "url": "https://www.dge.go.kr/pr/na/ntt/selectNttInfo.do?mi=9870&nttSn=2225279"
      },
      {
        "name": "뉴시스",
        "url": "https://www.newsis.com/view/NISX20261125_0003882876"
      }
    ]
  }
};
const additions={
  "university-ai-subscription-20261207": {
    "approval_id": "user-approved-20261207",
    "article_title": "대학생 AI 공동구독 2027년 3월 추진…167개 대학 참여 희망",
    "reader_guide": {
      "enabled": true,
      "audiences": [
        {
          "label": "대학생",
          "title": "확인할 사항",
          "sections": [
            {
              "type": "check",
              "items": [
                {
                  "text": "소속 대학의 신청 여부와 지원 대상·서비스·이용 조건을 확인하세요."
                }
              ]
            }
          ]
        }
      ]
    },
    "sources": [
      {
        "name": "교육부 발표",
        "url": "https://www.korea.kr/briefing/pressReleaseView.do?newsId=156792435"
      },
      {
        "name": "뉴스핌",
        "url": "https://www.newspim.com/news/view/20261204000880"
      }
    ]
  },
  "wee-prevention-20261207": {
    "approval_id": "user-approved-20261207",
    "article_title": "위(Wee) 프로젝트 개편 참여 교육청 4곳에서 15곳으로…학생 마음건강 예방 지원",
    "reader_guide": {
      "enabled": true,
      "audiences": [
        {
          "label": "학생·학부모",
          "title": "확인할 사항",
          "sections": [
            {
              "type": "check",
              "items": [
                {
                  "text": "학교 상담실 이용 방법과 전문기관 연계 절차를 확인하세요."
                }
              ]
            }
          ]
        }
      ]
    },
    "sources": [
      {
        "name": "교육부",
        "url": "https://www.korea.kr/briefing/pressReleaseView.do?newsId=156792436"
      },
      {
        "name": "뉴스핌",
        "url": "https://www.newspim.com/news/view/20261204000874"
      }
    ]
  },
  "busan-vocational-competition-20261207": {
    "approval_id": "user-approved-20261207",
    "article_title": "부산 특성화고 경쟁률 0.99→1.14대 1…반도체·항공정비 학과에 쏠린 관심",
    "reader_guide": {
      "enabled": true,
      "audiences": [
        {
          "label": "학생·학부모",
          "title": "확인할 사항",
          "sections": [
            {
              "type": "check",
              "items": [
                {
                  "text": "학교별 교육과정, 실습 여건, 자격증 및 졸업생 진로를 확인하세요."
                }
              ]
            }
          ]
        }
      ]
    },
    "sources": [
      {
        "name": "연합뉴스",
        "url": "https://www.yna.co.kr/view/AKR20261204075100051"
      },
      {
        "name": "부산교육청 고입 일정",
        "url": "https://home.pen.go.kr/hischool/cm/cntnts/cntntsView.do?cntntsId=1853&mi=12453"
      }
    ]
  },
  "gyeonggi-winter-admissions-20261207": {
    "approval_id": "user-approved-20261207",
    "article_title": "경기 겨울방학 대입상담 8일부터 접수…학교 밖 청소년도 신청 가능",
    "reader_guide": {
      "enabled": true,
      "audiences": [
        {
          "label": "학생·학부모",
          "title": "확인할 사항",
          "sections": [
            {
              "type": "check",
              "items": [
                {
                  "text": "신청 자격과 접수 시작 시간, 상담 방식 및 준비물을 확인하세요."
                }
              ]
            }
          ]
        }
      ]
    },
    "sources": [
      {
        "name": "경기진학정보센터 · 상담 신청 안내",
        "url": "https://more.goe.go.kr/jinhak/index.do?mi=4653"
      },
      {
        "name": "경기도교육청 · 겨울방학 상담 운영 보도자료",
        "url": "https://www.goe.go.kr/goe/na/ntt/selectNttInfo.do?mi=10102&nttSn=2384019"
      }
    ]
  },
  "school-generative-ai-guide-20261207": {
    "approval_id": "user-approved-20261207",
    "article_title": "초·중·고 생성형 AI 활용 가이드 추진…학생용·교사용 분리",
    "reader_guide": {
      "enabled": true,
      "audiences": [
        {
          "label": "학생·교사",
          "title": "확인할 사항",
          "sections": [
            {
              "type": "check",
              "items": [
                {
                  "text": "최종 안내서 및 학교별 평가·수업 AI 사용 기준을 확인하세요."
                }
              ]
            }
          ]
        }
      ]
    },
    "sources": [
      {
        "name": "교육부",
        "url": "https://www.korea.kr/briefing/pressReleaseView.do?newsId=156792347"
      },
      {
        "name": "과기정통부",
        "url": "https://www.korea.kr/briefing/pressReleaseView.do?newsId=156792405"
      },
      {
        "name": "연합뉴스 · 학교 활용 목표",
        "url": "https://www.yna.co.kr/amp/view/AKR20261204061300530"
      }
    ]
  },
  "special-education-ai-20261207": {
    "approval_id": "user-approved-20261207",
    "article_title": "장애학생 맞춤형 AI 수업 계획에 교사 개발 웹앱과 디지털 교육자료 포함",
    "reader_guide": {
      "enabled": true,
      "audiences": [
        {
          "label": "교사·보호자",
          "title": "확인할 사항",
          "sections": [
            {
              "type": "check",
              "items": [
                {
                  "text": "학생별 학습 목표와 접근성, 개인정보 보호 조건을 확인하세요."
                }
              ]
            }
          ]
        }
      ]
    },
    "sources": [
      {
        "name": "교육부",
        "url": "https://www.korea.kr/briefing/pressReleaseView.do?newsId=156792289"
      },
      {
        "name": "연합뉴스",
        "url": "https://www.yna.co.kr/view/AKR20261203161000530"
      }
    ]
  },
  "education-budget-2027-20261207": {
    "approval_id": "user-approved-20261207",
    "article_title": "2027 교육부 예산 119조 2,288억 원 확정…학교와 대학에 달라지는 지원",
    "reader_guide": {
      "enabled": true,
      "audiences": [
        {
          "label": "학생·학부모·교육 관계자",
          "title": "확인할 사항",
          "sections": [
            {
              "type": "check",
              "items": [
                {
                  "text": "사업별 공고에서 지원 대상과 시행 일정을 확인하세요."
                }
              ]
            }
          ]
        }
      ]
    },
    "sources": [
      {
        "name": "교육부 확정 예산",
        "url": "https://www.korea.kr/briefing/pressReleaseView.do?newsId=156792069"
      },
      {
        "name": "예산 설명자료",
        "url": "https://eiec.kdi.re.kr/policy/materialView.do?num=290686"
      }
    ]
  },
  "rural-school-study-20261207": {
    "approval_id": "user-approved-20261207",
    "article_title": "농어촌유학 학생 408명에서 1,128명으로…작은 학교와 지역의 상생 과제",
    "reader_guide": {
      "enabled": true,
      "audiences": [
        {
          "label": "학부모",
          "title": "확인할 사항",
          "sections": [
            {
              "type": "check",
              "items": [
                {
                  "text": "지역별 신청 자격과 거주·생활 지원 조건을 확인하세요."
                }
              ]
            }
          ]
        }
      ]
    },
    "sources": [
      {
        "name": "농림축산식품부 · 참여 학생과 학교 수 원표",
        "url": "https://www.mafra.go.kr/bbs/home/792/611898/download.do"
      },
      {
        "name": "교육부 공동 발표",
        "url": "https://www.korea.kr/briefing/pressReleaseView.do?newsId=156791940"
      },
      {
        "name": "NBS한국농업방송 · 포럼 현장 보도",
        "url": "https://www.youtube.com/watch?v=wTQ_lNK31jU"
      }
    ]
  },
  "international-ai-talent-forum-20261207": {
    "approval_id": "user-approved-20261207",
    "article_title": "AI 시대 대학과 학교의 역할은…국제 인재양성 포럼 논의 과제",
    "reader_guide": {
      "enabled": true,
      "audiences": [
        {
          "label": "교육 관계자",
          "title": "확인할 사항",
          "sections": [
            {
              "type": "check",
              "items": [
                {
                  "text": "실제 발표자료와 후속 정책을 확인하세요."
                }
              ]
            }
          ]
        }
      ]
    },
    "sources": [
      {
        "name": "교육부",
        "url": "https://www.korea.kr/briefing/pressReleaseView.do?newsId=156791942"
      },
      {
        "name": "연합뉴스",
        "url": "https://www.yna.co.kr/amp/view/AKR20261202058100530"
      }
    ]
  },
  "csat-ai-watermark-review-20261207": {
    "approval_id": "user-approved-20261207",
    "article_title": "수능 AI 차단 시험지, 도입 확정 아니다…정부가 밝힌 검토 단계",
    "reader_guide": {
      "enabled": true,
      "audiences": [
        {
          "label": "수험생",
          "title": "확인할 사항",
          "sections": [
            {
              "type": "check",
              "items": [
                {
                  "text": "평가원의 최신 시험 안내와 반입 금지 기준을 확인하세요."
                }
              ]
            }
          ]
        }
      ]
    },
    "sources": [
      {
        "name": "국무조정실 보도설명",
        "url": "https://m.korea.kr/briefing/actuallyView.do?newsId=148976994"
      },
      {
        "name": "JTBC",
        "url": "https://news.jtbc.co.kr/article/NB12330886"
      }
    ]
  },
  "youth-digital-safety-20261207": {
    "approval_id": "user-approved-20261207",
    "article_title": "청소년 디지털 안전망…교육부와 플랫폼·금융기업 공동 대응 논의",
    "reader_guide": {
      "enabled": true,
      "audiences": [
        {
          "label": "학생·학부모·교사",
          "title": "확인할 사항",
          "sections": [
            {
              "type": "check",
              "items": [
                {
                  "text": "학교의 디지털 위험 예방교육과 상담·신고 안내를 확인하세요."
                }
              ]
            }
          ]
        }
      ]
    },
    "sources": [
      {
        "name": "교육부 포럼 개최 발표",
        "url": "https://www.korea.kr/briefing/pressReleaseView.do?newsId=156791691"
      },
      {
        "name": "연합뉴스",
        "url": "https://www.yna.co.kr/amp/view/AKR20261201069000530"
      }
    ]
  },
  "incheon-vocational-fill-20261207": {
    "approval_id": "user-approved-20261207",
    "article_title": "인천 직업계고 충원율 첫 100%…학령인구 감소 속 달라지는 고교 선택",
    "reader_guide": {
      "enabled": true,
      "audiences": [
        {
          "label": "학생·학부모",
          "title": "확인할 사항",
          "sections": [
            {
              "type": "check",
              "items": [
                {
                  "text": "학교별 학과와 실습·취업 지원을 확인하세요."
                }
              ]
            }
          ]
        }
      ]
    },
    "sources": [
      {
        "name": "인천광역시교육청",
        "url": "https://www.ice.go.kr/ice/na/ntt/selectNttInfo.do?mi=11620&nttSn=3390165"
      },
      {
        "name": "연합뉴스",
        "url": "https://www.yna.co.kr/amp/view/AKR20261201120500065"
      }
    ]
  },
  "csat-final-answers-2027-20261207": {
    "approval_id": "user-approved-20261207",
    "article_title": "2027학년도 수능 최종 정답 확정…이의심사 76개 문항 변경 없어",
    "reader_guide": {
      "enabled": true,
      "audiences": [
        {
          "label": "수험생",
          "title": "확인할 사항",
          "sections": [
            {
              "type": "check",
              "items": [
                {
                  "text": "평가원 정답 및 성적 통지 안내와 지원 대학의 정시 모집요강을 확인하세요."
                }
              ]
            }
          ]
        }
      ]
    },
    "sources": [
      {
        "name": "평가원 발표(정책브리핑)",
        "url": "https://www.korea.kr/briefing/pressReleaseView.do?newsId=156791792"
      },
      {
        "name": "연합뉴스",
        "url": "https://www.yna.co.kr/amp/view/AKR20261201152500530"
      },
      {
        "name": "인천광역시교육청 · 2027학년도 수능 일정 자료집",
        "url": "https://www.ice.go.kr/upload/ice/na/bbs_1482/2026/04/b38c68a1f07bfba215f2107e1e040910.pdf#page=34"
      }
    ]
  },
  "gov24-elementary-care-20261207": {
    "approval_id": "user-approved-20261207",
    "article_title": "초등돌봄 신청 창구 정부24로 통합…학교·지역 돌봄 조회와 신청",
    "reader_guide": {
      "enabled": true,
      "audiences": [
        {
          "label": "학부모",
          "title": "확인할 사항",
          "sections": [
            {
              "type": "check",
              "items": [
                {
                  "text": "정부24에서 지역별 돌봄 서비스와 신청 조건을 확인하세요."
                }
              ]
            }
          ]
        }
      ]
    },
    "sources": [
      {
        "name": "행정안전부",
        "url": "https://www.mois.go.kr/frt/bbs/type010/commonSelectBoardArticle.do?bbsId=BBSMSTR_000000000008&nttId=131335"
      },
      {
        "name": "연합뉴스",
        "url": "https://www.yna.co.kr/view/AKR20261130015400530"
      }
    ]
  },
  "question-based-lessons-20261207": {
    "approval_id": "user-approved-20261207",
    "article_title": "학생의 질문이 수업의 출발점으로…123편 중 우수사례 9편 선정",
    "reader_guide": {
      "enabled": true,
      "audiences": [
        {
          "label": "교사",
          "title": "확인할 사항",
          "sections": [
            {
              "type": "check",
              "items": [
                {
                  "text": "에듀넷 수상작 공개 여부와 교과 성취기준에 맞춘 적용 방법을 확인하세요."
                }
              ]
            }
          ]
        }
      ]
    },
    "sources": [
      {
        "name": "교육부 · 질문 중심 수업 우수사례 공모전 결과 및 수상작",
        "url": "https://www.korea.kr/briefing/pressReleaseView.do?newsId=156791473"
      },
      {
        "name": "연합뉴스",
        "url": "https://www.yna.co.kr/view/AKR20261130036400530"
      }
    ]
  },
  "kindergarten-fee-notice-20261207": {
    "approval_id": "user-approved-20261207",
    "article_title": "2027학년도 유치원 원비 인상률 상한 2.3%…교육부 최종 고시",
    "reader_guide": {
      "enabled": true,
      "audiences": [
        {
          "label": "학부모",
          "title": "확인할 사항",
          "sections": [
            {
              "type": "check",
              "items": [
                {
                  "text": "유치원별 실제 원비와 지원금 적용 내역을 확인하세요."
                }
              ]
            }
          ]
        }
      ]
    },
    "sources": [
      {
        "name": "2027학년도 교육부 고시",
        "url": "https://www.moe.go.kr/boardCnts/viewRenew.do?boardID=141&boardSeq=107917&lev=0&m=040401&s=moe"
      },
      {
        "name": "2026학년도 개정 고시",
        "url": "https://www.moe.go.kr/boardCnts/viewRenew.do?boardID=141&boardSeq=107916&lev=0&m=040401&s=moe"
      }
    ]
  },
  "digital-saessak-five-years-20261207": {
    "approval_id": "user-approved-20261207",
    "article_title": "디지털새싹 5년 누적 110만 명…AI 교육 기회 확대, 학습 효과는 어떻게 확인할까",
    "reader_guide": {
      "enabled": true,
      "audiences": [
        {
          "label": "학생·교사",
          "title": "확인할 사항",
          "sections": [
            {
              "type": "check",
              "items": [
                {
                  "text": "프로그램의 대상 학년과 수준, 정규수업 연계 방법을 확인하세요."
                }
              ]
            }
          ]
        }
      ]
    },
    "sources": [
      {
        "name": "교육부 분석 자료 발간",
        "url": "https://www.moe.go.kr/boardCnts/viewRenew.do?boardID=294&boardSeq=107886&lev=0&m=020402&s=moe"
      },
      {
        "name": "한국과학창의재단 사업 공모",
        "url": "https://www.kosac.re.kr/menus/274/bns/PBANC_00000000000390"
      }
    ]
  },
  "my-chip-university-20261207": {
    "approval_id": "user-approved-20261207",
    "article_title": "대학생이 설계한 반도체를 실제 칩으로…51개 대학 922명 참여한 실습 교육",
    "reader_guide": {
      "enabled": true,
      "audiences": [
        {
          "label": "대학 지원자·대학생",
          "title": "확인할 사항",
          "sections": [
            {
              "type": "check",
              "items": [
                {
                  "text": "대학별 반도체 설계 실습과 칩 제작 지원 조건을 확인하세요."
                }
              ]
            }
          ]
        }
      ]
    },
    "sources": [
      {
        "name": "과기정통부",
        "url": "https://www.korea.kr/briefing/pressReleaseView.do?newsId=156791247"
      },
      {
        "name": "과학기술정보통신부 · 대회 결과와 참가 자격",
        "url": "https://www.korea.kr/common/download.do?fileId=198598510&tblKey=GMN"
      }
    ]
  },
  "apec-ai-education-20261207": {
    "approval_id": "user-approved-20261207",
    "article_title": "APEC 교육 리더스 프로그램, 11개 회원경제체 참여 계획에 교실 방문 포함",
    "reader_guide": {
      "enabled": true,
      "audiences": [
        {
          "label": "교사·교육 관계자",
          "title": "확인할 사항",
          "sections": [
            {
              "type": "check",
              "items": [
                {
                  "text": "정책 요약서 및 실제 발표 자료 공개 여부를 확인하세요."
                }
              ]
            }
          ]
        }
      ]
    },
    "sources": [
      {
        "name": "교육부",
        "url": "https://www.moe.go.kr/boardCnts/viewRenew.do?boardID=294&boardSeq=107884&lev=0&m=020402&s=moe"
      },
      {
        "name": "연합뉴스",
        "url": "https://www.yna.co.kr/view/AKR20261127117600530"
      }
    ]
  },
  "daegu-depth-ai-assessment-20261207": {
    "approval_id": "user-approved-20261207",
    "article_title": "대구 AI 평가 플랫폼 DEPTH 개발 완료…2027년 학교 단위 시범 운영 추진",
    "reader_guide": {
      "enabled": true,
      "audiences": [
        {
          "label": "교사·학생",
          "title": "확인할 사항",
          "sections": [
            {
              "type": "check",
              "items": [
                {
                  "text": "학교별 평가 기준과 피드백·이의제기 절차를 확인하세요."
                }
              ]
            }
          ]
        }
      ]
    },
    "sources": [
      {
        "name": "대구시교육청",
        "url": "https://www.dge.go.kr/pr/na/ntt/selectNttInfo.do?mi=9870&nttSn=2225279"
      },
      {
        "name": "뉴시스",
        "url": "https://www.newsis.com/view/NISX20261125_0003882876"
      }
    ]
  }
};
window.ARCHIVE_ARTICLES=window.ARCHIVE_ARTICLES||[];
window.ARTICLE_CONTENTS=window.ARTICLE_CONTENTS||{};
window.READER_GUIDE_ADDITIONS={...(window.READER_GUIDE_ADDITIONS||{}),...additions};
stories.slice().reverse().forEach(story=>{
  const group=window.CATEGORY_NEWS?.[story.navCategory];
  if(!group) throw new Error('Missing article category: '+story.navCategory);
  if(!group.articles.some(row=>row[3]===story.id)) group.articles.unshift([story.title,story.description,story.image,story.id,story.category]);
  if(!window.ARCHIVE_ARTICLES.some(a=>a.id===story.id)) window.ARCHIVE_ARTICLES.unshift(story);
  window.ARTICLE_CONTENTS[story.id]=contents[story.id];
});
window.VIEWTIFUL_20261207_STORIES=stories;
// Only update the image caption of an article in this batch.
document.addEventListener('DOMContentLoaded',()=>{
  if(document.body.dataset.page!=='article')return;
  const id=new URLSearchParams(location.search).get('id');
  const story=stories.find(s=>s.id===id);
  const caption=document.querySelector('.article-visual figcaption');
  if(story?.imageCaption&&caption)caption.textContent=story.imageCaption;
});
})();
