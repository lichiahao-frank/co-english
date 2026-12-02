import type { Day } from '../types'

export const day40: Day = {
  day: 40,
  title: '客戶問產品細節',
  scene: '與 Daniel 的 con-call：技術問題時間',
  emoji: '🔧',
  goal: '被問到寵物、Wi-Fi、警報方式、系統串接時，能答的照事實回答，不能答的老實說要確認。',
  phrases: [
    { id: 'd40-1', en: 'It can tell people apart from cats and dogs.', zh: '它分得出人和貓狗。', note: '這是 Human Presence Sensor 的特色，客戶問「貓狗會不會誤報」就用這句。不要說成「保證不會誤報」——官網寫的是分得出人跟貓狗、誤報率低於 3%，不是零。注意：跌倒偵測器不要套用這句。' },
    { id: 'd40-2', en: 'It covers up to 6 meters, depending on the installation.', zh: '依安裝條件，最遠可以涵蓋 6 公尺。', note: '這是 Fall & Posture Sensor 的偵測範圍。一定要帶 depending on the installation，不要只說 6 公尺。' },
    { id: 'd40-3', en: 'Alerts go out through the CareCore ADLs platform.', zh: '警報會透過 CareCore ADLs 平台發出。', note: 'CareCore ADLs 是我們的平台，兩款產品共用。客戶問「怎麼通知」，先講平台，再講可以設定的通知。' },
    { id: 'd40-4', en: 'We offer an API, so you can connect other systems.', zh: '我們有提供 API，所以可以串接其他系統。', note: 'API 就是讓兩個系統互相串接的介面。客戶問能不能接他們的系統，先答「有 API」，細節再說要確認。' },
    { id: 'd40-5', en: "I'd rather not guess. Let me ask our engineering team.", zh: '我不想亂猜。我去請教工程團隊。', note: '不知道就老實說，比亂答好太多。客戶通常會欣賞誠實的業務。說完記得約一個回覆的時間。' },
  ],
  dialogue: {
    title: 'Daniel 的技術問題：寵物、Wi-Fi、警報、串接',
    lines: [
      { who: 'them', en: "Queeni, I have a few technical questions. Many residents' families have cats or dogs. Will the Human Presence Sensor mistake them for people?", zh: 'Queeni，我有幾個技術問題。很多住民的家人養貓狗。人體存在感測器會把牠們當成人嗎？' },
      { who: 'you', en: 'It can tell people apart from cats and dogs.', zh: '它分得出人和貓狗。' },
      { who: 'them', en: 'Good to hear. How accurate is it?', zh: '很好。準確度如何？' },
      { who: 'you', en: 'The false alarm rate is below 3 percent. And it detects a person in the room within one second.', zh: '誤報率低於 3%。而且偵測到房間有人只要 1 秒內。' },
      { who: 'them', en: 'Nice. Now, Wi-Fi. Some of our sites have patchy Wi-Fi. How do the sensors connect?', zh: '不錯。接著是 Wi-Fi。我們有些據點的 Wi-Fi 訊號不穩。感測器怎麼連線？' },
      { who: 'you', en: 'The fall sensor connects over Wi-Fi and runs on USB Type-C power. It is mounted on the wall.', zh: '跌倒偵測器用 Wi-Fi 連線，由 USB Type-C 供電，裝在牆上。' },
      { who: 'them', en: 'And the presence sensor?', zh: '那人體存在感測器呢？' },
      { who: 'you', en: "I'll confirm the connection details for that one with our team, so I don't give you the wrong answer.", zh: '那一款的連線細節我會跟團隊確認，才不會給你錯的答案。' },
      { who: 'them', en: 'Fair enough. Next, how are staff notified when something happens?', zh: '可以。接下來，發生事情時員工怎麼收到通知？' },
      { who: 'you', en: 'Alerts go out through the CareCore ADLs platform. You can set up notifications, and a fall event can also send an email.', zh: '警報會透過 CareCore ADLs 平台發出。你可以設定通知方式，跌倒事件也可以寄 email。' },
      { who: 'them', en: 'What about the presence sensor?', zh: '人體存在感測器呢？' },
      { who: 'you', en: 'You can set an inactivity alert, for when there has been no activity for too long.', zh: '你可以設定「太久沒活動」的警報。' },
      { who: 'them', en: 'Good. Can we connect all this to our own system? We use a local nurse-call platform.', zh: '很好。我們可以把這些接到自己的系統嗎？我們用的是本地的護理呼叫平台。' },
      { who: 'you', en: 'We offer an API, so you can connect other systems.', zh: '我們有提供 API，所以可以串接其他系統。' },
      { who: 'them', en: 'But will it work with our nurse-call system specifically?', zh: '但是它能不能接上我們那套護理呼叫系統？' },
      { who: 'you', en: "I don't know yet. I'd rather not guess. Let me ask our engineering team.", zh: '我目前還不知道。我不想亂猜。我去請教工程團隊。' },
      { who: 'them', en: 'Understood. One more: how far can the fall sensor detect? Resident rooms vary a lot.', zh: '了解。最後一題：跌倒偵測器可以偵測多遠？住民房間的大小差很多。' },
      { who: 'you', en: 'It covers up to 6 meters, depending on the installation.', zh: '依安裝條件，最遠可以涵蓋 6 公尺。' },
      { who: 'them', en: 'Does that include large rooms?', zh: '那包含大房間嗎？' },
      { who: 'you', en: 'That depends on the installation, so could you tell me your typical room size? Then I can check the best setup.', zh: '那要看安裝方式。可以告訴我你們一般的房間大小嗎？我再確認最佳的安裝方式。' },
      { who: 'them', en: 'Most are about 4 by 5 meters, and some are larger.', zh: '大部分大約是 4 乘 5 公尺，有些更大。' },
      { who: 'you', en: "Thanks. I'll include that when I ask our engineers.", zh: '謝謝。我問工程師的時候會把這個一起帶上。' },
      { who: 'them', en: 'Could you put the answers in writing?', zh: '可以用書面把答案寄給我嗎？' },
      { who: 'you', en: "Of course. I'll send the datasheet and the answers by Friday.", zh: '當然。我週五前會寄資料表和答覆給你。' },
      { who: 'them', en: "Perfect. That's very helpful, Queeni.", zh: '太好了。Queeni，這很有幫助。' },
    ],
  },
  quiz: [
    {
      q: '哪一款感測器分得出人和寵物？',
      options: ['兩款都分不出來', 'Fall & Posture Sensor（跌倒偵測器）', 'Human Presence Sensor（人體存在感測器）'],
      answer: 2,
    },
    {
      q: '跌倒偵測器怎麼連線與供電？',
      options: ['靠電池，不用接線', 'Wi-Fi 連線，USB Type-C 供電', '一定要接網路線'],
      answer: 1,
    },
    {
      q: 'Queeni 當場沒有回答（要去確認）的是哪個問題？',
      options: ['能不能接上 Daniel 的護理呼叫系統，以及人體存在感測器的連線細節', '跌倒事件會不會寄 email', '能不能分辨貓狗'],
      answer: 0,
    },
    {
      q: 'Queeni 答應 Daniel 什麼？',
      options: ['今天就報價', '下週把樣品送到墨爾本', '週五前寄資料表與工程團隊的答覆'],
      answer: 2,
    },
  ],
  roleplay: {
    intro: '產品介紹之後，Daniel 開始問技術問題。能答的，照你學過的產品事實回答；不能確定的，老實說你會確認後回覆。不亂猜，是業務最重要的專業。',
    start: 'n1',
    outro: '你把能答的答清楚，不確定的明確約了回覆時間。客戶要的是可靠，不是什麼都答得出來。',
    nodes: [
      {
        id: 'n1',
        theyEn: "Queeni, I have a few technical questions. Many residents' families have cats or dogs. Will that cause false alarms?",
        theyZh: 'Queeni，我有幾個技術問題。很多住民的家人養貓狗。這樣會造成誤報嗎？',
        choices: [
          { en: 'It can tell the difference between people and pets.', zh: '它分得出人跟寵物。', next: 'n2' },
          { en: 'Which sensor do you mean, the fall sensor or the presence sensor?', zh: '你是指哪一款？跌倒偵測器還是人體存在感測器？', next: 'n1-which' },
          { en: "Sorry, you're breaking up. Did you say pets?", zh: '不好意思，你的聲音斷斷續續。你剛說的是寵物嗎？', next: 'n1-conf' },
          { en: 'The Human Presence Sensor has a false alarm rate below 3 percent.', zh: '人體存在感測器的誤報率低於 3%。', next: 'n2-rate' },
        ],
      },
      {
        id: 'n1-which',
        theyEn: "The presence sensor. We want to know if someone is in the room, but we don't want the dog to count.",
        theyZh: '人體存在感測器。我們想知道房間裡有沒有人，但不希望把狗算進去。',
        choices: [
          { en: 'It can tell the difference between people and pets.', zh: '它分得出人跟寵物。', next: 'n2' },
          { en: 'The false alarm rate is below 3 percent, and it detects a person within one second.', zh: '誤報率低於 3%，而且 1 秒內就偵測得到有人。', next: 'n2-rate' },
        ],
      },
      {
        id: 'n1-conf',
        theyEn: "Yes, pets. Cats and dogs. Many families bring them to visit.",
        theyZh: '對，寵物。貓和狗。很多家人會帶牠們來探望。',
        choices: [
          { en: 'Got it. It can tell the difference between people and pets.', zh: '了解。它分得出人跟寵物。', next: 'n2' },
          { en: 'Got it. The Human Presence Sensor has a false alarm rate below 3 percent.', zh: '了解。人體存在感測器的誤報率低於 3%。', next: 'n2-rate' },
        ],
      },
      {
        id: 'n2-rate',
        theyEn: 'Below 3 percent is impressive. Does it separate pets from people too?',
        theyZh: '低於 3% 很厲害。它也分得出寵物跟人嗎？',
        choices: [
          { en: 'Yes. It can tell the difference between people and pets.', zh: '可以。它分得出人跟寵物。', next: 'n2' },
          { en: 'Yes, and it only sends detection results, no raw images.', zh: '可以，而且它只送出偵測結果，不送原始影像。', next: 'n2' },
        ],
      },
      {
        id: 'n2',
        theyEn: 'Great, that is what I hoped. Next, Wi-Fi. Some of our sites have patchy Wi-Fi. How do the sensors connect?',
        theyZh: '很好，這正是我希望的。接著是 Wi-Fi。我們有些據點的 Wi-Fi 訊號不穩。感測器怎麼連線？',
        choices: [
          { en: 'The fall sensor connects over Wi-Fi and runs on USB Type-C power.', zh: '跌倒偵測器用 Wi-Fi 連線，由 USB Type-C 供電。', next: 'n3' },
          { en: "I'm not sure about the presence sensor's connection. Let me confirm with our engineering team.", zh: '人體存在感測器的連線方式我不確定。我跟工程團隊確認一下。', next: 'n2-check' },
          { en: 'Could you tell me more about the Wi-Fi at your sites?', zh: '可以多告訴我你們據點的 Wi-Fi 狀況嗎？', next: 'n2-ask' },
        ],
      },
      {
        id: 'n2-check',
        theyEn: "Please do. I'd like to know for both sensors.",
        theyZh: '請確認。兩款我都想知道。',
        choices: [
          { en: "Of course. I'll put it on my list.", zh: '當然。我會記在待辦清單上。', next: 'n3' },
          { en: "I'll send you the details with the datasheet.", zh: '我會連同資料表把細節寄給你。', next: 'n3' },
        ],
      },
      {
        id: 'n2-ask',
        theyEn: 'Mostly fine, but older buildings have dead spots.',
        theyZh: '大部分沒問題，但比較舊的建築有訊號死角。',
        choices: [
          { en: 'The fall sensor uses Wi-Fi, so I will ask our engineers about dead spots.', zh: '跌倒偵測器用 Wi-Fi，所以我會請教工程師訊號死角的問題。', next: 'n3' },
          { en: "I'll check the exact requirements and send them to you.", zh: '我會確認確切的需求再寄給你。', next: 'n3' },
        ],
      },
      {
        id: 'n3',
        theyEn: 'Okay. How are staff notified when something happens?',
        theyZh: '好。發生事情時，員工怎麼收到通知？',
        choices: [
          { en: 'Alerts go out through the CareCore ADLs platform. You can set up notifications, and a fall can send an email.', zh: '警報會透過 CareCore ADLs 平台發出。你可以設定通知，跌倒事件也可以寄 email。', next: 'n4' },
          { en: 'For the presence sensor, you can set an inactivity alert for when there has been no activity for too long.', zh: '人體存在感測器可以設定「太久沒活動」的警報。', next: 'n4' },
          { en: 'Do you prefer email, or something else for your staff?', zh: '你們的員工比較喜歡 email，還是別的方式？', next: 'n3-pref' },
          { en: 'Sorry, could you repeat the question?', zh: '不好意思，可以再說一次問題嗎？', next: 'n3-rep' },
        ],
      },
      {
        id: 'n3-pref',
        theyEn: 'Email is a start, but my customers will want alerts inside their own system.',
        theyZh: 'email 是個開始，但我的客戶會想把警報放進他們自己的系統裡。',
        choices: [
          { en: 'Alerts go out through the CareCore ADLs platform, and falls can also send an email.', zh: '警報會透過 CareCore ADLs 平台發出，跌倒事件也可以寄 email。', next: 'n4' },
          { en: 'For daily life, the presence sensor has an inactivity alert.', zh: '日常方面，人體存在感測器有「太久沒活動」的警報。', next: 'n4' },
        ],
      },
      {
        id: 'n3-rep',
        theyEn: 'I asked how staff are notified. Is it an alert, an email, something else?',
        theyZh: '我問的是員工怎麼收到通知。是警報、email，還是別的方式？',
        choices: [
          { en: 'Alerts go out through the CareCore ADLs platform. You can set up notifications.', zh: '警報會透過 CareCore ADLs 平台發出。你可以設定通知。', next: 'n4' },
          { en: 'Falls can send an email, and the presence sensor has an inactivity alert.', zh: '跌倒事件可以寄 email，人體存在感測器有「太久沒活動」的警報。', next: 'n4' },
        ],
      },
      {
        id: 'n4',
        theyEn: 'Good. Can we connect this to our own platform? We use a local nurse-call system.',
        theyZh: '很好。我們可以接到自己的平台嗎？我們用的是本地的護理呼叫系統。',
        choices: [
          { en: 'We offer an API, so you can connect other systems.', zh: '我們有提供 API，所以可以串接其他系統。', next: 'n5-api' },
          { en: "I'd rather not guess. Let me ask our engineering team.", zh: '我不想亂猜。我去請教工程團隊。', next: 'n5-eng' },
          { en: 'What nurse-call system do you use? That helps me ask the right question.', zh: '你們用哪一套護理呼叫系統？這樣我才能問對問題。', next: 'n5-sys' },
        ],
      },
      {
        id: 'n5-api',
        theyEn: 'Great. Will it work with my nurse-call system specifically?',
        theyZh: '太好了。那它能接上我那套護理呼叫系統嗎？',
        choices: [
          { en: "I don't know yet. I'd rather not guess. Let me ask our engineering team.", zh: '我目前還不知道。我不想亂猜。我去請教工程團隊。', next: 'n6' },
          { en: 'Could you send me the system details? I will ask our engineers.', zh: '可以把系統的資料寄給我嗎？我會請教工程師。', next: 'n6' },
        ],
      },
      {
        id: 'n5-eng',
        theyEn: "Fair enough. I'd rather have a right answer than a quick one.",
        theyZh: '可以。我寧可要正確的答案，也不要快速的答案。',
        choices: [
          { en: "Thank you. I'll reply by Friday.", zh: '謝謝。我會在週五前回覆。', next: 'n6' },
          { en: 'Please send me the system name, so I can ask the right question.', zh: '請把系統名稱寄給我，這樣我才能問對問題。', next: 'n6' },
        ],
      },
      {
        id: 'n5-sys',
        theyEn: "It's from a local vendor. I'll email you the details after the call.",
        theyZh: '是本地廠商的。會後我 email 細節給你。',
        choices: [
          { en: "Thanks. I'll ask our engineering team and reply by Friday.", zh: '謝謝。我會請教工程團隊，週五前回覆。', next: 'n6' },
          { en: 'Great. That will help me a lot.', zh: '太好了。那對我幫助很大。', next: 'n6' },
        ],
      },
      {
        id: 'n6',
        theyEn: 'Last question: how far can the fall sensor detect? Resident rooms vary a lot.',
        theyZh: '最後一題：跌倒偵測器可以偵測多遠？住民房間的大小差很多。',
        choices: [
          { en: 'It covers up to 6 meters, depending on the installation.', zh: '依安裝條件，最遠可以涵蓋 6 公尺。', next: 'n7' },
          { en: "Could you tell me your typical room size? Then I'll check the best setup.", zh: '可以告訴我你們一般的房間大小嗎？我再確認最佳的安裝方式。', next: 'n6-size' },
          { en: 'Sorry, could you say that again? The line cut out.', zh: '不好意思，可以再說一次嗎？剛剛斷線了。', next: 'n6-rep' },
        ],
      },
      {
        id: 'n6-rep',
        theyEn: 'I asked how far the fall sensor can detect. Our rooms vary in size.',
        theyZh: '我問的是跌倒偵測器可以偵測多遠。我們的房間大小不一。',
        choices: [
          { en: 'It covers up to 6 meters, depending on the installation.', zh: '依安裝條件，最遠可以涵蓋 6 公尺。', next: 'n7' },
          { en: "Could you tell me your typical room size? Then I'll check the best setup.", zh: '可以告訴我你們一般的房間大小嗎？我再確認最佳的安裝方式。', next: 'n6-size' },
        ],
      },
      {
        id: 'n6-size',
        theyEn: 'Most are about 4 by 5 meters, and some are larger.',
        theyZh: '大部分大約是 4 乘 5 公尺，有些更大。',
        choices: [
          { en: "It covers up to 6 meters under specified installation conditions. I'll confirm the setup for your rooms.", zh: '在指定的安裝條件下最遠 6 公尺。我會確認適合你們房間的安裝方式。', next: 'n7' },
        ],
      },
      {
        id: 'n7',
        theyEn: 'Great. Could you put all the answers in writing?',
        theyZh: '很好。可以把所有答案用書面寄給我嗎？',
        choices: [
          { en: "Yes. I'll send the datasheet and the answers by Friday.", zh: '好。我週五前寄資料表和答覆給你。', next: null },
          { en: "Of course. I'll email you everything this week.", zh: '當然。我這週會把所有資料 email 給你。', next: null },
        ],
      },
    ],
  },
  freeTalk: {
    prompt: '假裝客戶問你：「會不會把貓狗當成人？」「怎麼連線？」「能不能接我們的系統？」用 30 秒回答前兩題，第三題誠實說你要先確認，並約一個回覆時間。',
    hints: ['It can tell the difference between ___.', 'The fall sensor connects over ___.', "I'd rather not guess. Let me ask ___ and reply by ___."],
  },
  youtube: {
    label: '想多聽一點：回答客戶的技術問題',
    url: 'https://www.youtube.com/results?search_query=business+english+answering+technical+questions+from+customers',
  },
}
