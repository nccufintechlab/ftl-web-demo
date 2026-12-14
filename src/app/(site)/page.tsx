import type { Metadata } from "next";
import { HomePage as HomePageContent } from "@/components/home/HomePage";

export const metadata: Metadata = {
  title: { absolute: "政大金融科技創新實驗室 NCCU FinTech Innovation Lab｜政大學生金融科技社團" },
  description: "政大金融科技創新實驗室（FTL）是國立政治大學學生自組的金融科技社團：五大專案組、業界講座、實作工作坊、全英文讀書會，2026 年獲政大校方新聞與工商時報報導。",
};

export default function HomePage() {
  return <HomePageContent />;
}
