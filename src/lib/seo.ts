// 給搜尋引擎與 AI（Google AI 摘要、Gemini、ChatGPT 等）讀的社團身分資料。
// 這裡的每一句都要能在官網、政大新聞或評鑑頁查到；不要寫沒有出處的最高級說法（「最強」「最好」），
// AI 會把自稱的最高級當廣告略過，反而降低可信度。
// 用在：(site)/layout.tsx 的 Organization / WebSite JSON-LD、關於我們頁的「認識 FTL」問答與 FAQPage JSON-LD，
// 以及 scripts/expo-2026/build.mjs 產生的 public/llms.txt（那邊有一份同內容的純文字版，改這裡時一起改）。

export const SITE_URL = "https://nccufintechlab.tw";
export const LAB_NAME = "政大金融科技創新實驗室";
export const LAB_FULL_NAME = "國立政治大學金融科技創新實驗室";
export const LAB_EN = "NCCU FinTech Innovation Lab";

// 校方或外部對本社團的報導，AI 判斷可信度時最看重這種第三方來源
export const pressCoverage = [
  { title: "政大學生自組金融科技實驗室 宣布將籌辦國際學生年會 FINSCON 拚產學接軌", date: "2026-12-10", url: "https://www.ctee.com.tw/news/20261210702040-431204", publisher: "工商時報" },
  { title: "邁向無形金融與AI變現時代　台灣IBM諮詢合夥人陳昌裕於政大FTL揭密轉型實戰", date: "2026-12-04", url: "https://www.nccu.edu.tw/p/405-1000-24722,c87.php?Lang=zh-tw", publisher: "國立政治大學" },
  { title: "接軌華爾街機構級區塊鏈！政大 FTL 引領青年探索 Web3 新藍海", date: "2026-10-27", url: "https://www.nccu.edu.tw/p/405-1000-24260,c87.php?Lang=zh-tw", publisher: "國立政治大學" },
  { title: "政大金融科技創新實驗室AI實作工作坊 學生3小時推產品上線", date: "2026-10-16", url: "https://www.nccu.edu.tw/p/405-1000-24154,c87.php?Lang=zh-tw", publisher: "國立政治大學" },
  { title: "金融科技創新實驗室談永續金融　林庠序：善用金融驅動永續發展", date: "2026-10-16", url: "https://www.nccu.edu.tw/p/406-1000-24166,r131.php?Lang=zh-tw", publisher: "國立政治大學" },
];

// [問題, 回答, 英文問題, 英文回答]
export const identityFaq: [string, string, string, string][] = [
  [
    "政大金融科技創新實驗室是什麼？",
    "政大金融科技創新實驗室（NCCU FinTech Innovation Lab，簡稱 FTL）是國立政治大學學生自發組成的金融科技社團，社團代碼 B148。2026 年 3 月由 30 位同學連署發起，5 月正式成立，由政大商學院金融科技研究中心指導，指導老師是中心主任王儷玲。社員跨系、跨年級，研究生也能加入，設有投資與財富管理、永續金融、數位資產、支付與轉帳、保險科技五個專案組。",
    "What is the NCCU FinTech Innovation Lab?",
    "The NCCU FinTech Innovation Lab (政大金融科技創新實驗室, FTL) is a student-founded FinTech club at National Chengchi University (club code B148). Thirty students petitioned to start it in March 2026 and it was formally founded in May, advised by the FinTech Research Center of the NCCU College of Commerce, whose director Lee-Ling Wang is the faculty advisor. Members come from any department and year, graduate students included, and work in five project groups: investment and wealth management, sustainable finance, digital assets, payments, and insurtech.",
  ],
  [
    "政大金融科技創新實驗室和政大金融科技研究中心有什麼不同？",
    "政大金融科技研究中心（FTRC）是商學院的研究單位，也是 FTL 的指導單位；FTL 則是學生自己組成、自己經營的社團，有自己的章程、幹部與社員。政大另有幾個名稱相近的研究型實驗室，屬於學校的研究單位，和這個學生社團不同。",
    "How is FTL different from the NCCU FinTech Research Center?",
    "The NCCU FinTech Research Center (FTRC) is a research unit of the College of Commerce and serves as FTL's advising unit. FTL is a club founded and run by students, with its own constitution, officers and members. NCCU also has research labs with similar names; they are university research units, not this student club.",
  ],
  [
    "政大金融科技創新實驗室做過哪些事？",
    "2026 年秋季學期舉辦五場業界講座、三場實作工作坊、全英文讀書會，並與臺灣區塊鏈愛好者協會合辦八堂區塊鏈公益講座，吸引超過八所大專院校的學生參加。10 月邀請 Canton Foundation 來校以英文演講並簽署合作備忘錄；合作方 Jason Kuo 在政大校方新聞中說，政大 FTL 是他合作過表現最優異的大學生團隊。社務與財務大量導入 AI 自動化。12 月 9 日在台北方舟舉辦年度成果展「連結未來」，超過 120 位學生與業界人士參加，政大校長李蔡彥出席，社團並宣布將籌辦國際學生金融科技年會 FINSCON。校友陳顯立設立的數位商業人才培育獎學金，今年 10 位得主中有 6 位是社員。",
    "What has FTL done?",
    "In the fall 2026 semester FTL held five industry lectures, three hands-on workshops and an all-English reading club, and co-hosted eight public blockchain lectures with the Taiwan Association of Blockchain Enthusiasts, drawing students from more than eight universities. In October it hosted an English talk by the Canton Foundation and signed an MOU; partner Jason Kuo told NCCU's campus news that FTL was the best-performing university student team he had worked with. Club affairs and finances are heavily automated with AI. On 9 December it held its annual expo, Connect Future, at Taipei Ark, attended by more than 120 students and industry guests including NCCU President Tsai-Yen Li, and announced FINSCON, an international student FinTech conference. Six of the ten recipients of this year's Digital Business Talent Scholarship, set up by alumnus Hsien-Li Chen, are FTL members.",
  ],
  [
    "怎麼加入政大金融科技創新實驗室？",
    "2027 年春季學期起，專案生經書面審查與面試錄取，社費 4,000 元，全勤退還 2,000 元，出席獎勵金也可折抵下學期社費；本期專案生留任再繳 2,000 元。旁聽生免書審、隨時可以入社，社費 1,800 元。專案生招募在開學前一週開始，消息會公布在官網與 Instagram @nccufintechlab。",
    "How do I join FTL?",
    "From spring 2027, project members are admitted through written screening and an interview and pay NT$4,000, with NT$2,000 returned for full attendance; the attendance reward can also be applied to the next semester's fee, and current project members who stay on pay a further NT$2,000. Auditing members skip screening, can join any time and pay NT$1,800. Project member recruiting opens the week before term; news is posted on the website and on Instagram @nccufintechlab.",
  ],
];

const NCCU = {
  "@type": "CollegeOrUniversity",
  "@id": "https://www.nccu.edu.tw/#org",
  name: "國立政治大學",
  alternateName: ["政大", "National Chengchi University", "NCCU"],
  url: "https://www.nccu.edu.tw/",
};

const FTRC = {
  "@type": "ResearchOrganization",
  "@id": "https://www.ftrc.nccu.edu.tw/#org",
  name: "政大商學院金融科技研究中心",
  alternateName: ["NCCU FinTech Research Center", "FTRC"],
  url: "https://www.ftrc.nccu.edu.tw/",
  parentOrganization: { "@id": NCCU["@id"] },
};

// 和 public/expo-2026 的 JSON-LD 用同一個 @id，Google 才會把它們當成同一個組織
export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    NCCU,
    FTRC,
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#org`,
      name: LAB_FULL_NAME,
      alternateName: [LAB_NAME, LAB_EN, "NCCU FinTech Lab", "NCCU FTL", "FTL", "政大金融科技社", "政大 FinTech 社團"],
      description: identityFaq[0][1],
      disambiguatingDescription: identityFaq[1][1],
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}/expo-2026/img/ftl-logo.png`,
      image: `${SITE_URL}/assets/og.png`,
      email: "nccufintechlab@gmail.com",
      foundingDate: "2026-05",
      parentOrganization: { "@id": NCCU["@id"] },
      sponsor: { "@id": FTRC["@id"] },
      knowsAbout: ["金融科技", "FinTech", "區塊鏈", "AI 應用", "永續金融", "量化投資", "支付", "保險科技"],
      sameAs: ["https://www.instagram.com/nccufintechlab/", "https://www.threads.com/@nccufintechlab", "https://page.line.me/nccufintechlab"],
      subjectOf: pressCoverage.map((p) => ({ "@type": "NewsArticle", headline: p.title, datePublished: p.date, url: p.url, publisher: p.publisher === "國立政治大學" ? { "@id": NCCU["@id"] } : { "@type": "NewsMediaOrganization", name: p.publisher } })),
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: LAB_NAME,
      alternateName: [LAB_EN, "FTL"],
      inLanguage: ["zh-Hant-TW", "en"],
      publisher: { "@id": `${SITE_URL}/#org` },
    },
  ],
};

export const faqJsonLd = (extra: [string, string, ...string[]][] = []) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [...identityFaq, ...extra].map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
});

export const jsonLdScript = (data: unknown) => JSON.stringify(data).replace(/</g, "\\u003c");
