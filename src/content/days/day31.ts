import type { Day, RoleplayChoice } from '../types'

const smartChoices: RoleplayChoice[] = [
  { en: "We have two sensors. One detects falls, and the other detects if someone is in the room.", zh: '我們有兩款感測器。一款偵測跌倒，另一款偵測房間裡有沒有人。', next: 'n4' },
  { en: "They are sensors for care environments. I can explain each one in a later call.", zh: '那是給照護環境用的感測器。之後的會議我可以一款一款說明。', next: 'n4' },
  { en: "They use Edge AI, so the sensors process data on the device.", zh: '它們用 Edge AI，所以資料在裝置本身處理。', next: 'n3-edge' },
]

const endChoices: RoleplayChoice[] = [
  { en: "Thank you for your time, Emma. Have a good day!", zh: '謝謝你的時間，Emma。祝你有美好的一天！', next: null },
  { en: "I'll look forward to it. Nice talking to you!", zh: '我很期待。很高興跟你聊！', next: null },
]

export const day31: Day = {
  day: 31,
  title: '業務版自我介紹：Good Way 是做什麼的',
  scene: '第一次跟海外新聯絡人視訊',
  emoji: '🏢',
  goal: '第一次跟海外客人視訊，能說出你是誰、公司做什麼、為什麼做照護產品。',
  phrases: [
    { id: 'd31-1', en: "Nice to meet you. I'm Queeni, from Good Way Technology in Taiwan.", zh: '很高興認識你。我是 Queeni，來自台灣的 Good Way Technology。', note: '視訊一開始的標準開場。先講名字，再講公司，對方才記得住。' },
    { id: 'd31-2', en: 'We make docking stations and USB hubs, and we also have a Smart Care line.', zh: '我們做擴充基座和 USB 集線器，也有 Smart Care 產品線。', note: '先講客人可能聽過的主力產品，再帶出 Smart Care。docking station 就是筆電的擴充基座。' },
    { id: 'd31-3', en: 'We also offer OEM, ODM, and private label.', zh: '我們也提供 OEM、ODM 和私牌服務。', note: 'OEM 是幫對方代工他們的設計，ODM 是我們設計、對方貼牌，private label 就是私牌。經銷商很在意這點。' },
    { id: 'd31-4', en: 'Our goal is to support independent living and privacy.', zh: '我們的目標是支持獨立生活與隱私。', note: '客人問「為什麼做照護產品」時可以用。不確定公司的完整故事就不要亂編，老實說會再確認。' },
    { id: 'd31-5', en: 'Could you tell me a little about your company?', zh: '可以跟我說一下你們公司嗎？', note: '介紹完自己，一定要反問對方。業務要先聽懂客人，才知道該推哪個產品。' },
  ],
  dialogue: {
    title: '第一次視訊：Emma 想先了解 Good Way',
    lines: [
      { who: 'them', en: 'Hi Queeni, can you hear me okay?', zh: '嗨 Queeni，你聽得到我嗎？' },
      { who: 'you', en: "Yes, I can hear you. Nice to meet you. I'm Queeni, from Good Way Technology in Taiwan.", zh: '聽得到。很高興認識你。我是 Queeni，來自台灣的 Good Way Technology。' },
      { who: 'them', en: "Nice to meet you too. I'm Emma Walker. I'm a sourcing manager at a care-technology company in the UK.", zh: '我也很高興認識你。我是 Emma Walker，在英國一家照護科技公司擔任採購經理。' },
      { who: 'you', en: 'Thank you for taking the time to talk with me today.', zh: '謝謝你今天抽空跟我談。' },
      { who: 'them', en: "My pleasure. I found your website last week, and I'd like to understand your company first.", zh: '別客氣。我上週看到你們的網站，想先了解一下你們公司。' },
      { who: 'you', en: 'Of course. I work in sales, mainly with overseas customers.', zh: '當然。我是做業務的，主要跟海外客戶聯絡。' },
      { who: 'them', en: 'Great. So what does Good Way make?', zh: '好。那 Good Way 做什麼產品？' },
      { who: 'you', en: 'We make docking stations and USB hubs, and we also have a Smart Care line.', zh: '我們做擴充基座和 USB 集線器，也有 Smart Care 產品線。' },
      { who: 'them', en: 'Interesting. Docking stations and care products sound very different.', zh: '有意思。擴充基座和照護產品聽起來差很多。' },
      { who: 'you', en: 'That is true. Our Smart Care products are sensors for care environments.', zh: '確實。我們的 Smart Care 產品是給照護環境用的感測器。' },
      { who: 'them', en: 'What kind of sensors?', zh: '什麼樣的感測器？' },
      { who: 'you', en: 'We have two. One detects falls, and the other detects whether someone is in the room.', zh: '我們有兩款。一款偵測跌倒，另一款偵測房間裡有沒有人。' },
      { who: 'them', en: "I'd like to hear more about those later. First, why did Good Way start making care products?", zh: '之後我想多聽聽這兩款。不過先請問，Good Way 為什麼開始做照護產品？' },
      { who: 'you', en: 'Our goal is to support independent living and privacy.', zh: '我們的目標是支持獨立生活與隱私。' },
      { who: 'them', en: "That's a good goal. Is Good Way based in Taipei?", zh: '很好的目標。Good Way 是在台北嗎？' },
      { who: 'you', en: 'We are in Xindian, in New Taipei City. We also have a subsidiary in California for North America.', zh: '我們在新北市新店。在北美也有一間美國子公司，在加州。' },
      { who: 'them', en: 'Good to know. Do you only sell your own brand?', zh: '了解。你們只賣自己的品牌嗎？' },
      { who: 'you', en: 'We also offer OEM, ODM, and private label.', zh: '我們也提供 OEM、ODM 和私牌服務。' },
      { who: 'them', en: "That's useful. My company works with several care providers, and we're always looking for new technology.", zh: '這很有用。我們公司跟好幾家照護機構合作，一直在找新技術。' },
      { who: 'you', en: 'That sounds interesting. Could you tell me a little about your company?', zh: '聽起來很有意思。可以跟我說一下你們公司嗎？' },
      { who: 'them', en: 'Sure. We supply technology to about thirty care homes across the UK.', zh: '好。我們提供科技產品給英國大約三十家照護機構。' },
      { who: 'you', en: 'Thank you. That helps me understand what you need.', zh: '謝謝。這樣我更了解你們的需求了。' },
      { who: 'them', en: 'Could you send me an overview by email?', zh: '你可以用 email 寄一份簡介給我嗎？' },
      { who: 'you', en: "Yes, I'll send you one today. Thank you for your time, Emma.", zh: '可以，我今天就寄給你。謝謝你的時間，Emma。' },
    ],
  },
  quiz: [
    {
      q: 'Emma 是誰？她的公司做什麼？',
      options: ['美國的 Good Way 同事', '英國的採購經理，公司提供科技產品給照護機構', '日本的展覽主辦人'],
      answer: 1,
    },
    {
      q: 'Queeni 說 Good Way 除了擴充基座和 USB 集線器，還有什麼產品線？',
      options: ['手機配件', '遊戲主機', 'Smart Care 感測器'],
      answer: 2,
    },
    {
      q: 'Queeni 說公司做照護產品的目標是什麼？',
      options: ['支持獨立生活與隱私', '降低照護的人事成本', '讓產品賣到更多國家'],
      answer: 0,
    },
    {
      q: '通話最後，Emma 請 Queeni 做什麼？',
      options: ['馬上報價', '用 email 寄一份簡介', '寄樣品到英國'],
      answer: 1,
    },
  ],
  roleplay: {
    intro: '第五週開始，進入業務英語。你第一次跟英國的 Emma 視訊，她想了解你和 Good Way：你做什麼、公司做什麼、為什麼做照護產品。年資、負責的區域等個人資訊，請照你的真實情況回答。',
    start: 'n1',
    outro: '一場完整的第一次視訊：自我介紹、公司、產品、下一步，你都講清楚了。這就是每一通新客戶電話的骨架。',
    nodes: [
      {
        id: 'n1',
        theyEn: 'Hi Queeni, thanks for joining. Could you introduce yourself and Good Way?',
        theyZh: '嗨 Queeni，謝謝你上線。可以介紹一下你自己和 Good Way 嗎？',
        choices: [
          { en: "Nice to meet you. I'm Queeni, from Good Way Technology in Taiwan.", zh: '很高興認識你。我是 Queeni，來自台灣的 Good Way Technology。', next: 'n2' },
          { en: 'Hi Emma! I work in sales at Good Way, mainly with overseas customers.', zh: '嗨 Emma！我在 Good Way 做業務，主要跟海外客戶聯絡。', next: 'n1-role' },
          { en: "Thank you for having me. Sorry, my English is not perfect, but I'll do my best.", zh: '謝謝你邀請我。不好意思，我的英文不完美，但我會盡力。', next: 'n1-kind' },
        ],
      },
      {
        id: 'n1-role',
        theyEn: 'Great, so you talk with customers around the world. Where is Good Way based?',
        theyZh: '太好了，所以你會跟世界各地的客戶聯絡。Good Way 在哪裡？',
        choices: [
          { en: 'We are in Xindian, in New Taipei City, Taiwan.', zh: '我們在台灣新北市新店。', next: 'n2' },
          { en: 'Taiwan. We also have a subsidiary in California for North America.', zh: '台灣。我們在加州也有一間子公司，負責北美。', next: 'n2' },
        ],
      },
      {
        id: 'n1-kind',
        theyEn: 'Your English is great. Please, go ahead.',
        theyZh: '你的英文很好。請說。',
        choices: [
          { en: "Thank you. I'm Queeni, from Good Way Technology in Taiwan.", zh: '謝謝。我是 Queeni，來自台灣的 Good Way Technology。', next: 'n2' },
          { en: "Thanks! I'm Queeni, and I work in sales at Good Way.", zh: '謝謝！我是 Queeni，在 Good Way 做業務。', next: 'n2' },
        ],
      },
      {
        id: 'n2',
        theyEn: 'Nice to meet you. So, what does Good Way make?',
        theyZh: '很高興認識你。那 Good Way 做什麼產品？',
        choices: [
          { en: 'We make docking stations and USB hubs, and we also have a Smart Care line.', zh: '我們做擴充基座和 USB 集線器，也有 Smart Care 產品線。', next: 'n3' },
          { en: 'Our products include docking stations, adapters, and video capture devices.', zh: '我們的產品包括擴充基座、轉接器和影像擷取裝置。', next: 'n2-b' },
          { en: 'Sorry, could you say that more slowly?', zh: '不好意思，可以說慢一點嗎？', next: 'n2-slow' },
        ],
      },
      {
        id: 'n2-b',
        theyEn: 'Nice. I also noticed a Smart Care section on your website. What does that include?',
        theyZh: '不錯。我也看到你們網站有 Smart Care 的部分，那包含什麼？',
        choices: smartChoices,
      },
      {
        id: 'n2-slow',
        theyEn: 'Of course, no problem. What does your company make?',
        theyZh: '當然，沒問題。你們公司做什麼產品？',
        choices: [
          { en: 'We make docking stations and USB hubs. We also have a Smart Care line.', zh: '我們做擴充基座和 USB 集線器。我們也有 Smart Care 產品線。', next: 'n3' },
          { en: 'Mostly USB and video products, and smart care sensors too.', zh: '主要是 USB 和影像產品，也有智慧照護感測器。', next: 'n3' },
        ],
      },
      {
        id: 'n3',
        theyEn: 'Smart Care? That sounds different. What does that include?',
        theyZh: 'Smart Care？聽起來很不一樣。那包含什麼？',
        choices: smartChoices,
      },
      {
        id: 'n3-edge',
        theyEn: 'Edge AI, interesting. So what do the sensors send out?',
        theyZh: 'Edge AI，有意思。那感測器會送出什麼資料？',
        choices: [
          { en: 'Only event and status data. No raw images leave the device.', zh: '只送出事件與狀態資料。原始影像不會離開裝置。', next: 'n4' },
          { en: "Good question. I'll go through the details in a follow-up call. Is that okay?", zh: '好問題。細節我們下次會議再詳細說明，可以嗎？', next: 'n4' },
        ],
      },
      {
        id: 'n4',
        theyEn: 'I see. Why did Good Way start making care products?',
        theyZh: '了解。Good Way 為什麼開始做照護產品？',
        choices: [
          { en: 'Our goal is to support independent living and privacy.', zh: '我們的目標是支持獨立生活與隱私。', next: 'n5' },
          { en: "Honestly, I don't know the whole story. I'll check with my team and get back to you.", zh: '老實說，我不清楚完整的故事。我會問同事再回覆你。', next: 'n4-check' },
          { en: 'More people want to stay at home longer, and families want peace of mind.', zh: '越來越多人想在家住久一點，家人也想要安心。', next: 'n4-trend' },
        ],
      },
      {
        id: 'n4-check',
        theyEn: "No problem at all. That's fine.",
        theyZh: '完全沒問題，這樣就好。',
        choices: [
          { en: 'Thank you. What I can say is that the sensors are for independent living and privacy.', zh: '謝謝。我可以說的是，這些感測器是為了獨立生活與隱私。', next: 'n5' },
          { en: "Thanks, I'll reply to you by email.", zh: '謝謝，我會用 email 回覆你。', next: 'n5' },
        ],
      },
      {
        id: 'n4-trend',
        theyEn: 'Yes, I see that a lot here in the UK. Families do worry.',
        theyZh: '對，在英國我也常看到。家人真的很擔心。',
        choices: [
          { en: 'Our goal is to support independent living and privacy.', zh: '我們的目標是支持獨立生活與隱私。', next: 'n5' },
          { en: 'Exactly. That is why we are interested in this market.', zh: '沒錯。所以我們對這個市場有興趣。', next: 'n5' },
        ],
      },
      {
        id: 'n5',
        theyEn: 'Do you only sell your own brand, or can customers use their own?',
        theyZh: '你們只賣自己的品牌，還是客人可以用自己的品牌？',
        choices: [
          { en: 'We also offer OEM, ODM, and private label.', zh: '我們也提供 OEM、ODM 和私牌服務。', next: 'n6' },
          { en: 'Private label is possible. The details depend on the project.', zh: '私牌是可以的。細節要看專案而定。', next: 'n6' },
          { en: 'Good question. Let me check the details and get back to you.', zh: '好問題。我確認細節後再回覆你。', next: 'n6' },
        ],
      },
      {
        id: 'n6',
        theyEn: 'Thanks, that is helpful. Do you have support for customers outside Asia?',
        theyZh: '謝謝，這很有幫助。你們對亞洲以外的客戶有支援嗎？',
        choices: [
          { en: 'Yes. Our subsidiary, GWC Technology in California, handles North America.', zh: '有。我們在加州的子公司 GWC Technology 負責北美。', next: 'n6b' },
          { en: 'We are based in Xindian, New Taipei City. For North America, we have GWC Technology in California.', zh: '我們總公司在新北市新店。北美有加州的 GWC Technology。', next: 'n6b' },
          { en: 'Which region are you thinking about?', zh: '你想的是哪個地區？', next: 'n6-q' },
        ],
      },
      {
        id: 'n6-q',
        theyEn: 'Mainly the UK and Ireland.',
        theyZh: '主要是英國和愛爾蘭。',
        choices: [
          { en: "Thanks. I'll check how we can support that region and get back to you.", zh: '謝謝。我會確認我們怎麼支援那個地區，再回覆你。', next: 'n6b' },
          { en: "Great. I'll ask my team about support for the UK.", zh: '好。我會問同事英國的支援方式。', next: 'n6b' },
        ],
      },
      {
        id: 'n6b',
        theyEn: 'Do you usually work with distributors, or directly with end customers?',
        theyZh: '你平常是跟經銷商合作，還是直接跟最終客戶？',
        choices: [
          { en: 'I mainly work with overseas distributors and partners.', zh: '我主要跟海外經銷商和合作夥伴往來。', next: 'n7' },
          { en: 'It depends on the project.', zh: '要看專案而定。', next: 'n7' },
          { en: 'Which would you prefer?', zh: '你比較希望哪一種？', next: 'n7' },
        ],
      },
      {
        id: 'n7',
        theyEn: 'This was really helpful. What would be a good next step?',
        theyZh: '這真的很有幫助。下一步怎麼走比較好？',
        choices: [
          { en: 'Could I send you an overview by email?', zh: '我可以用 email 寄一份簡介給你嗎？', next: 'n8-email' },
          { en: "Let's schedule a longer call to go through both products.", zh: '我們安排一場比較長的會議，把兩款產品講完整吧。', next: 'n8-call' },
          { en: 'Could you tell me a little about your company first?', zh: '可以先跟我說一下你們公司嗎？', next: 'n7-co' },
        ],
      },
      {
        id: 'n7-co',
        theyEn: 'Sure. We supply technology to about thirty care homes in the UK.',
        theyZh: '好。我們提供科技產品給英國大約三十家照護機構。',
        choices: [
          { en: 'Thank you. That helps me understand your needs. Can I send you an overview?', zh: '謝謝。這讓我更了解你們的需求。我可以寄一份簡介給你嗎？', next: 'n8-email' },
          { en: "Great. Let's schedule a longer call to talk about both sensors.", zh: '太好了。我們安排一場比較長的會議，聊聊這兩款感測器吧。', next: 'n8-call' },
        ],
      },
      {
        id: 'n8-email',
        theyEn: "Sure, please send it to me. I'll look out for it.",
        theyZh: '好，請寄給我。我會留意。',
        choices: endChoices,
      },
      {
        id: 'n8-call',
        theyEn: "Good idea. Send me a few times that work for you, and I'll pick one.",
        theyZh: '好主意。你寄幾個你方便的時間給我，我再挑一個。',
        choices: endChoices,
      },
    ],
  },
  freeTalk: {
    prompt: '假裝你第一次跟海外客人視訊：用 30 秒介紹自己、說 Good Way 在哪裡、做什麼產品，最後反問對方公司。年資、負責區域請換成你的真實情況。',
    hints: ["Nice to meet you. I'm ___, from ___.", 'We make ___, and we also have ___.', 'Could you tell me a little about ___?'],
  },
  youtube: {
    label: '想多聽一點：業務電話的自我介紹',
    url: 'https://www.youtube.com/results?search_query=business+english+introduce+yourself+and+your+company',
  },
}
