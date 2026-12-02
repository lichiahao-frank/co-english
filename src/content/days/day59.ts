import type { Day, RoleplayChoice } from '../types'

/*
 * 全英文挑戰日：情境實戰的中文提示刻意留白（choices 的 zh 是空字串）。
 * 句型、聽力對話和理解題仍保留中文，讓間隔複習和聽力檢查照常運作。
 */

const c8: RoleplayChoice[] = [
  { en: 'Yes, the platform has an API for connecting third-party systems. I can send you the details.', zh: '', next: 'n9a' },
  { en: 'The platform has an API. Which system do you use? I will check with our engineers.', zh: '', next: 'n9b' },
  { en: 'Please send me the name of the system. I will ask our team what is possible.', zh: '', next: 'n9c' },
]

const c7: RoleplayChoice[] = [
  { en: "I don't have that detail with me, so I will confirm it after the session.", zh: '', next: 'n8a' },
  { en: "That's a good question. Let me ask our engineering team and reply by Friday.", zh: '', next: 'n8b' },
  { en: "I don't want to give you wrong information. I will check the datasheet and our team, then email you.", zh: '', next: 'n8c' },
]

const c6: RoleplayChoice[] = [
  { en: 'Both sensors work with the same platform, CareCore ADLs.', zh: '', next: 'n7a' },
  { en: 'The first sensor is for events, and the second is for daily life. Together they give a fuller picture.', zh: '', next: 'n7b' },
  { en: 'On the platform, you can see fall alerts, daily and weekly activity records, and long-term trends.', zh: '', next: 'n7c' },
]

const c5: RoleplayChoice[] = [
  { en: 'The Human Presence Sensor detects whether someone is in a room, even when they stay still.', zh: '', next: 'n6a' },
  { en: 'It can tell the difference between people and pets, like cats and dogs.', zh: '', next: 'n6b' },
  { en: 'It reacts fast: under one second to detect a person, and within three seconds to detect an empty room. The false alarm rate is under three percent.', zh: '', next: 'n6c' },
]

const c4: RoleplayChoice[] = [
  { en: 'Up to six meters, under specified installation conditions. It is wall-mounted, with USB Type-C power and Wi-Fi.', zh: '', next: 'n5a' },
  { en: 'It is wall-mounted, powered by USB Type-C, and uses Wi-Fi. The range depends on the installation. I will send the datasheet.', zh: '', next: 'n5b' },
  { en: 'The maximum range is six meters under specified conditions. For exact installation details, please check the datasheet I will send.', zh: '', next: 'n5c' },
]

const c3: RoleplayChoice[] = [
  { en: 'It processes everything on the device and only sends event and status data. No raw images leave the device.', zh: '', next: 'n4a' },
  { en: 'Good question. Privacy matters a lot. The sensor processes data on the device, so it does not send raw images.', zh: '', next: 'n4b' },
  { en: 'Privacy is the first question customers ask. I will check what documents we can share with you.', zh: '', next: 'n4c' },
]

const c2: RoleplayChoice[] = [
  { en: 'The Fall & Posture Sensor detects fall events. Users do not need to wear anything or press a button.', zh: '', next: 'n3a' },
  { en: 'It detects whether a person is there, their posture, and fall events. It alerts you when a fall event happens.', zh: '', next: 'n3b' },
  { en: 'On the platform, you can set notifications and receive email alerts for fall events.', zh: '', next: 'n3c' },
]

const c1: RoleplayChoice[] = [
  { en: 'Today I will walk you through our two sensors. One is for events, and the other is for daily life.', zh: '', next: 'n2a' },
  { en: 'Thank you, Daniel. Please feel free to ask questions at any time. Let me start with the problem we help solve.', zh: '', next: 'n2b' },
  { en: 'Hello everyone! Before I start, what do you already know about senior care technology?', zh: '', next: 'n2c' },
]

const bye: RoleplayChoice[] = [
  { en: 'Thank you all. I will send the datasheet and a short summary today.', zh: '', next: null },
  { en: 'Thank you for your great questions. Please contact me any time.', zh: '', next: null },
  { en: 'It was a pleasure. I look forward to working with your team!', zh: '', next: null },
]

export const day59: Day = {
  day: 59,
  title: '全英文挑戰：替經銷商的業務團隊做產品訓練',
  scene: '線上，對 Daniel 的業務團隊做產品訓練',
  emoji: '🎓',
  goal: '不靠中文提示，完整向一個業務團隊介紹兩個產品、回答問題，並且在不知道答案時說「我確認後回覆」。',
  phrases: [
    { id: 'd59-1', en: 'Today I will walk you through our two sensors.', zh: '今天我會帶大家認識我們的兩個感測器。', note: 'walk you through 是「一步一步帶你看」。簡報或訓練的開場很好用。' },
    { id: 'd59-2', en: 'One sensor is for events, and the other is for daily life.', zh: '一個感測器管事件，另一個管日常。', note: '用一句話把兩個產品分開，是向新手介紹最清楚的方法。' },
    { id: 'd59-3', en: 'Both sensors work with the same platform.', zh: '兩個感測器都搭配同一個平台。', note: '強調兩個產品可以一起用。平台名稱是 CareCore ADLs。' },
    { id: 'd59-4', en: 'Please feel free to ask questions at any time.', zh: '請隨時提問。', note: '訓練開場先邀請大家發問，聽眾比較不會緊張，你也不用最後才一次回答。' },
    { id: 'd59-5', en: "I don't have that detail with me, so I will confirm it after the session.", zh: '我手邊沒有這個細節，課後我會確認。', note: '被問到事實表以外的事（例如電池）時用。誠實說不知道，比亂答安全。' },
  ],
  dialogue: {
    title: '對 Daniel 的業務團隊做產品訓練',
    lines: [
      { who: 'them', en: 'Hello everyone. Let me introduce Queeni from Good Way Technology. She will train our sales team today.', zh: '大家好。讓我介紹 Good Way Technology 的 Queeni。她今天會訓練我們的業務團隊。' },
      { who: 'you', en: 'Thank you, Daniel. Hello everyone. Today I will walk you through our two sensors.', zh: '謝謝你，Daniel。大家好。今天我會帶大家認識我們的兩個感測器。' },
      { who: 'you', en: 'Please feel free to ask questions at any time.', zh: '請隨時提問。' },
      { who: 'them', en: "Thanks, Queeni. We're excited to learn more.", zh: '謝謝，Queeni。我們很期待多了解。' },
      { who: 'you', en: 'Let me start with the big picture. One sensor is for events, and the other is for daily life.', zh: '讓我從大方向開始。一個感測器管事件，另一個管日常。' },
      { who: 'you', en: 'The Fall & Posture Sensor detects fall events. Users do not need to wear anything or press any button.', zh: 'Fall & Posture Sensor 偵測跌倒事件。使用者不用戴任何東西，也不用按任何按鈕。' },
      { who: 'them', en: 'How does it send information? Does it send video?', zh: '它怎麼傳送資訊？會傳影片嗎？' },
      { who: 'you', en: 'Good question. It processes everything on the device and only sends event and status data. No raw images leave the device.', zh: '好問題。它所有處理都在裝置上完成，只送出事件與狀態資料。原始影像不會離開裝置。' },
      { who: 'them', en: 'Got it. And how far can it detect?', zh: '了解。那它能偵測多遠？' },
      { who: 'you', en: 'Up to six meters, under specified installation conditions. I will send you the datasheet.', zh: '在指定的安裝條件下最遠六公尺。我會寄規格表給你們。' },
      { who: 'you', en: 'It is wall-mounted, powered by USB Type-C, and uses Wi-Fi.', zh: '它是壁掛式，用 USB Type-C 供電，使用 Wi-Fi。' },
      { who: 'you', en: 'The second sensor is the Human Presence Sensor. It detects whether someone is in a room, even when the person is still.', zh: '第二個是 Human Presence Sensor。它偵測房間裡有沒有人，即使人靜止不動也偵測得到。' },
      { who: 'them', en: "That's useful. Can it tell a person from a pet?", zh: '這很實用。它分得出人跟寵物嗎？' },
      { who: 'you', en: 'Yes. It can tell people from cats and dogs.', zh: '可以。它分得出人跟貓狗。' },
      { who: 'them', en: 'How fast does it react?', zh: '它反應多快？' },
      { who: 'you', en: 'It detects a person in under one second, and detects an empty room within three seconds. The false alarm rate is under three percent.', zh: '偵測到有人不到一秒，偵測到沒人在三秒內。誤報率低於百分之三。' },
      { who: 'you', en: 'It also has inactivity alerts, so you can set an alert when there is no activity for too long.', zh: '它也有「太久沒活動」警報，你可以設定當太久沒有活動時發出警報。' },
      { who: 'you', en: 'Both sensors work with the same platform, CareCore ADLs.', zh: '兩個感測器都搭配同一個平台，CareCore ADLs。' },
      { who: 'you', en: 'On the platform, you can see alerts, daily and weekly activity records, and long-term trends.', zh: '在平台上，你可以看到警報、每日和每週的活動紀錄，以及長期趨勢。' },
      { who: 'them', en: 'Can the platform connect to other systems?', zh: '平台可以跟其他系統連接嗎？' },
      { who: 'you', en: 'Yes, through the platform API.', zh: '可以，透過平台的 API。' },
      { who: 'them', en: 'What about the battery life of the sensors?', zh: '那感測器的電池續航力呢？' },
      { who: 'you', en: "I don't have that detail with me, so I will confirm it after the session.", zh: '我手邊沒有這個細節，課後我會確認。' },
      { who: 'them', en: 'Thank you, Queeni. This was very clear.', zh: '謝謝你，Queeni。講得很清楚。' },
      { who: 'you', en: 'Thank you all. I will send the datasheet and a short summary today.', zh: '謝謝大家。我今天會寄規格表和簡短的摘要。' },
    ],
  },
  quiz: [
    {
      q: 'Queeni 用哪一句話區分兩個產品？',
      options: ['一個室內、一個室外', '一個管事件、一個管日常', '一個便宜、一個貴'],
      answer: 1,
    },
    {
      q: '被問到會不會傳影片或影像時，Queeni 怎麼回答？',
      options: ['不是攝影機，所以沒有影像', '會傳即時影片', '在裝置上處理，只送事件與狀態資料，不送原始影像'],
      answer: 2,
    },
    {
      q: '被問到電池續航力時，Queeni 怎麼處理？',
      options: ['說手邊沒有這個細節，課後確認', '說電池可以用一年', '說根本沒有電池，不用擔心'],
      answer: 0,
    },
    {
      q: 'Human Presence Sensor 偵測到有人的反應有多快？',
      options: ['十秒內', '一秒內', '一分鐘內'],
      answer: 1,
    },
  ],
  roleplay: {
    intro: '全英文挑戰！今天選項上沒有中文提示。Daniel 請你線上為他的業務團隊做產品訓練：先開場，再介紹兩個產品，回答他們的問題。只用事實表上的資訊；不知道的就說課後確認。放心，每個選項你都學過類似的句子。',
    start: 'n1',
    outro: '你完成了一場全英文的產品訓練！沒有中文提示，你還是能開場、介紹兩個產品、回答隱私和技術問題，並在不知道時誠實說「我會確認」。這就是你這兩個月的成果。',
    nodes: [
      {
        id: 'n1',
        theyEn: 'Welcome everyone. Queeni, the floor is yours. Could you start with the big picture?',
        theyZh: '歡迎大家。Queeni，交給你了。你可以先從大方向開始嗎？',
        choices: c1,
      },
      {
        id: 'n2a',
        theyEn: "That's a clear start. Mia has a question. Mia?",
        theyZh: '這開場很清楚。Mia 有問題。Mia？',
        choices: c2,
      },
      {
        id: 'n2b',
        theyEn: "Great, that helps everyone relax. Mia, you had a question?",
        theyZh: '很好，這讓大家放鬆。Mia，你有問題嗎？',
        choices: c2,
      },
      {
        id: 'n2c',
        theyEn: "Most of us know a little, but not much about the technology. Mia, you had a question?",
        theyZh: '我們多數人知道一點，但對技術不太了解。Mia，你有問題嗎？',
        choices: c2,
      },
      {
        id: 'n3a',
        theyEn: 'Thanks. Tom here. Is it a camera? Our customers will ask about privacy.',
        theyZh: '謝謝。我是 Tom。它是攝影機嗎？我們的客戶會問隱私的問題。',
        choices: c3,
      },
      {
        id: 'n3b',
        theyEn: "That's helpful. Tom here. Is it a camera? Our customers will ask about privacy.",
        theyZh: '這很有幫助。我是 Tom。它是攝影機嗎？我們的客戶會問隱私的問題。',
        choices: c3,
      },
      {
        id: 'n3c',
        theyEn: "Nice, that's useful for the nurses. Tom here. Is it a camera? Our customers will ask about privacy.",
        theyZh: '很好，這對護理師很有用。我是 Tom。它是攝影機嗎？我們的客戶會問隱私的問題。',
        choices: c3,
      },
      {
        id: 'n4a',
        theyEn: "That's clear, thank you. Mia again. How far can the fall sensor detect, and how is it installed?",
        theyZh: '很清楚，謝謝。又是 Mia。跌倒偵測器能偵測多遠，要怎麼安裝？',
        choices: c4,
      },
      {
        id: 'n4b',
        theyEn: "Good, that's the answer I need for customers. Mia again. How far can the fall sensor detect, and how is it installed?",
        theyZh: '好，這正是我需要對客戶說的答案。又是 Mia。跌倒偵測器能偵測多遠，要怎麼安裝？',
        choices: c4,
      },
      {
        id: 'n4c',
        theyEn: "Thanks, documents would help a lot. Mia again. How far can the fall sensor detect, and how is it installed?",
        theyZh: '謝謝，文件會很有幫助。又是 Mia。跌倒偵測器能偵測多遠，要怎麼安裝？',
        choices: c4,
      },
      {
        id: 'n5a',
        theyEn: 'Good, I understand the range now. Tom again. What about the second sensor?',
        theyZh: '好，我現在了解範圍了。又是 Tom。那第二個感測器呢？',
        choices: c5,
      },
      {
        id: 'n5b',
        theyEn: 'The datasheet will help. Tom again. What about the second sensor?',
        theyZh: '規格表會有幫助。又是 Tom。那第二個感測器呢？',
        choices: c5,
      },
      {
        id: 'n5c',
        theyEn: "Okay, thanks for being clear about the conditions. Tom again. What about the second sensor?",
        theyZh: '好，謝謝你把條件說清楚。又是 Tom。那第二個感測器呢？',
        choices: c5,
      },
      {
        id: 'n6a',
        theyEn: "That's different from a normal motion sensor. Mia here. How do the two sensors work together?",
        theyZh: '這跟一般的動作感應器不一樣。我是 Mia。兩個感測器怎麼搭配使用？',
        choices: c6,
      },
      {
        id: 'n6b',
        theyEn: "Many customers have pets, so that's important. Mia here. How do the two sensors work together?",
        theyZh: '很多客戶有養寵物，所以這點很重要。我是 Mia。兩個感測器怎麼搭配使用？',
        choices: c6,
      },
      {
        id: 'n6c',
        theyEn: "Those are strong numbers for our sales pitch. Mia here. How do the two sensors work together?",
        theyZh: '這些數字對我們的銷售很有力。我是 Mia。兩個感測器怎麼搭配使用？',
        choices: c6,
      },
      {
        id: 'n7a',
        theyEn: "One platform is easier to explain. Tom again, with a tough one. What is the battery life? And is it waterproof?",
        theyZh: '一個平台比較容易說明。又是 Tom，有個難題。電池續航力多久？還有它防水嗎？',
        choices: c7,
      },
      {
        id: 'n7b',
        theyEn: "A fuller picture, I like that. Tom again, with a tough one. What is the battery life? And is it waterproof?",
        theyZh: '更完整的全貌，我喜歡。又是 Tom，有個難題。電池續航力多久？還有它防水嗎？',
        choices: c7,
      },
      {
        id: 'n7c',
        theyEn: "Trends are important for our customers. Tom again, with a tough one. What is the battery life? And is it waterproof?",
        theyZh: '趨勢對我們的客戶很重要。又是 Tom，有個難題。電池續航力多久？還有它防水嗎？',
        choices: c7,
      },
      {
        id: 'n8a',
        theyEn: 'Honest answer, thanks. Mia has one last question. Can the platform connect to the systems we already use?',
        theyZh: '很誠實的回答，謝謝。Mia 還有最後一個問題。平台可以連接我們已經在用的系統嗎？',
        choices: c8,
      },
      {
        id: 'n8b',
        theyEn: "Friday is fine, thank you. Mia has one last question. Can the platform connect to the systems we already use?",
        theyZh: '週五可以，謝謝。Mia 還有最後一個問題。平台可以連接我們已經在用的系統嗎？',
        choices: c8,
      },
      {
        id: 'n8c',
        theyEn: "I'd rather have correct information too. Mia has one last question. Can the platform connect to the systems we already use?",
        theyZh: '我也寧願有正確的資訊。Mia 還有最後一個問題。平台可以連接我們已經在用的系統嗎？',
        choices: c8,
      },
      {
        id: 'n9a',
        theyEn: "Great, please send the details. Thank you, Queeni. That was an excellent session.",
        theyZh: '太好了，請寄細節。謝謝你，Queeni。這是一場很棒的課程。',
        choices: bye,
      },
      {
        id: 'n9b',
        theyEn: "We use a care management system, I'll send you the name. Thank you, Queeni. That was an excellent session.",
        theyZh: '我們用一套照護管理系統，我會把名稱寄給你。謝謝你，Queeni。這是一場很棒的課程。',
        choices: bye,
      },
      {
        id: 'n9c',
        theyEn: "I'll send you the name today. Thank you, Queeni. That was an excellent session.",
        theyZh: '我今天會把名稱寄給你。謝謝你，Queeni。這是一場很棒的課程。',
        choices: bye,
      },
    ],
  },
  freeTalk: {
    prompt: '全英文挑戰：用 1 分鐘，向一個新同事介紹兩個感測器。先開場、再說兩個產品各自做什麼、最後說它們搭配同一個平台。錄下來，聽聽看你的進步。',
    hints: ['Today I will walk you through ___.', 'One sensor is for ___, and the other is for ___.', 'Both sensors work with ___.'],
    seconds: 60,
  },
  youtube: {
    label: '想多聽一點：怎麼做產品訓練簡報',
    url: 'https://www.youtube.com/results?search_query=product+training+presentation+english+phrases',
  },
}
