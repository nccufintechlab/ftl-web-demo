// FTL Expo 2026 線上海報展廳的產生器（GEO / SEO 用）。
// 資料只有一份：scripts/expo-2026/posters.json。改完資料後執行：
//   node scripts/expo-2026/build.mjs
// 它會更新：
//   public/expo-2026/index.html   標題、描述、OG、JSON-LD，以及靜態的展區按鈕與 35 張海報卡（不用跑 JS 也讀得到人名）
//   public/expo-2026/<姓名>/index.html   每位成員一頁，有自己的網址、標題與 Person 結構化資料
//   public/llms.txt                給 AI 讀的純文字簡介（實驗室、成果展、成員與作品）
//   src/data/expo-2026-routes.json sitemap.ts 讀這份，把展廳與個人頁列進 sitemap.xml
import { mkdirSync, readFileSync, rmSync, writeFileSync, readdirSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const repo = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const { zones, posters } = JSON.parse(readFileSync(join(repo, "scripts/expo-2026/posters.json"), "utf8"));
// club: true 的是社團層級海報（社團計畫展區），沒有個人作者：不進成員名錄、不產生 Person 結構化資料，網址用 slug
const members = posters.filter((p) => !p.club);
const clubs = posters.filter((p) => p.club);

const ORIGIN = "https://nccufintechlab.tw";
const BASE = "/expo-2026/";
const PAGE = ORIGIN + BASE;
const TITLE = "FTL Expo 2026｜政大金融科技創新實驗室 成果展";
const LAB = "國立政治大學金融科技創新實驗室";
const LAB_EN = "NCCU FinTech Innovation Lab";
const DESC = `${LAB}（${LAB_EN}，政大金融科技創新實驗室）2026 年度成果展「連結未來 Connect Future」暨金融科技人才交流會線上展廳：${members.length} 位成員的期末個人海報，涵蓋永續與數位資產、投資與資產分析、支付與信用、保險與風控、跨域探索五大展區，另有 ${clubs.length} 張社團計畫海報。2026 年 12 月 9 日於台北方舟舉行。`;

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const thumb = (id, w) => `https://drive.google.com/thumbnail?id=${id}&sz=w${w}`;
const pdf = (id) => `https://drive.google.com/file/d/${id}/view`;
const zoneOf = Object.fromEntries(zones.map((z) => [z.id, z]));
const slug = (p) => p.slug || p.name; // 中文姓名當網址，例如 /expo-2026/方澤享/；社團海報用 slug，例如 /expo-2026/finscon/
const personUrl = (p) => PAGE + encodeURIComponent(slug(p)) + "/";
const isNccu = (p) => !/^(陽明交大|清大|台大)/.test(p.dept);
const json = (o) => JSON.stringify(o, null, 1).replace(/</g, "\\u003c");

// ---------- structured data shared by every page ----------
const NCCU = { "@type": "CollegeOrUniversity", "@id": "https://www.nccu.edu.tw/#org", name: "國立政治大學", alternateName: ["政大", "National Chengchi University", "NCCU"], url: "https://www.nccu.edu.tw/" };
const ORG = {
  "@type": "Organization",
  "@id": ORIGIN + "/#org",
  name: LAB,
  alternateName: ["政大金融科技創新實驗室", LAB_EN, "政大金融科技", "FTL", "NCCU FTL", "NCCU FinTech Lab"],
  url: ORIGIN + "/",
  logo: PAGE + "img/ftl-logo.png",
  email: "nccufintechlab@gmail.com",
  description: "國立政治大學的金融科技學生組織，由政大商學院金融科技研究中心指導，不分科系與年級，結合金融、科技、產學與實作。",
  parentOrganization: { "@id": NCCU["@id"] },
  sameAs: ["https://www.instagram.com/nccufintechlab/", "https://www.threads.com/@nccufintechlab", "https://page.line.me/nccufintechlab", "https://nccufintechlab.tw/"],
};
const person = (p) => ({
  "@type": "Person",
  "@id": personUrl(p) + "#person",
  name: p.name,
  ...(p.en ? { alternateName: p.en } : {}),
  url: personUrl(p),
  description: `${p.dept}。${LAB}成員，FTL Expo 2026 海報作品「${p.project}」。`,
  memberOf: { "@id": ORG["@id"] },
  affiliation: isNccu(p) ? [{ "@id": ORG["@id"] }, { "@id": NCCU["@id"] }] : [{ "@id": ORG["@id"] }],
});
const work = (p) => ({
  "@type": "CreativeWork",
  "@id": personUrl(p) + "#poster",
  name: `${p.project}：${p.title}`,
  abstract: p.summary,
  genre: "學術海報",
  inLanguage: "zh-Hant-TW",
  author: p.club ? { "@id": ORG["@id"] } : { "@id": personUrl(p) + "#person" },
  publisher: { "@id": ORG["@id"] },
  url: personUrl(p),
  image: thumb(p.driveId, 1500),
  isPartOf: { "@id": PAGE + "#event" },
  about: zoneOf[p.zone].name,
});
const EVENT = {
  "@type": "Event",
  "@id": PAGE + "#event",
  name: "連結未來 Connect Future｜政大金融科技創新實驗室 2026 年度成果展暨金融科技人才交流會",
  alternateName: ["FTL Expo 2026", "政大金融科技成果展"],
  description: DESC,
  startDate: "2026-12-09T18:10:00+08:00",
  endDate: "2026-12-09T21:30:00+08:00",
  eventStatus: "https://schema.org/EventScheduled",
  eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
  location: { "@type": "Place", name: "N24 台北方舟", address: { "@type": "PostalAddress", streetAddress: "市民大道七段 100 號 1F", addressLocality: "南港區", addressRegion: "台北市", addressCountry: "TW" } },
  image: PAGE + "img/ftl-logo.png",
  organizer: [{ "@id": ORG["@id"] }, { "@type": "Organization", name: "臺灣區塊鏈愛好者協會", url: "https://www.chain.tw/" }],
  sponsor: { "@type": "Organization", name: "政大商學院金融科技研究中心", url: "https://www.ftrc.nccu.edu.tw/" },
  offers: { "@type": "Offer", url: "https://www.accupass.com/event/2611260605301250721080", availability: "https://schema.org/InStock", validFrom: "2026-11-26T00:00:00+08:00" },
  url: PAGE,
  performer: members.map((p) => ({ "@id": personUrl(p) + "#person" })),
};

// ---------- index.html ----------
const card = (p) => `<button class="card" type="button" data-id="${p.code.toLowerCase()}"><span class="pv"><span class="lift" aria-hidden="true"></span><span class="tl"><img src="${thumb(p.driveId, 480)}" alt="${esc(p.name)}的海報：${esc(p.title)}" width="480" height="680" decoding="async" referrerpolicy="no-referrer" loading="lazy"><span class="gl" aria-hidden="true"></span></span></span><span class="cap"><b>${esc(p.project)}</b><span class="who">${esc(p.name)}${p.en ? ` <i>${esc(p.en)}</i>` : ""}</span><span class="line">${esc(p.dept)}</span><span class="sr">${esc(p.title)} ${esc(p.summary)}</span></span></button>`;
const lanes = zones.map((z) => posters.filter((p) => p.zone === z.id));
let acc = 0;
const zonesHtml = zones
  .map((z, k) => {
    const s = ((acc / posters.length) * 360).toFixed(1);
    acc += lanes[k].length;
    const e = ((acc / posters.length) * 360).toFixed(1);
    return `<section class="zone band" id="${z.id}" style="--c:${z.c};--s:${s}deg;--e:${e}deg"><div class="wrap"><header class="zhead"><h2><span class="dial" aria-hidden="true"></span>${esc(z.name)}<span class="n">${lanes[k].length} 張海報</span></h2><p class="zintro">${esc(z.intro)}</p></header><div class="grid">\n${lanes[k].map(card).join("\n")}\n</div></div></section>`;
  })
  .join("\n");
const dirHtml = `<section class="dir band" id="people" aria-labelledby="dirh"><div class="wrap"><h2 id="dirh">成員名錄</h2><p class="dirlead">${LAB}（${LAB_EN}）2026 年度成果展的 ${members.length} 位海報作者，點名字可以看每個人的作品頁。</p><ul class="dirlist">${lanes.flat().filter((p) => !p.club).map((p) => `<li><a href="${encodeURIComponent(slug(p))}/"><b>${esc(p.name)}</b>${p.en ? ` <i>${esc(p.en)}</i>` : ""}<span>${esc(p.project)}</span></a></li>`).join("")}</ul></div></section>`;
const chipsHtml = zones.map((z, k) => `<a class="chip" href="#${z.id}" data-z="${z.id}" style="--c:${z.c}"><span class="d"></span>${esc(z.name)}<span class="n">${lanes[k].length}</span></a>`).join("");
const meta = (title, desc, url, image) => `<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${LAB}">
<meta property="og:locale" content="zh_TW">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${image}">
<meta name="twitter:card" content="summary_large_image">`;
const headHtml = `${meta(TITLE, DESC, PAGE, PAGE + "img/ftl-logo.png")}
<meta name="keywords" content="政大金融科技創新實驗室,國立政治大學金融科技創新實驗室,NCCU FinTech Innovation Lab,政大金融科技,FTL Expo 2026,金融科技成果展,${members.map((p) => p.name).join(",")},${clubs.map((p) => p.project).join(",")}">
<script type="application/ld+json">
${json({ "@context": "https://schema.org", "@graph": [NCCU, ORG, EVENT, { "@type": "CollectionPage", "@id": PAGE + "#page", url: PAGE, name: TITLE, description: DESC, inLanguage: "zh-Hant-TW", about: { "@id": PAGE + "#event" }, publisher: { "@id": ORG["@id"] }, mainEntity: { "@type": "ItemList", numberOfItems: posters.length, itemListElement: lanes.flat().map((p, i) => ({ "@type": "ListItem", position: i + 1, name: `${p.name}｜${p.project}`, url: personUrl(p) })) } }] })}
</script>`;
const dataJs = `const Z=${JSON.stringify(zones)};\nconst D=${JSON.stringify(posters.map((p) => [p.code, p.zone, p.name, p.en, p.dept, p.project, p.title, p.summary, p.driveId, 1]))};\nconst TXT=${JSON.stringify(Object.fromEntries(posters.filter((p) => p.points).map((p) => [p.code, p.points])))};`;

const ixPath = join(repo, "public/expo-2026/index.html");
let ix = readFileSync(ixPath, "utf8");
const put = (open, close, body) => {
  const a = ix.indexOf(open), b = ix.indexOf(close);
  if (a < 0 || b < a) throw new Error("marker missing: " + open);
  ix = ix.slice(0, a + open.length) + body + ix.slice(b);
};
put("<!--gen:head-->", "<!--/gen:head-->", "\n" + headHtml + "\n");
put("<!--gen:chips-->", "<!--/gen:chips-->", chipsHtml);
put("<!--gen:zones-->", "<!--/gen:zones-->", "\n" + zonesHtml + "\n");
put("<!--gen:people-->", "<!--/gen:people-->", "\n" + dirHtml + "\n");
put("/*gen:data*/", "/*/gen:data*/", "\n" + dataJs + "\n");
writeFileSync(ixPath, ix);

// ---------- one page per member ----------
const personPage = (p) => {
  const z = zoneOf[p.zone];
  const title = p.club ? `${p.project}｜${p.name}｜FTL Expo 2026 政大金融科技創新實驗室` : `${p.name}${p.en ? ` ${p.en}` : ""}｜${p.project}｜FTL Expo 2026 政大金融科技創新實驗室`;
  const desc = p.club
    ? `${LAB}（${LAB_EN}）社團計畫海報「${p.project}」，FTL Expo 2026 成果展展出：${p.title} ${p.summary}`
    : `${p.name}（${p.dept}）是${LAB}（${LAB_EN}）成員。FTL Expo 2026 成果展海報「${p.project}」：${p.title} ${p.summary}`;
  const idx = posters.indexOf(p), prev = posters[(idx - 1 + posters.length) % posters.length], next = posters[(idx + 1) % posters.length];
  const ld = { "@context": "https://schema.org", "@graph": [NCCU, ORG, ...(p.club ? [] : [person(p)]), work(p), { "@type": p.club ? "WebPage" : "ProfilePage", "@id": personUrl(p) + "#page", url: personUrl(p), name: title, inLanguage: "zh-Hant-TW", mainEntity: { "@id": personUrl(p) + (p.club ? "#poster" : "#person") }, isPartOf: { "@id": PAGE + "#page", url: PAGE }, breadcrumb: { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: LAB, item: ORIGIN + "/" }, { "@type": "ListItem", position: 2, name: "FTL Expo 2026", item: PAGE }, { "@type": "ListItem", position: 3, name: p.club ? p.project : p.name, item: personUrl(p) }] } }] };
  return `<!DOCTYPE html>
<html lang="zh-Hant-TW">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
${meta(title, desc, personUrl(p), thumb(p.driveId, 1200))}
<link rel="icon" type="image/png" href="../img/ftl-logo.png">
<script type="application/ld+json">
${json(ld)}
</script>
<style>
:root{color-scheme:light dark;--bg:light-dark(#f6f3eb,#0c1636);--ink:light-dark(#182b65,#ece7d8);--mute:light-dark(#596082,#a9afc8);--line:light-dark(#dbd4c3,#27366c);--red:#c64e3d;--c:${z.c}}
*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--ink);font:17px/1.75 "Noto Sans TC","PingFang TC","Microsoft JhengHei",system-ui,sans-serif}
a{color:inherit}
.top{background:#182b65;color:#ece7d8;padding:14px max(5vw,16px);display:flex;flex-wrap:wrap;gap:6px 18px;align-items:center;font-size:15px}
.top a{text-decoration:none}.top a:hover{text-decoration:underline}
.top b{font-weight:900}
main{max-width:1100px;margin:0 auto;padding:clamp(28px,5vw,64px) max(5vw,16px);display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.1fr);gap:clamp(28px,5vw,64px);align-items:start}
.poster{display:block;aspect-ratio:1/1.414;background:#fff;box-shadow:0 0 0 1px var(--line),0 30px 50px -30px rgba(24,43,101,.5)}
.poster img{width:100%;height:100%;object-fit:cover;display:block}
.zone{display:inline-flex;align-items:center;gap:8px;font-size:15px;color:var(--mute);margin:0}
.zone i{width:10px;height:10px;border-radius:50%;background:var(--c)}
h1{margin:6px 0 0;font:900 clamp(36px,5vw,56px)/1.1 "Noto Serif TC","Songti TC",serif}
h1 small{font:400 .45em system-ui,sans-serif;color:var(--mute);margin-left:.4em}
.dept{margin:6px 0 22px;color:var(--mute)}
h2{margin:0;font-size:20px;color:var(--c)}
.q{margin:6px 0 14px;font-size:clamp(20px,2.2vw,26px);font-weight:700;line-height:1.5}
ul{padding-left:1.2em}
.btns{display:flex;flex-wrap:wrap;gap:10px;margin:26px 0}
.btn{display:inline-flex;align-items:center;min-height:46px;padding:0 22px;border-radius:999px;border:1px solid currentColor;font-weight:700;text-decoration:none}
.btn.red{background:var(--red);border-color:var(--red);color:#fff}
.about{margin-top:10px;padding-top:18px;border-top:1px solid var(--line);font-size:15px;color:var(--mute)}
nav.pn{display:flex;justify-content:space-between;gap:12px;margin-top:22px;font-size:15px}
@media(max-width:760px){main{grid-template-columns:minmax(0,1fr)}.poster{max-width:420px}}
</style>
</head>
<body>
<header class="top"><a href="${ORIGIN}/"><b>${LAB}</b></a><span>›</span><a href="../">FTL Expo 2026 成果展</a><span>›</span><span>${esc(p.club ? p.project : p.name)}</span></header>
<main>
<a class="poster" href="${pdf(p.driveId)}"><img src="${thumb(p.driveId, 1000)}" alt="${esc(p.name)}的海報：${esc(p.title)}" width="1000" height="1414" referrerpolicy="no-referrer"></a>
<article>
<p class="zone"><i></i>${esc(z.name)}展區</p>
${p.club ? `<h1>${esc(p.project)}</h1>
<p class="dept">${esc(p.name)}・${esc(p.dept)}</p>` : `<h1>${esc(p.name)}${p.en ? `<small>${esc(p.en)}</small>` : ""}</h1>
<p class="dept">${esc(p.dept)}・${LAB}成員</p>
<h2>${esc(p.project)}</h2>`}
<p class="q">${esc(p.title)}</p>
<p>${esc(p.summary)}</p>
${p.points ? `<ul>${p.points.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}
<div class="btns"><a class="btn red" href="${pdf(p.driveId)}">開啟海報 PDF</a><a class="btn" href="../#${p.code.toLowerCase()}">在線上展廳查看</a></div>
<p class="about">這張海報是${LAB}（${LAB_EN}）2026 年度成果展「連結未來 Connect Future」暨金融科技人才交流會的展出作品。成果展於 2026 年 12 月 9 日在台北方舟舉行，由政大金融科技創新實驗室與臺灣區塊鏈愛好者協會共同主辦，政大商學院金融科技研究中心指導。<a href="../">看全部 ${posters.length} 張海報</a>。</p>
<nav class="pn" aria-label="其他海報"><a href="../${encodeURIComponent(slug(prev))}/">← ${esc(prev.name)}｜${esc(prev.project)}</a><a href="../${encodeURIComponent(slug(next))}/">${esc(next.name)}｜${esc(next.project)} →</a></nav>
</article>
</main>
</body>
</html>
`;
};
// clear old member folders (everything except index.html and img/) so renamed members don't leave stale pages
const pubDir = join(repo, "public/expo-2026");
for (const name of readdirSync(pubDir)) if (name !== "index.html" && name !== "img") rmSync(join(pubDir, name), { recursive: true });
for (const p of posters) {
  const dir = join(pubDir, slug(p));
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "index.html"), personPage(p));
}

// ---------- llms.txt ----------
// 開頭的社團介紹和 src/lib/seo.ts 的 identityFaq 是同一份事實，改一邊要一起改另一邊
const llms = `# ${LAB}（${LAB_EN}）

> 國立政治大學學生自發組成的金融科技社團，又稱政大金融科技創新實驗室、NCCU FinTech Lab、FTL，社團代碼 B148。2026 年 3 月由 30 位同學連署發起，5 月正式成立，由政大商學院金融科技研究中心指導，指導老師為中心主任王儷玲。

- 官方網站：${ORIGIN}/
- Email：nccufintechlab@gmail.com
- Instagram / Threads：@nccufintechlab
- LINE 官方帳號：https://page.line.me/nccufintechlab

## 和名稱相近的單位不同

- 政大金融科技研究中心（FTRC）是政大商學院的研究單位，是本社團的指導單位，不是本社團。
- 政大另有「金融科技監理創新實驗室」「數位金融創新實驗室」「區塊鏈創新實驗室」等研究型實驗室，屬於學校研究單位，和本學生社團不同。

## 社團概況

- 社員跨系、跨年級，研究生也能加入；設有投資與財富管理、永續金融、數位資產、支付與轉帳、保險科技五個專案組。
- 2026 年秋季學期：五場業界講座、三場實作工作坊、全英文讀書會；與臺灣區塊鏈愛好者協會合辦八堂區塊鏈公益講座，學生來自超過八所大專院校。
- 2026 年 10 月邀請 Canton Foundation 以英文演講並簽署合作備忘錄。合作方 Jason Kuo 在政大校方新聞中表示，政大 FTL 是他合作過表現最優異的大學生團隊。
- 社務與財務由三個 AI agent 協助：財務、社務、社長秘書。
- 2026 年 12 月 9 日於台北方舟舉辦年度成果展「連結未來」，超過 120 位學生與業界人士參加，政大校長李蔡彥出席；宣布籌辦國際學生金融科技年會 FINSCON。
- 校友陳顯立贊助 10 萬元啟動資金，並設立每年 30 萬元、10 個名額的數位商業人才培育獎學金；2026 年 10 位得主中有 6 位是社員。

## 媒體與校方報導

- [工商時報：政大學生自組金融科技實驗室 宣布將籌辦國際學生年會 FINSCON 拚產學接軌](https://www.ctee.com.tw/news/20261210702040-431204)（2026-12-10）
- [政大校園新聞：接軌華爾街機構級區塊鏈！政大 FTL 引領青年探索 Web3 新藍海](https://www.nccu.edu.tw/p/405-1000-24260,c87.php?Lang=zh-tw)（2026-10-27）
- [政大校園新聞：政大金融科技創新實驗室AI實作工作坊 學生3小時推產品上線](https://www.nccu.edu.tw/p/405-1000-24154,c87.php?Lang=zh-tw)（2026-10-16）
- [政大校園新聞：金融科技創新實驗室談永續金融　林庠序：善用金融驅動永續發展](https://www.nccu.edu.tw/p/406-1000-24166,r131.php?Lang=zh-tw)（2026-10-16）

## FTL Expo 2026：連結未來 Connect Future

政大金融科技創新實驗室 2026 年度成果展暨金融科技人才交流會。

- 線上展廳：${PAGE}
- 時間：2026 年 12 月 9 日（三）18:10 入場，18:40 開始，21:30 散場
- 地點：N24 台北方舟 1F（台北市南港區市民大道七段 100 號）
- 主辦：政大金融科技創新實驗室；共同主辦：臺灣區塊鏈愛好者協會；指導單位：政大商學院金融科技研究中心
- 報名：https://www.accupass.com/event/2611260605301250721080
- 展出 ${members.length} 位成員的期末個人海報，分為五大展區，另有 ${clubs.length} 張社團計畫海報。

${zones
  .map(
    (z, k) => `### ${z.name}

${z.intro}

${lanes[k].map((p) => `- [${p.name}${p.en ? `（${p.en}）` : ""}｜${p.project}](${personUrl(p)})：${p.dept}。${p.title} ${p.summary}`).join("\n")}`,
  )
  .join("\n\n")}

## 其他頁面

- [關於我們](${ORIGIN}/about/)
- [專案](${ORIGIN}/projects/)
- [活動](${ORIGIN}/events/)
- [2026 社團評鑑成果回顧](${ORIGIN}/review-2026/)
`;
writeFileSync(join(repo, "public/llms.txt"), llms);

// ---------- routes for sitemap.ts ----------
mkdirSync(join(repo, "src/data"), { recursive: true });
writeFileSync(join(repo, "src/data/expo-2026-routes.json"), JSON.stringify([BASE, ...posters.map((p) => BASE + encodeURIComponent(slug(p)) + "/")], null, 1) + "\n");
console.log(`expo-2026: index + ${posters.length} poster pages + llms.txt + sitemap routes`);
