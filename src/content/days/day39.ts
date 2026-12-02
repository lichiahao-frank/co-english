import type { Day, RoleplayChoice } from '../types'

const followChoices: RoleplayChoice[] = [
  { en: 'What do you sell to them today?', zh: '你們現在賣什麼給他們？', next: 'n3' },
  { en: 'So if I understand correctly, you mainly supply care facilities.', zh: '所以如果我沒理解錯，你們主要供應照護機構。', next: 'n3-sum' },
  { en: 'Sorry, I missed the last part. Could you say it again?', zh: '不好意思，最後那段我沒聽到。可以再說一次嗎？', next: 'n2-rep' },
]

const whyChoices: RoleplayChoice[] = [
  { en: 'What made you interested in our sensors?', zh: '是什麼讓你對我們的感測器有興趣？', next: 'n4' },
  { en: 'Is anyone asking you for something new?', zh: '有人跟你們要求新的東西嗎？', next: 'n4-ask' },
  { en: 'Sorry, why is pressing a button a problem?', zh: '不好意思，為什麼要按按鈕會是問題？', next: 'n4-why' },
]

const handsChoices: RoleplayChoice[] = [
  { en: 'With the fall sensor, nobody has to wear anything or press a button.', zh: '跌倒偵測器不用穿戴，也不用按按鈕。', next: 'n5-prod' },
  { en: 'Which one interests you more, the fall sensor or the presence sensor?', zh: '你比較有興趣的是跌倒偵測器還是人體存在感測器？', next: 'n5-which' },
  { en: 'Is privacy a big topic for your customers?', zh: '隱私對你們的客戶是很大的議題嗎？', next: 'n5-priv' },
]

const recapChoices: RoleplayChoice[] = [
  { en: 'That makes sense. The fall sensor covers events, and the presence sensor covers daily life.', zh: '有道理。跌倒偵測器管事件，人體存在感測器管日常。', next: 'n6' },
  { en: 'Thanks for explaining. Let me make sure I got that right: about 40 facilities, mainly aged care.', zh: '謝謝說明。我確認一下有沒有聽對：大約 40 家機構，主要是長照。', next: 'n6' },
]

export const day39: Day = {
  day: 39,
  title: '了解客戶：問對問題',
  scene: '與 Daniel 的 con-call：他介紹 CareBridge',
  emoji: '🔍',
  goal: '會問客戶的公司、市場、客人與需求，並用自己的話複述確認。',
  phrases: [
    { id: 'd39-1', en: 'Could you tell me a bit about your company?', zh: '可以簡單介紹一下你們公司嗎？', note: '第一次談合作，先讓客戶講自己。a bit 讓語氣比較輕鬆，不像在審問。' },
    { id: 'd39-2', en: 'Which markets do you cover right now?', zh: '你們目前涵蓋哪些市場？', note: '經銷商最先要問的事：他負責哪些國家或地區，之後才知道代理範圍怎麼談。' },
    { id: 'd39-3', en: 'Who are your main customers?', zh: '你們的主要客戶是誰？', note: '問客戶類型（機構、家庭、通路），才知道要推哪個產品、強調哪些功能。' },
    { id: 'd39-4', en: 'What made you interested in our sensors?', zh: '是什麼讓你對我們的感測器有興趣？', note: '客戶講出動機，你就知道他最在意什麼，後面介紹產品才有重點。' },
    { id: 'd39-5', en: 'So if I understand correctly, you mainly supply care facilities.', zh: '所以如果我沒理解錯，你們主要供應照護機構。', note: '用自己的話複述一次，既確認沒聽錯，也讓客戶覺得你有在聽。後面可以換成任何一句他說過的話。' },
  ],
  dialogue: {
    title: 'Daniel 介紹 CareBridge：市場、客戶、現有產品',
    lines: [
      { who: 'you', en: 'Thanks again for joining, Daniel. Could you tell me a bit about your company?', zh: '再次謝謝你加入，Daniel。可以簡單介紹一下你們公司嗎？' },
      { who: 'them', en: 'Sure. CareBridge is based in Melbourne. We distribute care technology to aged care providers in Australia and New Zealand.', zh: '好。CareBridge 總部在墨爾本。我們把照護科技產品經銷給澳洲和紐西蘭的長照業者。' },
      { who: 'you', en: 'Which markets do you cover right now?', zh: '你們目前涵蓋哪些市場？' },
      { who: 'them', en: 'Mostly Victoria, New South Wales and Queensland, plus a growing business in New Zealand.', zh: '主要是維多利亞州、新南威爾斯州和昆士蘭州，加上正在成長的紐西蘭業務。' },
      { who: 'you', en: 'Who are your main customers?', zh: '你們的主要客戶是誰？' },
      { who: 'them', en: 'Mainly aged care operators. We serve about 40 facilities today, and a few home-care providers too.', zh: '主要是長照機構的經營者。我們現在服務大約 40 家機構，也有少數居家照護業者。' },
      { who: 'you', en: 'So if I understand correctly, you mainly supply care facilities.', zh: '所以如果我沒理解錯，你們主要供應照護機構。' },
      { who: 'them', en: 'Mostly, yes. Some are big groups, and some are single sites.', zh: '大致上是。有些是大型集團，有些是單一據點。' },
      { who: 'you', en: 'What do you sell to them today?', zh: '你們現在賣什麼給他們？' },
      { who: 'them', en: 'Pendant alarms and nurse-call systems. They work well, but residents have to press a button.', zh: '緊急呼叫墜飾和護理呼叫系統。效果不錯，但住民必須自己按按鈕。' },
      { who: 'you', en: 'Is that a problem?', zh: '這是個問題嗎？' },
      { who: 'them', en: "Often, yes. Residents forget to wear the pendant, or they can't reach the button after a fall.", zh: '常常是。住民會忘記戴墜飾，或是跌倒之後搆不到按鈕。' },
      { who: 'you', en: 'I see. Is anyone asking you for something new?', zh: '了解。有人跟你們要求新的東西嗎？' },
      { who: 'them', en: 'Definitely. Facility managers want something hands-free. And families ask a lot about privacy.', zh: '當然有。機構主管想要不用動手的方案。家屬也很常問隱私。' },
      { who: 'you', en: 'What made you interested in our sensors?', zh: '是什麼讓你對我們的感測器有興趣？' },
      { who: 'them', en: 'Two things. Nobody has to wear anything, and the processing happens on the device. I read that on your website.', zh: '兩件事。沒有人需要穿戴任何東西，而且處理是在裝置上進行的。我是在你們網站上讀到的。' },
      { who: 'you', en: 'That is right. With the fall sensor, nobody has to wear anything or press a button.', zh: '沒錯。跌倒偵測器不用穿戴，也不用按按鈕。' },
      { who: 'them', en: "That's exactly what my customers are asking for.", zh: '這正是我的客戶想要的。' },
      { who: 'you', en: 'Which one interests you more, the fall sensor or the presence sensor?', zh: '你比較有興趣的是跌倒偵測器還是人體存在感測器？' },
      { who: 'them', en: 'Honestly, both. Falls are the big worry, but staff also want to know about daily routines.', zh: '老實說兩個都想。跌倒是最大的擔心，但員工也想知道住民的日常作息。' },
      { who: 'you', en: 'That makes sense. The fall sensor covers events, and the presence sensor covers daily life.', zh: '有道理。跌倒偵測器管事件，人體存在感測器管日常。' },
      { who: 'them', en: 'I like that. Could you walk me through both of them next?', zh: '我喜歡這個分法。接下來可以幫我介紹這兩款嗎？' },
      { who: 'you', en: 'Of course. Let me make sure I got that right: about 40 facilities, mainly aged care, in Australia and New Zealand.', zh: '當然。我先確認有沒有聽對：澳洲和紐西蘭大約 40 家機構，主要是長照。' },
      { who: 'them', en: 'Exactly. Would you like me to send a short company profile?', zh: '沒錯。需要我寄一份簡短的公司簡介給你嗎？' },
      { who: 'you', en: 'Yes, please. That would help me a lot.', zh: '好，麻煩你。那對我很有幫助。' },
    ],
  },
  quiz: [
    {
      q: 'CareBridge 現在主要賣什麼給客戶？',
      options: ['智慧音箱', '緊急呼叫墜飾與護理呼叫系統', '整套居家裝潢'],
      answer: 1,
    },
    {
      q: '關於 CareBridge 的客戶，下列哪一項正確？',
      options: ['只有一般家庭', '約 400 家零售店', '約 40 家長照機構，加上少數居家照護業者'],
      answer: 2,
    },
    {
      q: 'Daniel 為什麼對這兩款感測器有興趣？',
      options: ['不用穿戴也不用按按鈕，而且影像不外送', '價格最便宜', 'Daniel 的家人想用'],
      answer: 0,
    },
    {
      q: 'Daniel 想先了解哪一款？',
      options: ['只要人體存在感測器', '只要跌倒偵測器', '兩款都想：跌倒是最大擔心，員工也想知道日常作息'],
      answer: 2,
    },
  ],
  roleplay: {
    intro: '連線順利，議程也講好了。今天輪到你主導：Daniel 要介紹 CareBridge，你要問對問題，了解他的市場、客人和需求。你每次的選擇都會影響他怎麼回答。',
    start: 'n1',
    outro: '你問到了他的市場、客戶、現在賣什麼，還有為什麼對你們的感測器有興趣。問對問題，是業務最重要的第一步。',
    nodes: [
      {
        id: 'n1',
        theyEn: 'Thanks again for the time, Queeni. Where would you like me to start?',
        theyZh: '再次謝謝你的時間，Queeni。你希望我從哪裡開始？',
        choices: [
          { en: 'Could you tell me a bit about your company?', zh: '可以簡單介紹一下你們公司嗎？', next: 'n2-co' },
          { en: 'Which markets do you cover right now?', zh: '你們目前涵蓋哪些市場？', next: 'n2-mk' },
          { en: 'Who are your main customers?', zh: '你們的主要客戶是誰？', next: 'n2-cu' },
          { en: "Sorry, you're breaking up. Could you say that again?", zh: '不好意思，你的聲音斷斷續續。可以再說一次嗎？', next: 'n1-rep' },
        ],
      },
      {
        id: 'n1-rep',
        theyEn: 'Sorry! I said, where would you like me to start? With my company, or with my markets?',
        theyZh: '抱歉！我是說，你希望我從哪裡開始？先講公司，還是先講市場？',
        choices: [
          { en: 'Please start with your company.', zh: '請先從你們公司開始。', next: 'n2-co' },
          { en: 'Which markets do you cover right now?', zh: '你們目前涵蓋哪些市場？', next: 'n2-mk' },
        ],
      },
      {
        id: 'n2-co',
        theyEn: 'CareBridge is based in Melbourne. We distribute care technology to aged care providers in Australia and New Zealand.',
        theyZh: 'CareBridge 總部在墨爾本。我們把照護科技產品經銷給澳洲和紐西蘭的長照業者。',
        choices: followChoices,
      },
      {
        id: 'n2-mk',
        theyEn: 'Mostly Victoria, New South Wales and Queensland in Australia, plus a growing business in New Zealand.',
        theyZh: '澳洲主要是維多利亞州、新南威爾斯州和昆士蘭州，加上正在成長的紐西蘭業務。',
        choices: followChoices,
      },
      {
        id: 'n2-cu',
        theyEn: 'Mainly aged care operators. We serve about 40 facilities today, and a few home-care providers too.',
        theyZh: '主要是長照機構的經營者。我們現在服務大約 40 家機構，也有少數居家照護業者。',
        choices: followChoices,
      },
      {
        id: 'n2-rep',
        theyEn: 'No problem. In short, we serve about 40 facilities. What would you like to know next?',
        theyZh: '沒問題。簡單說，我們服務大約 40 家機構。你接下來想知道什麼？',
        choices: [
          { en: 'What do you sell to them today?', zh: '你們現在賣什麼給他們？', next: 'n3' },
          { en: 'So if I understand correctly, you mainly supply care facilities.', zh: '所以如果我沒理解錯，你們主要供應照護機構。', next: 'n3-sum' },
        ],
      },
      {
        id: 'n3-sum',
        theyEn: 'Mostly, yes, plus a few home-care providers. Today we sell pendant alarms and nurse-call systems. They work, but residents have to press a button.',
        theyZh: '大致上是，加上少數居家照護業者。我們現在賣緊急呼叫墜飾和護理呼叫系統。效果不錯，但住民必須自己按按鈕。',
        choices: whyChoices,
      },
      {
        id: 'n3',
        theyEn: 'Pendant alarms and nurse-call systems. They work well, but residents have to press a button.',
        theyZh: '緊急呼叫墜飾和護理呼叫系統。效果不錯，但住民必須自己按按鈕。',
        choices: whyChoices,
      },
      {
        id: 'n4-why',
        theyEn: "Residents forget to wear the pendant, or they can't reach the button after a fall.",
        theyZh: '住民會忘記戴墜飾，或是跌倒之後搆不到按鈕。',
        choices: [
          { en: 'I see. What made you interested in our sensors?', zh: '了解。是什麼讓你對我們的感測器有興趣？', next: 'n4' },
          { en: 'That makes sense. Is anyone asking you for something new?', zh: '有道理。有人跟你們要求新的東西嗎？', next: 'n4-ask' },
        ],
      },
      {
        id: 'n4',
        theyEn: 'Honestly, because residents forget their pendants. Facility managers want something hands-free, and families ask a lot about privacy.',
        theyZh: '老實說，因為住民會忘記戴墜飾。機構主管想要不用動手的方案，家屬也很常問隱私。',
        choices: handsChoices,
      },
      {
        id: 'n4-ask',
        theyEn: 'Definitely. Facility managers want something hands-free, and families ask a lot about privacy.',
        theyZh: '當然有。機構主管想要不用動手的方案，家屬也很常問隱私。',
        choices: handsChoices,
      },
      {
        id: 'n5-prod',
        theyEn: "That's exactly what my customers are asking for.",
        theyZh: '這正是我的客戶想要的。',
        choices: recapChoices,
      },
      {
        id: 'n5-which',
        theyEn: 'Honestly, both. Falls are the big worry, but staff also want to know about daily routines.',
        theyZh: '老實說兩個都想。跌倒是最大的擔心，但員工也想知道住民的日常作息。',
        choices: recapChoices,
      },
      {
        id: 'n5-priv',
        theyEn: "Very much. Families always ask me if it's a camera. I'd like to hear how it works.",
        theyZh: '非常大。家屬總是問我這是不是攝影機。我想聽聽它是怎麼運作的。',
        choices: [
          { en: 'Each sensor processes everything on the device and sends no raw images.', zh: '每款感測器都在裝置上處理所有資料，不會送出原始影像。', next: 'n6' },
          { en: "Good to know. I'll explain how it works in a moment.", zh: '了解。我等一下會說明它怎麼運作。', next: 'n6' },
        ],
      },
      {
        id: 'n6',
        theyEn: 'Great. Could you walk me through both sensors next?',
        theyZh: '很好。接下來可以幫我介紹這兩款感測器嗎？',
        choices: [
          { en: 'Of course. Let me share my screen. Can you see it?', zh: '當然。我來分享畫面，你看得到嗎？', next: null },
          { en: 'Yes. And could you send me a short company profile?', zh: '好。另外可以寄一份簡短的公司簡介給我嗎？', next: null },
        ],
      },
    ],
  },
  freeTalk: {
    prompt: '假裝你剛認識一位海外經銷商：用 30 秒問他三件事——他的公司、涵蓋哪些市場、主要客戶是誰。最後用一句話複述確認。',
    hints: ['Could you tell me a bit about ___?', 'Which markets do you ___?', 'So if I understand correctly, you ___.'],
  },
  youtube: {
    label: '想多聽一點：業務如何問客戶問題',
    url: 'https://www.youtube.com/results?search_query=business+english+asking+questions+to+clients',
  },
}
