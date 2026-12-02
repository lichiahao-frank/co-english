import type { Day, RoleplayChoice } from '../types'

const pricePassChoices: RoleplayChoice[] = [
  { en: "Here's what I'm hearing from you so far: about 300 units. I'll put the pricing in a formal quotation.", zh: '我目前聽到的是：大約 300 台。我會把價格寫進正式報價單。', next: 'n9' },
  { en: "That helps a lot. Let me discuss exclusivity and pricing with my management and come back to you.", zh: '這很有幫助。讓我跟管理層討論獨家與價格，再回覆你。', next: 'n9' },
]

export const day44: Day = {
  day: 44,
  title: '驗收：完整 con-call',
  scene: '與 Daniel 的完整會議：從開場到收尾',
  emoji: '🏅',
  goal: '完整跑一次經銷商 con-call：開場、介紹產品、回答問題、不承諾、整理待辦、約下次。',
  phrases: [
    { id: 'd44-1', en: "It's nice to put a face to the name.", zh: '終於把名字跟臉對起來了，很高興見到你。', note: '第一次視訊見面的開場寒暄，常用來打破陌生感。用在已經通過 email 認識、但第一次見面的人。' },
    { id: 'd44-2', en: 'Let me walk you through how the two sensors work together.', zh: '讓我帶你了解這兩款感測器怎麼搭配使用。', note: 'walk you through 是「一步一步帶你了解」。介紹產品前說這句，客戶知道你要開始系統性地講了。' },
    { id: 'd44-3', en: 'Let me be clear about what I can confirm today.', zh: '讓我說清楚，今天我能確認的是哪些。', note: '客戶步步進逼時，這句話幫你劃出界線：能確認的先說，剩下的就約書面回覆。語氣直接但不失禮。' },
    { id: 'd44-4', en: "Here's what I'm hearing from you so far.", zh: '以下是我目前聽到你說的重點。', note: '把客戶的話重新整理一次，既確認沒聽錯，也讓客戶覺得被理解。後面接他說過的數字、需求即可。' },
    { id: 'd44-5', en: "I really appreciate your time. Let's stay in close touch.", zh: '真的很謝謝你的時間。我們保持密切聯絡。', note: '會議結束前的暖心收尾，比單純說 Bye 更有人情味，客戶會記得。' },
  ],
  dialogue: {
    title: '完整的 con-call：從連線到收尾',
    lines: [
      { who: 'them', en: 'Hi Queeni! Can you hear me okay?', zh: '嗨 Queeni！你聽得到我嗎？' },
      { who: 'you', en: "Loud and clear. It's nice to put a face to the name.", zh: '聽得很清楚。終於把名字跟臉對起來了，很高興見到你。' },
      { who: 'them', en: "Likewise. It's late afternoon here in Melbourne. I hope this isn't too early for you.", zh: '我也是。墨爾本這邊是傍晚了。希望對你不會太早。' },
      { who: 'you', en: 'Not at all. Melbourne is a few hours ahead of us, so it works well. Shall we start with a quick agenda?', zh: '一點也不會。墨爾本比我們早幾個小時，所以時間剛好。我們先簡單過一下議程好嗎？' },
      { who: 'them', en: "Sure. I'd like to cover the products, a few questions, and next steps.", zh: '好。我想談產品、幾個問題，還有後續。' },
      { who: 'you', en: 'Perfect. Let me walk you through how the two sensors work together.', zh: '好的。讓我帶你了解這兩款感測器怎麼搭配使用。' },
      { who: 'them', en: "Please do. I've read your website, but I'd like to hear it from you.", zh: '請說。我看過你們的網站，但我想聽你親自說明。' },
      { who: 'you', en: 'The fall sensor reports fall events right away. The presence sensor covers daily life, like whether someone is in the room. Both connect to the same CareCore ADLs platform.', zh: '跌倒偵測器會立刻通報跌倒事件。人體存在感測器管日常，例如房間裡有沒有人。兩款都接同一個 CareCore ADLs 平台。' },
      { who: 'them', en: "And privacy? Families always ask me if it's a camera.", zh: '那隱私呢？家屬總是問我這是不是攝影機。' },
      { who: 'you', en: 'Each sensor processes everything on the device and only sends event and status data. No raw images leave the device.', zh: '每款感測器都在裝置上處理所有資料，只送出事件與狀態資料。沒有任何原始影像會離開裝置。' },
      { who: 'them', en: 'That helps. What about homes with pets?', zh: '這很有幫助。那有養寵物的家庭呢？' },
      { who: 'you', en: 'The Human Presence Sensor can tell the difference between people and pets.', zh: '人體存在感測器分得出人跟寵物。' },
      { who: 'them', en: 'And can it connect to our nurse-call system?', zh: '那它能接上我們的護理呼叫系統嗎？' },
      { who: 'you', en: "We offer an API, but I'd rather not guess about your system. Let me ask our engineering team and reply by Friday.", zh: '我們有提供 API，但關於你們的系統，我不想亂猜。我去請教工程團隊，週五前回覆你。' },
      { who: 'them', en: "Fair enough. Now, we'd like to be your exclusive distributor for Australia and New Zealand.", zh: '可以。接著，我們想成為你們在澳洲和紐西蘭的獨家經銷商。' },
      { who: 'you', en: 'Thank you, we are glad to hear that. Let me be clear about what I can confirm today: exclusivity is a decision for our management. Could you share your sales forecast for the first year?', zh: '謝謝，我們很高興聽到。讓我說清楚今天能確認的：獨家代理要由我們管理層決定。可以分享你們第一年的銷售預估嗎？' },
      { who: 'them', en: 'Sure. About 300 units in the first year, across both products.', zh: '好。第一年大約 300 台，兩款加起來。' },
      { who: 'you', en: "Here's what I'm hearing from you so far: about 300 units, both sensors, and you'd like exclusivity. Let me discuss this with my management, and I'll put the pricing in a formal quotation.", zh: '我目前聽到的是：大約 300 台、兩款感測器，而且你們想要獨家。讓我跟管理層討論，並把價格放進正式報價單。' },
      { who: 'them', en: 'Great. Could we also have samples? And could you put our brand on them?', zh: '太好了。我們也可以拿到樣品嗎？還有你們能不能放我們的品牌？' },
      { who: 'you', en: 'Yes, we can arrange samples, and we offer OEM, ODM, and private label. Please send your shipping address and branding requirements.', zh: '可以，我們能安排樣品，也有 OEM、ODM 和私牌。請寄你們的收件地址和品牌需求。' },
      { who: 'them', en: 'Will do. What about certifications for Australia?', zh: '沒問題。那澳洲的認證呢？' },
      { who: 'you', en: "Which certifications do you need for your market? I'll confirm the details with our team and reply in writing.", zh: '你們的市場需要哪些認證？我會跟團隊確認細節，並以書面回覆。' },
      { who: 'them', en: "Good. I'll send you the list after the call.", zh: '好。會後我把清單寄給你。' },
      { who: 'you', en: "Let me quickly go over the action items. I'll send the meeting notes tomorrow, and the datasheet and answers by Friday. You'll send the forecast, address, and certification list.", zh: '讓我快速整理待辦事項。我明天寄會議紀錄，週五前寄資料表和答覆。你會寄銷售預估、地址和認證清單。' },
      { who: 'them', en: "That's right. How about a follow-up next Wednesday at 4 pm my time?", zh: '沒錯。下週三我這邊下午 4 點開下一次，如何？' },
      { who: 'you', en: "That's early afternoon for me, so it works. I'll send a calendar invite with the notes.", zh: '那對我是下午早一點的時間，可以。我會連同會議紀錄一起寄行事曆邀請。' },
      { who: 'them', en: 'Thanks, Queeni. This was very productive.', zh: '謝謝你，Queeni。今天很有成果。' },
      { who: 'you', en: "I really appreciate your time. Let's stay in close touch.", zh: '真的很謝謝你的時間。我們保持密切聯絡。' },
    ],
  },
  quiz: [
    {
      q: 'Daniel 想要什麼樣的代理？',
      options: ['只在墨爾本代理人體存在感測器', '全球獨家代理', '澳洲和紐西蘭獨家代理兩款感測器'],
      answer: 2,
    },
    {
      q: '被問到能不能接上護理呼叫系統，Queeni 怎麼回答？',
      options: ['說有 API，但不亂猜，請教工程團隊後週五前回覆', '保證完全相容', '說完全不支援'],
      answer: 0,
    },
    {
      q: 'Daniel 預估第一年大約會賣多少台？',
      options: ['約 30 台', '約 300 台', '約 3,000 台'],
      answer: 1,
    },
    {
      q: '下一次電話會議約在什麼時候？',
      options: ['明天早上', '下個月初', '下週三墨爾本時間下午 4 點，對 Queeni 是下午早一點'],
      answer: 2,
    },
  ],
  roleplay: {
    intro: '驗收日：這是一場完整的 con-call，從連線、開場、產品、問答、代理條件，到收尾與約下次。每一步你都會用到這週學過的句子。放輕鬆，遇到沒聽清楚就請他重說。',
    start: 'n1',
    outro: '一場完整的經銷商會議，你從開場一路走到收尾。這就是你真實工作裡會遇到的 con-call，你已經準備好了。',
    nodes: [
      {
        id: 'n1',
        theyEn: 'Hi Queeni! Can you hear me okay?',
        theyZh: '嗨 Queeni！你聽得到我嗎？',
        choices: [
          { en: "Loud and clear. It's nice to put a face to the name.", zh: '聽得很清楚。終於把名字跟臉對起來了，很高興見到你。', next: 'n2' },
          { en: "Sorry, you're breaking up. Could you say that again?", zh: '不好意思，你的聲音斷斷續續。可以再說一次嗎？', next: 'n1-break' },
          { en: 'I can hear you, but there is some echo. Can you hear me okay on your end?', zh: '我聽得到，但有些回音。你那邊聽得到我嗎？', next: 'n1-echo' },
          { en: "I can't hear you. Could you check if you're on mute?", zh: '我聽不到你。你可以看看是不是靜音了嗎？', next: 'n1-mute' },
        ],
      },
      {
        id: 'n1-break',
        theyEn: 'Sorry, my Wi-Fi is acting up. Let me turn off my camera. Is that better?',
        theyZh: '抱歉，我的 Wi-Fi 不太穩。我先關掉鏡頭，有比較好嗎？',
        choices: [
          { en: 'Yes, much better. Thank you.', zh: '對，好多了。謝謝。', next: 'n2' },
          { en: "Still a little choppy, but I can follow. Let's continue.", zh: '還是有點斷斷續續，但我跟得上。我們繼續吧。', next: 'n2' },
        ],
      },
      {
        id: 'n1-echo',
        theyEn: "Ah, that's probably my speakers. Let me use my headphones. Better?",
        theyZh: '啊，大概是我的喇叭。我改用耳機，有比較好嗎？',
        choices: [
          { en: 'Yes, that is better. Thank you.', zh: '對，比較好了。謝謝。', next: 'n2' },
          { en: 'Perfect. I can hear you clearly now.', zh: '很好。我現在聽得很清楚。', next: 'n2' },
        ],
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
        theyEn: "Good to see you. It's late afternoon here in Melbourne. Is this a good time for you?",
        theyZh: '很高興見到你。墨爾本這邊是傍晚了。這個時間你方便嗎？',
        choices: [
          { en: 'Perfect. Melbourne is a few hours ahead of us. Shall we start with a quick agenda?', zh: '很好。墨爾本比我們早幾個小時。我們先簡單過一下議程好嗎？', next: 'n3-ag' },
          { en: "Yes, it's nice to put a face to the name. What would you like to cover today?", zh: '方便，終於把名字跟臉對起來了。你今天想談哪些事？', next: 'n3-his' },
          { en: "Yes, it's a good time. Let me share my screen with an overview. Can you see it?", zh: '方便。我來分享畫面，給你一份概覽。你看得到嗎？', next: 'n3-share' },
        ],
      },
      {
        id: 'n3-ag',
        theyEn: "Sure. I'd like to cover the products, a few questions, and next steps.",
        theyZh: '好。我想談產品、幾個問題，還有後續。',
        choices: [
          { en: 'Perfect. Let us begin.', zh: '很好。我們開始吧。', next: 'n4' },
          { en: 'Sounds good to me.', zh: '我覺得很好。', next: 'n4' },
        ],
      },
      {
        id: 'n3-his',
        theyEn: 'Products first, then a few questions, then next steps.',
        theyZh: '先談產品，再問幾個問題，最後是後續。',
        choices: [
          { en: 'Sounds good. Let us begin.', zh: '好。我們開始吧。', next: 'n4' },
          { en: 'That works for me.', zh: '我沒問題。', next: 'n4' },
        ],
      },
      {
        id: 'n3-share',
        theyEn: "I can see it. Let's agree on the agenda first: products, a few questions, and next steps.",
        theyZh: '我看得到。我們先講好議程：產品、幾個問題，還有後續。',
        choices: [
          { en: "Good idea. That's perfect.", zh: '好主意。這樣很好。', next: 'n4' },
          { en: 'Sounds good to me.', zh: '我覺得很好。', next: 'n4' },
        ],
      },
      {
        id: 'n4',
        theyEn: "I've read your website, but I'd like to hear it from you. How do the two sensors fit together?",
        theyZh: '我看過你們的網站，但我想聽你親自說明。這兩款感測器怎麼搭配？',
        choices: [
          { en: 'Let me walk you through how the two sensors work together. The fall sensor handles events, and the presence sensor handles daily life.', zh: '讓我帶你了解這兩款怎麼搭配。跌倒偵測器管事件，人體存在感測器管日常。', next: 'n5' },
          { en: 'Which one are you more interested in, Daniel?', zh: 'Daniel，你比較有興趣的是哪一款？', next: 'n4-which' },
          { en: 'Sorry, could you repeat that? You broke up.', zh: '不好意思，可以再說一次嗎？你斷線了。', next: 'n4-rep' },
        ],
      },
      {
        id: 'n4-which',
        theyEn: 'Both, but honestly the fall sensor first.',
        theyZh: '兩款都想，但老實說跌倒偵測器優先。',
        choices: [
          { en: 'Then let me start with falls: the fall sensor reports a fall event right away through CareCore ADLs.', zh: '那我先從跌倒開始：跌倒偵測器會透過 CareCore ADLs 立刻通報跌倒事件。', next: 'n5' },
          { en: 'Let me walk you through how the two sensors work together.', zh: '讓我帶你了解這兩款感測器怎麼搭配使用。', next: 'n5' },
        ],
      },
      {
        id: 'n4-rep',
        theyEn: 'I asked how the two sensors fit together.',
        theyZh: '我問的是這兩款感測器怎麼搭配。',
        choices: [
          { en: 'Let me walk you through how the two sensors work together.', zh: '讓我帶你了解這兩款感測器怎麼搭配使用。', next: 'n5' },
          { en: 'The fall sensor handles events, and the presence sensor handles daily life.', zh: '跌倒偵測器管事件，人體存在感測器管日常。', next: 'n5' },
        ],
      },
      {
        id: 'n5',
        theyEn: "And privacy? Families always ask me if it's a camera.",
        theyZh: '那隱私呢？家屬總是問我這是不是攝影機。',
        choices: [
          { en: 'Each sensor processes everything on the device and only sends event and status data. No raw images leave the device.', zh: '每款感測器都在裝置上處理所有資料，只送出事件與狀態資料。沒有任何原始影像會離開裝置。', next: 'n6' },
          { en: 'That is an important question. What do families worry about most?', zh: '這是很重要的問題。家屬最擔心什麼？', next: 'n5-w' },
          { en: 'With the fall sensor, nobody has to wear anything or press a button. And no raw images leave either device.', zh: '跌倒偵測器不需要有人穿戴或按按鈕。而且兩款都不會把原始影像送出裝置。', next: 'n6' },
          { en: 'Sorry, could you say that again?', zh: '不好意思，可以再說一次嗎？', next: 'n5-rep' },
        ],
      },
      {
        id: 'n5-w',
        theyEn: 'That someone is watching the residents. Dignity matters a lot to them.',
        theyZh: '擔心有人在看著住民。尊嚴對他們來說很重要。',
        choices: [
          { en: 'Each sensor processes everything on the device and only sends event and status data. No raw images leave the device.', zh: '每款感測器都在裝置上處理所有資料，只送出事件與狀態資料。沒有任何原始影像會離開裝置。', next: 'n6' },
          { en: 'With the fall sensor, nobody has to wear anything or press a button. And no raw images leave either device.', zh: '跌倒偵測器不需要有人穿戴或按按鈕。而且兩款都不會把原始影像送出裝置。', next: 'n6' },
        ],
      },
      {
        id: 'n5-rep',
        theyEn: "I asked about privacy. Families ask me if it's a camera.",
        theyZh: '我問的是隱私。家屬問我這是不是攝影機。',
        choices: [
          { en: 'Each sensor processes everything on the device and only sends event and status data. No raw images leave the device.', zh: '每款感測器都在裝置上處理所有資料，只送出事件與狀態資料。沒有任何原始影像會離開裝置。', next: 'n6' },
          { en: 'Everything is processed on the device, and no raw images leave it.', zh: '所有資料都在裝置上處理，沒有原始影像會離開裝置。', next: 'n6' },
        ],
      },
      {
        id: 'n6',
        theyEn: 'That helps. Can it connect to our nurse-call system?',
        theyZh: '這很有幫助。它能接上我們的護理呼叫系統嗎？',
        choices: [
          { en: "We offer an API, but I'd rather not guess about your system. Let me ask our engineering team.", zh: '我們有提供 API，但關於你們的系統我不想亂猜。我去請教工程團隊。', next: 'n7' },
          { en: 'What nurse-call system do you use? That helps me ask the right question.', zh: '你們用哪一套護理呼叫系統？這樣我才能問對問題。', next: 'n6-sys' },
          { en: "I'll confirm that and reply in writing by Friday.", zh: '我會確認這件事，並在週五前用書面回覆你。', next: 'n7' },
        ],
      },
      {
        id: 'n6-sys',
        theyEn: "It's a local vendor's system. I'll email you the details after the call.",
        theyZh: '是本地廠商的系統。會後我 email 細節給你。',
        choices: [
          { en: 'Thanks. I will ask our engineering team and reply by Friday.', zh: '謝謝。我會請教工程團隊，週五前回覆。', next: 'n7' },
          { en: 'Great. That will help me a lot.', zh: '太好了。那對我幫助很大。', next: 'n7' },
        ],
      },
      {
        id: 'n7',
        theyEn: "Fair enough. Now the big one: we'd like to be your exclusive distributor for Australia and New Zealand.",
        theyZh: '可以。接著是重頭戲：我們想成為你們在澳洲和紐西蘭的獨家經銷商。',
        choices: [
          { en: 'Thank you. Let me be clear about what I can confirm today: exclusivity is a decision for our management.', zh: '謝謝。讓我說清楚今天能確認的：獨家代理要由我們管理層決定。', next: 'n8' },
          { en: 'Let me understand your plan first. Could you share your sales forecast for the first year?', zh: '讓我先了解你們的計畫。可以分享你們第一年的銷售預估嗎？', next: 'n7-fc' },
          { en: 'How many units are you thinking of for the first order?', zh: '第一張訂單你們大概想訂多少台？', next: 'n7-first' },
        ],
      },
      {
        id: 'n7-fc',
        theyEn: 'About 300 units in the first year, across both products. What about price tiers and the MOQ?',
        theyZh: '第一年大約 300 台，兩款加起來。那價格級距和 MOQ 呢？',
        choices: pricePassChoices,
      },
      {
        id: 'n7-first',
        theyEn: 'Probably 50 of each to start, and more once our pilots go well. About 300 in the first year. What about price tiers and the MOQ?',
        theyZh: '大概每款 50 台起步，試點順利再增加。第一年大約 300 台。那價格級距和 MOQ 呢？',
        choices: pricePassChoices,
      },
      {
        id: 'n8',
        theyEn: 'I understand. What about price tiers and the MOQ?',
        theyZh: '我了解。那價格級距和 MOQ 呢？',
        choices: [
          { en: 'Pricing depends on quantity. Could you share your sales forecast for the first year?', zh: '價格要看數量。可以分享你們第一年的銷售預估嗎？', next: 'n8-got' },
          { en: "I'll put the pricing details in a formal quotation.", zh: '我會把價格細節放進正式報價單。', next: 'n9' },
          { en: 'Let me discuss this with my management and come back to you.', zh: '讓我跟管理層討論，再回覆你。', next: 'n9' },
        ],
      },
      {
        id: 'n8-got',
        theyEn: 'About 300 units in the first year, across both products.',
        theyZh: '第一年大約 300 台，兩款加起來。',
        choices: [
          { en: "Here's what I'm hearing from you so far: about 300 units. I'll put the pricing in a formal quotation.", zh: '我目前聽到的是：大約 300 台。我會把價格寫進正式報價單。', next: 'n9' },
          { en: 'That helps a lot. Let me discuss this with my management and come back to you.', zh: '這很有幫助。讓我跟管理層討論，再回覆你。', next: 'n9' },
        ],
      },
      {
        id: 'n9',
        theyEn: 'Good. Could we also have samples? And could you put our brand on them?',
        theyZh: '好。我們也可以拿到樣品嗎？還有你們能不能放我們的品牌？',
        choices: [
          { en: 'Yes, we can arrange samples, and we offer OEM, ODM, and private label.', zh: '可以，我們能安排樣品，也有 OEM、ODM 和私牌。', next: 'n10' },
          { en: 'How many samples would you like to test?', zh: '你們想測試幾台樣品？', next: 'n9-qty' },
          { en: "We can arrange samples. For branding, I'll need to understand your requirements first.", zh: '我們可以安排樣品。品牌的部分，我需要先了解你們的需求。', next: 'n10' },
          { en: 'Sorry, which part? Samples or branding?', zh: '不好意思，是哪一部分？樣品還是品牌？', next: 'n9-rep' },
        ],
      },
      {
        id: 'n9-qty',
        theyEn: "Five of each. And yes, we'd like our brand on them.",
        theyZh: '每款五台。而且對，我們想放自己的品牌。',
        choices: [
          { en: 'Understood. We offer OEM, ODM, and private label.', zh: '了解。我們有 OEM、ODM 和私牌。', next: 'n10' },
          { en: 'Please send your shipping address and branding requirements.', zh: '請寄你們的收件地址和品牌需求給我。', next: 'n10' },
        ],
      },
      {
        id: 'n9-rep',
        theyEn: 'Both, sorry. Samples, and our brand on them.',
        theyZh: '兩個都是，抱歉。樣品，還有放我們的品牌。',
        choices: [
          { en: 'Yes, we can arrange samples, and we offer OEM, ODM, and private label.', zh: '可以，我們能安排樣品，也有 OEM、ODM 和私牌。', next: 'n10' },
          { en: 'We can arrange samples. For branding, I need your requirements first.', zh: '我們可以安排樣品。品牌的部分，我需要先了解你們的需求。', next: 'n10' },
        ],
      },
      {
        id: 'n10',
        theyEn: 'Will do. What about certifications for Australia?',
        theyZh: '沒問題。那澳洲的認證呢？',
        choices: [
          { en: 'Which certifications do you need for your market?', zh: '你們的市場需要哪些認證？', next: 'n10-w' },
          { en: "I'll confirm the details with our team and reply in writing.", zh: '我會跟團隊確認細節，並以書面回覆。', next: 'n11' },
          { en: "I don't want to guess, so please send me the requirements.", zh: '我不想亂猜，所以請把需求寄給我。', next: 'n11' },
        ],
      },
      {
        id: 'n10-w',
        theyEn: "I'll send you the list after the call.",
        theyZh: '會後我把清單寄給你。',
        choices: [
          { en: "Thanks. I'll confirm the details with our team and reply in writing.", zh: '謝謝。我會跟團隊確認細節，並以書面回覆。', next: 'n11' },
          { en: 'Please do. That will help me a lot.', zh: '麻煩你。那對我幫助很大。', next: 'n11' },
        ],
      },
      {
        id: 'n11',
        theyEn: "I think we've covered a lot. How should we wrap up?",
        theyZh: '我想我們談了很多。要怎麼收尾？',
        choices: [
          { en: "Let me quickly go over the action items. I'll send the meeting notes tomorrow, and the datasheet by Friday.", zh: '讓我快速整理待辦事項。我明天寄會議紀錄，週五前寄資料表。', next: 'n12' },
          { en: "Is there anything else you'd like to add?", zh: '你還有什麼想補充的嗎？', next: 'n11-add' },
          { en: 'Shall we set up a follow-up call next week? What time works best for you? Melbourne is a few hours ahead of Taipei.', zh: '我們下週再約一次電話好嗎？你什麼時間最方便？墨爾本比台北早幾個小時。', next: 'n11-fu' },
        ],
      },
      {
        id: 'n11-add',
        theyEn: "Just the samples. I'll send the shipping address today.",
        theyZh: '只有樣品的部分。我今天會寄收件地址。',
        choices: [
          { en: 'Thank you. Let me quickly go over the action items.', zh: '謝謝。讓我快速整理一下待辦事項。', next: 'n12' },
          { en: "Great. I'll note that.", zh: '太好了。我會記下來。', next: 'n12' },
        ],
      },
      {
        id: 'n11-fu',
        theyEn: 'How about next Wednesday at 4 pm my time?',
        theyZh: '下週三我這邊下午 4 點如何？',
        choices: [
          { en: "That's early afternoon for me, so it works.", zh: '那對我是下午早一點的時間，可以。', next: 'n12' },
          { en: 'Could we do Thursday instead? I need more time for the answers.', zh: '改成週四可以嗎？我需要多一點時間準備答覆。', next: 'n12' },
        ],
      },
      {
        id: 'n12',
        theyEn: "Good. I'll send my forecast, the address and the certification list. And you'll send the meeting notes?",
        theyZh: '好。我會寄我的銷售預估、地址和認證清單。你會寄會議紀錄嗎？',
        choices: [
          { en: "Yes, I'll send you the meeting notes by tomorrow, with a calendar invite.", zh: '會，我明天前寄會議紀錄給你，並附上行事曆邀請。', next: 'n13' },
          { en: 'Yes. And I will list who is responsible for each action item.', zh: '會。我也會列出每個待辦事項的負責人。', next: 'n13' },
        ],
      },
      {
        id: 'n13',
        theyEn: 'Thanks, Queeni. This was very productive.',
        theyZh: '謝謝你，Queeni。今天很有成果。',
        choices: [
          { en: "I really appreciate your time. Let's stay in close touch.", zh: '真的很謝謝你的時間。我們保持密切聯絡。', next: null },
          { en: 'Thank you, Daniel. Talk next week!', zh: '謝謝你，Daniel。下週再聊！', next: null },
        ],
      },
    ],
  },
  freeTalk: {
    prompt: '用英文口述一封會議紀錄：感謝 Daniel 今天的會議、說出討論了什麼、說明你這邊與他那邊各自要做什麼並給日期、最後提到下次會議時間。講 60 秒。',
    hints: ['Thank you for the call today. We discussed ___.', 'From my side, I will ___ by ___.', 'From your side, could you please send ___? Our next call is on ___.'],
    seconds: 60,
  },
  youtube: {
    label: '想多聽一點：完整的商務電話會議',
    url: 'https://www.youtube.com/results?search_query=business+english+conference+call+full+example',
  },
}
