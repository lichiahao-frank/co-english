import type { Day } from '../types'

export const day43: Day = {
  day: 43,
  title: '會議收尾：整理待辦、約下次',
  scene: '與 Daniel 的 con-call：最後五分鐘',
  emoji: '📝',
  goal: '會議尾聲能複述雙方待辦、跨時區約好下次會議，並承諾寄會議紀錄。',
  phrases: [
    { id: 'd43-1', en: 'Let me quickly go over the action items.', zh: '讓我快速整理一下待辦事項。', note: 'action items 就是會議後各自要做的事。結束前由你來整理，是掌握主導權的好方法。' },
    { id: 'd43-2', en: "Is there anything else you'd like to add?", zh: '你還有什麼想補充的嗎？', note: '收尾前給客戶最後一次發言機會，客戶通常會提出最在意的事。' },
    { id: 'd43-3', en: 'Shall we set up a follow-up call next week?', zh: '我們下週再約一次電話好嗎？', note: 'follow-up call 就是後續電話。不要讓會議結束時沒有下一步，當場約時間最有效。' },
    { id: 'd43-4', en: 'What time works best for you? Melbourne is a few hours ahead of Taipei.', zh: '你什麼時間最方便？墨爾本比台北早幾個小時。', note: '跨時區約時間，先把時差講出來，對方才知道你有考慮到他。墨爾本比台北早 2 到 3 小時（看是否夏令時間），所以說 a few hours 最保險。' },
    { id: 'd43-5', en: "I'll send you the meeting notes by tomorrow.", zh: '我明天前會寄會議紀錄給你。', note: 'meeting notes 就是會議紀錄。承諾一個明確的時間，客戶會覺得你很可靠。換成你自己做得到的時間。' },
  ],
  dialogue: {
    title: '會議尾聲：整理待辦、約下次',
    lines: [
      { who: 'them', en: "I think we've covered a lot, Queeni. How should we wrap up?", zh: 'Queeni，我想我們談了很多。要怎麼收尾？' },
      { who: 'you', en: 'Let me quickly go over the action items.', zh: '讓我快速整理一下待辦事項。' },
      { who: 'them', en: 'Please, go ahead.', zh: '好，請說。' },
      { who: 'you', en: "From my side, I'll send you the meeting notes by tomorrow, and the datasheet and the engineering answers by Friday.", zh: '我這邊，明天前寄會議紀錄給你，週五前寄資料表和工程團隊的答覆。' },
      { who: 'them', en: "Including the nurse-call question and the presence sensor's connection?", zh: '包含護理呼叫系統的問題，和人體存在感測器的連線方式嗎？' },
      { who: 'you', en: 'Yes, both. I will also reply on certifications in writing, and arrange the samples.', zh: '對，兩個都包含。我也會用書面回覆認證的問題，並安排樣品。' },
      { who: 'them', en: 'Good. And the quotation?', zh: '好。那報價單呢？' },
      { who: 'you', en: 'After I discuss it with my management, I will send the quotation and an answer by the end of next week.', zh: '我跟管理層討論之後，下週底前寄報價單並給你答覆。' },
      { who: 'them', en: "Okay. From my side, I'll send the sales forecast and our marketing plan.", zh: '好。我這邊會寄銷售預估和我們的行銷計畫。' },
      { who: 'you', en: 'And your shipping address, the certification list, and your branding requirements.', zh: '還有你們的收件地址、認證清單和品牌需求。' },
      { who: 'them', en: "Right. You'll have all of that within a day or two.", zh: '對。一兩天內你就會收到全部。' },
      { who: 'you', en: 'Did I miss anything?', zh: '我有漏掉什麼嗎？' },
      { who: 'them', en: "No, that matches my notes.", zh: '沒有，跟我的記錄一樣。' },
      { who: 'you', en: "Is there anything else you'd like to add?", zh: '你還有什麼想補充的嗎？' },
      { who: 'them', en: "Just one thing: let's make sure we set up the next call before we hang up.", zh: '只有一件事：掛電話之前，我們先把下一次會議約好。' },
      { who: 'you', en: 'Shall we set up a follow-up call next week? What time works best for you? Melbourne is a few hours ahead of Taipei.', zh: '我們下週再約一次電話好嗎？你什麼時間最方便？墨爾本比台北早幾個小時。' },
      { who: 'them', en: 'How about next Wednesday at 4 pm my time?', zh: '下週三我這邊下午 4 點如何？' },
      { who: 'you', en: "Let me check the time difference. That's early afternoon for me, so it works.", zh: '我算一下時差。那對我是下午早一點的時間，可以。' },
      { who: 'them', en: 'Great. I will block it in my calendar.', zh: '太好了。我會在行事曆上留好時間。' },
      { who: 'you', en: "I'll send a calendar invite along with the meeting notes.", zh: '我會連同會議紀錄一起寄行事曆邀請。' },
      { who: 'them', en: 'Could the notes show who is responsible for each item?', zh: '紀錄裡可以標出每一項由誰負責嗎？' },
      { who: 'you', en: 'Of course. I will list every action item with a name and a date.', zh: '當然。我會把每個待辦事項都列出負責人和日期。' },
      { who: 'them', en: 'Thanks for today, Queeni. I think we can do great things together.', zh: '謝謝你今天，Queeni。我想我們可以一起做出很棒的成果。' },
      { who: 'you', en: 'Thank you for making time for this call, Daniel. Talk next Wednesday!', zh: '謝謝你撥時間開這個會，Daniel。下週三再聊！' },
    ],
  },
  quiz: [
    {
      q: 'Queeni 說明天前會寄什麼給 Daniel？',
      options: ['樣品', '報價單', '會議紀錄（和行事曆邀請）'],
      answer: 2,
    },
    {
      q: 'Daniel 要寄給 Queeni 的東西，下列哪一項正確？',
      options: ['銷售預估、行銷計畫、收件地址、認證清單、品牌需求', '報價單和資料表', '合約草稿'],
      answer: 0,
    },
    {
      q: '下一次電話約在什麼時候？',
      options: ['下週五早上', '下週三，墨爾本時間下午 4 點', '明天同一個時間'],
      answer: 1,
    },
    {
      q: 'Queeni 週五前要完成什麼？',
      options: ['簽訂代理合約', '把樣品寄到墨爾本', '寄資料表與工程團隊的答覆'],
      answer: 2,
    },
  ],
  roleplay: {
    intro: '會議快結束了。好的會議不是「談完就算」，而是雙方都清楚各自要做什麼、下次什麼時候再談。你要整理待辦、跨時區約時間，並承諾寄會議紀錄。',
    start: 'n1',
    outro: '待辦對齊了、下次會議也約好了。這就是專業業務的收尾：沒有人會問「所以接下來呢？」',
    nodes: [
      {
        id: 'n1',
        theyEn: "I think we've covered a lot today, Queeni. How should we wrap up?",
        theyZh: 'Queeni，我想我們今天談了很多。要怎麼收尾？',
        choices: [
          { en: 'Let me quickly go over the action items.', zh: '讓我快速整理一下待辦事項。', next: 'n2' },
          { en: "Thank you, this was very productive. Is there anything else you'd like to add?", zh: '謝謝，今天很有成果。你還有什麼想補充的嗎？', next: 'n1-add' },
          { en: 'Sorry, could you say that again? The line cut out.', zh: '不好意思，可以再說一次嗎？剛剛斷線了。', next: 'n1-rep' },
          { en: 'Shall we set up a follow-up call first, and then recap?', zh: '我們先約下次電話，再整理待辦好嗎？', next: 'n1-fu' },
        ],
      },
      {
        id: 'n1-add',
        theyEn: "Just one thing: please remember the nurse-call question. It's important to my customers.",
        theyZh: '只有一件事：請記得護理呼叫系統的問題。這對我的客戶很重要。',
        choices: [
          { en: 'I have it on my list. Let me go over all the action items.', zh: '我已經記在清單上了。讓我整理所有待辦事項。', next: 'n2' },
        ],
      },
      {
        id: 'n1-rep',
        theyEn: 'I asked how we should wrap up. Shall we recap the next steps?',
        theyZh: '我問的是我們要怎麼收尾。要不要回顧一下後續步驟？',
        choices: [
          { en: 'Yes, let me quickly go over the action items.', zh: '好，讓我快速整理一下待辦事項。', next: 'n2' },
          { en: "Yes, please. I'll start with my side.", zh: '好。我先從我這邊開始。', next: 'n2' },
        ],
      },
      {
        id: 'n1-fu',
        theyEn: "Sure, but let's recap first, so we don't forget anything.",
        theyZh: '好，但我們先整理待辦，才不會漏掉任何事。',
        choices: [
          { en: 'Good idea. Let me quickly go over the action items.', zh: '好主意。讓我快速整理一下待辦事項。', next: 'n2' },
        ],
      },
      {
        id: 'n2',
        theyEn: "Please go ahead. What's on your list?",
        theyZh: '請說。你的清單上有什麼？',
        choices: [
          { en: "I'll send you the meeting notes by tomorrow, and the datasheet and engineering answers by Friday.", zh: '我明天前寄會議紀錄給你，週五前寄資料表和工程團隊的答覆。', next: 'n3-a' },
          { en: 'From my side: notes, datasheet, certification answers, and the quotation after I talk to my management.', zh: '我這邊：會議紀錄、資料表、認證答覆，還有跟管理層討論後的報價單。', next: 'n3-b' },
          { en: "You'll send your forecast and branding requirements. I'll send everything else.", zh: '你會寄銷售預估和品牌需求。其他的都由我來寄。', next: 'n3-c' },
        ],
      },
      {
        id: 'n3-a',
        theyEn: "Good. And from my side, I'll send the forecast and the shipping address for the samples.",
        theyZh: '好。我這邊會寄銷售預估和樣品的收件地址。',
        choices: [
          { en: 'Thank you. Did I miss anything?', zh: '謝謝。我有漏掉什麼嗎？', next: 'n3' },
        ],
      },
      {
        id: 'n3-b',
        theyEn: "Great. And I'll send the sales forecast and our certification list.",
        theyZh: '很好。我會寄銷售預估和我們的認證清單。',
        choices: [
          { en: 'Thank you. Did I miss anything?', zh: '謝謝。我有漏掉什麼嗎？', next: 'n3' },
        ],
      },
      {
        id: 'n3-c',
        theyEn: "Right. Forecast and branding requirements from me. I'll also send the address for the samples.",
        theyZh: '對。銷售預估和品牌需求由我寄。樣品的收件地址我也會一起寄。',
        choices: [
          { en: 'Thank you. Did I miss anything?', zh: '謝謝。我有漏掉什麼嗎？', next: 'n3' },
        ],
      },
      {
        id: 'n3',
        theyEn: 'That matches my notes. I think we are good.',
        theyZh: '跟我的記錄一樣。我想沒問題。',
        choices: [
          { en: "Great. Is there anything else you'd like to add?", zh: '太好了。你還有什麼想補充的嗎？', next: 'n4' },
          { en: "Just to confirm: you'll send the forecast, the shipping address, and the branding requirements, right?", zh: '跟你確認一下：你會寄銷售預估、收件地址和品牌需求，對嗎？', next: 'n3-yes' },
          { en: 'Sorry, I missed the last part. Could you say it again?', zh: '不好意思，最後那段我沒聽到。可以再說一次嗎？', next: 'n3-rep' },
        ],
      },
      {
        id: 'n3-yes',
        theyEn: 'Exactly. All of it by the end of this week.',
        theyZh: '沒錯。全部在這週底前寄出。',
        choices: [
          { en: 'Perfect, thank you.', zh: '太好了，謝謝你。', next: 'n4' },
        ],
      },
      {
        id: 'n3-rep',
        theyEn: 'I said, I think we are good. Nothing else on my list.',
        theyZh: '我說，我想沒問題了。我的清單上沒有別的了。',
        choices: [
          { en: "Great, then we're all set.", zh: '太好了，那我們都對齊了。', next: 'n4' },
        ],
      },
      {
        id: 'n4',
        theyEn: 'When would you like to have our follow-up call?',
        theyZh: '你希望什麼時候開下一次電話會議？',
        choices: [
          { en: 'Shall we set up a follow-up call next week? What time works best for you? Melbourne is a few hours ahead of us.', zh: '我們下週再約一次電話好嗎？你什麼時間最方便？墨爾本比我們早幾個小時。', next: 'n4-sug' },
          { en: 'How about next Thursday morning, Taipei time?', zh: '下週四早上，台北時間，如何？', next: 'n4-thu' },
          { en: 'Could we speak again after I discuss with my management? Maybe in about ten days.', zh: '我跟管理層討論之後再談好嗎？大概十天後。', next: 'n4-ten' },
        ],
      },
      {
        id: 'n4-sug',
        theyEn: 'How about next Wednesday at 4 pm my time?',
        theyZh: '下週三我這邊下午 4 點如何？',
        choices: [
          { en: "That's early afternoon for me, so it works.", zh: '那對我是下午早一點的時間，可以。', next: 'n5' },
          { en: 'Could we do Thursday instead? I need more time for the answers.', zh: '改成週四可以嗎？我需要多一點時間準備答覆。', next: 'n5' },
        ],
      },
      {
        id: 'n4-thu',
        theyEn: "Thursday morning your time is around lunchtime here. That works for me.",
        theyZh: '你們週四早上，是我這邊大約中午的時間。我可以。',
        choices: [
          { en: "Great. I'll send a calendar invite.", zh: '太好了。我會寄行事曆邀請。', next: 'n5' },
          { en: 'Perfect. Thank you for being flexible.', zh: '太好了。謝謝你這麼彈性。', next: 'n5' },
        ],
      },
      {
        id: 'n4-ten',
        theyEn: "Sounds good. Let's pick the exact date by email.",
        theyZh: '好。我們用 email 決定確切的日期。',
        choices: [
          { en: "Of course. I'll suggest a few times in the meeting notes.", zh: '當然。我會在會議紀錄裡提出幾個時間。', next: 'n5' },
          { en: "I'll check the time difference and propose a time.", zh: '我會算好時差再提議一個時間。', next: 'n5' },
        ],
      },
      {
        id: 'n5',
        theyEn: 'Could you send the meeting notes too? And show who is responsible for each item.',
        theyZh: '你也可以寄會議紀錄嗎？而且標出每一項由誰負責。',
        choices: [
          { en: "I'll send you the meeting notes by tomorrow, with a calendar invite.", zh: '我明天前寄會議紀錄給你，並附上行事曆邀請。', next: 'n6' },
          { en: 'Yes. I will list every action item with a name and a date.', zh: '好。我會把每個待辦事項都列出負責人和日期。', next: 'n6' },
          { en: "I'll send the notes and the invite tomorrow, and the datasheet by Friday.", zh: '我明天寄會議紀錄和邀請，週五前寄資料表。', next: 'n6' },
        ],
      },
      {
        id: 'n6',
        theyEn: 'Thanks for today, Queeni. I think we can do great things together.',
        theyZh: '謝謝你今天，Queeni。我想我們可以一起做出很棒的成果。',
        choices: [
          { en: 'Thank you for making time for this call, Daniel. Talk soon!', zh: '謝謝你撥時間開這個會，Daniel。保持聯絡！', next: null },
          { en: "Thank you. I'm looking forward to our next call.", zh: '謝謝。我很期待下一次電話。', next: null },
        ],
      },
    ],
  },
  freeTalk: {
    prompt: '假裝會議要結束了：用 30 秒說出——快速整理待辦、約下次會議（提到時差）、承諾寄會議紀錄。',
    hints: ['Let me quickly go over ___.', 'Shall we set up a follow-up call ___?', "I'll send you the meeting notes by ___."],
  },
  youtube: {
    label: '想多聽一點：會議結尾與約下次會議',
    url: 'https://www.youtube.com/results?search_query=business+english+ending+a+meeting+action+items',
  },
}
