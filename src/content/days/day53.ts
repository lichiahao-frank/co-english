import type { Day, RoleplayChoice } from '../types'

const c6: RoleplayChoice[] = [
  { en: "I'd be happy to. I can do a short online presentation for your team.", zh: '我很樂意。我可以為你的團隊做一個簡短的線上簡報。', next: 'n7a' },
  { en: 'Yes. Which questions should I prepare for?', zh: '好的。我該準備哪些問題？', next: 'n7b' },
  { en: 'Let me check my calendar and confirm with you by email.', zh: '我看一下行事曆，再用 email 跟你確認。', next: 'n7c' },
]

const c5: RoleplayChoice[] = [
  { en: "I'll check in two weeks from now, before your budget meeting.", zh: '我兩週後再跟你聯絡，在你們的預算會議之前。', next: 'n6a' },
  { en: "I'll send the information first. You can tell me when you're ready.", zh: '我先把資料寄給你。你準備好了再告訴我。', next: 'n6b' },
  { en: 'Could we talk right after your budget meeting? I can call that day.', zh: '我們可以在預算會議剛結束後聊聊嗎？我那天可以打給你。', next: 'n6c' },
]

const c4: RoleplayChoice[] = [
  { en: 'I can send a one-page summary and ask my manager about a small pilot.', zh: '我可以寄一頁的摘要，並請示主管關於小規模試點的事。', next: 'n5a' },
  { en: 'I can arrange a call with someone from our engineering team to answer technical questions.', zh: '我可以安排我們工程團隊的同事跟你通話，回答技術問題。', next: 'n5b' },
  { en: 'I can send you a quotation after I check with my manager. You can compare it with your budget.', zh: '我跟主管確認後可以寄報價單給你。你可以拿去對照你們的預算。', next: 'n5c' },
]

const c3: RoleplayChoice[] = [
  { en: 'Of course. May I ask what would help you decide?', zh: '當然。可以請問什麼東西能幫你做決定嗎？', next: 'n4a' },
  { en: 'There is no pressure. Take the time you need.', zh: '沒有壓力，你需要多少時間都可以。', next: 'n4b' },
  { en: 'Would a small pilot make it easier to decide?', zh: '先做一個小規模試點，會不會比較容易決定？', next: 'n4c' },
]

const c2: RoleplayChoice[] = [
  { en: 'That makes sense. Which part of your current system works well for you?', zh: '這很合理。你們現在的系統哪個部分用得很好？', next: 'n3a' },
  { en: 'Our platform has an API for connecting other systems. I can send you the details.', zh: '我們的平台有 API 可以串接其他系統。我可以把細節寄給你。', next: 'n3b' },
  { en: "You don't need to change everything at once. We could start small.", zh: '你們不需要一次換掉所有東西。我們可以從小處開始。', next: 'n3c' },
]

const c1: RoleplayChoice[] = [
  { en: "That's a fair point, thank you for telling me. May I ask what you are comparing it with?", zh: '你說得有道理，謝謝你告訴我。可以請問你是拿它跟什麼比較嗎？', next: 'n2a' },
  { en: "I understand. I'll talk to my manager about options. How many units are you thinking about?", zh: '我了解。我會跟主管討論有哪些方案。你大概想要多少台？', next: 'n2b' },
  { en: 'Thank you for being honest. Would you like me to explain what you get with the platform?', zh: '謝謝你的坦白。你想要我說明平台能帶來什麼嗎？', next: 'n2c' },
]

const bye: RoleplayChoice[] = [
  { en: 'Thank you for your honest feedback, Linda.', zh: '謝謝你誠實的回饋，Linda。', next: null },
  { en: 'My pleasure. Talk to you soon!', zh: '我的榮幸。很快再聊！', next: null },
  { en: 'Thank you, Linda. I look forward to our next call.', zh: '謝謝你，Linda。我期待下一次通話。', next: null },
]

export const day53: Day = {
  day: 53,
  title: '處理客戶的疑慮',
  scene: '電話裡，Linda 說她有些顧慮',
  emoji: '🤝',
  goal: '客人說「太貴」「已經有供應商」「我再想想」時，不硬推，用提問、小試點和給時間來回應。',
  phrases: [
    { id: 'd53-1', en: "That's a fair point, thank you for telling me.", zh: '你說得有道理，謝謝你告訴我。', note: '客人說出疑慮時先肯定他，不要馬上反駁。對方會覺得被尊重，也願意說更多。' },
    { id: 'd53-2', en: 'May I ask what you are comparing it with?', zh: '可以請問你是拿它跟什麼比較嗎？', note: '客人說太貴或已有供應商時，先問比較對象，才知道真正的疑慮在哪裡。' },
    { id: 'd53-3', en: 'Would a small pilot make it easier to decide?', zh: '先做一個小規模試點，會不會比較容易決定？', note: 'pilot 是試點。規模、時間和費用都要回頭跟主管確認，不要當場承諾。' },
    { id: 'd53-4', en: 'There is no pressure. Take the time you need.', zh: '沒有壓力，你需要多少時間都可以。', note: '客人說要再想想時，給時間比一直追問更能留住關係。' },
    { id: 'd53-5', en: 'Shall I check in with you again in two weeks?', zh: '我兩週後再跟你聯絡好嗎？', note: 'check in 是「問候與確認進度」。給客人時間，但自己要約好下一次聯絡的日期。' },
  ],
  dialogue: {
    title: 'Linda 說有些顧慮',
    lines: [
      { who: 'them', en: 'Hi Queeni. Thanks for the demo last week. My director liked it.', zh: '嗨 Queeni。謝謝你上週的 demo。我的主管很喜歡。' },
      { who: 'you', en: "I'm glad to hear that. How did the rest of the team feel?", zh: '很高興聽到這個。團隊其他人覺得如何？' },
      { who: 'them', en: 'Honestly, we have some concerns. Our budget is tight this year, and the price feels high for us.', zh: '老實說，我們有些顧慮。我們今年預算很緊，價格對我們來說感覺偏高。' },
      { who: 'you', en: "That's a fair point, thank you for telling me.", zh: '你說得有道理，謝謝你告訴我。' },
      { who: 'you', en: 'May I ask what you are comparing it with?', zh: '可以請問你是拿它跟什麼比較嗎？' },
      { who: 'them', en: "We already have a supplier for our call-button system. It's not perfect, but our staff know it well.", zh: '我們已經有一家供應商提供呼叫鈴系統。它不完美，但我們的員工很熟悉。' },
      { who: 'you', en: 'I see. That makes sense. Changing a system takes time for the staff.', zh: '了解。這很合理。換系統對員工來說需要時間。' },
      { who: 'them', en: "Exactly. And I'm not sure we're ready to change anything this year.", zh: '沒錯。而且我不確定我們今年準備好要改變任何事。' },
      { who: 'you', en: "I understand. We don't have to change everything at once. Would a small pilot make it easier to decide?", zh: '我了解。我們不用一次改變所有東西。先做一個小規模試點，會不會比較容易決定？' },
      { who: 'them', en: 'A pilot? What do you mean exactly?', zh: '試點？你確切是指什麼？' },
      { who: 'you', en: 'You could try the sensors in one small area first and see the results yourself. I need to confirm the details with my manager.', zh: '你們可以先在一個小區域試用感測器，自己看結果。細節我需要跟主管確認。' },
      { who: 'them', en: "That sounds less risky. But I'd need to talk to my director and our finance team.", zh: '聽起來風險比較低。但我需要跟我的主管和財務部門談。' },
      { who: 'you', en: 'Of course. There is no pressure. Take the time you need.', zh: '當然。沒有壓力，你需要多少時間都可以。' },
      { who: 'them', en: 'Thanks. We would probably need a few weeks. Our budget meeting is at the end of the month.', zh: '謝謝。我們大概需要幾週。我們的預算會議在月底。' },
      { who: 'you', en: 'No problem. Is there any information that would help you in that meeting?', zh: '沒問題。有沒有什麼資料能在那場會議上幫到你？' },
      { who: 'them', en: 'A short document about what the system does and the next steps for a pilot would help.', zh: '一份簡短的文件，說明系統做什麼以及試點的下一步，會有幫助。' },
      { who: 'you', en: 'I can prepare a one-page summary. I will also ask my manager about a quotation for a small pilot.', zh: '我可以準備一頁的摘要。我也會請示主管，看小規模試點的報價單。' },
      { who: 'them', en: 'That would be very helpful.', zh: '那會很有幫助。' },
      { who: 'you', en: 'Shall I check in with you again in two weeks?', zh: '我兩週後再跟你聯絡好嗎？' },
      { who: 'them', en: 'Yes, two weeks is good. Send me an email first, and then we can have a quick call.', zh: '好，兩週可以。先寄 email 給我，然後我們再簡短通個電話。' },
      { who: 'you', en: "Perfect. I'll send the summary by Friday and call you in two weeks.", zh: '太好了。我週五前寄摘要，兩週後打給你。' },
      { who: 'them', en: 'Great. Thanks for being so understanding, Queeni.', zh: '太好了。謝謝你這麼體諒，Queeni。' },
      { who: 'you', en: 'My pleasure, Linda. Thank you for your honest feedback.', zh: '我的榮幸，Linda。謝謝你誠實的回饋。' },
    ],
  },
  quiz: [
    {
      q: 'Linda 一開始提出的第一個疑慮是什麼？',
      options: ['產品太難安裝', '今年預算很緊', '員工不喜歡 demo'],
      answer: 1,
    },
    {
      q: 'Linda 為什麼覺得今年不想改變？',
      options: ['已經有供應商，員工也習慣了', '她的主管不喜歡這個產品', '她不信任台灣公司'],
      answer: 0,
    },
    {
      q: 'Queeni 提出了什麼辦法來降低風險？',
      options: ['馬上降價', '請對方主管飛來台灣', '先在小範圍做試點'],
      answer: 2,
    },
    {
      q: '最後兩人約定了什麼？',
      options: ['Linda 明天就下單', 'Queeni 週五前寄摘要，兩週後再聯絡', '之後都不再聯絡'],
      answer: 1,
    },
  ],
  roleplay: {
    intro: '你打電話給 Linda，這次她直接說出顧慮：價格偏高、已有供應商、想再想想。你的目標是不硬推：先問原因，提出小規模試點，並給她時間。記得你不報價，數字和條件都要跟主管確認。',
    start: 'n1',
    outro: '做得好！面對疑慮，你沒有急著說服，而是問原因、提出試點、給時間，最後還約好下一次聯絡。客人說「再想想」不是拒絕，而是你繼續經營關係的機會。',
    nodes: [
      {
        id: 'n1',
        theyEn: "Thanks for the demo, Queeni. To be honest, I think the price is too high for us.",
        theyZh: '謝謝你的 demo，Queeni。老實說，我覺得價格對我們來說太高了。',
        choices: c1,
      },
      {
        id: 'n2a',
        theyEn: "We're comparing it with a simpler system. It's more basic, but it costs less. Also, we already have a supplier, and our staff are used to it.",
        theyZh: '我們是拿它跟一套比較簡單的系統比。功能比較基本，但花費比較少。而且我們已經有供應商，員工也習慣了。',
        choices: c2,
      },
      {
        id: 'n2b',
        theyEn: "Maybe a few for each community, but I haven't decided. Also, we already have a supplier, and our staff are used to it.",
        theyZh: '也許每個社區幾台，但我還沒決定。而且我們已經有供應商，員工也習慣了。',
        choices: c2,
      },
      {
        id: 'n2c',
        theyEn: 'I know what the platform does. My concern is the cost and the change. We already have a supplier, and our staff are used to it.',
        theyZh: '我知道平台能做什麼。我的顧慮是成本和改變。我們已經有供應商，員工也習慣了。',
        choices: c2,
      },
      {
        id: 'n3a',
        theyEn: "The call buttons are simple, and everyone knows how to use them. But honestly, I'm not sure this is the right time. Let me think about it.",
        theyZh: '呼叫鈴很簡單，每個人都知道怎麼用。但老實說，我不確定現在是不是對的時間。讓我想一想。',
        choices: c3,
      },
      {
        id: 'n3b',
        theyEn: "An API is good to know. My IT team might like it. But honestly, I'm not sure this is the right time. Let me think about it.",
        theyZh: '有 API 這點很好。我的 IT 團隊可能會喜歡。但老實說，我不確定現在是不是對的時間。讓我想一想。',
        choices: c3,
      },
      {
        id: 'n3c',
        theyEn: "Starting small is less scary. But honestly, I'm not sure this is the right time. Let me think about it.",
        theyZh: '從小處開始比較不可怕。但老實說，我不確定現在是不是對的時間。讓我想一想。',
        choices: c3,
      },
      {
        id: 'n4a',
        theyEn: "Mostly I need to show my director that it's safe to try. I'd like to see how it works in a real community. What would you suggest as a next step?",
        theyZh: '主要是我要讓我的主管知道試用是安全的。我想看看它在真實社區裡怎麼運作。你會建議下一步怎麼做？',
        choices: c4,
      },
      {
        id: 'n4b',
        theyEn: "Thank you, I appreciate that. A few weeks would really help. What would you suggest as a next step?",
        theyZh: '謝謝你，我很感激。幾週的時間真的有幫助。你會建議下一步怎麼做？',
        choices: c4,
      },
      {
        id: 'n4c',
        theyEn: "A pilot would be much easier to explain to my director than a big change. What would you suggest as a next step?",
        theyZh: '試點比大改變更容易跟我的主管說明。你會建議下一步怎麼做？',
        choices: c4,
      },
      {
        id: 'n5a',
        theyEn: "A summary is useful. Our budget meeting is at the end of the month, so the timing matters. When should we talk again?",
        theyZh: '摘要很有用。我們的預算會議在月底，所以時間很重要。我們什麼時候再聯絡？',
        choices: c5,
      },
      {
        id: 'n5b',
        theyEn: "That would help. I'm sure my IT lead has questions. Our budget meeting is at the end of the month. When should we talk again?",
        theyZh: '這會有幫助。我相信我們的 IT 主管有問題。我們的預算會議在月底。我們什麼時候再聯絡？',
        choices: c5,
      },
      {
        id: 'n5c',
        theyEn: 'Thank you. I can compare it with our budget and show my director. Our budget meeting is at the end of the month. When should we talk again?',
        theyZh: '謝謝你。我可以對照我們的預算再給我的主管看。我們的預算會議在月底。我們什麼時候再聯絡？',
        choices: c5,
      },
      {
        id: 'n6a',
        theyEn: "That works. Two weeks gives me time to prepare. One more thing: my director asked if you could present to our team.",
        theyZh: '可以。兩週讓我有時間準備。還有一件事：我的主管問你能不能對我們的團隊做簡報。',
        choices: c6,
      },
      {
        id: 'n6b',
        theyEn: "That's very kind. I'll tell you when I'm ready. One more thing: my director asked if you could present to our team.",
        theyZh: '你真貼心。我準備好會告訴你。還有一件事：我的主管問你能不能對我們的團隊做簡報。',
        choices: c6,
      },
      {
        id: 'n6c',
        theyEn: "Good idea, that is the best time to talk. One more thing: my director asked if you could present to our team.",
        theyZh: '好主意，那是最適合聊的時間。還有一件事：我的主管問你能不能對我們的團隊做簡報。',
        choices: c6,
      },
      {
        id: 'n7a',
        theyEn: "Wonderful. I'll find a time with my team. Thanks for being so understanding, Queeni.",
        theyZh: '太好了。我會跟團隊找個時間。謝謝你這麼體諒，Queeni。',
        choices: bye,
      },
      {
        id: 'n7b',
        theyEn: "Mostly questions about setup and privacy, I think. I'll send a list. Thanks for being so understanding, Queeni.",
        theyZh: '我想主要是安裝和隱私的問題。我會寄一份清單。謝謝你這麼體諒，Queeni。',
        choices: bye,
      },
      {
        id: 'n7c',
        theyEn: "No rush, just let me know. Thanks for being so understanding, Queeni.",
        theyZh: '不急，通知我就好。謝謝你這麼體諒，Queeni。',
        choices: bye,
      },
    ],
  },
  freeTalk: {
    prompt: '假設客人說「我們再想想」。用 30 秒回應：肯定他的想法、問一個問題了解疑慮，然後提出一個低壓力的下一步。',
    hints: ["That's a fair point. May I ask ___?", 'Would ___ make it easier to decide?', 'Shall I check in with you ___?'],
  },
  youtube: {
    label: '想多聽一點：業務如何處理客戶異議',
    url: 'https://www.youtube.com/results?search_query=handling+customer+objections+english+sales+phrases',
  },
}
