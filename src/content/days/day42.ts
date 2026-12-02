import type { Day, RoleplayChoice } from '../types'

const shipChoices: RoleplayChoice[] = [
  { en: "I'll check the delivery time and confirm it in writing.", zh: '我會確認交貨時間，再用書面回覆你。', next: 'n3' },
  { en: 'Where should we ship the samples to?', zh: '樣品要寄到哪裡？', next: 'n2-addr' },
  { en: "Let me confirm the quantity with my team first. I'll reply this week.", zh: '讓我先跟團隊確認數量。我這週會回覆你。', next: 'n3' },
]

const certReplyChoices: RoleplayChoice[] = [
  { en: "I'll confirm the certification details with our team and reply in writing.", zh: '我會跟團隊確認認證的細節，並以書面回覆。', next: 'n4' },
  { en: "I don't want to guess. Could you send me the list of requirements?", zh: '我不想亂猜。可以把需求清單寄給我嗎？', next: 'n4' },
]

const brandChoices: RoleplayChoice[] = [
  { en: 'Yes, we offer OEM, ODM, and private label.', zh: '可以，我們有 OEM、ODM 和私牌。', next: 'n6' },
  { en: 'Yes, private label is available. What do you have in mind?', zh: '可以，我們有私牌服務。你有什麼想法？', next: 'n6-wish' },
  { en: "We have OEM and ODM too. I'll need to understand your requirements first.", zh: '我們也有 OEM 和 ODM。我需要先了解你的需求。', next: 'n6' },
]

export const day42: Day = {
  day: 42,
  title: '樣品、交期、認證、私牌',
  scene: '與 Daniel 的 con-call：他要樣品，也想貼自己的品牌',
  emoji: '📦',
  goal: '被問到樣品、交貨時間、認證與私牌時，知道哪些能答、哪些要書面確認。',
  phrases: [
    { id: 'd42-1', en: 'We can arrange samples for you to test.', zh: '我們可以安排樣品讓你們測試。', note: 'arrange 是「安排」。客戶要樣品是好訊號，先答應「可以安排」，再問數量與寄送地址。' },
    { id: 'd42-2', en: 'Where should we ship the samples to?', zh: '樣品要寄到哪裡？', note: 'ship 是「寄送、出貨」。拿到地址再回頭確認寄送方式與時間，避免出錯。' },
    { id: 'd42-3', en: 'Which certifications do you need for your market?', zh: '你們的市場需要哪些認證？', note: '客戶問「有沒有某某認證」，不要先說有或沒有。先反問他需要哪些，再回去確認。certification 是「認證」。' },
    { id: 'd42-4', en: "I'll check the delivery time and confirm it in writing.", zh: '我會確認交貨時間，再用書面回覆。', note: '交期不能亂講。delivery time 就是交貨時間，in writing 是「用書面」，可以是 email 或報價單。' },
    { id: 'd42-5', en: 'Yes, we offer OEM, ODM, and private label.', zh: '可以，我們有 OEM、ODM 和私牌。', note: 'OEM、ODM、private label 都是公司有提供的服務。但細節（客製範圍、數量）先問清楚需求，不要當場承諾。' },
  ],
  dialogue: {
    title: 'Daniel 要樣品、問認證，也想貼自己的品牌',
    lines: [
      { who: 'them', en: 'Queeni, before we go further, could we test some samples?', zh: 'Queeni，在更進一步之前，我們可以先測試一些樣品嗎？' },
      { who: 'you', en: 'Yes, we can arrange samples for you to test. How many would you like?', zh: '可以，我們可以安排樣品讓你們測試。你們想要幾台？' },
      { who: 'them', en: 'Five of each sensor, if possible. Our team wants to test them, and one partner facility too.', zh: '可以的話每款五台。我們團隊想測試，也想讓一家合作機構測試。' },
      { who: 'you', en: 'Understood. Where should we ship the samples to?', zh: '了解。樣品要寄到哪裡？' },
      { who: 'them', en: "Our Melbourne office. I'll email you the address after the call.", zh: '我們墨爾本的辦公室。會後我 email 地址給你。' },
      { who: 'you', en: 'Thanks. And how soon do you need them?', zh: '謝謝。你們多快需要？' },
      { who: 'them', en: 'As soon as possible. How long would the delivery take?', zh: '越快越好。交貨要多久？' },
      { who: 'you', en: "I'll check the delivery time and confirm it in writing.", zh: '我會確認交貨時間，再用書面回覆你。' },
      { who: 'them', en: 'And for a full order? What is the lead time?', zh: '那正式訂單呢？交期是多久？' },
      { who: 'you', en: "I don't want to promise a date I can't keep. I'll put the delivery time in the quotation too.", zh: '我不想承諾一個做不到的日期。交貨時間我也會寫進報價單。' },
      { who: 'them', en: 'Fair enough. Now, certifications. Do your sensors have the approvals we need in Australia?', zh: '好。接著是認證。你們的感測器有澳洲需要的認證嗎？' },
      { who: 'you', en: 'Which certifications do you need for your market?', zh: '你們的市場需要哪些認證？' },
      { who: 'them', en: 'Mostly the safety and compliance approvals that our aged care customers ask for. I will send you the list.', zh: '主要是我們長照客戶會要求的安全與法規認證。我會把清單寄給你。' },
      { who: 'you', en: "Please do. I'll confirm the details with our team and reply in writing.", zh: '麻煩你。我會跟團隊確認細節，並以書面回覆。' },
      { who: 'them', en: 'Thanks. Now a different topic. Could we put the CareBridge brand on the products?', zh: '謝謝。換個話題。我們可以把 CareBridge 的品牌放在產品上嗎？' },
      { who: 'you', en: 'Yes, we offer OEM, ODM, and private label.', zh: '可以，我們有 OEM、ODM 和私牌。' },
      { who: 'them', en: 'Great. What does that involve?', zh: '太好了。那需要做什麼？' },
      { who: 'you', en: 'It depends on what you need, so I would like to understand your requirements first. What do you have in mind?', zh: '那要看你們的需求，所以我想先了解你們的要求。你有什麼想法？' },
      { who: 'them', en: 'Our logo on the devices and on the box, and our own product name.', zh: '裝置和包裝盒上放我們的 logo，還有我們自己的產品名稱。' },
      { who: 'you', en: "Got it. I'll check what is possible and confirm in writing.", zh: '了解。我會確認可行的範圍，再用書面回覆。' },
      { who: 'them', en: 'What do you need from me?', zh: '你需要我提供什麼？' },
      { who: 'you', en: 'Your shipping address, the certification list, and your branding requirements, please.', zh: '麻煩提供你們的收件地址、認證清單，還有品牌需求。' },
      { who: 'them', en: "I'll send all three tomorrow.", zh: '這三項我明天都會寄給你。' },
      { who: 'you', en: "Wonderful. I'll email you the next steps for the samples.", zh: '太好了。我會 email 樣品的後續步驟給你。' },
    ],
  },
  quiz: [
    {
      q: 'Daniel 先提出什麼要求？',
      options: ['現貨 300 台', '樣品，給團隊和一家合作機構測試', '全套安裝服務'],
      answer: 1,
    },
    {
      q: '被問到澳洲認證時，Queeni 怎麼處理？',
      options: ['保證全部都有', '說澳洲不需要認證', '先問他需要哪些，再跟團隊確認並書面回覆'],
      answer: 2,
    },
    {
      q: 'Daniel 想貼自己的品牌，可以嗎？',
      options: ['可以，Good Way 有 OEM、ODM 和私牌服務', '不行，只賣 Good Way 自己的品牌', '要等明年才能做'],
      answer: 0,
    },
    {
      q: 'Queeni 請 Daniel 提供哪三樣東西？',
      options: ['營業執照、財報、員工名單', '收件地址、認證清單、品牌需求', '銷售預估、市場報告、競爭對手資料'],
      answer: 1,
    },
  ],
  roleplay: {
    intro: 'Daniel 想先拿樣品測試，也問澳洲的認證，還想把 CareBridge 的品牌放上去。樣品可以安排、私牌是有的；交貨時間與認證，你要確認後用書面回覆，不要當場亂答。',
    start: 'n1',
    outro: '樣品、認證、私牌三件事，你都處理得很專業：能答的就答，要確認的就約好書面回覆。',
    nodes: [
      {
        id: 'n1',
        theyEn: 'Queeni, before we go further, could we test some samples?',
        theyZh: 'Queeni，在更進一步之前，我們可以先測試一些樣品嗎？',
        choices: [
          { en: 'Yes, we can arrange samples for you to test.', zh: '可以，我們可以安排樣品讓你們測試。', next: 'n2' },
          { en: 'Of course. How many samples would you like to test?', zh: '當然。你們想測試幾台樣品？', next: 'n1-qty' },
          { en: 'Sorry, you cut out on the word samples. Could you repeat that?', zh: '不好意思，你說到 samples 的時候斷掉了。可以再說一次嗎？', next: 'n1-rep' },
          { en: 'Which sensor do you want to test first?', zh: '你們想先測試哪一款？', next: 'n1-which' },
        ],
      },
      {
        id: 'n1-rep',
        theyEn: 'I said, could we test some samples? A few of each sensor.',
        theyZh: '我是說，我們可以測試一些樣品嗎？每款幾台。',
        choices: [
          { en: 'Yes, we can arrange samples for you to test.', zh: '可以，我們可以安排樣品讓你們測試。', next: 'n2' },
          { en: 'How many samples would you like to test?', zh: '你們想測試幾台樣品？', next: 'n1-qty' },
        ],
      },
      {
        id: 'n1-which',
        theyEn: 'Both, but the fall sensor first. Five of each, if possible.',
        theyZh: '兩款都要，但跌倒偵測器先。可以的話每款五台。',
        choices: [
          { en: 'Understood. We can arrange samples for you to test.', zh: '了解。我們可以安排樣品讓你們測試。', next: 'n2' },
          { en: 'Understood. Where should we ship the samples to?', zh: '了解。樣品要寄到哪裡？', next: 'n2-addr' },
        ],
      },
      {
        id: 'n1-qty',
        theyEn: 'Five of each, if possible. Our team wants to test them, and one partner facility too. How soon could they arrive?',
        theyZh: '可以的話每款五台。我們團隊想測試，也想讓一家合作機構測試。多快可以到？',
        choices: shipChoices,
      },
      {
        id: 'n2',
        theyEn: 'Great. Five of each would be ideal. How soon could they arrive?',
        theyZh: '太好了。每款五台最理想。多快可以到？',
        choices: shipChoices,
      },
      {
        id: 'n2-addr',
        theyEn: "Our Melbourne office. I'll email you the address after the call.",
        theyZh: '我們墨爾本的辦公室。會後我 email 地址給你。',
        choices: [
          { en: "Thanks. I'll check the delivery time and confirm it in writing.", zh: '謝謝。我會確認交貨時間，再用書面回覆。', next: 'n3' },
          { en: 'Perfect. That helps me arrange the samples.', zh: '太好了。這樣我比較好安排樣品。', next: 'n3' },
        ],
      },
      {
        id: 'n3',
        theyEn: 'Next, certifications. Do your sensors have the approvals needed for Australia?',
        theyZh: '接著是認證。你們的感測器有澳洲需要的認證嗎？',
        choices: [
          { en: 'Which certifications do you need for your market?', zh: '你們的市場需要哪些認證？', next: 'n4-which' },
          { en: "I'll confirm the certification details with our team and reply in writing.", zh: '我會跟團隊確認認證的細節，並以書面回覆。', next: 'n4' },
          { en: "I don't want to guess. Could you send me the list of requirements?", zh: '我不想亂猜。可以把需求清單寄給我嗎？', next: 'n4' },
          { en: 'Sorry, which approvals do you mean?', zh: '不好意思，你指的是哪些認證？', next: 'n3-what' },
        ],
      },
      {
        id: 'n3-what',
        theyEn: 'The safety and compliance approvals that Australian aged care customers usually ask for.',
        theyZh: '澳洲長照客戶通常會要求的安全與法規認證。',
        choices: certReplyChoices,
      },
      {
        id: 'n4-which',
        theyEn: "I'll send you the list after the call. Our customers will ask about it.",
        theyZh: '會後我把清單寄給你。我們的客戶一定會問。',
        choices: [
          { en: "Please do. I'll confirm the details with our team and reply in writing.", zh: '麻煩你。我會跟團隊確認細節，並以書面回覆。', next: 'n5' },
          { en: "Thanks. I'll reply as soon as I have the answer.", zh: '謝謝。我一有答案就回覆你。', next: 'n5' },
        ],
      },
      {
        id: 'n4',
        theyEn: 'Understood. Please let me know as soon as you can. Our customers will ask.',
        theyZh: '了解。請盡快讓我知道。我們的客戶一定會問。',
        choices: [
          { en: "Of course. I'll reply in writing as soon as I can.", zh: '當然。我會盡快用書面回覆。', next: 'n5' },
          { en: 'I will make it a priority. Thank you for explaining.', zh: '我會優先處理。謝謝你的說明。', next: 'n5' },
        ],
      },
      {
        id: 'n5',
        theyEn: 'Now a different topic. Could we put the CareBridge brand on the products?',
        theyZh: '換個話題。我們可以把 CareBridge 的品牌放在產品上嗎？',
        choices: [
          ...brandChoices,
          { en: 'Sorry, what do you mean by private label?', zh: '不好意思，你說的 private label 是什麼意思？', next: 'n5-what' },
        ],
      },
      {
        id: 'n5-what',
        theyEn: 'I mean our brand on your product, with our own name and packaging.',
        theyZh: '我是指在你們的產品上用我們的品牌，有我們自己的名字和包裝。',
        choices: [
          { en: 'I see. Yes, we offer OEM, ODM, and private label.', zh: '了解。可以，我們有 OEM、ODM 和私牌。', next: 'n6' },
          { en: 'I see. What would you like to customize?', zh: '了解。你們想客製哪些部分？', next: 'n6-wish' },
        ],
      },
      {
        id: 'n6-wish',
        theyEn: 'Our logo on the devices and on the box, and our own product name.',
        theyZh: '裝置和包裝盒上放我們的 logo，還有我們自己的產品名稱。',
        choices: [
          { en: "Got it. I'll check what is possible and confirm in writing.", zh: '了解。我會確認可行的範圍，再用書面回覆。', next: 'n7' },
          { en: 'Thank you. Please send your branding requirements in writing.', zh: '謝謝。請用書面把你們的品牌需求寄給我。', next: 'n7' },
        ],
      },
      {
        id: 'n6',
        theyEn: 'Great. What do you need from me?',
        theyZh: '很好。你需要我提供什麼？',
        choices: [
          { en: 'Please send your branding requirements in writing.', zh: '請用書面把你們的品牌需求寄給我。', next: 'n7' },
          { en: "Could you tell me your timeline? I'll check what is possible and confirm.", zh: '可以告訴我你們的時程嗎？我會確認可行的範圍再回覆。', next: 'n7' },
          { en: "I'll email you the next steps for the samples and branding.", zh: '我會 email 樣品和品牌的後續步驟給你。', next: 'n7' },
        ],
      },
      {
        id: 'n7',
        theyEn: "Perfect. I'll send everything tomorrow. Thanks, Queeni.",
        theyZh: '太好了。我明天會把所有資料寄出。謝謝你，Queeni。',
        choices: [
          { en: 'Wonderful. Thank you, Daniel.', zh: '太好了。謝謝你，Daniel。', next: null },
          { en: "Thank you. I'll be in touch soon.", zh: '謝謝。我很快會跟你聯絡。', next: null },
        ],
      },
    ],
  },
  freeTalk: {
    prompt: '假裝客戶要樣品，也問有沒有認證、能不能貼他的品牌：用 30 秒回答。樣品可以安排；認證先問他需要哪些、確認後書面回覆；品牌就說有 OEM、ODM 和私牌。',
    hints: ['We can arrange ___ for you to test.', 'Which certifications do you need for ___?', 'Yes, we offer OEM, ___, and private label.'],
  },
  youtube: {
    label: '想多聽一點：樣品與私牌的商務英文',
    url: 'https://www.youtube.com/results?search_query=business+english+samples+private+label+call',
  },
}
