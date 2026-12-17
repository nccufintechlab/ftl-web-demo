import { withBasePath } from "@/lib/site-data";

// 首頁照片專區：一張滿版大照片＋三張小照片，照片都是社團自己拍的。
const tiles = [
  {
    src: "/assets/photos/workshop.jpg",
    alt: "10/7 AI 實作工作坊的社員大合照",
    zh: "10/7 AI 實作工作坊",
    en: "AI workshop, 7 Oct",
    bodyZh: "三小時從一個生活裡的問題做到能上線的 Web App。",
    bodyEn: "Three hours from an everyday problem to a live web app.",
  },
  {
    src: "/assets/photos/poster.jpg",
    alt: "專案生在海報展向業界來賓說明作品",
    zh: "專案生海報展",
    en: "Project poster showcase",
    bodyZh: "五個專案組把一學期的原型，當面講給業界聽。",
    bodyEn: "Five project teams presented a semester of prototypes to industry guests.",
  },
  {
    src: "/assets/photos/expo-thanks.jpg",
    alt: "政大校長李蔡彥頒發感謝狀給校友陳顯立",
    zh: "校長頒發感謝狀",
    en: "Thanks from the president",
    bodyZh: "李蔡彥校長出席，感謝校友陳顯立支持社團與獎學金。",
    bodyEn: "President Tsai-Yen Li thanked alumnus Hsien-Li Chen for backing the club and its scholarship.",
  },
];

export function PhotoStory() {
  return (
    <section className="section photo-story" id="story" aria-labelledby="story-h">
      <figure className="photo-story__hero reveal reveal--fade">
        <img src={withBasePath("/assets/photos/expo-banner.jpg")} alt="12/9「連結未來」成果發表會，社員與來賓在布條前合影" width={1600} height={815} loading="lazy" />
        <figcaption className="photo-story__cap">
          <span className="photo-story__kicker" data-en="Connect Future · 9 Dec 2026" suppressHydrationWarning>2026.12.09　連結未來</span>
          <h2 id="story-h" className="h1" data-en="One semester, shown in one evening" suppressHydrationWarning>一學期的成果，在一個晚上攤開</h2>
          <p data-en="More than 120 students and industry guests at Taipei Ark, with NCCU's president in attendance." suppressHydrationWarning>超過 120 位學生與業界人士來到台北方舟，政大校長也到場。</p>
        </figcaption>
      </figure>
      <div className="wrap">
        <div className="photo-story__grid" data-stagger>
          {tiles.map((t) => (
            <figure className="photo-story__tile reveal reveal--rise" key={t.src}>
              <div className="photo-story__img"><img src={withBasePath(t.src)} alt={t.alt} loading="lazy" /></div>
              <figcaption>
                <h3 className="h3" data-en={t.en} suppressHydrationWarning>{t.zh}</h3>
                <p className="card__body" data-en={t.bodyEn} suppressHydrationWarning>{t.bodyZh}</p>
              </figcaption>
            </figure>
          ))}
        </div>
        <a className="photo-story__next reveal" href={withBasePath("/review-2026/#plan")}>
          <span className="photo-story__kicker" data-en="Next semester" suppressHydrationWarning>下學期</span>
          <span className="photo-story__next-t" data-en="40 project members, 10 industry speakers and FINSCON: see the spring 2027 plan" suppressHydrationWarning>40 位專案生、10 位業界社師，還有 FINSCON：看 115-2 學期規劃</span>
          <span className="photo-story__arrow" aria-hidden="true">→</span>
        </a>
      </div>
    </section>
  );
}
