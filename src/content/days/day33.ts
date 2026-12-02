import type { Day, RoleplayChoice } from '../types'

const endChoices: RoleplayChoice[] = [
  { en: "Thank you, Susan. I'll send everything by email today.", zh: '謝謝你，Susan。我今天會用 email 把資料寄給你。', next: null },
  { en: 'Thanks for your time. Let me know if you have more questions.', zh: '謝謝你的時間。如果還有問題，隨時告訴我。', next: null },
]

export const day33: Day = {
  day: 33,
  title: '跌倒偵測器：跌倒後會怎樣通知',
  scene: '長照機構主管線上了解跌倒偵測',
  emoji: '🚨',
  goal: '向長照機構說明跌倒偵測器：不用穿戴、跌倒警報、email 通知、活動紀錄。',
  phrases: [
    { id: 'd33-1', en: 'Nobody has to wear a device or press a button.', zh: '不需要有人戴裝置或按按鈕。', note: '長照機構最頭痛的是長輩忘記戴或不願意戴。這句是最大的賣點，要放在最前面講。' },
    { id: 'd33-2', en: 'When a fall happens, the platform sends an alert.', zh: '發生跌倒時，平台會發出警報。', note: '平台指的是 CareCore ADLs。注意不要承諾幾秒內通知，事實表沒有寫。' },
    { id: 'd33-3', en: 'You can also get an email notification for each fall event.', zh: '每次跌倒事件，你也可以收到 email 通知。', note: '也可以說 notifications are configurable，意思是通知可以自己設定。' },
    { id: 'd33-4', en: 'It keeps daily and weekly activity records.', zh: '它會保存每日和每週的活動紀錄。', note: '客人問「只能看跌倒嗎」時，用這句帶出平台的另一個價值。' },
    { id: 'd33-5', en: 'Staff can monitor everything from one central screen.', zh: '工作人員可以在同一個集中畫面監看所有狀況。', note: '機構有很多房間時，集中監控是重點。staff 就是工作人員。' },
  ],
  dialogue: {
    title: 'Susan 想了解：跌倒偵測器怎麼運作',
    lines: [
      { who: 'them', en: "Hi Queeni, I'm Susan. I run operations at a senior living community in the US. We're looking at fall detection.", zh: '嗨 Queeni，我是 Susan。我負責美國一家長照住宅社區的營運。我們正在評估跌倒偵測。' },
      { who: 'you', en: 'Hi Susan, thanks for joining. Our Fall & Posture Sensor might help. What would you like to know?', zh: '嗨 Susan，謝謝你上線。我們的跌倒偵測器也許幫得上忙。你想知道什麼？' },
      { who: 'them', en: 'First, do residents need to wear anything? Many of ours forget their pendants.', zh: '首先，住戶需要戴什麼東西嗎？我們很多住戶會忘記戴求救墜飾。' },
      { who: 'you', en: 'Nobody has to wear a device or press a button.', zh: '不需要有人戴裝置或按按鈕。' },
      { who: 'them', en: "That's a big plus. So how does it know when someone has fallen?", zh: '這是很大的優點。那它怎麼知道有人跌倒了？' },
      { who: 'you', en: 'It detects presence, body posture, and fall events. It processes everything on the device.', zh: '它偵測人在不在、身體姿勢和跌倒事件。所有處理都在裝置上完成。' },
      { who: 'them', en: 'Okay. And what happens after a fall is detected?', zh: '好。偵測到跌倒之後會怎樣？' },
      { who: 'you', en: 'When a fall happens, the platform sends an alert.', zh: '發生跌倒時，平台會發出警報。' },
      { who: 'them', en: 'Who gets the alert? Can we choose?', zh: '誰會收到警報？我們可以選擇嗎？' },
      { who: 'you', en: 'Notifications are configurable. You can also get an email notification for each fall event.', zh: '通知是可以設定的。每次跌倒事件，你也可以收到 email 通知。' },
      { who: 'them', en: 'Good. Our night staff is small, so alerts matter a lot.', zh: '很好。我們夜班人力很少，所以警報非常重要。' },
      { who: 'you', en: 'I understand. Staff can monitor everything from one central screen.', zh: '我了解。工作人員可以在同一個集中畫面監看所有狀況。' },
      { who: 'them', en: 'Can I also see how a resident is doing over time, not just falls?', zh: '我也能看到住戶長期的狀況嗎？不只是跌倒。' },
      { who: 'you', en: 'Yes. It keeps daily and weekly activity records, and you can compare long-term trends.', zh: '可以。它會保存每日和每週的活動紀錄，也可以比較長期趨勢。' },
      { who: 'them', en: 'We also use a nurse call system. Can the sensor connect to it?', zh: '我們也有護理呼叫系統。感測器可以跟它連接嗎？' },
      { who: 'you', en: "The platform has an API for third-party systems. Let me check your system with my colleague Kevin.", zh: '平台有 API 可以串接第三方系統。你們的系統我請同事 Kevin 確認一下。' },
      { who: 'them', en: 'Is Kevin on the technical side?', zh: 'Kevin 是技術那邊的人嗎？' },
      { who: 'you', en: "Yes, he's on our product team. I'll ask him and get back to you.", zh: '對，他在我們的產品團隊。我會問他，再回覆你。' },
      { who: 'them', en: 'Great. How far can one sensor detect? We have large rooms.', zh: '好。一個感測器可以偵測多遠？我們的房間很大。' },
      { who: 'you', en: 'Up to six meters, under specified installation conditions. I will send you the details.', zh: '在指定的安裝條件下，最遠六公尺。我會把細節寄給你。' },
      { who: 'them', en: 'Perfect. Can you also send me the platform information?', zh: '好。你也可以把平台的資料寄給我嗎？' },
      { who: 'you', en: "Yes. I'll email the datasheet and the installation conditions today.", zh: '可以。我今天會 email 產品規格表和安裝條件給你。' },
      { who: 'them', en: "Thank you. That's very helpful.", zh: '謝謝你，這很有幫助。' },
      { who: 'you', en: 'My pleasure, Susan. Please call me if you have more questions.', zh: '別客氣，Susan。如果還有問題，歡迎打給我。' },
    ],
  },
  quiz: [
    {
      q: 'Susan 為什麼覺得「不用穿戴」是很大的優點？',
      options: ['價格比較便宜', '很多住戶會忘記戴求救墜飾', '安裝比較快'],
      answer: 1,
    },
    {
      q: '跌倒發生之後，Queeni 說會有什麼通知？',
      options: ['平台會發出警報，也可收到每次跌倒事件的 email 通知', '只會寄每週報告', '感測器會自己打電話'],
      answer: 0,
    },
    {
      q: 'Susan 問能不能連接護理呼叫系統，Queeni 怎麼回答？',
      options: ['說可以，沒有問題', '說平台有 API，但會請同事 Kevin 確認他們的系統', '說這個功能目前沒有'],
      answer: 1,
    },
    {
      q: '通話最後，Queeni 答應寄什麼？',
      options: ['報價單和樣品', '產品規格表和安裝條件', '合約草稿'],
      answer: 1,
    },
  ],
  roleplay: {
    intro: '美國一家長照住宅社區的營運主管 Susan 想了解跌倒偵測器。她會一題一題問：怎麼偵測、要不要穿戴、跌倒後怎麼通知、能不能看長期紀錄、能不能串接他們的系統。能答的照實說，不確定的就說確認後回覆。',
    start: 'n1',
    outro: '你把跌倒偵測器的重點都講清楚了：不用穿戴、跌倒警報、email 通知、活動紀錄。遇到不確定的，你也知道要說確認後回覆。',
    nodes: [
      {
        id: 'n1',
        theyEn: 'Hi Queeni. We want to reduce falls in our community. How does your Fall & Posture Sensor work?',
        theyZh: '嗨 Queeni。我們想減少社區裡的跌倒事件。你們的跌倒偵測器怎麼運作？',
        choices: [
          { en: 'It detects presence, body posture, and fall events. It processes everything on the device.', zh: '它偵測人在不在、身體姿勢和跌倒事件，所有處理都在裝置上完成。', next: 'n2' },
          { en: 'Mainly, it tells you when a fall happens, so your staff can respond.', zh: '簡單說，它會在跌倒發生時通知你，讓工作人員去處理。', next: 'n2' },
          { en: 'Sorry, could you tell me more about your building first?', zh: '不好意思，可以先跟我說說你們的建築嗎？', next: 'n1-ask' },
        ],
      },
      {
        id: 'n1-ask',
        theyEn: 'Sure. We have about forty residents, and most of them live in private rooms.',
        theyZh: '好。我們大約有四十位住戶，大部分住單人房。',
        choices: [
          { en: 'Thank you. The sensor detects presence, body posture, and fall events.', zh: '謝謝。感測器偵測人在不在、身體姿勢和跌倒事件。', next: 'n2' },
          { en: 'I see. Let me explain how it works.', zh: '了解。我來說明它怎麼運作。', next: 'n2' },
        ],
      },
      {
        id: 'n2',
        theyEn: 'Do residents need to wear anything? Many of ours forget their pendants.',
        theyZh: '住戶需要戴什麼東西嗎？我們很多住戶會忘記戴求救墜飾。',
        choices: [
          { en: 'Nobody has to wear a device or press a button.', zh: '不需要有人戴裝置或按按鈕。', next: 'n3' },
          { en: 'No. Residents do not need to wear or press anything, so nothing can be forgotten.', zh: '不用。住戶不需要戴或按任何東西，所以不會忘記。', next: 'n3' },
          { en: 'Sorry, what is a pendant?', zh: '不好意思，pendant 是什麼？', next: 'n2-what' },
        ],
      },
      {
        id: 'n2-what',
        theyEn: 'A pendant is a necklace with an emergency button. Residents press it when they need help.',
        theyZh: 'Pendant 是附緊急按鈕的項鍊。住戶需要幫忙的時候會按它。',
        choices: [
          { en: 'I see. With our sensor, nobody has to wear a device or press a button.', zh: '了解。用我們的感測器，不需要有人戴裝置或按按鈕。', next: 'n3' },
          { en: 'Got it. Our sensor does not need a button. It detects falls by itself.', zh: '懂了。我們的感測器不需要按鈕，它會自己偵測跌倒。', next: 'n3' },
        ],
      },
      {
        id: 'n3',
        theyEn: 'That is a big plus. And what happens after a fall is detected?',
        theyZh: '這是很大的優點。那偵測到跌倒之後會怎樣？',
        choices: [
          { en: 'When a fall happens, the platform sends an alert.', zh: '發生跌倒時，平台會發出警報。', next: 'n4' },
          { en: 'It sends a fall alert through the CareCore ADLs platform, and staff can see it on the screen.', zh: '它會透過 CareCore ADLs 平台發出跌倒警報，工作人員可以在畫面上看到。', next: 'n4' },
          { en: 'It also sends an email notification for the fall event.', zh: '它也會針對跌倒事件寄出 email 通知。', next: 'n4' },
        ],
      },
      {
        id: 'n4',
        theyEn: 'Who gets the alert? Can we choose, for example only the night staff?',
        theyZh: '誰會收到警報？我們可以選擇嗎，例如只通知夜班人員？',
        choices: [
          { en: 'Notifications are configurable. You can set them to fit your team.', zh: '通知是可以設定的。你可以依照你們團隊的需要設定。', next: 'n5' },
          { en: "I know notifications are configurable. Let me check the exact options and get back to you.", zh: '我知道通知可以設定。確切有哪些選項，我確認後回覆你。', next: 'n5' },
          { en: 'Staff can also monitor everything from one central screen.', zh: '工作人員也可以在同一個集中畫面監看所有狀況。', next: 'n5' },
        ],
      },
      {
        id: 'n5',
        theyEn: 'Good. Can I also see how a resident is doing over time, not just falls?',
        theyZh: '很好。我也能看到住戶長期的狀況嗎？不只是跌倒。',
        choices: [
          { en: 'Yes. It keeps daily and weekly activity records.', zh: '可以。它會保存每日和每週的活動紀錄。', next: 'n6' },
          { en: 'Yes. You can compare long-term trends on the platform.', zh: '可以。你可以在平台上比較長期趨勢。', next: 'n6' },
          { en: 'For daily life, we also have the Human Presence Sensor. Both use the same platform.', zh: '日常生活的部分，我們還有人體存在感測器。兩款用同一個平台。', next: 'n6' },
        ],
      },
      {
        id: 'n6',
        theyEn: 'We also use a nurse call system. Can your platform connect to it?',
        theyZh: '我們也有護理呼叫系統。你們的平台可以跟它連接嗎？',
        choices: [
          { en: 'The platform has an API for third-party systems. Let me check yours with my colleague Kevin.', zh: '平台有 API 可以串接第三方系統。你們的系統我請同事 Kevin 確認。', next: 'n7' },
          { en: "That's a good question. I'll check with our engineering team and get back to you.", zh: '這是個好問題。我會問工程團隊，再回覆你。', next: 'n7' },
          { en: 'Could you tell me the name of your nurse call system?', zh: '可以告訴我你們護理呼叫系統的名稱嗎？', next: 'n6-name' },
        ],
      },
      {
        id: 'n6-name',
        theyEn: "I'll send it by email. I don't remember the exact name.",
        theyZh: '我會用 email 寄給你。我不記得確切的名稱。',
        choices: [
          { en: "Thank you. I'll check with Kevin once I have it.", zh: '謝謝。收到之後我會請 Kevin 確認。', next: 'n7' },
          { en: 'No problem. The platform has an API, so we can look into it together.', zh: '沒問題。平台有 API，我們可以一起研究。', next: 'n7' },
        ],
      },
      {
        id: 'n7',
        theyEn: 'Great. How far can one sensor detect? We have a few very large rooms.',
        theyZh: '好。一個感測器可以偵測多遠？我們有幾個很大的房間。',
        choices: [
          { en: 'Up to six meters, under specified installation conditions.', zh: '在指定的安裝條件下，最遠六公尺。', next: 'n8' },
          { en: 'It depends on the installation. I will send you the installation conditions.', zh: '要看安裝條件。我會把安裝條件寄給你。', next: 'n8' },
          { en: 'How big are your largest rooms?', zh: '你們最大的房間有多大？', next: 'n7-ask' },
        ],
      },
      {
        id: 'n7-ask',
        theyEn: 'About eight meters across, roughly. I can send a floor plan.',
        theyZh: '大約橫跨八公尺左右。我可以寄平面圖。',
        choices: [
          { en: 'Please send it. I will check with my team about the best setup.', zh: '請寄給我。我會跟同事確認最適合的設置。', next: 'n8' },
          { en: 'Thanks. The range is up to six meters under specified conditions, so let me check how to cover that room.', zh: '謝謝。在指定條件下最遠六公尺，所以我確認一下怎麼涵蓋那個房間。', next: 'n8' },
        ],
      },
      {
        id: 'n8',
        theyEn: 'This was very helpful, Queeni. What should we do next?',
        theyZh: '這很有幫助，Queeni。接下來我們怎麼進行？',
        choices: [
          { en: "I'll email the datasheet and the installation conditions today.", zh: '我今天會 email 產品規格表和安裝條件。', next: 'n9' },
          { en: "Let's schedule a follow-up call with my colleague Kevin.", zh: '我們安排一次後續會議，請同事 Kevin 一起參加。', next: 'n9' },
          { en: 'Could you send me your floor plan and your nurse call system name?', zh: '你可以把平面圖和護理呼叫系統的名稱寄給我嗎？', next: 'n9' },
        ],
      },
      {
        id: 'n9',
        theyEn: 'Sounds good. Thank you for walking me through it.',
        theyZh: '好。謝謝你帶我了解這些。',
        choices: endChoices,
      },
    ],
  },
  freeTalk: {
    prompt: '假裝一位長照機構主管問你「跌倒後會怎麼通知」：用 30 秒說明不用穿戴、跌倒警報、email 通知，再補一個平台功能。',
    hints: ['Nobody has to ___.', 'When a fall happens, ___.', 'You can also ___.'],
  },
  youtube: {
    label: '想多聽一點：長照與跌倒偵測科技',
    url: 'https://www.youtube.com/results?search_query=fall+detection+senior+living+technology',
  },
}
