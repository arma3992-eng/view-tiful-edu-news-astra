'use strict';
// View-tiful Edu user-approved article batch; fixed KST publishing timestamps.
(()=>{
const stories=[
  {
    "id": "ai-focus-school-practices-20261128",
    "navCategory": "digital",
    "category": "AI·디지털교육",
    "title": "AI 중점학교 1,141곳, 10개 우수사례 공개…수업 시간에서 실제 프로젝트로",
    "image": "01_ai_focus_schools",
    "summary": [
      "2026년 AI 중점학교 운영 규모는 전국 1,141개교다.",
      "교육부는 11월 28일 성과공유회에서 10개 우수학교 시상을 예고했다.",
      "2027년 1,500개교와 2028년 2,000개교는 확대 목표다."
    ],
    "description": "2026년 AI 중점학교 운영 규모는 전국 1,141개교다.",
    "alt": "AI 중점학교 1,141곳, 10개 우수사례 공개…수업 시간에서 실제 프로젝트로",
    "imageCaption": "View-tiful Edu 데이터 시각화 · 기사에 명시한 발표 시점 기준",
    "readingLabel": "AI·디지털교육 · 2분 읽기",
    "publishedAt": "2026-11-28T21:07:00+09:00",
    "updatedAt": "2026-11-29T09:44:48+09:00",
    "vtnVideo": {"src": "assets/videos/vtn-01-ai-focus-schools.mp4", "poster": "assets/01_ai_focus_schools.jpg", "host": "티유", "seconds": 60.1339}
  },
  {
    "id": "high-school-credit-practices-20261126",
    "navCategory": "school-policy",
    "category": "학교·교육정책",
    "title": "고교학점제 2년 차, 개별 시간표와 온라인학교…교원 3단체는 보완 요구",
    "image": "02_high_school_credit_system",
    "summary": [
      "교육부와 평가원은 고교학점제 운영 사례를 소개했다.",
      "교사노조연맹·한국교총·전교조는 공동성명을 통해 제도 보완을 요구했다.",
      "우수사례가 모든 학교의 동일한 운영 여건을 보장하는 것은 아니다."
    ],
    "description": "교육부와 평가원은 고교학점제 운영 사례를 소개했다.",
    "alt": "고교학점제 2년 차, 개별 시간표와 온라인학교…교원 3단체는 보완 요구",
    "imageCaption": "이해를 돕기 위한 AI 생성 삽화 (실제 현장 사진 아님)",
    "readingLabel": "학교·교육정책 · 2분 읽기",
    "publishedAt": "2026-11-28T21:07:00+09:00",
    "updatedAt": "2026-11-29T09:44:48+09:00",
    "vtnVideo": {"src": "assets/videos/vtn-02-high-school-credit.mp4", "poster": "assets/02_high_school_credit_system.jpg", "host": "뷰리", "seconds": 58.9061}
  },
  {
    "id": "csat-paper-retention-20261125",
    "navCategory": "admissions",
    "category": "입시·수능",
    "title": "수능 시험지 보관 1년에서 5년으로 연장 추진…233개 시험장 폐기 경위 조사",
    "image": "03_csat_paper_retention",
    "summary": [
      "교육부가 시험지 보관기간 연장을 추진한다고 밝혔다.",
      "2026학년도 수능 시험장 1,310개교 중 233개교가 폐기한 것으로 조사됐다.",
      "폐기 사실만으로 규정 위반을 단정할 수 없다."
    ],
    "description": "교육부가 시험지 보관기간 연장을 추진한다고 밝혔다.",
    "alt": "수능 시험지 보관 1년에서 5년으로 연장 추진…233개 시험장 폐기 경위 조사",
    "imageCaption": "View-tiful Edu 데이터 시각화 · 기사에 명시한 발표 시점 기준",
    "readingLabel": "입시·수능 · 2분 읽기",
    "publishedAt": "2026-11-28T21:07:00+09:00",
    "updatedAt": "2026-11-29T09:44:48+09:00",
    "vtnVideo": {"src": "assets/videos/vtn-03-csat-paper-retention.mp4", "poster": "assets/03_csat_paper_retention.jpg", "host": "티유", "seconds": 50.4685}
  },
  {
    "id": "ai-assessment-guidelines-20261126",
    "navCategory": "digital",
    "category": "AI·디지털교육",
    "title": "수행평가 AI 일률 금지 아니다…교육부, 기존 활용 기준 재확인",
    "image": "04_ai_performance_assessment",
    "summary": [
      "교육부가 수행평가 AI 활용에 관한 입장을 11월 26일 재확인했다.",
      "평가마다 사용 가능 여부와 허용 범위가 달라질 수 있다.",
      "지필평가의 전자기기 관리와 수행평가의 교육적 활용을 구분해야 한다."
    ],
    "description": "교육부가 수행평가 AI 활용에 관한 입장을 11월 26일 재확인했다.",
    "alt": "수행평가 AI 일률 금지 아니다…교육부, 기존 활용 기준 재확인",
    "imageCaption": "이해를 돕기 위한 AI 생성 삽화 (실제 현장 사진 아님)",
    "readingLabel": "AI·디지털교육 · 2분 읽기",
    "publishedAt": "2026-11-28T21:07:00+09:00",
    "updatedAt": "2026-11-29T09:44:48+09:00",
    "vtnVideo": {"src": "assets/videos/vtn-04-ai-assessment.mp4", "poster": "assets/04_ai_performance_assessment.jpg", "host": "뷰리·티유", "seconds": 51.2522}
  },
  {
    "id": "teacher-child-protection-reform-20261126",
    "navCategory": "school-policy",
    "category": "학교·교육정책",
    "title": "교원 아동학대 신고 제도 손질…정당한 생활지도 보호와 아동 안전의 균형",
    "image": "05_teacher_student_protection",
    "summary": [
      "정부가 교원의 정당한 교육활동 보호를 위한 제도 개선 방안을 발표했다.",
      "법 개정과 수사 절차 개선이 추진되며 실제 학대는 보호 대상이 아니다.",
      "혐의 없음 비율의 분모는 전체 신고 건수가 아니다."
    ],
    "description": "정부가 교원의 정당한 교육활동 보호를 위한 제도 개선 방안을 발표했다.",
    "alt": "교원 아동학대 신고 제도 손질…정당한 생활지도 보호와 아동 안전의 균형",
    "imageCaption": "이해를 돕기 위한 AI 생성 삽화 (실제 현장 사진 아님)",
    "readingLabel": "학교·교육정책 · 2분 읽기",
    "publishedAt": "2026-11-28T21:07:00+09:00"
  },
  {
    "id": "early-childhood-private-education-forum-20261127",
    "navCategory": "school-policy",
    "category": "학교·교육정책",
    "title": "영유아 조기 사교육, 4개 학회가 발달 영향 점검…놀이와 관계에 주목",
    "image": "06_early_childhood_play_learning",
    "summary": [
      "교육부와 육아정책연구소는 11월 26일 보도자료에서 27일 영유아 사교육 정책토론회 일정을 안내했다.",
      "4개 학회의 연구 발표와 11개 주체 공동 실천 서약이 계획됐다.",
      "모든 조기교육의 효과를 같은 방향으로 일반화할 수는 없다."
    ],
    "description": "교육부와 육아정책연구소는 11월 26일 보도자료에서 27일 영유아 사교육 정책토론회 일정을 안내했다.",
    "alt": "영유아 조기 사교육, 4개 학회가 발달 영향 점검…놀이와 관계에 주목",
    "imageCaption": "이해를 돕기 위한 AI 생성 삽화 (실제 현장 사진 아님)",
    "readingLabel": "학교·교육정책 · 2분 읽기",
    "publishedAt": "2026-11-28T21:07:00+09:00"
  },
  {
    "id": "national-scholarship-first-2027-spring",
    "navCategory": "school-policy",
    "category": "학교·교육정책",
    "title": "2027학년도 국가장학금 1차 접수 시작…신청과 서류 마감일 다르다",
    "image": "07_scholarship_schedule",
    "summary": [
      "2027년 1학기 국가장학금 1차 신청이 11월 24일 시작됐다.",
      "신청 마감은 2027년 1월 7일 오후 6시다.",
      "서류·가구원 동의 마감은 1월 14일 오후 6시다."
    ],
    "description": "2027년 1학기 국가장학금 1차 신청이 11월 24일 시작됐다.",
    "alt": "2027학년도 국가장학금 1차 접수 시작…신청과 서류 마감일 다르다",
    "imageCaption": "View-tiful Edu 데이터 시각화 · 기사에 명시한 발표 시점 기준",
    "readingLabel": "학교·교육정책 · 2분 읽기",
    "publishedAt": "2026-11-28T21:07:00+09:00"
  },
  {
    "id": "high-school-exam-device-rules-20261124",
    "navCategory": "school-policy",
    "category": "학교·교육정책",
    "title": "고교 기말고사 스마트기기 적발 시 당일 전 과목 0점 추진…교사 부담도 쟁점",
    "image": "08_exam_smart_device_rules",
    "summary": [
      "교육부가 중등 내신평가 전자기기 관리 강화 방안을 발표했다.",
      "고교 기말고사부터 우선 적용하는 방안으로, 당일 전체 과목 성적 처리 기준 강화가 포함됐다.",
      "학생은 학교별 실제 규정과 안내를 확인해야 한다."
    ],
    "description": "교육부가 중등 내신평가 전자기기 관리 강화 방안을 발표했다.",
    "alt": "고교 기말고사 스마트기기 적발 시 당일 전 과목 0점 추진…교사 부담도 쟁점",
    "imageCaption": "이해를 돕기 위한 AI 생성 삽화 (실제 현장 사진 아님)",
    "readingLabel": "학교·교육정책 · 2분 읽기",
    "publishedAt": "2026-11-28T21:07:00+09:00"
  },
  {
    "id": "youth-robotics-challenge-20261121",
    "navCategory": "digital",
    "category": "AI·디지털교육",
    "title": "청소년 114명, 로봇으로 응급상황 해결 도전…AI교육은 교실 밖으로 확장될까",
    "image": "09_youth_robotics_challenge",
    "summary": [
      "11월 21일 청소년 로보틱스 챌린지 결선이 열렸다.",
      "전국 108개교 135팀 약 500명이 예선에 참여하고 32팀 114명이 결선에 올랐다.",
      "대회 성과가 학교 수업으로 이어지는지는 별도 검증이 필요하다."
    ],
    "description": "11월 21일 청소년 로보틱스 챌린지 결선이 열렸다.",
    "alt": "청소년 114명, 로봇으로 응급상황 해결 도전…AI교육은 교실 밖으로 확장될까",
    "imageCaption": "이해를 돕기 위한 AI 생성 삽화 (실제 현장 사진 아님)",
    "readingLabel": "AI·디지털교육 · 2분 읽기",
    "publishedAt": "2026-11-28T21:07:00+09:00"
  },
  {
    "id": "teacher-ai-training-20261120",
    "navCategory": "digital",
    "category": "AI·디지털교육",
    "title": "MS·구글·AWS와 교사 AI 연수…240명 실습, 교실 수업으로 이어질까",
    "image": "10_teacher_ai_training",
    "summary": [
      "교육부와 한국과학창의재단이 기업과 연계한 교사 AI·융합교육 연수를 발표했다.",
      "교사와 교육청 담당자 약 240명이 대상이다.",
      "11월 21일~12월 5일 연수와 12월 11일 성과공유회가 계획됐다."
    ],
    "description": "교육부와 한국과학창의재단이 기업과 연계한 교사 AI·융합교육 연수를 발표했다.",
    "alt": "MS·구글·AWS와 교사 AI 연수…240명 실습, 교실 수업으로 이어질까",
    "imageCaption": "이해를 돕기 위한 AI 생성 삽화 (실제 현장 사진 아님)",
    "readingLabel": "AI·디지털교육 · 2분 읽기",
    "publishedAt": "2026-11-28T21:07:00+09:00"
  },
  {
    "id": "csat-device-incidents-20261120",
    "navCategory": "admissions",
    "category": "입시·수능",
    "title": "11월 20일 수능 전자기기 집계 111건…재난문자 계기 54건, 기기 사용 5건",
    "image": "11_csat_device_incidents",
    "summary": [
      "교육부의 11월 20일 발표 당시 전자기기 관련 적발은 111건이었다.",
      "위급재난문자 관련 54건, 그 외 스마트기기 적발 52건, 시험 중 스마트기기 활용 5건으로 구분됐다.",
      "적발과 최종 제재, 실제 AI 사용 여부는 동일한 개념이 아니다."
    ],
    "description": "교육부의 11월 20일 발표 당시 전자기기 관련 적발은 111건이었다.",
    "alt": "11월 20일 수능 전자기기 집계 111건…재난문자 계기 54건, 기기 사용 5건",
    "imageCaption": "View-tiful Edu 데이터 시각화 · 기사에 명시한 발표 시점 기준",
    "readingLabel": "입시·수능 · 2분 읽기",
    "publishedAt": "2026-11-28T21:07:00+09:00"
  },
  {
    "id": "uzbek-vocational-korean-20261119",
    "navCategory": "school-policy",
    "category": "학교·교육정책",
    "title": "한국어 배우는 우즈베키스탄 직업학교 3곳에서 25곳으로…K-마이스터 교육도 해외로",
    "image": "12_uzbek_vocational_korean",
    "summary": [
      "우즈베키스탄 한국어반 운영 직업학교가 2025년 3곳에서 2026년 25곳으로 늘었다.",
      "교육부와 경북교육청은 2027년 K-마이스터 직업교육 모델 개발을 시범 추진할 계획이다.",
      "실제 취업률이나 기술 역량 개선 성과는 추가 검증이 필요하다."
    ],
    "description": "우즈베키스탄 한국어반 운영 직업학교가 2025년 3곳에서 2026년 25곳으로 늘었다.",
    "alt": "한국어 배우는 우즈베키스탄 직업학교 3곳에서 25곳으로…K-마이스터 교육도 해외로",
    "imageCaption": "View-tiful Edu 데이터 시각화 · 기사에 명시한 발표 시점 기준",
    "readingLabel": "학교·교육정책 · 2분 읽기",
    "publishedAt": "2026-11-28T21:07:00+09:00"
  },
  {
    "id": "international-student-education-forum-20261125",
    "navCategory": "school-policy",
    "category": "학교·교육정책",
    "title": "외국인 유학생 유치 넘어 교육의 질·취업·정주로…대교협 정책포럼",
    "image": null,
    "summary": [
      "대교협은 11월 25일 대학의 외국인 유학생 교육 역량을 주제로 정책포럼을 개최했다.",
      "공식 자료집에는 교육 품질 관리와 비자 개선 관련 발표가 포함됐다.",
      "포럼 자체가 비자 제도 개정을 의미하지는 않는다."
    ],
    "description": "대교협은 11월 25일 대학의 외국인 유학생 교육 역량을 주제로 정책포럼을 개최했다.",
    "alt": "",
    "imageCaption": null,
    "readingLabel": "학교·교육정책 · 2분 읽기",
    "publishedAt": "2026-11-28T21:07:00+09:00"
  },
  {
    "id": "nursery-infant-class-flexibility-20261122",
    "navCategory": "school-policy",
    "category": "학교·교육정책",
    "title": "신도시 어린이집, 영아반만 운영 가능…시간제보육 선택지도 확대",
    "image": null,
    "summary": [
      "교육부가 영유아보육법 시행규칙 개정·공포를 발표했다.",
      "신도시 등 영아 수요 증가 지역의 반 편성 기준을 유연하게 조정하는 내용이다.",
      "시간제보육이 선택 항목에 추가됐다고 모든 국공립어린이집이 제공하는 것은 아니다."
    ],
    "description": "교육부가 영유아보육법 시행규칙 개정·공포를 발표했다.",
    "alt": "",
    "imageCaption": null,
    "readingLabel": "학교·교육정책 · 2분 읽기",
    "publishedAt": "2026-11-28T21:07:00+09:00"
  },
  {
    "id": "admissions-false-application-reporting-20261123",
    "navCategory": "admissions",
    "category": "입시·수능",
    "title": "경쟁률 알아내려 ‘가짜 지원’까지…교육부, 대입 허위 원서접수 신고받는다",
    "image": null,
    "summary": [
      "교육부가 대입 허위 원서접수 신고창구를 열었다.",
      "운영 기간은 2026년 11월 23일부터 2027년 2월 28일까지다.",
      "신고만으로 부정행위가 확정되는 것은 아니다."
    ],
    "description": "교육부가 대입 허위 원서접수 신고창구를 열었다.",
    "alt": "",
    "imageCaption": null,
    "readingLabel": "입시·수능 · 2분 읽기",
    "publishedAt": "2026-11-28T21:07:00+09:00"
  },
  {
    "id": "university-exam-device-response-20261120",
    "navCategory": "admissions",
    "category": "입시·수능",
    "title": "논술 등 대학별고사 46개 대학 점검…AI 부정행위 긴급 대응반 가동",
    "image": null,
    "summary": [
      "교육부와 대교협이 11월 20일 46개 대학의 대학별고사 부정행위 대응방안을 점검했다.",
      "2027학년도 대학별고사 종료 시까지 긴급 대응반을 운영한다고 밝혔다.",
      "대학별 감독 규칙이 모두 동일하게 바뀌었다는 뜻은 아니다."
    ],
    "description": "교육부와 대교협이 11월 20일 46개 대학의 대학별고사 부정행위 대응방안을 점검했다.",
    "alt": "",
    "imageCaption": null,
    "readingLabel": "입시·수능 · 2분 읽기",
    "publishedAt": "2026-11-28T21:07:00+09:00"
  },
  {
    "id": "seoul-teacher-protection-case-manager-20261113",
    "navCategory": "school-policy",
    "category": "학교·교육정책",
    "title": "서울 교권침해 대응 1대1 사안전담제 추진 보도…현재 지원 창구는 SEM119",
    "image": null,
    "summary": [
      "서울시교육청의 2027년 1대1 사안전담제 추진 계획이 보도됐다.",
      "기존 SEM119 등 지원체계와 전담자 연계 방안을 구분해야 한다.",
      "구체적인 인력 배치와 시행 여부는 공식 자료 추가 확인이 필요하다."
    ],
    "description": "서울시교육청의 2027년 1대1 사안전담제 추진 계획이 보도됐다.",
    "alt": "",
    "imageCaption": null,
    "readingLabel": "학교·교육정책 · 2분 읽기",
    "publishedAt": "2026-11-28T21:07:00+09:00"
  }
];
const contents={
  "ai-focus-school-practices-20261128": {
    "sections": [
      {
        "paragraphs": [
          "학교의 AI 교육은 어떤 모습으로 이루어지고 있을까. 교육부는 11월 27일, 다음 날 고려대에서 AI 중점학교 성과공유회를 개최하고 우수 운영 사례 10곳을 시상할 계획이라고 발표했다. 반포고는 교육과정과 교원 협력, 익산가온초는 스마트팜과 로봇축구, 울산 경의고는 공공데이터를 활용한 서비스 설계 사례를 소개 대상으로 올렸다.",
          "올해 운영 규모는 초등 530곳, 중학교 279곳, 고등학교 319곳, 특수학교 13곳이다. 합계는 1,141곳이며 정부의 확대 목표는 2027년 1,500곳, 2028년 2,000곳이다. 학교 수는 교육 기회의 규모를 보여주지만 학생의 실제 역량 향상을 직접 입증하지는 않는다. 학교별 수업 시수와 참여율, 평가 결과 등을 함께 살펴볼 필요가 있다."
        ]
      }
    ],
    "sources": [
      {
        "name": "교육부 보도자료",
        "url": "https://www.moe.go.kr/boardCnts/viewRenew.do?boardID=294&boardSeq=107869&lev=0&m=020402&opType=N&s=moe"
      },
      {
        "name": "뉴스핌 학교급별 규모",
        "url": "https://www.newspim.com/news/view/20261127000063"
      },
      {
        "name": "연합뉴스",
        "url": "https://www.yna.co.kr/view/AKR20261127061700530"
      }
    ]
  },
  "high-school-credit-practices-20261126": {
    "sections": [
      {
        "paragraphs": [
          "2025년 전면 도입된 고교학점제가 2년 차를 맞았다. 교육부와 한국교육과정평가원은 11월 26일 성과공유회를 열었다. 대전 대신고는 학생별 시간표를, 강원온라인학교는 소규모학교 대상 온라인 교육과정을 소개했다. 유한대는 고교·대학 연계 교육 사례를 공유했다.",
          "희망 과목을 실제로 수강할 수 있도록 시간표와 교원 배치, 학교 간 협력을 조정하는 것이 제도의 중요한 과제다. 같은 날 교사노조연맹·한국교총·전교조는 공동성명을 통해 학교 유형과 지역별 여건 차이를 반영한 개선 논의가 필요하다고 밝혔다.",
          "우수사례는 가능한 운영 방법을 보여주지만 전국의 정책 효과를 증명하는 자료는 아니다. 과목 개설률과 미개설 수요, 교원 업무 부담, 지역별 접근성 등을 함께 확인해야 한다."
        ]
      }
    ],
    "sources": [
      {
        "name": "교육부·평가원 보도자료",
        "url": "https://www.moe.go.kr/boardCnts/viewRenew.do?boardID=294&boardSeq=107848&lev=0&m=020402&opType=N&page=1&s=moe&searchType=null&statusYN=W"
      },
      {
        "name": "교사노조연맹 공동성명",
        "url": "https://www.kftu.net/board/index.html?id=news&no=796"
      },
      {
        "name": "보도자료 재게시",
        "url": "https://ksgc.co.kr/press/156790874"
      }
    ]
  },
  "csat-paper-retention-20261125": {
    "sections": [
      {
        "paragraphs": [
          "수능이 끝난 뒤 부정행위 의혹이 제기됐을 때 시험지를 다시 확인할 수 있는 기간이 길어질 전망이다. 교육부는 11월 25일 현행 1년인 문제지 보관기간을 5년으로 연장하는 방안을 추진한다고 밝혔다.",
          "11월 24일 오후 1시 기준 2026학년도 수능 시험장 1,310개교 중 1,077개교는 보관했고 233개교는 폐기한 것으로 파악됐다. 학교 단위 집계이며 시험지 부수가 아니다. 비율로는 각각 82.2%, 17.8%다.",
          "보관기간 확대는 사후 검증 자료를 확보하는 데 도움이 될 수 있다. 다만 폐기 시점과 경위에 따라 판단이 달라질 수 있으며 시행 시점도 추가 확인이 필요하다."
        ]
      }
    ],
    "sources": [
      {
        "name": "교육부 시험지 보관기간 연장 보도자료",
        "url": "https://www.moe.go.kr/boardCnts/viewRenew.do?boardID=294&boardSeq=107837&lev=0&m=020402&s=moe"
      },
      {
        "name": "대한민국 정책브리핑 · 시험지 보관 현황",
        "url": "https://www.korea.kr/news/policyNewsView.do?newsId=148976496"
      },
      {
        "name": "아주경제 보관 현황 보도",
        "url": "https://www4.ajunews.com/view/20261125093903357"
      }
    ]
  },
  "ai-assessment-guidelines-20261126": {
    "sections": [
      {
        "paragraphs": [
          "학교 시험에서 스마트기기 감독이 강화되는 가운데 수행평가의 AI 사용 기준은 별도로 살펴봐야 한다. 교육부는 11월 26일 수행평가에서 AI를 일괄적으로 금지하는 대신 교육 목적에 맞게 활용하도록 지원한다는 입장을 밝혔다.",
          "교육부와 교육청의 기존 공동 지침에 따르면 학교는 평가마다 AI 사용 가능 여부와 허용 범위를 정하고 이를 학생과 보호자에게 미리 알려야 한다. 교사가 학생의 활동을 관찰해 독자적인 사고가 평가에 반영되도록 하는 것도 중요한 원칙이다.",
          "교육부는 2025년 12월 수행평가 관리방안을 배포했다. 11월 26일 설명자료에 따르면 연내 배포 예정인 AI 활용 가이드는 교사의 수업 활용을 중심으로 하며 수행평가에 대한 새 규제는 포함하지 않는다."
        ]
      }
    ],
    "sources": [
      {
        "name": "교육부 수행평가 AI 활용 설명자료",
        "url": "https://www.moe.go.kr/boardCnts/viewRenew.do?boardID=295&boardSeq=107860&lev=0&m=020401&opType=N&page=1&s=moe&searchType=null&statusYN=W"
      },
      {
        "name": "수행평가 AI 활용 관리 방안",
        "url": "https://www.togetherschool.go.kr/playGround/policyNotification/detailView?pstId=86722"
      },
      {
        "name": "연합뉴스",
        "url": "https://www.yna.co.kr/view/AKR20261126108600530"
      }
    ]
  },
  "teacher-child-protection-reform-20261126": {
    "sections": [
      {
        "paragraphs": [
          "정부가 교원의 정당한 생활지도와 아동학대의 경계를 명확히 하기 위한 제도 개선에 나섰다. 11월 26일 발표한 관계부처 방안에는 아동복지법과 초·중등교육법 개정 추진이 포함됐다. 교육 목적을 벗어나 학생에게 위해를 가하는 행위까지 면책하는 것은 아니다.",
          "경찰은 혐의가 없음이 명백한 사안을 입건 전에 신속하게 종결하도록 절차를 개선할 계획이다. 수사에 들어간 아동학대 사건의 전건송치 원칙은 이번 방안에서 유지된다. 교원단체는 조사 부담을 줄일 추가 조치가 필요하다고 지적했다.",
          "교육부가 공개한 2023년 9월 25일~2026년 8월 31일 집계에 따르면 신고 2,321건 가운데 정당한 교육활동이라는 교육감 의견서가 제출된 사건은 1,719건이다. 그중 종결된 1,323건에서 1,231건이 혐의 없음으로 처리됐다. 약 93%는 해당 종결 사건을 분모로 한 비율이며 전체 신고의 허위 신고 비율이 아니다."
        ]
      }
    ],
    "sources": [
      {
        "name": "교육부 관계부처 합동 보도자료",
        "url": "https://www.moe.go.kr/boardCnts/viewRenew.do?boardID=294&boardSeq=107904&lev=0&m=020402&opType=N&page=1&s=moe&searchType=null&statusYN=W"
      },
      {
        "name": "경향신문",
        "url": "https://www.khan.co.kr/article/202611262134005/"
      },
      {
        "name": "파이낸셜뉴스",
        "url": "https://www.fnnews.com/news/202611261429431647"
      }
    ]
  },
  "early-childhood-private-education-forum-20261127": {
    "sections": [
      {
        "paragraphs": [
          "어린 나이에 학습을 시작하는 것이 언제나 유리할까. 교육부와 육아정책연구소는 11월 26일 보도자료에서 다음 날 영유아 사교육 인식개선 정책토론회를 열 계획이라고 밝혔다. 소아청소년과학, 정신건강, 인지과학, 유아교육 분야의 연구 발표와 공동 실천 서약이 예정됐다.",
          "논의의 초점은 지나친 선행학습과 성취 압박이 아이의 정서와 학습 동기에 미칠 수 있는 부담, 발달단계에 맞는 경험이다. 학습을 시작하는 시점뿐 아니라 활동 내용과 아이의 흥미, 놀이와 관계의 균형도 중요하게 살펴볼 필요가 있다.",
          "다만 토론회 개최나 개별 전문가의 발표만으로 모든 조기교육이 해롭다는 결론을 내릴 수는 없다. 연구 대상, 방법, 효과 크기를 확인해야 한다."
        ]
      }
    ],
    "sources": [
      {
        "name": "교육부 보도자료",
        "url": "https://www.moe.go.kr/boardCnts/viewRenew.do?boardID=294&boardSeq=107856&lev=0&m=020402&opType=N&page=1&s=moe&searchType=null&statusYN=W"
      },
      {
        "name": "연합뉴스",
        "url": "https://www.yna.co.kr/amp/view/AKR20261126054700530"
      },
      {
        "name": "보도자료 재게시",
        "url": "https://ksgc.co.kr/press/156790958"
      }
    ]
  },
  "national-scholarship-first-2027-spring": {
    "sections": [
      {
        "paragraphs": [
          "내년 1학기 등록금을 준비하는 대학생과 예비 신입생은 국가장학금 신청 일정을 확인해야 한다. 11월 24일 오전 9시 시작된 1차 신청은 2027년 1월 7일 오후 6시에 종료된다. 필요한 서류 제출과 가구원 동의 마감은 1월 14일 오후 6시까지다.",
          "재학생은 원칙적으로 이번 1차 기간에 신청해야 한다. 신입·편입·재입·복학생도 신청 대상에 포함되며 실제 지급 여부는 별도 심사에 따라 결정된다. 등록금 준비에 차질이 없도록 신청과 후속 절차를 구분해 확인해야 한다."
        ]
      }
    ],
    "sources": [
      {
        "name": "한국장학재단 국가장학금 안내",
        "url": "https://www.kosaf.go.kr/ko/scholar.do?hmNavi=JH%2C02%2C00%2C00&pg=scholarship_submain01"
      },
      {
        "name": "한국장학재단 2027년 1학기 1차 신청 공지",
        "url": "https://www.kosaf.go.kr/ko/notice.do?mode=view&seqNo=21508"
      }
    ]
  },
  "high-school-exam-device-rules-20261124": {
    "sections": [
      {
        "paragraphs": [
          "교육부는 11월 24일 중등 내신평가에서 전자기기 관리를 강화하는 계획을 공개했다. 기존 수능 대응에서 학교 시험으로 관리 범위가 넓어지는 것이다. 성적 처리 기준을 적발 과목에서 해당 날짜 전체 과목으로 확대하는 방안과 징계 강화 권고 등이 포함됐다.",
          "11월 25일 전북교사노조는 장비와 인력, 오인 판정에 따른 분쟁 가능성을 지적했다. 이는 교원단체의 견해이며 실제 제도의 효과는 시행 후 확인해야 한다. 제도 개선 추진과 학교별 실제 시행 기준을 구분할 필요가 있다."
        ]
      }
    ],
    "sources": [
      {
        "name": "교육부 보도자료",
        "url": "https://www.moe.go.kr/boardCnts/viewRenew.do?boardID=294&boardSeq=107814&lev=0&m=020402&opType=N&page=1&s=moe"
      },
      {
        "name": "정책브리핑",
        "url": "https://www.korea.kr/news/policyNewsView.do?newsId=148976387"
      },
      {
        "name": "연합뉴스",
        "url": "https://www.yna.co.kr/amp/view/AKR20261125128900055"
      }
    ]
  },
  "youth-robotics-challenge-20261121": {
    "sections": [
      {
        "paragraphs": [
          "11월 21일 서울 강남구 현대오토에버 연구개발센터에서는 학생들이 만든 로봇이 가상의 보건 응급상황을 해결하는 경진대회가 열렸다. 과학기술정보통신부가 추진한 2026 청소년 로보틱스 챌린지 결선이다.",
          "학생들이 팀을 이뤄 직접 설계·제작·프로그래밍한 로봇으로 과제를 해결하는 방식이다. 예선에는 전국 108개 학교 135개 팀 약 500명이 참가했다. 결선에 오른 팀은 32개, 참가자는 114명이다. 한국과학창의재단은 우승팀이 2027년 6월 국제전기통신연합 로보틱스 대회에 한국 대표로 참가할 수 있도록 지원할 예정이다.",
          "보건 응급상황이라는 과제는 코딩과 센서, 기계구조, 협업을 실제 문제해결에 적용하는 교육적 의미가 있다. 다만 대회 참여가 학업성취도 향상으로 이어졌는지는 확인되지 않았다. 지역별 참가 기회와 정규 수업 연계도 살펴볼 필요가 있다."
        ]
      }
    ],
    "sources": [
      {
        "name": "과학기술정보통신부 공식 보도자료",
        "url": "https://www.msit.go.kr/bbs/view.do?bbsSeqNo=94&mId=307&mPid=208&nttSeqNo=3187986&sCode=user"
      },
      {
        "name": "연합뉴스",
        "url": "https://www.yna.co.kr/view/AKR20261120122400017"
      },
      {
        "name": "대회 안내",
        "url": "https://fundit.zip/programs/5c5d31d2-6eed-4631-8c02-d60ac01af106"
      }
    ]
  },
  "teacher-ai-training-20261120": {
    "sections": [
      {
        "paragraphs": [
          "교육부와 한국과학창의재단은 11월 20일 MS·구글·AWS와 연계한 AI·융합교육 교사연구회 공동연수를 발표했다. 교사와 교육청 담당자 약 240명이 대상으로, 연수 일정은 11월 21일부터 12월 5일까지다. 후속 성과공유회는 12월 11일로 예정됐다.",
          "기업의 AI 도구와 수업 설계 경험을 교사 연수에 연결한다는 점이 주목된다. 다만 참여 교사의 수나 연수 시행 자체가 학생의 학습 성과 향상을 의미하지는 않는다. 참여 교사의 수업자료와 실제 적용 결과, 특정 플랫폼 의존성도 살펴봐야 한다."
        ]
      }
    ],
    "sources": [
      {
        "name": "교육부 공식 발표",
        "url": "https://www.moe.go.kr/boardCnts/viewRenew.do?boardID=294&boardSeq=107729&lev=0&m=020402"
      },
      {
        "name": "보도자료 재게시",
        "url": "https://ksgc.co.kr/press/156790063"
      }
    ]
  },
  "csat-device-incidents-20261120": {
    "sections": [
      {
        "paragraphs": [
          "교육부가 11월 20일 발표한 수능 전자기기 관련 적발 건수는 111건이다. 위급재난문자 관련 54건, 그 외 스마트기기 적발 52건, 시험 중 스마트기기 활용 적발 5건으로 구분됐다. 앞선 4교시 기준 잠정 집계 98건에서 추가 보고 등을 반영해 13건 늘었다.",
          "교육부가 국회 교육위원회에 제출한 업무보고를 인용한 11월 27일 보도에 따르면, 11월 25일 기준 전체 수능 부정행위 적발은 474건이었다. 후속 집계는 답안 작성 시간 위반 등도 포함한다. 대표 이미지는 전자기기만 집계한 11월 20일 발표의 분류를 보여준다. 적발 건수와 최종 제재 결과도 구분해야 한다."
        ]
      }
    ],
    "sources": [
      {
        "name": "교육부 공식 발표",
        "url": "https://www.moe.go.kr/boardCnts/viewRenew.do?boardID=294&boardSeq=107732&lev=0&m=020402"
      },
      {
        "name": "연합뉴스",
        "url": "https://www.yna.co.kr/amp/view/AKR20261120075451530"
      },
      {
        "name": "연합뉴스 · 교육부 국회 업무보고 후속 집계",
        "url": "https://www.yna.co.kr/view/AKR20261127043000530"
      }
    ]
  },
  "uzbek-vocational-korean-20261119": {
    "sections": [
      {
        "paragraphs": [
          "교육부는 11월 19일 우즈베키스탄 직업학교의 한국어교육 확대와 양국 직업교육 협력 현황을 발표했다. 2026년 현지에서 한국어반을 운영하는 학교는 201곳이며, 그중 직업학교가 25곳이다. 직업학교는 지난해 3곳에서 늘었다. 현지 직업교육청은 한국어교원 6명을 초청했다.",
          "우즈베키스탄 직업교육청 관계자들의 11월 16~21일 방한 계획에는 국내 직업계고 4곳의 항공·소프트웨어·자동화 설비·전자기계 교육과 시설을 살펴보는 일정이 포함됐다. 교육부와 경상북도교육청은 2027년부터 산업수요 맞춤형 교육 경험을 현지에 적용하는 모델 개발을 시범 추진할 계획이다.",
          "한국어교육과 기술교육을 진로·취업 준비와 연결하려는 흐름으로 볼 수 있다. 다만 국내 학생의 해외 취업 기회가 확정됐거나 현지 취업률이 개선됐다는 의미는 아니다."
        ]
      }
    ],
    "sources": [
      {
        "name": "교육부 공식 발표",
        "url": "https://www.moe.go.kr/boardCnts/viewRenew.do?boardID=294&boardSeq=107703&lev=0&m=020402"
      },
      {
        "name": "뉴스핌",
        "url": "https://www.newspim.com/news/view/20261119000103"
      },
      {
        "name": "대구MBC 기존 협력 보도",
        "url": "https://dgmbc.com/NewsArticle/865781"
      }
    ]
  },
  "international-student-education-forum-20261125": {
    "sections": [
      {
        "paragraphs": [
          "외국인 유학생 지원을 입학 이후 학업과 진로까지 연결하는 방안이 논의 대상에 올랐다. 한국대학교육협의회는 11월 25일 대학의 유학생 교육 역량을 주제로 정책포럼을 개최했다. 23일 공개된 자료집에는 교육부의 교육 품질 관리 발표와 법무부의 비자 개선 발표가 포함됐다.",
          "유학생 수뿐 아니라 대학별 언어교육과 학업 지원, 진로상담, 지역 취업 연계의 실제 운영을 살펴볼 필요가 있다. 포럼의 논의와 제도 변경은 구분해야 하며 실제 개선안의 시행 대상과 일정은 후속 공식 자료로 확인해야 한다."
        ]
      }
    ],
    "sources": [
      {
        "name": "대교협 공식 자료집",
        "url": "https://www.kcue.or.kr/notice/sub06.php?at=view&idx=659011"
      },
      {
        "name": "연합뉴스",
        "url": "https://www.yna.co.kr/view/AKR20261123082100530"
      },
      {
        "name": "대교협 · 포럼 개최 소식",
        "url": "https://www.kcue.or.kr/news/sub05/sub01.php?at=view&idx=659019&pagenumber=1"
      }
    ]
  },
  "nursery-infant-class-flexibility-20261122": {
    "sections": [
      {
        "paragraphs": [
          "교육부령 제397호 영유아보육법 시행규칙은 11월 20일부터 시행됐다. 별표 8에 따라 도시개발 등으로 영아반 수요가 급격히 늘거나 늘 것으로 예상되면 입소 대기를 줄이기 위해 유아반을 일시적으로 운영하지 않을 수 있다.",
          "국공립어린이집은 취약보육 네 가지에 시간제보육을 더한 다섯 가지 중 두 가지 이상을 제공하는 것이 원칙이다. 이 기준은 시행일 이후 위탁체를 선정하거나 재선정하는 경우부터 적용된다. 지역별 실제 운영 시설과 정원은 관할 지자체에서 확인할 수 있다.",
          "지역 인구 이동에 맞춰 반 편성을 조정할 여지가 생겼지만 입소 대기가 얼마나 줄어드는지는 실제 운영 결과를 확인해야 한다."
        ]
      }
    ],
    "sources": [
      {
        "name": "교육부 시행규칙 개정 보도자료",
        "url": "https://www.moe.go.kr/boardCnts/viewRenew.do?boardID=294&boardSeq=107742&lev=0&m=020402&s=moe"
      },
      {
        "name": "국가법령정보센터 · 영유아보육법 시행규칙 별표 8",
        "url": "https://www.law.go.kr/LSW/flDownload.do?bylClsCd=110201&flSeq=171628729&gubun="
      },
      {
        "name": "국가법령정보센터 · 영유아보육법 시행규칙",
        "url": "https://www.law.go.kr/법령/영유아보육법시행규칙"
      }
    ]
  },
  "admissions-false-application-reporting-20261123": {
    "sections": [
      {
        "paragraphs": [
          "대학입시는 지원 시점과 경쟁률 정보에 민감하다. 교육부는 11월 23일 대입 허위 원서접수 전용 신고창구를 마련하고 2027년 2월 28일까지 제보를 받는다고 밝혔다. 수험번호를 통해 경쟁률 정보를 추정하려는 허위 접수 의심 사례와 의뢰·알선 정황 등이 대상이다.",
          "교육부 누리집에서 발생 시기, 대학과 전형, 구체적 정황을 적고 필요한 증빙자료를 제출할 수 있다. 교육부는 사실관계를 확인하고 위법 소지가 있는 경우 법률 검토를 거쳐 고발·수사의뢰 등을 추진할 예정이다.",
          "신고창구는 사후 제보 수단이다. 향후 실제 조사 결과와 경쟁률 정보 제공 방식의 개선 여부도 확인할 필요가 있다."
        ]
      }
    ],
    "sources": [
      {
        "name": "교육부 대입 허위 원서접수 신고센터",
        "url": "https://www.moe.go.kr/sub/infoRenewal.do?m=011523&page=011523&s=moe"
      },
      {
        "name": "교육부 대입 허위 원서접수 신고센터 설치 보도자료",
        "url": "https://www.moe.go.kr/boardCnts/viewRenew.do?boardID=294&boardSeq=107743&lev=0&m=020402&s=moe"
      },
      {
        "name": "연합뉴스",
        "url": "https://www.yna.co.kr/amp/view/AKR20261120136000530"
      }
    ]
  },
  "university-exam-device-response-20261120": {
    "sections": [
      {
        "paragraphs": [
          "수능 이후 논술·면접 등 대학별고사에도 스마트기기 부정행위 대응이 확대됐다. 교육부와 한국대학교육협의회는 11월 20일 대학별고사 실시 46개 대학의 대응방안을 점검하고 수능에서 확인된 적발 사례와 대응방안을 공유했다고 밝혔다.",
          "대학별고사 부정행위 긴급 대응반을 구성해 2027학년도 대학별고사 종료 시까지 운영한다는 방침이다. 하지만 감독 방식이나 수험생 유의사항이 모든 대학에서 동일하게 변경됐다는 뜻은 아니다. 대학별 실제 시험 규정과 이의신청 절차를 구분해야 한다."
        ]
      }
    ],
    "sources": [
      {
        "name": "교육부 공식 발표",
        "url": "https://www.moe.go.kr/boardCnts/viewRenew.do?boardID=294&boardSeq=107745&lev=0&m=020402"
      },
      {
        "name": "공개 교차보도",
        "url": "https://www.newshim.kr/news/view/1065600021800366"
      }
    ]
  },
  "seoul-teacher-protection-case-manager-20261113": {
    "sections": [
      {
        "paragraphs": [
          "교권침해 사안이 발생했을 때 교사가 신고부터 법률지원과 심리회복까지 여러 기관을 따로 찾아야 하는 부담을 줄일 수 있을까. 서울시교육청이 2027년 1대1 사안전담제 도입을 추진한다는 보도가 11월 13일 나왔다.",
          "서울교육청은 기존에도 교육활동보호 긴급지원팀 SEM119, 법률지원과 심리상담 체계를 운영해 왔다. 2026년 공식 주요업무 자료에도 이러한 내용이 명시돼 있다. 새 제도의 핵심은 전담자 지정과 지원 과정의 연계에 있다.",
          "보도에 따르면 교육지원청 11곳에 초기 상담·접수 인력을 한 명씩 두고, 지속적인 지원이 필요한 사안에는 전담자를 배정하는 방안이 추진된다. 도입 일정과 실제 인력 배치는 서울시교육청의 후속 공지에서 확인할 사항이다."
        ]
      }
    ],
    "sources": [
      {
        "name": "피앤피뉴스 전담제 도입 보도",
        "url": "https://www.gosiweek.com/article/1065595925085395"
      },
      {
        "name": "서울교육청 2026 주요업무 교육활동 보호",
        "url": "https://www.sen.go.kr/resources/www/data/policydata1_9.pdf"
      },
      {
        "name": "성동광진교육지원청 교육활동보호 자료",
        "url": "https://sdgjedu.sen.go.kr/CMS/admserv/admserv06/admserv0608/admserv060801/1354617_6010.html"
      },
      {
        "name": "뉴스1 · 서울시교육청 추진 계획 보도",
        "url": "https://www.news1.kr/society/education/6349895"
      }
    ]
  }
};
const additions={
  "ai-focus-school-practices-20261128": {
    "approval_id": "user-approved-20261128",
    "article_title": "AI 중점학교 1,141곳, 10개 우수사례 공개…수업 시간에서 실제 프로젝트로",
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
                  "text": "학교의 정보 과목 개설과 프로젝트 참여 기회를 확인하세요."
                }
              ]
            }
          ]
        },
        {
          "label": "교사",
          "title": "확인할 사항",
          "sections": [
            {
              "type": "check",
              "items": [
                {
                  "text": "공개 우수사례의 수업 설계와 적용 여건을 검토하세요."
                }
              ]
            }
          ]
        }
      ]
    },
    "sources": [
      {
        "name": "교육부 보도자료",
        "url": "https://www.moe.go.kr/boardCnts/viewRenew.do?boardID=294&boardSeq=107869&lev=0&m=020402&opType=N&s=moe"
      },
      {
        "name": "뉴스핌 학교급별 규모",
        "url": "https://www.newspim.com/news/view/20261127000063"
      },
      {
        "name": "연합뉴스",
        "url": "https://www.yna.co.kr/view/AKR20261127061700530"
      }
    ]
  },
  "high-school-credit-practices-20261126": {
    "approval_id": "user-approved-20261128",
    "article_title": "고교학점제 2년 차, 개별 시간표와 온라인학교…교원 3단체는 보완 요구",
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
                  "text": "희망 과목의 실제 개설 여부와 공동교육과정 신청 절차를 확인하세요."
                }
              ]
            }
          ]
        },
        {
          "label": "교사·학교 관리자",
          "title": "확인할 사항",
          "sections": [
            {
              "type": "check",
              "items": [
                {
                  "text": "과목 선택권과 운영 부담을 함께 검토하고 학교별 개선 과제를 정리하세요."
                }
              ]
            }
          ]
        }
      ]
    },
    "sources": [
      {
        "name": "교육부·평가원 보도자료",
        "url": "https://www.moe.go.kr/boardCnts/viewRenew.do?boardID=294&boardSeq=107848&lev=0&m=020402&opType=N&page=1&s=moe&searchType=null&statusYN=W"
      },
      {
        "name": "교사노조연맹 공동성명",
        "url": "https://www.kftu.net/board/index.html?id=news&no=796"
      },
      {
        "name": "보도자료 재게시",
        "url": "https://ksgc.co.kr/press/156790874"
      }
    ]
  },
  "csat-paper-retention-20261125": {
    "approval_id": "user-approved-20261128",
    "article_title": "수능 시험지 보관 1년에서 5년으로 연장 추진…233개 시험장 폐기 경위 조사",
    "reader_guide": {
      "enabled": true,
      "audiences": [
        {
          "label": "수험생·학부모",
          "title": "확인할 사항",
          "sections": [
            {
              "type": "check",
              "items": [
                {
                  "text": "보관기간 개정의 적용 학년도와 이의제기 절차를 후속 공식 발표에서 확인하세요."
                }
              ]
            }
          ]
        }
      ]
    },
    "sources": [
      {
        "name": "교육부 시험지 보관기간 연장 보도자료",
        "url": "https://www.moe.go.kr/boardCnts/viewRenew.do?boardID=294&boardSeq=107837&lev=0&m=020402&s=moe"
      },
      {
        "name": "대한민국 정책브리핑 · 시험지 보관 현황",
        "url": "https://www.korea.kr/news/policyNewsView.do?newsId=148976496"
      },
      {
        "name": "아주경제 보관 현황 보도",
        "url": "https://www4.ajunews.com/view/20261125093903357"
      }
    ]
  },
  "ai-assessment-guidelines-20261126": {
    "approval_id": "user-approved-20261128",
    "article_title": "수행평가 AI 일률 금지 아니다…교육부, 기존 활용 기준 재확인",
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
                  "text": "자료 조사와 피드백, 결과물 작성 단계별 AI 허용 범위를 과목별 안내에서 확인하세요."
                }
              ]
            }
          ]
        },
        {
          "label": "교사",
          "title": "확인할 사항",
          "sections": [
            {
              "type": "check",
              "items": [
                {
                  "text": "평가 목적에 맞는 허용 범위와 학생의 직접 수행 여부를 확인할 방법을 사전에 안내하세요."
                }
              ]
            }
          ]
        }
      ]
    },
    "sources": [
      {
        "name": "교육부 수행평가 AI 활용 설명자료",
        "url": "https://www.moe.go.kr/boardCnts/viewRenew.do?boardID=295&boardSeq=107860&lev=0&m=020401&opType=N&page=1&s=moe&searchType=null&statusYN=W"
      },
      {
        "name": "수행평가 AI 활용 관리 방안",
        "url": "https://www.togetherschool.go.kr/playGround/policyNotification/detailView?pstId=86722"
      },
      {
        "name": "연합뉴스",
        "url": "https://www.yna.co.kr/view/AKR20261126108600530"
      }
    ]
  },
  "teacher-child-protection-reform-20261126": {
    "approval_id": "user-approved-20261128",
    "article_title": "교원 아동학대 신고 제도 손질…정당한 생활지도 보호와 아동 안전의 균형",
    "reader_guide": {
      "enabled": true,
      "audiences": [
        {
          "label": "교사·학교 관리자",
          "title": "확인할 사항",
          "sections": [
            {
              "type": "check",
              "items": [
                {
                  "text": "법 개정과 실제 시행 절차, 교육활동 보호·법률지원 체계를 확인하세요."
                }
              ]
            }
          ]
        },
        {
          "label": "학부모",
          "title": "확인할 사항",
          "sections": [
            {
              "type": "check",
              "items": [
                {
                  "text": "정당한 교육활동 보호와 아동학대 피해 신고 권리가 모두 보장되어야 한다는 점을 구분하세요."
                }
              ]
            }
          ]
        }
      ]
    },
    "sources": [
      {
        "name": "교육부 관계부처 합동 보도자료",
        "url": "https://www.moe.go.kr/boardCnts/viewRenew.do?boardID=294&boardSeq=107904&lev=0&m=020402&opType=N&page=1&s=moe&searchType=null&statusYN=W"
      },
      {
        "name": "경향신문",
        "url": "https://www.khan.co.kr/article/202611262134005/"
      },
      {
        "name": "파이낸셜뉴스",
        "url": "https://www.fnnews.com/news/202611261429431647"
      }
    ]
  },
  "early-childhood-private-education-forum-20261127": {
    "approval_id": "user-approved-20261128",
    "article_title": "영유아 조기 사교육, 4개 학회가 발달 영향 점검…놀이와 관계에 주목",
    "reader_guide": {
      "enabled": true,
      "audiences": [
        {
          "label": "영유아 보호자",
          "title": "확인할 사항",
          "sections": [
            {
              "type": "check",
              "items": [
                {
                  "text": "아이의 흥미, 휴식, 놀이 및 정서 상태를 함께 살피고 과도한 성취 압박을 피하세요."
                }
              ]
            }
          ]
        }
      ]
    },
    "sources": [
      {
        "name": "교육부 보도자료",
        "url": "https://www.moe.go.kr/boardCnts/viewRenew.do?boardID=294&boardSeq=107856&lev=0&m=020402&opType=N&page=1&s=moe&searchType=null&statusYN=W"
      },
      {
        "name": "연합뉴스",
        "url": "https://www.yna.co.kr/amp/view/AKR20261126054700530"
      },
      {
        "name": "보도자료 재게시",
        "url": "https://ksgc.co.kr/press/156790958"
      }
    ]
  },
  "national-scholarship-first-2027-spring": {
    "approval_id": "user-approved-20261128",
    "article_title": "2027학년도 국가장학금 1차 접수 시작…신청과 서류 마감일 다르다",
    "reader_guide": {
      "enabled": true,
      "audiences": [
        {
          "label": "대학생·예비 신입생",
          "title": "확인할 사항",
          "sections": [
            {
              "type": "check",
              "items": [
                {
                  "text": "한국장학재단에서 신청 상태, 제출 항목, 가구원 동의 필요 여부와 지원 요건을 확인하세요."
                }
              ]
            }
          ]
        }
      ]
    },
    "sources": [
      {
        "name": "한국장학재단 국가장학금 안내",
        "url": "https://www.kosaf.go.kr/ko/scholar.do?hmNavi=JH%2C02%2C00%2C00&pg=scholarship_submain01"
      },
      {
        "name": "한국장학재단 2027년 1학기 1차 신청 공지",
        "url": "https://www.kosaf.go.kr/ko/notice.do?mode=view&seqNo=21508"
      }
    ]
  },
  "high-school-exam-device-rules-20261124": {
    "approval_id": "user-approved-20261128",
    "article_title": "고교 기말고사 스마트기기 적발 시 당일 전 과목 0점 추진…교사 부담도 쟁점",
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
                  "text": "학교의 기말고사 유의사항과 전자기기 제출 규정, 적용 예외를 확인하세요."
                }
              ]
            }
          ]
        },
        {
          "label": "교사",
          "title": "확인할 사항",
          "sections": [
            {
              "type": "check",
              "items": [
                {
                  "text": "감독 절차와 성적 처리·이의신청 기준을 학교별 규정에 따라 확인하세요."
                }
              ]
            }
          ]
        }
      ]
    },
    "sources": [
      {
        "name": "교육부 보도자료",
        "url": "https://www.moe.go.kr/boardCnts/viewRenew.do?boardID=294&boardSeq=107814&lev=0&m=020402&opType=N&page=1&s=moe"
      },
      {
        "name": "정책브리핑",
        "url": "https://www.korea.kr/news/policyNewsView.do?newsId=148976387"
      },
      {
        "name": "연합뉴스",
        "url": "https://www.yna.co.kr/amp/view/AKR20261125128900055"
      }
    ]
  },
  "youth-robotics-challenge-20261121": {
    "approval_id": "user-approved-20261128",
    "article_title": "청소년 114명, 로봇으로 응급상황 해결 도전…AI교육은 교실 밖으로 확장될까",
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
                  "text": "실생활의 문제를 발견하고 여러 기술을 조합해 해결하는 프로젝트에 참여할 기회를 확인하세요."
                }
              ]
            }
          ]
        }
      ]
    },
    "sources": [
      {
        "name": "과학기술정보통신부 공식 보도자료",
        "url": "https://www.msit.go.kr/bbs/view.do?bbsSeqNo=94&mId=307&mPid=208&nttSeqNo=3187986&sCode=user"
      },
      {
        "name": "연합뉴스",
        "url": "https://www.yna.co.kr/view/AKR20261120122400017"
      },
      {
        "name": "대회 안내",
        "url": "https://fundit.zip/programs/5c5d31d2-6eed-4631-8c02-d60ac01af106"
      }
    ]
  },
  "teacher-ai-training-20261120": {
    "approval_id": "user-approved-20261128",
    "article_title": "MS·구글·AWS와 교사 AI 연수…240명 실습, 교실 수업으로 이어질까",
    "reader_guide": {
      "enabled": true,
      "audiences": [
        {
          "label": "교사·교육청 담당자",
          "title": "확인할 사항",
          "sections": [
            {
              "type": "check",
              "items": [
                {
                  "text": "연수의 실제 수업 적용 가능성과 개인정보·저작권 기준, 후속 공유 자료를 확인하세요."
                }
              ]
            }
          ]
        }
      ]
    },
    "sources": [
      {
        "name": "교육부 공식 발표",
        "url": "https://www.moe.go.kr/boardCnts/viewRenew.do?boardID=294&boardSeq=107729&lev=0&m=020402"
      },
      {
        "name": "보도자료 재게시",
        "url": "https://ksgc.co.kr/press/156790063"
      }
    ]
  },
  "csat-device-incidents-20261120": {
    "approval_id": "user-approved-20261128",
    "article_title": "11월 20일 수능 전자기기 집계 111건…재난문자 계기 54건, 기기 사용 5건",
    "reader_guide": {
      "enabled": true,
      "audiences": [
        {
          "label": "수험생·학부모",
          "title": "확인할 사항",
          "sections": [
            {
              "type": "check",
              "items": [
                {
                  "text": "공식 발표의 집계 기준과 최종 심의 결과를 구별하고 시험장 반입 규정을 확인하세요."
                }
              ]
            }
          ]
        }
      ]
    },
    "sources": [
      {
        "name": "교육부 공식 발표",
        "url": "https://www.moe.go.kr/boardCnts/viewRenew.do?boardID=294&boardSeq=107732&lev=0&m=020402"
      },
      {
        "name": "연합뉴스",
        "url": "https://www.yna.co.kr/amp/view/AKR20261120075451530"
      },
      {
        "name": "연합뉴스 · 교육부 국회 업무보고 후속 집계",
        "url": "https://www.yna.co.kr/view/AKR20261127043000530"
      }
    ]
  },
  "uzbek-vocational-korean-20261119": {
    "approval_id": "user-approved-20261128",
    "article_title": "한국어 배우는 우즈베키스탄 직업학교 3곳에서 25곳으로…K-마이스터 교육도 해외로",
    "reader_guide": {
      "enabled": true,
      "audiences": [
        {
          "label": "직업계고 학생·교사",
          "title": "확인할 사항",
          "sections": [
            {
              "type": "check",
              "items": [
                {
                  "text": "후속 국제협력 사업의 참여 조건과 실제 교육내용, 성과지표를 확인하세요."
                }
              ]
            }
          ]
        }
      ]
    },
    "sources": [
      {
        "name": "교육부 공식 발표",
        "url": "https://www.moe.go.kr/boardCnts/viewRenew.do?boardID=294&boardSeq=107703&lev=0&m=020402"
      },
      {
        "name": "뉴스핌",
        "url": "https://www.newspim.com/news/view/20261119000103"
      },
      {
        "name": "대구MBC 기존 협력 보도",
        "url": "https://dgmbc.com/NewsArticle/865781"
      }
    ]
  },
  "international-student-education-forum-20261125": {
    "approval_id": "user-approved-20261128",
    "article_title": "외국인 유학생 유치 넘어 교육의 질·취업·정주로…대교협 정책포럼",
    "reader_guide": {
      "enabled": true,
      "audiences": [
        {
          "label": "유학생·대학 관계자",
          "title": "확인할 사항",
          "sections": [
            {
              "type": "check",
              "items": [
                {
                  "text": "비자·취업 관련 변경 사항은 법무부 및 대학의 공식 공고와 시행일을 확인하세요."
                }
              ]
            }
          ]
        }
      ]
    },
    "sources": [
      {
        "name": "대교협 공식 자료집",
        "url": "https://www.kcue.or.kr/notice/sub06.php?at=view&idx=659011"
      },
      {
        "name": "연합뉴스",
        "url": "https://www.yna.co.kr/view/AKR20261123082100530"
      },
      {
        "name": "대교협 · 포럼 개최 소식",
        "url": "https://www.kcue.or.kr/news/sub05/sub01.php?at=view&idx=659019&pagenumber=1"
      }
    ]
  },
  "nursery-infant-class-flexibility-20261122": {
    "approval_id": "user-approved-20261128",
    "article_title": "신도시 어린이집, 영아반만 운영 가능…시간제보육 선택지도 확대",
    "reader_guide": {
      "enabled": true,
      "audiences": [
        {
          "label": "영유아 보호자",
          "title": "확인할 사항",
          "sections": [
            {
              "type": "check",
              "items": [
                {
                  "text": "거주 지역 어린이집의 모집 연령, 정원, 시간제보육 지정 여부를 확인하세요."
                }
              ]
            }
          ]
        }
      ]
    },
    "sources": [
      {
        "name": "교육부 시행규칙 개정 보도자료",
        "url": "https://www.moe.go.kr/boardCnts/viewRenew.do?boardID=294&boardSeq=107742&lev=0&m=020402&s=moe"
      },
      {
        "name": "국가법령정보센터 · 영유아보육법 시행규칙 별표 8",
        "url": "https://www.law.go.kr/LSW/flDownload.do?bylClsCd=110201&flSeq=171628729&gubun="
      },
      {
        "name": "국가법령정보센터 · 영유아보육법 시행규칙",
        "url": "https://www.law.go.kr/법령/영유아보육법시행규칙"
      }
    ]
  },
  "admissions-false-application-reporting-20261123": {
    "approval_id": "user-approved-20261128",
    "article_title": "경쟁률 알아내려 ‘가짜 지원’까지…교육부, 대입 허위 원서접수 신고받는다",
    "reader_guide": {
      "enabled": true,
      "audiences": [
        {
          "label": "수험생·학부모",
          "title": "확인할 사항",
          "sections": [
            {
              "type": "check",
              "items": [
                {
                  "text": "개인 신상정보를 온라인에 공개하지 말고 공식 신고창구를 이용하세요."
                }
              ]
            }
          ]
        }
      ]
    },
    "sources": [
      {
        "name": "교육부 대입 허위 원서접수 신고센터",
        "url": "https://www.moe.go.kr/sub/infoRenewal.do?m=011523&page=011523&s=moe"
      },
      {
        "name": "교육부 대입 허위 원서접수 신고센터 설치 보도자료",
        "url": "https://www.moe.go.kr/boardCnts/viewRenew.do?boardID=294&boardSeq=107743&lev=0&m=020402&s=moe"
      },
      {
        "name": "연합뉴스",
        "url": "https://www.yna.co.kr/amp/view/AKR20261120136000530"
      }
    ]
  },
  "university-exam-device-response-20261120": {
    "approval_id": "user-approved-20261128",
    "article_title": "논술 등 대학별고사 46개 대학 점검…AI 부정행위 긴급 대응반 가동",
    "reader_guide": {
      "enabled": true,
      "audiences": [
        {
          "label": "논술·면접 응시자",
          "title": "확인할 사항",
          "sections": [
            {
              "type": "check",
              "items": [
                {
                  "text": "응시 대학 입학처의 최신 수험생 안내문을 확인하세요."
                }
              ]
            }
          ]
        }
      ]
    },
    "sources": [
      {
        "name": "교육부 공식 발표",
        "url": "https://www.moe.go.kr/boardCnts/viewRenew.do?boardID=294&boardSeq=107745&lev=0&m=020402"
      },
      {
        "name": "공개 교차보도",
        "url": "https://www.newshim.kr/news/view/1065600021800366"
      }
    ]
  },
  "seoul-teacher-protection-case-manager-20261113": {
    "approval_id": "user-approved-20261128",
    "article_title": "서울 교권침해 대응 1대1 사안전담제 추진 보도…현재 지원 창구는 SEM119",
    "reader_guide": {
      "enabled": true,
      "audiences": [
        {
          "label": "교사·학교 관리자",
          "title": "확인할 사항",
          "sections": [
            {
              "type": "check",
              "items": [
                {
                  "text": "실제 접수 경로와 전담자 배정 범위, 법률·상담 서비스의 연속성을 확인하세요."
                }
              ]
            }
          ]
        }
      ]
    },
    "sources": [
      {
        "name": "피앤피뉴스 전담제 도입 보도",
        "url": "https://www.gosiweek.com/article/1065595925085395"
      },
      {
        "name": "서울교육청 2026 주요업무 교육활동 보호",
        "url": "https://www.sen.go.kr/resources/www/data/policydata1_9.pdf"
      },
      {
        "name": "성동광진교육지원청 교육활동보호 자료",
        "url": "https://sdgjedu.sen.go.kr/CMS/admserv/admserv06/admserv0608/admserv060801/1354617_6010.html"
      },
      {
        "name": "뉴스1 · 서울시교육청 추진 계획 보도",
        "url": "https://www.news1.kr/society/education/6349895"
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
window.VIEWTIFUL_20261128_STORIES=stories;
// Only update the image caption of an article in this batch.
document.addEventListener('DOMContentLoaded',()=>{
  if(document.body.dataset.page!=='article')return;
  const id=new URLSearchParams(location.search).get('id');
  const story=stories.find(s=>s.id===id);
  const caption=document.querySelector('.article-visual figcaption');
  if(story?.imageCaption&&caption)caption.textContent=story.imageCaption;
});
})();
