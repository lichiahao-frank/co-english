import type { Day, RoleplayChoice } from '../types'

const fixedChoices: RoleplayChoice[] = [
  { en: 'Yes, that is much better. Thank you.', zh: '對，好多了。謝謝。', next: 'n2' },
  { en: 'Perfect. I can hear you clearly now.', zh: '很好，我現在聽得很清楚。', next: 'n2' },
]

const agendaChoices: RoleplayChoice[] = [
  { en: "That works for me. Let's get started.", zh: '我沒問題。我們開始吧。', next: 'n6' },
  { en: 'Could I add one thing? I would like a few minutes for questions at the end.', zh: '我可以補充一件事嗎？最後我想留幾分鐘問問題。', next: 'n5-add' },
  { en: "Perfect. I'll take notes and send you a summary after the call.", zh: '太好了。我會做記錄，會後寄摘要給你。', next: 'n6' },
]

export const day38: Day = {
  day: 38,
  title: '會議開場：連線、確認聽得到、議程',
  scene: '與 Daniel 的第一通視訊會議',
  emoji: '📞',
  goal: '視訊會議一開始遇到斷訊或回音時，能自然處理，並帶著對方確認今天的議程。',
  phrases: [
    { id: 'd38-1', en: 'Can you hear me okay on your end?', zh: '你那邊聽得到我嗎？', note: '會議一開始先確認雙方都聽得到，比講了五分鐘才發現對方在靜音好太多。on your end 是「在你那邊」。' },
    { id: 'd38-2', en: "Sorry, you're breaking up. Could you say that again?", zh: '不好意思，你的聲音斷斷續續。可以再說一次嗎？', note: 'breaking up 就是訊號不好、聲音被切掉。con-call 最常用的一句，不用不好意思，請對方重講是正常的。' },
    { id: 'd38-3', en: 'Let me share my screen. Can you see it?', zh: '我來分享畫面。你看得到嗎？', note: '分享簡報或產品頁之前說這句，等對方回「看得到」再開始講。用哪個會議軟體都適用。' },
    { id: 'd38-4', en: 'Shall we start with a quick agenda?', zh: '我們先簡單過一下議程好嗎？', note: 'agenda 就是議程。第一次跟客戶開會，先講好今天要談什麼、談多久，會顯得很有條理。' },
    { id: 'd38-5', en: 'Thanks for making time for this call.', zh: '謝謝你撥時間開這個會。', note: '開場的禮貌話，客戶是跨時區來開會的時候特別加分。' },
  ],
  dialogue: {
    title: 'Daniel 的第一通電話：先解決連線，再談議程',
    lines: [
      { who: 'them', en: 'Hello? Hi Queeni, this is Daniel from CareBridge. Can you hear me?', zh: '哈囉？嗨 Queeni，我是 CareBridge 的 Daniel。你聽得到我嗎？' },
      { who: 'you', en: "Sorry, you're breaking up. Could you say that again?", zh: '不好意思，你的聲音斷斷續續。可以再說一次嗎？' },
      { who: 'them', en: 'Sorry about that. My Wi-Fi is acting up. Let me turn off my camera. Is that better?', zh: '抱歉。我這邊的 Wi-Fi 不太穩。我先把鏡頭關掉，有比較好嗎？' },
      { who: 'you', en: 'A little. Can you hear me okay on your end?', zh: '好一點點了。你那邊聽得到我嗎？' },
      { who: 'them', en: 'Yes, I can hear you fine. Let me switch to my headset... How about now?', zh: '可以，我聽得很清楚。我換成耳機……現在呢？' },
      { who: 'you', en: 'Much better. I can hear you clearly now.', zh: '好多了。我現在聽得很清楚。' },
      { who: 'them', en: "Great, sorry for the trouble! It's late afternoon in Melbourne. Where are you calling from?", zh: '太好了，抱歉造成困擾！墨爾本這邊是傍晚了。你是從哪裡打來的？' },
      { who: 'you', en: "I'm in our office in Taiwan. Melbourne is a few hours ahead of us, right?", zh: '我在台灣的辦公室。墨爾本比我們早幾個小時，對吧？' },
      { who: 'them', en: "That's right. And thanks for taking this call on such short notice.", zh: '沒錯。也謝謝你這麼快就安排這通電話。' },
      { who: 'you', en: 'Not at all. Thanks for making time for this call.', zh: '別這麼說。謝謝你撥時間開這個會。' },
      { who: 'them', en: "My pleasure. I've been looking at your website, and I'm very interested in your two care sensors.", zh: '我的榮幸。我看了你們的網站，對你們兩款照護感測器很有興趣。' },
      { who: 'you', en: "That's great to hear. Shall we start with a quick agenda?", zh: '聽到這個太好了。我們先簡單過一下議程好嗎？' },
      { who: 'them', en: 'Please, go ahead.', zh: '好，請說。' },
      { who: 'you', en: "First, I'd like to hear about CareBridge and your plans. Then I'll introduce our two sensors. At the end, we'll talk about next steps.", zh: '首先，我想聽聽 CareBridge 和你們的計畫。接著我會介紹我們的兩款感測器。最後我們談後續怎麼走。' },
      { who: 'them', en: "That sounds perfect. I'd also like to talk about distributing both sensors in Australia and New Zealand.", zh: '聽起來很好。我也想談談在澳洲和紐西蘭代理這兩款感測器。' },
      { who: 'you', en: "Of course, we'll cover that. Let me share my screen. Can you see it?", zh: '當然，我們會談到。我來分享畫面，你看得到嗎？' },
      { who: 'them', en: 'Yes, I can see a slide with two products. Could you zoom in a little?', zh: '看得到，是一張有兩個產品的投影片。可以稍微放大一點嗎？' },
      { who: 'you', en: 'Sure. Is that better?', zh: '好。這樣有比較好嗎？' },
      { who: 'them', en: 'Much better. The Fall & Posture Sensor on the left and the Human Presence Sensor on the right, correct?', zh: '好多了。左邊是 Fall & Posture Sensor，右邊是 Human Presence Sensor，對嗎？' },
      { who: 'you', en: "Exactly. I'll go through both in detail later.", zh: '沒錯。我等一下會詳細介紹兩個。' },
      { who: 'them', en: 'Great. I have about 45 minutes today. Is that enough?', zh: '太好了。我今天大約有 45 分鐘。這樣夠嗎？' },
      { who: 'you', en: "That works for me. I'll keep an eye on the time.", zh: '我可以。我會留意時間。' },
      { who: 'them', en: 'Wonderful. Would you like me to start with CareBridge?', zh: '太好了。要不要我先從 CareBridge 開始講？' },
      { who: 'you', en: "Yes, please go ahead. I'll take notes and send you a summary after the call.", zh: '好，請開始。我會做記錄，會後寄一份摘要給你。' },
    ],
  },
  quiz: [
    {
      q: '會議一開始遇到什麼問題？',
      options: ['Queeni 的麥克風壞了', 'Daniel 這邊網路不穩，聲音斷斷續續', '螢幕分享打不開'],
      answer: 1,
    },
    {
      q: '聲音問題最後怎麼解決？',
      options: ['改成打電話', '重新約下次再開', 'Daniel 關掉鏡頭、換成耳機'],
      answer: 2,
    },
    {
      q: 'Daniel 對什麼有興趣？',
      options: ['兩款感測器，想在澳洲和紐西蘭代理', '只想買跌倒偵測器給家人用', '想找人幫他修 Wi-Fi'],
      answer: 0,
    },
    {
      q: 'Queeni 提出的議程順序是什麼？',
      options: ['先報價，再介紹公司', '先聽 Daniel 的公司與計畫，再介紹兩款感測器，最後談後續', '先簽約，再討論產品'],
      answer: 1,
    },
  ],
  roleplay: {
    intro: '第六週開始：Daniel Moore 是澳洲墨爾本 CareBridge Distribution 的業務開發經理，想代理你們的兩款感測器。這是你們的第一通視訊會議，他剛連進來，網路好像不太穩。',
    start: 'n1',
    outro: '連線處理好了，議程也講定了。第一通 con-call 最難的就是開場，你都順利過關。',
    nodes: [
      {
        id: 'n1',
        theyEn: 'Hello? Hi Queeni, this is Daniel from CareBridge. Can you hear me?',
        theyZh: '哈囉？嗨 Queeni，我是 CareBridge 的 Daniel。你聽得到我嗎？',
        choices: [
          { en: 'Yes, I can hear you clearly. Thanks for making time for this call.', zh: '聽得很清楚。謝謝你撥時間開這個會。', next: 'n2' },
          { en: "Sorry, you're breaking up. Could you say that again?", zh: '不好意思，你的聲音斷斷續續。可以再說一次嗎？', next: 'n1-break' },
          { en: 'I can hear you, but there is an echo. Can you hear me okay on your end?', zh: '我聽得到，但有回音。你那邊聽得到我嗎？', next: 'n1-echo' },
          { en: "I can't hear anything. Could you check if you're on mute?", zh: '我什麼都聽不到。你可以看看是不是靜音了嗎？', next: 'n1-mute' },
        ],
      },
      {
        id: 'n1-break',
        theyEn: 'Sorry, my internet is a bit unstable. Let me turn off my camera. Is that better?',
        theyZh: '抱歉，我的網路有點不穩。我先關掉鏡頭，有比較好嗎？',
        choices: [
          { en: 'Yes, that is much better. Thank you.', zh: '對，好多了。謝謝。', next: 'n2' },
          { en: 'Still a little choppy. Maybe try a headset?', zh: '還是有點斷斷續續。也許可以試試耳機？', next: 'n1-head' },
          { en: 'Sorry, you cut out again. Could you say that once more?', zh: '不好意思，你又斷掉了。可以再說一次嗎？', next: 'n1-again' },
        ],
      },
      {
        id: 'n1-again',
        theyEn: 'I said my internet is unstable, so I turned off my camera. Is it better now?',
        theyZh: '我說我的網路不穩，所以把鏡頭關了。現在有好一點嗎？',
        choices: [
          { en: 'Yes, I can hear you now. Thank you.', zh: '可以了，我聽得到你了。謝謝。', next: 'n2' },
          { en: "Let's try a headset, just in case.", zh: '我們換耳機試試看，保險一點。', next: 'n1-head' },
        ],
      },
      {
        id: 'n1-head',
        theyEn: 'Good idea. Give me a minute... How about now?',
        theyZh: '好主意。等我一下……現在呢？',
        choices: fixedChoices,
      },
      {
        id: 'n1-echo',
        theyEn: "Ah, that's probably my speakers. Let me use my headphones... Better?",
        theyZh: '啊，大概是我的喇叭。我改用耳機……有比較好嗎？',
        choices: fixedChoices,
      },
      {
        id: 'n1-mute',
        theyEn: 'Oh, I was on mute! Sorry about that. Can you hear me now?',
        theyZh: '噢，我剛剛靜音了！抱歉。現在聽得到嗎？',
        choices: [
          { en: 'Yes, loud and clear.', zh: '聽得到，很清楚。', next: 'n2' },
          { en: 'Ha, it happens to everyone. I can hear you now.', zh: '哈，大家都會這樣。我現在聽得到了。', next: 'n2' },
        ],
      },
      {
        id: 'n2',
        theyEn: "Great, sorry for the trouble! It's late afternoon here in Melbourne. Where are you calling from?",
        theyZh: '太好了，抱歉造成困擾！墨爾本這邊是傍晚了。你是從哪裡打來的？',
        choices: [
          { en: "I'm in our office in Taiwan. Melbourne is a few hours ahead of us, right?", zh: '我在台灣的辦公室。墨爾本比我們早幾個小時，對吧？', next: 'n3' },
          { en: 'Taipei. Is this still a good time for you?', zh: '台北。現在這個時間你方便嗎？', next: 'n3-time' },
          { en: 'Taipei. How has your day been so far?', zh: '台北。你今天過得怎麼樣？', next: 'n3-day' },
        ],
      },
      {
        id: 'n3-time',
        theyEn: 'Yes, the timing is perfect for me. Thanks for asking.',
        theyZh: '方便，這個時間對我剛好。謝謝你問。',
        choices: [
          { en: 'Great. Thanks for making time for this call.', zh: '太好了。謝謝你撥時間開這個會。', next: 'n4' },
        ],
      },
      {
        id: 'n3-day',
        theyEn: 'Busy! Back-to-back meetings. But this call is the one I was looking forward to.',
        theyZh: '很忙！一場接一場開會。不過我最期待的就是這通電話。',
        choices: [
          { en: "I'm glad to hear that. Thanks for making time for this call.", zh: '聽到很開心。謝謝你撥時間開這個會。', next: 'n4' },
        ],
      },
      {
        id: 'n3',
        theyEn: "That's right. I really appreciate you taking this call on short notice.",
        theyZh: '沒錯。真的很謝謝你這麼快就安排這通電話。',
        choices: [
          { en: 'Not at all. Thanks for making time for this call.', zh: '別這麼說。謝謝你撥時間開這個會。', next: 'n4' },
        ],
      },
      {
        id: 'n4',
        theyEn: "I've been looking at your website, and I'm very interested in your two care sensors. How would you like to run the call?",
        theyZh: '我看過你們的網站，對你們兩款照護感測器很有興趣。你想怎麼進行這通會議？',
        choices: [
          { en: 'Shall we start with a quick agenda? First your plans, then our sensors, then next steps.', zh: '我們先簡單過一下議程好嗎？先聽你的計畫，再介紹我們的感測器，最後談後續。', next: 'n5' },
          { en: 'Could you tell me what you would like to cover today?', zh: '你可以說說今天想談哪些事嗎？', next: 'n4-his' },
          { en: 'I have a short overview of our two sensors. Let me share my screen. Can you see it?', zh: '我準備了兩款感測器的簡短介紹。我來分享畫面，你看得到嗎？', next: 'n4-share' },
          { en: 'Sorry, could you repeat the question? You cut out at the end.', zh: '不好意思，可以再問一次嗎？你最後那段斷掉了。', next: 'n4-rep' },
        ],
      },
      {
        id: 'n4-rep',
        theyEn: 'I asked how you would like to run the call. Do you have an agenda in mind?',
        theyZh: '我問的是你想怎麼進行這通會議。你有想好的議程嗎？',
        choices: [
          { en: 'Yes. Shall we start with a quick agenda? First your plans, then our sensors, then next steps.', zh: '有。我們先簡單過一下議程好嗎？先聽你的計畫，再介紹我們的感測器，最後談後續。', next: 'n5' },
          { en: 'Could you tell me what you would like to cover today?', zh: '你可以說說今天想談哪些事嗎？', next: 'n4-his' },
        ],
      },
      {
        id: 'n4-his',
        theyEn: 'Sure. I would like to talk about distributing both sensors in Australia and New Zealand, and learn how you work with partners.',
        theyZh: '好。我想談在澳洲和紐西蘭代理這兩款感測器，也想了解你們怎麼跟合作夥伴合作。',
        choices: [
          { en: 'Great. Shall we start with a quick agenda? Your plans first, then our sensors, then next steps.', zh: '太好了。我們先過一下議程好嗎？先談你的計畫，再談我們的感測器，最後是後續。', next: 'n5' },
        ],
      },
      {
        id: 'n4-share',
        theyEn: "Yes, I can see it. Before we go through it, shall we agree on the agenda? I'd like to talk about distribution in Australia and New Zealand too.",
        theyZh: '看得到。在看內容之前，我們先講好議程好嗎？我也想談澳洲和紐西蘭的代理。',
        choices: [
          { en: "Good idea. First your plans, then our sensors, then next steps. Let's cover distribution at the end.", zh: '好主意。先談你的計畫，再談我們的感測器，最後是後續。代理的事放在最後談。', next: 'n5' },
        ],
      },
      {
        id: 'n5',
        theyEn: 'Sounds good. So CareBridge first, then your two sensors, then next steps including distribution. Does that work for you?',
        theyZh: '很好。所以先講 CareBridge，再講你們的兩款感測器，最後談包含代理在內的後續。這樣可以嗎？',
        choices: agendaChoices,
      },
      {
        id: 'n5-add',
        theyEn: "Of course. Questions at the end is fine. I'll try to leave time for that.",
        theyZh: '當然，最後留時間問問題沒問題。我會盡量留時間。',
        choices: [
          { en: "Thank you. Let's get started.", zh: '謝謝。我們開始吧。', next: 'n6' },
        ],
      },
      {
        id: 'n6',
        theyEn: 'Before we dive in, how much time do we have? I can do about 45 minutes.',
        theyZh: '開始之前，我們有多少時間？我大約可以開 45 分鐘。',
        choices: [
          { en: "That works for me. I'll keep an eye on the time.", zh: '我可以。我會留意時間。', next: 'n7' },
          { en: 'Forty-five minutes is fine. Please stop me if I speak too fast.', zh: '45 分鐘可以。如果我講太快，請隨時打斷我。', next: 'n7' },
          { en: 'Sorry, how many minutes did you say?', zh: '不好意思，你剛說幾分鐘？', next: 'n6-rep' },
        ],
      },
      {
        id: 'n6-rep',
        theyEn: 'Forty-five minutes. About three quarters of an hour.',
        theyZh: '45 分鐘。大概四分之三小時。',
        choices: [
          { en: 'Got it, forty-five minutes. That works for me.', zh: '了解，45 分鐘。我可以。', next: 'n7' },
        ],
      },
      {
        id: 'n7',
        theyEn: "Wonderful. I think we're ready. Would you like me to start with CareBridge?",
        theyZh: '太好了，我想我們準備好了。要不要我先從 CareBridge 開始講？',
        choices: [
          { en: "Yes, please go ahead. I'll take notes.", zh: '好，請開始。我會做記錄。', next: null },
          { en: "Yes, please. And I'll send you a summary after the call.", zh: '好的。會後我會寄一份摘要給你。', next: null },
        ],
      },
    ],
  },
  freeTalk: {
    prompt: '假裝你是 Queeni，剛連進一場視訊會議：用 30 秒說出「確認對方聽得到、請對方重說一次、提議先看議程」這三件事。',
    hints: ['Can you hear me okay on ___?', "Sorry, you're ___. Could you say that again?", 'Shall we start with ___?'],
  },
  youtube: {
    label: '想多聽一點：視訊會議開場英文',
    url: 'https://www.youtube.com/results?search_query=business+english+conference+call+opening',
  },
}
