import type { Dictionary } from "./en";

const zhCn: Dictionary = {
  meta: {
    homeTitle: "Errant Ant：在阅读中学语言",
    homeDescription: "为语言学习者打造的阅读器，记下你遇到的每个单词，并保留你遇到它的句子。",
    privacyTitle: "隐私政策 · Errant Ant",
    privacyDescription: "Errant Ant 应用的隐私政策。",
    socialAlt: "Errant Ant：在阅读中学语言，背景是一幅图书馆书桌上摊开一本书的画"
  },
  nav: {
    home: "Errant Ant 首页",
    tryPage: "试读一页",
    features: "功能",
    languages: "语言",
    privacy: "隐私",
    getOnSteam: "在 Steam 上获取",
    language: "语言"
  },
  store: {
    getItOn: "立即获取",
    demo: "免费试用演示版",
    microsoftAlt: "从 Microsoft Store 下载",
    platforms: "Steam 支持 Windows、macOS 和 Linux · Microsoft Store 支持 Windows"
  },
  hero: {
    eyebrow: "为语言学习者打造的阅读器",
    tagline: "在阅读中学语言。",
    lede: "用你正在学的语言读你自己的书。Errant Ant 会记下你遇到的每个单词和查过的每个单词，并按你真正掌握的程度给每个词标上颜色。没有抽认卡，也不用自己打分。"
  },
  try: {
    eyebrow: "试读一页",
    title: "边读边看清自己认识哪些词。",
    intro: "还需要学的词会凸显出来，已经认识的则渐渐淡去。点击一个带颜色的词，打开它的单词面板，然后告诉它你认不认识。",
    tabsLabel: "书的语言",
    countedAs: "计为 {0}",
    howDidYouDo: "你认识吗？"
  },
  app: {
    knownOf: "已掌握 · {1} 次中 {0} 次",
    meaning: "含义",
    metIn: "出现于",
    didNotKnowIt: "不认识",
    knewIt: "认识",
    mastered: "完全掌握"
  },
  loop: {
    eyebrow: "工作原理",
    title: "自己运转的学习。",
    intro: "不用制作卡组，也不用按按钮打分。阅读就是练习，分数由 Errant Ant 来记。",
    steps: [
      { title: "阅读", text: "打开你自己的 EPUB、PDF、TXT 或 Markdown 图书，或者古腾堡计划的免费图书。翻过一页，页上的每个词都算作遇到过。" },
      { title: "查询", text: "点击一个词，或拖选一个短语，就能打开它的单词面板：你的释义、离线词典、译文，以及你遇到它的每一个句子。" },
      { title: "看它淡去", text: "不靠帮助就能看懂的词会褪去颜色。还需要学的词依然醒目，下一页就会告诉你该看哪里。" }
    ]
  },
  features: {
    eyebrow: "功能",
    title: "为爱读书的人而做。",
    items: {
      start: {
        eyebrow: "开始页",
        title: "一张属于你的书桌。",
        text: "你在读的书、在学的词、在搭建的画板，都以磁贴的形式排列在一张画作之上。把重要的固定下来，随心排列。",
        alt: "Errant Ant 开始页：画作之上排列着书、单词和画板的磁贴"
      },
      reader: {
        eyebrow: "阅读器与单词面板",
        title: "干净的页面，每个词都有自己的面板。",
        text: "分页阅读，字体、字号和间距随你选。点击一个词，即可看到你对它的掌握程度、你自己的释义、该语言和英语的词典，以及你遇到它的句子。",
        alt: "Errant Ant 阅读器中打开的一本书，单词带有颜色，旁边是单词面板"
      },
      translate: {
        eyebrow: "翻译",
        title: "留在你身边的翻译。",
        text: "离线翻译包在你的电脑上运行。接入你自己的 AI，单词会按它在句中的用法来翻译。在 Mac 上，一个快捷键就能查任何应用里的文字。",
        alt: "Errant Ant 的翻译面板，显示一个句子及其译文"
      },
      vocabulary: {
        eyebrow: "词汇与短语",
        title: "遇到过的一切，井井有条。",
        text: "每个单词和短语都附有次数，可按掌握程度、添加时间或最近查询时间排序。还能从文本、CSV 或 TSV 导入你自己的词表。",
        alt: "词汇页面，列出单词及每个词的掌握程度"
      },
      map: {
        eyebrow: "地图",
        title: "用画板呈现词与词的联系。",
        text: "在无限延展的画板上分图层摆放单词、笔记、图片和笔迹，连接相关的词，并把画板作为文件分享。",
        alt: "一块地图画板，单词围绕词根相互连接"
      }
    },
    extras: [
      { title: "离线词典", text: "各语言版及英语版维基词典、Open English WordNet、JMdict 和 CC-CEDICT，开启时才下载。" },
      { title: "想用的话，接入你自己的 AI", text: "接入 OpenAI、Anthropic、OpenRouter、Gemini、DeepSeek、Groq 或本地服务器，即可结合语境翻译、生成适合你水平的读物，并收听自然的语音。" },
      { title: "同步由你做主", text: "通过你自己选择的 WebDAV 服务器，让多台电脑上的书库保持同步。无需在我们这里注册账号。" },
      { title: "无账号，无广告", text: "你的书和学习记录都留在你的电脑上。无需注册，也没有任何东西追踪你。" }
    ]
  },
  languages: {
    eyebrow: "语言",
    title: "可读 {0} 种语言的书，界面也支持每一种。",
    text: "用这些语言写的书都会逐词统计，包括中文和日文；应用本身也能以每一种语言显示。"
  },
  getIt: {
    title: "你的下一本书正在等你。",
    text: "从免费演示版开始，或者把你的整个书库都搬进来。"
  },
  footer: {
    tagline: "在阅读中学语言。",
    steam: "Steam",
    microsoft: "Microsoft Store",
    privacy: "隐私政策",
    contact: "联系我们"
  },
  privacy: {
    eyebrow: "Errant Ant",
    title: "隐私政策",
    effective: "2026年12月2日起生效",
    englishPrevails: "本文为译文。如与英文版本有出入，以英文版本为准。",
    promiseTitle: "我们不收集个人数据。",
    promiseText: "Errant Ant 无需账号，不含任何分析、广告、跟踪或崩溃报告功能。我们唯一的服务器是免费 AI 翻译的服务器，它只接收你请求翻译的词语，不保留任何能识别你身份的信息。",
    sections: [
      {
        title: "存储在你设备上的数据",
        paragraphs: [
          "你的书籍、阅读进度、词汇、笔记、画板和设置（包括你输入的任何 API 密钥）都存储在你的设备上，不会发送给我们。词典查询和离线翻译都在你的设备上运行。"
        ]
      },
      {
        title: "你选择使用的联网功能",
        paragraphs: ["Errant Ant 仅在你使用需要联网的功能时才会连接互联网："],
        items: [
          "**古腾堡计划**及其镜像站点：在你浏览其书目或下载图书时。",
          "**GitHub**：在你下载词典或翻译包时。",
          "**免费 AI 翻译**（Steam 版本）。当你在没有自己的 AI 连接的情况下翻译一个单词或一个简短的短语时，该单词及其两种语言（绝不包括其所在的句子）会连同一张来自 Steam、用以表明应用来自 Steam 的票据，一起发送到我们位于 Cloudflare 上的翻译服务器。服务器在不联系 Valve 的情况下自行核验票据后将其丢弃，然后从一个共享的单词及其译文库中作答，或询问 OpenRouter，而 OpenRouter 只会将请求发送给不保留数据的 AI 服务商。我们既不存储票据，也不存储你的 Steam ID 或 IP 地址；Cloudflare 会像处理任何请求一样看到你的 IP 地址，并仅将其用于限制同一地址的请求频率。你可以在“设置 → 翻译”中关闭此功能。",
          "**你接入的 AI 服务。** 如果你为 OpenAI、Anthropic、OpenRouter、Google Gemini、DeepSeek、Groq 或其他兼容服务器添加了你自己的 API 密钥，并使用某项 AI 功能（例如用 AI 翻译、生成或自然语音），该功能所需的文本（例如一个单词及其所在句子、一段文字或你指定的主题）会从你的设备直接发送给该服务商，使用你的账号并受其条款约束。如果你接入的是你电脑上的 Claude Code 或 Codex，Errant Ant 会把请求交给该程序，再由它发送给其服务商。我们从不接收这些内容。",
          "**同步。** 如果你添加了 WebDAV 服务器，你的书库会复制到该服务器，也会从该服务器复制回来；该服务器由你选择并控制。"
        ],
        after: "这些服务会收到任何网络请求都会携带的信息（例如你的 IP 地址），并按其各自的隐私政策处理。"
      },
      {
        title: "macOS 上的系统取词",
        paragraphs: [
          "如果你开启系统取词，Errant Ant 仅在你按下其快捷键时，读取你选中的文字或你选取的屏幕区域，并使用 Apple 在设备端运行的 Vision 框架识别文字。macOS 会向你请求所需的“辅助功能”和“录屏”权限。读取的内容会留在你的设备上，除非你随后按上文所述使用 AI 功能。"
        ]
      },
      {
        title: "购买",
        paragraphs: [
          "Steam 和 Microsoft Store 按其各自的隐私政策处理购买和下载。Errant Ant 不会从它们那里收到任何付款或账号信息。"
        ]
      },
      {
        title: "删除你的数据",
        paragraphs: [
          "你可以随时在“设置 → 关于 → 重置所有数据”中删除你的书库和学习数据，在“设置 → 翻译”中关闭免费 AI 翻译，并在“设置”中移除 API 密钥和同步服务器。如需删除全部内容，包括已下载的词典和翻译包，请卸载 Errant Ant 并删除其数据文件夹。你添加的同步服务器上的副本会一直保留在那里，直到你将其删除。"
        ]
      },
      {
        title: "本政策的变更",
        paragraphs: ["我们可能会更新本政策。变更将发布在本页面，并注明新的生效日期。"]
      }
    ],
    contactTitle: "联系我们",
    contactText: "关于本政策的问题："
  },
  meanings: {
    en: {
      universally: "普遍地；人人都",
      acknowledged: "公认的，被认为属实的",
      possession: "拥有；占有的状态",
      fortune: "财富，一大笔钱",
      "in want of": "需要；缺少",
      neighbourhood: "住处一带及那里的人；街坊",
      surrounding: "周围的，附近的",
      rightful: "理应归属的，合法的",
      property: "财产，所有物"
    },
    fr: {
      "évêque": "主教",
      vieillard: "老人",
      environ: "大约（用于数字前）",
      occupait: "占据；担任（职位）",
      "siège": "座位；此处指主教座",
      quoique: "虽然，尽管",
      "en aucune manière": "绝不，丝毫不",
      bruits: "声音；此处指传闻",
      propos: "言论，话语",
      "diocèse": "教区"
    },
    de: {
      unruhigen: "不安的，烦乱的",
      "träumen": "梦",
      erwachte: "醒来",
      ungeheueren: "可怕的，巨大的",
      ungeziefer: "害虫",
      verwandelt: "变成了，变形了",
      panzerartig: "像铠甲一样",
      "gewölbten": "隆起的，拱形的",
      "bogenförmigen": "弧形的，拱状的"
    },
    ja: {
      "吾輩": "我（古旧而自大的说法）",
      "名前": "名字",
      "生れた": "出生了",
      "とんと": "（接否定）完全，一点也",
      "見当": "头绪，估计；見当がつかぬ：毫无头绪",
      "薄暗い": "昏暗的",
      "記憶": "记忆；記憶している：记得"
    }
  }
};

export default zhCn;
