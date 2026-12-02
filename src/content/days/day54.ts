import type { Day, RoleplayChoice } from '../types'

const c7: RoleplayChoice[] = [
  { en: "I'll send it by next Wednesday.", zh: '我下週三前寄給你。', next: 'n8a' },
  { en: "I'll reply by Friday with the next steps.", zh: '我週五前回覆你下一步。', next: 'n8b' },
  { en: "Give me a few days. I'll confirm the date by email tomorrow.", zh: '給我幾天時間。我明天用 email 跟你確認日期。', next: 'n8c' },
]

const c6: RoleplayChoice[] = [
  { en: 'I need to confirm the pilot details with my manager. Then I will send a proposal and a quotation.', zh: '我需要跟主管確認試點的細節。然後我會寄提案和報價單給你。', next: 'n7a' },
  { en: "Please send me the facility name and the delivery address. I'll prepare the proposal.", zh: '請把機構名稱和收件地址寄給我，我來準備提案。', next: 'n7b' },
  { en: "Let's write the scope and timeline in an email, so we both agree.", zh: '我們把範圍和時程寫在 email 裡，讓雙方都同意。', next: 'n7c' },
]

const c5: RoleplayChoice[] = [
  { en: 'Who will take care of the installation on your side?', zh: '你們這邊誰會負責安裝？', next: 'n6a' },
  { en: "The fall sensor is wall-mounted, powered by USB Type-C, and uses Wi-Fi. For the presence sensor, I'll check what installation guide we can send.", zh: '跌倒偵測器是壁掛式，用 USB Type-C 供電，使用 Wi-Fi。人體存在感測器的安裝指南，我會確認可以寄什麼給你。', next: 'n6b' },
  { en: 'I will check if our engineer can join a video call to help your technician.', zh: '我會確認我們的工程師能不能參加視訊，協助你們的技師。', next: 'n6c' },
]

const c4: RoleplayChoice[] = [
  { en: 'How will you collect feedback from the staff?', zh: '你們要怎麼收集員工的回饋？', next: 'n5a' },
  { en: 'I suggest a short weekly check-in call. We can review the activity records together.', zh: '我建議每週開一個簡短的確認通話。我們可以一起看活動紀錄。', next: 'n5b' },
  { en: 'The platform has daily and weekly activity records. They can help you compare results.', zh: '平台有每日和每週的活動紀錄，可以幫你們比較結果。', next: 'n5c' },
]

const c3: RoleplayChoice[] = [
  { en: 'How long would you like to run the pilot?', zh: '你們希望試點進行多久？', next: 'n4a' },
  { en: 'Eight weeks is a good time to see daily use. Would you like to start soon?', zh: '八週可以看到日常使用的情況。你們希望盡快開始嗎？', next: 'n4b' },
  { en: "I'll check the schedule with my team. When would you like to start?", zh: '我會跟我的團隊確認時程。你們希望什麼時候開始？', next: 'n4c' },
]

const c2: RoleplayChoice[] = [
  { en: 'So, to confirm, that is twenty units: twelve fall sensors and eight presence sensors.', zh: '所以確認一下，總共二十台：十二個跌倒偵測器和八個人體存在感測器。', next: 'n3a' },
  { en: 'The Fall & Posture Sensor handles fall events, and the Human Presence Sensor handles daily activity. That is a good mix.', zh: '跌倒偵測器負責跌倒事件，人體存在感測器負責日常活動。這個組合很好。', next: 'n3b' },
  { en: 'Could you send me a list of the rooms? It will help me plan.', zh: '可以把房間清單寄給我嗎？這樣有助於我規劃。', next: 'n3c' },
]

const c1: RoleplayChoice[] = [
  { en: "That's great news. Let's go over the scope of the pilot.", zh: '這是好消息。我們來看看試點的範圍。', next: 'n2a' },
  { en: 'Thank you, Daniel. May I ask which facility the pilot would be in?', zh: '謝謝你，Daniel。可以請問試點會在哪一家機構嗎？', next: 'n2b' },
  { en: 'That sounds good. I need to check with my manager, but I can help you plan it.', zh: '聽起來很好。我需要跟主管確認，但我可以幫你一起規劃。', next: 'n2c' },
]

const bye: RoleplayChoice[] = [
  { en: 'Thank you, Daniel. This is an exciting step.', zh: '謝謝你，Daniel。這是令人興奮的一步。', next: null },
  { en: 'Talk to you soon. Have a great evening!', zh: '很快再聊。祝你有個愉快的晚上！', next: null },
  { en: 'Thank you for your trust, Daniel. Speak soon!', zh: '謝謝你的信任，Daniel。很快再聊！', next: null },
]

export const day54: Day = {
  day: 54,
  title: '談試點專案',
  scene: '視訊會議，Daniel 想先試二十台',
  emoji: '🧪',
  goal: '和客人把試點談清楚：範圍、時間、怎麼收集回饋、誰負責安裝，並且複誦確認。',
  phrases: [
    { id: 'd54-1', en: "Let's go over the scope of the pilot.", zh: '我們來看看試點的範圍。', note: 'scope 是範圍。談專案一開始先確認範圍，後面才不會有誤會。' },
    { id: 'd54-2', en: 'How long would you like to run it?', zh: '你們希望進行多久？', note: '問時間長度。時程要由客人先提，你再回去跟主管確認可不可行。' },
    { id: 'd54-3', en: 'How will you collect feedback from the staff?', zh: '你們要怎麼收集員工的回饋？', note: '試點要有「怎麼算成功」。問回饋方式，等於幫客人把試點做完整。' },
    { id: 'd54-4', en: 'Who will take care of the installation?', zh: '誰會負責安裝？', note: '在客人那邊的安裝由誰做，要在試點開始前講清楚。' },
    { id: 'd54-5', en: 'So, to confirm, that is twenty units at one facility.', zh: '所以確認一下，是一家機構、二十台。', note: '用 So, to confirm 複誦數字是好習慣。台灣業務最常漏掉這一步。' },
  ],
  dialogue: {
    title: 'Daniel 想先試二十台',
    lines: [
      { who: 'them', en: "Hi Queeni. Good to see you again. We have good news on our side.", zh: '嗨 Queeni。很高興再見到你。我們這邊有好消息。' },
      { who: 'you', en: "Hi Daniel! Good to see you too. What's the news?", zh: '嗨 Daniel！我也很高興見到你。是什麼消息？' },
      { who: 'them', en: 'Our team wants to start with a pilot before a bigger order. We would like to test twenty units at one aged care facility.', zh: '我們團隊想在下大單之前先做試點。我們想在一家老人照護機構測試二十台。' },
      { who: 'you', en: "That's great news. Let's go over the scope of the pilot.", zh: '這是好消息。我們來看看試點的範圍。' },
      { who: 'them', en: 'Sure. Twelve Fall & Posture Sensors in the resident rooms, and eight Human Presence Sensors in the common areas.', zh: '好。十二個 Fall & Posture Sensor 放在住民房間，八個 Human Presence Sensor 放在公共區域。' },
      { who: 'you', en: 'So, to confirm, that is twenty units at one facility: twelve fall sensors and eight presence sensors.', zh: '所以確認一下，是一家機構、二十台：十二個跌倒偵測器和八個人體存在感測器。' },
      { who: 'them', en: 'Exactly.', zh: '沒錯。' },
      { who: 'you', en: 'How long would you like to run it?', zh: '你們希望進行多久？' },
      { who: 'them', en: 'About eight weeks. We want enough time to see real daily use.', zh: '大約八週。我們想要足夠的時間看到真實的日常使用情況。' },
      { who: 'you', en: 'Eight weeks, got it. How will you collect feedback from the staff?', zh: '八週，了解。你們要怎麼收集員工的回饋？' },
      { who: 'them', en: 'Our care manager will ask the nurses for short feedback every week. We will also check the activity records on the platform.', zh: '我們的照護經理會每週請護理師給簡短的回饋。我們也會看平台上的活動紀錄。' },
      { who: 'you', en: "That sounds good. The platform keeps daily and weekly activity records, so you can compare them with the nurses' feedback.", zh: '聽起來不錯。平台有每日和每週的活動紀錄，你們可以拿來跟護理師的回饋比較。' },
      { who: 'them', en: 'Perfect. What about the installation?', zh: '太好了。那安裝呢？' },
      { who: 'you', en: 'Who will take care of the installation on your side?', zh: '你們這邊誰會負責安裝？' },
      { who: 'them', en: 'Our technician in Melbourne can do it. Is it complicated?', zh: '我們在墨爾本的技師可以做。會很複雜嗎？' },
      { who: 'you', en: 'The fall sensor is wall-mounted, powered by USB Type-C, and uses Wi-Fi. I will check the presence sensor setup, and see if our engineer can join a video call to help your technician.', zh: '跌倒偵測器是壁掛式，用 USB Type-C 供電，使用 Wi-Fi。人體存在感測器的安裝方式我會確認，也會看我們的工程師能不能參加視訊，協助你們的技師。' },
      { who: 'them', en: 'That would be great. I guess we need Wi-Fi in every room.', zh: '那太好了。我想我們每個房間都需要有 Wi-Fi。' },
      { who: 'you', en: 'Yes, the fall sensor uses Wi-Fi, so please check the signal where each one goes. I will confirm the presence sensor details.', zh: '對，跌倒偵測器使用 Wi-Fi，所以請檢查每一台安裝位置的訊號。人體存在感測器的細節我會確認。' },
      { who: 'them', en: 'Understood. What do you need from us to get started?', zh: '了解。你需要我們提供什麼才能開始？' },
      { who: 'you', en: 'I need to confirm the pilot details with my manager. Then I will send you a proposal and a quotation.', zh: '我需要跟主管確認試點的細節。然後我會寄提案和報價單給你。' },
      { who: 'them', en: 'When can we expect it?', zh: '我們什麼時候可以收到？' },
      { who: 'you', en: 'I will send it by next Wednesday. Could you send me the facility name and the delivery address?', zh: '我下週三前寄給你。你可以把機構名稱和收件地址寄給我嗎？' },
      { who: 'them', en: "Sure, I'll email them today.", zh: '好，我今天會用 email 寄給你。' },
      { who: 'you', en: 'Thank you, Daniel. This is an exciting step.', zh: '謝謝你，Daniel。這是令人興奮的一步。' },
    ],
  },
  quiz: [
    {
      q: 'Daniel 想在試點先測試多少台？',
      options: ['二十台', '十台', '五十台'],
      answer: 0,
    },
    {
      q: '試點預計進行多久？',
      options: ['四週', '六個月', '八週'],
      answer: 2,
    },
    {
      q: '試點的安裝由誰負責？',
      options: ['Queeni 飛去澳洲安裝', 'Daniel 在墨爾本的技師', '住民自己安裝'],
      answer: 1,
    },
    {
      q: 'Queeni 接下來要做什麼？',
      options: ['跟主管確認後，下週三前寄提案和報價單', '馬上出貨', '請 Daniel 先付款'],
      answer: 0,
    },
  ],
  roleplay: {
    intro: 'Daniel 回來了，他想在一家機構先試二十台。你要幫他把試點談清楚：範圍、時程、怎麼收集回饋、誰負責安裝。不要報價，也不要承諾交期；細節都跟主管確認後再回覆。',
    start: 'n1',
    outro: '試點談得很完整：範圍、時間、回饋方式、安裝由誰做、你接下來要做什麼，都講清楚了。把細節說清楚，正是讓客人放心下第一單的關鍵。',
    nodes: [
      {
        id: 'n1',
        theyEn: "Hi Queeni! We'd like to start with a pilot: about twenty units at one facility. What do you think?",
        theyZh: '嗨 Queeni！我們想先做一個試點：在一家機構大約二十台。你覺得怎麼樣？',
        choices: c1,
      },
      {
        id: 'n2a',
        theyEn: "Sure. I'm thinking twelve Fall & Posture Sensors for the resident rooms and eight Human Presence Sensors for the common areas. Does that sound right?",
        theyZh: '好。我想十二個 Fall & Posture Sensor 放住民房間，八個 Human Presence Sensor 放公共區域。這樣聽起來合適嗎？',
        choices: c2,
      },
      {
        id: 'n2b',
        theyEn: "A mid-size facility near Melbourne with about eighty residents. I'd like twelve fall sensors and eight presence sensors. Does that sound right?",
        theyZh: '墨爾本附近的一家中型機構，大約八十位住民。我想要十二個跌倒偵測器和八個人體存在感測器。這樣合適嗎？',
        choices: c2,
      },
      {
        id: 'n2c',
        theyEn: "Thanks, that helps. My plan is twelve fall sensors and eight presence sensors. Does that sound right to you?",
        theyZh: '謝謝，這很有幫助。我的計畫是十二個跌倒偵測器和八個人體存在感測器。你覺得合適嗎？',
        choices: c2,
      },
      {
        id: 'n3a',
        theyEn: "Yes, that's right. Now, about the timing of the pilot.",
        theyZh: '對，沒錯。接下來，談談試點的時間。',
        choices: c3,
      },
      {
        id: 'n3b',
        theyEn: 'Exactly why I chose that mix. Now, about the timing of the pilot.',
        theyZh: '這正是我選這個組合的原因。接下來，談談試點的時間。',
        choices: c3,
      },
      {
        id: 'n3c',
        theyEn: "Of course, I'll ask the facility manager for the room list. Now, about the timing of the pilot.",
        theyZh: '當然，我會請機構經理提供房間清單。接下來，談談試點的時間。',
        choices: c3,
      },
      {
        id: 'n4a',
        theyEn: 'About eight weeks. We want enough time to see real daily use. Next, how should we measure the results?',
        theyZh: '大約八週。我們想要足夠的時間看到真實的日常使用。接下來，我們該怎麼衡量結果？',
        choices: c4,
      },
      {
        id: 'n4b',
        theyEn: "Eight weeks sounds right to me, and yes, I'd like to start soon. Next, how should we measure the results?",
        theyZh: '八週我覺得合適，而且對，我希望盡快開始。接下來，我們該怎麼衡量結果？',
        choices: c4,
      },
      {
        id: 'n4c',
        theyEn: "Ideally in about six weeks, and we'd test for eight weeks. Next, how should we measure the results?",
        theyZh: '最好是大約六週後，然後測試八週。接下來，我們該怎麼衡量結果？',
        choices: c4,
      },
      {
        id: 'n5a',
        theyEn: 'Our care manager will ask the nurses for short feedback every week. And the platform records will help. What about the installation?',
        theyZh: '我們的照護經理會每週請護理師給簡短回饋，平台紀錄也會有幫助。那安裝呢？',
        choices: c5,
      },
      {
        id: 'n5b',
        theyEn: "A weekly call is a good idea. It keeps everyone on the same page. What about the installation?",
        theyZh: '每週通話是個好主意，可以讓大家保持同步。那安裝呢？',
        choices: c5,
      },
      {
        id: 'n5c',
        theyEn: "Good, we'll compare the records with the nurses' feedback. What about the installation?",
        theyZh: '好，我們會把紀錄跟護理師的回饋做比較。那安裝呢？',
        choices: c5,
      },
      {
        id: 'n6a',
        theyEn: 'Our technician in Melbourne can do it. He has installed other devices before. What do you need from us to get started?',
        theyZh: '我們在墨爾本的技師可以做。他之前裝過其他設備。你需要我們提供什麼才能開始？',
        choices: c6,
      },
      {
        id: 'n6b',
        theyEn: "Thanks, an installation guide would help our technician a lot. What do you need from us to get started?",
        theyZh: '謝謝，安裝指南對我們的技師會很有幫助。你需要我們提供什麼才能開始？',
        choices: c6,
      },
      {
        id: 'n6c',
        theyEn: "A video call would be great. Our technician is good, but he'd like some support. What do you need from us to get started?",
        theyZh: '視訊會很棒。我們的技師很不錯，但他會希望有些支援。你需要我們提供什麼才能開始？',
        choices: c6,
      },
      {
        id: 'n7a',
        theyEn: "That's clear, thank you. I like that you check with your manager first. When can we expect the proposal?",
        theyZh: '很清楚，謝謝你。我喜歡你先跟主管確認。我們什麼時候可以收到提案？',
        choices: c7,
      },
      {
        id: 'n7b',
        theyEn: "I'll email both today. It's a small facility, so that's easy. When can we expect the proposal?",
        theyZh: '我今天會寄兩項資料。這是一家小機構，很簡單。我們什麼時候可以收到提案？',
        choices: c7,
      },
      {
        id: 'n7c',
        theyEn: "Good idea. A written plan helps everyone. When can we expect the proposal?",
        theyZh: '好主意。書面計畫對大家都有幫助。我們什麼時候可以收到提案？',
        choices: c7,
      },
      {
        id: 'n8a',
        theyEn: "Wednesday is perfect. We'll review it as a team on Thursday. Thank you, Queeni.",
        theyZh: '週三很好。我們週四會一起討論。謝謝你，Queeni。',
        choices: bye,
      },
      {
        id: 'n8b',
        theyEn: "Friday is fine. I'll wait for your email. Thank you, Queeni.",
        theyZh: '週五可以。我會等你的 email。謝謝你，Queeni。',
        choices: bye,
      },
      {
        id: 'n8c',
        theyEn: "No problem. Just let me know the date. Thank you, Queeni.",
        theyZh: '沒問題。告訴我日期就好。謝謝你，Queeni。',
        choices: bye,
      },
    ],
  },
  freeTalk: {
    prompt: '假設客人要先做一個試點。用 30 秒向客人複述試點計畫：幾台、多久、誰安裝，並說明你接下來要做什麼。',
    hints: ['So, to confirm, that is ___ units at ___.', 'The pilot will run for ___ weeks.', 'I will ___ by ___.'],
  },
  youtube: {
    label: '想多聽一點：怎麼規劃產品試點',
    url: 'https://www.youtube.com/results?search_query=product+pilot+project+planning+english+meeting',
  },
}
