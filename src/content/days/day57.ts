import type { Day, RoleplayChoice } from '../types'

const c8: RoleplayChoice[] = [
  { en: "I'll send you the next steps by Friday.", zh: '我週五前寄下一步的安排給你。', next: 'n9a' },
  { en: "I'll email you today with a short summary, and the details next week.", zh: '我今天先寄簡短摘要給你，細節下週再說。', next: 'n9b' },
  { en: "I will reply after I talk to my manager. I'll tell you the date tomorrow.", zh: '我跟主管談過後回覆。我明天告訴你日期。', next: 'n9c' },
]

const c7: RoleplayChoice[] = [
  { en: 'Good point. I will ask my manager and reply by Friday.', zh: '你說得對。我會請示主管，週五前回覆。', next: 'n8a' },
  { en: "An NDA is a confidentiality agreement. I'll check how we usually handle it.", zh: 'NDA 是保密協議。我會確認我們通常怎麼處理。', next: 'n8b' },
  { en: "That's reasonable. Let's talk about the project first, and I will bring it up with my manager.", zh: '這很合理。我們先談專案，我會跟主管提這件事。', next: 'n8c' },
]

const c6: RoleplayChoice[] = [
  { en: 'Could you send us a requirements document?', zh: '可以寄給我們一份需求文件嗎？', next: 'n7a' },
  { en: 'Please send us your logo files and your packaging ideas.', zh: '請把你們的標誌檔案和包裝想法寄給我們。', next: 'n7b' },
  { en: 'A short document is enough: products, logo, packaging, manual language, and the quantity you expect.', zh: '一份簡短的文件就夠了：產品、標誌、包裝、說明書語言，以及你預期的數量。', next: 'n7c' },
]

const c5: RoleplayChoice[] = [
  { en: 'We can assign a project manager to your project.', zh: '我們可以為你的專案安排一位專案經理。', next: 'n6a' },
  { en: 'First we collect your requirements. Then our team checks what is possible.', zh: '首先我們收集你的需求，然後團隊會確認什麼是可行的。', next: 'n6b' },
  { en: 'Usually we start with a call to align on goals. I can arrange that.', zh: '通常我們先開一個會議對齊目標。我可以來安排。', next: 'n6c' },
]

const c4: RoleplayChoice[] = [
  { en: 'That is a good question. Let me confirm with our engineering team.', zh: '這是個好問題。我跟我們工程團隊確認一下。', next: 'n5a' },
  { en: "I'm not sure about that yet. I'll ask and reply by Friday.", zh: '這部分我還不確定。我會問清楚，週五前回覆。', next: 'n5b' },
  { en: 'Could you tell me what you would like to show, like a logo or a name?', zh: '可以告訴我你想顯示什麼嗎，比如標誌或名稱？', next: 'n5c' },
]

const c3: RoleplayChoice[] = [
  { en: 'So, to confirm: logo, packaging, and a German manual. Anything else?', zh: '所以確認一下：標誌、包裝和德文說明書。還有其他的嗎？', next: 'n4a' },
  { en: 'Let me confirm with our team what is possible.', zh: '讓我跟我們的團隊確認什麼是可行的。', next: 'n4b' },
  { en: 'That is a clear plan. Could you describe your packaging design?', zh: '這是個清楚的計畫。可以描述一下你們的包裝設計嗎？', next: 'n4c' },
]

const c2: RoleplayChoice[] = [
  { en: 'Which product would you like under your own brand?', zh: '你想用自己的品牌賣哪個產品？', next: 'n3a' },
  { en: 'Do you want both sensors, or one first?', zh: '你想要兩個感測器都做，還是先做一個？', next: 'n3b' },
  { en: 'Could you tell me about your customers? It helps me understand your needs.', zh: '可以跟我說說你的客戶嗎？這有助於我了解你的需求。', next: 'n3c' },
]

const c1: RoleplayChoice[] = [
  { en: 'Yes, we offer OEM, ODM, and private label.', zh: '可以，我們提供 OEM、ODM 和私牌。', next: 'n2a' },
  { en: 'Thank you for your interest! How do you plan to sell them in Germany?', zh: '謝謝你的興趣！你打算在德國怎麼銷售？', next: 'n2b' },
  { en: "That's good news. Let me explain how private label usually works.", zh: '這是好消息。讓我說明私牌通常怎麼運作。', next: 'n2c' },
]

const bye: RoleplayChoice[] = [
  { en: 'Thank you, Lukas. I look forward to your document.', zh: '謝謝你，Lukas。我期待收到你的文件。', next: null },
  { en: 'Thanks for your time. Talk soon!', zh: '謝謝你的時間。很快再聊！', next: null },
  { en: 'Have a great day, Lukas!', zh: '祝你有美好的一天，Lukas！', next: null },
]

export const day57: Day = {
  day: 57,
  title: 'OEM／ODM 私牌與客製需求',
  scene: '視訊電話，Lukas 想用自己的品牌賣',
  emoji: '🏷️',
  goal: '客人想用自己的品牌、包裝時，能確認他要客製哪些項目、說明專案經理流程，並請對方寄需求文件。',
  phrases: [
    { id: 'd57-1', en: 'We can do private label for your brand.', zh: '我們可以為你的品牌做私牌。', note: '私牌就是把客人的品牌放在我們的產品上。OEM／ODM／私牌我們都有提供，細節和範圍每個專案不同，你只要確認「做得到」就好。' },
    { id: 'd57-2', en: 'Which product would you like under your own brand?', zh: '你想用自己的品牌賣哪個產品？', note: 'under your own brand 是「掛在你自己的品牌下」。先問清楚是哪一款，才好往下談。' },
    { id: 'd57-3', en: 'We can assign a project manager to your project.', zh: '我們可以為你的專案安排一位專案經理。', note: '客製專案要有固定窗口，客人會比較放心。實際怎麼安排，要跟公司確認。' },
    { id: 'd57-4', en: 'Could you send us a requirements document?', zh: '可以寄給我們一份需求文件嗎？', note: '客製的第一步是書面需求。有文件，雙方才有東西可以對。' },
    { id: 'd57-5', en: 'Let me confirm with our team what is possible.', zh: '讓我跟我們的團隊確認什麼是可行的。', note: '客製的細節（包裝、平台顯示品牌、數量、時間）你不要當場答應。這句是最安全的回答。' },
  ],
  dialogue: {
    title: 'Lukas 想要自己的品牌',
    lines: [
      { who: 'them', en: 'Hello Queeni, this is Lukas Weber. We met at the show.', zh: '哈囉 Queeni，我是 Lukas Weber。我們在展覽上見過面。' },
      { who: 'you', en: 'Hi Lukas! Good to hear from you. How are you?', zh: '嗨 Lukas！很高興接到你的電話。你好嗎？' },
      { who: 'them', en: 'I am good, thanks. After the show, I talked with my team about your sensors. We would like to sell them under our own brand.', zh: '我很好，謝謝。展覽後我跟團隊討論過你們的感測器。我們想用自己的品牌來賣。' },
      { who: 'you', en: 'Thank you for your interest. Yes, we offer OEM, ODM, and private label.', zh: '謝謝你的興趣。可以，我們提供 OEM、ODM 和私牌。' },
      { who: 'them', en: 'Good. What is the difference?', zh: '很好。它們有什麼不同？' },
      { who: 'you', en: 'In general, OEM and private label mean your brand on our product. ODM can include more design work. The exact scope depends on your project.', zh: '一般來說，OEM 和私牌是把你的品牌放在我們的產品上。ODM 可能包含更多設計工作。確切的範圍要看你的專案。' },
      { who: 'them', en: 'I think private label is enough for now.', zh: '我想現階段私牌就夠了。' },
      { who: 'you', en: 'Which product would you like under your own brand?', zh: '你想用自己的品牌賣哪個產品？' },
      { who: 'them', en: 'Both. The Fall & Posture Sensor and the Human Presence Sensor.', zh: '兩個都要。Fall & Posture Sensor 和 Human Presence Sensor。' },
      { who: 'you', en: 'Both products, got it. What would you like to customize?', zh: '兩個產品，了解。你想客製哪些東西？' },
      { who: 'them', en: 'Our logo on the device, a box with our own design, and a manual in German.', zh: '裝置上有我們的標誌、有我們自己設計的盒子，還有一份德文說明書。' },
      { who: 'you', en: 'Logo, box, and German manual. I will write that down. Let me confirm with our team what is possible.', zh: '標誌、盒子和德文說明書。我會記下來。讓我跟我們的團隊確認什麼是可行的。' },
      { who: 'them', en: 'What about the platform? Can it show our brand too?', zh: '那平台呢？也可以顯示我們的品牌嗎？' },
      { who: 'you', en: 'That is a good question. I am not sure yet, so I will ask our engineering team and reply by Friday.', zh: '這是個好問題。我還不確定，所以我會問我們的工程團隊，週五前回覆。' },
      { who: 'them', en: 'Okay. How does the process work?', zh: '好。流程是怎麼進行的？' },
      { who: 'you', en: 'We can assign a project manager to your project. They will be your main contact.', zh: '我們可以為你的專案安排一位專案經理。他們會是你的主要聯絡人。' },
      { who: 'them', en: 'That is good. What do you need from us to begin?', zh: '這樣很好。你需要我們提供什麼才能開始？' },
      { who: 'you', en: 'Could you send us a requirements document? Please include the products, logo, packaging, manual language, and the quantity you expect.', zh: '可以寄給我們一份需求文件嗎？請寫明產品、標誌、包裝、說明書語言，和你預期的數量。' },
      { who: 'them', en: 'Of course. Should I include a timeline too?', zh: '當然。我也要寫時程嗎？' },
      { who: 'you', en: 'Yes, please. It helps our team check what is possible. I cannot promise a timeline now, but I will confirm it.', zh: '好，請寫。這能幫助我們的團隊確認什麼是可行的。我現在不能承諾時程，但我會確認。' },
      { who: 'them', en: 'Understood. We would like to protect our designs, so we may need an NDA first.', zh: '了解。我們想保護我們的設計，所以可能需要先簽 NDA。' },
      { who: 'you', en: 'Good point. I will ask my manager and reply by Friday.', zh: '你說得對。我會請示主管，週五前回覆。' },
      { who: 'them', en: 'Great. Thank you, Queeni.', zh: '太好了。謝謝你，Queeni。' },
      { who: 'you', en: 'Thank you, Lukas. I will send you a short email with the next steps today.', zh: '謝謝你，Lukas。我今天會寄一封簡短的 email 給你，說明下一步。' },
    ],
  },
  quiz: [
    {
      q: 'Lukas 想怎麼賣這些感測器？',
      options: ['只代理跌倒偵測器', '用自己的品牌賣兩款產品', '自己設計一款新感測器'],
      answer: 1,
    },
    {
      q: 'Lukas 想客製哪些東西？',
      options: ['只有標誌', '只改顏色', '標誌、自己設計的包裝盒、德文說明書'],
      answer: 2,
    },
    {
      q: 'Queeni 說可以怎麼安排窗口？',
      options: ['為專案安排一位專案經理', '都由 Daniel 負責', '由總經理親自處理'],
      answer: 0,
    },
    {
      q: 'Queeni 請 Lukas 先寄什麼給她？',
      options: ['付款證明', '一份需求文件', '正式訂單'],
      answer: 1,
    },
  ],
  roleplay: {
    intro: 'Lukas 打來，他想用自己的品牌賣你們的兩個感測器。你的任務：確認有提供 OEM／ODM／私牌、了解他想客製什麼、說明專案經理流程，並請他寄需求文件。平台能不能顯示他的品牌、包裝細節、數量與時程，你都不要當場答應。',
    start: 'n1',
    outro: '很專業！你確認了有提供私牌、問清楚要客製什麼、說明了專案經理的流程，也請他寄需求文件。客製專案的細節要先寫下來再確認，這個習慣能幫你避開很多後續的麻煩。',
    nodes: [
      {
        id: 'n1',
        theyEn: 'Hello Queeni, this is Lukas. After the show, my team wants to sell your sensors under our own brand. Is that possible?',
        theyZh: '哈囉 Queeni，我是 Lukas。展覽後，我的團隊想用我們自己的品牌賣你們的感測器。可以嗎？',
        choices: c1,
      },
      {
        id: 'n2a',
        theyEn: 'Excellent. That is what I hoped to hear. I think private label is right for us.',
        theyZh: '太好了。這正是我希望聽到的。我想私牌適合我們。',
        choices: c2,
      },
      {
        id: 'n2b',
        theyEn: "We install smart home systems for customers across Germany, and we'd sell the sensors together with our installation service. I think private label is right for us.",
        theyZh: '我們為德國各地的客戶安裝智慧家居系統，我們會把感測器跟我們的安裝服務一起賣。我想私牌適合我們。',
        choices: c2,
      },
      {
        id: 'n2c',
        theyEn: "Yes, please. We're new to this, so I'd like to understand. I think private label is right for us.",
        theyZh: '好，請說。我們剛接觸這個，所以我想了解。我想私牌適合我們。',
        choices: c2,
      },
      {
        id: 'n3a',
        theyEn: 'Both products. The Fall & Posture Sensor and the Human Presence Sensor. We want our logo on the device, a box with our own design, and a manual in German.',
        theyZh: '兩個產品都要。Fall & Posture Sensor 和 Human Presence Sensor。我們想要裝置上有標誌、有我們自己設計的盒子，還有德文說明書。',
        choices: c3,
      },
      {
        id: 'n3b',
        theyEn: 'Both, I think. Our customers want fall detection and daily activity together. We want our logo on the device, a box with our own design, and a manual in German.',
        theyZh: '我想兩個都要。我們的客戶想要跌倒偵測和日常活動一起。我們想要裝置上有標誌、有我們自己設計的盒子，還有德文說明書。',
        choices: c3,
      },
      {
        id: 'n3c',
        theyEn: 'Mostly homeowners with older parents, and some small care homes. They want a trusted local brand. We want our logo on the device, a box with our own design, and a manual in German.',
        theyZh: '主要是有年長父母的屋主，還有一些小型照護之家。他們想要值得信賴的本地品牌。我們想要裝置上有標誌、有我們自己設計的盒子，還有德文說明書。',
        choices: c3,
      },
      {
        id: 'n4a',
        theyEn: 'Yes, exactly. One more question: can the platform show our brand too?',
        theyZh: '對，沒錯。還有一個問題：平台也可以顯示我們的品牌嗎？',
        choices: c4,
      },
      {
        id: 'n4b',
        theyEn: 'Thank you, I appreciate that. One more question: can the platform show our brand too?',
        theyZh: '謝謝，我很感謝。還有一個問題：平台也可以顯示我們的品牌嗎？',
        choices: c4,
      },
      {
        id: 'n4c',
        theyEn: 'Simple and white, with our logo and a short German description. One more question: can the platform show our brand too?',
        theyZh: '簡單的白色，有我們的標誌和簡短的德文說明。還有一個問題：平台也可以顯示我們的品牌嗎？',
        choices: c4,
      },
      {
        id: 'n5a',
        theyEn: "That's fine, thank you for checking. How does the process work from here?",
        theyZh: '沒問題，謝謝你去確認。接下來流程是怎麼進行的？',
        choices: c5,
      },
      {
        id: 'n5b',
        theyEn: "Friday is fine. I'd rather have a correct answer than a fast one. How does the process work from here?",
        theyZh: '週五可以。我寧願要正確的答案，不要快的答案。接下來流程是怎麼進行的？',
        choices: c5,
      },
      {
        id: 'n5c',
        theyEn: 'Mainly our logo and our company name. How does the process work from here?',
        theyZh: '主要是我們的標誌和公司名稱。接下來流程是怎麼進行的？',
        choices: c5,
      },
      {
        id: 'n6a',
        theyEn: 'Good, a single contact person is important to me. What do you need from us to begin?',
        theyZh: '很好，單一窗口對我很重要。你需要我們提供什麼才能開始？',
        choices: c6,
      },
      {
        id: 'n6b',
        theyEn: 'That makes sense. Requirements first. What do you need from us to begin?',
        theyZh: '很合理。先從需求開始。你需要我們提供什麼才能開始？',
        choices: c6,
      },
      {
        id: 'n6c',
        theyEn: 'A call is a good idea. We can do it next week. What do you need from us to begin?',
        theyZh: '開會是個好主意。我們可以下週做。你需要我們提供什麼才能開始？',
        choices: c6,
      },
      {
        id: 'n7a',
        theyEn: "Of course, I'll write it this week. We'd also like to protect our designs, so we may need an NDA first.",
        theyZh: '當然，我這週會寫。我們也想保護我們的設計，所以可能需要先簽 NDA。',
        choices: c7,
      },
      {
        id: 'n7b',
        theyEn: 'I have those files ready. I can send them tomorrow. We would also like to protect our designs, so we may need an NDA first.',
        theyZh: '那些檔案我都準備好了，明天可以寄。我們也想保護我們的設計，所以可能需要先簽 NDA。',
        choices: c7,
      },
      {
        id: 'n7c',
        theyEn: "That's a helpful list, I'll use it. We would also like to protect our designs, so we may need an NDA first.",
        theyZh: '這是個很有幫助的清單，我會照著寫。我們也想保護我們的設計，所以可能需要先簽 NDA。',
        choices: c7,
      },
      {
        id: 'n8a',
        theyEn: "Thank you, that's fair. One last thing: when can I expect your reply?",
        theyZh: '謝謝，這很公平。最後一件事：我什麼時候可以收到你的回覆？',
        choices: c8,
      },
      {
        id: 'n8b',
        theyEn: 'Yes, a confidentiality agreement. Please check, thank you. One last thing: when can I expect your reply?',
        theyZh: '對，保密協議。請確認，謝謝。最後一件事：我什麼時候可以收到你的回覆？',
        choices: c8,
      },
      {
        id: 'n8c',
        theyEn: "Okay, we can talk about the project first. That's fine. One last thing: when can I expect your reply?",
        theyZh: '好，我們可以先談專案。沒問題。最後一件事：我什麼時候可以收到你的回覆？',
        choices: c8,
      },
      {
        id: 'n9a',
        theyEn: "Friday works for me. I'll wait for your email. Thank you, Queeni.",
        theyZh: '週五我可以。我會等你的 email。謝謝你，Queeni。',
        choices: bye,
      },
      {
        id: 'n9b',
        theyEn: "Good, a short summary today is perfect. Thank you, Queeni.",
        theyZh: '很好，今天先有簡短摘要就太好了。謝謝你，Queeni。',
        choices: bye,
      },
      {
        id: 'n9c',
        theyEn: "Fine, I'll wait for your message tomorrow. Thank you, Queeni.",
        theyZh: '好，我等你明天的訊息。謝謝你，Queeni。',
        choices: bye,
      },
    ],
  },
  freeTalk: {
    prompt: '假設客人想用自己的品牌賣你們的產品。用 30 秒說：你們有提供哪些客製方式、你想先問他什麼，以及你會請他寄什麼。',
    hints: ['Yes, we offer ___.', 'Which product would you like ___?', 'Could you send us ___?'],
  },
  youtube: {
    label: '想多聽一點：OEM、ODM、私牌是什麼',
    url: 'https://www.youtube.com/results?search_query=OEM+ODM+private+label+explained+english',
  },
}
