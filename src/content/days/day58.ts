import type { Day, RoleplayChoice } from '../types'

const c8: RoleplayChoice[] = [
  { en: 'Please tell them we are sorry, and that we are looking into it carefully.', zh: '請告訴他們我們很抱歉，而且我們正在仔細查看。', next: 'n9a' },
  { en: "Please tell them an engineer will contact you soon. I'll keep you updated.", zh: '請告訴他們工程師很快會聯絡你。我會隨時讓你知道進度。', next: 'n9b' },
  { en: 'I can join a short call with the facility manager if that helps.', zh: '如果有幫助，我可以跟機構經理開一個簡短的電話。', next: 'n9c' },
]

const c7: RoleplayChoice[] = [
  { en: "I'll check with Kevin and email you some times by tomorrow.", zh: '我會問 Kevin，明天前用 email 寄幾個時段給你。', next: 'n8a' },
  { en: 'Could you tell me which times are good for you and your technician?', zh: '可以告訴我你和你的技師哪些時間方便嗎？', next: 'n8b' },
  { en: 'I can ask for a video call this week. Is that okay?', zh: '我可以爭取這週開視訊。這樣可以嗎？', next: 'n8c' },
]

const c6: RoleplayChoice[] = [
  { en: 'I cannot say the cause yet. I would like to arrange a call with our engineer.', zh: '我現在還不能說原因是什麼。我想安排一通跟我們工程師的電話。', next: 'n7a' },
  { en: "I don't want to guess. Let me collect the information first, then our engineer will look at it carefully.", zh: '我不想亂猜。讓我先蒐集資訊，再請我們的工程師仔細查看。', next: 'n7b' },
  { en: 'I understand your worry. We take this seriously, and we will look into it carefully.', zh: '我了解你的擔心。我們很重視這件事，也會仔細查看。', next: 'n7c' },
]

const c5: RoleplayChoice[] = [
  { en: 'Could you ask your technician to check the Wi-Fi status in those rooms?', zh: '可以請你的技師檢查那些房間的 Wi-Fi 狀態嗎？', next: 'n6a' },
  { en: 'Was the Wi-Fi working normally in those rooms at that time? It helps us see the whole picture.', zh: '那些房間在那個時間 Wi-Fi 正常嗎？這能幫我們了解整體情況。', next: 'n6b' },
  { en: "Were there any changes in those rooms recently? I'm just collecting information.", zh: '那些房間最近有什麼變動嗎？我只是在蒐集資訊。', next: 'n6c' },
]

const c4: RoleplayChoice[] = [
  { en: 'Do you remember when it happened?', zh: '你記得是什麼時候發生的嗎？', next: 'n5a' },
  { en: 'Could you send me the date and time of each alert from the platform?', zh: '可以把平台上每一次警報的日期和時間寄給我嗎？', next: 'n5b' },
  { en: 'Was it at the same time each day, or at different times?', zh: '是每天同一個時間，還是不同的時間？', next: 'n5c' },
]

const c3: RoleplayChoice[] = [
  { en: 'Could you tell me where the sensor is mounted?', zh: '可以告訴我感測器裝在哪裡嗎？', next: 'n4a' },
  { en: 'Could you send me a photo of the installation? A photo of the wall is fine.', zh: '可以寄一張安裝位置的照片給我嗎？拍牆面就可以了。', next: 'n4b' },
  { en: "Who did the installation? I'd like to understand the setup.", zh: '是誰負責安裝的？我想了解一下現場的設置。', next: 'n4c' },
]

const c2: RoleplayChoice[] = [
  { en: 'Which sensor was it, the fall sensor or the presence sensor?', zh: '是哪一個感測器，跌倒偵測器還是人體存在感測器？', next: 'n3a' },
  { en: 'Which rooms were affected? Was it one room or several?', zh: '哪些房間受影響？是一間還是好幾間？', next: 'n3b' },
  { en: 'Could you tell me what the nurses saw on the platform?', zh: '可以告訴我護理師在平台上看到什麼嗎？', next: 'n3c' },
]

const c1: RoleplayChoice[] = [
  { en: "I'm sorry to hear that. Thank you for telling me.", zh: '很遺憾聽到這件事。謝謝你告訴我。', next: 'n2a' },
  { en: 'I understand this is not what you expected. I want to help you find out what happened.', zh: '我了解這不是你期待的。我想幫你找出發生了什麼事。', next: 'n2b' },
  { en: "Thank you for calling me right away. Let's go through it step by step.", zh: '謝謝你馬上打給我。我們一步一步來看。', next: 'n2c' },
]

const bye: RoleplayChoice[] = [
  { en: 'Thank you for telling me so quickly, Daniel. We want this pilot to go well.', zh: '謝謝你這麼快告訴我，Daniel。我們希望這個試點順利進行。', next: null },
  { en: 'I will be in touch tomorrow. Thank you for your patience.', zh: '我明天會聯絡你。謝謝你的耐心。', next: null },
  { en: 'Thank you, Daniel. Talk to you very soon.', zh: '謝謝你，Daniel。很快再聯絡。', next: null },
]

export const day58: Day = {
  day: 58,
  title: '試點出問題：客戶反映狀況',
  scene: '視訊電話，Daniel 說試點機構有幾次警報不如預期',
  emoji: '🛠️',
  goal: '客人反映問題時，先道歉與同理，蒐集安裝位置、Wi-Fi、時間等資訊，再安排工程師通話。',
  phrases: [
    { id: 'd58-1', en: "I'm sorry to hear that. Thank you for telling me.", zh: '很遺憾聽到這件事。謝謝你告訴我。', note: '客人反映問題時的第一句。先道歉並感謝他願意說，不要馬上解釋或辯護。' },
    { id: 'd58-2', en: 'I understand this is not what you expected.', zh: '我了解這不是你期待的。', note: '同理客人的感受。不說「是你的問題」，也不說「這是正常的」。' },
    { id: 'd58-3', en: 'Could you tell me where the sensor is mounted?', zh: '可以告訴我感測器裝在哪裡嗎？', note: '蒐集資訊用的問題。語氣是「幫你找答案」，不是「找你的錯」。' },
    { id: 'd58-4', en: 'Do you remember when it happened?', zh: '你記得是什麼時候發生的嗎？', note: '問時間，並確認是哪個時區。工程師查紀錄會需要日期和時間。' },
    { id: 'd58-5', en: 'I would like to arrange a call with our engineer.', zh: '我想安排一通跟我們工程師的電話。', note: '業務不用自己診斷原因。蒐集完資訊，就交給工程師，並約好時間回覆客人。' },
  ],
  dialogue: {
    title: 'Daniel 反映試點狀況',
    lines: [
      { who: 'them', en: 'Hi Queeni. Do you have a minute? I need to talk about the pilot.', zh: '嗨 Queeni。你有空嗎？我需要談談試點的事。' },
      { who: 'you', en: "Of course, Daniel. What's happening?", zh: '當然，Daniel。發生什麼事了？' },
      { who: 'them', en: 'The facility manager told me that in the last week, a few alerts were not what the nurses expected.', zh: '機構經理跟我說，過去一週有幾次警報不是護理師預期的樣子。' },
      { who: 'you', en: "I'm sorry to hear that. Thank you for telling me.", zh: '很遺憾聽到這件事。謝謝你告訴我。' },
      { who: 'them', en: 'Twice, an alert came at a time the nurses did not expect. And once, they were not sure if an alert should have come.', zh: '有兩次，警報在護理師沒預期的時間出現。還有一次，他們不確定是不是該有警報。' },
      { who: 'you', en: 'I understand this is not what you expected. I want to help you find out what happened.', zh: '我了解這不是你期待的。我想幫你找出發生了什麼事。' },
      { who: 'you', en: 'Which sensor was it, the fall sensor or the presence sensor?', zh: '是哪一個感測器，跌倒偵測器還是人體存在感測器？' },
      { who: 'them', en: 'Mostly the Fall & Posture Sensor, in two resident rooms.', zh: '主要是 Fall & Posture Sensor，在兩間住民房間。' },
      { who: 'you', en: 'Thank you. Could you tell me where the sensor is mounted in those rooms?', zh: '謝謝。可以告訴我那些房間的感測器裝在哪裡嗎？' },
      { who: 'them', en: 'On the wall near the door, I think. Our technician installed them.', zh: '我想是在門附近的牆上。是我們的技師裝的。' },
      { who: 'you', en: 'Okay, thank you. Do you remember when it happened?', zh: '好，謝謝。你記得是什麼時候發生的嗎？' },
      { who: 'them', en: 'Tuesday night, around eleven, and Thursday afternoon.', zh: '週二晚上大約十一點，還有週四下午。' },
      { who: 'you', en: 'Tuesday around eleven at night and Thursday afternoon. Is that Melbourne time?', zh: '週二晚上十一點左右，和週四下午。那是墨爾本時間嗎？' },
      { who: 'them', en: 'Yes, Melbourne time.', zh: '對，墨爾本時間。' },
      { who: 'you', en: 'Thank you. Could you ask your technician to check the Wi-Fi status in those rooms? It helps us see the whole picture.', zh: '謝謝。可以請你的技師檢查那些房間的 Wi-Fi 狀態嗎？這能幫我們了解整體情況。' },
      { who: 'them', en: 'Sure, I will ask him today.', zh: '好，我今天會請他。' },
      { who: 'you', en: 'I would like to arrange a call with our engineer, Kevin. He can look at the information with your technician.', zh: '我想安排一通跟我們工程師 Kevin 的電話。他可以跟你們的技師一起看資料。' },
      { who: 'them', en: 'That would be good. The facility manager is a little worried.', zh: '那樣很好。機構經理有一點擔心。' },
      { who: 'you', en: 'I understand. We take this seriously. I cannot say what the cause is yet, but we will look into it carefully.', zh: '我了解。我們很重視這件事。我現在還不能說原因是什麼，但我們會仔細查看。' },
      { who: 'them', en: 'Fair enough. When can we speak with the engineer?', zh: '有道理。我們什麼時候可以跟工程師談？' },
      { who: 'you', en: "I'll check Kevin's schedule and email you some times by tomorrow.", zh: '我會看 Kevin 的行程，明天前用 email 寄幾個時段給你。' },
      { who: 'them', en: 'Thank you. Please keep me posted.', zh: '謝謝。請隨時讓我知道進度。' },
      { who: 'you', en: 'I will. Thank you for telling me so quickly, Daniel. We want this pilot to go well.', zh: '我會的。謝謝你這麼快告訴我，Daniel。我們希望這個試點順利進行。' },
    ],
  },
  quiz: [
    {
      q: 'Daniel 反映了什麼狀況？',
      options: ['機器無法開機', '過去一週有幾次警報不如預期', '貨物還沒送到'],
      answer: 1,
    },
    {
      q: 'Queeni 一開始是怎麼回應的？',
      options: ['先道歉，並謝謝他告訴自己', '說是客人裝錯了', '說這是正常現象'],
      answer: 0,
    },
    {
      q: 'Queeni 向 Daniel 蒐集了哪些資訊？',
      options: ['價格和數量', '客戶的公司營收', '哪個感測器、裝在哪、發生時間，並請檢查 Wi-Fi'],
      answer: 2,
    },
    {
      q: '最後 Queeni 答應 Daniel 做什麼？',
      options: ['取消試點', '明天前寄出和工程師通話的時段', '直接退款'],
      answer: 1,
    },
  ],
  roleplay: {
    intro: 'Daniel 打來說，試點機構有幾次警報不如預期。你的任務：先道歉、同理，再蒐集資訊（哪個感測器、安裝位置、Wi-Fi、發生時間），然後安排工程師通話。你不要猜原因、不要怪客戶，也不要說「已經修好了」。',
    start: 'n1',
    outro: '處理得很穩！你先道歉與同理，再一步一步蒐集資訊，沒有亂猜原因，最後約了工程師跟進。客人遇到問題時，最需要的是知道「有人在處理」，你做到了。',
    nodes: [
      {
        id: 'n1',
        theyEn: 'Hi Queeni. I need to talk about the pilot. The facility reported that a few alerts were not what they expected.',
        theyZh: '嗨 Queeni。我需要談談試點的事。機構反映有幾次警報不是他們預期的樣子。',
        choices: c1,
      },
      {
        id: 'n2a',
        theyEn: "Thank you, I appreciate that. The nurses are a bit worried, so I wanted to call you right away.",
        theyZh: '謝謝，我很感謝。護理師有點擔心，所以我想馬上打給你。',
        choices: c2,
      },
      {
        id: 'n2b',
        theyEn: "Thanks, that means a lot. The nurses are a bit worried, so I wanted to call you right away.",
        theyZh: '謝謝，這對我意義重大。護理師有點擔心，所以我想馬上打給你。',
        choices: c2,
      },
      {
        id: 'n2c',
        theyEn: "Good idea. I have some notes from the facility manager. The nurses are a bit worried.",
        theyZh: '好主意。我有一些機構經理給的筆記。護理師有點擔心。',
        choices: c2,
      },
      {
        id: 'n3a',
        theyEn: 'Mostly the Fall & Posture Sensor.',
        theyZh: '主要是 Fall & Posture Sensor。',
        choices: c3,
      },
      {
        id: 'n3b',
        theyEn: 'Two resident rooms, as far as I know. Mostly the Fall & Posture Sensor.',
        theyZh: '據我所知是兩間住民房間。主要是 Fall & Posture Sensor。',
        choices: c3,
      },
      {
        id: 'n3c',
        theyEn: 'They saw a few alerts at unexpected times. Mostly from the Fall & Posture Sensor.',
        theyZh: '他們看到幾次警報在沒預期的時間出現。主要來自 Fall & Posture Sensor。',
        choices: c3,
      },
      {
        id: 'n4a',
        theyEn: 'On the wall near the door, I think. Our technician installed them.',
        theyZh: '我想是在門附近的牆上。是我們的技師裝的。',
        choices: c4,
      },
      {
        id: 'n4b',
        theyEn: "Sure, I'll ask the technician for photos. I believe they're on the wall near the door.",
        theyZh: '好，我會請技師拍照。我相信是裝在門附近的牆上。',
        choices: c4,
      },
      {
        id: 'n4c',
        theyEn: 'Our own technician in Melbourne. He followed the setup steps. They are on the wall near the door.',
        theyZh: '是我們在墨爾本的技師。他照著安裝步驟做。裝在門附近的牆上。',
        choices: c4,
      },
      {
        id: 'n5a',
        theyEn: 'Tuesday night, around eleven, and Thursday afternoon, Melbourne time.',
        theyZh: '週二晚上大約十一點，和週四下午，墨爾本時間。',
        choices: c5,
      },
      {
        id: 'n5b',
        theyEn: "I can do that. The platform shows them. For now, I remember Tuesday night and Thursday afternoon.",
        theyZh: '我可以做。平台上看得到。目前我記得是週二晚上和週四下午。',
        choices: c5,
      },
      {
        id: 'n5c',
        theyEn: 'Different times. Tuesday night, around eleven, and Thursday afternoon.',
        theyZh: '不同的時間。週二晚上大約十一點，和週四下午。',
        choices: c5,
      },
      {
        id: 'n6a',
        theyEn: "I'll ask him today. Honestly, I'm a bit worried too. Is the sensor faulty?",
        theyZh: '我今天會請他。老實說，我也有點擔心。是感測器有問題嗎？',
        choices: c6,
      },
      {
        id: 'n6b',
        theyEn: "I'm not sure, I'll find out. Honestly, I'm a bit worried too. Is the sensor faulty?",
        theyZh: '我不確定，我會去查。老實說，我也有點擔心。是感測器有問題嗎？',
        choices: c6,
      },
      {
        id: 'n6c',
        theyEn: "Not that I know of, but I'll check. Honestly, I'm a bit worried too. Is the sensor faulty?",
        theyZh: '據我所知沒有，但我會確認。老實說，我也有點擔心。是感測器有問題嗎？',
        choices: c6,
      },
      {
        id: 'n7a',
        theyEn: "That would be good. Thank you for not guessing. When can we speak with the engineer?",
        theyZh: '那樣很好。謝謝你沒有亂猜。我們什麼時候可以跟工程師談？',
        choices: c7,
      },
      {
        id: 'n7b',
        theyEn: "That's a sensible approach. When can we speak with the engineer?",
        theyZh: '這是個合理的做法。我們什麼時候可以跟工程師談？',
        choices: c7,
      },
      {
        id: 'n7c',
        theyEn: "Thank you, that is reassuring. When can we speak with the engineer?",
        theyZh: '謝謝你，這讓我安心。我們什麼時候可以跟工程師談？',
        choices: c7,
      },
      {
        id: 'n8a',
        theyEn: "Good, thank you. What should I tell the facility manager in the meantime?",
        theyZh: '好，謝謝。這段期間我該怎麼跟機構經理說？',
        choices: c8,
      },
      {
        id: 'n8b',
        theyEn: 'Tomorrow afternoon and Friday morning work for us. What should I tell the facility manager in the meantime?',
        theyZh: '明天下午和週五早上對我們可以。這段期間我該怎麼跟機構經理說？',
        choices: c8,
      },
      {
        id: 'n8c',
        theyEn: "A video call this week would be perfect. What should I tell the facility manager in the meantime?",
        theyZh: '這週開視訊就太好了。這段期間我該怎麼跟機構經理說？',
        choices: c8,
      },
      {
        id: 'n9a',
        theyEn: "I'll tell her exactly that. Thank you for taking this seriously, Queeni.",
        theyZh: '我會原話轉達。謝謝你認真看待這件事，Queeni。',
        choices: bye,
      },
      {
        id: 'n9b',
        theyEn: "That will reassure her. Thank you for taking this seriously, Queeni.",
        theyZh: '這會讓她安心。謝謝你認真看待這件事，Queeni。',
        choices: bye,
      },
      {
        id: 'n9c',
        theyEn: "I'll ask her. I think she'd appreciate that. Thank you for taking this seriously, Queeni.",
        theyZh: '我會問她。我想她會很感謝。謝謝你認真看待這件事，Queeni。',
        choices: bye,
      },
    ],
  },
  freeTalk: {
    prompt: '假設客人說「警報不如預期」。用 30 秒練習：先道歉、問一個資訊（位置、時間或 Wi-Fi），然後說你會安排工程師。不要猜原因。',
    hints: ["I'm sorry to hear that. Thank you for ___.", 'Could you tell me ___?', 'I would like to arrange ___.'],
  },
  youtube: {
    label: '想多聽一點：怎麼回應客戶投訴',
    url: 'https://www.youtube.com/results?search_query=handling+customer+complaint+english+phrases+business',
  },
}
