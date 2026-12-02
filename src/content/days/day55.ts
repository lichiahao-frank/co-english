import type { Day, RoleplayChoice } from '../types'

const c8: RoleplayChoice[] = [
  { en: 'Tuesday at two thirty your time is eleven thirty in Taiwan. Is that right?', zh: '週二你們的下午兩點半，是台灣的上午十一點半。對嗎？', next: 'n9a' },
  { en: 'Could you send a calendar invitation with the time? I will check it.', zh: '可以寄一個含時間的行事曆邀請嗎？我會確認。', next: 'n9b' },
  { en: 'Could we do Wednesday instead? I need time to check with my team.', zh: '我們可以改成週三嗎？我需要時間跟我的團隊確認。', next: 'n9c' },
]

const c7: RoleplayChoice[] = [
  { en: 'Let me say it back in my own words. The briefing is on the thirteenth, and the installation is on the fifteenth and sixteenth.', zh: '讓我用自己的話複述一遍。說明會是十三號，安裝是十五號和十六號。', next: 'n8a' },
  { en: 'Let me say it back in my own words. The units go to the Melbourne office, and I will check the training session.', zh: '讓我用自己的話複述一遍。機器送到墨爾本辦公室，我會確認訓練課程。', next: 'n8b' },
  { en: 'Let me write it all down and send a summary today. Please correct me if anything is wrong.', zh: '我把全部寫下來，今天寄摘要給你。如果有錯請糾正我。', next: 'n8c' },
]

const c6: RoleplayChoice[] = [
  { en: 'I will check that with my manager and let you know.', zh: '我會跟主管確認，再讓你知道。', next: 'n7a' },
  { en: 'Could you tell me what you need in the quotation? I will ask my manager.', zh: '可以告訴我報價單需要寫哪些內容嗎？我會請示主管。', next: 'n7b' },
  { en: 'Could you send me the details by email? Then I can answer correctly.', zh: '可以用 email 把細節寄給我嗎？這樣我才能正確回覆。', next: 'n7c' },
]

const c5: RoleplayChoice[] = [
  { en: 'How long did you say? Fourteen or forty-five minutes?', zh: '你剛說多久？十四分鐘還是四十五分鐘？', next: 'n6a' },
  { en: 'A training session for the nurses, right? Could you tell me a little more?', zh: '是給護理師的訓練課程，對嗎？可以多說一點嗎？', next: 'n6b' },
  { en: "I'm sorry, I didn't catch the number. Could you say it again?", zh: '抱歉，我沒聽清楚數字。可以再說一次嗎？', next: 'n6c' },
]

const c4: RoleplayChoice[] = [
  { en: 'Let me make sure I understood correctly. The units go to the Melbourne office, not the facility.', zh: '讓我確認我有沒有聽對。機器送到墨爾本辦公室，不是機構。', next: 'n5a' },
  { en: 'Could you spell the street name for me, please?', zh: '可以請你拼一下街名嗎？', next: 'n5b' },
  { en: 'Could you send the delivery address by email? I want to be sure it is correct.', zh: '可以用 email 寄收件地址給我嗎？我想確定它是正確的。', next: 'n5c' },
]

const c3: RoleplayChoice[] = [
  { en: 'Could you repeat the installation date one more time?', zh: '可以把安裝日期再說一次嗎？', next: 'n4a' },
  { en: 'So the installation is on the fifteenth and the sixteenth. Is that right?', zh: '所以安裝是十五號和十六號。對嗎？', next: 'n4b' },
  { en: 'Sorry, which month is that? Could you say the full date?', zh: '抱歉，是哪個月？可以說完整的日期嗎？', next: 'n4c' },
]

const c2: RoleplayChoice[] = [
  { en: 'Did you say the thirteenth or the thirtieth?', zh: '你說的是十三號還是三十號？', next: 'n3a' },
  { en: 'Just to check, the staff briefing is on the thirteenth, correct?', zh: '確認一下，員工說明會是十三號，對嗎？', next: 'n3b' },
  { en: 'Could you say the date one more time, with the day of the week?', zh: '可以把日期再說一次，加上星期幾嗎？', next: 'n3c' },
]

const c1: RoleplayChoice[] = [
  { en: 'Sorry, could you speak a little more slowly?', zh: '抱歉，可以說慢一點嗎？', next: 'n2a' },
  { en: 'Sorry, I missed the dates. Could you start from the beginning?', zh: '抱歉，我漏聽了日期。可以從頭說一次嗎？', next: 'n2b' },
  { en: 'Could you type the dates in the chat, please?', zh: '可以請你把日期打在聊天室裡嗎？', next: 'n2c' },
]

const bye: RoleplayChoice[] = [
  { en: 'Thank you both. I will send a written summary after this call.', zh: '謝謝兩位。通話結束後我會寄書面摘要。', next: null },
  { en: 'Thank you for being so patient with me.', zh: '謝謝你們這麼有耐心。', next: null },
  { en: 'Great. Talk to you soon!', zh: '太好了。很快再聊！', next: null },
]

export const day55: Day = {
  day: 55,
  title: '聽不清楚時：澄清與確認',
  scene: '多人視訊會議，對方講得很快',
  emoji: '👂',
  goal: '對方講很快、數字容易聽錯時，能請對方放慢、重複、確認數字與日期，再用自己的話複述。',
  phrases: [
    { id: 'd55-1', en: 'Sorry, could you speak a little more slowly?', zh: '抱歉，可以說慢一點嗎？', note: '直接說，不用不好意思。會議上請對方放慢是很專業的做法。' },
    { id: 'd55-2', en: 'Did you say fifteen or fifty?', zh: '你說的是十五還是五十？', note: '-teen 和 -ty 很容易聽錯。數字是業務最不能錯的地方，一定要問。' },
    { id: 'd55-3', en: 'Could you repeat the date one more time?', zh: '可以把日期再說一次嗎？', note: '日期、數量、金額，聽到一半就請對方再說一次，不會失禮。' },
    { id: 'd55-4', en: 'Let me make sure I understood correctly.', zh: '讓我確認我有沒有聽對。', note: '重述之前的開場白。對方會知道你認真，也不會覺得你聽不懂。' },
    { id: 'd55-5', en: 'Let me say it back in my own words.', zh: '讓我用自己的話複述一遍。', note: '會議結束前把重點整理一遍，是避免誤會最有效的方法。' },
  ],
  dialogue: {
    title: '多人會議，確認日期與數字',
    lines: [
      { who: 'them', en: "Okay, everyone's here. Queeni, this is Sophie from our operations team. She will handle the logistics.", zh: '好，大家都到了。Queeni，這位是我們營運團隊的 Sophie。她負責物流。' },
      { who: 'you', en: 'Hi Sophie, nice to meet you.', zh: '嗨 Sophie，很高興認識你。' },
      { who: 'them', en: 'Nice to meet you too. We discussed the pilot with the facility, the staff briefing is on the thirteenth, the installation is the fifteenth and sixteenth, and the delivery needs to go to our Melbourne office.', zh: '我也是。我們跟機構討論過試點了，員工說明會是十三號，安裝是十五和十六號，貨要送到我們墨爾本辦公室。' },
      { who: 'you', en: 'Sorry, could you speak a little more slowly?', zh: '抱歉，可以說慢一點嗎？' },
      { who: 'them', en: 'Of course. The staff briefing is on the thirteenth.', zh: '當然。員工說明會是十三號。' },
      { who: 'you', en: 'Did you say the thirteenth or the thirtieth?', zh: '你說的是十三號還是三十號？' },
      { who: 'them', en: 'The thirteenth. One, three.', zh: '十三號。一、三。' },
      { who: 'you', en: 'Thank you. Could you repeat the date for the installation one more time?', zh: '謝謝。可以把安裝的日期再說一次嗎？' },
      { who: 'them', en: 'The installation is on the fifteenth and the sixteenth.', zh: '安裝是十五號和十六號。' },
      { who: 'you', en: 'Sorry, did you say fifteen or fifty? Oh, the date. So the fifteenth, right?', zh: '不好意思，你說的是十五還是五十？喔，是日期。所以是十五號，對嗎？' },
      { who: 'them', en: 'Yes, the fifteenth. And the delivery goes to our Melbourne office, not the facility.', zh: '對，十五號。貨要送到我們的墨爾本辦公室，不是機構。' },
      { who: 'you', en: 'Let me make sure I understood correctly. The units go to the Melbourne office, and the installation is on the fifteenth and sixteenth.', zh: '讓我確認我有沒有聽對。機器送到墨爾本辦公室，安裝是十五號和十六號。' },
      { who: 'them', en: 'Correct. One more thing, Queeni. The nurses would like a short training session before the installation, about forty-five minutes.', zh: '正確。還有一件事，Queeni。護理師希望在安裝前有一個簡短的訓練課程，大約四十五分鐘。' },
      { who: 'you', en: 'A training session. How long did you say?', zh: '訓練課程。你剛說多久？' },
      { who: 'them', en: 'Forty-five minutes.', zh: '四十五分鐘。' },
      { who: 'you', en: 'Forty-five minutes, got it. I will check with my team if we can support that.', zh: '四十五分鐘，了解。我會跟團隊確認能不能支援。' },
      { who: 'them', en: 'Great. Can you summarize before we finish?', zh: '太好了。結束前你可以做個總結嗎？' },
      { who: 'you', en: 'Let me say it back in my own words. The staff briefing is on the thirteenth. The installation is on the fifteenth and sixteenth.', zh: '讓我用自己的話複述一遍。員工說明會是十三號。安裝是十五號和十六號。' },
      { who: 'you', en: 'The units go to your Melbourne office, and you would like a forty-five-minute training session.', zh: '機器送到你們的墨爾本辦公室，你們想要一個四十五分鐘的訓練課程。' },
      { who: 'you', en: 'I will check the training session and the delivery date with my team and reply by Friday.', zh: '我會跟團隊確認訓練課程和交貨日期，週五前回覆。' },
      { who: 'them', en: "That's exactly right. Thank you, Queeni.", zh: '完全正確。謝謝你，Queeni。' },
      { who: 'them', en: 'Thanks, Queeni. You were very clear.', zh: '謝謝，Queeni。你說得很清楚。' },
      { who: 'you', en: 'Thank you both. I will send a written summary after this call.', zh: '謝謝兩位。通話結束後我會寄書面摘要。' },
    ],
  },
  quiz: [
    {
      q: '員工說明會是哪一天？',
      options: ['三十號', '十三號', '十五號'],
      answer: 1,
    },
    {
      q: '安裝預計在哪幾天？',
      options: ['十三號和十四號', '三十號和三十一號', '十五號和十六號'],
      answer: 2,
    },
    {
      q: '貨要送到哪裡？',
      options: ['墨爾本辦公室', '住民機構', '雪梨倉庫'],
      answer: 0,
    },
    {
      q: '會議結束前，Queeni 怎麼確認自己沒有聽錯？',
      options: ['直接掛電話', '用自己的話把重點複述一遍', '請對方寫成合約'],
      answer: 1,
    },
  ],
  roleplay: {
    intro: '你在一場多人視訊會議裡，Daniel 的同事 Sophie 說話很快，還一口氣講了好多日期和數字。你的任務：請她放慢、確認日期和數字、用自己的話複述，並且把不確定的事留給主管確認。',
    start: 'n1',
    outro: '很好！聽不清楚的時候你沒有裝懂，而是請對方放慢、重複、確認，最後還用自己的話整理了一遍。這在國際會議上是專業，不是丟臉。',
    nodes: [
      {
        id: 'n1',
        theyEn: 'Hi Queeni. So the staff briefing is on the thirteenth, the installation is the fifteenth and sixteenth, and the delivery goes to our Melbourne office, okay?',
        theyZh: '嗨 Queeni。所以員工說明會是十三號，安裝是十五和十六號，貨送到我們墨爾本辦公室，好嗎？',
        choices: c1,
      },
      {
        id: 'n2a',
        theyEn: "Sorry, I talk too fast sometimes! Let me slow down. The staff briefing is on the thirteenth.",
        theyZh: '抱歉，我有時候講太快！我放慢一點。員工說明會是十三號。',
        choices: c2,
      },
      {
        id: 'n2b',
        theyEn: "Of course. From the beginning: first, the staff briefing is on the thirteenth.",
        theyZh: '當然。從頭開始：首先，員工說明會是十三號。',
        choices: c2,
      },
      {
        id: 'n2c',
        theyEn: "Good idea. I'm typing it now. The staff briefing is on the thirteenth.",
        theyZh: '好主意。我現在打。員工說明會是十三號。',
        choices: c2,
      },
      {
        id: 'n3a',
        theyEn: 'The thirteenth, one-three. Next, the installation is on the fifteenth and sixteenth.',
        theyZh: '十三號，一、三。接下來，安裝是十五號和十六號。',
        choices: c3,
      },
      {
        id: 'n3b',
        theyEn: 'Yes, correct, the thirteenth. Next, the installation is on the fifteenth and sixteenth.',
        theyZh: '對，正確，十三號。接下來，安裝是十五號和十六號。',
        choices: c3,
      },
      {
        id: 'n3c',
        theyEn: "Thursday the thirteenth. Next, the installation is on Saturday and Sunday, the fifteenth and sixteenth.",
        theyZh: '週四十三號。接下來，安裝是週六和週日，十五號和十六號。',
        choices: c3,
      },
      {
        id: 'n4a',
        theyEn: "Sure. The fifteenth and the sixteenth. Now, the delivery. It goes to our Melbourne office, not the facility.",
        theyZh: '好。十五號和十六號。再來是送貨。要送到我們的墨爾本辦公室，不是機構。',
        choices: c4,
      },
      {
        id: 'n4b',
        theyEn: "Yes, that's right. Now, the delivery. It goes to our Melbourne office, not the facility.",
        theyZh: '對，沒錯。再來是送貨。要送到我們的墨爾本辦公室，不是機構。',
        choices: c4,
      },
      {
        id: 'n4c',
        theyEn: "Sorry, I should be clearer. It's this month. Now, the delivery. It goes to our Melbourne office, not the facility.",
        theyZh: '抱歉，我應該說清楚一點。是這個月。再來是送貨。要送到我們的墨爾本辦公室，不是機構。',
        choices: c4,
      },
      {
        id: 'n5a',
        theyEn: "That's right. Daniel, do you want to add the training session?",
        theyZh: '沒錯。Daniel，你要補充訓練課程的事嗎？',
        choices: c5,
      },
      {
        id: 'n5b',
        theyEn: "Sure, I'll spell it in the chat. Daniel, do you want to add the training session?",
        theyZh: '好，我打在聊天室。Daniel，你要補充訓練課程的事嗎？',
        choices: c5,
      },
      {
        id: 'n5c',
        theyEn: "Good idea. I'll email it right after the call. Daniel, do you want to add the training session?",
        theyZh: '好主意。通話結束我就寄。Daniel，你要補充訓練課程的事嗎？',
        choices: c5,
      },
      {
        id: 'n6a',
        theyEn: "Forty-five minutes. Not fourteen! And one more thing, can the quotation be in Australian dollars?",
        theyZh: '四十五分鐘。不是十四！還有一件事，報價單可以用澳幣嗎？',
        choices: c6,
      },
      {
        id: 'n6b',
        theyEn: "Yes, a short session for the nurses before installation. About forty-five minutes. And can the quotation be in Australian dollars?",
        theyZh: '對，安裝前給護理師的簡短課程，大約四十五分鐘。還有，報價單可以用澳幣嗎？',
        choices: c6,
      },
      {
        id: 'n6c',
        theyEn: "No problem. Forty-five minutes. And can the quotation be in Australian dollars?",
        theyZh: '沒問題。四十五分鐘。還有，報價單可以用澳幣嗎？',
        choices: c6,
      },
      {
        id: 'n7a',
        theyEn: "That's fine, thank you for checking first. Could you summarize for us before we finish?",
        theyZh: '沒問題，謝謝你先確認。結束前你可以幫我們做個總結嗎？',
        choices: c7,
      },
      {
        id: 'n7b',
        theyEn: "Good question. Our finance team will give you the details by email. Could you summarize for us before we finish?",
        theyZh: '問得好。我們的財務團隊會用 email 提供細節。結束前你可以幫我們做個總結嗎？',
        choices: c7,
      },
      {
        id: 'n7c',
        theyEn: "Sure, I'll email the details today. Could you summarize for us before we finish?",
        theyZh: '好，我今天會寄細節給你。結束前你可以幫我們做個總結嗎？',
        choices: c7,
      },
      {
        id: 'n8a',
        theyEn: "Perfect, that's correct. Shall we have a short follow-up call next Tuesday at two thirty p.m. Melbourne time?",
        theyZh: '完美，正確。我們下週二墨爾本時間下午兩點半，再開一個簡短的後續電話好嗎？',
        choices: c8,
      },
      {
        id: 'n8b',
        theyEn: "Yes, that's correct, and we appreciate that. Shall we have a short follow-up call next Tuesday at two thirty p.m. Melbourne time?",
        theyZh: '對，正確，我們很感謝。我們下週二墨爾本時間下午兩點半，再開一個簡短的後續電話好嗎？',
        choices: c8,
      },
      {
        id: 'n8c',
        theyEn: "That would be very helpful. Shall we have a short follow-up call next Tuesday at two thirty p.m. Melbourne time?",
        theyZh: '那會很有幫助。我們下週二墨爾本時間下午兩點半，再開一個簡短的後續電話好嗎？',
        choices: c8,
      },
      {
        id: 'n9a',
        theyEn: "Yes, exactly. Eleven thirty in Taiwan. I'll send the invitation. Thank you, Queeni.",
        theyZh: '對，沒錯。台灣的十一點半。我會寄邀請。謝謝你，Queeni。',
        choices: bye,
      },
      {
        id: 'n9b',
        theyEn: "Of course, the invitation will show both time zones. Thank you, Queeni.",
        theyZh: '當然，邀請會顯示兩個時區。謝謝你，Queeni。',
        choices: bye,
      },
      {
        id: 'n9c',
        theyEn: "Wednesday is fine. Same time, I'll move it. Thank you, Queeni.",
        theyZh: '週三可以。同一個時間，我來調整。謝謝你，Queeni。',
        choices: bye,
      },
    ],
  },
  freeTalk: {
    prompt: '假設對方說了一串日期和數字，你沒聽清楚。用 30 秒練習：請他慢一點、確認一個數字、用自己的話複述。',
    hints: ['Sorry, could you speak ___?', 'Did you say ___ or ___?', 'Let me say it back in my own words.'],
  },
  youtube: {
    label: '想多聽一點：聽不懂時怎麼請對方重複',
    url: 'https://www.youtube.com/results?search_query=how+to+ask+someone+to+repeat+politely+business+english',
  },
}
