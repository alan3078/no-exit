export interface LoreFragment {
  id: string;
  title: string;
  content: string;
  tier: 1 | 2 | 3;
}

export const LORE_TIERS: Record<number, { label: string; rulesNeeded: number; color: string }> = {
  1: { label: "疑問",   rulesNeeded: 2, color: "text-slate-400"    },
  2: { label: "推斷",   rulesNeeded: 4, color: "text-cyan-400"     },
  3: { label: "完整真相", rulesNeeded: 6, color: "text-indigo-400"  },
};

export const LORE_FRAGMENTS: LoreFragment[] = [
  /* ── TIER 1：疑問 (2 rules needed) ── */
  {
    id: "l1_machine4",
    tier: 1,
    title: "4 號機連接著什麼",
    content:
      "4 號機並未連接水管。其所連接之處⋯⋯乃是另一個地方。所謂的「紅色衣物」——並非衣裳。質地太過稠厚、顏色太過深紅。那種質感⋯⋯更像是有機組織。當 4 號機運轉，代表「它」正在進食。",
  },
  {
    id: "l1_overlap",
    tier: 1,
    title: "重疊空間",
    content:
      "這間洗衣店建立於一處「重疊空間」之上。深夜時分，現實與「另一個地方」之間的邊界變得模糊。守則乃是前人留下的求生指南。",
  },

  /* ── TIER 2：推斷 (4 rules needed) ── */
  {
    id: "l2_mirror",
    tier: 2,
    title: "鏡入面嘅「替代品」",
    content:
      "鏡中所見並非反射。那是另一個空間的「替代品」。當您看見鏡中的自己正在「晾曬衣物」——代表它已完成程序，準備出來。若您仍留在原處，它將與您交換位置，您將永遠困於鏡中折疊衣物。",
  },
  {
    id: "l2_dryer",
    tier: 2,
    title: "烘乾機抽取「生氣」",
    content:
      "烘乾機的熱力來源並非電力。它所抽取的是「生氣」——衣物上的生命能量。若您穿著冰冷的衣物，您的身體將慢慢變得如同那些衣物一般冰冷。「死氣」將滲透您的全身。",
  },

  /* ── TIER 3：完整真相 (6 rules needed) ── */
  {
    id: "l3_scarf",
    tier: 3,
    title: "黑色絲巾嘅真相",
    content:
      "黑色絲巾是「標記」。那位「折衣店員」或「它」已選中了您。絲巾是「它」留在您身上的氣味標記。將其帶回家等同於邀請「它」入室。而這條絲巾⋯⋯實為死者的遺物。",
  },
  {
    id: "l3_sounds",
    tier: 3,
    title: "被困嘅靈魂",
    content:
      "洗衣機內的叫聲並非幻聽——那是被困於滾筒之內的靈魂在求救。守則要求您戴上耳機，並非是為了保護您，而是為了讓您能夠「心安理得」地完成程序。一旦回應其呼救，您便會違反規矩，被拉入其中，成為眾靈之一。",
  },
  {
    id: "l3_staff",
    tier: 3,
    title: "「店員」嘅身份",
    content:
      "身著制服的「店員」並非人類。它是重疊空間另一端的存在——負責收集「原材料」。凡是回應它的人，認知將會受到污染。您一旦與其交談，它便有辦法引導您走向 4 號機。而 4 號機那一端⋯⋯從未有人返回。",
  },
];
