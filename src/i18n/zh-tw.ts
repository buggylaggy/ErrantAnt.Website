import type { Dictionary } from "./en";

const zhTw: Dictionary = {
  meta: {
    homeTitle: "Errant Ant：透過閱讀學語言",
    homeDescription: "為語言學習者打造的閱讀器，記錄你遇到的每個單字，並保留你遇到它的句子。",
    privacyTitle: "隱私權政策 · Errant Ant",
    privacyDescription: "Errant Ant 應用程式的隱私權政策。",
    socialAlt: "Errant Ant：透過閱讀學語言，背景是一幅圖書館書桌上攤開一本書的畫作"
  },
  nav: {
    home: "Errant Ant 首頁",
    tryPage: "試讀一頁",
    features: "功能",
    languages: "語言",
    privacy: "隱私權",
    getOnSteam: "在 Steam 上取得",
    language: "語言"
  },
  store: {
    getItOn: "立即取得",
    demo: "免費試用體驗版",
    microsoftAlt: "從 Microsoft Store 下載",
    platforms: "Steam 支援 Windows、macOS 和 Linux · Microsoft Store 支援 Windows"
  },
  hero: {
    eyebrow: "為語言學習者打造的閱讀器",
    tagline: "透過閱讀學語言。",
    lede: "用你正在學的語言讀自己的書。Errant Ant 會記錄你遇到的每個單字和查過的每個單字，並依你真正掌握的程度為每個字上色。不用字卡，也不必自己評分。"
  },
  try: {
    eyebrow: "試讀一頁",
    title: "邊讀邊看見自己認得哪些字。",
    intro: "還需要學的字會凸顯出來，已經認得的則漸漸淡去。點一下有顏色的單字，開啟它的單字面板，再告訴它你認不認識。",
    tabsLabel: "書籍語言",
    countedAs: "算作 {0}",
    howDidYouDo: "你認識嗎？"
  },
  app: {
    knownOf: "已掌握 · {1} 次中 {0} 次",
    meaning: "含義",
    metIn: "出現於",
    didNotKnowIt: "不認識",
    knewIt: "認識",
    mastered: "完全掌握"
  },
  loop: {
    eyebrow: "運作方式",
    title: "自己會運轉的學習。",
    intro: "不用製作字卡組，也不用按按鈕評分。閱讀就是練習，分數交給 Errant Ant 記錄。",
    steps: [
      { title: "閱讀", text: "開啟你自己的 EPUB、PDF、TXT 或 Markdown 書籍，或是古騰堡計劃的免費書籍。翻過一頁，頁面上的每個字都算作遇過。" },
      { title: "查詢", text: "點一下單字，或拖曳選取片語，就能開啟它的單字面板：你的釋義、離線辭典、翻譯，以及你遇到它的每個句子。" },
      { title: "看它淡去", text: "不靠幫助就看得懂的字會褪去顏色。仍需要學的字依然醒目，下一頁就會告訴你該看哪裡。" }
    ]
  },
  features: {
    eyebrow: "功能",
    title: "為愛閱讀的人而打造。",
    items: {
      start: {
        eyebrow: "開始頁面",
        title: "專屬於你的書桌。",
        text: "你正在讀的書、正在學的單字、正在建構的畫板，都以方塊排列在一幅畫作上。把重要的釘選起來，隨你喜好排列。",
        alt: "Errant Ant 開始頁面：畫作上排列著書籍、單字和畫板的方塊"
      },
      reader: {
        eyebrow: "閱讀器與單字面板",
        title: "乾淨的頁面，每個字都有自己的面板。",
        text: "分頁閱讀，字型、大小和間距由你選擇。點一下單字，就能看到你對它的熟悉程度、你自己的釋義、該語言和英文的辭典，以及你遇到它的句子。",
        alt: "在 Errant Ant 閱讀器中開啟的書，單字帶有顏色，旁邊是單字面板"
      },
      translate: {
        eyebrow: "翻譯",
        title: "留在你身邊的翻譯。",
        text: "離線翻譯套件在你的電腦上執行。連接你自己的 AI，單字就會依它在句子中的用法翻譯。在 Mac 上，只要一個快捷鍵就能查詢任何應用程式中的文字。",
        alt: "Errant Ant 的翻譯面板，顯示一個句子和它的翻譯"
      },
      vocabulary: {
        eyebrow: "詞彙與片語",
        title: "遇過的一切，井然有序。",
        text: "每個單字和片語都附有次數，可依熟悉程度、新增時間或最後查詢時間排序。也能從文字、CSV 或 TSV 匯入你自己的清單。",
        alt: "詞彙頁面，列出單字以及每個字的熟悉程度"
      },
      map: {
        eyebrow: "地圖",
        title: "用畫板呈現字與字的關聯。",
        text: "在無限延伸的畫板上分圖層擺放單字、筆記、圖片和筆跡，連結相關的字，並將畫板以檔案分享。",
        alt: "一塊地圖畫板，單字圍繞字根彼此連結"
      }
    },
    extras: [
      { title: "離線辭典", text: "各語言版與英文版維基詞典、Open English WordNet、JMdict 和 CC-CEDICT，開啟時才下載。" },
      { title: "想用的話，連接你自己的 AI", text: "連接 OpenAI、Anthropic、OpenRouter、Gemini、DeepSeek、Groq 或本機伺服器，就能依上下文翻譯、產生符合你程度的讀物，並聆聽自然的語音。" },
      { title: "同步由你作主", text: "透過你自己選擇的 WebDAV 伺服器，讓多台電腦上的書庫保持同步。不需要在我們這裡註冊帳號。" },
      { title: "沒有帳號，沒有廣告", text: "你的書和學習紀錄都留在你的電腦上。不用註冊，也沒有任何東西追蹤你。" }
    ]
  },
  languages: {
    eyebrow: "語言",
    title: "可閱讀 {0} 種語言的書，介面也全都支援。",
    text: "以這些語言寫成的書都會逐字統計，包括中文和日文；應用程式本身也能以每一種語言顯示。"
  },
  getIt: {
    title: "你的下一本書正在等你。",
    text: "從免費體驗版開始，或是把你的整個書庫都帶進來。"
  },
  footer: {
    tagline: "透過閱讀學語言。",
    steam: "Steam",
    microsoft: "Microsoft Store",
    privacy: "隱私權政策",
    contact: "聯絡我們"
  },
  privacy: {
    eyebrow: "Errant Ant",
    title: "隱私權政策",
    effective: "2026年12月9日生效",
    englishPrevails: "本文為翻譯版本。如與英文版本有所不同，以英文版本為準。",
    promiseTitle: "我們不蒐集個人資料。",
    promiseText: "Errant Ant 不需要帳號，也不含任何分析、廣告、追蹤或當機回報功能。我們唯一的伺服器是免費 AI 翻譯的伺服器，它只接收你要求翻譯的字詞，不保留任何能識別你身分的資訊。",
    sections: [
      {
        title: "儲存在你裝置上的資料",
        paragraphs: [
          "你的書籍、閱讀進度、詞彙、筆記、畫板和設定（包括你輸入的任何 API 金鑰）都儲存在你的裝置上，不會傳送給我們。辭典查詢和離線翻譯都在你的裝置上執行。"
        ]
      },
      {
        title: "你選擇使用的網路功能",
        paragraphs: ["Errant Ant 只有在你使用需要網路的功能時，才會連上網際網路："],
        items: [
          "**古騰堡計劃**及其鏡像站：在你瀏覽其書目或下載書籍時。",
          "**GitHub**：在你下載辭典或翻譯套件時。",
          "**免費 AI 翻譯**（Steam 版本）。當你在沒有自己的 AI 連線的情況下翻譯一個單字或一個簡短的片語時，該單字及其兩種語言（絕不包括其所在的句子）會連同一張來自 Steam、用以表明應用程式來自 Steam 的票證，一起傳送到我們位於 Cloudflare 上的翻譯伺服器。伺服器在不聯絡 Valve 的情況下自行驗證票證後將其捨棄，然後從一個共用的單字及其譯文庫中回答，或詢問 OpenRouter，而 OpenRouter 只會將請求傳送給不保留資料的 AI 服務供應商。我們既不儲存票證，也不儲存你的 Steam ID 或 IP 位址；Cloudflare 會像處理任何請求一樣看到你的 IP 位址，並僅將其用於限制同一位址的請求頻率。你可以在「設定 → 翻譯」中關閉此功能。",
          "**你連接的 AI 服務。** 如果你為 OpenAI、Anthropic、OpenRouter、Google Gemini、DeepSeek、Groq 或其他相容伺服器新增你自己的 API 金鑰，並使用 AI 功能（例如用 AI 翻譯、生成或自然語音），該功能所需的文字（例如一個單字及其所在的句子、一段文字或你指定的主題）會從你的裝置直接傳送給該服務供應商，使用你的帳號並受其條款規範。如果你連接的是你電腦上的 Claude Code 或 Codex，Errant Ant 會將請求交給該程式，再由它傳送給其服務供應商。我們從不會收到這些內容。",
          "**同步。** 如果你新增 WebDAV 伺服器，你的書庫會複製到該伺服器，也會從該伺服器複製回來；該伺服器由你選擇並掌控。"
        ],
        after: "這些服務會收到任何網路請求都會帶有的資訊（例如你的 IP 位址），並依其各自的隱私權政策處理。"
      },
      {
        title: "macOS 上的系統查詞",
        paragraphs: [
          "如果你開啟系統查詞，Errant Ant 只會在你按下其快捷鍵時，讀取你選取的文字或你指定的螢幕區域，並使用 Apple 在裝置端執行的 Vision 框架辨識文字。macOS 會向你要求所需的「輔助使用」和「螢幕錄製」權限。讀取的內容會留在你的裝置上，除非你接著依上述方式使用 AI 功能。"
        ]
      },
      {
        title: "購買",
        paragraphs: [
          "Steam 和 Microsoft Store 依其各自的隱私權政策處理購買和下載。Errant Ant 不會從它們那裡收到任何付款或帳號資訊。Microsoft Store 版只會向商店確認是否已購買完整版。"
        ]
      },
      {
        title: "刪除你的資料",
        paragraphs: [
          "你可以隨時在「設定 → 關於 → 重設所有資料」中刪除你的書庫和學習資料，在「設定 → 翻譯」中關閉免費 AI 翻譯，並在「設定」中移除 API 金鑰和同步伺服器。若要移除所有內容，包括已下載的辭典和翻譯套件，請解除安裝 Errant Ant 並刪除其資料資料夾。你新增的同步伺服器上的副本會一直保留在那裡，直到你將其刪除。"
        ]
      },
      {
        title: "本政策的變更",
        paragraphs: ["我們可能會更新本政策。變更內容會公布在本頁面，並附上新的生效日期。"]
      }
    ],
    contactTitle: "聯絡我們",
    contactText: "關於本政策的問題："
  },
  tools: {
    meta: {
      title: "Errant Tools：截圖、辨識圖片中的文字、查詞和剪貼板記錄",
      description: "四個鍵，應付螢幕上的一切：截圖並釘選在螢幕上，讀取圖片中的文字，查詞，並保留你拷貝的所有內容。",
      privacyTitle: "隱私權政策 · Errant Tools",
      privacyDescription: "Errant Tools 應用程式的隱私權政策。"
    },
    nav: {
      home: "Errant Tools 首頁",
      keys: "按鍵",
      plans: "免費版與 Pro",
      products: "產品"
    },
    hero: {
      eyebrow: "來自 Errant Ant 的開發者",
      tagline: "四個鍵，應付螢幕上的一切。",
      lede: "截圖並釘選在螢幕上，讀取圖片中的文字，查詞，並保留你拷貝的所有內容。在你的電腦上，離線執行。",
      storeSoon: "即將在 Microsoft Store 推出",
      inErrantAnt: "內建於 Steam 上的 Errant Ant",
      platforms: "Windows 版在 Microsoft Store 提供 · 在 macOS 和 Linux 上，這些工具隨 Errant Ant 提供"
    },
    keys: {
      title: "一項功能一個鍵",
      text: "在任何應用程式中按下即可。以下是初始按鍵，你可以隨時變更。",
      play: "示範 {0}",
      list: [
        { key: "F1", name: "截圖", text: "選取一個視窗或區域，用畫筆、方框或箭頭標註，然後拷貝、儲存，或釘選在所有視窗之上。" },
        { key: "F2", name: "讀取文字", text: "選取螢幕上任何含有文字的部分，圖片、影片、鎖定的文件都可以，文字就會被拷貝，隨時可以貼上。" },
        { key: "F3", name: "查詞", text: "在任何應用程式中選取一個詞，它的釋義就會出現在旁邊，來自你電腦上的辭典。" },
        { key: "F4", name: "剪貼板", text: "你拷貝的一切，文字、圖片和檔案，都會保留並可搜尋，按一個鍵就能再次貼上。" }
      ]
    },
    preview: {
      before: "Le ",
      word: "papillon",
      after: " se pose sur la fleur.",
      meaning: "蝴蝶",
      meaningLabel: "含義",
      auto: "自動",
      language: "繁體中文",
      copied: "已拷貝文字",
      manager: "剪貼板管理器",
      search: "搜尋拷貝",
      secondsAgo: "{0} 秒前",
      minutesAgo: "{0} 分鐘前",
      text: "文字",
      images: "圖片",
      files: "檔案"
    },
    shots: {
      title: "實際使用",
      alt: [
        "選取法語頁面的一塊區域，並用方框、箭頭、笑臉和便籤做了標註",
        "選取法語頁面的一段，文字已複製",
        "所選法語單字「explique」的釋義、詞形和例句",
        "法語頁面上方的剪貼板管理器，裡面有複製的文字、截圖和一個檔案"
      ]
    },
    plans: {
      title: "免費使用，想要更多時選擇 Pro",
      free: "免費版",
      freeNote: "無需帳號，無需連網",
      freeItems: [
        "截圖後拷貝、儲存和釘選，最多同時釘選 3 張",
        "單色的畫筆、方框和箭頭",
        "在離線辭典中查詞",
        "最近 20 筆拷貝：文字、圖片和檔案，支援搜尋"
      ],
      pro: "Pro",
      proNote: "一次購買，永久擁有",
      proItems: [
        "全部繪圖工具、顏色、粗細和文字；不限釘選數量",
        "讀取圖片中的文字（F2，以及在截圖中）",
        "離線翻譯整句的翻譯套件",
        "剪貼板釘選、備註和更長的記錄",
        "半透明視窗和配色"
      ],
      unlock: "在應用程式中透過 Microsoft Store 解鎖 Pro。"
    },
    ant: {
      text: "正在學語言嗎？**Errant Ant** 內建了所有這些工具，還有一個能記住你認識哪些詞的閱讀器。",
      link: "認識 Errant Ant"
    },
    footer: {
      tagline: "四個鍵，應付螢幕上的一切。",
      errantAnt: "Errant Ant"
    },
    privacy: {
      eyebrow: "Errant Tools",
      title: "隱私權政策",
      effective: "2026年12月7日生效",
      promiseTitle: "我們不蒐集個人資料。",
      promiseText: "Errant Tools 不需要帳號，不含任何分析、廣告、追蹤、當機回報或 AI。你的截圖、它讀取的文字、你的查詞和剪貼板記錄都留在你的裝置上。",
      sections: [
        {
          title: "儲存在你裝置上的資料",
          paragraphs: [
            "你的剪貼板記錄（你拷貝的文字、圖片和檔案）及其備註、查詞記錄和設定，都儲存在你裝置上 Errant Tools 自己的資料資料夾中，與 Errant Ant 的資料分開。你儲存的截圖會放進「圖片」資料夾（在 macOS 上，是系統儲存它自己截圖的位置），釘選的截圖只留在你的螢幕上，直到你關閉它們。這些都不會傳送給我們。"
          ]
        },
        {
          title: "讀取螢幕和剪貼板",
          paragraphs: [
            "Errant Tools 只會在你按下截圖鍵或讀取文字鍵時查看螢幕，只會在你按下查詞鍵時讀取你選取的文字。圖片中的文字由應用程式內附的模型在你的裝置上辨識。剪貼板管理器開啟期間，它會保留你拷貝的內容；你可以隨時清除記錄，或讓它依排程自動清除。在 macOS 上，系統會向你要求這些功能所需的「輔助使用」和「螢幕錄製」權限。"
          ]
        },
        {
          title: "網際網路",
          paragraphs: [
            "Errant Tools 只會在下載你選擇的辭典和翻譯套件時連上網際網路，下載來源是 **GitHub**。GitHub 會收到任何網際網路請求都會帶有的資訊，例如你的 IP 位址，並依其自身的隱私權政策處理。之後，查詞和翻譯都在你的裝置上執行。"
          ]
        },
        {
          title: "購買",
          paragraphs: [
            "Microsoft Store 依其自身的隱私權政策處理下載和 Pro 購買。Errant Tools 只會詢問 Store 是否已解鎖 Pro，不會收到任何付款或帳號資訊。"
          ]
        },
        {
          title: "刪除你的資料",
          paragraphs: [
            "你可以隨時在應用程式中清除剪貼板記錄。若要移除所有內容，包括已下載的辭典和翻譯套件，請解除安裝 Errant Tools 並刪除其資料資料夾。"
          ]
        },
        {
          title: "本政策的變更",
          paragraphs: ["我們可能會更新本政策。變更內容會公布在本頁面，並附上新的生效日期。"]
        }
      ] as { title: string; paragraphs: string[]; items?: string[]; after?: string }[]
    }
  },
  meanings: {
    en: {
      universally: "普遍地；人人都",
      acknowledged: "公認的，被視為事實的",
      possession: "擁有；持有的狀態",
      fortune: "財富，一大筆錢",
      "in want of": "需要；缺少",
      neighbourhood: "住家附近一帶及當地的人；鄰里",
      surrounding: "周圍的，附近的",
      rightful: "理應歸屬的，合法的",
      property: "財產，所有物"
    },
    fr: {
      "évêque": "主教",
      vieillard: "老人",
      environ: "大約（用於數字前）",
      occupait: "占據；擔任（職位）",
      "siège": "座位；此處指主教座",
      quoique: "雖然，儘管",
      "en aucune manière": "絕不，一點也不",
      bruits: "聲音；此處指傳聞",
      propos: "言論，話語",
      "diocèse": "教區"
    },
    de: {
      unruhigen: "不安的，煩亂的",
      "träumen": "夢",
      erwachte: "醒來",
      ungeheueren: "可怕的，巨大的",
      ungeziefer: "害蟲",
      verwandelt: "變成了，變形了",
      panzerartig: "像鎧甲一樣",
      "gewölbten": "隆起的，拱形的",
      "bogenförmigen": "弧形的，拱狀的"
    },
    ja: {
      "吾輩": "我（古老而自大的說法）",
      "名前": "名字",
      "生れた": "出生了",
      "とんと": "（接否定）完全，一點也",
      "見当": "頭緒，估計；見当がつかぬ：毫無頭緒",
      "薄暗い": "昏暗的",
      "記憶": "記憶；記憶している：記得"
    }
  }
};

export default zhTw;
