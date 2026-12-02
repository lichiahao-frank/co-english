import type { Day, RoleplayChoice } from '../types'

const priceChoices: RoleplayChoice[] = [
  { en: "I'll check pricing and get back to you. How many units is she thinking about?", zh: '我確認價格後再回覆你。她大概想要幾台？', next: 'n6-qty' },
  { en: "I don't have the price list in front of me. I'll ask my manager and email you.", zh: '我手邊沒有價目表。我會問主管，再 email 你。', next: 'n6-mgr' },
  { en: "Price usually depends on quantity, so let's find out the quantity first.", zh: '價格通常要看數量，我們先問清楚數量吧。', next: 'n6-qty' },
]

const endChoices: RoleplayChoice[] = [
  { en: "Anytime, Jessica. Good luck with your call!", zh: '隨時都可以，Jessica。祝你通話順利！', next: null },
  { en: "Happy to help. Call me if you have more questions.", zh: '很樂意幫忙。有問題隨時打給我。', next: null },
]

export const day32: Day = {
  day: 32,
  title: '一句話講清楚兩個產品的差別',
  scene: '美國子公司新同事來電',
  emoji: '🔀',
  goal: '用一句話講清楚兩個 sensor 差在哪，再依客人的情況推薦適合的那一個。',
  phrases: [
    { id: 'd32-1', en: 'The Fall & Posture Sensor detects falls and posture.', zh: '跌倒偵測器可以偵測跌倒和姿勢。', note: '這是型號 SD42300N1。它管的是「事件」：跌倒了就通知。' },
    { id: 'd32-2', en: "The Human Presence Sensor shows whether someone is in the room, even when they're still.", zh: '人體存在感測器會顯示房間裡有沒有人，即使人靜止不動也偵測得到。', note: '這是型號 SD42000N1。「即使不動也偵測得到」是它跟一般動作感應器最大的差別。它沒有跌倒偵測。' },
    { id: 'd32-3', en: 'One handles events, the other handles daily routines.', zh: '一個管事件，另一個管日常作息。', note: '這就是那句「一句話版本」。電梯裡遇到客人，只講這一句也夠用。' },
    { id: 'd32-4', en: 'They both connect to the same CareCore ADLs platform.', zh: '兩款都連到同一個 CareCore ADLs 平台。', note: '客人問「可以一起用嗎」時回答這句。ADLs 是日常生活活動的意思，唸 A-D-L-s。' },
    { id: 'd32-5', en: 'Which one fits depends on what your customer needs.', zh: '哪一款適合，要看你的客人需要什麼。', note: '業務眉角：不要一開口就推產品，先問客人最擔心什麼，再推薦。' },
  ],
  dialogue: {
    title: 'Jessica 打來：兩個 sensor 到底差在哪',
    lines: [
      { who: 'them', en: "Hi Queeni, it's Jessica from GWC Technology in California. I just joined the team last week.", zh: '嗨 Queeni，我是加州 GWC Technology 的 Jessica。我上週剛加入團隊。' },
      { who: 'you', en: 'Hi Jessica, welcome to the team! Nice to meet you.', zh: '嗨 Jessica，歡迎加入！很高興認識你。' },
      { who: 'them', en: "Thanks! I have a customer call tomorrow, and I'm confused about our two sensors. What's the difference?", zh: '謝謝！我明天有客戶電話，但我搞不清楚我們兩款感測器的差別。差在哪裡？' },
      { who: 'you', en: 'No problem. The Fall & Posture Sensor detects falls and posture.', zh: '沒問題。跌倒偵測器可以偵測跌倒和姿勢。' },
      { who: 'them', en: 'Okay. And the other one?', zh: '好。那另一款呢？' },
      { who: 'you', en: "The Human Presence Sensor shows whether someone is in the room, even when they're still.", zh: '人體存在感測器會顯示房間裡有沒有人，即使人靜止不動也偵測得到。' },
      { who: 'them', en: 'Even when they are not moving? Interesting.', zh: '連不動的時候也可以？有意思。' },
      { who: 'you', en: 'Yes. One handles events, the other handles daily routines.', zh: '對。一個管事件，另一個管日常作息。' },
      { who: 'them', en: 'Can you make it even simpler? I need one sentence for my customer.', zh: '可以再更簡單一點嗎？我需要一句話給客戶。' },
      { who: 'you', en: 'Sure. The fall sensor tells you when something happens, and the presence sensor tells you about daily life.', zh: '好。跌倒偵測器告訴你什麼時候出事，人體存在感測器告訴你日常生活的狀況。' },
      { who: 'them', en: 'That is clear. Does the Human Presence Sensor detect falls too?', zh: '這樣很清楚。人體存在感測器也能偵測跌倒嗎？' },
      { who: 'you', en: 'No, it does not. If a customer needs fall detection, we recommend the Fall & Posture Sensor.', zh: '不行，它沒有跌倒偵測。如果客人需要跌倒偵測，我們推薦跌倒偵測器。' },
      { who: 'them', en: 'Got it. Can the two be used together?', zh: '懂了。兩款可以一起用嗎？' },
      { who: 'you', en: 'Yes. They both connect to the same CareCore ADLs platform.', zh: '可以。兩款都連到同一個 CareCore ADLs 平台。' },
      { who: 'them', en: 'My customer has a mother who lives alone, and they also have a dog. Which one should I suggest?', zh: '我的客人有一位獨居的媽媽，他們家也有一隻狗。我該推薦哪一款？' },
      { who: 'you', en: 'Which one fits depends on what your customer needs. What worries her most?', zh: '哪一款適合，要看你的客人需要什麼。她最擔心什麼？' },
      { who: 'them', en: 'She worries about falls, but she also wants to know if her mother is active during the day.', zh: '她擔心跌倒，但也想知道媽媽白天有沒有活動。' },
      { who: 'you', en: 'Then both could work. The fall sensor covers falls, and the presence sensor covers daily activity.', zh: '那兩款都可以考慮。跌倒偵測器管跌倒，人體存在感測器管日常活動。' },
      { who: 'them', en: 'And the dog? Will it cause false alarms?', zh: '那隻狗呢？會造成誤報嗎？' },
      { who: 'you', en: 'The Human Presence Sensor can tell the difference between people and pets.', zh: '人體存在感測器分得出人和寵物。' },
      { who: 'them', en: 'Perfect, that is what I needed. Could you send me a short summary?', zh: '太好了，這正是我需要的。你可以寄一份簡短的摘要給我嗎？' },
      { who: 'you', en: "Of course. I'll send you a short email after this call.", zh: '當然。通話結束後我會寄一封簡短的 email 給你。' },
    ],
  },
  quiz: [
    {
      q: 'Jessica 是誰？她為什麼打電話來？',
      options: ['新客戶，想買樣品', '美國子公司的新同事，想搞懂兩款感測器的差別', '展覽主辦單位，想邀請參展'],
      answer: 1,
    },
    {
      q: '哪一款感測器有跌倒偵測？',
      options: ['人體存在感測器', '兩款都有', '跌倒偵測器'],
      answer: 2,
    },
    {
      q: 'Jessica 的客人最擔心什麼？Queeni 建議怎麼做？',
      options: ['擔心跌倒，也想知道白天有沒有活動，所以兩款都可以考慮', '只擔心寵物，所以只推薦跌倒偵測器', '擔心價格，所以先報價'],
      answer: 0,
    },
    {
      q: '通話結束後，Queeni 答應做什麼？',
      options: ['寄樣品到加州', '寄一封簡短的 email 摘要', '直接打給 Jessica 的客人'],
      answer: 1,
    },
  ],
  roleplay: {
    intro: '美國子公司的新同事 Jessica 打來，她明天要跟客人通話，想請你用最簡單的方式講清楚兩款產品，並依三位客人的情況（獨居長輩、長照機構、有狗的家庭）推薦。',
    start: 'n1',
    outro: '你已經能用一句話分清兩款產品，還會先問客人需要什麼再推薦。這就是業務的基本功。',
    nodes: [
      {
        id: 'n1',
        theyEn: "Hi Queeni, it's Jessica. I have a customer call tomorrow. What's the difference between our two sensors?",
        theyZh: '嗨 Queeni，我是 Jessica。我明天有客戶電話。我們兩款感測器差在哪裡？',
        choices: [
          { en: 'One handles events, the other handles daily routines.', zh: '一個管事件，另一個管日常作息。', next: 'n1-short' },
          { en: 'The Fall & Posture Sensor detects falls and posture. The Human Presence Sensor shows whether someone is in the room.', zh: '跌倒偵測器偵測跌倒和姿勢。人體存在感測器顯示房間裡有沒有人。', next: 'n2' },
          { en: 'Sorry, could you tell me about your customer first?', zh: '不好意思，可以先跟我說說你的客人嗎？', next: 'n1-ask' },
        ],
      },
      {
        id: 'n1-short',
        theyEn: 'Short and clear, I like it! Can you give me one example for each?',
        theyZh: '簡短又清楚，我喜歡！可以各給我一個例子嗎？',
        choices: [
          { en: 'The fall sensor tells you when someone falls. The presence sensor tells you if someone is home.', zh: '跌倒偵測器告訴你有人跌倒了。人體存在感測器告訴你家裡有沒有人。', next: 'n2' },
          { en: 'For events, think of falls. For daily life, think of how active someone is.', zh: '講事件，想到跌倒；講日常，想到一個人活動多不多。', next: 'n2' },
        ],
      },
      {
        id: 'n1-ask',
        theyEn: 'Sure. The customer is a daughter whose mother lives alone.',
        theyZh: '好。客人是一位女兒，她的媽媽獨居。',
        choices: [
          { en: 'Thanks. First, the Fall & Posture Sensor detects falls and posture.', zh: '謝謝。首先，跌倒偵測器可以偵測跌倒和姿勢。', next: 'n2' },
          { en: 'I see. One handles events, the other handles daily routines.', zh: '了解。一個管事件，另一個管日常作息。', next: 'n2' },
        ],
      },
      {
        id: 'n2',
        theyEn: 'Okay. The daughter worries about falls at night. Which one should I suggest?',
        theyZh: '好。這位女兒擔心媽媽晚上跌倒。我該推薦哪一款？',
        choices: [
          { en: 'The Fall & Posture Sensor. It detects falls, and nobody has to wear anything.', zh: '跌倒偵測器。它可以偵測跌倒，而且不用穿戴任何東西。', next: 'n3' },
          { en: 'Both could work: the fall sensor for events, the presence sensor for daily routines.', zh: '兩款都可以考慮：跌倒偵測器管事件，人體存在感測器管日常作息。', next: 'n3' },
          { en: 'Which one fits depends on what she needs. What worries her most?', zh: '哪一款適合，要看她需要什麼。她最擔心什麼？', next: 'n2-ask' },
        ],
      },
      {
        id: 'n2-ask',
        theyEn: 'She worries about falls the most. But she also wants to know her mother is active during the day.',
        theyZh: '她最擔心跌倒。但她也想知道媽媽白天有沒有活動。',
        choices: [
          { en: 'Then I suggest both. They connect to the same CareCore ADLs platform.', zh: '那我建議兩款都用。它們連到同一個 CareCore ADLs 平台。', next: 'n3' },
          { en: 'Start with the fall sensor for falls. Add the presence sensor for daily activity.', zh: '先用跌倒偵測器處理跌倒，再加人體存在感測器看日常活動。', next: 'n3' },
        ],
      },
      {
        id: 'n3',
        theyEn: 'Great. Another customer runs a senior living community with about forty residents. What should I tell them?',
        theyZh: '很好。另一位客人經營一個長照住宅社區，大約有四十位住戶。我該怎麼跟他們說？',
        choices: [
          { en: 'Both sensors work in senior living communities. Staff can monitor everything from one central screen.', zh: '兩款都適合長照住宅社區。工作人員可以在同一個集中畫面監看。', next: 'n4' },
          { en: 'What matters more to them: fall alerts, or activity trends?', zh: '他們比較在意哪個：跌倒警報，還是活動趨勢？', next: 'n3-ask' },
          { en: 'The Fall & Posture Sensor can send fall alerts and email notifications. I can send you the details.', zh: '跌倒偵測器可以發出跌倒警報和 email 通知。我可以把細節寄給你。', next: 'n4' },
        ],
      },
      {
        id: 'n3-ask',
        theyEn: 'Good question. They want fast fall alerts, but the manager also likes long-term trends.',
        theyZh: '好問題。他們想要即時的跌倒警報，但經理也喜歡長期趨勢。',
        choices: [
          { en: 'Then both again: fall alerts from one, activity records and trends from the platform.', zh: '那還是兩款：一款管跌倒警報，平台提供活動紀錄和趨勢。', next: 'n4' },
          { en: 'The CareCore ADLs platform keeps activity records and long-term trends. Fall alerts come from the Fall & Posture Sensor.', zh: 'CareCore ADLs 平台有活動紀錄和長期趨勢。跌倒警報來自跌倒偵測器。', next: 'n4' },
        ],
      },
      {
        id: 'n4',
        theyEn: 'Perfect. Now a smart-home customer. They have a dog and want to know when someone is in the room.',
        theyZh: '很好。再來是智慧家庭的客人。他們有一隻狗，想知道房間裡什麼時候有人。',
        choices: [
          { en: 'The Human Presence Sensor can tell the difference between people and pets.', zh: '人體存在感測器分得出人和寵物。', next: 'n5' },
          { en: 'It detects people even when they are still, and it separates people from cats and dogs.', zh: '人靜止不動也偵測得到，而且分得出人跟貓狗。', next: 'n5' },
          { en: 'Do they want to know if someone is home, or if someone fell?', zh: '他們想知道的是家裡有沒有人，還是有沒有人跌倒？', next: 'n4-ask' },
        ],
      },
      {
        id: 'n4-ask',
        theyEn: 'Just if someone is home. No falls.',
        theyZh: '只想知道家裡有沒有人。不需要跌倒偵測。',
        choices: [
          { en: 'Then the Human Presence Sensor is the right one. It can also tell people from pets.', zh: '那人體存在感測器就是對的選擇。它也分得出人跟寵物。', next: 'n5' },
          { en: 'The Human Presence Sensor fits that. It does not detect falls, but it works when people are still.', zh: '人體存在感測器適合這個需求。它沒有跌倒偵測，但人靜止不動也偵測得到。', next: 'n5' },
        ],
      },
      {
        id: 'n5',
        theyEn: 'Can customers use both sensors together?',
        theyZh: '客人可以兩款一起用嗎？',
        choices: [
          { en: 'Yes. They both connect to the same CareCore ADLs platform.', zh: '可以。兩款都連到同一個 CareCore ADLs 平台。', next: 'n6' },
          { en: 'Yes. The fall sensor handles events, and the presence sensor handles daily routines.', zh: '可以。跌倒偵測器管事件，人體存在感測器管日常作息。', next: 'n6' },
          { en: 'Sorry, do you mean in one room, or in one building?', zh: '不好意思，你是指同一個房間，還是同一棟建築？', next: 'n5-ask' },
        ],
      },
      {
        id: 'n5-ask',
        theyEn: 'Good point. I mean in the same home, so one platform for everything.',
        theyZh: '問得好。我是指同一個家，用一個平台管全部。',
        choices: [
          { en: 'Yes. Both sensors work with one platform, CareCore ADLs.', zh: '可以。兩款感測器都搭配同一個平台 CareCore ADLs。', next: 'n6' },
          { en: 'For the exact setup, let me check with my team and get back to you.', zh: '實際怎麼設定，我先跟同事確認再回覆你。', next: 'n6' },
        ],
      },
      {
        id: 'n6',
        theyEn: 'Great. One more thing: the customer asked about price. What should I say?',
        theyZh: '很好。還有一件事：客人問了價格。我該怎麼說？',
        choices: priceChoices,
      },
      {
        id: 'n6-qty',
        theyEn: 'Good idea. I will ask her about the quantity. Could you write a short summary for me?',
        theyZh: '好主意。我會問她數量。你可以幫我寫一份簡短的摘要嗎？',
        choices: [
          { en: 'Sure. Fall & Posture for events, Human Presence for daily life.', zh: '好。跌倒偵測器管事件，人體存在感測器管日常生活。', next: 'n7' },
          { en: "Sure. I'll email a short summary today.", zh: '好。我今天會寄一份簡短的摘要。', next: 'n7' },
          { en: 'Sorry, do you need one line, or one page?', zh: '不好意思，你要的是一句話，還是一頁？', next: 'n6-ask' },
        ],
      },
      {
        id: 'n6-mgr',
        theyEn: "That's fine. I'll tell her we'll come back with a quotation. Could you write a short summary for me?",
        theyZh: '沒問題。我會跟她說我們會回覆報價單。你可以幫我寫一份簡短的摘要嗎？',
        choices: [
          { en: 'Sure. Fall & Posture for events, Human Presence for daily life.', zh: '好。跌倒偵測器管事件，人體存在感測器管日常生活。', next: 'n7' },
          { en: "Sure. I'll email a short summary today.", zh: '好。我今天會寄一份簡短的摘要。', next: 'n7' },
          { en: 'Sorry, do you need one line, or one page?', zh: '不好意思，你要的是一句話，還是一頁？', next: 'n6-ask' },
        ],
      },
      {
        id: 'n6-ask',
        theyEn: 'One page is perfect, with both products and which customer fits which.',
        theyZh: '一頁剛剛好，寫兩款產品，還有哪種客人適合哪一款。',
        choices: [
          { en: "Got it. I'll send you a one-page summary today.", zh: '了解。我今天寄一頁摘要給你。', next: 'n7' },
          { en: "No problem. I'll email it before your call tomorrow.", zh: '沒問題。我會在你明天通話前寄出。', next: 'n7' },
        ],
      },
      {
        id: 'n7',
        theyEn: 'Thank you so much, Queeni. This was really helpful!',
        theyZh: '非常謝謝你，Queeni。這真的很有幫助！',
        choices: endChoices,
      },
    ],
  },
  freeTalk: {
    prompt: '用 60 秒向一位新同事說明兩款感測器：先用一句話講差別，再各說一個功能，最後說哪一款適合哪種客人。',
    hints: ['The Fall & Posture Sensor ___.', 'The Human Presence Sensor ___.', 'Which one fits depends on ___.'],
    seconds: 60,
  },
  youtube: {
    label: '想多聽一點：怎麼用英文講清楚產品差別',
    url: 'https://www.youtube.com/results?search_query=how+to+explain+product+differences+in+english+sales',
  },
}
