import type { Day, RoleplayChoice } from '../types'

const c8: RoleplayChoice[] = [
  { en: "I'm looking forward to a long partnership.", zh: '我期待一段長久的合作關係。', next: 'n9a' },
  { en: 'Thank you for everything, Daniel. I will do my best for you.', zh: '謝謝你的一切，Daniel。我會為你盡全力。', next: 'n9b' },
  { en: "Let's keep in touch. I will email you on Friday.", zh: '保持聯絡吧。我週五會寄 email 給你。', next: 'n9c' },
]

const c7: RoleplayChoice[] = [
  { en: 'Thank you, Daniel. I practiced every day, and I am still learning.', zh: '謝謝你，Daniel。我每天練習，現在還在學。', next: 'n8a' },
  { en: "Thank you! I was nervous at first, but I'm not afraid anymore.", zh: '謝謝！我一開始很緊張，但現在不害怕了。', next: 'n8b' },
  { en: 'Thank you. Your patience helped me a lot.', zh: '謝謝你。你的耐心幫了我很多。', next: 'n8c' },
]

const c6: RoleplayChoice[] = [
  { en: 'I will send you a proforma invoice by Friday.', zh: '我週五前會寄預開發票給你。', next: 'n7a' },
  { en: 'First, I will send a proforma invoice. It shows the products, quantities, and the terms we confirm.', zh: '首先我會寄預開發票。上面會寫產品、數量，和我們確認的條件。', next: 'n7b' },
  { en: 'I will email you today to confirm what we discussed, and send the proforma invoice later.', zh: '我今天會寄 email 確認我們討論的內容，預開發票稍後再寄。', next: 'n7c' },
]

const c5: RoleplayChoice[] = [
  { en: 'I will confirm the details with my manager first. Then I will send everything in writing.', zh: '我會先跟主管確認細節，然後把所有內容用書面寄給你。', next: 'n6a' },
  { en: "I don't want to give you wrong information. I will check the price, payment, and delivery time and send a quotation.", zh: '我不想給你錯誤的資訊。我會確認價格、付款和交期，再寄報價單。', next: 'n6b' },
  { en: 'Could you tell me when you need the units? I will check with our team.', zh: '可以告訴我你什麼時候需要這些機器嗎？我會跟我們的團隊確認。', next: 'n6c' },
]

const c4: RoleplayChoice[] = [
  { en: 'I understand why that matters. Exclusivity is a decision for our management, so I will discuss it with my manager.', zh: '我了解這為什麼重要。獨家代理是由我們管理層決定的，所以我會跟主管討論。', next: 'n5a' },
  { en: "That's an important question. I cannot answer it today, but I will bring it to my manager and reply by Friday.", zh: '這是個重要的問題。我今天無法回答，但我會帶去給主管，週五前回覆。', next: 'n5b' },
  { en: 'Could you send me your sales plan for Australia and New Zealand? It will help me explain it to my manager.', zh: '可以把你們澳洲和紐西蘭的銷售計畫寄給我嗎？這有助於我向主管說明。', next: 'n5c' },
]

const c3: RoleplayChoice[] = [
  { en: 'Let me repeat the quantities to be sure: one hundred units, sixty fall sensors and forty presence sensors.', zh: '讓我複述一遍數量確認：一百台，六十個跌倒偵測器和四十個人體存在感測器。', next: 'n4a' },
  { en: "Congratulations to your team, Daniel! That's sixty Fall & Posture Sensors and forty Human Presence Sensors, right?", zh: '恭喜你的團隊，Daniel！是六十個 Fall & Posture Sensor 和四十個 Human Presence Sensor，對嗎？', next: 'n4b' },
  { en: 'Thank you! One hundred units is a big step. May I ask how you plan to use them?', zh: '謝謝你！一百台是很大的一步。可以請問你打算怎麼使用嗎？', next: 'n4c' },
]

const c2: RoleplayChoice[] = [
  { en: "That's wonderful news. Thank you for your trust.", zh: '這是很棒的消息。謝謝你的信任。', next: 'n3a' },
  { en: "That's great to hear! What did the nurses like most?", zh: '真高興聽到！護理師最喜歡什麼？', next: 'n3b' },
  { en: 'Thank you for telling me. Could I hear a little more about the feedback?', zh: '謝謝你告訴我。我可以多聽一點回饋的內容嗎？', next: 'n3c' },
]

const c1: RoleplayChoice[] = [
  { en: 'Hi Daniel! Yes, I can hear you. Can you hear me okay?', zh: '嗨 Daniel！對，我聽得到你。你聽得到我嗎？', next: 'n2a' },
  { en: "Sorry, you're breaking up a little. Could you say that again?", zh: '抱歉，你的聲音有點斷斷續續。可以再說一次嗎？', next: 'n2b' },
  { en: 'Hello Daniel! The line is not clear. Shall we turn off our videos for a moment?', zh: '哈囉 Daniel！訊號不太好。我們先暫時關掉視訊好嗎？', next: 'n2c' },
]

const bye: RoleplayChoice[] = [
  { en: 'Thank you again, Daniel. Talk to you on Friday!', zh: '再次謝謝你，Daniel。週五再聊！', next: null },
  { en: 'It was a pleasure. Have a good evening!', zh: '很愉快。祝你有個美好的夜晚！', next: null },
  { en: 'Thank you, Daniel. This is just the beginning!', zh: '謝謝你，Daniel。這只是開始！', next: null },
]

export const day60: Day = {
  day: 60,
  title: '最終驗收：Daniel 打來談第一張訂單',
  scene: '視訊電話，Daniel 帶著試點的好消息',
  emoji: '🏆',
  goal: '用這兩個月學到的一切：處理通話、確認數量、不亂承諾，並收下第一張訂單的好消息。',
  phrases: [
    { id: 'd60-1', en: "That's wonderful news. Thank you for your trust.", zh: '這是很棒的消息。謝謝你的信任。', note: '客人帶來好消息時，先開心地接住，再謝謝他的信任。這比馬上談細節更有溫度。' },
    { id: 'd60-2', en: 'Let me repeat the quantities to be sure.', zh: '讓我複述一遍數量確認。', note: '訂單的數字一定要複述。數量、型號、日期，聽一次不夠，說一次才安心。' },
    { id: 'd60-3', en: 'I will confirm the details with my manager first.', zh: '我會先跟主管確認細節。', note: '價格、付款、交期、獨家代理都不是你當場能答應的。這句話永遠安全。' },
    { id: 'd60-4', en: 'I will send you a proforma invoice by Friday.', zh: '我週五前會寄預開發票給你。', note: 'proforma invoice 是正式出貨前先給客人看的預開發票，寫明產品、數量和條件。要約日期，但先確認公司作業流程。' },
    { id: 'd60-5', en: "I'm looking forward to a long partnership.", zh: '我期待一段長久的合作關係。', note: '收尾時說一句關係導向的話，客人會記得。' },
  ],
  dialogue: {
    title: 'Daniel 打來談第一張訂單',
    lines: [
      { who: 'them', en: 'Hello? Queeni, can you hear me?', zh: '哈囉？Queeni，你聽得到我嗎？' },
      { who: 'you', en: 'Hi Daniel! Yes, I can hear you. Can you hear me?', zh: '嗨 Daniel！對，我聽得到你。你聽得到我嗎？' },
      { who: 'them', en: 'Yes! Funny, this feels like our first call. The sound kept breaking up. Do you remember?', zh: '聽得到！好好笑，這好像我們第一通電話。聲音一直斷斷續續。你記得嗎？' },
      { who: 'you', en: 'I remember! Today the line is much better.', zh: '我記得！今天的訊號好多了。' },
      { who: 'them', en: 'And your English sounds much more confident, if I may say so.', zh: '而且如果我可以這麼說的話，你的英文聽起來自信多了。' },
      { who: 'you', en: 'Thank you, Daniel. That makes me happy.', zh: '謝謝你，Daniel。這讓我很開心。' },
      { who: 'them', en: 'I have good news. The pilot went very well. The nurses gave positive feedback, and the facility wants to continue with all twenty units.', zh: '我有好消息。試點進行得很順利。護理師給了正面的回饋，機構想繼續使用全部二十台。' },
      { who: 'you', en: "That's wonderful news. Thank you for your trust.", zh: '這是很棒的消息。謝謝你的信任。' },
      { who: 'them', en: 'So we would like to place our first order: one hundred units. Sixty Fall & Posture Sensors and forty Human Presence Sensors.', zh: '所以我們想下第一張訂單：一百台。六十個 Fall & Posture Sensor 和四十個 Human Presence Sensor。' },
      { who: 'you', en: 'Let me repeat the quantities to be sure. One hundred units in total: sixty fall sensors and forty presence sensors. Is that right?', zh: '讓我複述一遍數量確認。總共一百台：六十個跌倒偵測器和四十個人體存在感測器。對嗎？' },
      { who: 'them', en: "That's right.", zh: '沒錯。' },
      { who: 'them', en: 'I also need to ask. Can we have exclusivity for Australia and New Zealand?', zh: '我也要問一下。我們可以有澳洲和紐西蘭的獨家代理嗎？' },
      { who: 'you', en: 'I understand why that matters. Exclusivity is a decision for our management, so I will discuss it with my manager.', zh: '我了解這為什麼重要。獨家代理是由我們管理層決定的，所以我會跟主管討論。' },
      { who: 'them', en: 'Okay. And what about the price, payment, and delivery time for this order?', zh: '好。那這張訂單的價格、付款和交期呢？' },
      { who: 'you', en: 'I will confirm the details with my manager first. Then I will send everything in writing.', zh: '我會先跟主管確認細節，然後把所有內容用書面寄給你。' },
      { who: 'them', en: 'That sounds fair. What happens next?', zh: '聽起來合理。接下來會怎麼進行？' },
      { who: 'you', en: 'I will send you a proforma invoice by Friday. It will show the products, quantities, and the terms we confirm.', zh: '我週五前會寄預開發票給你。上面會寫產品、數量，和我們確認的條件。' },
      { who: 'them', en: 'Perfect. When we first talked, I was not sure about working with a new supplier. Now I feel good about it.', zh: '太好了。我們剛開始談的時候，我不確定要不要跟新的供應商合作。現在我很放心。' },
      { who: 'you', en: 'Thank you, Daniel. Your questions helped me learn a lot, too.', zh: '謝謝你，Daniel。你的問題也讓我學到很多。' },
      { who: 'them', en: 'I think this will be a good partnership.', zh: '我想這會是一段很好的合作關係。' },
      { who: 'you', en: "I'm looking forward to a long partnership.", zh: '我期待一段長久的合作關係。' },
      { who: 'them', en: 'Me too. Shall we talk on Friday after you send the invoice?', zh: '我也是。你寄出發票後，我們週五再聊好嗎？' },
      { who: 'you', en: 'Yes, Friday works. Thank you again, Daniel!', zh: '好，週五可以。再次謝謝你，Daniel！' },
    ],
  },
  quiz: [
    {
      q: '一開始 Daniel 說這通電話讓他想到什麼？',
      options: ['展覽上第一次見面', '他們第一通電話，聲音斷斷續續', '上次的晚餐'],
      answer: 1,
    },
    {
      q: 'Daniel 的第一張訂單內容是什麼？',
      options: ['二十台，全部是人體存在感測器', '一百台，全部是跌倒偵測器', '一百台：六十個跌倒偵測器和四十個人體存在感測器'],
      answer: 2,
    },
    {
      q: 'Daniel 問到澳紐獨家代理時，Queeni 怎麼回答？',
      options: ['馬上答應', '說這是管理層決定，會跟主管討論', '直接拒絕'],
      answer: 1,
    },
    {
      q: 'Queeni 說她週五前會寄什麼給 Daniel？',
      options: ['預開發票 proforma invoice', '貨物', '簽好名的合約'],
      answer: 0,
    },
  ],
  roleplay: {
    intro: '最終驗收！Daniel 又打來了，就像第一通電話那樣。這次他帶來好消息：試點順利，他想下第一張訂單。用這兩個月學到的一切：處理通話、確認數量、不亂承諾，並把下一步約好。價格、付款、交期、獨家代理都要跟主管確認。',
    start: 'n1',
    outro: '60 天完成了！第一次通話，你連「聽得到嗎」都要緊張；今天你用英文接下了第一張訂單的好消息：確認數量、守住不能承諾的事、約好下一步。杜塞道夫的章蓋好了，整本護照集滿了！',
    nodes: [
      {
        id: 'n1',
        theyEn: 'Hello? Queeni? Can you hear me? The line is a little unclear on my side.',
        theyZh: '哈囉？Queeni？你聽得到我嗎？我這邊的訊號有點不清楚。',
        choices: c1,
      },
      {
        id: 'n2a',
        theyEn: 'Yes, now I can hear you clearly. Funny, this reminds me of our first call! I have good news: the pilot went very well.',
        theyZh: '對，現在我聽得很清楚。好好笑，這讓我想到我們第一通電話！我有好消息：試點進行得很順利。',
        choices: c2,
      },
      {
        id: 'n2b',
        theyEn: "Sorry about that, my Wi-Fi is acting up. Is it better now? This reminds me of our first call! I have good news: the pilot went very well.",
        theyZh: '抱歉，我的 Wi-Fi 不太穩。現在好一點了嗎？這讓我想到我們第一通電話！我有好消息：試點進行得很順利。',
        choices: c2,
      },
      {
        id: 'n2c',
        theyEn: "Good idea. Audio only is better. It's just like our first call! I have good news: the pilot went very well.",
        theyZh: '好主意。只用語音比較好。就像我們第一通電話！我有好消息：試點進行得很順利。',
        choices: c2,
      },
      {
        id: 'n3a',
        theyEn: 'The nurses gave positive feedback, and the facility wants to continue. So we would like to place our first order: one hundred units, sixty Fall & Posture Sensors and forty Human Presence Sensors.',
        theyZh: '護理師給了正面的回饋，機構想繼續使用。所以我們想下第一張訂單：一百台，六十個 Fall & Posture Sensor 和四十個 Human Presence Sensor。',
        choices: c3,
      },
      {
        id: 'n3b',
        theyEn: 'They liked the clear alerts and the daily activity records. The facility wants to continue. So we would like to place our first order: one hundred units, sixty Fall & Posture Sensors and forty Human Presence Sensors.',
        theyZh: '他們喜歡清楚的警報和每日活動紀錄。機構想繼續使用。所以我們想下第一張訂單：一百台，六十個 Fall & Posture Sensor 和四十個 Human Presence Sensor。',
        choices: c3,
      },
      {
        id: 'n3c',
        theyEn: 'Mostly positive. Some questions along the way, but the team feels good. The facility wants to continue. So we would like to place our first order: one hundred units, sixty Fall & Posture Sensors and forty Human Presence Sensors.',
        theyZh: '大部分是正面的。過程中有些問題，但團隊感覺不錯。機構想繼續使用。所以我們想下第一張訂單：一百台，六十個 Fall & Posture Sensor 和四十個 Human Presence Sensor。',
        choices: c3,
      },
      {
        id: 'n4a',
        theyEn: "That's right. One more thing: can we have exclusivity for Australia and New Zealand?",
        theyZh: '沒錯。還有一件事：我們可以有澳洲和紐西蘭的獨家代理嗎？',
        choices: c4,
      },
      {
        id: 'n4b',
        theyEn: "Thank you, and yes, exactly right. One more thing: can we have exclusivity for Australia and New Zealand?",
        theyZh: '謝謝你，而且對，完全正確。還有一件事：我們可以有澳洲和紐西蘭的獨家代理嗎？',
        choices: c4,
      },
      {
        id: 'n4c',
        theyEn: 'We want to put them in several care facilities in Melbourne first, then grow. One more thing: can we have exclusivity for Australia and New Zealand?',
        theyZh: '我們想先放在墨爾本的幾家照護機構，再慢慢擴大。還有一件事：我們可以有澳洲和紐西蘭的獨家代理嗎？',
        choices: c4,
      },
      {
        id: 'n5a',
        theyEn: "I understand, thank you for being honest. And what about the price, payment, and delivery time for this order?",
        theyZh: '我了解，謝謝你的坦白。那這張訂單的價格、付款和交期呢？',
        choices: c5,
      },
      {
        id: 'n5b',
        theyEn: "Friday is fine. I appreciate you taking it to your manager. And what about the price, payment, and delivery time for this order?",
        theyZh: '週五可以。我感謝你把它帶給主管。那這張訂單的價格、付款和交期呢？',
        choices: c5,
      },
      {
        id: 'n5c',
        theyEn: "Of course, I'll send the plan this week. And what about the price, payment, and delivery time for this order?",
        theyZh: '當然，我這週會寄計畫。那這張訂單的價格、付款和交期呢？',
        choices: c5,
      },
      {
        id: 'n6a',
        theyEn: "That sounds fair. I prefer a careful answer to a fast one. What happens next?",
        theyZh: '聽起來合理。我寧願要謹慎的答案，不要快的答案。接下來會怎麼進行？',
        choices: c6,
      },
      {
        id: 'n6b',
        theyEn: "Thank you for not guessing. That's what I like about working with you. What happens next?",
        theyZh: '謝謝你沒有亂猜。這是我喜歡跟你合作的地方。接下來會怎麼進行？',
        choices: c6,
      },
      {
        id: 'n6c',
        theyEn: "We'd like the units in about two months, but I know it depends on you. What happens next?",
        theyZh: '我們希望大約兩個月後拿到機器，但我知道要看你們的情況。接下來會怎麼進行？',
        choices: c6,
      },
      {
        id: 'n7a',
        theyEn: 'Perfect. By the way, when we first talked, I was not sure about a new supplier. Now I feel good about it. And your English sounds much more confident!',
        theyZh: '太好了。對了，我們剛開始談的時候，我不確定要不要跟新的供應商合作。現在我很放心。而且你的英文聽起來自信多了！',
        choices: c7,
      },
      {
        id: 'n7b',
        theyEn: "That's very clear. I like having it in writing. By the way, when we first talked, I was not sure about a new supplier. Now I feel good about it. And your English sounds much more confident!",
        theyZh: '很清楚。我喜歡有書面資料。對了，我們剛開始談的時候，我不確定要不要跟新的供應商合作。現在我很放心。而且你的英文聽起來自信多了！',
        choices: c7,
      },
      {
        id: 'n7c',
        theyEn: "Good plan. An email today will help me tell my team. By the way, when we first talked, I was not sure about a new supplier. Now I feel good about it. And your English sounds much more confident!",
        theyZh: '好計畫。今天的 email 可以幫我告訴我的團隊。對了，我們剛開始談的時候，我不確定要不要跟新的供應商合作。現在我很放心。而且你的英文聽起來自信多了！',
        choices: c7,
      },
      {
        id: 'n8a',
        theyEn: "That shows. Your hard work is clear. I think this will be a good partnership.",
        theyZh: '看得出來。你的努力很明顯。我想這會是一段很好的合作關係。',
        choices: c8,
      },
      {
        id: 'n8b',
        theyEn: "You don't sound nervous at all. I think this will be a good partnership.",
        theyZh: '你聽起來一點也不緊張。我想這會是一段很好的合作關係。',
        choices: c8,
      },
      {
        id: 'n8c',
        theyEn: "That's kind of you. We learned together. I think this will be a good partnership.",
        theyZh: '你真客氣。我們是一起學習的。我想這會是一段很好的合作關係。',
        choices: c8,
      },
      {
        id: 'n9a',
        theyEn: "Me too. Let's speak on Friday after you send the invoice. Thank you, Queeni!",
        theyZh: '我也是。你寄出發票後，我們週五再聊。謝謝你，Queeni！',
        choices: bye,
      },
      {
        id: 'n9b',
        theyEn: "I know you will. That's why we chose Good Way. Let's speak on Friday. Thank you, Queeni!",
        theyZh: '我知道你會。這就是我們選擇 Good Way 的原因。我們週五再聊。謝謝你，Queeni！',
        choices: bye,
      },
      {
        id: 'n9c',
        theyEn: "Great, I'll look out for it. Let's speak on Friday. Thank you, Queeni!",
        theyZh: '太好了，我會留意。我們週五再聊。謝謝你，Queeni！',
        choices: bye,
      },
    ],
  },
  freeTalk: {
    prompt: '最終挑戰：用 1 分鐘回顧這兩個月。說說你剛開始時的感覺、現在能用英文做到什麼，以及接下來想做什麼。錄下來，留給自己當紀念。',
    hints: ['Two months ago, I was ___.', 'Now I can ___.', 'Next, I want to ___.'],
    seconds: 60,
  },
  youtube: {
    label: '想多聽一點：繼續練下去',
    url: 'https://www.youtube.com/results?search_query=business+english+conversation+practice+sales',
  },
}
