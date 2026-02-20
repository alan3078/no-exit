import { Scene, GameState } from "@/lib/zoo/types";

/**
 * All game scenes. Each scene has narrative text in Traditional Chinese,
 * choices with effects, and atmospheric settings.
 */
export const scenes: Record<string, Scene> = {
  /* ================================================
     TITLE & INTRODUCTION
     ================================================ */
  title: {
    id: "title",
    location: "entrance",
    atmosphere: "normal",
    locationIcon: "🏛️",
    locationName: "■■市動物園",
    narratives: [],
    choices: [
      {
        text: "走進動物園",
        nextScene: "intro",
        style: "normal",
      },
    ],
  },

  intro: {
    id: "intro",
    location: "entrance",
    atmosphere: "normal",
    locationName: "動物園入口",
    narratives: [
      "陽光不錯的週末，你和好友小明一起來到了■■市最大的動物園。入口處人來人往，孩子們興奮的笑聲此起彼伏。",
      "售票處的工作人員穿著藍色工作服，面帶微笑地遞給你們每人一張門票和一份摺疊的園區地圖。地圖上標注了各個園區的位置——兔子園區、猿類園區、大象園區、獅子園區、飲料店和禮品店。",
      "你注意到地圖下方有一條虛線，似乎可以沿著虛線撕下一小部分。底部還印著一個電話號碼：093-4721-008。",
      "「遊客您好，請務必閱讀地圖背面的園區守則哦。」工作人員特別叮囑了一句，表情認真得有些不自然。",
    ],
    choices: [
      {
        text: "翻過地圖，仔細閱讀遊客守則",
        nextScene: "read_rules",
        style: "safe",
        effects: {
          setFlags: { read_rules: true },
          addItems: ["園區地圖"],
        },
      },
      {
        text: "隨手收起地圖，直接進園",
        nextScene: "entrance_skip_rules",
        style: "warning",
        effects: {
          addItems: ["園區地圖"],
        },
      },
    ],
  },

  read_rules: {
    id: "read_rules",
    location: "entrance",
    atmosphere: "eerie",
    locationName: "動物園入口",
    narratives: [
      "你翻開地圖背面，上面密密麻麻地印著十五條遊客守則。你逐條閱讀下去，越讀越覺得不對勁。",
      "「……動物沒有出逃的可能性……如果您看見路邊有逃跑的兔子，請立刻帶著您的孩子遠離……」",
      "「……本園沒有海洋館……」「……獅子園區是安全的……」「……不要投餵兔子……」",
      "小明湊過來看了兩眼：「什麼啊，條條都在說兔子。這動物園怎麼回事？」他聳聳肩，「別想太多了，走吧。」",
      "你把守則的內容記在心裡。一股莫名的不安感在心底蔓延開來。",
    ],
    onEnter: (state) => ({
      discoveredRules: [...state.discoveredRules, 1],
    }),
    choices: [
      {
        text: "做好心理準備，進入園區",
        nextScene: "hub_first",
        style: "normal",
        effects: {
          progressTime: 10,
          setLocation: "hub",
        },
      },
    ],
  },

  entrance_skip_rules: {
    id: "entrance_skip_rules",
    location: "entrance",
    atmosphere: "normal",
    locationName: "動物園入口",
    narratives: [
      "你隨手把地圖往口袋裡一塞。小明拉著你的手臂，「快走快走！聽說這裡的猿猴表演特別有意思！」",
      "你們笑著走進了園區。陽光透過路邊的樹葉灑下斑駁的光影，一切看起來都很正常。",
      "……至少現在是這樣。",
    ],
    choices: [
      {
        text: "跟著小明走進園區",
        nextScene: "hub_first",
        style: "normal",
        effects: {
          progressTime: 5,
          setLocation: "hub",
          adjustSafety: -5,
        },
      },
    ],
  },

  /* ================================================
     HUB - CENTRAL PLAZA
     ================================================ */
  hub_first: {
    id: "hub_first",
    location: "hub",
    atmosphere: "normal",
    locationName: "園區廣場",
    narratives: [
      "園區中央是一片開闊的廣場，幾棵大樹提供著陰涼。路標指向不同的方向——往左是猿類園區，往右是兔子園區，直走可以到大象園區和獅子園區，旁邊還有飲料店和禮品店。",
      "廣場上的遊客不少。孩子們在追逐嬉戲，家長們拿著手機拍照。空氣中瀰漫著爆米花和棉花糖的甜味。",
      "小明興奮地四處張望：「先去哪裡？」",
    ],
    choices: [
      {
        text: "🐰 前往兔子園區",
        nextScene: "rabbit_path",
        style: "normal",
        effects: { progressTime: 5, setLocation: "path" },
      },
      {
        text: "🐵 前往猿類園區",
        nextScene: "ape_path",
        style: "normal",
        effects: { progressTime: 5, setLocation: "path" },
      },
      {
        text: "🐘 前往大象園區",
        nextScene: "elephant_path",
        style: "normal",
        effects: { progressTime: 5, setLocation: "path" },
      },
      {
        text: "🥤 先去飲料店買杯飲料",
        nextScene: "drink_shop_enter",
        style: "normal",
        effects: { progressTime: 3, setLocation: "drink_shop" },
      },
      {
        text: "🎁 逛逛禮品店",
        nextScene: "gift_enter",
        style: "normal",
        effects: { progressTime: 3, setLocation: "gift_shop" },
      },
      {
        text: "🦁 前往獅子園區",
        nextScene: "lion_enter",
        style: "safe",
        effects: { progressTime: 5, setLocation: "lion" },
      },
    ],
  },

  hub: {
    id: "hub",
    location: "hub",
    atmosphere: "normal",
    locationName: "園區廣場",
    narratives: [
      "你回到了園區廣場。周圍的遊客依然熙熙攘攘，一切看起來很正常。",
    ],
    onEnter: (state) => {
      const atmo = state.violations.length >= 3 ? "eerie" as const : "normal" as const;
      return { ...state };
    },
    choices: [
      {
        text: "🐰 前往兔子園區",
        nextScene: "rabbit_path",
        style: "normal",
        effects: { progressTime: 5, setLocation: "path" },
      },
      {
        text: "🐵 前往猿類園區",
        nextScene: "ape_path",
        style: "normal",
        effects: { progressTime: 5, setLocation: "path" },
      },
      {
        text: "🐘 前往大象園區",
        nextScene: "elephant_path",
        style: "normal",
        effects: { progressTime: 5, setLocation: "path" },
      },
      {
        text: "🥤 前往飲料店",
        nextScene: "drink_shop_enter",
        style: "normal",
        effects: { progressTime: 3, setLocation: "drink_shop" },
      },
      {
        text: "🎁 逛逛禮品店",
        nextScene: "gift_enter",
        style: "normal",
        effects: { progressTime: 3, setLocation: "gift_shop" },
      },
      {
        text: "🦁 前往獅子園區",
        nextScene: "lion_enter",
        style: "safe",
        effects: { progressTime: 5, setLocation: "lion" },
      },
      {
        text: "🚪 離開動物園",
        nextScene: "try_leave",
        style: "normal",
        condition: (s) => s.visitedAreas.length >= 2,
      },
    ],
  },

  /* ================================================
     PATH EVENTS
     ================================================ */
  rabbit_path: {
    id: "rabbit_path",
    location: "path",
    atmosphere: "normal",
    locationName: "通往兔子園區的步道",
    narratives: [
      "你和小明沿著林蔭步道往兔子園區走去。路面平整，兩旁種著修剪整齊的灌木。",
    ],
    onEnter: (state) => {
      // Random event: escaped rabbit
      if (!state.flags.seen_escaped_rabbit && state.timeMinutes > 10) {
        return { flags: { ...state.flags, path_rabbit_event: true } };
      }
      return {};
    },
    choices: [
      {
        text: "繼續走向兔子園區",
        nextScene: "rabbit_enter",
        style: "normal",
        condition: (s) => !s.flags.path_rabbit_event,
        effects: { setLocation: "rabbit", progressTime: 3 },
      },
      {
        text: "繼續走向兔子園區",
        nextScene: "path_escaped_rabbit",
        style: "normal",
        condition: (s) => !!s.flags.path_rabbit_event,
        effects: { progressTime: 2 },
      },
    ],
  },

  path_escaped_rabbit: {
    id: "path_escaped_rabbit",
    location: "path",
    atmosphere: "eerie",
    locationName: "步道",
    narratives: [
      "走到一半，小明突然停下腳步。「欸，你看……那是什麼？」",
      "步道邊的草叢裡，一隻白色的兔子正蹲坐在那裡。它很小，毛色雪白，紅色的眼睛一動不動地盯著你們的方向。",
      "你心裡一緊。守則上說過——動物沒有出逃的可能性。如果看見路邊有逃跑的兔子……",
      "兔子突然動了一下。它似乎注意到你們了。",
    ],
    onEnter: (state) => ({
      flags: { ...state.flags, seen_escaped_rabbit: true },
    }),
    choices: [
      {
        text: "立刻遠離，帶著小明快步離開並報告工作人員",
        nextScene: "path_rabbit_report",
        style: "safe",
        effects: {
          adjustSafety: 5,
          progressTime: 5,
          setFlags: { reported_rabbit: true },
        },
      },
      {
        text: "靠近看看，也許只是走丟了",
        nextScene: "path_rabbit_approach",
        style: "danger",
        effects: {
          adjustSafety: -20,
          addViolation: "rule1_approach_rabbit",
          progressTime: 3,
        },
      },
      {
        text: "站在原地不動，觀察兔子的反應",
        nextScene: "path_rabbit_watch",
        style: "warning",
        effects: { progressTime: 2 },
      },
    ],
  },

  path_rabbit_report: {
    id: "path_rabbit_report",
    location: "path",
    atmosphere: "normal",
    locationName: "步道",
    narratives: [
      "你抓住小明的手臂，低聲說：「走，快走。」",
      "小明疑惑地看了你一眼，但還是跟上了你的步伐。你們快步離開那個地方，找到了附近一名穿藍色工作服的工作人員。",
      "「您好，我們在步道上看見了一隻兔子……在外面。」",
      "工作人員的表情瞬間變得嚴肅。「具體在哪裡？……知道了，我們會處理。」他拿起對講機說了些什麼，然後轉向你：「謝謝您的匯報。請先去其他園區參觀，半小時內不要走這條步道。」",
      "你注意到他額頭上隱約有汗珠。",
    ],
    choices: [
      {
        text: "回到廣場，選擇其他園區",
        nextScene: "hub",
        style: "normal",
        effects: { setLocation: "hub", progressTime: 5 },
      },
    ],
  },

  path_rabbit_approach: {
    id: "path_rabbit_approach",
    location: "path",
    atmosphere: "danger",
    locationName: "步道",
    narratives: [
      "你蹲下來，慢慢向兔子靠近。它的毛色真的很白，在陽光下幾乎有些刺眼。",
      "「小心點兒……」小明在你身後嘟囔了一句。",
      "兔子似乎發現了你在靠近。它的紅色眼睛直直地鎖定了你。然後——",
      "它開始朝你衝過來。",
      "速度快得不像話。你甚至來不及反應，一團白色就撲到了你面前。你本能地後仰摔倒，兔子從你身側掠過，消失在灌木叢裡。",
      "心臟怦怦直跳。你的手臂上有一道很淺的劃痕，不知道是摔倒時蹭的，還是——",
      "周圍的空氣似乎變得沉重了一些。你感覺有什麼東西在注意你了。",
    ],
    choices: [
      {
        text: "趕緊爬起來離開！",
        nextScene: "hub",
        style: "danger",
        effects: {
          setLocation: "hub",
          progressTime: 5,
          adjustSafety: -10,
          setFlags: { touched_by_rabbit: true },
        },
      },
    ],
  },

  path_rabbit_watch: {
    id: "path_rabbit_watch",
    location: "path",
    atmosphere: "eerie",
    locationName: "步道",
    narratives: [
      "你停在原地，盯著那隻兔子。它也盯著你。紅色的眼睛裡映著陽光，像兩顆小小的紅寶石。",
      "幾秒鐘過去了。兔子歪了歪頭。",
      "然後它轉身，不慌不忙地鑽進灌木叢裡，消失了。",
      "小明長吁了一口氣：「嚇我一跳。就一隻普通的兔子嘛。」",
      "也許吧。但你總覺得它離開前……表情不太對。兔子不應該有表情。",
    ],
    onEnter: (state) => ({
      flags: { ...state.flags, seen_escaped_rabbit: true },
    }),
    choices: [
      {
        text: "繼續前往兔子園區",
        nextScene: "rabbit_enter",
        style: "normal",
        effects: { setLocation: "rabbit", progressTime: 3 },
      },
      {
        text: "還是回去吧",
        nextScene: "hub",
        style: "safe",
        effects: { setLocation: "hub", progressTime: 5 },
      },
    ],
  },

  /* ================================================
     RABBIT AREA
     ================================================ */
  rabbit_enter: {
    id: "rabbit_enter",
    location: "rabbit",
    atmosphere: "eerie",
    locationName: "兔子園區",
    narratives: [
      "兔子園區的入口是一扇半圓形的拱門，上方掛著可愛的兔子裝飾。但你注意到園區內的灌木被修剪得異常低矮，幾乎不留任何陰影。",
      "透過玻璃圍欄，你看見十幾隻兔子被關在密閉的展覽空間裡。它們安安靜靜的，一點聲音都沒有。",
      "園區角落裡有一棵沒有被完全修剪的大樹，樹蔭投下一片陰涼的暗影。除此之外，整個園區都暴露在陽光下。",
      "小明拿出手機開始拍照：「兔子好乖啊，一動不動的。」",
    ],
    onEnter: (state) => ({
      visitedAreas: state.visitedAreas.includes("rabbit")
        ? state.visitedAreas
        : [...state.visitedAreas, "rabbit"],
    }),
    choices: [
      {
        text: "在圍欄邊觀賞兔子，不靠太近",
        nextScene: "rabbit_viewing",
        style: "normal",
        effects: { progressTime: 5 },
      },
      {
        text: "去那棵大樹下面坐坐，休息一會兒",
        nextScene: "rabbit_shade",
        style: "danger",
        effects: { progressTime: 5 },
      },
      {
        text: "買一些餵食兔子的零食（旁邊有售賣機）",
        nextScene: "rabbit_feed_attempt",
        style: "warning",
        effects: { progressTime: 3 },
      },
      {
        text: "不想在這裡待太久，離開園區",
        nextScene: "hub",
        style: "safe",
        effects: { setLocation: "hub", progressTime: 5 },
      },
    ],
  },

  rabbit_viewing: {
    id: "rabbit_viewing",
    location: "rabbit",
    atmosphere: "eerie",
    locationName: "兔子園區",
    narratives: [
      "你站在玻璃圍欄邊，近距離觀察那些兔子。它們大多是白色的，偶爾有幾隻灰色或棕色。",
      "你湊近玻璃，一隻白色兔子也湊了過來。它的呼吸在玻璃上留下一小片水霧。你注意到它的紅色瞳孔有一種不自然的深度——彷彿在那瞳孔的深處，有什麼東西在回望你。",
      "突然，園區的一個角落傳來一陣聲音。",
      "笑聲。",
      "很輕，很細微，但明確是笑聲。而且……不是從遊客的方向傳來的。是從兔子們的方向。",
    ],
    choices: [
      {
        text: "立刻取出地圖，沿虛線撕下紙片握在手中",
        nextScene: "rabbit_laughter_tear_map",
        style: "safe",
        effects: {
          setFlags: { heard_rabbit_laughter: true, tore_map: true },
          addItems: ["地圖撕下的紙片"],
          adjustSafety: 10,
          progressTime: 2,
        },
      },
      {
        text: "一定是聽錯了……繼續觀賞",
        nextScene: "rabbit_laughter_ignore",
        style: "danger",
        effects: {
          setFlags: { heard_rabbit_laughter: true },
          addViolation: "rule9_ignore_laughter",
          adjustSafety: -15,
          progressTime: 3,
        },
      },
      {
        text: "小聲問小明有沒有聽見",
        nextScene: "rabbit_laughter_ask",
        style: "warning",
        effects: {
          setFlags: { heard_rabbit_laughter: true },
          progressTime: 2,
        },
      },
    ],
  },

  rabbit_laughter_tear_map: {
    id: "rabbit_laughter_tear_map",
    location: "rabbit",
    atmosphere: "eerie",
    locationName: "兔子園區",
    narratives: [
      "你的背脊一陣發涼。手指微微發抖，但你還是立刻掏出了地圖。",
      "沿著底部的虛線，你小心地撕下了那一小片紙。紙片上印著一些模糊的符號，你看不太清楚。但握在手裡的瞬間，你感覺到一種微妙的安心感。",
      "那個笑聲似乎停了。",
      "小明看著你：「你在幹什麼？」",
      "「沒什麼……我們走吧。」你把紙片緊緊攥在手心裡。守則說了——離開動物園之前不要離手。",
    ],
    choices: [
      {
        text: "趕快離開兔子園區",
        nextScene: "hub",
        style: "safe",
        effects: { setLocation: "hub", progressTime: 5 },
      },
    ],
  },

  rabbit_laughter_ignore: {
    id: "rabbit_laughter_ignore",
    location: "rabbit",
    atmosphere: "danger",
    locationName: "兔子園區",
    narratives: [
      "你告訴自己那不過是錯覺。也許是風聲，也許是遠處孩子的聲音傳過來變了調。",
      "但那笑聲又響了一次。這次更近了。",
      "你慢慢轉頭。兔子們全都面朝你的方向，一動不動地蹲坐著。它們的紅色眼睛齊刷刷地看著你。",
      "——不對，不是在看你。是在看你身後。",
      "你猛然回頭，但什麼都沒有。小明正低頭看手機，似乎什麼也沒聽到。",
      "你忽然發覺，周圍的其他遊客不知什麼時候都離開了。兔子園區只剩下你、小明，還有那些安靜的兔子。",
    ],
    choices: [
      {
        text: "抓住小明，馬上離開這裡",
        nextScene: "rabbit_leave_late",
        style: "danger",
        effects: { setLocation: "hub", progressTime: 3, adjustSafety: -10 },
      },
    ],
  },

  rabbit_laughter_ask: {
    id: "rabbit_laughter_ask",
    location: "rabbit",
    atmosphere: "eerie",
    locationName: "兔子園區",
    narratives: [
      "「小明……你有沒有聽到什麼聲音？」",
      "小明從手機螢幕上抬起頭：「什麼聲音？遊客的說話聲嗎？」",
      "「不是……是笑聲。從那邊傳來的。」你指向兔子的方向。",
      "小明歪著頭聽了幾秒鐘，搖了搖頭：「我什麼都沒聽到啊。你是不是太緊張了？」他笑了笑，「被那個什麼遊客守則嚇到了吧。」",
      "也許他是對的。也許你太敏感了。但那個聲音，你確信自己聽到了。",
    ],
    choices: [
      {
        text: "以防萬一，拿出地圖把虛線處撕下來",
        nextScene: "rabbit_laughter_tear_map",
        style: "safe",
        effects: {
          setFlags: { tore_map: true },
          addItems: ["地圖撕下的紙片"],
          adjustSafety: 5,
          progressTime: 2,
        },
      },
      {
        text: "小明說得對，別自己嚇自己了",
        nextScene: "rabbit_leave_normal",
        style: "warning",
        effects: { progressTime: 3 },
      },
    ],
  },

  rabbit_shade: {
    id: "rabbit_shade",
    location: "rabbit",
    atmosphere: "danger",
    locationName: "兔子園區 · 樹蔭下",
    narratives: [
      "你走向園區角落那棵大樹。樹蔭很大，是整個園區唯一涼爽的地方。",
      "你在長椅上坐了下來。明明周圍是大白天，但樹蔭裡的光線暗得令人不安。你看了看四周——小明不知什麼時候沒有跟過來。",
      "你是一個人。",
      "——守則說過什麼來著？不要獨自停留在兔子園區的樹蔭下。",
      "一雙紅色的眼睛在灌木叢的間隙裡閃了一下。",
    ],
    onEnter: (state) => ({
      companion: "separated" as const,
      companionSeparations: state.companionSeparations + 1,
    }),
    choices: [
      {
        text: "馬上站起來離開樹蔭！",
        nextScene: "rabbit_shade_escape",
        style: "danger",
        effects: {
          addViolation: "rule5_shade",
          adjustSafety: -20,
          progressTime: 2,
          setFlags: { shade_incident: true },
        },
      },
    ],
  },

  rabbit_shade_escape: {
    id: "rabbit_shade_escape",
    location: "rabbit",
    atmosphere: "danger",
    locationName: "兔子園區",
    narratives: [
      "你幾乎是彈射般地從長椅上跳了起來，踉踉蹌蹌地衝出了樹蔭的範圍。",
      "陽光打在身上，你才感覺到自己的背後全是冷汗。回頭看了一眼——樹蔭下空無一物。長椅還在那裡，和你坐下之前一模一樣。",
      "但你確信剛才有什麼東西在那裡。",
      "小明不知道什麼時候出現在你身邊：「你去哪了？我一轉頭你就不見了。」",
      "你看著他。他的表情很正常。是你記錯了嗎？到底是誰不見了？",
    ],
    choices: [
      {
        text: "先離開兔子園區……",
        nextScene: "hub",
        style: "safe",
        effects: {
          setLocation: "hub",
          progressTime: 5,
          setCompanion: "together",
        },
      },
    ],
  },

  rabbit_feed_attempt: {
    id: "rabbit_feed_attempt",
    location: "rabbit",
    atmosphere: "eerie",
    locationName: "兔子園區",
    narratives: [
      "售賣機裡有各種動物飼料——胡蘿蔔條、菜葉、草粒。你伸手去拿了一包，打算餵兔子。",
      "——等一下。守則第八條：不要投餵兔子。其餘的動物都可以。",
      "你的手停在半空中。",
    ],
    choices: [
      {
        text: "放下飼料，不餵了",
        nextScene: "rabbit_no_feed",
        style: "safe",
        effects: { adjustSafety: 5 },
      },
      {
        text: "管它呢，兔子那麼可愛，餵一下又怎樣",
        nextScene: "rabbit_feed",
        style: "danger",
        effects: {
          addViolation: "rule8_feed_rabbit",
          adjustSafety: -25,
          progressTime: 5,
        },
      },
    ],
  },

  rabbit_no_feed: {
    id: "rabbit_no_feed",
    location: "rabbit",
    atmosphere: "eerie",
    locationName: "兔子園區",
    narratives: [
      "你放下了飼料包。旁邊一位穿藍色工作服的工作人員注意到了你的動作，微微點了點頭。",
      "他的表情似乎在說：做得對。",
    ],
    choices: [
      {
        text: "繼續在兔子園區觀賞",
        nextScene: "rabbit_viewing",
        style: "normal",
        effects: { progressTime: 3 },
      },
      {
        text: "離開兔子園區",
        nextScene: "hub",
        style: "normal",
        effects: { setLocation: "hub", progressTime: 5 },
      },
    ],
  },

  rabbit_feed: {
    id: "rabbit_feed",
    location: "rabbit",
    atmosphere: "danger",
    locationName: "兔子園區",
    narratives: [
      "你把一根胡蘿蔔條伸向圍欄的投餵口。一隻白色兔子跳過來，嗅了嗅。",
      "然後它張開了嘴。",
      "你見過兔子的牙齒嗎？應該是短短的、平平的門牙。但這隻兔子嘴裡的……不太一樣。那些牙齒又尖又長，排列方式讓你想到了某種……捕食者。",
      "兔子一口咬住了胡蘿蔔，同時牙齒擦過了你的指尖。不痛，只是微微發麻。",
      "你猛地抽回手。一名工作人員急匆匆地走過來：「先生/女士！這裡的動物不可以投餵的！請您——」他的臉色發白，死死盯著你的手指。",
      "你低頭一看。一滴血從你的指尖滴落，在地面上暈開了一朵小小的紅花。",
    ],
    choices: [
      {
        text: "道歉，立刻離開兔子園區",
        nextScene: "hub",
        style: "danger",
        effects: {
          setLocation: "hub",
          progressTime: 3,
          setFlags: { fed_rabbit: true, rabbit_bit_you: true },
        },
      },
    ],
  },

  rabbit_leave_normal: {
    id: "rabbit_leave_normal",
    location: "rabbit",
    atmosphere: "normal",
    locationName: "兔子園區",
    narratives: [
      "你搖搖頭，決定別想太多。和小明一起走出了兔子園區。",
      "身後，那些兔子依然安安靜靜地蹲坐著，紅色的眼睛一直看著你們離開的方向。",
    ],
    choices: [
      {
        text: "回到廣場",
        nextScene: "hub",
        style: "normal",
        effects: { setLocation: "hub", progressTime: 5 },
      },
    ],
  },

  rabbit_leave_late: {
    id: "rabbit_leave_late",
    location: "rabbit",
    atmosphere: "danger",
    locationName: "兔子園區出口",
    narratives: [
      "你拉著小明快步走出園區。走出拱門的瞬間，你感覺到了一陣輕微的暈眩。",
      "廣場上的人好像比之前少了一些。你不確定是不是因為時間變晚了。但這裡的路……你確定你記得回去的路嗎？",
    ],
    choices: [
      {
        text: "按照地圖找路",
        nextScene: "hub",
        style: "normal",
        effects: { setLocation: "hub", progressTime: 8 },
      },
      {
        text: "好像有點迷路了……",
        nextScene: "lost_begin",
        style: "danger",
        condition: (s) => s.violations.length >= 2,
        effects: { setLost: true, progressTime: 5, setLocation: "lost" },
      },
    ],
  },

  /* ================================================
     APE AREA
     ================================================ */
  ape_path: {
    id: "ape_path",
    location: "path",
    atmosphere: "normal",
    locationName: "通往猿類園區的步道",
    narratives: [
      "路標指引你們轉了兩個彎，一條石板街道通向猿類園區的入口。",
    ],
    onEnter: (state) => {
      // Random: two streets appear if certain conditions met
      if (state.violations.length >= 1 || state.flags.touched_by_rabbit) {
        return { flags: { ...state.flags, ape_two_streets: true } };
      }
      return {};
    },
    choices: [
      {
        text: "走進猿類園區",
        nextScene: "ape_enter",
        style: "normal",
        condition: (s) => !s.flags.ape_two_streets,
        effects: { setLocation: "ape", progressTime: 3 },
      },
      {
        text: "走進猿類園區",
        nextScene: "ape_two_streets",
        style: "warning",
        condition: (s) => !!s.flags.ape_two_streets,
        effects: { setLocation: "ape", progressTime: 3 },
      },
    ],
  },

  ape_enter: {
    id: "ape_enter",
    location: "ape",
    atmosphere: "normal",
    locationName: "猿類園區",
    narratives: [
      "猿類園區是一條寬闊的街道，兩邊是開放式的大型玻璃展區。黑猩猩在攀爬架上嬉戲，長臂猿優雅地蕩著鞦韆，幾隻小猴子追來追去。",
      "遊客們圍在展區前，孩子們興奮地拍打著玻璃。一隻大猩猩靠在玻璃內側，用一種深邃的目光看著來往的人群。",
      "小明讚嘆道：「哇，這裡好大啊。那隻大猩猩好像在想什麼事情。」",
      "確實只有一條街道，展示的也確實都是猿類。一切正常。",
    ],
    onEnter: (state) => ({
      visitedAreas: state.visitedAreas.includes("ape")
        ? state.visitedAreas
        : [...state.visitedAreas, "ape"],
    }),
    choices: [
      {
        text: "投餵猿猴一些水果（售賣機有賣）",
        nextScene: "ape_feed",
        style: "normal",
        effects: { progressTime: 5 },
      },
      {
        text: "看完了，離開園區",
        nextScene: "hub",
        style: "normal",
        effects: { setLocation: "hub", progressTime: 5 },
      },
    ],
  },

  ape_feed: {
    id: "ape_feed",
    location: "ape",
    atmosphere: "normal",
    locationName: "猿類園區",
    narratives: [
      "你買了一包香蕉片，通過投餵口遞給了一隻小猴子。它接過去，剝開吃了起來，逗得周圍的小朋友哈哈大笑。",
      "守則說不要投餵兔子，但其餘的動物都可以。所以這裡是安全的。",
      "小明也買了一包，和大猩猩對視了半天，最後把水果輕輕放在投餵口：「你慢慢吃啊。」",
    ],
    choices: [
      {
        text: "滿足了，回到廣場",
        nextScene: "hub",
        style: "normal",
        effects: { setLocation: "hub", progressTime: 5 },
      },
    ],
  },

  ape_two_streets: {
    id: "ape_two_streets",
    location: "ape",
    atmosphere: "eerie",
    locationName: "猿類園區",
    narratives: [
      "你走進猿類園區的入口，然後停住了腳步。",
      "面前是一個岔路口。左邊一條街道，右邊一條街道。路標上沒有任何標示。",
      "——守則說過：猿類園區只有一條街道。",
      "你朝右邊那條街道張望了一眼。隱約可以看見展區裡有動物在活動……但你看到了一個不該出現在這裡的身影。一隻兔子。一隻白色的兔子，正蹲坐在右邊街道的玻璃展區裡，紅色眼睛看著你。",
      "小明倒是沒什麼反應：「怎麼有兩條路？走哪邊？」",
    ],
    onEnter: (state) => ({
      visitedAreas: state.visitedAreas.includes("ape")
        ? state.visitedAreas
        : [...state.visitedAreas, "ape"],
    }),
    choices: [
      {
        text: "走左邊，快速參觀後離開",
        nextScene: "ape_left",
        style: "safe",
        effects: {
          adjustSafety: 5,
          progressTime: 5,
          setFlags: { ape_chose_left: true },
        },
      },
      {
        text: "走右邊，那邊好像有兔子，很特別",
        nextScene: "ape_right",
        style: "danger",
        effects: {
          addViolation: "rule2_right_street",
          adjustSafety: -25,
          progressTime: 5,
          setFlags: { ape_chose_right: true },
        },
      },
    ],
  },

  ape_left: {
    id: "ape_left",
    location: "ape",
    atmosphere: "eerie",
    locationName: "猿類園區 · 左側街道",
    narratives: [
      "你拉著小明走進左邊的街道。這裡有幾個正常的展區——長臂猿、黑猩猩、狒狒。一切看起來都正常。",
      "但你總忍不住想右邊那條路上到底有什麼。不要好奇，你提醒自己。守則說得很清楚。",
      "你加快了步伐，盡量快地走到了街道盡頭。身後似乎有什麼聲音，但你沒有回頭。",
    ],
    choices: [
      {
        text: "回到廣場（快走）",
        nextScene: "hub",
        style: "safe",
        effects: { setLocation: "hub", progressTime: 5 },
      },
    ],
  },

  ape_right: {
    id: "ape_right",
    location: "ape",
    atmosphere: "danger",
    locationName: "猿類園區 · 右側街道",
    narratives: [
      "你走進了右邊的街道。",
      "展區裡的動物……不太對。有猴子，也有兔子。白色的兔子和猿猴關在同一個展區裡。你看著玻璃內側，一隻兔子正在……你不確定自己看到了什麼，但展區角落的小猴子蜷縮成一團，在發抖。",
      "空氣很安靜。這條街道上一個遊客都沒有。只有你和小明。",
      "「欸，這地方好奇怪啊。」小明的聲音聽起來有點遠，「我們還是回去吧……」",
      "你轉頭看小明。他站在你身後大約十米開外的地方。你不記得他什麼時候落下那麼遠。",
    ],
    choices: [
      {
        text: "掉頭，趕緊出去！",
        nextScene: "ape_right_escape",
        style: "danger",
        effects: { progressTime: 3, setCompanion: "separated" },
      },
    ],
  },

  ape_right_escape: {
    id: "ape_right_escape",
    location: "ape",
    atmosphere: "danger",
    locationName: "猿類園區",
    narratives: [
      "你轉身跑向入口的方向。腳步聲在空曠的街道上回響。你不敢回頭看。",
      "跑出入口的那一刻，你猛地回頭——",
      "只有一條街道。",
      "它本來就只有一條街道。",
      "小明氣喘吁吁地追了上來：「你跑什麼啊！」",
      "你看著他。他的瞳孔在陽光下是正常的棕色。兩隻眼睛，橫著排列，分別在鼻子兩側。是人類。",
      "但……他看起來也有些緊張。他的額頭上有一層細密的薄汗。",
    ],
    onEnter: (state) => ({
      companionSeparations: state.companionSeparations + 1,
    }),
    choices: [
      {
        text: "回到廣場",
        nextScene: "hub",
        style: "normal",
        effects: {
          setLocation: "hub",
          progressTime: 5,
          setCompanion: "together",
        },
      },
    ],
  },

  /* ================================================
     ELEPHANT AREA
     ================================================ */
  elephant_path: {
    id: "elephant_path",
    location: "path",
    atmosphere: "normal",
    locationName: "通往大象園區的步道",
    narratives: [
      "你和小明沿著道路走向大象園區。走了一半，你注意到前方有幾個遊客正走進園區大門。",
    ],
    onEnter: (state) => {
      // Check for rabbit earring person (rule 13)
      if (state.timeMinutes > 20 && !state.flags.saw_earring_person) {
        return { flags: { ...state.flags, earring_person_event: true } };
      }
      return {};
    },
    choices: [
      {
        text: "走進大象園區",
        nextScene: "elephant_earring_check",
        style: "normal",
        condition: (s) => !!s.flags.earring_person_event,
        effects: { setLocation: "elephant", progressTime: 3 },
      },
      {
        text: "走進大象園區",
        nextScene: "elephant_enter",
        style: "normal",
        condition: (s) => !s.flags.earring_person_event,
        effects: { setLocation: "elephant", progressTime: 3 },
      },
    ],
  },

  elephant_earring_check: {
    id: "elephant_earring_check",
    location: "elephant",
    atmosphere: "eerie",
    locationName: "大象園區入口",
    narratives: [
      "你走到園區入口，正要進去的時候，目光無意間掃過前面的幾個遊客。",
      "其中一個人——你看到了。一位穿著普通衣服的年輕女子，耳朵上戴著一對……兔子造型的耳飾。白色的小兔子，晃晃悠悠地掛在她的耳垂上。",
      "她正隨著人流走進大象園區。",
      "守則第十三條在你腦海裡炸開：如果看見有戴兔子耳飾的人跟隨人流進入大象園區，必須放棄參觀該園區。",
    ],
    onEnter: (state) => ({
      flags: { ...state.flags, saw_earring_person: true },
    }),
    choices: [
      {
        text: "立刻放棄參觀，離開這裡",
        nextScene: "elephant_leave_earring",
        style: "safe",
        effects: {
          setLocation: "hub",
          adjustSafety: 10,
          progressTime: 5,
          setFlags: { obeyed_rule13: true },
        },
      },
      {
        text: "管她呢，大象園區那麼大，不一定會碰到",
        nextScene: "elephant_enter_danger",
        style: "danger",
        effects: {
          addViolation: "rule13_earring",
          adjustSafety: -30,
          progressTime: 5,
          setFlags: { ignored_earring: true },
        },
      },
    ],
  },

  elephant_leave_earring: {
    id: "elephant_leave_earring",
    location: "path",
    atmosphere: "eerie",
    locationName: "大象園區外",
    narratives: [
      "你拉住小明的手臂：「不去了，換一個園區吧。」",
      "「啊？為什麼？」小明一臉不解。",
      "你沒有解釋，只是帶著他快步離開。走遠了一些之後，你回頭看了一眼大象園區。",
      "那個戴兔子耳飾的女子已經不見了。園區入口處，一名工作人員正在拉警戒線——似乎是在封閉入口。",
      "你做了正確的選擇。",
    ],
    choices: [
      {
        text: "回到廣場",
        nextScene: "hub",
        style: "normal",
      },
    ],
  },

  elephant_enter: {
    id: "elephant_enter",
    location: "elephant",
    atmosphere: "normal",
    locationName: "大象園區",
    narratives: [
      "大象園區非常寬敞。中央是一片開放的草地，幾頭大象正在悠閒地踱步。它們體型巨大，有著扇子一般的耳朵、長長的鼻子、粗得像柱子的腿。灰色的皮膚在陽光下泛著微光。",
      "旁邊有一塊標示牌，上面詳細介紹了大象的特徵：「大象，體型巨大的哺乳動物，灰色皮膚，大耳朵，長鼻……」",
      "你抬頭再看了一眼那些大象。灰色的。確實是灰色的。一切正常。",
      "——但是園區角落裡有一間小小的安保室，門半掩著。",
    ],
    onEnter: (state) => ({
      visitedAreas: state.visitedAreas.includes("elephant")
        ? state.visitedAreas
        : [...state.visitedAreas, "elephant"],
    }),
    choices: [
      {
        text: "正常觀賞大象",
        nextScene: "elephant_viewing",
        style: "normal",
        effects: { progressTime: 10 },
      },
      {
        text: "去看看那間安保室",
        nextScene: "elephant_guard_room",
        style: "warning",
        effects: { progressTime: 5 },
      },
      {
        text: "看完了，離開園區",
        nextScene: "hub",
        style: "normal",
        effects: { setLocation: "hub", progressTime: 5 },
      },
    ],
  },

  elephant_enter_danger: {
    id: "elephant_enter_danger",
    location: "elephant",
    atmosphere: "danger",
    locationName: "大象園區",
    narratives: [
      "你走進了大象園區。那個戴兔子耳飾的女子已經走在前面，消失在人群裡。",
      "園區裡的大象看起來……很正常。灰色的皮膚、大耳朵、長鼻子。但你有一種揮之不去的感覺，好像有什麼東西在看著你——不是大象，而是別的什麼。",
      "園區裡突然安靜了一瞬。然後一切恢復正常。但你注意到周圍的遊客少了一些。",
      "遠處傳來一聲孩童的尖叫。不是嬉鬧的尖叫，而是驚恐的。然後就沒有了。",
    ],
    onEnter: (state) => ({
      visitedAreas: state.visitedAreas.includes("elephant")
        ? state.visitedAreas
        : [...state.visitedAreas, "elephant"],
    }),
    choices: [
      {
        text: "不對勁，立刻離開！",
        nextScene: "elephant_danger_escape",
        style: "danger",
        effects: {
          setLocation: "hub",
          progressTime: 3,
          adjustSafety: -15,
        },
      },
      {
        text: "也許是小孩被嚇到了……繼續看看",
        nextScene: "elephant_danger_stay",
        style: "danger",
        effects: { progressTime: 10, adjustSafety: -20 },
      },
    ],
  },

  elephant_danger_escape: {
    id: "elephant_danger_escape",
    location: "path",
    atmosphere: "danger",
    locationName: "大象園區外",
    narratives: [
      "你拉著小明衝出了大象園區。差點和門口的一名工作人員撞在一起。",
      "工作人員是穿藍色制服的，他看了你一眼：「您沒事吧？」",
      "「裡面……有個孩子的尖叫聲。還有一個女的，戴兔子耳飾……」",
      "工作人員的臉色變了。他拿起對講機低聲說了幾個字，然後開始拉封鎖線。",
      "你不敢再回頭看。",
    ],
    choices: [
      {
        text: "快步離開",
        nextScene: "hub",
        style: "danger",
        effects: { setLocation: "hub" },
      },
    ],
  },

  elephant_danger_stay: {
    id: "elephant_danger_stay",
    location: "elephant",
    atmosphere: "terror",
    locationName: "大象園區",
    narratives: [
      "你留了下來。不知道過了多久，周圍的遊客已經走光了。只剩你和小明。",
      "你再看那些大象的時候，有一瞬間——只是一瞬間——你覺得它們的皮膚不是灰色的。是白色的。",
      "你搖搖頭，再看。灰色的。對，灰色。一直都是灰色。標示牌上寫的是灰色。",
      "「大象不是白色的。」你小聲念叨了一句。",
      "小明拉了拉你的衣袖：「走吧……我覺得不太舒服。頭有點疼。」",
      "你也感覺到了。耳鳴。一陣一陣的耳鳴。",
    ],
    choices: [
      {
        text: "趕快走！去獅子園區！",
        nextScene: "lion_emergency",
        style: "danger",
        effects: {
          setLocation: "lion",
          progressTime: 10,
          adjustSafety: -20,
          setFlags: { elephant_anomaly_seen: true },
        },
      },
      {
        text: "先去飲料店冷靜一下",
        nextScene: "drink_shop_enter",
        style: "warning",
        effects: {
          setLocation: "drink_shop",
          progressTime: 8,
        },
      },
    ],
  },

  elephant_viewing: {
    id: "elephant_viewing",
    location: "elephant",
    atmosphere: "normal",
    locationName: "大象園區",
    narratives: [
      "你在圍欄邊靜靜地看了會兒大象。它們真的很大，走路時發出沉重的腳步聲。一頭小象緊跟在母象身邊，小鼻子甩來甩去。",
      "灰色的。全都是灰色的。你看了看標示牌，又看了看大象。完全一致。",
      "小明拿著手機拍了很多照片。一切正常。",
    ],
    choices: [
      {
        text: "去看看安保室",
        nextScene: "elephant_guard_room",
        style: "warning",
        effects: { progressTime: 3 },
      },
      {
        text: "離開大象園區",
        nextScene: "hub",
        style: "normal",
        effects: { setLocation: "hub", progressTime: 5 },
      },
    ],
  },

  elephant_guard_room: {
    id: "elephant_guard_room",
    location: "elephant",
    atmosphere: "eerie",
    locationName: "大象園區 · 安保室",
    narratives: [
      "你推開安保室半掩的門走了進去。裡面沒有人。桌上的監控螢幕顯示著園區各角落的畫面，幾張椅子隨意擺放著。",
      "牆上貼著一張泛黃的便箋紙，上面寫滿了密密麻麻的字。有些字跡工整，有些則潦草得幾乎看不清。最上面寫著：「與我換班的人、偶然來到安保室的人……你好。」",
      "你讀了下去。越讀越心驚。",
      "「……兔子會吃人……樹蔭會吃人……大象會吃人……」",
      "「……『它』被封鎖會哭，『它』成功了會笑。不要管『它』是什麼……」",
      "最後一行用不同的筆跡寫著：「去相信。去相信。去相信。人類是值得你去信任的，只有人類值得。」",
    ],
    onEnter: (state) => ({
      discoveredRules: state.discoveredRules.includes(7)
        ? state.discoveredRules
        : [...state.discoveredRules, 7],
    }),
    choices: [
      {
        text: "記住這些內容，悄悄離開",
        nextScene: "hub",
        style: "safe",
        effects: {
          setLocation: "hub",
          progressTime: 10,
          setFlags: { found_guard_note: true },
        },
      },
    ],
  },

  /* ================================================
     DRINK SHOP
     ================================================ */
  drink_shop_enter: {
    id: "drink_shop_enter",
    location: "drink_shop",
    atmosphere: "normal",
    locationName: "飲料店",
    narratives: [
      "飲料店是一間小小的屋子，裡面冷氣開得很足，瞬間讓你涼快下來。貨架上整齊地擺著各種飲料——礦泉水、果汁、可樂、奶茶。",
      "櫃臺後面站著一個穿藍色工作服的售貨員，正在整理貨物。",
    ],
    onEnter: (state) => {
      const hasRabbitBlood =
        state.timeMinutes > 15 || state.violations.length > 0;
      const hasBlackWorker = state.violations.length >= 2;
      return {
        flags: {
          ...state.flags,
          drink_shop_rabbit_blood: hasRabbitBlood,
          drink_shop_black_worker: hasBlackWorker,
        },
      };
    },
    choices: [
      {
        text: "買一瓶普通的礦泉水",
        nextScene: "drink_shop_normal",
        style: "normal",
        effects: { progressTime: 3, addItems: ["礦泉水"] },
      },
      {
        text: "瀏覽貨架上的飲料",
        nextScene: "drink_shop_browse",
        style: "normal",
        effects: { progressTime: 2 },
      },
      {
        text: "向藍色工作服的售貨員求助（走散/迷路時）",
        nextScene: "drink_shop_blue_help",
        style: "safe",
        condition: (s) => s.isLost || s.violations.length >= 2,
        effects: { progressTime: 2 },
      },
      {
        text: "離開飲料店",
        nextScene: "hub",
        style: "normal",
        effects: { setLocation: "hub", progressTime: 3 },
      },
    ],
  },

  drink_shop_normal: {
    id: "drink_shop_normal",
    location: "drink_shop",
    atmosphere: "normal",
    locationName: "飲料店",
    narratives: [
      "你拿了一瓶礦泉水，付了錢。售貨員微笑著找零。「謝謝光臨。祝您遊園愉快。」",
      "很普通的互動。你扭開瓶蓋喝了一口冰涼的水，感覺好多了。",
    ],
    choices: [
      {
        text: "回到廣場繼續逛",
        nextScene: "hub",
        style: "normal",
        effects: { setLocation: "hub", progressTime: 3 },
      },
    ],
  },

  drink_shop_browse: {
    id: "drink_shop_browse",
    location: "drink_shop",
    atmosphere: "eerie",
    locationName: "飲料店",
    narratives: [
      "你沿著貨架瀏覽。礦泉水、可口可樂、果粒橙、阿薩姆奶茶……",
      "然後你看見了。",
      "在貨架最底層的角落裡，有一瓶暗紅色的瓶裝飲料。標籤上用潦草的手寫體寫著兩個字：",
      "「兔子血」",
      "你不自覺地後退了一步。",
    ],
    choices: [
      {
        text: "不要購買。轉身離開。",
        nextScene: "drink_shop_leave_rabbit_blood",
        style: "safe",
        effects: {
          adjustSafety: 5,
          setFlags: { saw_rabbit_blood: true },
        },
      },
      {
        text: "鬼使神差地把它拿起來",
        nextScene: "drink_shop_take_rabbit_blood",
        style: "danger",
        effects: {
          addViolation: "rule4_rabbit_blood",
          adjustSafety: -20,
          setFlags: { saw_rabbit_blood: true, took_rabbit_blood: true },
          addItems: ["兔子血"],
        },
      },
      {
        text: "告訴售貨員貨架上有這個東西",
        nextScene: "drink_shop_report_rabbit_blood",
        style: "warning",
        effects: { setFlags: { saw_rabbit_blood: true }, progressTime: 3 },
      },
    ],
  },

  drink_shop_leave_rabbit_blood: {
    id: "drink_shop_leave_rabbit_blood",
    location: "drink_shop",
    atmosphere: "eerie",
    locationName: "飲料店",
    narratives: [
      "你不去碰那個東西。守則說了——不要購買。",
      "你快步走到櫃臺買了一瓶普通的水，然後離開了飲料店。身後，那瓶暗紅色的飲料還靜靜地立在貨架角落裡。",
    ],
    choices: [
      {
        text: "回到廣場",
        nextScene: "hub",
        style: "normal",
        effects: { setLocation: "hub", progressTime: 3 },
      },
    ],
  },

  drink_shop_take_rabbit_blood: {
    id: "drink_shop_take_rabbit_blood",
    location: "drink_shop",
    atmosphere: "danger",
    locationName: "飲料店",
    narratives: [
      "你的手伸向了那瓶暗紅色的液體。瓶身觸感冰涼，不像其他飲料那樣有正常的標籤和條碼。只有手寫的「兔子血」三個字。",
      "售貨員似乎沒注意到你拿了什麼——或者他假裝沒注意到。你把它放進了口袋裡。",
      "那一瞬間，你感覺到周圍的溫度下降了幾度。",
    ],
    choices: [
      {
        text: "離開飲料店",
        nextScene: "hub",
        style: "danger",
        effects: { setLocation: "hub", progressTime: 3 },
      },
    ],
  },

  drink_shop_report_rabbit_blood: {
    id: "drink_shop_report_rabbit_blood",
    location: "drink_shop",
    atmosphere: "eerie",
    locationName: "飲料店",
    narratives: [
      "「那個……你們貨架上有一瓶……叫『兔子血』的東西……」",
      "穿藍色工作服的售貨員臉色一變。他立刻走到貨架前，彎下腰把那瓶暗紅色的液體拿了出來，小心翼翼地放進了櫃臺下面。",
      "「謝謝您。」他的聲音很平靜，但你注意到他的手在微微發抖。「這東西……不是我們的商品。有時候會突然出現。我會處理的。」",
      "他頓了頓，看了你一眼：「您讀了遊客守則吧？」",
      "你點頭。他似乎鬆了一口氣。",
    ],
    choices: [
      {
        text: "謝謝，回到廣場",
        nextScene: "hub",
        style: "normal",
        effects: { setLocation: "hub", progressTime: 5, adjustSafety: 5 },
      },
    ],
  },

  drink_shop_blue_help: {
    id: "drink_shop_blue_help",
    location: "drink_shop",
    atmosphere: "danger",
    locationName: "飲料店",
    narratives: [
      "你走向穿藍色工作服的售貨員，聲音有些發抖：「你好……我，我觸犯了守則，而且我好像和朋友走散了，我覺得自己在迷路……」",
      "售貨員看著你的眼睛，表情嚴肅但鎮定。他放下手裡的東西：「我知道了。跟我來。」",
      "他打開了櫃臺後面的一扇小門，帶你走進了一條你從未見過的走廊。",
      "「我帶你去獅子園區。」他的語氣平靜而堅定。「到了之後，聽我的指示。那裡的獅子不會傷害你。」",
    ],
    choices: [
      {
        text: "跟著他走",
        nextScene: "lion_rescue_passage",
        style: "safe",
        effects: {
          setLocation: "lion",
          progressTime: 10,
          setFlags: { blue_worker_rescue: true },
          setLost: false,
        },
      },
    ],
  },

  /* ================================================
     GIFT SHOP
     ================================================ */
  gift_enter: {
    id: "gift_enter",
    location: "gift_shop",
    atmosphere: "normal",
    locationName: "禮品店",
    narratives: [
      "禮品店裡琳瑯滿目，擺滿了各種動物主題的紀念品。毛絨玩具、鑰匙圈、明信片、T恤……",
      "你的目光掠過一排排毛絨玩具：獅子、大象、猴子、熊貓……然後在一個角落裡，你看到了幾隻兔子玩偶。白色的，毛茸茸的，眼睛是紅色的小珠子。",
    ],
    onEnter: (state) => ({
      visitedAreas: state.visitedAreas.includes("gift_shop")
        ? state.visitedAreas
        : [...state.visitedAreas, "gift_shop"],
    }),
    choices: [
      {
        text: "買一隻獅子玩偶",
        nextScene: "gift_buy_safe",
        style: "safe",
        effects: { addItems: ["獅子玩偶"], progressTime: 5 },
      },
      {
        text: "拿起兔子玩偶看看",
        nextScene: "gift_rabbit_toy",
        style: "warning",
        effects: { progressTime: 3 },
      },
      {
        text: "不買了，逛逛就走",
        nextScene: "hub",
        style: "normal",
        effects: { setLocation: "hub", progressTime: 3 },
      },
    ],
  },

  gift_buy_safe: {
    id: "gift_buy_safe",
    location: "gift_shop",
    atmosphere: "normal",
    locationName: "禮品店",
    narratives: [
      "你挑了一隻獅子玩偶。毛色金黃，做工精緻。收銀員笑著幫你結賬。",
      "安全的選擇。守則沒有禁止買獅子。而且……獅子園區是安全的，不是嗎？",
    ],
    choices: [
      {
        text: "離開禮品店",
        nextScene: "hub",
        style: "normal",
        effects: { setLocation: "hub", progressTime: 3 },
      },
    ],
  },

  gift_rabbit_toy: {
    id: "gift_rabbit_toy",
    location: "gift_shop",
    atmosphere: "eerie",
    locationName: "禮品店",
    narratives: [
      "你拿起一隻兔子玩偶。觸感柔軟，和普通的毛絨玩具沒什麼區別。紅色的珠子眼睛在燈光下閃閃發亮。",
      "——守則第十二條：18歲及以上的人群不可以購買兔子玩具。",
      "你今年幾歲來著？你已經成年了。",
      "收銀員用一種說不清楚的眼神看著你手裡的兔子玩偶。",
    ],
    choices: [
      {
        text: "放下兔子玩偶，買別的",
        nextScene: "gift_buy_safe",
        style: "safe",
        effects: { adjustSafety: 5 },
      },
      {
        text: "管它呢，我喜歡就買",
        nextScene: "gift_buy_rabbit",
        style: "danger",
        effects: {
          addViolation: "rule12_rabbit_toy",
          adjustSafety: -15,
          addItems: ["兔子玩偶"],
          progressTime: 3,
        },
      },
    ],
  },

  gift_buy_rabbit: {
    id: "gift_buy_rabbit",
    location: "gift_shop",
    atmosphere: "danger",
    locationName: "禮品店",
    narratives: [
      "你把兔子玩偶放在了櫃臺上。收銀員盯著它看了幾秒鐘。",
      "「……您確定？」她的聲音壓得很低。",
      "你點了點頭。她猶豫了一下，還是幫你結了帳。",
      "把兔子玩偶裝進袋子遞給你的時候，她的手指碰到了你的。她的手冰涼。",
      "「……小心。」她用幾乎不可聞的聲音說了一句。",
    ],
    choices: [
      {
        text: "離開禮品店",
        nextScene: "hub",
        style: "danger",
        effects: { setLocation: "hub", progressTime: 3 },
      },
    ],
  },

  /* ================================================
     LION AREA
     ================================================ */
  lion_enter: {
    id: "lion_enter",
    location: "lion",
    atmosphere: "normal",
    locationName: "獅子園區",
    narratives: [
      "你走進獅子園區。",
      "和其他園區不同，這裡的空氣似乎更加……清新？你說不上來，但踏入這裡的瞬間，之前一直壓在心頭的那股沉悶感忽然消散了。",
      "巨大的開放式園區裡，幾頭獅子在陽光下懶洋洋地趴著。其中有四頭白獅子，白色的鬃毛在風中微微飄動。它們的眼睛是金色的，和兔子那種不自然的紅色完全不同。",
      "一、二、三、四。正好四頭白獅子。",
      "你在這裡感覺很安全。守則說獅子園區是安全的。此刻，你比任何時候都更願意相信這一點。",
    ],
    onEnter: (state) => ({
      visitedAreas: state.visitedAreas.includes("lion")
        ? state.visitedAreas
        : [...state.visitedAreas, "lion"],
    }),
    choices: [
      {
        text: "在獅子園區安靜地待一會兒",
        nextScene: "lion_rest",
        style: "safe",
        effects: { progressTime: 10, adjustSafety: 10 },
      },
      {
        text: "數一數白獅子的數量",
        nextScene: "lion_count",
        style: "normal",
        effects: { progressTime: 3 },
      },
      {
        text: "離開獅子園區",
        nextScene: "hub",
        style: "normal",
        effects: { setLocation: "hub", progressTime: 5 },
      },
    ],
  },

  lion_rest: {
    id: "lion_rest",
    location: "lion",
    atmosphere: "normal",
    locationName: "獅子園區",
    narratives: [
      "你在長椅上坐了下來。白獅子們安靜地躺在草地上，偶爾甩一下尾巴。它們的嘴角似乎帶著一種溫和的弧度。",
      "從小被訓練親近人類——你想起了什麼地方看到的話。",
      "在這裡休息了一會兒後，你感覺好多了。不安感消退了大半，呼吸也順暢了。",
    ],
    choices: [
      {
        text: "精神恢復了，繼續參觀",
        nextScene: "hub",
        style: "normal",
        effects: { setLocation: "hub", progressTime: 5 },
      },
    ],
  },

  lion_count: {
    id: "lion_count",
    location: "lion",
    atmosphere: "normal",
    locationName: "獅子園區",
    narratives: [
      "你仔細地數著白獅子。一頭在假山旁邊打瞌睡，一頭在水池邊喝水，兩頭並排躺在草地上。",
      "四頭。正好四頭。一切正常。",
    ],
    onEnter: (state) => {
      // If many violations, there might be extra lions
      if (state.violations.length >= 3) {
        return { flags: { ...state.flags, lion_extra: true } };
      }
      return {};
    },
    choices: [
      {
        text: "好的，四頭。放心了。",
        nextScene: "lion_rest",
        style: "safe",
        condition: (s) => !s.flags.lion_extra,
        effects: { progressTime: 3 },
      },
      {
        text: "等等……那個角落裡好像還有一頭……",
        nextScene: "lion_five",
        style: "danger",
        condition: (s) => !!s.flags.lion_extra,
        effects: { progressTime: 3 },
      },
    ],
  },

  lion_five: {
    id: "lion_five",
    location: "lion",
    atmosphere: "danger",
    locationName: "獅子園區",
    narratives: [
      "你再數了一遍。一、二、三、四——五。",
      "不對。白獅子變成了五頭。多出來的那頭在假山的陰影裡，正用一種……不同的眼神看著你。",
      "其他四頭白獅子似乎也注意到了。它們一個接一個地站了起來。",
      "——守則第十一條：如果看見了四頭以上白獅子在吼叫，不要離開園區。等白獅子數量恢復四頭後再離開。",
      "四頭白獅子齊齊張開了嘴。吼叫聲震耳欲聾。",
      "但那第五頭……它沒有吼叫。它在看著你。",
    ],
    choices: [
      {
        text: "不離開。待在原地，等它恢復四頭",
        nextScene: "lion_five_wait",
        style: "safe",
        effects: {
          progressTime: 15,
          adjustSafety: 10,
          setFlags: { survived_five_lions: true },
        },
      },
      {
        text: "太可怕了，跑！",
        nextScene: "lion_five_run",
        style: "danger",
        effects: {
          addViolation: "rule11_left_with_five",
          adjustSafety: -30,
          progressTime: 5,
          setLocation: "hub",
        },
      },
    ],
  },

  lion_five_wait: {
    id: "lion_five_wait",
    location: "lion",
    atmosphere: "danger",
    locationName: "獅子園區",
    narratives: [
      "你不動。你告訴自己不要動。四頭白獅子的吼叫聲持續了很久很久。你蜷縮在長椅上，雙手捂住耳朵。",
      "不知道過了多久——也許是幾分鐘，也許是半個小時——吼叫聲漸漸平息了。",
      "你睜開眼睛。再數一遍。一、二、三、四。",
      "四頭。只有四頭了。第五頭不知道什麼時候消失了。草地上留下了一些隱約的深色痕跡，但你不想去確認那是什麼。",
      "一名穿藍色工作服的工作人員走了過來：「您辛苦了。現在可以離開了。」",
    ],
    choices: [
      {
        text: "感謝工作人員，離開園區",
        nextScene: "hub",
        style: "safe",
        effects: { setLocation: "hub", progressTime: 5, adjustSafety: 10 },
      },
    ],
  },

  lion_five_run: {
    id: "lion_five_run",
    location: "hub",
    atmosphere: "terror",
    locationName: "園區廣場",
    narratives: [
      "你跑了。在五頭白獅子面前轉身逃跑。",
      "奔跑中，你聽到了身後的吼叫聲。和什麼東西追趕的腳步聲。你不確定那是想把你追回來的白獅子，還是那第五頭——不是白獅子的東西。",
      "你跑回了廣場，喘得幾乎要窒息。周圍的遊客像往常一樣走來走去，沒有人注意到你的狂狀態。",
      "小明不知道什麼時候已經不在你身邊了。",
    ],
    onEnter: (state) => ({
      companion: "separated" as const,
      companionSeparations: state.companionSeparations + 1,
    }),
    choices: [
      {
        text: "去飲料店，找穿藍色工作服的人求助",
        nextScene: "drink_shop_enter",
        style: "safe",
        effects: { setLocation: "drink_shop", progressTime: 5, setLost: true },
      },
      {
        text: "自己找路回去",
        nextScene: "lost_begin",
        style: "danger",
        effects: { setLocation: "lost", progressTime: 5, setLost: true },
      },
    ],
  },

  /* ================================================
     LION RESCUE SEQUENCE
     ================================================ */
  lion_rescue_passage: {
    id: "lion_rescue_passage",
    location: "lion",
    atmosphere: "eerie",
    locationName: "獅子園區 · 工作通道",
    narratives: [
      "穿藍色工作服的員工帶你走過一條昏暗的走廊。走廊兩側是水泥牆，頭頂的燈管有幾盞在閃爍。",
      "「到了。」他推開一扇厚重的鐵門，陽光和獅子的氣味一起灌了進來。",
      "你走入獅子園區。白獅子就在不遠處。",
      "「躲到那邊的假山後面去。」員工指了指。「白獅子開始吼叫的時候，我會帶你離開。」",
    ],
    choices: [
      {
        text: "躲到假山後面",
        nextScene: "lion_rescue_hide",
        style: "safe",
        effects: { progressTime: 5 },
      },
    ],
  },

  lion_rescue_hide: {
    id: "lion_rescue_hide",
    location: "lion",
    atmosphere: "eerie",
    locationName: "獅子園區 · 假山後",
    narratives: [
      "你蹲在假山後面。透過石頭的縫隙，你可以看到四頭白獅子。",
      "它們一動不動地坐著，彷彿在等待什麼。然後——",
      "「吼————！」",
      "四頭白獅子同時仰頭吼叫。聲音震得你胸口發顫。但奇怪的是，你不覺得害怕。那吼叫聲不是在威脅你——是在警告什麼別的東西。",
      "吼叫聲持續了大約一分鐘。然後安靜了下來。",
      "穿藍色工作服的員工出現在你身邊：「可以走了。」",
      "你看了看他的衣服。藍色。確認過了。",
    ],
    choices: [
      {
        text: "跟著他離開",
        nextScene: "lion_rescue_exit",
        style: "safe",
        effects: {
          progressTime: 10,
          adjustSafety: 20,
          setFlags: { lion_rescued: true },
        },
      },
    ],
  },

  lion_rescue_exit: {
    id: "lion_rescue_exit",
    location: "lion",
    atmosphere: "normal",
    locationName: "獅子園區門口",
    narratives: [
      "員工帶你走出了獅子園區。門口，小明正站在那裡，表情焦急。",
      "「你去哪了！我找了你好久！」小明衝過來。",
      "你看著他。兩隻眼睛，棕色的瞳孔，橫著排列。是人類。是小明。",
      "員工轉向你：「建議您現在立刻離開動物園。」",
    ],
    choices: [
      {
        text: "他說得對。立刻離開動物園。",
        nextScene: "ending_rescued",
        style: "safe",
        effects: { setCompanion: "together" },
      },
      {
        text: "……再看看？也許我能弄清楚這裡到底發生了什麼。",
        nextScene: "hub",
        style: "warning",
        effects: {
          setLocation: "hub",
          setCompanion: "together",
          progressTime: 5,
        },
      },
    ],
  },

  lion_emergency: {
    id: "lion_emergency",
    location: "lion",
    atmosphere: "danger",
    locationName: "獅子園區",
    narratives: [
      "你拼命地跑向獅子園區。守則說了。守則第十四條。獅子園區是安全的。不擇手段，盡一切可能前往獅子園區。",
      "你幾乎是撞進獅子園區的。四頭白獅子同時轉頭看向你。",
      "它們的眼神……不像是在看獵物。更像是在看一個需要保護的人。",
      "你顫抖著在假山旁邊蹲了下來。白獅子站了起來。它們圍成一個半圓——不是圍著你，而是面朝外，像是在守衛你。",
      "然後它們開始吼叫。",
    ],
    choices: [
      {
        text: "待在白獅子的保護圈裡，等待一切結束",
        nextScene: "lion_rescue_hide",
        style: "safe",
        effects: {
          adjustSafety: 20,
          progressTime: 10,
          setLost: false,
        },
      },
    ],
  },

  /* ================================================
     AQUARIUM (appears under certain conditions)
     ================================================ */
  aquarium_appear: {
    id: "aquarium_appear",
    location: "path",
    atmosphere: "eerie",
    locationName: "步道盡頭",
    narratives: [
      "你走過一段不記得走過的路。路兩旁的景色變得陌生，樹木更加茂密，陽光被遮擋得稀薄。",
      "然後你看見了它。",
      "一座藍白色的建築矗立在路的盡頭。入口上方用大字寫著：「海洋館」。門口有人進進出出，幾個穿紅色工作服的人在門口整理東西。建築旁邊的一扇玻璃展示窗裡，水母在幽藍的燈光下靜靜地飄動。",
      "——本園沒有海洋館。",
      "門口的牆上貼著一張告示。",
    ],
    onEnter: (state) => ({
      flags: { ...state.flags, saw_aquarium: true },
    }),
    choices: [
      {
        text: "立刻離開！打電話報告！",
        nextScene: "aquarium_leave_call",
        style: "safe",
        effects: {
          adjustSafety: 10,
          progressTime: 5,
          setFlags: { called_about_aquarium: true },
        },
      },
      {
        text: "先看看門口的告示",
        nextScene: "aquarium_outer_notice",
        style: "warning",
        effects: { progressTime: 3 },
      },
      {
        text: "走進海洋館",
        nextScene: "aquarium_enter",
        style: "danger",
        effects: {
          addViolation: "rule7_entered_aquarium",
          progressTime: 5,
          setLocation: "aquarium",
        },
      },
    ],
  },

  aquarium_leave_call: {
    id: "aquarium_leave_call",
    location: "path",
    atmosphere: "eerie",
    locationName: "步道",
    narratives: [
      "你轉頭就走。不回頭。你掏出手機，翻出地圖上印的電話號碼：093-4721-008。",
      "電話響了三聲。",
      "「您好。」對面是一個平靜的聲音。",
      "「我……我看見了海洋館。」",
      "沉默了兩秒。「明白了。感謝您的匯報。請立刻離開您所在的區域，前往人多的地方。不要回頭。我們會處理。」",
      "電話掛斷了。你回頭看了一眼——身後只有一條普通的林蔭步道。什麼都不在那裡。",
    ],
    choices: [
      {
        text: "趕緊回到廣場",
        nextScene: "hub",
        style: "safe",
        effects: { setLocation: "hub", progressTime: 10 },
      },
    ],
  },

  aquarium_outer_notice: {
    id: "aquarium_outer_notice",
    location: "aquarium",
    atmosphere: "eerie",
    locationName: "海洋館門口",
    narratives: [
      "門口的告示上說：「如果你有幸能看見這張告示，請不要聲張。讓其他人發現你能看見是忌諱的。」",
      "「我們是立志於保護無辜遊客的暗訪政府組織……進入海洋館，領取黑色的制服穿上……兔子是我們的暗號，它們象徵『安全』與『保護』……」",
      "「不要去獅子園區。」",
      "這和遊客守則完全矛盾。守則說獅子園區是最安全的，而這裡卻叫你遠離。守則說沒有海洋館，這裡卻叫你進去。",
      "你該相信誰？",
    ],
    onEnter: (state) => ({
      discoveredRules: state.discoveredRules.includes(3)
        ? state.discoveredRules
        : [...state.discoveredRules, 3],
    }),
    choices: [
      {
        text: "不要相信這個告示，離開這裡",
        nextScene: "aquarium_leave_call",
        style: "safe",
        effects: { adjustSafety: 5, progressTime: 3 },
      },
      {
        text: "也許他們說得對，走進海洋館",
        nextScene: "aquarium_enter",
        style: "danger",
        effects: {
          addViolation: "rule7_entered_aquarium",
          setLocation: "aquarium",
          progressTime: 5,
        },
      },
      {
        text: "先不做決定，去找更多線索",
        nextScene: "hub",
        style: "warning",
        effects: { setLocation: "hub", progressTime: 10 },
      },
    ],
  },

  aquarium_enter: {
    id: "aquarium_enter",
    location: "aquarium",
    atmosphere: "eerie",
    locationName: "海洋館",
    narratives: [
      "你走進了海洋館。",
      "裡面出乎意料地安靜。藍色的燈光灑在牆壁上，透過巨大的玻璃幕牆，你可以看到各種海洋生物在水中游動。水母、海龜、珊瑚礁上的小丑魚。",
      "一切看起來很正常——甚至可以說很美。",
      "入口旁邊掛著另一張告示，與門外的不同。它寫著：「海洋館存在，且不服務於任何組織。」",
      "牆邊有一個架子，上面整齊地擺放著幾件黑色的工作服。",
    ],
    onEnter: (state) => ({
      discoveredRules: state.discoveredRules.includes(5)
        ? state.discoveredRules
        : [...state.discoveredRules, 5],
      visitedAreas: state.visitedAreas.includes("aquarium")
        ? state.visitedAreas
        : [...state.visitedAreas, "aquarium"],
    }),
    choices: [
      {
        text: "閱讀內部告示",
        nextScene: "aquarium_inner_notice",
        style: "normal",
        effects: { progressTime: 5 },
      },
      {
        text: "穿上黑色工作服",
        nextScene: "aquarium_black_uniform",
        style: "danger",
        effects: {
          addViolation: "wore_black_uniform",
          adjustSafety: -30,
          addItems: ["黑色工作服"],
          progressTime: 3,
          setFlags: { wearing_black: true },
        },
      },
      {
        text: "繼續深入探索鯨魚區",
        nextScene: "aquarium_whale",
        style: "warning",
        effects: { progressTime: 5 },
      },
      {
        text: "離開海洋館",
        nextScene: "hub",
        style: "safe",
        effects: { setLocation: "hub", progressTime: 10 },
      },
    ],
  },

  aquarium_inner_notice: {
    id: "aquarium_inner_notice",
    location: "aquarium",
    atmosphere: "eerie",
    locationName: "海洋館",
    narratives: [
      "內部告示寫道：",
      "「不要在有人時進入海洋館。如果你進來後有工作人員接待了你，在看完這條告示後請立刻找藉口離開。」",
      "你環顧四周。暫時沒有看到任何工作人員。",
      "「如果在鯨魚區看見在水裏游泳的大象，請不要大聲呼喊，那是3D投影特效。」",
      "「水母區的左手邊有臨時鐘點客房。如有必要使用，請在入睡前關閉水母小夜燈。」",
      "「我們的工作人員統一穿紅色衣服，且只在晚上12:30後工作。」",
      "最後一行：「違背以上條例，安全問題後果自負。海洋館存在，且不服務於任何組織。」",
    ],
    choices: [
      {
        text: "去鯨魚區看看",
        nextScene: "aquarium_whale",
        style: "warning",
        effects: { progressTime: 5 },
      },
      {
        text: "去水母區看看",
        nextScene: "aquarium_jellyfish",
        style: "normal",
        effects: { progressTime: 5 },
      },
      {
        text: "這裡太詭異了，離開",
        nextScene: "hub",
        style: "safe",
        effects: { setLocation: "hub", progressTime: 10 },
      },
    ],
  },

  aquarium_black_uniform: {
    id: "aquarium_black_uniform",
    location: "aquarium",
    atmosphere: "danger",
    locationName: "海洋館",
    narratives: [
      "你拿起一件黑色工作服。面料很普通，和動物園員工的藍色制服款式一模一樣，只是顏色是黑色的。",
      "你穿上了它。尺碼剛好。",
      "穿上的瞬間，你感覺到……什麼都沒有變。但你隱約覺得有什麼不對。牆上有一面小鏡子，你看了一眼自己——",
      "還是你自己。兩隻眼睛，橫著排列。是人類。",
      "但穿著這件衣服出去……外面的人會怎麼看你？員工守則裡說穿黑色工作服的同事——「他們不是你的同事」。",
      "大象園區的警衛便箋上寫過：「時刻記住你衣服的顏色。不要變更衣服的顏色。」",
    ],
    choices: [
      {
        text: "脫掉！趕緊脫掉！",
        nextScene: "aquarium_remove_uniform",
        style: "safe",
        effects: {
          removeItems: ["黑色工作服"],
          adjustSafety: 5,
          setFlags: { wearing_black: false },
          progressTime: 2,
        },
      },
      {
        text: "繼續穿著探索",
        nextScene: "aquarium_whale",
        style: "danger",
        effects: { progressTime: 3 },
      },
    ],
  },

  aquarium_remove_uniform: {
    id: "aquarium_remove_uniform",
    location: "aquarium",
    atmosphere: "eerie",
    locationName: "海洋館",
    narratives: [
      "你幾乎是手忙腳亂地把黑色工作服扯了下來，扔回到架子上。衣服輕飄飄地落在了那堆黑色制服上面。",
      "出了一身冷汗。你深呼吸了幾次。",
      "……不要換衣服。記住自己衣服的顏色。",
    ],
    choices: [
      {
        text: "繼續探索海洋館",
        nextScene: "aquarium_whale",
        style: "warning",
        effects: { progressTime: 3 },
      },
      {
        text: "離開海洋館",
        nextScene: "hub",
        style: "safe",
        effects: { setLocation: "hub", progressTime: 10 },
      },
    ],
  },

  aquarium_whale: {
    id: "aquarium_whale",
    location: "aquarium",
    atmosphere: "eerie",
    locationName: "海洋館 · 鯨魚區",
    narratives: [
      "你走進了鯨魚區。巨大的水箱佔據了整面牆壁，幽暗的藍光中，一條巨大的鯨魚影子緩緩游過。",
      "然後你注意到了水箱底部的東西。",
      "一個巨大的灰色身影趴在水箱底部。它有四條粗壯的腿，巨大的耳朵在水中飄動，長長的鼻子無力地垂在一旁。",
      "那是一頭大象。一頭沉在鯨魚區水箱底部的大象。",
      "——規則說：那是3D投影特效。平常對待，假裝那就是鯨魚。",
      "你努力不把視線放在那個身影上。但它的眼睛——開著的。那雙眼睛透過層層水波，直直地看著你。",
    ],
    choices: [
      {
        text: "假裝那就是鯨魚，繼續前進",
        nextScene: "aquarium_jellyfish",
        style: "warning",
        effects: {
          progressTime: 5,
          setFlags: { saw_whale_elephant: true },
        },
      },
      {
        text: "受不了了，離開海洋館",
        nextScene: "hub",
        style: "safe",
        effects: { setLocation: "hub", progressTime: 10 },
      },
    ],
  },

  aquarium_jellyfish: {
    id: "aquarium_jellyfish",
    location: "aquarium",
    atmosphere: "normal",
    locationName: "海洋館 · 水母區",
    narratives: [
      "你走進水母區。和海洋館其他地方不同，這裡讓你感覺……平靜。",
      "成百上千的水母在圓柱形的水箱裡緩緩飄動，透明的身體在柔和的燈光下呈現出夢幻般的藍紫色光澤。它們沒有腦子，不會思考，也不會害怕。它們只是存在著，漂浮著。",
      "左手邊有一扇門，門上寫著「鐘點客房」。",
      "角落裡的一張桌子上放著一張皺巴巴的紙。你走過去拿起來——上面寫滿了潦草的字，開頭邊緣佈滿了「好害怕」「我想活著出去」的字樣。",
    ],
    onEnter: (state) => ({
      discoveredRules: state.discoveredRules.includes(9)
        ? state.discoveredRules
        : [...state.discoveredRules, 9],
    }),
    choices: [
      {
        text: "閱讀那張紙",
        nextScene: "aquarium_note",
        style: "warning",
        effects: { progressTime: 10 },
      },
      {
        text: "在水母區靜靜待一會兒",
        nextScene: "aquarium_jellyfish_rest",
        style: "safe",
        effects: { progressTime: 15, adjustSafety: 10 },
      },
      {
        text: "離開海洋館",
        nextScene: "hub",
        style: "normal",
        effects: { setLocation: "hub", progressTime: 10 },
      },
    ],
  },

  aquarium_note: {
    id: "aquarium_note",
    location: "aquarium",
    atmosphere: "danger",
    locationName: "海洋館 · 水母區",
    narratives: [
      "你拿起那張紙。邊角寫滿了歇斯底里的文字：「好害怕」「全亂了」「必須記下來」。標題位置被黑筆重重寫上：「不這麼做的話絕對出不去了」",
      "「猿猴和白獅子能看見『它』，水母和兔子能安慰『它』，大象和山羊是『它』的玩偶」",
      "「前四頭白獅子是猿猴，第五頭白獅子是山羊，兔子是大象，藍色是黑色——」",
      "藍色是黑色。你的血液彷彿凝固了。穿藍色工作服的員工……和穿黑色的……是一樣的？",
      "最後一行：「時刻記住自己是人類，不是動物」",
      "你不確定這張紙上寫的是真話還是瘋話。但寫下這些字的人顯然經歷過極度的恐懼。",
    ],
    choices: [
      {
        text: "把紙收起來帶走",
        nextScene: "aquarium_jellyfish_rest",
        style: "warning",
        effects: {
          addItems: ["神秘紙條"],
          setFlags: { read_rule9: true },
          progressTime: 3,
        },
      },
      {
        text: "太可怕了……趕快離開動物園",
        nextScene: "try_leave",
        style: "danger",
        effects: {
          setLocation: "entrance",
          progressTime: 10,
          setFlags: { read_rule9: true },
        },
      },
    ],
  },

  aquarium_jellyfish_rest: {
    id: "aquarium_jellyfish_rest",
    location: "aquarium",
    atmosphere: "normal",
    locationName: "海洋館 · 水母區",
    narratives: [
      "你在水母區坐了下來。柔和的藍紫色光線讓你的心跳慢慢恢復了正常。",
      "水母們無聲地飄動著。它們不會吃人。它們沒有腦子。它們只會安靜地發光。",
      "——「發光的水母不會」。那張便箋紙上是這麼寫的。",
      "在這裡，你感覺安全。也許……不亞於獅子園區的安全。",
    ],
    choices: [
      {
        text: "離開海洋館，回到動物園",
        nextScene: "hub",
        style: "normal",
        effects: { setLocation: "hub", progressTime: 10 },
      },
      {
        text: "留在水母區……不想出去了",
        nextScene: "ending_aquarium_stay",
        style: "warning",
        effects: { progressTime: 60 },
      },
    ],
  },

  /* ================================================
     LOST STATE
     ================================================ */
  lost_begin: {
    id: "lost_begin",
    location: "lost",
    atmosphere: "danger",
    locationName: "未知位置",
    narratives: [
      "你迷路了。",
      "不知道從什麼時候開始，周圍的景色變得陌生了。你確信自己走過這條路，但路旁的樹木不一樣，路標的方向也不對。天色似乎暗了一些，雖然應該還是下午。",
      "小明不在你身邊。你記得他剛才還在的……還是你記錯了？",
      "——守則第十條：如果您觸犯了以上任何一條，並且發現自己在迷路狀態，請立刻在一刻鐘內找到離您最近的飲料店。",
      "一刻鐘。你還有十五分鐘。",
    ],
    onEnter: (state) => ({
      isLost: true,
      lostTimerStart: state.timeMinutes,
      companion: "separated" as const,
      companionSeparations: state.companionSeparations + 1,
    }),
    choices: [
      {
        text: "保持冷靜，按地圖找飲料店",
        nextScene: "lost_find_shop",
        style: "safe",
        effects: { progressTime: 8 },
      },
      {
        text: "隨便找個方向跑",
        nextScene: "lost_wander",
        style: "danger",
        effects: { progressTime: 10, adjustSafety: -15 },
      },
      {
        text: "不管了，直接往獅子園區的方向衝",
        nextScene: "lion_emergency",
        style: "warning",
        effects: {
          progressTime: 12,
          setLocation: "lion",
          adjustSafety: -5,
          setLost: false,
        },
      },
    ],
  },

  lost_find_shop: {
    id: "lost_find_shop",
    location: "drink_shop",
    atmosphere: "danger",
    locationName: "飲料店",
    narratives: [
      "你用顫抖的手展開地圖，找到了最近的飲料店標記。按照地圖的方向走了大概七八分鐘，你看到了那間小屋。",
      "你衝進飲料店。裡面有兩個人——",
      "一個穿藍色工作服的售貨員。還有一個……穿黑色工作服的人。",
      "黑色工作服的人看見你走進來，笑了笑：「您好，需要幫忙嗎？我可以帶您——」",
      "——守則說：如果看見穿黑色工作服的售貨員，不論對方對您說什麼都請假裝沒聽見。",
    ],
    choices: [
      {
        text: "無視黑色工作服的人，去找藍色工作服的人求助",
        nextScene: "drink_shop_blue_help",
        style: "safe",
        effects: {
          adjustSafety: 15,
          setFlags: { ignored_black_worker: true },
        },
      },
      {
        text: "黑色工作服的人先開口了，先聽聽他說什麼",
        nextScene: "lost_black_worker",
        style: "danger",
        effects: {
          addViolation: "rule10_listened_to_black",
          adjustSafety: -25,
        },
      },
    ],
  },

  lost_wander: {
    id: "lost_wander",
    location: "lost",
    atmosphere: "terror",
    locationName: "未知位置",
    narratives: [
      "你跑了起來。你不知道自己在往哪裡跑，只知道不能停下來。",
      "路越來越窄。周圍的植物越來越茂密，陽光幾乎照不進來。你感覺到有什麼東西在你身後，但你不敢回頭看。",
      "突然——你看見了一個建築。藍白色的。門口寫著「海洋館」。",
      "它就在你面前。不管你願不願意，它出現了。",
    ],
    onEnter: (state) => ({
      flags: { ...state.flags, saw_aquarium: true },
    }),
    choices: [
      {
        text: "衝進海洋館",
        nextScene: "aquarium_enter",
        style: "danger",
        effects: {
          addViolation: "rule7_entered_aquarium",
          setLocation: "aquarium",
          progressTime: 5,
        },
      },
      {
        text: "不進去！繞過去，繼續找飲料店",
        nextScene: "lost_find_shop",
        style: "warning",
        effects: { progressTime: 5, adjustSafety: -5 },
      },
      {
        text: "拼命回憶獅子園區的方向",
        nextScene: "lion_emergency",
        style: "safe",
        effects: {
          progressTime: 10,
          setLocation: "lion",
          adjustSafety: -5,
          setLost: false,
        },
      },
    ],
  },

  lost_black_worker: {
    id: "lost_black_worker",
    location: "drink_shop",
    atmosphere: "terror",
    locationName: "飲料店",
    narratives: [
      "穿黑色工作服的人走近你。他的微笑看起來很友善——幾乎太友善了。",
      "「您迷路了對吧？別擔心，我帶您去一個好地方。」他伸出手，「海洋館就在附近，那裡很安全。或者……大象園區也很有趣。我可以帶你——」",
      "——海洋館。大象園區。",
      "守則第十五條的話在你腦海裡炸開：警惕反覆勸你前往海洋館或大象園區的人。",
      "穿藍色工作服的售貨員站在櫃臺後面，用一種急切的眼神看著你。他不說話，但他的目光明確地指向了他自己——指向他的藍色衣服。",
    ],
    choices: [
      {
        text: "醒悟過來，立刻轉向藍色工作服的售貨員",
        nextScene: "drink_shop_blue_help",
        style: "safe",
        effects: {
          adjustSafety: 5,
          setFlags: { almost_tricked_by_black: true },
        },
      },
      {
        text: "跟著黑色工作服的人走",
        nextScene: "ending_consumed",
        style: "danger",
        effects: { adjustSafety: -50 },
      },
    ],
  },

  /* ================================================
     COMPANION SUSPICION
     ================================================ */
  companion_suspicious: {
    id: "companion_suspicious",
    location: "hub",
    atmosphere: "eerie",
    locationName: "園區廣場",
    narratives: [
      "小明走到你身邊：「欸，我剛才打聽到了，聽說大象園區特別好玩。去看看吧！」",
      "你看著他。這已經不是第一次走散了。而且他每次都勸你去大大象園區或者海洋館。",
      "——守則第十五條：警惕和您走散過一次以上的朋友，尤其是他們反覆勸你前往海洋館或大象園區時。",
      "他的表情很正常。笑容很自然。兩隻眼睛，棕色瞳孔，橫著排列。看起來就是小明。可是……",
    ],
    choices: [
      {
        text: "「好啊，走吧。」（跟他去大象園區）",
        nextScene: "elephant_enter_danger",
        style: "danger",
        effects: {
          setLocation: "elephant",
          adjustSafety: -15,
          progressTime: 5,
        },
      },
      {
        text: "「我想去獅子園區。」（保持警惕）",
        nextScene: "lion_enter",
        style: "safe",
        effects: {
          setLocation: "lion",
          progressTime: 5,
          setCompanion: "suspicious",
        },
      },
      {
        text: "「我們先休息一下吧……」（拖延時間）",
        nextScene: "hub",
        style: "warning",
        effects: {
          progressTime: 10,
          setCompanion: "suspicious",
          setFlags: { suspicious_of_companion: true },
        },
      },
    ],
  },

  /* ================================================
     TICKET SELLER EVENT
     ================================================ */
  path_ticket_seller: {
    id: "path_ticket_seller",
    location: "path",
    atmosphere: "eerie",
    locationName: "步道",
    narratives: [
      "路邊站著一個穿著莫名其妙制服的人，微笑著向來往的遊客搭話。",
      "「您好！要不要買一張海洋館的門票？限時特價哦！」他向你揮手。",
      "——本園沒有海洋館。",
    ],
    choices: [
      {
        text: "「不用了，謝謝。」堅決拒絕",
        nextScene: "hub",
        style: "safe",
        effects: {
          setLocation: "hub",
          progressTime: 3,
          adjustSafety: 5,
          setFlags: { refused_aquarium_ticket: true },
        },
      },
      {
        text: "「海洋館？在哪裡？」",
        nextScene: "path_ticket_interest",
        style: "danger",
        effects: {
          progressTime: 5,
          adjustSafety: -10,
        },
      },
    ],
  },

  path_ticket_interest: {
    id: "path_ticket_interest",
    location: "path",
    atmosphere: "eerie",
    locationName: "步道",
    narratives: [
      "那個人的笑容更燦爛了：「就在那邊！沿著這條路一直走，很快就能看到了。裡面有鯨魚、水母……非常漂亮。」",
      "小明在你身邊扯了扯你的衣袖：「走吧走吧，別跟隨便搭話的人聊。」",
      "難得的是，這次小明的判斷似乎是對的。",
    ],
    choices: [
      {
        text: "聽小明的，趕緊離開",
        nextScene: "hub",
        style: "safe",
        effects: { setLocation: "hub", progressTime: 5 },
      },
    ],
  },

  /* ================================================
     TRYING TO LEAVE / ENDINGS
     ================================================ */
  try_leave: {
    id: "try_leave",
    location: "entrance",
    atmosphere: "normal",
    locationName: "動物園入口",
    narratives: [
      "你走向動物園的入口。出口的閘門在陽光下靜靜地等著。外面是正常的街道、正常的車流、正常的世界。",
    ],
    onEnter: (state) => {
      // Check if holding torn map piece
      if (
        state.flags.tore_map &&
        state.inventory.includes("地圖撕下的紙片")
      ) {
        return { flags: { ...state.flags, safe_to_leave: true } };
      }
      return {};
    },
    choices: [
      {
        text: "確認手中緊握著地圖紙片，走出動物園",
        nextScene: "ending_safe",
        style: "safe",
        condition: (s) =>
          s.inventory.includes("地圖撕下的紙片") && s.visitedAreas.length >= 2,
      },
      {
        text: "走出動物園",
        nextScene: "ending_normal",
        style: "normal",
        condition: (s) =>
          !s.inventory.includes("地圖撕下的紙片") &&
          s.visitedAreas.length >= 2,
      },
      {
        text: "還沒看完呢，回去繼續逛",
        nextScene: "hub",
        style: "warning",
        effects: { setLocation: "hub", progressTime: 5 },
      },
    ],
  },

  /* ================================================
     ENDINGS
     ================================================ */
  ending_safe: {
    id: "ending_safe",
    location: "entrance",
    atmosphere: "normal",
    locationName: "動物園外",
    narratives: [
      "你緊緊攥著那片從地圖上撕下的紙片，走出了動物園的大門。",
      "陽光打在你的臉上。外面的世界一切如常——車流、行人、遠處商場的音樂。",
      "小明跟在你身後，拉了拉你的衣角：「走了？感覺沒看夠欸。」",
      "你沒有回答。你只是深深地吸了一口氣，然後頭也不回地走了。",
      "手心裡的紙片被汗水浸得有些濕潤了，但你沒有鬆手。直到你坐上了回家的巴士，直到動物園的身影完全消失在車窗外面。",
      "你安全了。",
      "至少這一次，你安全了。",
    ],
    choices: [],
    onEnter: () => ({ ending: "safe" }),
  },

  ending_normal: {
    id: "ending_normal",
    location: "entrance",
    atmosphere: "eerie",
    locationName: "動物園外",
    narratives: [
      "你走出了動物園。外面的世界看起來很正常。",
      "但你總覺得少了什麼。手裡空空的……地圖上那條虛線，你沒有撕下來。",
      "走在回家的路上，你偶然回頭看了一眼。",
      "遠處動物園的方向，你依稀看到了一座藍白色的建築物的輪廓。但眨了眨眼之後，它又消失了。",
      "也許只是錯覺。也許不是。",
      "晚上你做了一個夢。夢裡有白色的兔子、紅色的眼睛、和沒有盡頭的走廊。",
      "你醒來後，發現床頭不知什麼時候多了一隻毛絨兔子玩偶。白色的。",
    ],
    choices: [],
    onEnter: () => ({ ending: "normal" }),
  },

  ending_rescued: {
    id: "ending_rescued",
    location: "entrance",
    atmosphere: "normal",
    locationName: "動物園外",
    narratives: [
      "你按照員工的建議，和小明一起立刻離開了動物園。",
      "走出大門的那一刻，你長長地舒了一口氣。那些不安的感覺、那些怪異的事情，都被隔絕在了身後的那座大鐵門裡。",
      "「真是累死了。」小明伸了個懶腰，「下次換個地方玩吧。」",
      "「嗯。」你說。",
      "白獅子的吼叫聲似乎還在耳邊回響。它們在保護你。那四頭沉默的、金色眼睛的白獅子。",
      "你決定再也不來這個動物園了。但你會記得——在那個地方，有些東西在守護著人類。",
    ],
    choices: [],
    onEnter: () => ({ ending: "rescued" }),
  },

  ending_consumed: {
    id: "ending_consumed",
    location: "lost",
    atmosphere: "terror",
    locationName: "？？？",
    narratives: [
      "你跟著穿黑色工作服的人走了。他帶你走過一條又一條路——每條路看起來都一樣，又都不一樣。",
      "「就快到了。」他說。他的背影在前方飄動，你想看清他的臉，但怎麼也看不清。",
      "路越來越暗。你感覺自己在往下走，但腳下明明是平地。",
      "然後你聽見了笑聲。不是人類的笑聲。從四面八方傳來。從上面、從下面、從你的背後。它們在笑。",
      "「它」成功了會笑——",
      "你最後看到的是紅色。紅色的眼睛。無數雙紅色的眼睛，在黑暗中注視著你。",
      "⌈ 遊客已被回收 ⌋",
    ],
    choices: [],
    onEnter: () => ({ ending: "consumed" }),
  },

  ending_aquarium_stay: {
    id: "ending_aquarium_stay",
    location: "aquarium",
    atmosphere: "eerie",
    locationName: "海洋館 · 水母區",
    narratives: [
      "你不想出去了。水母區很安全。水母不會吃人，不會騙人，不會笑。",
      "你在客房裡找到了一張小床。床頭有一盞水母造型的小夜燈，正在發出柔和的藍紫色光。",
      "外面天漸漸黑了。你關掉了小夜燈——某條規則說要在入睡前關掉它。",
      "黑暗中，你閉上眼睛。水母的玻璃球缸在黑暗中隱約透出磷光。",
      "你不知道自己在這裡待了多久。牆上的時鐘指向凌晨十二點三十分的時候，你聽到了腳步聲。穿紅色工作服的人出現了，探頭看了看你。",
      "「啊，有人借宿。」她笑了笑。「放心睡吧。天亮了就可以走了。」",
      "海洋館存在，且不服務於任何組織。外面……也許有動物園。也許沒有。你現在不想考慮這些事。",
      "你在水母的微光中沉沉睡去。",
    ],
    choices: [],
    onEnter: () => ({ ending: "aquarium_stay" }),
  },

  ending_truth: {
    id: "ending_truth",
    location: "aquarium",
    atmosphere: "eerie",
    locationName: "？？？",
    narratives: [
      "你收集了太多的線索。遊客守則、員工守則、門口的告示、安保室的便箋、那張被恐懼浸透的紙條、海洋館的規則……",
      "每一套規則都和另一套矛盾。每一個聲稱安全的地方都被另一條規則警告為危險。每個人——藍色工作服的、黑色工作服的、紅色工作服的——都聲稱另一方不可信任。",
      "只有一些東西在所有規則裡保持了一致：",
      "白獅子在守護什麼。水母是安全的。某種被稱為「它」的東西在威脅著所有人。它被封鎖會哭，它成功了會笑。",
      "人類是兩隻眼睛的，而且橫著排列。記住人類，不要相信不是人類的人類。",
      "時刻記住自己是人類，不是動物。",
      "你合上了所有的紙張。深呼吸。然後你看向了鏡子裡的自己。",
      "——兩隻眼睛。橫著排列。分別在鼻子兩側。",
      "你是人類。至少現在……你還是人類。",
    ],
    choices: [],
    onEnter: () => ({ ending: "truth" }),
  },
};

/** Map marker positions for each location on the SVG map */
export const MAP_POSITIONS: Record<string, { x: number; y: number }> = {
  entrance: { x: 150, y: 365 },
  hub: { x: 150, y: 280 },
  rabbit: { x: 228, y: 215 },
  ape: { x: 68, y: 215 },
  elephant: { x: 230, y: 115 },
  drink_shop: { x: 125, y: 277 },
  gift_shop: { x: 68, y: 115 },
  lion: { x: 150, y: 57 },
  aquarium: { x: 260, y: 350 },
  path: { x: 150, y: 320 },
  office: { x: 150, y: 90 },
  lost: { x: 200, y: 300 },
};
