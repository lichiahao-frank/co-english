import type { Day, RoleplayChoice } from '../types'

const quoteChoices: RoleplayChoice[] = [
  { en: "Thank you. I'll put the pricing details in a formal quotation.", zh: '謝謝。我會把價格細節放進正式報價單。', next: 'n4' },
  { en: "That's a good start. I'll share it with my management.", zh: '這是個好的開始。我會跟管理層分享。', next: 'n4' },
]

export const day41: Day = {
  day: 41,
  title: '談代理條件：不承諾，但不失禮',
  scene: '與 Daniel 的 con-call：他想要獨家代理',
  emoji: '🤝',
  goal: '客戶要獨家、要價格、要最小訂購量時，能禮貌地不承諾，並請對方先提供銷售預估。',
  phrases: [
    { id: 'd41-1', en: 'Could you share your sales forecast for the first year?', zh: '可以分享你們第一年的銷售預估嗎？', note: 'forecast 是銷售預估。客戶問價格或獨家，先請他給預估數量，才能報出合理的條件。' },
    { id: 'd41-2', en: 'Exclusivity is a decision for our management.', zh: '獨家代理要由我們管理層決定。', note: 'exclusivity 就是獨家。你不是決策者，直接說這是管理層的決定，既誠實又不失禮。換成你的真實情況：誰決定，就說誰。' },
    { id: 'd41-3', en: "I'll put the pricing details in a formal quotation.", zh: '我會把價格細節放進正式報價單。', note: '客戶在電話裡追問價格，不要報數字，改約報價單。quotation 就是報價單。' },
    { id: 'd41-4', en: 'How many units are you thinking of for the first order?', zh: '第一張訂單你們大概想訂多少台？', note: 'units 是「台數」。問第一張訂單的量，客戶比較容易給具體數字。MOQ 是最小訂購量，這是客戶端常用的縮寫。' },
    { id: 'd41-5', en: 'Let me discuss this with my management and come back to you.', zh: '讓我跟管理層討論，再回覆你。', note: '通用的緩衝句，任何你不能當場決定的事都能用。記得補上時間，例如 by the end of next week。' },
  ],
  dialogue: {
    title: 'Daniel 想要獨家代理，也問價格和最小訂購量',
    lines: [
      { who: 'them', en: "Queeni, let's talk about the partnership. We'd like to be your exclusive distributor for Australia and New Zealand, for both sensors.", zh: 'Queeni，我們來談合作。我們想當你們在澳洲和紐西蘭的獨家經銷商，兩款感測器都要。' },
      { who: 'you', en: "Thank you, we're glad to hear that. Exclusivity is a decision for our management, so I can't promise anything today.", zh: '謝謝，我們很高興聽到這個。獨家代理要由我們管理層決定，所以今天我不能承諾任何事。' },
      { who: 'them', en: "I understand. But it matters to us. We'd be investing in training and marketing.", zh: '我了解。但這對我們很重要。我們會投入訓練和行銷。' },
      { who: 'you', en: "I understand that. I'll make sure your plan is explained clearly to them.", zh: '我明白。我會確保把你們的計畫清楚地轉達給他們。' },
      { who: 'them', en: 'Good. Can you tell me about price tiers and the MOQ?', zh: '好。可以跟我說說價格級距和 MOQ 嗎？' },
      { who: 'you', en: 'Pricing depends on the quantity. Could you share your sales forecast for the first year?', zh: '價格要看數量。可以分享你們第一年的銷售預估嗎？' },
      { who: 'them', en: "Sure. We're thinking about 300 units in the first year, across both products.", zh: '好。我們預估第一年大約 300 台，兩款加起來。' },
      { who: 'you', en: 'That is helpful. How many units are you thinking of for the first order?', zh: '這很有幫助。第一張訂單你們大概想訂多少台？' },
      { who: 'them', en: 'Probably 50 of each to start, and more once our pilots go well.', zh: '大概每款 50 台起步，試點順利之後再增加。' },
      { who: 'you', en: 'Thanks. Which one do you expect to sell more of?', zh: '謝謝。你預期哪一款會賣得比較多？' },
      { who: 'them', en: 'Probably the fall sensor, maybe 60 percent. But the presence sensor will grow.', zh: '大概是跌倒偵測器，可能佔六成。但人體存在感測器會慢慢成長。' },
      { who: 'you', en: 'That helps me a lot. Thank you.', zh: '這對我幫助很大。謝謝。' },
      { who: 'them', en: 'Could you give me a rough price per unit now? Just so I can plan.', zh: '你現在能給我一個大概的單價嗎？只是方便我做規劃。' },
      { who: 'you', en: "I'd rather give you an accurate number than guess. I'll put the pricing details in a formal quotation.", zh: '我寧可給你準確的數字，也不想亂猜。我會把價格細節放進正式報價單。' },
      { who: 'them', en: 'Okay. When can I expect that?', zh: '好。我什麼時候可以收到？' },
      { who: 'you', en: 'Let me discuss this with my management and come back to you by the end of next week.', zh: '讓我跟管理層討論，下週底前回覆你。' },
      { who: 'them', en: 'And on exclusivity?', zh: '那獨家代理的部分呢？' },
      { who: 'you', en: "I'll raise it at the same time. It would help to see your marketing and training plan in writing.", zh: '我會同時提出來。如果能看到你們的行銷與訓練計畫的書面資料會很有幫助。' },
      { who: 'them', en: "I can send a short plan together with the forecast.", zh: '我可以把一份簡短的計畫跟預估一起寄給你。' },
      { who: 'you', en: "That would be great. Is there anything else you'd like me to pass on to management?", zh: '那太好了。還有什麼想要我轉達給管理層的嗎？' },
      { who: 'them', en: "Just that we're serious. We want to build this market together.", zh: '只要告訴他們我們很認真。我們想一起把這個市場做起來。' },
      { who: 'you', en: "I'll tell them. Thank you for being open about your plans.", zh: '我會轉告。謝謝你坦誠說出你們的計畫。' },
      { who: 'them', en: 'Thank you for being straight with me. Some suppliers promise everything on the first call.', zh: '謝謝你對我直話直說。有些供應商第一通電話就什麼都答應。' },
      { who: 'you', en: "I'd rather be clear than make promises I can't keep.", zh: '我寧可講清楚，也不要做到不了的承諾。' },
    ],
  },
  quiz: [
    {
      q: 'Daniel 提出什麼合作要求？',
      options: ['只代理人體存在感測器，不限地區', '在澳洲和紐西蘭獨家代理兩款感測器', '買斷 Good Way 全部產品線'],
      answer: 1,
    },
    {
      q: '面對獨家代理的要求，Queeni 怎麼回應？',
      options: ['當場答應', '直接拒絕', '說這要由管理層決定，今天不能承諾'],
      answer: 2,
    },
    {
      q: 'Queeni 請 Daniel 提供什麼，好準備報價？',
      options: ['第一年的銷售預估（數量）', '他們現有產品的報價', '公司的財務報表'],
      answer: 0,
    },
    {
      q: '接下來會怎麼進行？',
      options: ['Queeni 現在就報一個大概的單價', 'Queeni 與管理層討論，下週底前回覆，並寄正式報價單', 'Daniel 下週直接下訂單'],
      answer: 1,
    },
  ],
  roleplay: {
    intro: 'Daniel 切入重點：他想要澳洲和紐西蘭的獨家代理，還要問價格級距跟最小訂購量。記得，你不報價、不承諾獨家，但可以禮貌地請他先給銷售預估，並約好回覆時間。',
    start: 'n1',
    outro: '你沒有承諾任何做不到的事，還拿到了他的預估數字、約好回覆時間。客戶反而更信任你。',
    nodes: [
      {
        id: 'n1',
        theyEn: 'Queeni, we would like to become your exclusive distributor for Australia and New Zealand. Is that something you can agree to?',
        theyZh: 'Queeni，我們想成為你們在澳洲和紐西蘭的獨家經銷商。這個你可以同意嗎？',
        choices: [
          { en: 'Thank you, we are happy to hear that. Exclusivity is a decision for our management.', zh: '謝謝，我們很高興聽到這個。獨家代理要由我們管理層決定。', next: 'n2-mgmt' },
          { en: 'Let me understand your plan first. Could you share your sales forecast for the first year?', zh: '讓我先了解你們的計畫。可以分享你們第一年的銷售預估嗎？', next: 'n2-fc' },
          { en: 'Sorry, you broke up. Did you say exclusive for both countries?', zh: '不好意思，你斷線了。你是說兩個國家都要獨家嗎？', next: 'n1-conf' },
          { en: 'Exclusive for both products, or just one of them?', zh: '兩款產品都要獨家，還是只要其中一款？', next: 'n2-both' },
        ],
      },
      {
        id: 'n1-conf',
        theyEn: 'Yes, exclusive for Australia and New Zealand, for both sensors.',
        theyZh: '對，澳洲和紐西蘭獨家，兩款感測器都要。',
        choices: [
          { en: 'I see. Exclusivity is a decision for our management.', zh: '了解。獨家代理要由我們管理層決定。', next: 'n2-mgmt' },
          { en: 'I see. Could you share your sales forecast for the first year?', zh: '了解。可以分享你們第一年的銷售預估嗎？', next: 'n2-fc' },
        ],
      },
      {
        id: 'n2-both',
        theyEn: 'Both. We think they work best together: one for events, one for daily life.',
        theyZh: '兩款都要。我們認為搭配起來最好：一個管事件，一個管日常。',
        choices: [
          { en: 'I agree. Exclusivity is a decision for our management.', zh: '我同意。獨家代理要由我們管理層決定。', next: 'n2-mgmt' },
          { en: 'I agree. Could you share your sales forecast for the first year?', zh: '我同意。可以分享你們第一年的銷售預估嗎？', next: 'n2-fc' },
        ],
      },
      {
        id: 'n2-mgmt',
        theyEn: "I understand, but it matters to us. We'd be investing in training and marketing. Can you tell me about the price tiers and the MOQ?",
        theyZh: '我了解，但這對我們很重要。我們會投入訓練和行銷。可以跟我說說價格級距和 MOQ 嗎？',
        choices: [
          { en: 'Pricing depends on quantity. Could you share your sales forecast for the first year?', zh: '價格要看數量。可以分享你們第一年的銷售預估嗎？', next: 'n3-got' },
          { en: 'How many units are you thinking of for the first order?', zh: '第一張訂單你們大概想訂多少台？', next: 'n3-first' },
          { en: 'Sorry, what does MOQ stand for?', zh: '不好意思，MOQ 是什麼的縮寫？', next: 'n3-moq' },
        ],
      },
      {
        id: 'n2-fc',
        theyEn: "Sure. We're thinking about 300 units in the first year, across both products. Can you tell me about the price tiers and the MOQ?",
        theyZh: '好。我們預估第一年大約 300 台，兩款加起來。可以跟我說說價格級距和 MOQ 嗎？',
        choices: [
          { en: "Thanks, that helps. I'll put the pricing details in a formal quotation.", zh: '謝謝，這很有幫助。我會把價格細節放進正式報價單。', next: 'n4' },
          { en: 'How many units are you thinking of for the first order?', zh: '第一張訂單你們大概想訂多少台？', next: 'n3-first' },
          { en: 'MOQ is the minimum order quantity, right? I will check what applies and confirm.', zh: 'MOQ 是最小訂購量，對嗎？我會確認適用的條件再回覆你。', next: 'n4' },
        ],
      },
      {
        id: 'n3-moq',
        theyEn: "MOQ means minimum order quantity: the smallest first order you'd accept.",
        theyZh: 'MOQ 是最小訂購量：就是你們願意接受的最小的第一張訂單。',
        choices: [
          { en: 'I see. Could you share your sales forecast for the first year?', zh: '了解。可以分享你們第一年的銷售預估嗎？', next: 'n3-got' },
          { en: 'I see. How many units are you thinking of for the first order?', zh: '了解。第一張訂單你們大概想訂多少台？', next: 'n3-first' },
        ],
      },
      {
        id: 'n3-got',
        theyEn: "We're thinking about 300 units in the first year, across both products.",
        theyZh: '我們預估第一年大約 300 台，兩款加起來。',
        choices: [
          { en: 'That helps a lot. How many units are you thinking of for the first order?', zh: '這很有幫助。第一張訂單你們大概想訂多少台？', next: 'n3-first' },
          { en: "That helps a lot. I'll put the pricing details in a formal quotation.", zh: '這很有幫助。我會把價格細節放進正式報價單。', next: 'n4' },
        ],
      },
      {
        id: 'n3-first',
        theyEn: 'Probably 50 of each to start, and more once our pilots go well.',
        theyZh: '大概每款 50 台起步，試點順利之後再增加。',
        choices: quoteChoices,
      },
      {
        id: 'n4',
        theyEn: 'Could you give me a rough price per unit now? Just so I can plan.',
        theyZh: '你現在能給我一個大概的單價嗎？只是方便我做規劃。',
        choices: [
          { en: "I'd rather give you an accurate number than guess today.", zh: '我寧可給你準確的數字，今天不想亂猜。', next: 'n5' },
          { en: 'Let me discuss this with my management and come back to you.', zh: '讓我跟管理層討論，再回覆你。', next: 'n5' },
          { en: 'Sorry, I did not catch that. Could you say it once more?', zh: '不好意思，我沒聽清楚。可以再說一次嗎？', next: 'n4-rep' },
          { en: 'Pricing depends on quantity and terms. The quotation will show everything clearly.', zh: '價格要看數量和條件。報價單會把一切寫清楚。', next: 'n5' },
        ],
      },
      {
        id: 'n4-rep',
        theyEn: 'I asked if you could give me a rough price per unit now. Just for planning.',
        theyZh: '我問的是你現在能不能給我一個大概的單價，只是做規劃用。',
        choices: [
          { en: "I'd rather give you an accurate number than guess. I'll put it in the quotation.", zh: '我寧可給你準確的數字，也不想亂猜。我會寫在報價單裡。', next: 'n5' },
          { en: 'Let me discuss this with my management and come back to you.', zh: '讓我跟管理層討論，再回覆你。', next: 'n5' },
        ],
      },
      {
        id: 'n5',
        theyEn: 'Understood. When can I expect an answer, including on exclusivity?',
        theyZh: '了解。我什麼時候可以得到答覆，包括獨家代理的部分？',
        choices: [
          { en: 'Let me discuss this with my management and come back to you by the end of next week.', zh: '讓我跟管理層討論，下週底前回覆你。', next: 'n6' },
          { en: "I'll ask them and send you a date by email.", zh: '我會去問他們，再用 email 告訴你日期。', next: 'n6' },
          { en: 'Could you send your marketing and training plan too? It will help my management decide.', zh: '可以也寄你們的行銷與訓練計畫嗎？這會幫助我們管理層決定。', next: 'n5-plan' },
        ],
      },
      {
        id: 'n5-plan',
        theyEn: "Sure, I'll send a short plan together with the forecast.",
        theyZh: '好，我會把一份簡短的計畫跟預估一起寄給你。',
        choices: [
          { en: 'Thank you. That will help a lot.', zh: '謝謝。那會很有幫助。', next: 'n6' },
          { en: "Perfect. I'll pass it on to my management.", zh: '太好了。我會轉交給管理層。', next: 'n6' },
        ],
      },
      {
        id: 'n6',
        theyEn: 'Good. Thank you for being straight with me. Some suppliers promise everything on the first call.',
        theyZh: '很好。謝謝你對我直話直說。有些供應商第一通電話就什麼都答應。',
        choices: [
          { en: "I'd rather be clear than make promises I can't keep.", zh: '我寧可講清楚，也不要做到不了的承諾。', next: null },
          { en: 'Thank you for being open about your plans, Daniel.', zh: '謝謝你坦誠說出你們的計畫，Daniel。', next: null },
        ],
      },
    ],
  },
  freeTalk: {
    prompt: '假裝客戶問：「可以給我獨家代理嗎？價格多少？」用 30 秒回答：不承諾獨家、不報價，請他給銷售預估，並說你會跟管理層討論後回覆。',
    hints: ['Exclusivity is a decision for ___.', 'Could you share your ___ for the first year?', 'Let me discuss this with ___ and come back to you by ___.'],
  },
  youtube: {
    label: '想多聽一點：跟經銷商談合作條件',
    url: 'https://www.youtube.com/results?search_query=business+english+distributor+negotiation+call',
  },
}
