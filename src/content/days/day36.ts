import type { Day, RoleplayChoice } from '../types'

const askEmailChoices: RoleplayChoice[] = [
  { en: 'Could you spell your email address for me, please?', zh: '可以請你拼一下你的 email 地址嗎？', next: 'n6-spell' },
  { en: 'Sure. What email address should I use?', zh: '好。我該寄到哪個 email 地址？', next: 'n6-spell' },
  { en: 'Yes. Could you write your email in the chat, please?', zh: '好。可以請你把 email 打在聊天室裡嗎？', next: 'n6-chat' },
]

const endChoices: RoleplayChoice[] = [
  { en: "Thank you, Tom. I'll email you by Friday. Talk soon!", zh: '謝謝你，Tom。我週五前會 email 你。保持聯絡！', next: null },
  { en: 'Thanks for your patience, Tom. Have a good day!', zh: '謝謝你的耐心，Tom。祝你有美好的一天！', next: null },
]

export const day36: Day = {
  day: 36,
  title: '不知道答案時：確認、回覆、數字與拼字',
  scene: '客人連續問規格，你一一記下',
  emoji: '📝',
  goal: '被問到不知道的規格時，能說「我確認後回覆」、約好回覆時間，並用複誦確認 email 與數字。',
  phrases: [
    { id: 'd36-1', en: "That's a good question. Let me check and get back to you.", zh: '這是個好問題。我確認後再回覆你。', note: '業務最重要的一句。不確定就不要猜，認證、價格、交期都適用。老實說反而讓客人更信任你。' },
    { id: 'd36-2', en: "I'll reply by the end of this week.", zh: '我會在這週結束前回覆你。', note: '一定要給回覆時間，客人才安心。可以換成 by Friday（週五前）、by tomorrow（明天前），只要你做得到。' },
    { id: 'd36-3', en: 'Could you spell that for me, please?', zh: '可以請你拼一下嗎？', note: '人名、公司名、email 聽不清楚時用。國際客人不會覺得失禮，反而覺得你細心。' },
    { id: 'd36-4', en: 'Let me repeat that to make sure I have it right.', zh: '我複誦一遍，確認我沒聽錯。', note: '數字和拼字一定要複誦。複誦完等對方說 Yes, that is right 再繼續。' },
    { id: 'd36-5', en: "I'll send you the datasheet with all the specs.", zh: '我會把包含所有規格的產品規格表寄給你。', note: 'datasheet 是產品規格表。客人問一堆細節時，這句能讓你不用一題一題當場答。' },
  ],
  dialogue: {
    title: 'Tom 一口氣丟出一串問題',
    lines: [
      { who: 'them', en: "Hi Queeni, Tom Hughes here. I have a list of questions, if that's okay.", zh: '嗨 Queeni，我是 Tom Hughes。如果方便的話，我有一串問題要問。' },
      { who: 'you', en: "Of course, Tom. Please go ahead. I'll take notes.", zh: '當然，Tom。請說。我會做筆記。' },
      { who: 'them', en: 'First, which certifications do the sensors have?', zh: '首先，這些感測器有哪些認證？' },
      { who: 'you', en: "That's a good question. Let me check and get back to you.", zh: '這是個好問題。我確認後再回覆你。' },
      { who: 'them', en: "Okay. Second, what's the price per unit?", zh: '好。第二，每台多少錢？' },
      { who: 'you', en: 'Price usually depends on quantity. How many units are you thinking about?', zh: '價格通常要看數量。你大概想要幾台？' },
      { who: 'them', en: 'Maybe thirty units to start.', zh: '也許先三十台。' },
      { who: 'you', en: "Thank you. I'll check with my manager and send you a quotation.", zh: '謝謝。我會問我的主管，再寄報價單給你。' },
      { who: 'them', en: "Third, what's the lead time?", zh: '第三，交期多久？' },
      { who: 'you', en: "I don't have the lead time in front of me. Let me check and get back to you.", zh: '我手邊沒有交期的資料。我確認後再回覆你。' },
      { who: 'them', en: 'And the warranty?', zh: '那保固呢？' },
      { who: 'you', en: "I'll check that too. I'll reply by the end of this week.", zh: '這個我也會確認。我會在這週結束前回覆你。' },
      { who: 'them', en: 'By Friday would be great. Can you send everything by email?', zh: '週五前最好。你可以把所有資料用 email 寄給我嗎？' },
      { who: 'you', en: 'Yes. Could you spell your email address for me, please?', zh: '可以。可以請你拼一下你的 email 地址嗎？' },
      { who: 'them', en: 'Sure. T-O-M, dot, H-U-G-H-E-S, at northfieldcare, dot com.', zh: '好。T-O-M，點，H-U-G-H-E-S，at northfieldcare，點 com。' },
      { who: 'you', en: 'Let me repeat that to make sure I have it right: tom dot hughes at northfieldcare dot com.', zh: '我複誦一遍確認：tom 點 hughes at northfieldcare 點 com。' },
      { who: 'them', en: 'Perfect. And my company name is Northfield, N-O-R-T-H-F-I-E-L-D.', zh: '正確。我的公司名稱是 Northfield，N-O-R-T-H-F-I-E-L-D。' },
      { who: 'you', en: 'Northfield, N-O-R-T-H-F-I-E-L-D. Thank you.', zh: 'Northfield，N-O-R-T-H-F-I-E-L-D。謝謝。' },
      { who: 'them', en: 'Can you also send me the datasheet?', zh: '你也可以寄規格表給我嗎？' },
      { who: 'you', en: "Yes. I'll send you the datasheet with all the specs.", zh: '可以。我會把包含所有規格的產品規格表寄給你。' },
      { who: 'them', en: 'Great. So, thirty units to start, and I need answers on certifications, price, lead time, and warranty.', zh: '很好。所以先三十台，我需要認證、價格、交期和保固的答案。' },
      { who: 'you', en: 'Let me repeat that: thirty units, and the four items by Friday. Is that right?', zh: '我複誦一下：三十台，還有這四項資料，週五前。對嗎？' },
      { who: 'them', en: 'Yes, exactly. Thanks, Queeni.', zh: '對，完全正確。謝謝，Queeni。' },
      { who: 'you', en: 'Thank you, Tom. Talk soon!', zh: '謝謝你，Tom。保持聯絡！' },
    ],
  },
  quiz: [
    {
      q: 'Tom 一共問了哪四件事，需要 Queeni 回覆？',
      options: ['認證、價格、交期、保固', '尺寸、顏色、重量、包裝', '樣品、運費、付款方式、發票'],
      answer: 0,
    },
    {
      q: 'Tom 問價格時，Queeni 先做了什麼？',
      options: ['直接報一個價格', '問他大概要幾台，說會問主管再寄報價單', '說價格不能公開'],
      answer: 1,
    },
    {
      q: 'Tom 要先買多少台？',
      options: ['十台', '三百台', '三十台'],
      answer: 2,
    },
    {
      q: 'Queeni 為什麼要複誦 email 和數字？',
      options: ['確認自己沒有聽錯', '因為她不想回答問題', '因為網路不穩'],
      answer: 0,
    },
  ],
  roleplay: {
    intro: '客人 Tom 連續問了好幾個你不知道答案的問題：認證、價格、交期、保固。這一天的重點是：不亂猜，說「我確認後回覆」，約好回覆時間，並且拼字和複誦 email 與數字。價格先問數量，再說會問主管。',
    start: 'n1',
    outro: '不知道答案不是問題，亂猜才是。你說會確認、約好時間、複誦 email 與數字，客人會覺得你很專業。',
    nodes: [
      {
        id: 'n1',
        theyEn: 'Hi Queeni. First question: which certifications do your sensors have?',
        theyZh: '嗨 Queeni。第一個問題：你們的感測器有哪些認證？',
        choices: [
          { en: "That's a good question. Let me check and get back to you.", zh: '這是個好問題。我確認後再回覆你。', next: 'n2' },
          { en: "I don't have the certification list with me. I'll ask our engineers and email you.", zh: '我手邊沒有認證清單。我問工程師後 email 你。', next: 'n2' },
          { en: 'Which certifications do you need for your market?', zh: '你的市場需要哪些認證？', next: 'n1-ask' },
        ],
      },
      {
        id: 'n1-ask',
        theyEn: "I'll send you the list by email. It depends on the country.",
        theyZh: '我會用 email 寄清單給你。要看國家而定。',
        choices: [
          { en: "Thank you. I'll check each one with our engineering team.", zh: '謝謝。我會一項一項請工程團隊確認。', next: 'n2' },
          { en: "Please send it. I'll check and get back to you.", zh: '請寄給我。我確認後回覆你。', next: 'n2' },
        ],
      },
      {
        id: 'n2',
        theyEn: "Okay. Second: what's the price per unit?",
        theyZh: '好。第二個：每台多少錢？',
        choices: [
          { en: 'Price usually depends on quantity. How many units are you thinking about?', zh: '價格通常要看數量。你大概想要幾台？', next: 'n3' },
          { en: "I don't have the price list in front of me. I'll ask my manager and send you a quotation.", zh: '我手邊沒有價目表。我問主管後寄報價單給你。', next: 'n3-mgr' },
          { en: "Sorry, do you mean for one sensor, or for a full setup?", zh: '不好意思，你是指一個感測器，還是整套設置？', next: 'n2-ask' },
        ],
      },
      {
        id: 'n2-ask',
        theyEn: 'Good point. I mean per sensor first, then we can talk about the platform.',
        theyZh: '問得好。我先問每個感測器的價格，之後再談平台。',
        choices: [
          { en: "Understood. I'll check with my manager and put it in the quotation.", zh: '了解。我問主管，寫進報價單裡。', next: 'n3-mgr' },
          { en: 'Thanks. How many units are you thinking about?', zh: '謝謝。你大概想要幾台？', next: 'n3' },
        ],
      },
      {
        id: 'n3',
        theyEn: 'Maybe thirty units to start. What about the lead time?',
        theyZh: '也許先三十台。那交期呢？',
        choices: [
          { en: "I don't have the lead time in front of me. Let me check and get back to you.", zh: '我手邊沒有交期的資料。我確認後再回覆你。', next: 'n4' },
          { en: "I'll include the lead time in the quotation.", zh: '我會把交期寫進報價單。', next: 'n4' },
          { en: "Sorry, could you say that again? Is thirty units the first order?", zh: '不好意思，可以再說一次嗎？三十台是第一張訂單嗎？', next: 'n3-repeat' },
        ],
      },
      {
        id: 'n3-mgr',
        theyEn: 'Sounds fine. I am thinking about thirty units to start. What about the lead time?',
        theyZh: '可以。我想先三十台。那交期呢？',
        choices: [
          { en: "I don't have the lead time in front of me. Let me check and get back to you.", zh: '我手邊沒有交期的資料。我確認後再回覆你。', next: 'n4' },
          { en: "I'll include the lead time in the quotation.", zh: '我會把交期寫進報價單。', next: 'n4' },
        ],
      },
      {
        id: 'n3-repeat',
        theyEn: 'Yes, maybe thirty units for a first trial order. Then more if it works.',
        theyZh: '對，也許三十台當第一次試單。如果順利再追加。',
        choices: [
          { en: 'Thirty units, understood. Let me check the lead time and get back to you.', zh: '三十台，了解。我確認交期後再回覆你。', next: 'n4' },
          { en: "Got it. I'll put the lead time and the quantity in the quotation.", zh: '知道了。我會把交期和數量寫進報價單。', next: 'n4' },
        ],
      },
      {
        id: 'n4',
        theyEn: 'And the warranty? Do you offer one?',
        theyZh: '那保固呢？你們有提供嗎？',
        choices: [
          { en: "I'll check that too. I'll reply by the end of this week.", zh: '這個我也會確認。我會在這週結束前回覆你。', next: 'n5' },
          { en: "I don't want to guess. I'll confirm the warranty terms and email you.", zh: '我不想亂猜。我會確認保固條款後 email 你。', next: 'n5' },
          { en: "I'll send you the datasheet with all the specs, and check the warranty separately.", zh: '我會寄含所有規格的規格表給你，保固另外確認。', next: 'n5' },
        ],
      },
      {
        id: 'n5',
        theyEn: 'By Friday would be great. Can you email me everything?',
        theyZh: '週五前最好。你可以把所有資料 email 給我嗎？',
        choices: askEmailChoices,
      },
      {
        id: 'n6-spell',
        theyEn: 'Sure. T-O-M, dot, H-U-G-H-E-S, at northfieldcare, dot com.',
        theyZh: '好。T-O-M，點，H-U-G-H-E-S，at northfieldcare，點 com。',
        choices: [
          { en: 'Let me repeat that: tom dot hughes at northfieldcare dot com. Is that right?', zh: '我複誦一下：tom 點 hughes at northfieldcare 點 com。對嗎？', next: 'n7' },
          { en: 'Sorry, could you spell the last part again, slowly?', zh: '不好意思，可以把最後一段再慢慢拼一次嗎？', next: 'n6-slow' },
        ],
      },
      {
        id: 'n6-chat',
        theyEn: "Done. It's tom.hughes@northfieldcare.com.",
        theyZh: '好了。是 tom.hughes@northfieldcare.com。',
        choices: [
          { en: 'Thank you. Let me repeat it to make sure I have it right: tom dot hughes at northfieldcare dot com.', zh: '謝謝。我複誦一遍確認：tom 點 hughes at northfieldcare 點 com。', next: 'n7' },
          { en: 'Got it, thanks. I will send everything to that address.', zh: '收到，謝謝。我會把所有資料寄到那個地址。', next: 'n7' },
        ],
      },
      {
        id: 'n6-slow',
        theyEn: 'Of course. N-O-R-T-H-F-I-E-L-D, then care, then dot com.',
        theyZh: '當然。N-O-R-T-H-F-I-E-L-D，然後 care，然後點 com。',
        choices: [
          { en: 'Thank you. So it is tom dot hughes at northfieldcare dot com. Is that right?', zh: '謝謝。所以是 tom 點 hughes at northfieldcare 點 com。對嗎？', next: 'n7' },
          { en: 'Northfield, N-O-R-T-H-F-I-E-L-D, then care. Got it, thank you.', zh: 'Northfield，N-O-R-T-H-F-I-E-L-D，然後 care。收到，謝謝。', next: 'n7' },
        ],
      },
      {
        id: 'n7',
        theyEn: 'Yes, that is right. So, thirty units to start, and I need certifications, price, lead time, and warranty.',
        theyZh: '對，正確。所以先三十台，我需要認證、價格、交期和保固。',
        choices: [
          { en: 'Let me repeat that: thirty units, and the four items by Friday. Is that right?', zh: '我複誦一下：三十台，還有這四項資料，週五前。對嗎？', next: 'n8' },
          { en: "I've noted everything. I'll send the datasheet and the answers by Friday.", zh: '我都記下來了。我會在週五前寄規格表和答覆。', next: 'n8' },
          { en: 'Thanks. Could I also confirm your company name, Northfield, N-O-R-T-H-F-I-E-L-D?', zh: '謝謝。我也確認一下你的公司名稱 Northfield，N-O-R-T-H-F-I-E-L-D，對嗎？', next: 'n8' },
        ],
      },
      {
        id: 'n8',
        theyEn: 'Exactly. Thank you, Queeni. You were very organized.',
        theyZh: '完全正確。謝謝你，Queeni。你很有條理。',
        choices: endChoices,
      },
    ],
  },
  freeTalk: {
    prompt: '假裝客人問你一個你不知道答案的問題（例如交期）：用 30 秒說你會確認、約回覆時間，並拼出你的 email 地址讓對方確認。email 換成你自己的。',
    hints: ["That's a good question. Let me ___.", "I'll reply by ___.", 'My email is ___, spelled ___.'],
  },
  youtube: {
    label: '想多聽一點：在電話裡拼字和確認',
    url: 'https://www.youtube.com/results?search_query=spelling+email+address+in+english+phone+call',
  },
}
