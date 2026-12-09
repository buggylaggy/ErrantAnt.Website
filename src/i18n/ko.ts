import type { Dictionary } from "./en";

const ko: Dictionary = {
  meta: {
    homeTitle: "Errant Ant: 읽으면서 배우는 언어",
    homeDescription: "만나는 단어를 하나하나 세고, 그 단어를 만난 문장을 간직해 주는 언어 학습자용 리더입니다.",
    privacyTitle: "개인정보 처리방침 · Errant Ant",
    privacyDescription: "Errant Ant 앱의 개인정보 처리방침입니다.",
    socialAlt: "Errant Ant: 읽으면서 배우는 언어. 도서관 책상 위에 펼쳐진 책을 그린 그림 위에 쓰여 있습니다"
  },
  nav: {
    home: "Errant Ant 홈",
    tryPage: "한 페이지 체험하기",
    features: "기능",
    languages: "언어",
    privacy: "개인정보",
    getOnSteam: "Steam에서 받기",
    language: "언어"
  },
  store: {
    getItOn: "지금 받기",
    demo: "무료 체험판 해 보기",
    microsoftAlt: "Microsoft Store에서 다운로드",
    platforms: "Steam에서 Windows, macOS, Linux · Microsoft Store에서 Windows"
  },
  hero: {
    eyebrow: "언어 학습자를 위한 리더",
    tagline: "읽으면서 언어를 배우세요.",
    lede: "배우고 있는 언어로 내 책을 읽으세요. Errant Ant는 만나는 단어와 찾아보는 단어를 하나도 빠짐없이 세고, 각 단어를 실제로 얼마나 잘 아는지에 따라 색으로 표시합니다. 플래시카드도, 매겨야 할 평가도 없습니다."
  },
  try: {
    eyebrow: "한 페이지 체험하기",
    title: "읽으면서 내가 아는 것을 확인하세요.",
    intro: "아직 익혀야 할 단어는 눈에 띄고, 아는 단어는 흐려집니다. 색이 칠해진 단어를 클릭해 단어 패널을 열고, 알았는지 몰랐는지 알려 주세요.",
    tabsLabel: "책 언어",
    countedAs: "{0}(으)로 집계",
    howDidYouDo: "어땠나요?"
  },
  app: {
    knownOf: "이해 · {1}번 중 {0}번",
    meaning: "의미",
    metIn: "만난 문장",
    didNotKnowIt: "몰랐음",
    knewIt: "알았음",
    mastered: "완전히 익힘"
  },
  loop: {
    eyebrow: "작동 방식",
    title: "저절로 이어지는 학습.",
    intro: "만들어야 할 카드 덱도, 눌러야 할 평가 버튼도 없습니다. 읽기가 곧 연습이고, 기록은 Errant Ant가 맡습니다.",
    steps: [
      { title: "읽기", text: "가지고 있는 EPUB, PDF, TXT, Markdown 책이나 프로젝트 구텐베르크의 무료 책을 여세요. 페이지를 넘기면 그 페이지의 모든 단어가 만난 것으로 집계됩니다." },
      { title: "찾아보기", text: "단어를 클릭하거나 표현 위로 드래그하면 단어 패널이 열립니다. 나만의 뜻, 오프라인 사전, 번역, 그리고 그 단어를 만난 모든 문장이 담겨 있습니다." },
      { title: "흐려지는 모습 보기", text: "도움 없이 이해한 단어는 색이 사라집니다. 아직 필요한 단어는 눈에 띄니, 다음 페이지에서 어디를 봐야 할지 알 수 있습니다." }
    ]
  },
  features: {
    eyebrow: "기능",
    title: "읽는 사람을 위해 만들었습니다.",
    items: {
      start: {
        eyebrow: "시작 페이지",
        title: "나만의 책상.",
        text: "읽고 있는 책, 배우고 있는 단어, 만들고 있는 보드가 그림이 그려진 페이지 위에 타일로 놓입니다. 중요한 것은 고정하고 원하는 대로 배치하세요.",
        alt: "Errant Ant 시작 페이지: 그림 위에 놓인 책, 단어, 보드 타일"
      },
      reader: {
        eyebrow: "리더와 단어 패널",
        title: "깔끔한 페이지, 단어마다 하나의 패널.",
        text: "원하는 글꼴, 크기, 간격으로 페이지를 넘기며 읽습니다. 단어를 클릭하면 얼마나 잘 아는지, 나만의 뜻, 그 언어와 영어로 된 사전, 그리고 그 단어를 만난 문장을 볼 수 있습니다.",
        alt: "Errant Ant 리더에 열린 책. 단어에 색이 칠해져 있고 옆에 단어 패널이 있습니다"
      },
      translate: {
        eyebrow: "번역",
        title: "내 곁에 머무는 번역.",
        text: "오프라인 번역 팩은 내 컴퓨터에서 실행됩니다. 내 AI를 연결하면 단어가 문장에서 쓰인 뜻대로 번역됩니다. Mac에서는 단축키 하나로 어느 앱의 텍스트든 찾아볼 수 있습니다.",
        alt: "문장과 그 번역이 표시된 Errant Ant 번역 패널"
      },
      vocabulary: {
        eyebrow: "어휘와 표현",
        title: "만난 모든 것을 차곡차곡.",
        text: "모든 단어와 표현을 횟수와 함께, 얼마나 잘 아는지, 언제 추가했는지, 마지막으로 언제 찾아봤는지에 따라 정렬합니다. 텍스트, CSV, TSV로 된 내 목록도 가져올 수 있습니다.",
        alt: "단어마다 얼마나 잘 아는지 보여 주는 어휘 페이지"
      },
      map: {
        eyebrow: "맵",
        title: "단어가 이어지는 방식을 담는 보드.",
        text: "끝없이 펼쳐지는 보드에 단어, 메모, 그림, 펜 획을 레이어로 배치하고, 관련된 단어를 잇고, 보드를 파일로 공유하세요.",
        alt: "어근을 중심으로 단어들이 이어진 맵 보드"
      }
    },
    extras: [
      { title: "오프라인 사전", text: "각 언어와 영어로 된 위키낱말사전, Open English WordNet, JMdict, CC-CEDICT를 켜는 순간 내려받습니다." },
      { title: "원한다면 내 AI도", text: "OpenAI, Anthropic, OpenRouter, Gemini, DeepSeek, Groq 또는 로컬 서버를 연결해 문맥에 맞게 번역하고, 내 수준에 맞는 읽을거리를 생성하고, 자연스러운 음성을 들어 보세요." },
      { title: "내 방식대로 동기화", text: "직접 고른 WebDAV 서버로 여러 컴퓨터의 서재를 똑같이 맞춰 두세요. 저희 계정은 필요 없습니다." },
      { title: "계정도 광고도 없이", text: "책과 학습 기록은 내 컴퓨터에 남습니다. 가입할 것도, 나를 추적하는 것도 없습니다." }
    ]
  },
  languages: {
    eyebrow: "언어",
    title: "{0}개 언어로 읽으세요. 어느 언어로든 사용하세요.",
    text: "이 언어들로 된 책은 중국어와 일본어까지 단어 단위로 집계되며, 앱 자체도 각 언어로 사용할 수 있습니다."
  },
  getIt: {
    title: "다음 책이 기다리고 있습니다.",
    text: "무료 체험판으로 시작하거나, 서재 전체를 가져오세요."
  },
  footer: {
    tagline: "읽으면서 언어를 배우세요.",
    steam: "Steam",
    microsoft: "Microsoft Store",
    privacy: "개인정보 처리방침",
    contact: "문의"
  },
  privacy: {
    eyebrow: "Errant Ant",
    title: "개인정보 처리방침",
    effective: "시행일: 2026년 12월 9일",
    englishPrevails: "이 문서는 번역본입니다. 영어 원문과 내용이 다를 경우 영어 원문이 적용됩니다.",
    promiseTitle: "저희는 개인정보를 수집하지 않습니다.",
    promiseText: "Errant Ant는 계정이 필요 없으며 분석, 광고, 추적, 충돌 보고 기능을 포함하지 않습니다. 저희의 유일한 서버는 무료 AI 번역 서버이며, 사용자가 번역을 요청한 단어만 받고 사용자를 식별하는 정보는 전혀 보관하지 않습니다.",
    sections: [
      {
        title: "기기에 저장되는 데이터",
        paragraphs: [
          "책, 읽기 진행 상황, 어휘, 메모, 보드, 그리고 입력한 API 키를 포함한 설정은 사용자의 기기에 저장됩니다. 저희에게 전송되지 않습니다. 사전 검색과 오프라인 번역은 기기에서 실행됩니다."
        ]
      },
      {
        title: "사용자가 선택해 쓰는 인터넷 기능",
        paragraphs: ["Errant Ant는 인터넷이 필요한 기능을 사용할 때만 인터넷에 연결합니다."],
        items: [
          "**프로젝트 구텐베르크**와 그 미러 사이트: 카탈로그를 둘러보거나 책을 내려받을 때.",
          "**GitHub**: 사전이나 번역 팩을 내려받을 때.",
          "**무료 AI 번역**(Steam 버전). 사용자가 직접 연결한 AI 없이 단어나 짧은 구절을 번역하면, 그 단어와 두 언어가 앱이 Steam에서 왔음을 보여 주는 Steam 티켓과 함께 Cloudflare에 있는 저희 번역 서버로 전송되며, 단어가 쓰인 문장은 절대 전송되지 않습니다. 서버는 Valve에 연락하지 않고 직접 티켓을 확인한 뒤 폐기하고, 단어와 그 번역을 모아 둔 공유 저장소에서 답하거나, 데이터를 보관하지 않는 AI 제공업체에만 요청을 보내는 OpenRouter에 문의합니다. 저희는 티켓도, 사용자의 Steam ID도, IP 주소도 저장하지 않습니다. Cloudflare는 다른 모든 요청과 마찬가지로 사용자의 IP 주소를 보게 되며, 이를 한 주소가 얼마나 자주 요청할 수 있는지 제한하는 데에만 사용합니다. 이 기능은 설정 → 번역에서 끌 수 있습니다.",
          "**사용자가 연결한 AI 서비스.** OpenAI, Anthropic, OpenRouter, Google Gemini, DeepSeek, Groq 또는 호환되는 다른 서버의 API 키를 직접 추가하고 AI로 번역, 생성, 자연스러운 음성 같은 AI 기능을 사용하면, 그 기능에 필요한 텍스트(예: 단어와 그 문장, 한 단락, 또는 사용자가 정한 주제)가 사용자의 계정으로, 해당 제공업체의 약관에 따라 기기에서 그 제공업체로 직접 전송됩니다. 컴퓨터에 있는 Claude Code나 Codex를 연결하면 Errant Ant는 요청을 그 프로그램에 넘기고, 그 프로그램이 자신의 제공업체로 보냅니다. 저희는 이를 절대 받지 않습니다.",
          "**동기화.** WebDAV 서버를 추가하면 서재가 그 서버로 복사되고, 그 서버에서 복사되어 옵니다. 그 서버는 사용자가 선택하고 관리합니다."
        ],
        after: "이 서비스들은 IP 주소처럼 모든 인터넷 요청에 담기는 정보를 받으며, 각자의 개인정보 처리방침에 따라 처리합니다."
      },
      {
        title: "macOS의 시스템 전체 찾기",
        paragraphs: [
          "시스템 전체 찾기를 켜면 Errant Ant는 그 단축키를 누를 때만 선택한 텍스트나 지정한 화면 영역을 읽고, Apple의 기기 내 Vision 프레임워크로 텍스트를 인식합니다. macOS는 이에 필요한 손쉬운 사용 및 화면 기록 권한을 요청합니다. 읽어 들인 내용은 이후 위에 설명한 대로 AI 기능을 사용하지 않는 한 기기에 남습니다."
        ]
      },
      {
        title: "구매",
        paragraphs: [
          "Steam과 Microsoft Store는 각자의 개인정보 처리방침에 따라 구매와 다운로드를 처리합니다. Errant Ant는 이들로부터 결제 정보나 계정 정보를 받지 않습니다. Microsoft Store 버전은 정식 버전을 구매했는지만 스토어에 확인합니다."
        ]
      },
      {
        title: "데이터 삭제",
        paragraphs: [
          "서재와 학습 데이터는 언제든지 설정 → 정보 → 모든 데이터 초기화에서 삭제할 수 있고, 무료 AI 번역은 설정 → 번역에서 끌 수 있으며, API 키와 동기화 서버는 설정에서 제거할 수 있습니다. 내려받은 사전과 번역 팩을 포함해 모든 것을 제거하려면 Errant Ant를 제거하고 데이터 폴더를 삭제하세요. 추가한 동기화 서버에 있는 사본은 직접 삭제할 때까지 그곳에 남습니다."
        ]
      },
      {
        title: "방침 변경",
        paragraphs: ["이 방침은 업데이트될 수 있습니다. 변경 사항은 새 시행일과 함께 이 페이지에 게시됩니다."]
      }
    ],
    contactTitle: "문의하기",
    contactText: "이 방침에 관한 문의:"
  },
  tools: {
    meta: {
      title: "Errant Tools: 스크린샷, 그림 속 텍스트, 찾기와 클립보드 기록",
      description: "화면에 있는 무엇이든 키 네 개로: 스크린샷을 찍어 고정하고, 그림 속 텍스트를 읽고, 단어를 찾고, 복사한 모든 것을 보관합니다.",
      privacyTitle: "개인정보 처리방침 · Errant Tools",
      privacyDescription: "Errant Tools 앱의 개인정보 처리방침입니다."
    },
    nav: {
      home: "Errant Tools 홈",
      keys: "키",
      plans: "무료와 Pro",
      products: "제품"
    },
    hero: {
      eyebrow: "Errant Ant 제작진이 만든",
      tagline: "화면에 있는 무엇이든, 키 네 개로.",
      lede: "스크린샷을 찍어 고정하고, 그림 속 텍스트를 읽고, 단어를 찾고, 복사한 모든 것을 보관하세요. 내 컴퓨터에서, 오프라인으로.",
      storeSoon: "Microsoft Store 출시 예정",
      inErrantAnt: "Steam의 Errant Ant에 포함",
      platforms: "Windows는 Microsoft Store에서 · macOS와 Linux에서는 Errant Ant에 도구가 포함되어 있습니다"
    },
    keys: {
      title: "기능마다 키 하나",
      text: "어떤 앱에서든 누르세요. 처음 설정된 키는 다음과 같으며, 언제든 바꿀 수 있습니다.",
      play: "{0} 보기",
      list: [
        { key: "F1", name: "스크린샷", text: "창이나 영역을 고르고 펜, 상자, 화살표로 표시한 다음, 복사하거나 저장하거나 모든 창 위에 고정하세요." },
        { key: "F2", name: "텍스트 읽기", text: "그림, 동영상, 잠긴 문서 등 텍스트가 있는 화면의 어느 부분이든 고르면 글자가 복사되어 바로 붙여 넣을 수 있습니다." },
        { key: "F3", name: "찾기", text: "어떤 앱에서든 단어를 선택하면 내 컴퓨터에 있는 사전에서 찾은 뜻이 옆에 나타납니다." },
        { key: "F4", name: "클립보드", text: "복사한 텍스트, 이미지, 파일을 모두 보관하고 검색할 수 있으며, 키 하나로 다시 붙여 넣을 수 있습니다." }
      ]
    },
    preview: {
      before: "Le ",
      word: "papillon",
      after: " se pose sur la fleur.",
      meaning: "나비",
      meaningLabel: "의미",
      auto: "자동",
      language: "한국어",
      copied: "텍스트 복사됨",
      manager: "클립보드 관리자",
      search: "복사본 검색",
      secondsAgo: "{0}초 전",
      minutesAgo: "{0}분 전",
      text: "텍스트",
      images: "이미지",
      files: "파일"
    },
    shots: {
      title: "사용하는 모습",
      alt: [
        "프랑스어 페이지의 일부를 골라 상자, 화살표, 웃는 얼굴, 메모로 표시한 모습",
        "프랑스어 페이지의 문단을 선택해 글자를 복사한 모습",
        "선택한 프랑스어 단어 ‘explique’의 뜻, 형태, 예문",
        "프랑스어 페이지 위에 연 클립보드 관리자: 복사한 텍스트, 스크린샷, 파일"
      ]
    },
    plans: {
      title: "무료로, 더 필요하면 Pro로",
      free: "무료",
      freeNote: "계정도 네트워크도 필요 없음",
      freeItems: [
        "스크린샷 복사, 저장, 고정 (한 번에 최대 3개 고정)",
        "한 가지 색의 펜, 상자, 화살표",
        "오프라인 사전에서 찾기",
        "최근 복사본 20개: 텍스트, 이미지, 파일, 검색 지원"
      ],
      pro: "Pro",
      proNote: "한 번 구매로 계속 사용",
      proItems: [
        "모든 그리기 도구, 색, 굵기, 텍스트, 무제한 고정",
        "그림 속 텍스트 읽기 (F2 및 스크린샷에서)",
        "문장 전체를 위한 번역 팩, 오프라인",
        "클립보드 고정, 메모, 더 긴 기록",
        "반투명 윈도우와 색 구성"
      ],
      unlock: "앱에서 Microsoft Store를 통해 Pro를 잠금 해제하세요."
    },
    ant: {
      text: "언어를 배우고 있나요? **Errant Ant**에는 이 모든 도구와 함께, 아는 단어를 기억하는 리더가 들어 있습니다.",
      link: "Errant Ant 알아보기"
    },
    footer: {
      tagline: "화면에 있는 무엇이든, 키 네 개로.",
      errantAnt: "Errant Ant"
    },
    privacy: {
      eyebrow: "Errant Tools",
      title: "개인정보 처리방침",
      effective: "시행일: 2026년 12월 7일",
      promiseTitle: "저희는 개인정보를 수집하지 않습니다.",
      promiseText: "Errant Tools는 계정이 필요 없으며 분석, 광고, 추적, 충돌 보고, AI가 전혀 없습니다. 스크린샷, 앱이 읽은 텍스트, 찾기 기록, 클립보드 기록은 기기에 남습니다.",
      sections: [
        {
          title: "기기에 저장되는 데이터",
          paragraphs: [
            "클립보드 기록(복사한 텍스트, 이미지, 파일)과 그 메모, 찾기 기록, 설정은 기기에 있는 Errant Tools 전용 데이터 폴더에 Errant Ant의 데이터와 분리되어 저장됩니다. 저장한 스크린샷은 사진 폴더로 가고(macOS에서는 시스템이 자체 스크린샷을 저장하는 위치), 고정한 스크린샷은 닫을 때까지 화면에만 남습니다. 이 중 어떤 것도 저희에게 전송되지 않습니다."
          ]
        },
        {
          title: "화면과 클립보드 읽기",
          paragraphs: [
            "Errant Tools는 스크린샷 키나 텍스트 읽기 키를 누를 때만 화면을 보고, 찾기 키를 누를 때만 선택한 텍스트를 읽습니다. 그림 속 텍스트는 앱에 포함된 모델로 기기에서 인식됩니다. 클립보드 관리자가 켜져 있는 동안에는 복사한 것을 보관하며, 기록은 언제든 지우거나 일정에 따라 지워지게 할 수 있습니다. macOS에서는 이에 필요한 손쉬운 사용 및 화면 기록 권한을 시스템이 요청합니다."
          ]
        },
        {
          title: "인터넷",
          paragraphs: [
            "Errant Tools는 선택한 사전과 번역 팩을 **GitHub**에서 내려받을 때만 인터넷에 연결합니다. GitHub는 IP 주소처럼 모든 인터넷 요청에 담기는 정보를 받으며, 자체 개인정보 처리방침에 따라 처리합니다. 이후 찾기와 번역은 기기에서 실행됩니다."
          ]
        },
        {
          title: "구매",
          paragraphs: [
            "Microsoft Store는 자체 개인정보 처리방침에 따라 다운로드와 Pro 구매를 처리합니다. Errant Tools는 Store에 Pro가 잠금 해제되었는지만 묻고, 결제 정보나 계정 정보는 받지 않습니다."
          ]
        },
        {
          title: "데이터 삭제",
          paragraphs: [
            "클립보드 기록은 앱에서 언제든 지울 수 있습니다. 내려받은 사전과 번역 팩을 포함해 모든 것을 제거하려면 Errant Tools를 제거하고 데이터 폴더를 삭제하세요."
          ]
        },
        {
          title: "방침 변경",
          paragraphs: ["이 방침은 업데이트될 수 있습니다. 변경 사항은 새 시행일과 함께 이 페이지에 게시됩니다."]
        }
      ] as { title: string; paragraphs: string[]; items?: string[]; after?: string }[]
    }
  },
  meanings: {
    en: {
      universally: "누구에게나; 어느 경우에나",
      acknowledged: "사실로 인정되는",
      possession: "소유; 무언가를 가지고 있는 상태",
      fortune: "큰 재산, 거액의 돈",
      "in want of": "~이 필요한; ~이 없는",
      neighbourhood: "사는 곳 주변 지역과 그곳 사람들; 동네",
      surrounding: "주변의, 둘레의",
      rightful: "정당하게 누군가의 것인",
      property: "소유물, 재산"
    },
    fr: {
      "évêque": "주교",
      vieillard: "노인",
      environ: "약, 대략(수 앞에서)",
      occupait: "차지하고 있었다, (자리를) 맡고 있었다",
      "siège": "자리; 여기서는 주교좌",
      quoique: "비록 ~이지만",
      "en aucune manière": "전혀, 결코",
      bruits: "소음; 여기서는 소문",
      propos: "말, 이야기",
      "diocèse": "교구"
    },
    de: {
      unruhigen: "불안한, 뒤숭숭한",
      "träumen": "꿈",
      erwachte: "깨어났다",
      ungeheueren: "괴물 같은, 거대한",
      ungeziefer: "해충",
      verwandelt: "변한, 변신한",
      panzerartig: "갑옷 같은",
      "gewölbten": "둥글게 솟은, 아치형의",
      "bogenförmigen": "활 모양의"
    },
    ja: {
      "吾輩": "나(예스럽고 거드름 피우는 말투)",
      "名前": "이름",
      "生れた": "태어났다",
      "とんと": "(부정과 함께) 전혀",
      "見当": "짐작, 예상; 見当がつかぬ: 짐작이 가지 않다",
      "薄暗い": "어둑한, 침침한",
      "記憶": "기억; 記憶している: 기억하고 있다"
    }
  }
};

export default ko;
