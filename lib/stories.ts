export interface StoryMeta {
  id: string;
  title: string;
  subtitle: string;
  icon: string;
  color: string; // tailwind color class for the icon accent
  description: string;
  tags: string[];
  date: string; // "modified date" shown in Finder
  size: string; // fake file size for Finder aesthetic
  href: string;
}

export const STORIES: StoryMeta[] = [
  {
    id: "zoo",
    title: "■■市動物園",
    subtitle: "規則怪談",
    icon: "🦁",
    color: "text-green-400",
    description: "歡迎來到本市最大的動物園。請務必遵守園區守則。",
    tags: ["恐怖", "規則怪談", "多結局"],
    date: "2026-02-20",
    size: "2.6 MB",
    href: "/stories/zoo",
  },
  {
    id: "laundromat",
    title: "深夜自助洗衣店",
    subtitle: "守則",
    icon: "🌀",
    color: "text-cyan-400",
    description: "凌晨兩點。你推住一籃衫行入一間無人嘅自助洗衣店。牆上貼住一張發黃嘅 A4 紙。",
    tags: ["恐怖", "規則怪談", "多結局", "都市傳說"],
    date: "2026-02-20",
    size: "1.8 MB",
    href: "/stories/laundromat",
  },
];

export const STORY_TAGS = ["全部", "恐怖", "規則怪談", "多結局", "懸疑", "都市傳說"];
