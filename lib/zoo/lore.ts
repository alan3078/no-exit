/**
 * Lore fragments — NEVER display all of these at once.
 * Each tier unlocks at the required rule threshold.
 * This file is the "ground truth" of the story. Keep it internal.
 */

export interface LoreFragment {
  id: string;
  title: string;
  content: string;
  /** 0 = always locked until threshold; unlocked = shown once tier reached */
  tier: 1 | 2 | 3 | 4;
}

/** Rules required to unlock each tier */
export const LORE_TIERS: Record<number, { label: string; rulesNeeded: number; color: string }> = {
  1: { label: "疑問的碎片",   rulesNeeded: 3, color: "text-zoo-muted"     },
  2: { label: "推斷的輪廓",   rulesNeeded: 5, color: "text-zoo-warning"   },
  3: { label: "真相的碎片",   rulesNeeded: 7, color: "text-zoo-accent"    },
  4: { label: "完整的真相",   rulesNeeded: 9, color: "text-purple-400"    },
};

export const LORE_FRAGMENTS: LoreFragment[] = [
  /* ── TIER 1：疑問 (3 rules needed) ── */
  {
    id: "t1_dotted_line",
    tier: 1,
    title: "那條虛線",
    content:
      "地圖上的虛線並不只是裝飾。不同的規則都在提到它——遊客守則、員工守則、園長的文件，全都要求持有者緊握這一小片紙。它究竟是什麼，為什麼握住它就能保護自己？",
  },
  {
    id: "t1_white_lions",
    tier: 1,
    title: "四頭白獅子",
    content:
      "守則強調白獅子只有四頭，第五頭出現時必須採取行動。獅子園區被反覆描述為「安全的」——但為什麼？白獅子究竟是什麼？",
  },
  {
    id: "t1_laughter",
    tier: 1,
    title: "笑聲意味著什麼",
    content:
      "兔子園區方向傳來的笑聲讓每一份規則都如臨大敵。保安的便箋寫道：「它」成功了會笑。那麼，「它」究竟在做什麼？",
  },
  {
    id: "t1_three_colors",
    tier: 1,
    title: "三種顏色的工作服",
    content:
      "動物園的工作服只提供藍色，但黑色和紅色的工作服也出現了。為什麼不同顏色的員工對同一件事有截然不同的做法？他們之間究竟有什麼關係？",
  },

  /* ── TIER 2：推斷 (5 rules needed) ── */
  {
    id: "t2_it_and_shadow",
    tier: 2,
    title: "「它」依靠陰影活動",
    content:
      "兔子園區的樹蔭要定期修剪，海洋館藏在陰暗之中，園長辦公室深夜必須保持開燈。「它」似乎討厭密閉空間，卻喜歡燈光——尤其是夜晚。它依靠陰影投射的地方存活、移動。",
  },
  {
    id: "t2_goat_elephant",
    tier: 2,
    title: "山羊園區在哪裡",
    content:
      "動物園地圖上從未標示「山羊園區」，然而規則中反覆提到山羊。遊客撿到的紙條透露了一個奇異的線索：山羊是長著兔耳的大象。大象園區，在某些時候，其實不只是大象園區。",
  },
  {
    id: "t2_cognitive_infection",
    tier: 2,
    title: "認知污染",
    content:
      "「它」能夠影響人的認知——讓你看見不存在的東西，或者看不見真實存在的東西。被污染的程度越深，人就越難分辨自己看到的是真實還是扭曲。守則中每一條「確保你看見的是大象」「記住人類有兩隻眼睛」都是在對抗這一影響。",
  },
  {
    id: "t2_aquarium_independence",
    tier: 2,
    title: "海洋館不屬於動物園",
    content:
      "「海洋館獨立運營，外面沒有動物園。」紅衣員工的守則這樣寫道。動物園的員工守則則要求員工無視海洋館的存在。兩套系統並行，卻刻意保持距離——它們在各自守護著對不同人的安全。",
  },

  /* ── TIER 3：真相碎片 (7 rules needed) ── */
  {
    id: "t3_white_lions_true",
    tier: 3,
    title: "白獅子的真實身份",
    content:
      "神秘紙條寫著：「前四頭白獅子是猿猴，第五頭白獅子是山羊。」真正的白獅子其實是動物園裡的猿猴——牠們有能力看見「它」，能透過吼叫驅逐「它」、為逝者哀鳴。而一旦第五頭出現，那是山羊偽裝後混入的——這意味著「它」正在突破封鎖。",
  },
  {
    id: "t3_rabbit_blood_origin",
    tier: 3,
    title: "「兔子血」的來源",
    content:
      "被「它」嚴重污染的遊客，認知崩潰後會逐漸變成兔子。守則中提到白獅子咬死的兔子會被妥善「處理」，而飲料店的貨架上出現的「兔子血」，正是這些曾是人類的生物留下的。給第五頭白獅子（山羊）潑兔子血，是因為兔子血對山羊有制約作用。",
  },
  {
    id: "t3_dotted_line_true",
    tier: 3,
    title: "虛線的真正意義",
    content:
      "地圖虛線撕下的紙片是一種保護符。握著它的人認知不易被污染——「它」更難影響他們對生物種類的判定。蓝衣員工把它扔進大象園區草坪，讓保安或大象獲得這種保護，用以對抗入侵的兔耳大象。黑衣員工則把它餵給兔子——兔子吃下後發出笑聲，污染力量增強。",
  },
  {
    id: "t3_the_fallen",
    tier: 3,
    title: "乾涸的水母與溺死的大象",
    content:
      "園長辦公室垃圾桶裡乾涸的水母，是發光水母在辦公室停電時為控制「它」而犧牲的。海洋館鯨魚區溺死的大象，是變成白色大象的保安與異常大象搏鬥後死去留下的。神秘紙條寫道：「感謝乾涸的水母和溺死的大象，記住它們都是為了保護人類而死的。」",
  },

  /* ── TIER 4：完整真相 (9 rules / truth ending needed) ── */
  {
    id: "t4_three_factions",
    tier: 4,
    title: "三方勢力",
    content:
      "這座動物園存在三方勢力。\n\n【正方】藍衣員工、紅衣員工、大象區保安、園長、白獅子（猿猴）——他們共同的目標是保護遊客逃離，並將「它」的影響控制在動物園內。\n\n【遊客】試圖逃離。遵守守則的人有機會安全離開；觸犯守則且迷路者，去獅子園可被淨化。被嚴重污染者最終變成兔子。\n\n【「它」方】「它」本身、逃跑的兔子、認知崩潰的黑衣員工、兔耳大象（山羊）——目標是突破四頭白獅子的封鎖，讓山羊偽裝成第五頭白獅子混入狮子园，最终从园区逃脱。",
  },
  {
    id: "t4_it_nature",
    tier: 4,
    title: "「它」的本質",
    content:
      "「它」是一種以陰影為介質活動的存在，能夠扭曲人對生物種類的認知。它白天藏在兔子園的樹蔭與海洋館的陰暗中，夜晚轉移到園長辦公室——這是為何辦公室凌晨一點一刻到六點必須保持亮燈，而海洋館水母燈必須在同一時間後熄滅。它的成功以笑聲作為信號，被「它」看見的人在他人眼中會逐漸改變外形。",
  },
  {
    id: "t4_infection_chain",
    tier: 4,
    title: "污染的完整鏈條",
    content:
      "污染沿一條清晰的鏈條進行：遊客認知扭曲→變成兔子→混入大象園→成為異常大象（白色）→進入山羊區（被嚴重污染的前任人類）→山羊變成第五頭「白獅子」→混入獅子園，試圖突破封鎖。\n\n虛線紙片可以中斷這條鏈條。而若有人把它餵給兔子，污染力量將大幅增強，更多認知扭曲的遊客將加速變化。",
  },
  {
    id: "t4_human_courage",
    tier: 4,
    title: "人類最大的優點",
    content:
      "所有這些規則，尤其是紙條，都是以死亡為代價總結出來的。保安的便箋說：「去相信。去相信。去相信。人類是值得你去信任的，只有人類值得。」海洋館客房的紙條說：「團結、勇氣和絕不動搖的忠誠是人類最大的優點。」\n\n這個動物園，是無數人用生命換來的抵抗藍圖。",
  },
];
