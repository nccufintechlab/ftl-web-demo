import { withBasePath } from "@/lib/site-data";

type NewsItem = {
  id: string;
  date: string;
  href: string;
  /** 沒填就是政大校園新聞 */
  source?: string;
  sourceEn?: string;
  title: string;
  titleEn: string;
  summary: string;
  summaryEn: string;
  image: string | null;
  height: number;
  alt: string;
  credit: string;
  creditEn: string;
  poster: boolean;
};

const news: NewsItem[] = [
  {
    id: "ctee-20261210",
    date: "2026-12-10",
    href: "https://www.ctee.com.tw/news/20261210702040-431204",
    source: "工商時報",
    sourceEn: "Commercial Times",
    title: "政大學生自組金融科技實驗室，宣布籌辦國際學生年會 FINSCON",
    titleEn: "NCCU students' FinTech lab announces FINSCON, an international student conference",
    summary: "12/9「連結未來」成果發表會吸引超過 120 位學生與業界人士，校長李蔡彥出席；社團宣布將藉政大百年籌辦 FINSCON，邀請新加坡與美國學生團隊來台交流。",
    summaryEn: "The Connect Future expo on 9 December drew more than 120 students and industry guests, with NCCU President Tsai-Yen Li attending. The lab announced FINSCON, a student FinTech conference for NCCU's centennial that will host teams from Singapore and the US.",
    // 報社照片版權屬原報社，這裡用社團自己拍的成果發表會大合照
    image: "/assets/news/expo-2026-group.jpg",
    height: 204,
    alt: "12/9「連結未來」成果發表會社員與來賓大合照",
    credit: "照片：政大金融科技創新實驗室",
    creditEn: "Photo: NCCU FinTech Innovation Lab",
    poster: false,
  },
  {
    id: "24722",
    date: "2026-12-04",
    href: "https://www.nccu.edu.tw/p/405-1000-24722,c87.php?Lang=zh-tw",
    title: "無形金融與 AI 變現，IBM 諮詢合夥人談轉型",
    titleEn: "Invisible finance and making AI pay: IBM Consulting on bank transformation",
    summary: "台灣 IBM 諮詢合夥人陳昌裕談銀行從數位化走向 AI 智慧化、主動式服務與 AI 變現，也分析純網銀的挑戰與 AI 詐騙等新風險。",
    summaryEn: "Chen Chang-yu, a partner at IBM Consulting Taiwan, discussed banks moving from digitization to AI-driven, proactive service and AI monetization, along with the challenges for digital-only banks and new risks such as AI fraud.",
    image: "/assets/news/ibm-chen.jpg",
    height: 225,
    alt: "台灣 IBM 諮詢合夥人陳昌裕在社課演講",
    credit: "照片：政大商學院金融科技研究中心",
    creditEn: "Photo: NCCU College of Commerce FinTech Research Center",
    poster: false,
  },
  {
    id: "24260",
    date: "2026-10-27",
    href: "https://www.nccu.edu.tw/p/405-1000-24260,c87.php?Lang=zh-tw",
    title: "接軌華爾街機構級區塊鏈，探索 Web3 應用",
    titleEn: "Exploring institutional blockchain and Web3 applications",
    summary: "Canton Foundation 的 Teagan Buckley 分享機構級區塊鏈實務，社員分組提出基金交割、碳權、供應鏈融資與跨境醫療理賠應用，與業界來賓交流。",
    summaryEn: "Teagan Buckley of the Canton Foundation shared insights into institutional blockchain. Student teams discussed proposals for fund settlement, carbon credits, supply-chain finance and cross-border medical claims with industry guests.",
    image: "/assets/news/canton-guests.jpg",
    height: 225,
    alt: "來賓與社長合影",
    credit: "照片：政大商學院金融科技研究中心",
    creditEn: "Photo: NCCU College of Commerce FinTech Research Center",
    poster: false,
  },
  {
    id: "24166",
    date: "2026-10-16",
    href: "https://www.nccu.edu.tw/p/406-1000-24166,r131.php?Lang=zh-tw",
    title: "善用金融驅動永續，從日常行動到商業提案",
    titleEn: "Connecting everyday sustainability with financial innovation",
    summary: "市民永續執行長林庠序分享減碳行為、數據與普惠金融的連結，社員並以「蓋亞造界」發想永續商業模式。",
    summaryEn: "GreenHope CEO Jerry explored links between everyday low-carbon actions, data and inclusive finance. Students then developed sustainable business ideas for the Gaia game.",
    image: "/assets/news/sustainable-finance.jpg",
    height: 225,
    alt: "林庠序在永續金融講座中分享",
    credit: "照片：政大金融科技研究中心",
    creditEn: "Photo: NCCU FinTech Research Center",
    poster: false,
  },
  {
    id: "24154",
    date: "2026-10-16",
    href: "https://www.nccu.edu.tw/p/405-1000-24154,c87.php?Lang=zh-tw",
    title: "AI 實作工作坊，三小時讓產品上線",
    titleEn: "From an idea to a live app in three hours",
    summary: "從生活痛點出發，社員在翁睿承與幹部引導下，透過 AI 協作完成可操作的 Web App，並現場展示與部署。",
    summaryEn: "Starting with everyday problems, students worked with Ray and the lab team to build, demonstrate and deploy interactive web apps with AI assistance.",
    image: "/assets/news/ai-workshop.jpg",
    height: 269,
    alt: "工作坊小組代表上台展示 Web App 成果",
    credit: "照片：政大金融科技創新實驗室",
    creditEn: "Photo: NCCU FinTech Innovation Lab",
    poster: false,
  },
  {
    id: "24143",
    date: "2026-10-15",
    href: "https://www.nccu.edu.tw/p/406-1000-24143,r206.php?Lang=zh-tw",
    title: "10/21 講座｜Canton：華爾街真正在用的 Web3 金融基礎設施",
    titleEn: "October 21 talk: Canton and Web3 infrastructure for institutional finance",
    summary: "邀請 Canton Foundation 的 Teagan Buckley，分享機構金融的隱私、合規與跨機構結算。10 月 21 日 18:45，於富邦法學講堂舉行。",
    summaryEn: "Teagan Buckley of the Canton Foundation will discuss privacy, compliance and cross-institutional settlement on October 21 at 18:45 in the Fubon Lecture Hall.",
    image: "/assets/news/canton-lecture.jpg",
    height: 565,
    alt: "10 月 21 日 Canton 金融基礎設施講座活動海報",
    credit: "海報來源：政大活動公告",
    creditEn: "Poster: NCCU event announcement",
    poster: true,
  },
  {
    id: "24003",
    date: "2026-10-01",
    href: "https://www.nccu.edu.tw/p/406-1000-24003,r132.php?Lang=zh-tw",
    height: 225,
    credit: "照片：政大金融科技創新實驗室",
    creditEn: "Photo: NCCU FinTech Innovation Lab",
    poster: false,
    title: "從披薩餐桌到 AI 對話，串起跨國友誼",
    titleEn: "From pizza to AI: friendships across borders",
    summary: "《Nexus》全英文讀書會，讓本地生與國際生透過小組討論，交流資訊網絡、信任與 AI 決策。",
    summaryEn: "The English-language Nexus reading club brought local and international students together to discuss information networks, trust and AI decision-making.",
    image: "/assets/news/nexus-reading.jpg",
    alt: "Nexus 讀書會參與者分享披薩、交流想法",
  },
  {
    id: "23984",
    date: "2026-10-01",
    href: "https://www.nccu.edu.tw/p/406-1000-23984,r132.php?Lang=zh-tw",
    height: 256,
    credit: "照片：政大金融科技創新實驗室",
    creditEn: "Photo: NCCU FinTech Innovation Lab",
    poster: false,
    title: "打破演算法黑盒，獲校友資金與獎學金力挺",
    titleEn: "Beyond the algorithm: alumni support for FinTech learning",
    summary: "陳顯立學長返校分享 AI 時代的商業模式與信任，並以社團贊助及人才培育獎學金支持跨域學習。",
    summaryEn: "An NCCU alumnus explored business models and trust in the AI era, supporting interdisciplinary learning through club sponsorship and a talent-development scholarship.",
    image: "/assets/news/alumni-ai.jpg",
    alt: "陳顯立學長在金融科技創新實驗室講座中分享",
  },
];

export function CampusNews() {
  return (
    <section className="section" id="news" aria-labelledby="news-title">
      <div className="wrap">
        <div className="sec-head">
          <h2 className="h1" id="news-title" data-en="Lab in the news" suppressHydrationWarning>社團新聞</h2>
        </div>
        <div className="grid grid-2">
          {news.map((item) => (
            <article className="card campus-news" key={item.id}>
              {item.image ? (
                <figure className="campus-news__figure">
                  {/* eslint-disable-next-line @next/next/no-img-element -- 靜態匯出使用社團提供給政大新聞的照片 */}
                  <img src={withBasePath(item.image)} alt={item.alt} width="400" height={item.height} style={item.poster ? { objectFit: "contain" } : undefined} loading="lazy" />
                  <figcaption data-en={item.creditEn} suppressHydrationWarning>{item.credit}</figcaption>
                </figure>
              ) : (
                <div className="campus-news__press" aria-hidden="true"><span data-en={item.sourceEn} suppressHydrationWarning>{item.source}</span></div>
              )}
              <p className="campus-news__meta"><span data-en={item.sourceEn ?? "NCCU News"} suppressHydrationWarning>{item.source ?? "政大校園新聞"}</span><time dateTime={item.date}>{item.date.replaceAll("-", ".")}</time></p>
              <h3 className="h3" data-en={item.titleEn} suppressHydrationWarning>{item.title}</h3>
              <p className="card__body" data-en={item.summaryEn} suppressHydrationWarning>{item.summary}</p>
              <a className="link-arrow" href={item.href} target="_blank" rel="noopener noreferrer">
                <span data-en={item.source ? "Read the article (Chinese)" : "Read on NCCU (Chinese)"} suppressHydrationWarning>{item.source ? "閱讀原文" : "閱讀政大原文"}</span>
                <svg className="icon" aria-hidden="true"><use href="#i-arrow-up-right" /></svg>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
