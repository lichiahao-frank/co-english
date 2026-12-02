import type { Day, RoleplayChoice } from '../types'

const endChoices: RoleplayChoice[] = [
  { en: "Thank you for visiting, Andrew. I'll email you the datasheet and the answers by Friday.", zh: '謝謝你來訪，Andrew。我週五前會 email 規格表和答覆給你。', next: null },
  { en: "It was a pleasure to meet you, Andrew. Let's stay in touch!", zh: '很榮幸認識你，Andrew。保持聯絡！', next: null },
]

export const day37: Day = {
  day: 37,
  title: '驗收：3 分鐘完整產品介紹',
  scene: '來訪的買家請你完整介紹公司和產品',
  emoji: '🎓',
  goal: '把 Good Way 和兩個產品完整介紹一遍，再回答幾個追問，不知道的就老實說確認後回覆。',
  phrases: [
    { id: 'd37-1', en: 'Thank you for visiting us today. Let me give you a quick overview.', zh: '謝謝你今天來訪。讓我快速為你做個介紹。', note: '客人來訪或視訊一開始的開場。quick overview 就是簡短的整體介紹，讓客人知道接下來會講什麼。' },
    { id: 'd37-2', en: 'First, a few words about Good Way.', zh: '首先，簡單介紹一下 Good Way。', note: '介紹用 first、then、finally 排順序，客人比較容易跟上。換成你的真實情況再補充。' },
    { id: 'd37-3', en: 'Let me walk you through our two Smart Care sensors.', zh: '讓我帶你了解我們的兩款 Smart Care 感測器。', note: 'walk you through 是「一步一步帶你看過一遍」。換話題的時候用，很自然。' },
    { id: 'd37-4', en: 'Both sensors work with the CareCore ADLs platform.', zh: '兩款感測器都搭配 CareCore ADLs 平台。', note: '把兩款產品串在一起講，客人才會想到「整套」，而不是只買一個。' },
    { id: 'd37-5', en: 'What would you like to know more about?', zh: '你還想多了解哪一部分？', note: '介紹完不要只說 Any questions，問這句更具體，客人比較容易開口。' },
  ],
  dialogue: {
    title: 'Andrew 請你完整介紹公司和兩款產品',
    lines: [
      { who: 'them', en: "Hi Queeni, I'm Andrew Collins. I source care technology for a healthcare distributor in Europe. Could you give me a full overview?", zh: '嗨 Queeni，我是 Andrew Collins。我替歐洲一家醫療經銷商採購照護科技。你可以完整介紹一下嗎？' },
      { who: 'you', en: 'Welcome, Andrew. Thank you for visiting us today. Let me give you a quick overview.', zh: '歡迎，Andrew。謝謝你今天來訪。讓我快速為你做個介紹。' },
      { who: 'them', en: 'Great. Please start with the company.', zh: '好。請從公司開始。' },
      { who: 'you', en: 'First, a few words about Good Way. We are a Taiwan company in Xindian, New Taipei City.', zh: '首先，簡單介紹一下 Good Way。我們是台灣公司，在新北市新店。' },
      { who: 'you', en: 'We make docking stations, USB hubs, adapters, and video capture products, and we also have a Smart Care line.', zh: '我們做擴充基座、USB 集線器、轉接器和影像擷取產品，也有 Smart Care 產品線。' },
      { who: 'them', en: 'Do you only sell your own brand?', zh: '你們只賣自己的品牌嗎？' },
      { who: 'you', en: 'We also offer OEM, ODM, and private label. For North America, we have a subsidiary in California, GWC Technology.', zh: '我們也提供 OEM、ODM 和私牌服務。北美有加州的子公司 GWC Technology。' },
      { who: 'them', en: 'Good. Now tell me about Smart Care.', zh: '好。現在請說說 Smart Care。' },
      { who: 'you', en: 'Let me walk you through our two Smart Care sensors.', zh: '讓我帶你了解我們的兩款 Smart Care 感測器。' },
      { who: 'you', en: 'The Fall & Posture Sensor detects falls and posture. Nobody has to wear a device or press a button.', zh: '跌倒偵測器可以偵測跌倒和姿勢。不需要有人戴裝置或按按鈕。' },
      { who: 'them', en: 'And the other one?', zh: '那另一款呢？' },
      { who: 'you', en: "The Human Presence Sensor shows whether someone is in the room, even when they're still. It can tell people from pets.", zh: '人體存在感測器會顯示房間裡有沒有人，即使人靜止不動也偵測得到。它分得出人跟寵物。' },
      { who: 'them', en: 'How do the two work together in practice?', zh: '實際上兩款怎麼搭配使用？' },
      { who: 'you', en: 'One handles events, the other handles daily routines.', zh: '一個管事件，另一個管日常作息。' },
      { who: 'them', en: 'What about privacy?', zh: '隱私呢？' },
      { who: 'you', en: 'Both process everything on the device, and no raw images leave the device.', zh: '兩款都在裝置上完成處理，原始影像不會離開裝置。' },
      { who: 'them', en: 'And the software side?', zh: '那軟體方面呢？' },
      { who: 'you', en: 'Both sensors work with the CareCore ADLs platform. It has fall alerts, activity records, trends, and an API.', zh: '兩款感測器都搭配 CareCore ADLs 平台。它有跌倒警報、活動紀錄、趨勢分析和 API。' },
      { who: 'them', en: 'Does the Human Presence Sensor detect falls too?', zh: '人體存在感測器也能偵測跌倒嗎？' },
      { who: 'you', en: 'No. For fall detection, we recommend the Fall & Posture Sensor.', zh: '不行。要跌倒偵測的話，我們推薦跌倒偵測器。' },
      { who: 'them', en: 'Clear. What about price and lead time?', zh: '很清楚。那價格和交期呢？' },
      { who: 'you', en: "That's a good question. Let me check and get back to you. What would you like to know more about?", zh: '這是個好問題。我確認後再回覆你。你還想多了解哪一部分？' },
      { who: 'them', en: 'Mainly the platform. Could you send me the datasheet?', zh: '主要是平台。你可以寄規格表給我嗎？' },
      { who: 'you', en: "Of course. I'll email the datasheet and the answers by Friday.", zh: '當然。我週五前會 email 規格表和答覆給你。' },
    ],
  },
  quiz: [
    {
      q: 'Andrew 是做什麼的？',
      options: ['替歐洲一家醫療經銷商採購照護科技', '長照機構的護理師', '展覽的主辦人'],
      answer: 0,
    },
    {
      q: 'Queeni 怎麼說明兩款產品的分工？',
      options: ['一款給家庭，一款給機構', '一個管事件，另一個管日常作息', '一款便宜，一款貴'],
      answer: 1,
    },
    {
      q: 'Andrew 問人體存在感測器能不能偵測跌倒，Queeni 怎麼回答？',
      options: ['可以，兩款都能偵測跌倒', '不行，要跌倒偵測請選跌倒偵測器', '她不確定，要再確認'],
      answer: 1,
    },
    {
      q: 'Andrew 問價格和交期，Queeni 怎麼處理？',
      options: ['直接報價', '拒絕回答', '說確認後再回覆，並在週五前寄規格表和答覆'],
      answer: 2,
    },
  ],
  roleplay: {
    intro: '第五週驗收！買家 Andrew 來訪，請你完整介紹 Good Way 和兩款產品，並回答幾個追問：兩款差別、隱私、安裝、跌倒偵測、價格、OEM。用這一週學到的全部內容。',
    start: 'n1',
    outro: '一週前你還在學怎麼講自己的公司，現在你能從公司、兩款產品、隱私、安裝，講到下一步。這個架構，就是你每一場客戶會議的骨架。台北的章蓋好了！',
    nodes: [
      {
        id: 'n1',
        theyEn: 'Hi Queeni, I have about three minutes. Could you give me a quick overview of Good Way?',
        theyZh: '嗨 Queeni，我大約有三分鐘。你可以快速介紹一下 Good Way 嗎？',
        choices: [
          { en: 'Thank you for visiting us today. Let me give you a quick overview.', zh: '謝謝你今天來訪。讓我快速為你做個介紹。', next: 'n2' },
          { en: 'Sure. First, a few words about Good Way.', zh: '好的。首先，簡單介紹一下 Good Way。', next: 'n2' },
          { en: 'Sorry, do you want the company first, or the products first?', zh: '不好意思，你想先聽公司，還是先聽產品？', next: 'n1-ask' },
        ],
      },
      {
        id: 'n1-ask',
        theyEn: 'Company first, then the products, please.',
        theyZh: '請先講公司，再講產品。',
        choices: [
          { en: 'Of course. First, a few words about Good Way.', zh: '當然。首先，簡單介紹一下 Good Way。', next: 'n2' },
          { en: "Sure. I'll start with the company, then the two Smart Care sensors.", zh: '好。我從公司開始，再說兩款 Smart Care 感測器。', next: 'n2' },
        ],
      },
      {
        id: 'n2',
        theyEn: "Good. What does Good Way make, and where are you based?",
        theyZh: '好。Good Way 做什麼產品？你們在哪裡？',
        choices: [
          { en: 'We are in Xindian, New Taipei City. We make docking stations and USB hubs, and we also have a Smart Care line.', zh: '我們在新北市新店。我們做擴充基座和 USB 集線器，也有 Smart Care 產品線。', next: 'n3' },
          { en: 'We are a Taiwan company. Our products include adapters, video capture, and Smart Care sensors.', zh: '我們是台灣公司。產品包括轉接器、影像擷取和 Smart Care 感測器。', next: 'n3' },
          { en: 'We also have a subsidiary in California, GWC Technology, for North America.', zh: '我們在加州也有子公司 GWC Technology，負責北美。', next: 'n3' },
        ],
      },
      {
        id: 'n3',
        theyEn: 'Interesting. Do you only sell your own brand?',
        theyZh: '有意思。你們只賣自己的品牌嗎？',
        choices: [
          { en: 'We also offer OEM, ODM, and private label.', zh: '我們也提供 OEM、ODM 和私牌服務。', next: 'n4' },
          { en: 'Private label is possible. The details depend on the project, so let me check with my team.', zh: '私牌是可以的。細節要看專案，我先跟同事確認。', next: 'n4' },
          { en: 'Are you interested in private label?', zh: '你對私牌有興趣嗎？', next: 'n3-q' },
        ],
      },
      {
        id: 'n3-q',
        theyEn: 'Possibly. We may want our own brand later. Now, tell me about the sensors.',
        theyZh: '有可能。我們之後也許想用自己的品牌。現在請說說感測器。',
        choices: [
          { en: 'Good to know. Let me walk you through our two Smart Care sensors.', zh: '了解。讓我帶你了解我們的兩款 Smart Care 感測器。', next: 'n4' },
          { en: "Thanks. I'll note that. First, the Fall & Posture Sensor.", zh: '謝謝。我記下來。先說跌倒偵測器。', next: 'n4' },
        ],
      },
      {
        id: 'n4',
        theyEn: 'Please tell me about the two sensors. What do they do?',
        theyZh: '請說說這兩款感測器。它們各做什麼？',
        choices: [
          { en: 'The Fall & Posture Sensor detects falls and posture. Nobody has to wear a device or press a button.', zh: '跌倒偵測器可以偵測跌倒和姿勢。不需要有人戴裝置或按按鈕。', next: 'n5' },
          { en: "The Human Presence Sensor shows whether someone is in the room, even when they're still.", zh: '人體存在感測器會顯示房間裡有沒有人，即使人靜止不動也偵測得到。', next: 'n5' },
          { en: 'One handles events, the other handles daily routines.', zh: '一個管事件，另一個管日常作息。', next: 'n5' },
        ],
      },
      {
        id: 'n5',
        theyEn: 'Does the Human Presence Sensor detect falls too?',
        theyZh: '人體存在感測器也能偵測跌倒嗎？',
        choices: [
          { en: 'No. For fall detection, we recommend the Fall & Posture Sensor.', zh: '不行。要跌倒偵測的話，我們推薦跌倒偵測器。', next: 'n6' },
          { en: 'No, it does not. The Human Presence Sensor is for daily routines, like activity and inactivity alerts.', zh: '不行。人體存在感測器管的是日常作息，例如活動紀錄和太久沒活動的警報。', next: 'n6' },
          { en: 'Sorry, could you say that again? Do you mean detect a fall event?', zh: '不好意思，可以再說一次嗎？你是指偵測跌倒事件嗎？', next: 'n5-repeat' },
        ],
      },
      {
        id: 'n5-repeat',
        theyEn: 'Yes. If someone falls, will the Human Presence Sensor catch it?',
        theyZh: '對。如果有人跌倒，人體存在感測器能偵測到嗎？',
        choices: [
          { en: 'No. Fall events are handled by the Fall & Posture Sensor.', zh: '不行。跌倒事件由跌倒偵測器處理。', next: 'n6' },
          { en: 'No, it has no fall detection. We recommend the Fall & Posture Sensor for that.', zh: '不行，它沒有跌倒偵測。這個我們推薦跌倒偵測器。', next: 'n6' },
        ],
      },
      {
        id: 'n6',
        theyEn: 'Clear. Our customers are very careful about privacy. What do the sensors send out?',
        theyZh: '很清楚。我們的客人非常注重隱私。感測器會送出什麼？',
        choices: [
          { en: 'Both process everything on the device, and no raw images leave the device.', zh: '兩款都在裝置上完成處理，原始影像不會離開裝置。', next: 'n7' },
          { en: 'They only send event and status data.', zh: '它們只送出事件與狀態資料。', next: 'n7' },
          { en: 'I can send you a short privacy explanation to share with your customers.', zh: '我可以寄一份簡短的隱私說明讓你分享給客人。', next: 'n7' },
        ],
      },
      {
        id: 'n7',
        theyEn: 'Good. How are they installed, and how far can the fall sensor detect?',
        theyZh: '好。怎麼安裝？跌倒偵測器可以偵測多遠？',
        choices: [
          { en: 'The fall sensor mounts on the wall, uses USB Type-C power, and connects over Wi-Fi. It detects up to six meters under specified installation conditions.', zh: '跌倒偵測器是壁掛式，用 USB Type-C 供電，透過 Wi-Fi 連線。在指定的安裝條件下，最遠可偵測六公尺。', next: 'n8' },
          { en: 'The fall sensor is wall-mounted with USB Type-C power. For the exact range conditions, I will send the datasheet.', zh: '跌倒偵測器是壁掛式，用 USB Type-C 供電。確切的範圍條件我會寄規格表給你。', next: 'n8' },
          { en: "Up to six meters under specified installation conditions. I'll check the conditions with engineering.", zh: '在指定的安裝條件下最遠六公尺。條件我會問工程團隊。', next: 'n8' },
        ],
      },
      {
        id: 'n8',
        theyEn: 'Thanks. What about price, lead time, and minimum order quantity?',
        theyZh: '謝謝。價格、交期和最低訂購量呢？',
        choices: [
          { en: "That's a good question. Let me check and get back to you.", zh: '這是個好問題。我確認後再回覆你。', next: 'n9' },
          { en: 'Price depends on quantity. How many units are you thinking about?', zh: '價格要看數量。你大概想要幾台？', next: 'n9-qty' },
          { en: "I'll ask my manager and put it all in a quotation.", zh: '我問主管，全部寫進報價單。', next: 'n9' },
        ],
      },
      {
        id: 'n9-qty',
        theyEn: 'Maybe fifty units for a first test. I will confirm by email.',
        theyZh: '也許五十台先做測試。我會用 email 確認。',
        choices: [
          { en: "Thank you. I'll check with my manager and send a quotation.", zh: '謝謝。我問主管後寄報價單給你。', next: 'n9' },
          { en: 'Let me repeat that: fifty units for a first test. Is that right?', zh: '我複誦一下：五十台先做測試。對嗎？', next: 'n9' },
        ],
      },
      {
        id: 'n9',
        theyEn: 'Thank you, that was a clear overview. What is the next step?',
        theyZh: '謝謝你，這是很清楚的介紹。下一步是什麼？',
        choices: [
          { en: 'What would you like to know more about? I can send the datasheet and set up a longer call.', zh: '你還想多了解哪一部分？我可以寄規格表，也可以安排一場較長的會議。', next: 'n10' },
          { en: "I'll email the datasheet and the answers by Friday.", zh: '我週五前會 email 規格表和答覆。', next: 'n10' },
          { en: "Could you send me your requirements by email? Then I'll prepare a proposal.", zh: '可以請你用 email 把需求寄給我嗎？我再準備提案。', next: 'n10' },
        ],
      },
      {
        id: 'n10',
        theyEn: 'Sounds good. Thank you for your time today.',
        theyZh: '好。謝謝你今天的時間。',
        choices: endChoices,
      },
    ],
  },
  freeTalk: {
    prompt: '驗收日：假裝來訪的買家請你介紹。用 60 秒說完：Good Way 是什麼公司、兩款感測器各做什麼、它們怎麼分工，最後問對方想多了解什麼。盡量不看提示，錄下來聽聽看。',
    hints: ['First, a few words about ___.', 'The Fall & Posture Sensor ___, and the Human Presence Sensor ___.', 'What would you like to know more about?'],
    seconds: 60,
  },
  youtube: {
    label: '想多聽一點：怎麼做簡短的產品介紹',
    url: 'https://www.youtube.com/results?search_query=product+pitch+in+english+sales+presentation+overview',
  },
}
