import type { Day, RoleplayChoice } from '../types'

const c7: RoleplayChoice[] = [
  { en: 'Could you confirm your email address, please?', zh: '可以跟我確認一下你的 email 嗎？', next: 'n8a' },
  { en: 'Could you send me your questions before the demo? I will prepare.', zh: '可以在 demo 前把你們的問題寄給我嗎？我會先準備。', next: 'n8b' },
  { en: 'Is there anyone else I should invite to the demo?', zh: '還有誰是我該邀請來看 demo 的嗎？', next: 'n8c' },
]

const c6: RoleplayChoice[] = [
  { en: "I'll send the email today. Can we talk again on Wednesday?", zh: '我今天會寄 email。我們週三再聊好嗎？', next: 'n7a' },
  { en: "I'll check the details with my manager and reply by Friday.", zh: '我會跟主管確認細節，週五前回覆你。', next: 'n7b' },
  { en: 'Let me check my calendar. What day is good for you?', zh: '我看一下行事曆。你哪一天方便？', next: 'n7c' },
]

const c5: RoleplayChoice[] = [
  { en: 'Would you like to see a quick online demo? Your director can join.', zh: '你想看一個簡短的線上 demo 嗎？你的主管也可以一起參加。', next: 'n6a' },
  { en: 'I can send you a sample unit to try.', zh: '我可以寄一台樣品給你們試用。', next: 'n6b' },
  { en: 'I can send you a short summary and the datasheet first. Then we can decide.', zh: '我可以先寄給你簡短的摘要和規格表，再一起決定。', next: 'n6c' },
]

const c4: RoleplayChoice[] = [
  { en: 'The Fall & Posture Sensor tells you right away when a fall event happens.', zh: 'Fall & Posture Sensor 在發生跌倒事件時會馬上通知你。', next: 'n5a' },
  { en: 'The Human Presence Sensor shows daily activity. You can set an alert for no activity.', zh: 'Human Presence Sensor 看的是日常活動。你可以設定「太久沒活動」的警報。', next: 'n5b' },
  { en: 'Both work with one platform, CareCore ADLs, so you can use them together.', zh: '兩個都搭配同一個 CareCore ADLs 平台，可以一起用。', next: 'n5c' },
]

const c3: RoleplayChoice[] = [
  { en: "I'm following up on our conversation about Maple Grove. How are things going?", zh: '我是來跟進我們聊過的 Maple Grove。最近進展如何？', next: 'n4a' },
  { en: 'Have you had a chance to talk to your team about the sensors?', zh: '你有機會跟團隊談過這些感測器了嗎？', next: 'n4b' },
  { en: 'I would like to understand your needs better. What matters most for your residents?', zh: '我想多了解你們的需求。對住民來說最重要的是什麼？', next: 'n4c' },
]

const c2: RoleplayChoice[] = [
  { en: 'Do you have five minutes to talk?', zh: '你有五分鐘可以聊聊嗎？', next: 'n3a' },
  { en: "I'll be quick. I just want to say thank you for visiting our booth.", zh: '我會很快。我只是想謝謝你來我們的攤位。', next: 'n3b' },
  { en: 'Sorry, is it too early or too late for you there?', zh: '不好意思，你那邊現在會不會太早或太晚？', next: 'n3c' },
]

const bye: RoleplayChoice[] = [
  { en: 'Thank you for your time, Linda. Talk soon!', zh: '謝謝你的時間，Linda。再聊！', next: null },
  { en: "Have a great day. I'll email you today.", zh: '祝你有美好的一天。我今天會寄 email 給你。', next: null },
  { en: 'Have a wonderful week, Linda!', zh: '祝你有美好的一週，Linda！', next: null },
]

export const day52: Day = {
  day: 52,
  title: '展後追蹤電話',
  scene: '展覽結束後一週，你打電話給 Linda',
  emoji: '📞',
  goal: '展覽後主動打電話給客人：讓對方想起你、確認需求，然後提議線上 demo 或樣品。',
  phrases: [
    { id: 'd52-1', en: 'We met at our booth at the show last week.', zh: '我們上週在展覽的攤位見過面。', note: '追蹤電話的第一句，幫對方喚起記憶。換成你真實的展覽時間，例如 two weeks ago。' },
    { id: 'd52-2', en: "I'm following up on our conversation.", zh: '我打來跟進我們上次的談話。', note: 'follow up 是業務最常用的字，電話和 email 的開頭都能用。' },
    { id: 'd52-3', en: 'Do you have five minutes to talk?', zh: '你有五分鐘可以聊聊嗎？', note: '先問對方有沒有空再開始，很有禮貌。說明時間很短，客人比較不會拒絕。' },
    { id: 'd52-4', en: 'Would you like to see a quick online demo?', zh: '你想看一個簡短的線上 demo 嗎？', note: '追蹤電話最好有一個明確的下一步。demo 是最容易讓客人答應的邀請。' },
    { id: 'd52-5', en: 'I can send you a sample unit to try.', zh: '我可以寄一台樣品給你試用。', note: '只說「可以寄」，數量、費用和時間要先跟主管確認，不要當場承諾。' },
  ],
  dialogue: {
    title: '展覽後，打電話給 Linda',
    lines: [
      { who: 'you', en: 'Hello, is this Linda Carter? This is Queeni from Good Way Technology in Taiwan.', zh: '你好，請問是 Linda Carter 嗎？我是台灣 Good Way Technology 的 Queeni。' },
      { who: 'them', en: 'Yes, speaking. Oh, hi Queeni!', zh: '我是。喔，嗨 Queeni！' },
      { who: 'you', en: 'Hi Linda. We met at our booth at the show last week.', zh: '嗨 Linda。我們上週在展覽的攤位見過面。' },
      { who: 'them', en: 'Of course, I remember. You showed me the fall detection demo.', zh: '當然記得。你給我看了跌倒偵測的 demo。' },
      { who: 'you', en: 'That is right. Do you have five minutes to talk?', zh: '沒錯。你有五分鐘可以聊聊嗎？' },
      { who: 'them', en: 'Sure, I have a few minutes before my next meeting.', zh: '好啊，我下一場會議前還有幾分鐘。' },
      { who: 'you', en: "Great. I'm following up on our conversation about Maple Grove.", zh: '太好了。我打來跟進我們聊過的 Maple Grove。' },
      { who: 'them', en: "Yes. We're looking at ways to make our communities safer, especially at night.", zh: '對。我們正在找方法，讓我們的社區更安全，尤其是夜間。' },
      { who: 'you', en: 'That is helpful to know. Which is more important for your team, fall alerts or daily activity?', zh: '這個資訊很有幫助。對你的團隊來說，跌倒警報和日常活動哪個比較重要？' },
      { who: 'them', en: 'Mostly falls. But my director also asked about tracking daily routines.', zh: '主要是跌倒。不過我的主管也問到能不能追蹤日常作息。' },
      { who: 'you', en: 'I see. The Fall & Posture Sensor handles fall events, and the Human Presence Sensor shows daily activity.', zh: '了解。Fall & Posture Sensor 負責跌倒事件，Human Presence Sensor 看的是日常活動。' },
      { who: 'you', en: 'Both connect to the same platform, CareCore ADLs.', zh: '兩個都連到同一個平台，CareCore ADLs。' },
      { who: 'them', en: "That's how I remembered it. Could I see it again with my director?", zh: '跟我記得的一樣。我可以跟我的主管一起再看一次嗎？' },
      { who: 'you', en: 'Of course. Would you like to see a quick online demo?', zh: '當然。你想看一個簡短的線上 demo 嗎？' },
      { who: 'them', en: 'Yes, that would be great. Maybe next Wednesday?', zh: '好，那太好了。下週三可以嗎？' },
      { who: 'you', en: 'Wednesday works. What time is good for you?', zh: '週三可以。你幾點方便？' },
      { who: 'them', en: 'How about 4 p.m. Pacific time?', zh: '太平洋時間下午四點如何？' },
      { who: 'you', en: 'That is morning for me in Taiwan, so it works well. I will send an invitation today.', zh: '那是我在台灣的早上，所以很方便。我今天會寄邀請。' },
      { who: 'them', en: 'Also, could you send a sample unit for us to test?', zh: '另外，你們可以寄一台樣品讓我們測試嗎？' },
      { who: 'you', en: 'I can send you a sample unit to try. I need to check the details with my manager first.', zh: '我可以寄一台樣品給你們試用。我需要先跟主管確認細節。' },
      { who: 'them', en: 'No problem. Could you also send some information about the platform?', zh: '沒問題。你也可以寄一些平台的資料給我嗎？' },
      { who: 'you', en: 'Sure. I will send you a short summary and the datasheet after this call.', zh: '好的。通話結束後，我會寄給你簡短的摘要和規格表。' },
      { who: 'them', en: 'Perfect. Thanks for calling, Queeni.', zh: '太好了。謝謝你打來，Queeni。' },
      { who: 'you', en: 'Thank you for your time, Linda. Talk to you on Wednesday!', zh: '謝謝你的時間，Linda。週三再聊！' },
    ],
  },
  quiz: [
    {
      q: 'Linda 的機構主要最在意什麼？',
      options: ['日常活動紀錄', '跌倒警報', '降低採購成本'],
      answer: 1,
    },
    {
      q: '這通電話結束前，她們約了什麼下一步？',
      options: ['Queeni 飛去美國拜訪', 'Linda 到台灣參觀', '下週三的線上 demo'],
      answer: 2,
    },
    {
      q: 'Linda 提議的 demo 時間是什麼時候？',
      options: ['週三太平洋時間下午四點', '週三太平洋時間上午十點', '週五太平洋時間下午四點'],
      answer: 0,
    },
    {
      q: '被問到樣品時，Queeni 怎麼回答？',
      options: ['馬上答應今天就寄', '可以寄，但要先跟主管確認細節', '說目前沒有樣品'],
      answer: 1,
    },
  ],
  roleplay: {
    intro: '展覽結束一週了。你要打電話給在展覽認識的 Linda（Maple Grove Senior Living 的營運主管），讓她想起你、確認她的需求，然後約一個下一步。你不用報價，也不要當場承諾樣品細節。',
    start: 'n1',
    outro: '漂亮！你打了一通完整的追蹤電話：喚起記憶、確認需求、約好下一步，還說會寄資料。展覽後最怕的就是沒有追蹤，你已經做到最難的第一通了。',
    nodes: [
      {
        id: 'n1',
        theyEn: 'Hello, this is Linda Carter.',
        theyZh: '你好，我是 Linda Carter。',
        choices: [
          { en: 'Hi Linda, this is Queeni from Good Way Technology. We met at our booth at the show last week.', zh: '嗨 Linda，我是 Good Way Technology 的 Queeni。我們上週在展覽的攤位見過面。', next: 'n2a' },
          { en: "Hello Linda! It's Queeni from Taiwan. I'm following up on our conversation.", zh: '哈囉 Linda！我是台灣的 Queeni。我打來跟進我們的談話。', next: 'n2b' },
          { en: 'Hi Linda, this is Queeni from Good Way. Do you remember the fall detection demo?', zh: '嗨 Linda，我是 Good Way 的 Queeni。你還記得跌倒偵測的 demo 嗎？', next: 'n2c' },
        ],
      },
      {
        id: 'n2a',
        theyEn: 'Oh, Queeni! Yes, of course, the Good Way booth. Good to hear from you.',
        theyZh: '喔，Queeni！當然，Good Way 的攤位。很高興接到你的電話。',
        choices: c2,
      },
      {
        id: 'n2b',
        theyEn: "Queeni, hello! Yes, I hoped you'd call. Thanks for getting in touch.",
        theyZh: 'Queeni，你好！對，我就希望你會打來。謝謝你聯絡我。',
        choices: c2,
      },
      {
        id: 'n2c',
        theyEn: 'Yes! The fall demo. I told my team about it. How are you?',
        theyZh: '記得！那個跌倒 demo。我有跟我的團隊提過。你好嗎？',
        choices: c2,
      },
      {
        id: 'n3a',
        theyEn: 'Sure, five minutes is fine. What can I do for you?',
        theyZh: '好，五分鐘沒問題。有什麼我能幫忙的嗎？',
        choices: c3,
      },
      {
        id: 'n3b',
        theyEn: 'That is kind of you. I enjoyed it. What can I do for you today?',
        theyZh: '你真客氣。我很喜歡那次。今天有什麼我能幫忙的嗎？',
        choices: c3,
      },
      {
        id: 'n3c',
        theyEn: "It's the afternoon here, so it's perfect. Thanks for asking! What's on your mind?",
        theyZh: '我這邊是下午，剛剛好。謝謝你問！你想聊什麼？',
        choices: c3,
      },
      {
        id: 'n4a',
        theyEn: "We're busy, but still interested. We want better safety in a few of our communities. Can you remind me what the two sensors do?",
        theyZh: '我們很忙，但還是有興趣。我們想讓幾個社區更安全。你可以提醒我兩個感測器各做什麼嗎？',
        choices: c4,
      },
      {
        id: 'n4b',
        theyEn: 'A little. My team liked the idea, but we need to see more. Can you remind me what the two sensors do?',
        theyZh: '有一點。我的團隊喜歡這個想法，但還需要多看一些。你可以提醒我兩個感測器各做什麼嗎？',
        choices: c4,
      },
      {
        id: 'n4c',
        theyEn: "Good question. Our residents' safety, mostly falls, and privacy too. Can you remind me what the two sensors do?",
        theyZh: '問得好。住民的安全，主要是跌倒，還有隱私。你可以提醒我兩個感測器各做什麼嗎？',
        choices: c4,
      },
      {
        id: 'n5a',
        theyEn: "Right, that's the one I saw at the show. My director wants to see it too. What can we do next?",
        theyZh: '對，就是我在展覽看到的那個。我的主管也想看看。我們下一步可以做什麼？',
        choices: c5,
      },
      {
        id: 'n5b',
        theyEn: "Interesting, that could help our night staff. My director wants to know more. What can we do next?",
        theyZh: '有意思，這可以幫到我們的夜班人員。我的主管想多了解。我們下一步可以做什麼？',
        choices: c5,
      },
      {
        id: 'n5c',
        theyEn: 'Good, one platform is easier for our team. My director wants to see how it works. What can we do next?',
        theyZh: '很好，一個平台對我們團隊比較容易。我的主管想看看怎麼運作。我們下一步可以做什麼？',
        choices: c5,
      },
      {
        id: 'n6a',
        theyEn: "That would be great. My director has meetings most of the week, so we'll need to find a time.",
        theyZh: '那太好了。我的主管這週大部分時間都有會議，所以我們得找個時間。',
        choices: c6,
      },
      {
        id: 'n6b',
        theyEn: "A sample sounds good. We'd like to test it before we decide anything. How would that work?",
        theyZh: '樣品聽起來不錯。我們想在做決定前先測試。這要怎麼進行？',
        choices: c6,
      },
      {
        id: 'n6c',
        theyEn: "That's a good start. I can share it with my director first. When could you send it?",
        theyZh: '這是個好的開始。我可以先轉給我的主管。你什麼時候可以寄？',
        choices: c6,
      },
      {
        id: 'n7a',
        theyEn: 'Wednesday works for me. Maybe 4 p.m. Pacific time?',
        theyZh: '週三我可以。太平洋時間下午四點好嗎？',
        choices: c7,
      },
      {
        id: 'n7b',
        theyEn: "Friday is fine, thank you. I'm sure my director will have more questions then.",
        theyZh: '週五可以，謝謝你。我相信到時候我的主管會有更多問題。',
        choices: c7,
      },
      {
        id: 'n7c',
        theyEn: 'How about Thursday morning my time? Let me know if that works in Taiwan.',
        theyZh: '我這邊週四早上如何？請告訴我在台灣方不方便。',
        choices: c7,
      },
      {
        id: 'n8a',
        theyEn: "Of course. I'll spell it for you: L-I-N-D-A, dot, C-A-R-T-E-R. Thanks for following up, Queeni.",
        theyZh: '當然。我拼給你聽：L-I-N-D-A、點、C-A-R-T-E-R。謝謝你的追蹤，Queeni。',
        choices: bye,
      },
      {
        id: 'n8b',
        theyEn: "Good idea. I'll collect them from my team and email you before the call. Thanks, Queeni.",
        theyZh: '好主意。我會向團隊收集，在通話前 email 給你。謝謝，Queeni。',
        choices: bye,
      },
      {
        id: 'n8c',
        theyEn: "Yes, I'll bring my director and maybe one nurse manager. I'll send you their names. Thanks, Queeni.",
        theyZh: '有，我會帶我的主管，也許再加一位護理主管。我會把名字寄給你。謝謝，Queeni。',
        choices: bye,
      },
    ],
  },
  freeTalk: {
    prompt: '假設你要打追蹤電話給展覽上認識的客人。用 30 秒說：你是誰、在哪裡見過面、這通電話的目的，並提議一個下一步。',
    hints: ['Hi ___, this is Queeni from Good Way. We met at ___.', "I'm calling to follow up on ___.", 'Would you like to ___?'],
  },
  youtube: {
    label: '想多聽一點：業務追蹤電話怎麼說',
    url: 'https://www.youtube.com/results?search_query=sales+follow+up+call+english+phrases',
  },
}
