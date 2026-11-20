'use strict';
// 2026-11-20 게시 승인된 기사 12건. 기존 기사/디자인 변경 없음.
(()=>{
const stories=[
  {
    "id": "suneung-allowed-pens-20261118",
    "navCategory": "admissions",
    "category": "입시·수능",
    "title": "2027 수능, 시험 하루 전 필기구 규정 변경…흑색 연필만 개인 휴대",
    "description": "11월 19일 시행된 2027학년도 수능을 하루 앞두고 정부가 시험 중 개인 휴대 가능한 필기구를 흑색 연필로 제한했다.",
    "image": null,
    "readingLabel": "입시·수능 · 4분 읽기",
    "summary": [
      "11월 19일 시행된 2027학년도 수능을 하루 앞두고 정부가 시험 중 개인 휴대 가능한 필기구를 흑색 연필로 제한했다.",
      "컴퓨터용 사인펜·수정테이프·지우개·샤프는 수험생별로 지급하고, 샤프심은 교실에 비치하도록 했다.",
      "스마트안경·초소형 카메라 대응을 위한 점검도 강화됐지만, 조치의 효과나 현장 혼란 규모는 별도 확인이 필요하다."
    ],
    "publishedAt": "2026-11-20T15:35:40+09:00"
  },
  {
    "id": "special-foreign-language-centers-20261117",
    "navCategory": "school-policy",
    "category": "학교·교육정책",
    "title": "특수외국어 교육센터 설치 근거 마련…이주배경학생 통번역 지원도 구체화",
    "description": "11월 20일부터 특수외국어 교육센터 설치·운영과 이주배경학생 통번역 지원에 관한 법령 근거가 시행된다.",
    "image": null,
    "readingLabel": "학교·교육정책 · 4분 읽기",
    "summary": [
      "11월 20일부터 특수외국어 교육센터 설치·운영과 이주배경학생 통번역 지원에 관한 법령 근거가 시행된다.",
      "시도교육감은 전년도 추진 실적을 매년 1월 31일, 해당 연도 시행계획을 3월 31일까지 제출하는 체계를 갖춘다.",
      "센터 설치가 가능해진 것과 모든 학교에서 즉시 서비스를 이용할 수 있다는 것은 다르다."
    ],
    "publishedAt": "2026-11-20T15:35:40+09:00"
  },
  {
    "id": "pharmacy-accreditation-20261117",
    "navCategory": "admissions",
    "category": "진로·대학",
    "title": "약대 37곳 평가·인증 의무화…11월 20일부터 모집요강에도 결과 공개",
    "description": "11월 20일부터 약학 교육과정도 법정 평가·인증 의무 대상에 포함된다.",
    "image": null,
    "readingLabel": "진로·대학 · 4분 읽기",
    "summary": [
      "11월 20일부터 약학 교육과정도 법정 평가·인증 의무 대상에 포함된다.",
      "약학과정 운영학교 37곳은 인증 결과를 학교 누리집과 해당 학년도 학생모집 요강에 공개해야 한다.",
      "미신청·미인증에 따른 행정처분 기준과 개별 대학의 현재 인증 상태는 구별해서 확인해야 한다."
    ],
    "publishedAt": "2026-11-20T15:35:40+09:00"
  },
  {
    "id": "medical-education-innovation-awards-20261115",
    "navCategory": "admissions",
    "category": "진로·대학",
    "title": "의대 교육혁신 56건 중 8편 선정…AI 학습도구 개발·지역의료 실습 주목",
    "description": "교육부가 의과대학 교육혁신 사례 56건을 심사해 대상 1편, 우수상 2편, 장려상 5편을 선정했다.",
    "image": null,
    "readingLabel": "진로·대학 · 4분 읽기",
    "summary": [
      "교육부가 의과대학 교육혁신 사례 56건을 심사해 대상 1편, 우수상 2편, 장려상 5편을 선정했다.",
      "의학·과학 융합학습, AI 논문 분석 학습도구 개발, 지역의료 현장 경험 등이 수상 사례에 포함됐다.",
      "사례 선정은 혁신 시도의 인정이지 전국 의대 교육성과 개선을 입증하는 평가 결과는 아니다."
    ],
    "publishedAt": "2026-11-20T15:35:40+09:00"
  },
  {
    "id": "ai-national-exams-response-20261115",
    "navCategory": "admissions",
    "category": "입시·수능",
    "title": "AI 시험 부정행위, 국가자격시험까지 조사…수능 이후 범정부 대응 추진",
    "description": "청와대가 11월 15일 긴급회의에서 AI 활용 국가자격시험 부정행위 의심 사례를 전수 조사하기로 했다.",
    "image": null,
    "readingLabel": "입시·수능 · 4분 읽기",
    "summary": [
      "청와대가 11월 15일 긴급회의에서 AI 활용 국가자격시험 부정행위 의심 사례를 전수 조사하기로 했다.",
      "2027학년도 수능을 앞두고 AI 기기 식별·감독 강화 방침을 세웠고, 11월 18일 구체적인 시험장 규정도 발표했다.",
      "향후 10년 응시 제한 등 제재 강화안은 법 개정이 필요한 추진 방안이며 확정된 현행 규정과 다르다."
    ],
    "publishedAt": "2026-11-20T15:35:40+09:00"
  },
  {
    "id": "student-mental-health-regional-accountability-20261112",
    "navCategory": "school-policy",
    "category": "학교·교육정책",
    "title": "학생 마음건강 '시도 책임제' 추진…부교육감 책임관·월별 실적 점검",
    "description": "교육부가 11월 12일 16개 시도교육청과 학생 마음건강 안전망 강화 전담팀 첫 회의를 열었다.",
    "image": null,
    "readingLabel": "학교·교육정책 · 4분 읽기",
    "summary": [
      "교육부가 11월 12일 16개 시도교육청과 학생 마음건강 안전망 강화 전담팀 첫 회의를 열었다.",
      "지역 책임관을 부교육감으로 지정하고 정책 추진 실적을 매월 점검하는 체계를 논의했다.",
      "지원체계의 효과는 상담·연계 인력, 지역 예산, 사후 지원 결과를 통해 확인해야 한다."
    ],
    "publishedAt": "2026-11-20T15:35:40+09:00"
  },
  {
    "id": "danwon-416-unesco-archive-20261105",
    "navCategory": "school-policy",
    "category": "학교·교육정책",
    "title": "단원고 4·16 기록물 23만5,220점, 유네스코 아태 지역목록 등재…교육으로 이어갈 과제",
    "description": "'단원고 4.16 아카이브'가 11월 5일 유네스코 세계기록유산 아시아태평양 지역목록에 등재됐다.",
    "image": null,
    "readingLabel": "학교·교육정책 · 4분 읽기",
    "summary": [
      "'단원고 4.16 아카이브'가 11월 5일 유네스코 세계기록유산 아시아태평양 지역목록에 등재됐다.",
      "등재 기록물은 공식 발표 기준 235,220점이며, 교육부와 유네스코한국위원회는 11월 13일 관련 토론회를 열었다.",
      "아시아태평양 지역목록 등재를 세계기록유산 국제목록 등재와 동일하게 표현해서는 안 된다."
    ],
    "publishedAt": "2026-11-20T15:35:40+09:00"
  },
  {
    "id": "glamp-research-festival-20261112",
    "navCategory": "admissions",
    "category": "진로·대학",
    "title": "G-LAMP 24개 대학 연구성과 공유…600여 명 참여 예정 행사가 남긴 과제",
    "description": "교육부가 11월 12~13일 충북 청주에서 제3회 대학기초연구소 지원(G-LAMP) 페스티벌을 개최한다고 발표했다.",
    "image": null,
    "readingLabel": "진로·대학 · 4분 읽기",
    "summary": [
      "교육부가 11월 12~13일 충북 청주에서 제3회 대학기초연구소 지원(G-LAMP) 페스티벌을 개최한다고 발표했다.",
      "참여 대상은 24개 대학 사업단, 연구자와 관계자 약 600명으로 안내됐다. 600명은 공식 사전 발표 규모이지 사후 확정 집계가 아니다.",
      "연구성과 발표와 신진 연구자 멘토링의 장이 마련됐지만 실제 고용·연구성과는 별도 지표로 평가해야 한다."
    ],
    "publishedAt": "2026-11-20T15:35:40+09:00"
  },
  {
    "id": "kmooc-youth-finance-20261111",
    "navCategory": "school-policy",
    "category": "학교·교육정책",
    "title": "청년 경제·금융 강연 11월 24일·28일…K-MOOC와 연계한 학습 기회 확대",
    "description": "교육부와 국가평생교육진흥원이 11월 24일 서울, 28일 경기 하남에서 경제·금융 소통 강연회를 열기로 했다.",
    "image": null,
    "readingLabel": "학교·교육정책 · 4분 읽기",
    "summary": [
      "교육부와 국가평생교육진흥원이 11월 24일 서울, 28일 경기 하남에서 경제·금융 소통 강연회를 열기로 했다.",
      "첫 강연은 신용관리·금융사기 예방, 두 번째는 한국 경제의 구조와 미래를 다룬다.",
      "대면 강연의 참여 신청과 K-MOOC 온라인 강좌 수강은 별개이며, 강좌별 일정과 이수 조건을 확인해야 한다."
    ],
    "publishedAt": "2026-11-20T15:35:40+09:00"
  },
  {
    "id": "preschool-private-education-survey-20261120",
    "navCategory": "school-policy",
    "category": "학교·교육정책",
    "title": "유아 사교육비 조사 근거 11월 20일 시행…운영위원 후보 검증 절차도 정비",
    "description": "11월 20일부터 유아 사교육비 실태조사의 범위·방법을 정한 「유아교육법 시행령」 조항이 시행된다.",
    "image": null,
    "readingLabel": "학교·교육정책 · 4분 읽기",
    "summary": [
      "11월 20일부터 유아 사교육비 실태조사의 범위·방법을 정한 「유아교육법 시행령」 조항이 시행된다.",
      "유아 사교육비 본조사는 2026년 이미 진행 중이며, 2027년부터 개정 법령에 따른 조사 체계가 적용된다.",
      "유치원 운영위원 후보자의 결격사유 조회 절차도 정비됐다. 개정령의 관련 시행 시점을 구분해야 한다."
    ],
    "publishedAt": "2026-11-20T15:35:40+09:00"
  },
  {
    "id": "public-childcare-installation-criteria-20261120",
    "navCategory": "school-policy",
    "category": "학교·교육정책",
    "title": "국공립어린이집 설치 기준, 지역별 조례로 조정 가능…500~1,000세대 범위",
    "description": "11월 20일부터 「영유아보육법 시행령」 개정 규정이 시행돼 지자체가 지역 보육수요를 고려한 공동주택 설치 기준을 정할 수 있다.",
    "image": null,
    "readingLabel": "학교·교육정책 · 4분 읽기",
    "summary": [
      "11월 20일부터 「영유아보육법 시행령」 개정 규정이 시행돼 지자체가 지역 보육수요를 고려한 공동주택 설치 기준을 정할 수 있다.",
      "종전 기본 기준인 500세대 이상을 전국 일률적으로 1,000세대로 바꾸는 것이 아니라, 조례로 500~1,000세대 범위의 최소 규모를 정할 수 있게 한 것이다.",
      "지방보육정책위원회 구성 비율 제한을 완화하고 아동학대 관련 결격기간도 범죄 유형 등에 따라 세분화했다."
    ],
    "publishedAt": "2026-11-20T15:35:40+09:00"
  },
  {
    "id": "student-mental-health-advisory-20261109",
    "navCategory": "school-policy",
    "category": "학교·교육정책",
    "title": "학생 마음건강 현장 자문, 신청 23곳 중 9곳 우선 선정…11월 30일까지 지원 계획",
    "description": "교육부가 학생 마음건강 위기 대응을 위해 사전 신청한 23개 기관 중 9곳을 현장 자문 대상으로 선정했다.",
    "image": null,
    "readingLabel": "학교·교육정책 · 4분 읽기",
    "summary": [
      "교육부가 학생 마음건강 위기 대응을 위해 사전 신청한 23개 기관 중 9곳을 현장 자문 대상으로 선정했다.",
      "선정 기관은 시도교육청·교육지원청·학교 각 3곳이며, 11월 10~30일 맞춤형 자문을 진행하는 일정이다.",
      "자문 시행과 학생 상담·의료 연계의 실제 개선 성과는 구분해야 한다."
    ],
    "publishedAt": "2026-11-20T15:35:40+09:00"
  }
];
const contents=[
  {
    "sections": [
      {
        "paragraphs": [
          "2027학년도 대학수학능력시험이 실시되기 하루 전인 11월 18일, 정부가 시험장 필기구 휴대 기준을 긴급 변경했다. 핵심은 수험생이 시험 시간에 직접 휴대할 수 있는 필기구를 흑색 연필로 한정한 것이다. 11월 19일 수능을 앞둔 시점에 기존 수험생 유의사항이 달라지면서, 시험 당일 적용되는 감독관의 안내가 중요해졌다.",
          "국무조정실이 공개한 관계부처 합동자료에 따르면 검은색 컴퓨터용 사인펜, 흰색 수정테이프, 지우개, 샤프는 시험장에서 수험생 한 명당 하나씩 지급하는 방식으로 전환됐다. 샤프심은 개인별 지급이 아니라 각 교실에 30개들이 다섯 통을 비치하는 방식이다. 따라서 ‘모든 필기구를 시험장에 가져갈 수 없다’거나 ‘샤프심도 수험생별로 배부한다’는 설명은 정확하지 않다. 변경 대상은 시험 중 개인 휴대 규정이며 신분증·수험표 등의 지참 안내와는 구별해야 한다.",
          "이번 조치는 초소형 카메라나 스마트안경을 이용한 부정행위 가능성에 대응하기 위해 마련됐다. 정부는 단추에 기기가 부착될 가능성에 대비해 시험장에 스티커를 준비하고, 감독관에게 첨단기기 확인 요령을 교육했다고 밝혔다. 스마트기기 미제출 여부를 파악하기 위한 위급재난문자 발송과 시험실 밖 가방 보관·감독 강화 방침도 함께 발표됐다.",
          "다만 발표된 점검 체계와 실제 시험일의 집행 결과는 별개의 문제다. 강화된 관리가 어떤 효과를 냈는지, 정당하게 보조기기를 사용하는 수험생에게 불편이 있었는지 등은 사후 점검자료가 있어야 판단할 수 있다. 시험일 직전 지침 변경이 반복될 경우 수험생과 감독관에게 생길 수 있는 혼선을 줄이는 안내체계 역시 검토할 과제로 남는다."
        ]
      }
    ],
    "sources": [
      {
        "name": "국무조정실·관계부처 합동 보도자료(2026.11.18)",
        "url": "https://www.opm.go.kr/opm/news/press-release.do?articleNo=164227&attachNo=157920&mode=download"
      },
      {
        "name": "교육부 수능 유의사항 추가 안내",
        "url": "https://www.moe.go.kr/boardCnts/viewRenew.do?boardID=294&boardSeq=107693&lev=0&m=020402"
      }
    ]
  },
  {
    "sections": [
      {
        "paragraphs": [
          "교육부가 11월 17일 국무회의에서 의결된 「특수외국어 교육 진흥에 관한 법률 시행령」 개정 내용을 발표했다. 11월 20일부터 시행되는 이번 제도는 특수외국어 교육을 지역 단위로 지원하는 근거를 정비하고, 학교에서 언어 지원이 필요한 이주배경학생을 돕는 업무를 구체화한 것이 특징이다.",
          "특수외국어는 국가의 전략적 필요 등을 고려해 법령이 정한 언어를 뜻한다. 시행령의 대상 언어는 53개다. 개정 규정은 교육부 장관과 교육감이 학교·교육기관 등에 특수외국어 교육센터를 설치·운영할 수 있도록 하고, 전문교육기관이 학교·교육청·교육센터와 연계해 통역·번역, 관련 전문인력 연결 등의 지원 업무를 맡을 수 있도록 했다.",
          "교육행정의 역할도 구체화됐다. 시도교육감은 전년도 시행계획의 추진 실적을 매년 1월 31일까지, 해당 연도 시행계획을 3월 31일까지 교육부에 제출하도록 했다. 이는 지원 내용뿐 아니라 교육청의 계획과 이행 상황을 정기적으로 점검할 수 있는 틀을 마련한 것이다.",
          "다만 법령에 설치·운영 근거가 생겼다고 해서 모든 지역에 센터가 이미 설치되거나 53개 언어의 통역 서비스가 즉시 제공된다는 의미는 아니다. 실제 지원은 지역별 센터 운영 여부, 전문인력과 예산, 신청 절차에 따라 달라질 수 있다. 학교에서 필요한 언어 지원을 신속하게 받을 수 있는지 후속 시행계획을 통해 살펴볼 필요가 있다."
        ]
      }
    ],
    "sources": [
      {
        "name": "교육부 시행령 개정 발표(11.17)",
        "url": "https://www.moe.go.kr/boardCnts/viewRenew.do?boardID=294&boardSeq=107679&lev=0&m=020402"
      },
      {
        "name": "국가법령정보센터 관련 법령",
        "url": "https://www.law.go.kr/lsInfoP.do?efYd=20261120&lsiSeq=286097"
      }
    ]
  },
  {
    "sections": [
      {
        "paragraphs": [
          "약학대학의 교육과정 운영에 대한 평가·인증 체계가 한층 강화됐다. 교육부는 11월 17일 「고등교육기관의 평가·인증 등에 관한 규정」 및 「고등교육법 시행령」 개정안이 국무회의를 통과했다고 발표했다. 개정 고등교육법 시행일인 11월 20일부터 약학 교육과정에도 의학·치의학·한의학·간호학 과정과 같은 방식의 평가·인증 의무가 적용된다.",
          "교육부가 제시한 대상은 약학 교육과정을 운영하는 전국 37개 학교다. 이들 학교는 교육부가 인정한 기관으로부터 평가·인증을 받아야 하며, 통보받은 결과를 학교 누리집 등에 공개하고 학년도별 학생모집 요강에도 명시해야 한다. 지원자가 대학을 비교할 때 단순 홍보 문구가 아니라 공개된 인증 결과를 직접 확인할 수 있게 하려는 취지다.",
          "평가·인증을 신청하지 않거나 받지 못한 학교에 대해서는 제재 근거도 마련됐다. 첫 번째 위반에는 해당 교육과정 입학정원의 100% 범위에서 모집정지 처분을 할 수 있고, 두 번째 위반에는 전공학과 등 또는 전문대학원 폐지와 같은 행정처분 기준이 적용된다. 이는 개별 학교에 이미 처분이 내려졌다는 뜻이 아니라 미이행 시 적용할 법적 기준이다.",
          "인증은 교육과정의 질을 관리하기 위한 제도적 장치이지만, 인증을 받았다는 사실만으로 특정 대학의 취업률이나 국가시험 성적까지 보증하는 것은 아니다. 약대 진학을 준비하는 수험생은 지원 연도의 모집요강에서 인증 여부와 결과, 교육과정 및 실습 여건을 함께 살펴볼 필요가 있다."
        ]
      }
    ],
    "sources": [
      {
        "name": "교육부 국무회의 의결 발표(11.17)",
        "url": "https://www.moe.go.kr/boardCnts/viewRenew.do?boardID=294&boardSeq=107680&lev=0&m=020402"
      },
      {
        "name": "법제처 평가·인증 규정 개정 입법예고",
        "url": "https://www.moleg.go.kr/lawinfo/makingInfo.mo?lawSeq=88444&lawType=TYPE5&mid=a10104010000"
      }
    ]
  },
  {
    "sections": [
      {
        "paragraphs": [
          "강의실과 병원 실습에 머물던 의과대학 교육의 범위를 넓히려는 다양한 시도가 공모전 수상작으로 소개됐다. 교육부는 11월 15일 '의과대학 교육혁신 우수사례 공모전' 결과를 발표하고 전국 의과대학과 의학전문대학원 교직원·학생이 제출한 56건 중 8편을 선정했다고 밝혔다. 대상 1편, 우수상 2편, 장려상 5편이다.",
          "선정 사례에는 전공 간 융합교육, 학생 참여형 학습도구 개발, 지역의료 현장에서의 실습 등이 담겼다. 대상 사례를 제출한 아주대학교 의대생은 의학·과학 융합교육에 참여한 경험을 토대로 동료 학생들과 AI를 활용한 논문 분석 학습 플랫폼을 개발하고 있다고 소개됐다. 여기서 중요한 사실은 플랫폼을 '개발 중'이라는 점으로, 학습 효과나 진료 성과까지 공식적으로 입증됐다는 의미는 아니다.",
          "지역 의료현장 실습도 주목할 대목이다. 학생이 지역의 의료 환경과 환자들의 필요를 이해하도록 하는 교육은 대학병원 중심의 전통적인 실습과 다른 경험을 제공할 수 있다. 다만 개별 사례의 교육적 가능성과 전국 의대 교육의 일반적인 변화는 구별해야 한다.",
          "View-tiful Edu는 수상작 수보다 이후 운영 결과에 주목할 필요가 있다고 본다. 실제 교육과정 편성, 학생 참여 규모, 후속 연구 성과, 지역의료 실습 기회 확대 등을 확인해야 공모전의 의미를 더 구체적으로 평가할 수 있다. 의대 진학 희망자도 대학의 혁신사업 명칭만이 아니라 실제 참여할 수 있는 프로그램과 실습 환경을 살펴보는 것이 도움이 된다."
        ]
      }
    ],
    "sources": [
      {
        "name": "교육부 의대 교육혁신 우수사례 발표(11.15)",
        "url": "https://www.moe.go.kr/boardCnts/viewRenew.do?boardID=294&boardSeq=107657&lev=0&m=020402"
      },
      {
        "name": "KDI 경제교육·정보센터의 교육부 발표자료 안내",
        "url": "https://eiec.kdi.re.kr/policy/materialView.do?num=289570"
      }
    ]
  },
  {
    "sections": [
      {
        "paragraphs": [
          "초소형 카메라와 생성형 AI를 활용한 시험 부정행위 문제가 학교 시험을 넘어 국가시험 관리의 과제로 떠올랐다. 청와대는 11월 15일 정책실장 주재 긴급대책회의를 열고 국가자격시험의 AI 활용 부정행위 의심 사례를 전수 조사하기로 했다고 밝혔다. 당시 나흘 앞으로 다가온 2027학년도 수능에서도 유사한 시도를 차단할 수 있도록 감독체계를 점검했다.",
          "정부가 처음 발표한 중점 과제는 AI 기기를 식별할 절차 마련, 시험장별 판단 전담인력, 수험생과 감독관 교육, 기술적 탐지 방안 등이었다. 11월 17일 대통령 주재 비상점검회의를 거쳐 18일에는 개인 필기구 휴대 제한과 스마트기기 확인 등 구체적인 시험장 조치가 추가 발표됐다. 이 기사에서 다루는 국가시험 대응 체계와 별도로, 수능 필기구 규정의 실제 변경 내용은 따로 확인할 필요가 있다.",
          "시험 감독을 강화할 때는 정당하게 사용하는 일반 안경·의료기기와 부정행위용 기기를 구별하는 절차도 중요하다. 청와대는 특별한 문제가 없는 수험생이 과도하게 위축되거나 불이익을 받지 않도록 점검할 것을 당부했다. 따라서 탐지 기술이나 감독 강화가 실질적인 공정성으로 이어졌는지 판단하려면 적발 실적뿐 아니라 오인·불편 사례와 민원 처리 결과도 검증해야 한다.",
          "정부는 11월 18일 자료에서 수능 이후 범정부 대응 전담팀을 11월 20일 가동할 계획이라고 발표했다. 부정행위자에 대한 10년간 수능 응시 제한 등의 방안도 제시했으나, 발표 당시 기준으로는 관련 법률 개정이 필요한 추진 계획이었다. 실제 법률 개정 여부와 조사 결과가 확인되기 전까지는 제재가 이미 시행 중이라고 설명해서는 안 된다."
        ]
      }
    ],
    "sources": [
      {
        "name": "청와대 AI 부정시험 긴급대책회의(11.15)",
        "url": "https://www.president.go.kr/actually/1MCrf4zQ"
      },
      {
        "name": "국무조정실 관계부처 합동 수능 대책(11.18)",
        "url": "https://www.opm.go.kr/opm/news/press-release.do?articleNo=164227&attachNo=157920&mode=download"
      }
    ]
  },
  {
    "sections": [
      {
        "paragraphs": [
          "학생 마음건강 지원을 개별 학교의 대응에만 맡기지 않고 교육청 차원의 책임체계로 관리하려는 움직임이 시작됐다. 교육부는 11월 12일 16개 시도교육청이 참여하는 '학생 마음건강 안전망 강화 전담팀(TF)' 첫 회의를 열고 '학생 마음건강 시도 책임제' 운영계획을 논의했다.",
          "발표된 계획에는 시도교육청 부교육감을 학생 마음건강 책임관으로 지정하고, 위기 사안 발생 현황과 지역별 정책 추진 실적을 매월 점검하는 내용이 포함됐다. 점검 항목으로는 관련 지원과제 발굴, 전담조직·인력·예산 확보, 학교 안팎의 전문기관 연계, 교원·학부모 대상 교육 등이 제시됐다. 정부가 계획과 실적을 반복적으로 확인하는 구조라는 점에서 단발성 행사나 상담 지원과는 차이가 있다.",
          "이 책임제는 11월 10일부터 진행 중인 맞춤형 현장 자문과도 구별된다. 현장 자문이 위기 대응에 어려움을 겪는 개별 기관을 찾아 지원하는 방식이라면, 시도 책임제는 교육청이 지역 전체의 지원 기반을 지속적으로 관리하도록 하려는 제도다. 두 방식이 연계되면 학교가 위기 상황 이후 외부 전문기관에 도움을 요청하는 절차가 더 명확해질 가능성이 있지만, 실제 개선 여부는 아직 확인되지 않았다.",
          "교육부가 발표한 참여 규모는 16개 시도교육청이다. 이를 전국 모든 시도교육청의 참여 실적이라고 확대 해석해서는 안 된다. 또한 책임관 지정과 월별 점검이라는 계획만으로 상담 대기시간이 줄거나 정신건강 지원의 품질이 향상됐다고 단정할 수 없다. 교육청별 시행지침과 예산, 지원기관 연계 성과가 공개되는지 살펴봐야 한다."
        ]
      }
    ],
    "sources": [
      {
        "name": "교육부 학생 마음건강 TF 제1차 회의(11.12)",
        "url": "https://www.moe.go.kr/boardCnts/viewRenew.do?boardID=72729&boardSeq=107627&lev=0&m=020404"
      },
      {
        "name": "교육부 학생 마음건강 현장 자문(11.9)",
        "url": "https://www.moe.go.kr/boardCnts/viewRenew.do?boardID=294&boardSeq=107597&lev=0&m=020402"
      }
    ]
  },
  {
    "sections": [
      {
        "paragraphs": [
          "세월호 참사를 기억하고 기록해 온 시민과 교육공동체의 자료가 유네스코 세계기록유산 아시아태평양 지역목록에 올랐다. 국가유산청에 따르면 '단원고 4.16 아카이브'는 11월 5일 인도네시아 자카르타에서 열린 제11차 유네스코 세계기록유산 아시아태평양 지역위원회 총회에서 등재가 결정됐다.",
          "공식 발표에 나온 기록물 수는 235,220점이다. 단원고 학생들의 생전 일상, 국민의 추모 활동, 유가족과 생존자의 회복 노력, 기억교실을 보존해 온 과정 등을 담고 있다. 숫자는 국가유산청·교육부의 공식 집계를 따르며 다른 일부 보도에 나타난 상이한 기록물 수와 혼용하지 않았다.",
          "교육부와 유네스코한국위원회는 11월 13일 서울 유네스코회관에서 등재를 기념하는 '4.16 기록물 토론회'를 개최했다. 기록의 수집·보존 과정과 교육적·사회적 의미를 논의하는 자리였다. 다만 토론회 개최 사실만으로 학교 교육과정에 새로운 수업자료가 이미 보급되거나 관련 교육이 제도화됐다고 볼 수는 없다.",
          "기록을 교육에 활용하려면 단순한 참사 개요 전달을 넘어 기록이 만들어진 배경, 기억과 추모의 주체, 재난 대응과 공동체의 책임 등을 신중하게 다뤄야 한다. 학생의 발달 단계와 피해자·유가족에 대한 존중을 고려한 자료 선정도 필요하다. 앞으로 공식 아카이브 열람 방식과 교사용 교육자료가 어떻게 제공되는지 확인하는 것이 중요하다."
        ]
      }
    ],
    "sources": [
      {
        "name": "국가유산청 등재 발표(11.6)",
        "url": "https://www.korea.kr/news/policyNewsView.do?newsId=148975195"
      },
      {
        "name": "교육부 토론회 안내(11.12)",
        "url": "https://www.moe.go.kr/boardCnts/viewRenew.do?boardID=294&boardSeq=107628&lev=0&m=020402"
      },
      {
        "name": "교육부 11.13 토론회 개최 기록",
        "url": "https://www.moe.go.kr/boardCnts/view.do?boardID=408&boardSeq=107660&lev=0&m=0302&opType=N&page=1&s=moe"
      }
    ]
  },
  {
    "sections": [
      {
        "paragraphs": [
          "대학의 기초과학 연구를 지원하고 신진 연구자들의 성장 기회를 넓히기 위한 성과 공유 행사가 11월 12~13일 충북 청주 엔포드호텔에서 열렸다. 교육부는 앞서 11월 11일 제3회 대학기초연구소 지원(G-LAMP) 사업 페스티벌 개최 계획을 발표했다. 24개 참여대학의 연구자와 관계자 약 600명이 참여할 예정이라고 안내한 행사다.",
          "G-LAMP는 대학의 기초연구 역량을 강화하고 연구소를 중심으로 박사후연구원 등 신진 연구자의 연구 기반을 지원하는 사업이다. 이번 행사에서는 사업 추진 4년간의 연구성과를 공유하고 대학 간 연구 교류, 연구성과 발표, 포스터 전시 등을 진행하도록 구성됐다.",
          "이틀간의 프로그램에는 연구성과 발표와 시상 외에도 연구자 진로 상담, 멘토링, 커리어 토크콘서트 등이 포함됐다. 연구를 직업으로 이어가려는 대학원생·신진 연구자에게 연구성과의 공개뿐 아니라 다른 연구자와 교류하고 진로 정보를 얻는 기회가 된다는 점이 특징이다. 다만 행사가 개최됐다는 사실과 참가자가 실제로 안정적인 연구 경력을 확보했는지는 구분해야 한다.",
          "View-tiful Edu가 후속으로 확인할 지표는 참여 인원 자체보다 지원 인력의 장기 고용, 공동연구 실적, 후속 연구비 확보, 연구기관 간 교류의 지속성이다. 교육부의 600여 명 규모는 개최 전 발표한 예상 참여 규모로, 사후 확정 참석자 수나 사업 성과로 사용하지 않았다."
        ]
      }
    ],
    "sources": [
      {
        "name": "교육부 G-LAMP 페스티벌 발표(11.11)",
        "url": "https://www.moe.go.kr/boardCnts/viewRenew.do?boardID=294&boardSeq=107620&lev=0&m=020402"
      },
      {
        "name": "KDI 경제교육·정보센터 교육부 발표자료",
        "url": "https://eiec.kdi.re.kr/policy/materialView.do?num=289358"
      },
      {
        "name": "연세대학교 G-LAMP 사업단 행사 공지",
        "url": "https://research.yonsei.ac.kr/glamp/board/notiBoard.do?articleNo=484212&mode=view"
      }
    ]
  },
  {
    "sections": [
      {
        "paragraphs": [
          "청년이 신용점수와 대출 관리, 금융사기 예방 등 실생활에 필요한 금융 지식을 배울 수 있는 대면 강연이 마련된다. 교육부와 국가평생교육진흥원은 11월 11일 K-MOOC(한국형 온라인 공개강좌) 사업과 연계한 '청년 경제·금융 소통 강연회'를 24일과 28일에 개최한다고 발표했다. EBS와 금융감독원 등도 관련 프로그램에 참여한다.",
          "공식 안내에 따르면 1차 강연은 11월 24일 오후 2~5시 서울 강서구 서울어울림플라자에서 열린다. 신용관리와 금융사기 피해 예방을 주제로 전문가 강연과 상담 프로그램을 제공하도록 기획됐다. 2차 강연은 11월 28일 같은 시간 경기 하남시 카페 라누벨에서 열리며, 한국 경제 구조와 미래를 설명하는 강연과 청년들의 질의응답으로 구성된다.",
          "이번 사업을 이해할 때 대면 강연 일정과 K-MOOC 온라인 학습과정을 분리해서 봐야 한다. 교육부는 온라인 공개강좌에 AI·기초과학 등 신규 강좌를 11월 말부터 순차적으로 공개하는 계획도 밝혔다. 강좌를 이수하면 과정에 따라 이수증이나 디지털 배지가 발급되거나 학점 인정으로 연계될 수 있지만, 모든 강좌가 자동으로 대학 학점으로 인정된다는 뜻은 아니다.",
          "청년층의 금융 지식은 첫 대출, 신용점수 관리, 고용 전환과 같은 생활 문제와 연결된다. 그러나 강연의 개최만으로 금융 이해력이 향상됐다고 평가할 수는 없다. 실제 교육 효과와 참여자 만족도는 추후 확인이 필요하다. 참가 희망자는 행사별 신청 상태와 정원, 온라인 강좌 개설 정보를 K-MOOC와 주관기관의 최신 공지에서 직접 확인해야 한다."
        ]
      }
    ],
    "sources": [
      {
        "name": "교육부 K-MOOC 경제·금융교육 발표(11.11)",
        "url": "https://www.moe.go.kr/boardCnts/viewRenew.do?boardID=294&boardSeq=107619&lev=0&m=020402"
      },
      {
        "name": "정부 정책브리핑 행사 장소·시간 안내",
        "url": "https://www.korea.kr/multi/visualNewsView.do?newsId=148975630"
      },
      {
        "name": "국가평생교육진흥원 11.24 행사 안내",
        "url": "https://nile.or.kr/usr/wap/detail.do?app=11626&lang=ko&seq=2205847"
      },
      {
        "name": "K-MOOC 공식 누리집",
        "url": "https://www.kmooc.kr/"
      }
    ]
  },
  {
    "sections": [
      {
        "paragraphs": [
          "유아 사교육비의 규모와 참여 양상을 국가 통계로 파악하기 위한 법적 기반이 구체화됐다. 교육부는 11월 10일 「유아교육법 시행령」 개정안이 국무회의를 통과했다고 발표했다. 국가법령정보센터에 공개된 개정 시행령에 따르면 유아 사교육비 실태조사의 범위와 방법을 규정한 제25조의3은 11월 20일부터 시행된다.",
          "조사 대상 정보에는 유아 사교육에 지출하는 비용, 사교육 참여율과 참여 목적, 시장 규모 등 정책 판단에 필요한 내용이 포함된다. 현지·서면·전화·온라인 조사 등의 방법도 제시됐다. 다만 이번 법령 개정을 '2027년 처음 유아 사교육비 조사를 시작한다'고 해석하는 것은 부정확하다. 교육부 설명에 따르면 2026년 이미 국가 승인 통계로 지정돼 첫 본조사가 진행 중이며, 2027년부터 개정된 법령에 따라 조사가 추진된다.",
          "개정 시행령의 또 다른 내용은 유치원 운영위원회 위원 후보자 등의 결격사유 확인 절차다. 종전에는 당선 이후 결격사유가 확인돼 재선출하는 등의 문제가 있었는데, 후보자 단계에서도 법정 요건을 확인할 수 있도록 절차를 정비했다. 유치원 원장은 당사자의 동의를 받아 관계기관에 필요한 범죄경력 등의 조회를 요청할 수 있고, 관련 기관에 동의서를 제출해야 한다. 이 절차를 모든 학부모의 범죄경력을 일괄 조회하는 제도로 이해해서는 안 된다.",
          "시행일에도 주의가 필요하다. 시행령의 일부 개정 조항은 11월 20일, 나머지는 12월 3일 시행되는 구조다. 향후 공개될 유아 사교육비 통계는 기존 초·중·고 사교육비 통계와 조사 대상·범위가 다를 수 있으므로 수치를 단순 합산하거나 직접 비교하기 전에 기준을 대조해야 한다."
        ]
      }
    ],
    "sources": [
      {
        "name": "교육부 유아교육법 시행령 개정 발표(11.10)",
        "url": "https://www.moe.go.kr/boardCnts/viewRenew.do?boardID=294&boardSeq=107612&lev=0&m=020402"
      },
      {
        "name": "국가법령정보센터 유아교육법 시행령(2026.11.20 시행 내용)",
        "url": "https://www.law.go.kr/LSW/lsInfoP.do?efYd=20261120&lsiSeq=291893"
      },
      {
        "name": "중앙육아종합지원센터 교육부 원문 안내",
        "url": "https://central.childcare.go.kr/ccef/community/notice/NoticeSl.jsp?BBSGB=433&BID=220177&flag=Sl"
      }
    ]
  },
  {
    "sections": [
      {
        "paragraphs": [
          "국공립어린이집을 의무적으로 설치해야 하는 공동주택 규모를 지역의 보육수요에 맞춰 조정할 수 있게 됐다. 교육부는 11월 10일 「영유아보육법 시행령」 일부개정령안이 국무회의에서 의결됐다고 밝혔으며, 국가법령정보센터에 공개된 개정 시행령은 11월 20일 시행된다.",
          "핵심은 기본 설치 기준과 지역별 예외 조항을 구별하는 데 있다. 기존에는 500세대 이상 공동주택에 국공립어린이집을 의무 설치하도록 하는 기준이 적용됐다. 개정 시행령은 지역의 보육수요 등을 고려해 지방자치단체가 조례로 500세대 이상 1,000세대 이하 범위에서 의무 설치 대상 공동주택의 최소 규모를 별도로 정할 수 있도록 했다. 따라서 '전국 의무 설치 기준이 모두 1,000세대로 변경됐다'는 설명은 사실과 다르다.",
          "지방보육정책위원회 운영 방식도 바뀐다. 종전의 위원별 구성 비율에 관한 일률적 제한을 없애 지자체가 지역 상황을 반영해 위원회를 구성할 수 있도록 했다. 이 같은 자율성 확대가 실질적인 보육서비스 개선으로 연결되는지는 위원 구성의 전문성, 공개성, 지역 보육수요 분석을 통해 확인할 필요가 있다.",
          "어린이집 설치·운영 결격 및 보육교직원 자격 재교부 금지와 관련한 기간은 아동학대 관련 범죄의 유형과 형기 등 기준에 따라 세분화됐다. 개정의 법적 취지와 각 사례의 적용 조건을 구별해야 하며, 모든 관련 범죄에 동일하게 15년 또는 20년의 기간이 적용되는 것은 아니다. 보호자와 지역 주민은 해당 지자체의 조례와 실제 어린이집 공급계획을 확인하는 것이 중요하다."
        ]
      }
    ],
    "sources": [
      {
        "name": "국가법령정보센터 영유아보육법 시행령(2026.11.20 시행)",
        "url": "https://www.law.go.kr/lsInfoP.do?efYd=20261120&lsiSeq=291915"
      },
      {
        "name": "교육부 발표를 전한 대한민국 정책브리핑",
        "url": "https://m.korea.kr/news/policyNewsView.do?newsId=148975370"
      },
      {
        "name": "KDI 경제교육·정보센터 교육부 발표자료",
        "url": "https://eiec.kdi.re.kr/policy/materialView.do?num=289328"
      }
    ]
  },
  {
    "sections": [
      {
        "paragraphs": [
          "학생 마음건강 위기 상황을 겪은 학교와 교육청에 의료·상담 전문가가 찾아가 대응체계를 점검하는 자문이 마련됐다. 교육부는 11월 9일 맞춤형 현장 자문 계획을 발표하고, 11월 10일부터 30일까지 전국 9개 기관을 우선 지원한다고 밝혔다.",
          "교육부가 제시한 사전 신청 기관은 23곳이다. 이 가운데 위기 상황의 긴급성과 반복 가능성 등을 고려해 시도교육청 3곳, 교육지원청 3곳, 학교 3곳 등 총 9곳을 선정했다. 여기서 23곳은 자문을 신청한 기관 수이며 전국의 위기 학교 전체 수나 학생 정신건강 문제의 발생률을 의미하지 않는다. 9곳 역시 전국을 대표하는 표본이 아니라 우선 자문 대상이다.",
          "자문에는 교육부와 한국교육환경보호원, 순천향대학교 마음건강증진연구센터 관계자, 정신건강의학과 전문의, 학교 상담 분야 전문가 등이 참여하도록 했다. 기관이 제출한 어려움을 검토하고 보호자와의 소통, 의료기관 연계, 학교의 심리적·업무적 부담, 위기 이후 학교 안정화 방안 등을 함께 모색하는 방식이다.",
          "이번 현장 자문은 개별 기관의 어려움을 해결하도록 돕는 단기 지원 방식이라는 점에서, 교육청별 부교육감 책임관과 월별 점검을 추진하는 '시도 책임제'와는 구별된다. 두 정책이 실제로 연결되는지, 지원을 받은 학교에서 추가로 어떤 도움이 제공됐는지는 향후 성과자료가 필요하다. 특정 학생·학교의 위기사례를 공개하지 않으면서도 제도 개선의 결과를 검증할 수 있는 익명화된 지표가 중요하다."
        ]
      }
    ],
    "sources": [
      {
        "name": "교육부 맞춤형 현장 자문 발표(11.9)",
        "url": "https://www.moe.go.kr/boardCnts/viewRenew.do?boardID=294&boardSeq=107597&lev=0&m=020402"
      },
      {
        "name": "KDI 경제교육·정보센터 교육부 발표자료",
        "url": "https://eiec.kdi.re.kr/policy/materialView.do?num=289249"
      }
    ]
  }
];
const additions={
  "suneung-allowed-pens-20261118": {
    "approval_id": "user-approved-20261120",
    "article_title": "2027 수능, 시험 하루 전 필기구 규정 변경…흑색 연필만 개인 휴대",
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
                  "text": "이번 내용은 2027학년도 수능 당시 적용된 규정이다. 이후 시험에 자동 적용되는 상시 규칙으로 받아들이지 말고 해당 학년도 최신 공지를 확인한다."
                }
              ]
            }
          ]
        },
        {
          "label": "교사·입시 담당자",
          "title": "확인할 사항",
          "sections": [
            {
              "type": "check",
              "items": [
                {
                  "text": "변경 전·후 안내를 섞어 전달하지 않도록 최종 배포된 수험생 유의사항과 시험장 운영 자료를 구분해 보관한다."
                }
              ]
            }
          ]
        }
      ]
    },
    "sources": [
      {
        "name": "국무조정실·관계부처 합동 보도자료(2026.11.18)",
        "url": "https://www.opm.go.kr/opm/news/press-release.do?articleNo=164227&attachNo=157920&mode=download"
      },
      {
        "name": "교육부 수능 유의사항 추가 안내",
        "url": "https://www.moe.go.kr/boardCnts/viewRenew.do?boardID=294&boardSeq=107693&lev=0&m=020402"
      }
    ]
  },
  "special-foreign-language-centers-20261117": {
    "approval_id": "user-approved-20261120",
    "article_title": "특수외국어 교육센터 설치 근거 마련…이주배경학생 통번역 지원도 구체화",
    "reader_guide": {
      "enabled": true,
      "audiences": [
        {
          "label": "이주배경학생·보호자",
          "title": "확인할 사항",
          "sections": [
            {
              "type": "check",
              "items": [
                {
                  "text": "소속 학교나 교육청에 통역·번역 지원의 담당 기관과 신청 절차를 확인한다."
                }
              ]
            }
          ]
        },
        {
          "label": "교사·교육청",
          "title": "확인할 사항",
          "sections": [
            {
              "type": "check",
              "items": [
                {
                  "text": "지역 시행계획의 대상 언어·지원 범위·전문인력 연계 방식과 실제 설치된 센터 목록을 확인한다."
                }
              ]
            }
          ]
        }
      ]
    },
    "sources": [
      {
        "name": "교육부 시행령 개정 발표(11.17)",
        "url": "https://www.moe.go.kr/boardCnts/viewRenew.do?boardID=294&boardSeq=107679&lev=0&m=020402"
      },
      {
        "name": "국가법령정보센터 관련 법령",
        "url": "https://www.law.go.kr/lsInfoP.do?efYd=20261120&lsiSeq=286097"
      }
    ]
  },
  "pharmacy-accreditation-20261117": {
    "approval_id": "user-approved-20261120",
    "article_title": "약대 37곳 평가·인증 의무화…11월 20일부터 모집요강에도 결과 공개",
    "reader_guide": {
      "enabled": true,
      "audiences": [
        {
          "label": "약대 지원자·학부모",
          "title": "확인할 사항",
          "sections": [
            {
              "type": "check",
              "items": [
                {
                  "text": "지원 대학의 최신 모집요강과 학교 누리집에서 평가·인증 결과를 직접 확인한다."
                }
              ]
            }
          ]
        },
        {
          "label": "대학 관계자",
          "title": "확인할 사항",
          "sections": [
            {
              "type": "check",
              "items": [
                {
                  "text": "인정기관의 결과 통보와 모집요강·학교 누리집 게시 시점이 일치하는지 점검한다."
                }
              ]
            }
          ]
        }
      ]
    },
    "sources": [
      {
        "name": "교육부 국무회의 의결 발표(11.17)",
        "url": "https://www.moe.go.kr/boardCnts/viewRenew.do?boardID=294&boardSeq=107680&lev=0&m=020402"
      },
      {
        "name": "법제처 평가·인증 규정 개정 입법예고",
        "url": "https://www.moleg.go.kr/lawinfo/makingInfo.mo?lawSeq=88444&lawType=TYPE5&mid=a10104010000"
      }
    ]
  },
  "medical-education-innovation-awards-20261115": {
    "approval_id": "user-approved-20261120",
    "article_title": "의대 교육혁신 56건 중 8편 선정…AI 학습도구 개발·지역의료 실습 주목",
    "reader_guide": {
      "enabled": true,
      "audiences": [
        {
          "label": "의대 지원자",
          "title": "확인할 사항",
          "sections": [
            {
              "type": "check",
              "items": [
                {
                  "text": "대학별 실제 교육과정·학부 연구 참여·지역실습 운영 정보를 비교한다."
                }
              ]
            }
          ]
        },
        {
          "label": "대학·교육 관계자",
          "title": "확인할 사항",
          "sections": [
            {
              "type": "check",
              "items": [
                {
                  "text": "수상작의 확대 적용 여부와 학습성과를 후속 공개자료로 검증한다."
                }
              ]
            }
          ]
        }
      ]
    },
    "sources": [
      {
        "name": "교육부 의대 교육혁신 우수사례 발표(11.15)",
        "url": "https://www.moe.go.kr/boardCnts/viewRenew.do?boardID=294&boardSeq=107657&lev=0&m=020402"
      },
      {
        "name": "KDI 경제교육·정보센터의 교육부 발표자료 안내",
        "url": "https://eiec.kdi.re.kr/policy/materialView.do?num=289570"
      }
    ]
  },
  "ai-national-exams-response-20261115": {
    "approval_id": "user-approved-20261120",
    "article_title": "AI 시험 부정행위, 국가자격시험까지 조사…수능 이후 범정부 대응 추진",
    "reader_guide": {
      "enabled": true,
      "audiences": [
        {
          "label": "수험생·보호자",
          "title": "확인할 사항",
          "sections": [
            {
              "type": "check",
              "items": [
                {
                  "text": "이번 국가시험 대응 방안과 해당 시험의 실제 적용 규칙을 구분해 확인한다."
                }
              ]
            }
          ]
        },
        {
          "label": "시험 시행기관·교사",
          "title": "확인할 사항",
          "sections": [
            {
              "type": "check",
              "items": [
                {
                  "text": "AI 기기 식별절차와 의료기기 등 정당한 사용에 대한 보호 원칙을 함께 점검한다."
                }
              ]
            }
          ]
        }
      ]
    },
    "sources": [
      {
        "name": "청와대 AI 부정시험 긴급대책회의(11.15)",
        "url": "https://www.president.go.kr/actually/1MCrf4zQ"
      },
      {
        "name": "국무조정실 관계부처 합동 수능 대책(11.18)",
        "url": "https://www.opm.go.kr/opm/news/press-release.do?articleNo=164227&attachNo=157920&mode=download"
      }
    ]
  },
  "student-mental-health-regional-accountability-20261112": {
    "approval_id": "user-approved-20261120",
    "article_title": "학생 마음건강 '시도 책임제' 추진…부교육감 책임관·월별 실적 점검",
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
                  "text": "위기 상황 발생 시 소속 교육청의 마음건강 전담 담당자, 상담·의료 연계 경로를 확인한다."
                }
              ]
            }
          ]
        },
        {
          "label": "학부모·교육청",
          "title": "확인할 사항",
          "sections": [
            {
              "type": "check",
              "items": [
                {
                  "text": "책임제의 실제 운영 여부와 지역별 지원기관·상담 대기 정보가 안내되는지 확인한다."
                }
              ]
            }
          ]
        }
      ]
    },
    "sources": [
      {
        "name": "교육부 학생 마음건강 TF 제1차 회의(11.12)",
        "url": "https://www.moe.go.kr/boardCnts/viewRenew.do?boardID=72729&boardSeq=107627&lev=0&m=020404"
      },
      {
        "name": "교육부 학생 마음건강 현장 자문(11.9)",
        "url": "https://www.moe.go.kr/boardCnts/viewRenew.do?boardID=294&boardSeq=107597&lev=0&m=020402"
      }
    ]
  },
  "danwon-416-unesco-archive-20261105": {
    "approval_id": "user-approved-20261120",
    "article_title": "단원고 4·16 기록물 23만5,220점, 유네스코 아태 지역목록 등재…교육으로 이어갈 과제",
    "reader_guide": {
      "enabled": true,
      "audiences": [
        {
          "label": "교사·교육자료 제작자",
          "title": "확인할 사항",
          "sections": [
            {
              "type": "check",
              "items": [
                {
                  "text": "자료를 활용할 때 유네스코 아태 지역목록 등재라는 정확한 지위를 표시하고, 기록의 출처·이용허락·당사자 보호 기준을 확인한다."
                }
              ]
            }
          ]
        },
        {
          "label": "학생",
          "title": "확인할 사항",
          "sections": [
            {
              "type": "check",
              "items": [
                {
                  "text": "기록의 의미를 탐구할 때 피해자 개인 정보와 추모의 맥락을 존중한다."
                }
              ]
            }
          ]
        }
      ]
    },
    "sources": [
      {
        "name": "국가유산청 등재 발표(11.6)",
        "url": "https://www.korea.kr/news/policyNewsView.do?newsId=148975195"
      },
      {
        "name": "교육부 토론회 안내(11.12)",
        "url": "https://www.moe.go.kr/boardCnts/viewRenew.do?boardID=294&boardSeq=107628&lev=0&m=020402"
      },
      {
        "name": "교육부 11.13 토론회 개최 기록",
        "url": "https://www.moe.go.kr/boardCnts/view.do?boardID=408&boardSeq=107660&lev=0&m=0302&opType=N&page=1&s=moe"
      }
    ]
  },
  "glamp-research-festival-20261112": {
    "approval_id": "user-approved-20261120",
    "article_title": "G-LAMP 24개 대학 연구성과 공유…600여 명 참여 예정 행사가 남긴 과제",
    "reader_guide": {
      "enabled": true,
      "audiences": [
        {
          "label": "대학원생·신진 연구자",
          "title": "확인할 사항",
          "sections": [
            {
              "type": "check",
              "items": [
                {
                  "text": "사업 참여대학의 연구분야, 참여 조건, 멘토링·지원 프로그램을 확인한다."
                }
              ]
            }
          ]
        },
        {
          "label": "대학·연구기관",
          "title": "확인할 사항",
          "sections": [
            {
              "type": "check",
              "items": [
                {
                  "text": "행사 참가 규모와 별개로 연구자 지원의 지속성과 성과 데이터를 점검한다."
                }
              ]
            }
          ]
        }
      ]
    },
    "sources": [
      {
        "name": "교육부 G-LAMP 페스티벌 발표(11.11)",
        "url": "https://www.moe.go.kr/boardCnts/viewRenew.do?boardID=294&boardSeq=107620&lev=0&m=020402"
      },
      {
        "name": "KDI 경제교육·정보센터 교육부 발표자료",
        "url": "https://eiec.kdi.re.kr/policy/materialView.do?num=289358"
      },
      {
        "name": "연세대학교 G-LAMP 사업단 행사 공지",
        "url": "https://research.yonsei.ac.kr/glamp/board/notiBoard.do?articleNo=484212&mode=view"
      }
    ]
  },
  "kmooc-youth-finance-20261111": {
    "approval_id": "user-approved-20261120",
    "article_title": "청년 경제·금융 강연 11월 24일·28일…K-MOOC와 연계한 학습 기회 확대",
    "reader_guide": {
      "enabled": true,
      "audiences": [
        {
          "label": "대학생·사회초년생",
          "title": "확인할 사항",
          "sections": [
            {
              "type": "check",
              "items": [
                {
                  "text": "11월 24일·28일 강연의 접수 가능 여부와 장소, 참여 대상을 공식 공지에서 확인한다."
                }
              ]
            }
          ]
        },
        {
          "label": "온라인 학습자",
          "title": "확인할 사항",
          "sections": [
            {
              "type": "check",
              "items": [
                {
                  "text": "수강할 강좌의 개강일·이수 기준·이수증 또는 학점 인정 여부를 강좌별로 확인한다."
                }
              ]
            }
          ]
        }
      ]
    },
    "sources": [
      {
        "name": "교육부 K-MOOC 경제·금융교육 발표(11.11)",
        "url": "https://www.moe.go.kr/boardCnts/viewRenew.do?boardID=294&boardSeq=107619&lev=0&m=020402"
      },
      {
        "name": "정부 정책브리핑 행사 장소·시간 안내",
        "url": "https://www.korea.kr/multi/visualNewsView.do?newsId=148975630"
      },
      {
        "name": "국가평생교육진흥원 11.24 행사 안내",
        "url": "https://nile.or.kr/usr/wap/detail.do?app=11626&lang=ko&seq=2205847"
      },
      {
        "name": "K-MOOC 공식 누리집",
        "url": "https://www.kmooc.kr/"
      }
    ]
  },
  "preschool-private-education-survey-20261120": {
    "approval_id": "user-approved-20261120",
    "article_title": "유아 사교육비 조사 근거 11월 20일 시행…운영위원 후보 검증 절차도 정비",
    "reader_guide": {
      "enabled": true,
      "audiences": [
        {
          "label": "유아 학부모",
          "title": "확인할 사항",
          "sections": [
            {
              "type": "check",
              "items": [
                {
                  "text": "향후 조사 결과를 볼 때 조사 대상 연령, 사교육의 정의, 월평균 비용의 계산 기준을 함께 확인한다."
                }
              ]
            }
          ]
        },
        {
          "label": "유치원 관리자·운영위원 후보자",
          "title": "확인할 사항",
          "sections": [
            {
              "type": "check",
              "items": [
                {
                  "text": "후보 검증은 관련 법적 요건과 당사자 동의를 전제로 한다는 점을 확인하고, 기관별 절차와 시행 시점을 대조한다."
                }
              ]
            }
          ]
        }
      ]
    },
    "sources": [
      {
        "name": "교육부 유아교육법 시행령 개정 발표(11.10)",
        "url": "https://www.moe.go.kr/boardCnts/viewRenew.do?boardID=294&boardSeq=107612&lev=0&m=020402"
      },
      {
        "name": "국가법령정보센터 유아교육법 시행령(2026.11.20 시행 내용)",
        "url": "https://www.law.go.kr/LSW/lsInfoP.do?efYd=20261120&lsiSeq=291893"
      },
      {
        "name": "중앙육아종합지원센터 교육부 원문 안내",
        "url": "https://central.childcare.go.kr/ccef/community/notice/NoticeSl.jsp?BBSGB=433&BID=220177&flag=Sl"
      }
    ]
  },
  "public-childcare-installation-criteria-20261120": {
    "approval_id": "user-approved-20261120",
    "article_title": "국공립어린이집 설치 기준, 지역별 조례로 조정 가능…500~1,000세대 범위",
    "reader_guide": {
      "enabled": true,
      "audiences": [
        {
          "label": "영유아 보호자·입주 예정자",
          "title": "확인할 사항",
          "sections": [
            {
              "type": "check",
              "items": [
                {
                  "text": "거주지역 조례에서 의무 설치 대상의 최소 세대수를 어떻게 정했는지 확인한다."
                }
              ]
            }
          ]
        },
        {
          "label": "지자체·시설 관계자",
          "title": "확인할 사항",
          "sections": [
            {
              "type": "check",
              "items": [
                {
                  "text": "시행령의 기본 기준과 지역 조례, 기존 단지·사업승인 관련 경과규정을 구분해 검토한다."
                }
              ]
            }
          ]
        }
      ]
    },
    "sources": [
      {
        "name": "국가법령정보센터 영유아보육법 시행령(2026.11.20 시행)",
        "url": "https://www.law.go.kr/lsInfoP.do?efYd=20261120&lsiSeq=291915"
      },
      {
        "name": "교육부 발표를 전한 대한민국 정책브리핑",
        "url": "https://m.korea.kr/news/policyNewsView.do?newsId=148975370"
      },
      {
        "name": "KDI 경제교육·정보센터 교육부 발표자료",
        "url": "https://eiec.kdi.re.kr/policy/materialView.do?num=289328"
      }
    ]
  },
  "student-mental-health-advisory-20261109": {
    "approval_id": "user-approved-20261120",
    "article_title": "학생 마음건강 현장 자문, 신청 23곳 중 9곳 우선 선정…11월 30일까지 지원 계획",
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
                  "text": "학교가 이용할 수 있는 교육청·Wee센터·의료기관 연계 절차와 긴급 대응 연락체계를 확인한다."
                }
              ]
            }
          ]
        },
        {
          "label": "교육청·교육 관계자",
          "title": "확인할 사항",
          "sections": [
            {
              "type": "check",
              "items": [
                {
                  "text": "자문 대상 선정 수와 별개로 후속 지원, 담당 인력, 실제 개선 과제의 이행 여부를 점검한다."
                }
              ]
            }
          ]
        }
      ]
    },
    "sources": [
      {
        "name": "교육부 맞춤형 현장 자문 발표(11.9)",
        "url": "https://www.moe.go.kr/boardCnts/viewRenew.do?boardID=294&boardSeq=107597&lev=0&m=020402"
      },
      {
        "name": "KDI 경제교육·정보센터 교육부 발표자료",
        "url": "https://eiec.kdi.re.kr/policy/materialView.do?num=289249"
      }
    ]
  }
};
window.ARCHIVE_ARTICLES=window.ARCHIVE_ARTICLES||[];
window.ARTICLE_CONTENTS=window.ARTICLE_CONTENTS||{};
window.READER_GUIDE_ADDITIONS={...(window.READER_GUIDE_ADDITIONS||{}),...additions};
stories.slice().reverse().forEach(story=>{const group=window.CATEGORY_NEWS?.[story.navCategory];if(!group)return;if(!group.articles.some(row=>row[3]===story.id))group.articles.unshift([story.title,story.description,story.image,story.id,story.category]);if(!window.ARCHIVE_ARTICLES.some(a=>a.id===story.id))window.ARCHIVE_ARTICLES.unshift(story);});
stories.forEach((story,i)=>{window.ARTICLE_CONTENTS[story.id]=contents[i];});
window.VIEWTIFUL_20261120_STORIES=stories;
})();
