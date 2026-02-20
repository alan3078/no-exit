import { Scene, Location } from "@/lib/laundromat/types";

/**
 * Scene map for 深夜自助洗衣店.
 * Time: starts at 2:00 AM, progresses in minutes from 0.
 */
export const scenes: Record<string, Scene> = {
  /* ═══════════════════════ TITLE ═══════════════════════ */
  title: {
    id: "title",
    location: "entrance",
    atmosphere: "normal",
    narratives: [
      "深夜自助洗衣店守則",
      "凌晨兩點。您推著一籃衣物，走入一間無人的自助洗衣店。",
      "日光燈「嗞——」一聲亮起，照得一切慘白。",
    ],
    choices: [
      {
        text: "推門進入",
        nextScene: "enter_shop",
        style: "normal",
        effects: { progressTime: 1, setLocation: "entrance" as Location },
      },
    ],
  },

  /* ═══════════════════════ ENTERING THE SHOP ═══════════════════════ */
  enter_shop: {
    id: "enter_shop",
    location: "entrance",
    atmosphere: "normal",
    narratives: [
      "門上的鈴鐺叮噹一聲。冷氣撲面而來，帶著洗衣粉和漂白水的氣味。",
      "六部洗衣機排成一列。4 號機貼著一張紅色「維修中」紙條。",
      "盡頭有一面落地大鏡，映出整間洗衣店的倒影。",
      "牆上貼著一張泛黃的 A4 紙。",
    ],
    choices: [
      {
        text: "閱讀牆上的守則",
        nextScene: "read_rules",
        style: "safe",
        effects: { progressTime: 2 },
      },
      {
        text: "直接去搵空嘅洗衣機",
        nextScene: "find_machine",
        style: "normal",
        effects: { progressTime: 1, setLocation: "machine_row" as Location },
      },
      {
        text: "先四處查看環境",
        nextScene: "look_around",
        style: "normal",
        effects: { progressTime: 2 },
      },
    ],
    onEnter: (state) => ({
      location: "entrance" as Location,
    }),
  },

  /* ── Read the Rules ── */
  read_rules: {
    id: "read_rules",
    location: "main_floor",
    atmosphere: "eerie",
    narratives: [
      "您走近牆壁，瞇起眼睛查看那張泛黃的紙。墨水略有褪色，但每一條皆清晰可辨。",
      "一、關於店員：若您看見有人身著制服在此折疊衣物，請無視對方⋯⋯",
      "二、關於 4 號機：4 號洗衣機長期處於維修狀態⋯⋯內部為紅色衣物⋯⋯",
      "三、關於鏡：若您在鏡中看見自己正在「晾曬衣物」⋯⋯",
      "四、關於聲音：若您聽見「救命」或金屬抓刮聲⋯⋯戴耳機⋯⋯",
      "五、關於烘乾機：衣物冰冷且潮濕⋯⋯直接丟入門口的垃圾桶⋯⋯",
      "六、關於離開：若多了一條不屬於您的黑色絲巾⋯⋯切勿帶走⋯⋯",
      "您讀完整張紙。心跳加快了些許。",
    ],
    choices: [
      {
        text: "記住守則，去找洗衣機",
        nextScene: "find_machine",
        style: "safe",
        effects: {
          progressTime: 1,
          setLocation: "machine_row" as Location,
          setFlags: { read_rules: true },
        },
      },
      {
        text: "⋯⋯這些是什麼？算了，不理",
        nextScene: "find_machine",
        style: "warning",
        effects: {
          progressTime: 1,
          setLocation: "machine_row" as Location,
        },
      },
    ],
    onEnter: (state) => {
      const rules = state.discoveredRules.includes(1)
        ? state.discoveredRules
        : [...state.discoveredRules, 1];
      return { discoveredRules: rules };
    },
  },

  /* ── Look around ── */
  look_around: {
    id: "look_around",
    location: "main_floor",
    atmosphere: "normal",
    narratives: [
      "洗衣店面積不大。左邊六部洗衣機，右邊三部烘乾機，中間一張長木凳。",
      "天花板的日光燈微微閃爍。角落有幾個投幣口及自動販賣洗衣液。",
      "最吸引您注意的是盡頭那面大鏡——映出的倒影令整間店看來大了一倍。",
      "牆上有張泛黃的 A4 紙。",
    ],
    choices: [
      {
        text: "查看牆上的守則",
        nextScene: "read_rules",
        style: "safe",
        effects: { progressTime: 1 },
      },
      {
        text: "走向盡頭查看那面大鏡",
        nextScene: "approach_mirror_early",
        style: "warning",
        effects: { progressTime: 1, setLocation: "mirror_end" as Location },
      },
      {
        text: "不看了，直接洗衣",
        nextScene: "find_machine",
        style: "normal",
        effects: { progressTime: 1, setLocation: "machine_row" as Location },
      },
    ],
  },

  /* ── Approach mirror early ── */
  approach_mirror_early: {
    id: "approach_mirror_early",
    location: "mirror_end",
    atmosphere: "eerie",
    narratives: [
      "你行到洗衣店嘅最盡頭。大鏡正對住你。",
      "鏡中嘅你⋯⋯好正常。企喺度，手上攞住個籃。倒影完美地複製你每一個動作。",
      "⋯⋯暫時冇乜嘢異常。但你注意到鏡框邊有啲發黑嘅痕跡，似係水漬。",
      "日光燈嘅倒影喺鏡入面微微閃爍。唔知係真嘅閃爍，定係鏡入面先有。",
    ],
    choices: [
      {
        text: "回去洗衣吧",
        nextScene: "find_machine",
        style: "normal",
        effects: { progressTime: 1, setLocation: "machine_row" as Location },
      },
      {
        text: "伸手摸一摸鏡面",
        nextScene: "touch_mirror",
        style: "danger",
        effects: {
          progressTime: 1,
          adjustSafety: -10,
          addViolation: "touched_mirror",
        },
      },
    ],
  },

  /* ── Touch the mirror ── */
  touch_mirror: {
    id: "touch_mirror",
    location: "mirror_end",
    atmosphere: "danger",
    narratives: [
      "你嘅手掌貼上鏡面。冰凍嘅。",
      "⋯⋯唔對。你隻手掂到嘅唔係玻璃嘅硬度。係一種⋯⋯微微凹陷嘅觸感。好似鏡面係軟嘅。",
      "你猛噉縮手。鏡中嘅倒影——遲咗半秒先跟住縮。",
      "日光燈劇烈閃爍咗一下。你急步後退。",
    ],
    choices: [
      {
        text: "快走回洗衣機那邊",
        nextScene: "find_machine",
        style: "safe",
        effects: {
          progressTime: 1,
          setLocation: "machine_row" as Location,
          setFlags: { mirror_touched: true },
        },
      },
      {
        text: "⋯⋯再試一次",
        nextScene: "touch_mirror_again",
        style: "danger",
        effects: {
          progressTime: 1,
          adjustSafety: -20,
          setFlags: { mirror_touched: true },
        },
      },
    ],
  },

  /* ── Touch mirror again — BAD ── */
  touch_mirror_again: {
    id: "touch_mirror_again",
    location: "mirror_end",
    atmosphere: "terror",
    narratives: [
      "你嘅手再次貼上去。呢次⋯⋯鏡面真係凹咗入去。",
      "你嘅手指陷入一種冰冷、濕潤嘅⋯⋯空間。",
      "鏡中嘅「你」微微笑咗。",
      "然後佢伸出手——從鏡入面——握住你嘅手腕。",
      "你嘅意識開始模糊。最後記得嘅畫面，係鏡中嘅自己正在摺衫。",
      "你成為咗鏡入面嗰個。永遠噉摺落去。",
    ],
    choices: [],
    onEnter: () => ({ ending: "mirror_trapped" }),
  },

  /* ═══════════════════════ MACHINE ROW ═══════════════════════ */
  find_machine: {
    id: "find_machine",
    location: "machine_row",
    atmosphere: "normal",
    narratives: [
      "六部洗衣機排成一列。1 號到 6 號。",
      "1 號、2 號同 5 號都係空嘅。3 號裏面有人嘅衫喺度轉。6 號門冇閂好。",
      "4 號機⋯⋯貼住張紅色「維修中」紙條。但你留意到，佢嘅電源指示燈⋯⋯係亮住嘅。",
    ],
    choices: [
      {
        text: "用 2 號機洗衫",
        nextScene: "use_machine_2",
        style: "safe",
        effects: {
          progressTime: 5,
          setFlags: { chose_machine: true, machine_number: true },
        },
      },
      {
        text: "用 5 號機洗衫",
        nextScene: "use_machine_5",
        style: "normal",
        effects: {
          progressTime: 5,
          setFlags: { chose_machine: true },
        },
      },
      {
        text: "睇吓 4 號機",
        nextScene: "inspect_machine4",
        style: "danger",
        effects: { progressTime: 2 },
      },
      {
        text: "返去睇守則先",
        nextScene: "read_rules",
        style: "safe",
        effects: { progressTime: 1 },
        condition: (s) => !s.flags.read_rules,
      },
    ],
  },

  /* ── Inspect Machine 4 ── */
  inspect_machine4: {
    id: "inspect_machine4",
    location: "machine_row",
    atmosphere: "danger",
    narratives: [
      "你行近 4 號機。紅色紙條半脫落，邊角捲起。",
      "透過圓形玻璃窗，你睇到裏面——空嘅。完全乾燥。但有一種⋯⋯淡淡嘅鐵鏽味。",
      "機身微微震動。唔對——4 號機明明貼住「維修中」，點解會震？",
      "你留意到機底有條細小嘅喉管延伸入牆壁入面⋯⋯但嗰條管完全唔似水管。顏色太深、太光滑。",
    ],
    choices: [
      {
        text: "打開 4 號機嘅門",
        nextScene: "open_machine4",
        style: "danger",
        effects: {
          adjustSafety: -15,
          addViolation: "opened_machine4",
          progressTime: 1,
        },
      },
      {
        text: "算啦，用其他機",
        nextScene: "find_machine",
        style: "safe",
        effects: { progressTime: 1 },
      },
    ],
  },

  /* ── Open Machine 4 ── */
  open_machine4: {
    id: "open_machine4",
    location: "machine_row",
    atmosphere: "terror",
    narratives: [
      "你拉開門。一股冰冷嘅氣流湧出嚟。",
      "機內——比正常嘅洗衣機深好多。你嘅手伸入去⋯⋯掂唔到底。",
      "鐵鏽味變得更加濃烈。你退後一步。",
      "4 號機嘅圓窗入面⋯⋯映出一隻眼。唔係你嘅。",
      "你「砰」一聲關返個門。日光燈狂閃。",
    ],
    choices: [
      {
        text: "快啲揀部正常嘅機洗衫",
        nextScene: "use_machine_2",
        style: "safe",
        effects: {
          progressTime: 2,
          setFlags: { opened_4: true, chose_machine: true, machine_number: true },
        },
      },
      {
        text: "離開洗衣店！",
        nextScene: "flee_early",
        style: "warning",
        effects: { progressTime: 1, setLocation: "outside" as Location },
      },
    ],
  },

  /* ═══════════════════════ WASHING — NORMAL PATH ═══════════════════════ */
  use_machine_2: {
    id: "use_machine_2",
    location: "machine_row",
    atmosphere: "normal",
    narratives: [
      "你將籃入面嘅衫全部塞入 2 號機，投咗幾個銀幣。",
      "「嗡——」機器開始運轉。規律嘅「砰、砰」聲填滿成間洗衣店。",
      "預計要等 35 分鐘。你坐落長凳上面，攞出電話碌。",
    ],
    choices: [
      {
        text: "安靜等候",
        nextScene: "waiting_bench",
        style: "safe",
        effects: { progressTime: 10, setLocation: "bench" as Location },
      },
      {
        text: "四圍行吓",
        nextScene: "wander_while_waiting",
        style: "normal",
        effects: { progressTime: 5 },
      },
    ],
  },

  use_machine_5: {
    id: "use_machine_5",
    location: "machine_row",
    atmosphere: "normal",
    narratives: [
      "你揀咗 5 號機。投幣，按掣。白色泡沫開始喺玻璃窗後面湧起。",
      "預計要等 35 分鐘。",
      "你坐落長凳，耳仔聽住洗衣機規律嘅聲。",
    ],
    choices: [
      {
        text: "安靜等候",
        nextScene: "waiting_bench",
        style: "safe",
        effects: { progressTime: 10, setLocation: "bench" as Location },
      },
      {
        text: "四圍行吓",
        nextScene: "wander_while_waiting",
        style: "normal",
        effects: { progressTime: 5 },
      },
    ],
  },

  /* ═══════════════════════ WAITING ON BENCH — EVENTS ═══════════════════════ */
  waiting_bench: {
    id: "waiting_bench",
    location: "bench",
    atmosphere: "eerie",
    narratives: [
      "時間一分一秒咁過。洗衣機嘅聲好催眠。",
      "你嘅眼皮開始重。電話屏幕嘅光照住你嘅面——",
      "——然後你聽到條門打開嘅聲。",
      "你抬頭。門口企住一個人。著住白色制服，手上攞住一疊摺好嘅衫。",
    ],
    choices: [
      {
        text: "無視佢",
        nextScene: "ignore_staff",
        style: "safe",
        effects: {
          progressTime: 5,
          setFlags: { staff_appeared: true },
        },
      },
      {
        text: "打個招呼：「唔好意思⋯⋯」",
        nextScene: "speak_to_staff",
        style: "danger",
        effects: {
          progressTime: 2,
          addViolation: "spoke_to_staff",
          adjustSafety: -15,
          setFlags: { staff_appeared: true },
        },
      },
    ],
  },

  /* ── Ignore the staff ── */
  ignore_staff: {
    id: "ignore_staff",
    location: "bench",
    atmosphere: "eerie",
    narratives: [
      "你低返頭，繼續碌電話。",
      "嗰個「店員」行到你面前。「唔好意思，有冇多餘嘅銀幣？」",
      "你冇抬頭。冇出聲。手指繼續喺屏幕上面碌。",
      "佢企咗喺度十秒。然後，靜靜噉行咗去 4 號機嗰邊。",
      "你用眼尾瞄——佢打開 4 號機嘅門，將手上嗰疊衫塞咗入去。",
      "你唔敢再望。",
      "過咗一陣，你再望過去——嗰個人已經唔見咗。4 號機嘅「維修中」紙條仲喺度。",
    ],
    choices: [
      {
        text: "繼續安靜等候",
        nextScene: "waiting_phase2",
        style: "safe",
        effects: { progressTime: 10 },
      },
      {
        text: "去睇吓 4 號機",
        nextScene: "check_machine4_after_staff",
        style: "warning",
        effects: { progressTime: 2 },
      },
    ],
  },

  /* ── Speak to the staff — BAD ── */
  speak_to_staff: {
    id: "speak_to_staff",
    location: "bench",
    atmosphere: "danger",
    narratives: [
      "「唔好意思，你係呢度嘅——」",
      "佢轉過頭。",
      "笑容好正常。五官好正常。但你注意到⋯⋯佢嘅影子方向唔啱。",
      "日光燈喺頭頂。佢嘅影子應該喺腳下。但佢嘅影子——投射喺天花板上。",
      "「多謝你嘅回應。」佢輕聲講。「咁⋯⋯可唔可以幫我攞啲番梘粉？」",
      "佢指向 4 號機旁邊嘅架。你嘅腳⋯⋯自己行咗過去。",
    ],
    choices: [
      {
        text: "停住！唔好再行",
        nextScene: "resist_staff",
        style: "safe",
        effects: {
          progressTime: 1,
          adjustSafety: -5,
          setFlags: { resisted_staff: true },
        },
      },
      {
        text: "⋯⋯（繼續行過去）",
        nextScene: "obey_staff",
        style: "danger",
        effects: {
          progressTime: 2,
          adjustSafety: -20,
        },
      },
    ],
  },

  /* ── Resist the staff ── */
  resist_staff: {
    id: "resist_staff",
    location: "bench",
    atmosphere: "danger",
    narratives: [
      "你咬緊牙關，強制停住雙腳。",
      "嗰個「店員」歪咗歪頭。笑容消失。",
      "佢冇再出聲。轉身，行入 4 號機後面嘅暗角——然後消失咗。",
      "你嘅心跳聲大到蓋過洗衣機嘅聲。",
    ],
    choices: [
      {
        text: "坐返落長凳等",
        nextScene: "waiting_phase2",
        style: "safe",
        effects: { progressTime: 10, setLocation: "bench" as Location },
      },
    ],
  },

  /* ── Obey the staff — WORSE ── */
  obey_staff: {
    id: "obey_staff",
    location: "machine_row",
    atmosphere: "terror",
    narratives: [
      "你行到 4 號機旁邊嘅架。攞起一包番梘粉。",
      "轉身想遞俾佢——但佢已經企喺你面前。好近。近到你聞到⋯⋯唔係番梘粉。係血嘅味。",
      "「多謝。」佢接過包番梘粉。然後將佢倒入 4 號機。",
      "4 號機開始轉動。裏面嘅水慢慢變成紅色。",
      "你想走——但佢嘅手已經搭喺你膊頭上。",
    ],
    choices: [
      {
        text: "掙脫衝出去！",
        nextScene: "escape_staff_grab",
        style: "danger",
        effects: {
          progressTime: 1,
          adjustSafety: -15,
          setLocation: "outside" as Location,
        },
      },
      {
        text: "⋯⋯（動唔到）",
        nextScene: "ending_consumed_staff",
        style: "danger",
      },
    ],
  },

  /* ── Consumed by the staff entity ── */
  ending_consumed_staff: {
    id: "ending_consumed_staff",
    location: "machine_row",
    atmosphere: "terror",
    narratives: [
      "佢嘅手好凍。凍到你全身嘅溫度一直喺度跌。",
      "你聽到 4 號機嘅門打開。",
      "咔嚓。",
      "紅色。全部都係紅色。",
      "洗衫愉快。",
    ],
    choices: [],
    onEnter: () => ({ ending: "consumed" }),
  },

  /* ── Escape the staff grab ── */
  escape_staff_grab: {
    id: "escape_staff_grab",
    location: "outside",
    atmosphere: "danger",
    narratives: [
      "你用盡全力甩開佢隻手，衝向大門。",
      "身後傳嚟洗衣機猛烈轉動嘅聲。同埋⋯⋯笑聲？",
      "你撞開門，跌落門外嘅行人路。",
      "冷風撲面。你回頭望——洗衣店入面空無一人。",
      "牆上嘅鐘顯示凌晨 2:10。4 號機⋯⋯回復安靜。",
    ],
    choices: [
      {
        text: "等 10 分鐘再入去攞衫",
        nextScene: "reenter_after_wait",
        style: "safe",
        effects: { progressTime: 10, setLocation: "entrance" as Location },
      },
      {
        text: "唔攞啦，走人",
        nextScene: "ending_flee_without_clothes",
        style: "warning",
        effects: { progressTime: 1 },
      },
    ],
  },

  /* ── Check Machine 4 after staff visit ── */
  check_machine4_after_staff: {
    id: "check_machine4_after_staff",
    location: "machine_row",
    atmosphere: "danger",
    narratives: [
      "你小心翼翼行去 4 號機。透過圓形玻璃窗——",
      "裏面⋯⋯有嘢喺轉。紅色嘅。密密麻麻、糾纏喺一齊嘅⋯⋯紅色衣物？",
      "唔對。衫唔會噉纏法。嗰啲紋理⋯⋯太似有機物。",
      "守則第二條：如果 4 號機正在運轉，且裏面係紅色嘅衣物——即刻離開。",
    ],
    choices: [
      {
        text: "即刻出去等 10 分鐘（遵守守則）",
        nextScene: "wait_outside_10min",
        style: "safe",
        effects: {
          progressTime: 1,
          setLocation: "outside" as Location,
          setFlags: { obeyed_rule2: true },
        },
      },
      {
        text: "留喺度繼續觀察",
        nextScene: "stay_watch_machine4",
        style: "danger",
        effects: {
          progressTime: 3,
          adjustSafety: -15,
          addViolation: "stayed_for_machine4",
        },
      },
    ],
  },

  /* ── Stay watching Machine 4 ── */
  stay_watch_machine4: {
    id: "stay_watch_machine4",
    location: "machine_row",
    atmosphere: "terror",
    narratives: [
      "你企喺 4 號機前面。裏面嘅紅色物體越轉越快。",
      "然後——停咗。",
      "好靜。好靜。",
      "一隻手掌——從裏面——貼上玻璃窗。五隻手指緩慢噉張開。",
      "你感覺到身後有人企住。日光燈熄滅。",
    ],
    choices: [
      {
        text: "跑！",
        nextScene: "flee_machine4_horror",
        style: "danger",
        effects: {
          progressTime: 1,
          adjustSafety: -10,
          setLocation: "outside" as Location,
        },
      },
    ],
  },

  flee_machine4_horror: {
    id: "flee_machine4_horror",
    location: "outside",
    atmosphere: "danger",
    narratives: [
      "你喺黑暗中跌跌撞撞衝向門口。",
      "日光燈突然重新亮起。你已經跑到門外。",
      "回頭——洗衣店一切如常。4 號機貼住「維修中」。安靜。",
    ],
    choices: [
      {
        text: "等 10 分鐘再入去",
        nextScene: "reenter_after_wait",
        style: "safe",
        effects: { progressTime: 10, setLocation: "entrance" as Location },
      },
      {
        text: "走人算啦",
        nextScene: "ending_flee_without_clothes",
        style: "warning",
      },
    ],
  },

  /* ═══════════════════════ WAIT OUTSIDE ═══════════════════════ */
  wait_outside_10min: {
    id: "wait_outside_10min",
    location: "outside",
    atmosphere: "eerie",
    narratives: [
      "你推開門，走到街上。凌晨嘅空氣凍到入骨。",
      "洗衣店嘅日光燈透過玻璃門照出嚟。你可以睇到裏面——完全冇人。",
      "你喺門外企咗 10 分鐘。呢 10 分鐘⋯⋯好漫長。",
      "你留意到街燈下面嘅影子⋯⋯有時候會微微移動。儘管冇風。",
    ],
    choices: [
      {
        text: "入返去攞衫",
        nextScene: "reenter_after_wait",
        style: "safe",
        effects: { progressTime: 1, setLocation: "entrance" as Location },
      },
    ],
  },

  reenter_after_wait: {
    id: "reenter_after_wait",
    location: "entrance",
    atmosphere: "normal",
    narratives: [
      "你再次推開門。鈴鐺叮噹響。",
      "4 號機安靜咗。「維修中」紙條仲喺度。裏面⋯⋯空嘅。",
      "你行返去自己部洗衣機。衫仲喺度轉。一切⋯⋯好似正常咗。",
    ],
    choices: [
      {
        text: "坐低繼續等",
        nextScene: "waiting_phase2",
        style: "safe",
        effects: { progressTime: 5, setLocation: "bench" as Location },
      },
    ],
  },

  /* ═══════════════════════ WANDERING WHILE WAITING ═══════════════════════ */
  wander_while_waiting: {
    id: "wander_while_waiting",
    location: "main_floor",
    atmosphere: "eerie",
    narratives: [
      "等到悶，你決定喺店入面行吓。",
      "你經過 3 號機——裏面嘅衫仲喺度轉。深藍色同白色嘅衫布喺水裏面翻滾。",
      "⋯⋯但你發現 3 號機旁邊嘅投幣口⋯⋯冇人投過幣。",
      "3 號機嘅衫⋯⋯係邊個嘅？",
    ],
    choices: [
      {
        text: "唔好理，返去坐低",
        nextScene: "waiting_bench",
        style: "safe",
        effects: { progressTime: 5, setLocation: "bench" as Location },
      },
      {
        text: "行去盡頭睇下面大鏡",
        nextScene: "approach_mirror_waiting",
        style: "warning",
        effects: { progressTime: 3, setLocation: "mirror_end" as Location },
      },
    ],
  },

  /* ═══════════════════════ WAITING — PHASE 2 (SOUNDS EVENT) ═══════════════════════ */
  waiting_phase2: {
    id: "waiting_phase2",
    location: "bench",
    atmosphere: "eerie",
    narratives: [
      "又過咗一陣。你嘅衫應該差唔多洗好。",
      "洗衣機嘅聲⋯⋯「砰、砰、砰」⋯⋯好規律。",
      "⋯⋯",
      "唔對。",
      "嗰個聲⋯⋯變咗。",
      "「砰、砰⋯⋯救命⋯⋯砰⋯⋯」",
      "你矇咗一秒。其中一部洗衣機入面⋯⋯傳出人聲。",
      "「救我⋯⋯我⋯⋯係入面⋯⋯」",
      "金屬抓刮嘅聲響起。刺耳到你成個人僵咗。",
    ],
    choices: [
      {
        text: "戴上耳機，音量調到最大",
        nextScene: "earphones_on",
        style: "safe",
        effects: {
          progressTime: 5,
          setFlags: { wore_earphones: true },
        },
      },
      {
        text: "走去睇吓係邊部機傳出嚟",
        nextScene: "investigate_sound",
        style: "danger",
        effects: {
          progressTime: 2,
          addViolation: "removed_earphones",
          adjustSafety: -15,
        },
      },
      {
        text: "跑出去！",
        nextScene: "flee_during_sounds",
        style: "warning",
        effects: {
          progressTime: 1,
          setLocation: "outside" as Location,
        },
      },
    ],
    onEnter: (state) => {
      const rules = state.discoveredRules.includes(4)
        ? state.discoveredRules
        : [...state.discoveredRules, 4];
      return { discoveredRules: rules };
    },
  },

  /* ── Earphones on ── */
  earphones_on: {
    id: "earphones_on",
    location: "bench",
    atmosphere: "eerie",
    narratives: [
      "你攞出耳機，塞入耳仔。音量推到最大。",
      "音樂蓋過一切。你聽唔到洗衣機嘅聲。聽唔到求救聲。聽唔到抓刮聲。",
      "你坐喺長凳上面，盯住電話屏幕。唔敢抬頭。",
      "屏幕嘅倒光照住你——你隱約見到頭頂嘅日光燈⋯⋯一盞接一盞噉滅。",
      "然後又一盞接一盞噉亮返。",
      "你唔敢攞低耳機。直到洗衣機發出「嘟——」一聲。洗好咗。",
    ],
    choices: [
      {
        text: "去攞衫",
        nextScene: "collect_washed",
        style: "safe",
        effects: {
          progressTime: 2,
          setLocation: "machine_row" as Location,
        },
      },
    ],
  },

  /* ── Investigate the sound ── */
  investigate_sound: {
    id: "investigate_sound",
    location: "machine_row",
    atmosphere: "terror",
    narratives: [
      "你行到洗衣機嗰排。聲音⋯⋯係從 3 號機傳出嚟。",
      "你趴低，將耳仔貼近 3 號機。",
      "「救⋯⋯命⋯⋯開⋯⋯門⋯⋯」",
      "你伸手去撳停止掣——",
      "門自己彈開咗。一股冰冷嘅水同深紅色嘅液體衝出嚟，淋咗你一身。",
      "你低頭。你身上全係⋯⋯唔係洗衣液。太稠、太紅。",
      "3 號機入面⋯⋯空嘅。乜都冇。聲音亦停咗。",
      "你覺得⋯⋯後頸好凍。有嘢喺你背後呼吸。",
    ],
    choices: [
      {
        text: "趕快拎衫走人",
        nextScene: "collect_washed_panicked",
        style: "warning",
        effects: {
          progressTime: 2,
          adjustSafety: -10,
          setFlags: { bloodstained: true },
        },
      },
      {
        text: "乜都唔理，直接衝出去",
        nextScene: "flee_during_sounds",
        style: "danger",
        effects: {
          progressTime: 1,
          setLocation: "outside" as Location,
          adjustSafety: -5,
        },
      },
    ],
  },

  /* ── Flee during sounds ── */
  flee_during_sounds: {
    id: "flee_during_sounds",
    location: "outside",
    atmosphere: "danger",
    narratives: [
      "你衝出洗衣店。凌晨嘅街道冇人。",
      "你喘住氣企喺街燈下面。身後嘅洗衣店⋯⋯又回復安靜。",
      "但你嘅衫仲喺入面。你需要決定⋯⋯",
    ],
    choices: [
      {
        text: "等陣再入去攞",
        nextScene: "reenter_after_wait",
        style: "safe",
        effects: { progressTime: 10, setLocation: "entrance" as Location },
      },
      {
        text: "唔要啲衫啦算數",
        nextScene: "ending_flee_without_clothes",
        style: "warning",
      },
    ],
  },

  /* ═══════════════════════ COLLECTING WASHED CLOTHES ═══════════════════════ */
  collect_washed: {
    id: "collect_washed",
    location: "machine_row",
    atmosphere: "normal",
    narratives: [
      "洗衣機嘅門打開。你拎出啲衫。濕漉漉嘅，但⋯⋯好正常。你嘅衫。",
      "你要用烘乾機。3 部烘乾機喺對面。",
    ],
    choices: [
      {
        text: "放入烘乾機",
        nextScene: "use_dryer",
        style: "safe",
        effects: {
          progressTime: 2,
          setLocation: "dryer_area" as Location,
        },
      },
      {
        text: "算啦，濕住攞返屋企",
        nextScene: "leave_with_wet",
        style: "normal",
        effects: { progressTime: 1 },
      },
    ],
  },

  collect_washed_panicked: {
    id: "collect_washed_panicked",
    location: "machine_row",
    atmosphere: "danger",
    narratives: [
      "你衝到自己部洗衣機，拉開門，將啲衫全部抽出嚟塞入籃。",
      "唔理乾唔乾淨。快啲走。",
      "⋯⋯但你發現衫嘅數量⋯⋯好似多咗。你明明冇帶噉多衫。",
      "⋯⋯一件黑色嘅絲巾夾喺你啲 T-shirt 中間。薄到幾乎透明。冰凍嘅。",
    ],
    choices: [
      {
        text: "將黑色絲巾留喺長凳上",
        nextScene: "leave_scarf_bench",
        style: "safe",
        effects: {
          progressTime: 1,
          setFlags: { found_scarf: true, left_scarf: true },
        },
      },
      {
        text: "全部塞入袋帶走",
        nextScene: "take_scarf",
        style: "danger",
        effects: {
          progressTime: 1,
          addViolation: "took_scarf",
          adjustSafety: -20,
          addItems: ["黑色絲巾"],
          setFlags: { found_scarf: true },
        },
      },
    ],
    onEnter: (state) => {
      const rules = state.discoveredRules.includes(6)
        ? state.discoveredRules
        : [...state.discoveredRules, 6];
      return { discoveredRules: rules };
    },
  },

  /* ═══════════════════════ DRYER SECTION ═══════════════════════ */
  use_dryer: {
    id: "use_dryer",
    location: "dryer_area",
    atmosphere: "normal",
    narratives: [
      "你將啲衫放入烘乾機。投幣。「嗡——」開始轉。",
      "又要等。但呢次你決定企喺烘乾機前面等。唔想再遇到⋯⋯嗰啲嘢。",
      "20 分鐘後，烘乾機停咗。",
    ],
    choices: [
      {
        text: "拎出啲衫",
        nextScene: "dryer_result",
        style: "normal",
        effects: { progressTime: 20 },
      },
    ],
  },

  dryer_result: {
    id: "dryer_result",
    location: "dryer_area",
    atmosphere: "eerie",
    narratives: [
      "你打開烘乾機門，伸手入去。",
    ],
    choices: [],
    onEnter: (state) => {
      // 50% chance of warm (good) vs cold (bad)
      // If player has violations, higher chance of cold
      const badChance = Math.min(0.8, 0.3 + state.violations.length * 0.15);
      const isCold = Math.random() < badChance;
      return {
        currentScene: isCold ? "dryer_cold" : "dryer_warm",
        flags: { ...state.flags, dryer_done: true },
      };
    },
  },

  dryer_warm: {
    id: "dryer_warm",
    location: "dryer_area",
    atmosphere: "normal",
    narratives: [
      "暖嘅。你嘅衫係暖嘅。鬆軟、乾爽、帶住烘乾機特有嘅溫暖。",
      "正常嘅。一切都係正常嘅。",
      "你將衫摺好放入籃。係時候走啦。",
    ],
    choices: [
      {
        text: "數清楚啲衫，準備離開",
        nextScene: "prepare_to_leave",
        style: "safe",
        effects: { progressTime: 2 },
      },
    ],
    onEnter: (state) => {
      const rules = state.discoveredRules.includes(5)
        ? state.discoveredRules
        : [...state.discoveredRules, 5];
      return { discoveredRules: rules };
    },
  },

  dryer_cold: {
    id: "dryer_cold",
    location: "dryer_area",
    atmosphere: "danger",
    narratives: [
      "冰凍。你嘅衫⋯⋯係冰凍嘅。而且⋯⋯潮濕。",
      "明明放咗入烘乾機 20 分鐘。點解會冰凍？點解會潮濕？",
      "你拎起一件 T-shirt。水珠滴落地下。嗰啲水⋯⋯冇味，但溫度極低。",
      "守則第五條：如果拎出嚟嘅衫係冰凍且潮濕嘅⋯⋯直接掉落門口個垃圾桶。",
    ],
    choices: [
      {
        text: "全部掉入垃圾桶（遵守守則）",
        nextScene: "discard_cold_clothes",
        style: "safe",
        effects: {
          progressTime: 2,
          setFlags: { discarded_clothes: true, obeyed_rule5: true },
        },
      },
      {
        text: "⋯⋯算啦，帶返屋企曬乾就得",
        nextScene: "take_cold_clothes",
        style: "danger",
        effects: {
          progressTime: 1,
          addViolation: "took_cold_clothes",
          adjustSafety: -20,
          setFlags: { took_cold_clothes: true },
        },
      },
    ],
    onEnter: (state) => {
      const rules = state.discoveredRules.includes(5)
        ? state.discoveredRules
        : [...state.discoveredRules, 5];
      return { discoveredRules: rules };
    },
  },

  discard_cold_clothes: {
    id: "discard_cold_clothes",
    location: "entrance",
    atmosphere: "eerie",
    narratives: [
      "你忍住心痛，將所有衫塞入袋，帶到門口嘅垃圾桶。",
      "當你放手嘅瞬間——袋入面傳出一陣極輕嘅⋯⋯嘆息聲。",
      "你告訴自己係風聲。",
      "垃圾桶蓋「咚」一聲蓋返。",
      "⋯⋯你今晚要著返屋企嘅衫都冇咗。但至少你仲喺度。",
    ],
    choices: [
      {
        text: "離開洗衣店",
        nextScene: "final_leave_check",
        style: "safe",
        effects: {
          progressTime: 1,
          setLocation: "entrance" as Location,
        },
      },
    ],
  },

  take_cold_clothes: {
    id: "take_cold_clothes",
    location: "dryer_area",
    atmosphere: "danger",
    narratives: [
      "你將冰凍嘅衫全部塞入籃。手指凍到發麻。",
      "「只係烘乾機壞咗啫⋯⋯」你同自己講。",
      "⋯⋯但你隱約覺得⋯⋯啲衫入面有種吸力。好似有嘢想透過呢堆布料接觸你嘅皮膚。",
    ],
    choices: [
      {
        text: "數清楚啲衫，走人",
        nextScene: "prepare_to_leave",
        style: "warning",
        effects: { progressTime: 1 },
      },
    ],
  },

  /* ═══════════════════════ MIRROR EVENT (mid-game) ═══════════════════════ */
  approach_mirror_waiting: {
    id: "approach_mirror_waiting",
    location: "mirror_end",
    atmosphere: "danger",
    narratives: [
      "你行到盡頭。大鏡映出你嘅樣。",
      "⋯⋯等等。",
      "鏡中嘅你⋯⋯唔係企喺度。",
      "鏡中嘅你正在晾衫。將一件一件嘅衫掛上⋯⋯但你面前根本冇晾衫架。",
      "你呆咗。鏡入面嘅「你」回頭望住你。微笑。然後繼續晾。",
    ],
    choices: [
      {
        text: "將所有衫塞入袋，跑出門口！",
        nextScene: "flee_mirror",
        style: "safe",
        effects: {
          progressTime: 1,
          setLocation: "outside" as Location,
          setFlags: { obeyed_rule3: true },
        },
      },
      {
        text: "⋯⋯繼續望住",
        nextScene: "stare_at_mirror",
        style: "danger",
        effects: {
          progressTime: 3,
          addViolation: "ignored_mirror",
          adjustSafety: -20,
        },
      },
    ],
    onEnter: (state) => {
      const rules = state.discoveredRules.includes(3)
        ? state.discoveredRules
        : [...state.discoveredRules, 3];
      return { discoveredRules: rules };
    },
  },

  /* ── Flee from mirror ── */
  flee_mirror: {
    id: "flee_mirror",
    location: "outside",
    atmosphere: "danger",
    narratives: [
      "你唔回頭。抓起所有嘢，衝出去。",
      "門口嘅鈴鐺被你撞到甩落地下。",
      "你企喺街上，大口噉喘氣。",
      "過咗好耐——你先敢望返入去。鏡入面⋯⋯只有空蕩蕩嘅洗衣店。",
      "你決定唔入去攞衫。你嘅衫上次入烘乾機之前就喺洗衣機。你⋯⋯之後再算。",
    ],
    choices: [
      {
        text: "等 10 分鐘再入去攞衫",
        nextScene: "reenter_after_wait",
        style: "safe",
        effects: { progressTime: 10, setLocation: "entrance" as Location },
      },
      {
        text: "今晚唔入去啦",
        nextScene: "ending_flee_without_clothes",
        style: "warning",
      },
    ],
  },

  /* ── Stare at mirror ── */
  stare_at_mirror: {
    id: "stare_at_mirror",
    location: "mirror_end",
    atmosphere: "terror",
    narratives: [
      "你望住鏡中嘅自己。佢望住你。",
      "佢晾完最後一件衫。然後⋯⋯向你行過嚟。",
      "一步。兩步。三步。",
      "佢嘅手——貼上鏡面。鏡面開始起漣漪。好似水面。",
      "你想走——但你嘅腳唔聽話。你嘅倒影⋯⋯已經完全唔喺鏡入面。",
      "門鈴叮噹響。「嗰個你」推開門，走咗出去。而你⋯⋯",
    ],
    choices: [],
    onEnter: () => ({ ending: "mirror_trapped" }),
  },

  /* ═══════════════════════ PREPARE TO LEAVE — SCARF CHECK ═══════════════════════ */
  prepare_to_leave: {
    id: "prepare_to_leave",
    location: "main_floor",
    atmosphere: "eerie",
    narratives: [
      "你數清楚自己嘅衫。T-shirt 兩件、外套一件、褲兩條⋯⋯",
      "⋯⋯多咗一樣嘢。",
      "一件薄薄嘅黑色絲巾。唔係你嘅。你從來冇帶過絲巾出門。",
      "佢夾喺你嘅外套同 T-shirt 之間。冰凍嘅。手感好滑。",
    ],
    choices: [
      {
        text: "將絲巾留喺長凳上",
        nextScene: "leave_scarf_bench",
        style: "safe",
        effects: {
          progressTime: 1,
          setFlags: { found_scarf: true, left_scarf: true },
        },
      },
      {
        text: "帶走佢⋯⋯只係一條絲巾而已",
        nextScene: "take_scarf",
        style: "danger",
        effects: {
          progressTime: 1,
          addViolation: "took_scarf",
          adjustSafety: -20,
          addItems: ["黑色絲巾"],
          setFlags: { found_scarf: true },
        },
      },
      {
        text: "掉入垃圾桶",
        nextScene: "leave_scarf_bin",
        style: "warning",
        effects: {
          progressTime: 1,
          setFlags: { found_scarf: true, binned_scarf: true },
        },
      },
    ],
    onEnter: (state) => {
      const rules = state.discoveredRules.includes(6)
        ? state.discoveredRules
        : [...state.discoveredRules, 6];
      return { discoveredRules: rules };
    },
  },

  /* ── Leave scarf on bench ── */
  leave_scarf_bench: {
    id: "leave_scarf_bench",
    location: "bench",
    atmosphere: "eerie",
    narratives: [
      "你小心翼翼將黑色絲巾攤開喺長凳上面。",
      "佢攤喺度嘅樣⋯⋯好似一個人形嘅輪廓。頭、肩膀、手臂。",
      "你唔敢再望。轉身，行向門口。",
    ],
    choices: [
      {
        text: "離開洗衣店",
        nextScene: "final_leave_check",
        style: "safe",
        effects: { progressTime: 1, setLocation: "entrance" as Location },
      },
    ],
  },

  /* ── Leave scarf in bin ── */
  leave_scarf_bin: {
    id: "leave_scarf_bin",
    location: "main_floor",
    atmosphere: "eerie",
    narratives: [
      "你行到門口，將絲巾扔入垃圾桶。",
      "垃圾桶蓋落下嘅一刻⋯⋯你聽到好似有人喺入面低聲講「返嚟」。",
      "⋯⋯你催眠自己嗰句係想像。",
    ],
    choices: [
      {
        text: "離開洗衣店",
        nextScene: "final_leave_check",
        style: "safe",
        effects: { progressTime: 1, setLocation: "entrance" as Location },
      },
    ],
  },

  /* ── Take the scarf ── */
  take_scarf: {
    id: "take_scarf",
    location: "main_floor",
    atmosphere: "danger",
    narratives: [
      "你將黑色絲巾塞入袋。只係一條絲巾。有咩好驚。",
      "⋯⋯但你覺得袋重咗。同一條絲巾嘅重量唔成比例噉重。",
      "而且⋯⋯你聞到一種好淡嘅味道。似花？又似⋯⋯泥土？",
    ],
    choices: [
      {
        text: "算啦，快啲走",
        nextScene: "final_leave_check_scarf",
        style: "warning",
        effects: { progressTime: 1, setLocation: "entrance" as Location },
      },
    ],
  },

  /* ═══════════════════════ FINAL LEAVE CHECKS ═══════════════════════ */
  final_leave_check: {
    id: "final_leave_check",
    location: "entrance",
    atmosphere: "normal",
    narratives: [
      "你行到門口。推開門。鈴鐺最後叮噹一聲。",
      "你踏出去。凌晨嘅空氣包圍你。街上冇人、冇車。只有遠處偶爾嘅野貓叫聲。",
      "你回頭望咗一眼洗衣店。日光燈仲亮住。",
      "長凳上面——如果你放咗絲巾——佢已經唔見咗。",
    ],
    choices: [],
    onEnter: (state) => {
      const v = state.violations.length;
      if (v === 0) return { ending: "perfect" };
      if (v <= 2 && !state.violations.includes("took_scarf")) return { ending: "safe" };
      return { ending: "uneasy" };
    },
  },

  final_leave_check_scarf: {
    id: "final_leave_check_scarf",
    location: "entrance",
    atmosphere: "danger",
    narratives: [
      "你推開門。街上好靜。",
      "你行咗幾步⋯⋯然後覺得有嘢唔對。",
      "你嘅影子⋯⋯比你長。而且佢嘅形狀⋯⋯唔似你。更幼、更長、有啲⋯⋯彎曲。",
      "你開始跑。影子跟住你。但你跑得越快，影子越近。",
      "你衝到返屋企嘅路口。鎖匙都快跌咗。",
      "你喺門口回頭——街上乜都冇。",
      "⋯⋯",
      "你入屋著燈。將啲衫掏出嚟。黑色絲巾⋯⋯唔見咗。",
      "但你張床上面⋯⋯有一條黑色絲巾。摺得整整齊齊。",
      "「它」已經入咗屋。",
    ],
    choices: [],
    onEnter: () => ({ ending: "followed" }),
  },

  leave_with_wet: {
    id: "leave_with_wet",
    location: "entrance",
    atmosphere: "normal",
    narratives: [
      "你決定唔烘。濕住啲衫抱喺手上。",
      "數返⋯⋯數目正確。冇多冇少。",
      "你走向門口。",
    ],
    choices: [
      {
        text: "離開",
        nextScene: "final_leave_check",
        style: "safe",
        effects: { progressTime: 1 },
      },
    ],
  },

  /* ═══════════════════════ ENDINGS ═══════════════════════ */
  ending_flee_without_clothes: {
    id: "ending_flee_without_clothes",
    location: "outside",
    atmosphere: "eerie",
    narratives: [
      "你決定唔要啲衫。轉身就走。",
      "凌晨嘅街道空無一人。你成功離開咗洗衣店。",
      "但你留喺入面嘅衫⋯⋯永遠唔會有人嚟攞。",
      "第二日朝早，洗衣店嘅垃圾桶入面多咗一堆⋯⋯冰凍嘅衫。",
    ],
    choices: [],
    onEnter: () => ({ ending: "abandoned" }),
  },

  /* ═══════════════════════ DISCOVERY / TRUTH SCENES ═══════════════════════ */
  discover_rule2: {
    id: "discover_rule2",
    location: "machine_row",
    atmosphere: "danger",
    narratives: [
      "你記得守則第二條嘅內容。4 號機⋯⋯紅色嘅衣物⋯⋯",
      "呢個守則唔係講普通嘅「維修中」。佢係喺警告你——4 號機入面嘅嘢，唔係衫。",
    ],
    choices: [
      {
        text: "繼續",
        nextScene: "find_machine",
        style: "normal",
      },
    ],
    onEnter: (state) => {
      const rules = state.discoveredRules.includes(2)
        ? state.discoveredRules
        : [...state.discoveredRules, 2];
      return { discoveredRules: rules };
    },
  },

  /* ── Truth ending (all rules discovered) ── */
  ending_truth: {
    id: "ending_truth",
    location: "outside",
    atmosphere: "eerie",
    narratives: [
      "你企喺凌晨嘅街上，腦海入面翻轉成個經歷。",
      "4 號機連接嘅唔係水管。鏡入面嘅唔係倒影。烘乾機抽取嘅唔係水分。求救聲唔係幻覺。黑色絲巾係死者嘅遺物。",
      "呢間洗衣店⋯⋯建立喺一個「重疊空間」上。",
      "深夜嘅時候，兩個世界嘅邊界變得模糊。",
      "你忽然理解——牆上嗰張黃色嘅守則，係無數個受害者用生命換返嚟嘅。",
    ],
    choices: [],
    onEnter: () => ({ ending: "truth" }),
  },
};
