import type { Day, RoleplayChoice } from '../types'

const specChoices: RoleplayChoice[] = [
  { en: "I'll email you the datasheet this week.", zh: '我這週會 email 規格表給你。', next: null },
  { en: "Thanks, Mark. I'll get back to you after I check with our engineers.", zh: '謝謝你，Mark。我跟工程師確認後再回覆你。', next: null },
]

export const day34: Day = {
  day: 34,
  title: '人體存在感測器：跟動作感應器差在哪',
  scene: '智慧家居安裝商來電詢問',
  emoji: '🧍',
  goal: '向智慧家居客人說明人體存在感測器：靜止也偵測得到、分辨貓狗、反應速度、太久沒活動警報。',
  phrases: [
    { id: 'd34-1', en: "It can detect someone even when they're sitting still.", zh: '即使有人坐著不動，它也偵測得到。', note: '這是它最大的賣點。一般動作感應器只在人動的時候才有反應，人坐著看書就會判斷成沒人。' },
    { id: 'd34-2', en: 'A motion sensor only sees movement, but this one does not need people to move.', zh: '動作感應器只看得到動作，但這款不需要人一直動。', note: '客人拿它跟動作感應器比較時，直接用這句。注意不要批評別家產品，只講我們的差別。' },
    { id: 'd34-3', en: 'It can tell the difference between people and pets.', zh: '它分得出人跟寵物。', note: '官網寫的是分得出人跟貓狗。有養寵物的家庭很在意這點。' },
    { id: 'd34-4', en: 'It detects someone within one second, and an empty room within three seconds.', zh: '有人的話一秒內偵測到，房間沒人的話三秒內偵測到。', note: '這兩個數字（1 秒、3 秒）可以直接說。另外官網寫誤報率低於 3%，可以說 the false alarm rate is under three percent。' },
    { id: 'd34-5', en: 'You can set an alert for when there is no activity for too long.', zh: '你可以設定「太久沒有活動」的警報。', note: '這叫 inactivity alert。長輩獨居的客人特別需要。這是平台設定的，不是感測器本身的功能。' },
  ],
  dialogue: {
    title: 'Mark 問：跟我用的動作感應器差在哪',
    lines: [
      { who: 'them', en: "Hi Queeni, Mark here. I install smart home systems, and I've used regular motion sensors for years.", zh: '嗨 Queeni，我是 Mark。我是做智慧家庭安裝的，一般的動作感應器我用了好多年。' },
      { who: 'you', en: 'Hi Mark, thanks for calling. What would you like to know about the Human Presence Sensor?', zh: '嗨 Mark，謝謝你來電。你想知道人體存在感測器的什麼事？' },
      { who: 'them', en: 'Mainly, what is different from my motion sensors? My customers complain that the lights turn off when they sit still on the sofa.', zh: '主要是它跟我的動作感應器有什麼不同？我的客人抱怨坐在沙發上不動，燈就關掉了。' },
      { who: 'you', en: "That is the key difference. It can detect someone even when they're sitting still.", zh: '這正是關鍵差別。即使有人坐著不動，它也偵測得到。' },
      { who: 'them', en: 'So it does not need people to keep moving?', zh: '所以不需要人一直動？' },
      { who: 'you', en: 'Right. A motion sensor only sees movement, but this one does not need people to move.', zh: '對。動作感應器只看得到動作，但這款不需要人一直動。' },
      { who: 'them', en: 'How does it know it is a person?', zh: '它怎麼知道那是人？' },
      { who: 'you', en: 'It uses Edge AI. It processes on the device and only outputs the detection result, with no raw images.', zh: '它用 Edge AI，在裝置上處理，只輸出偵測結果，不送原始影像。' },
      { who: 'them', en: 'A lot of my customers have cats and dogs.', zh: '我很多客人都有養貓狗。' },
      { who: 'you', en: 'It can tell the difference between people and pets.', zh: '它分得出人跟寵物。' },
      { who: 'them', en: 'Nice. How fast is it? Nobody likes waiting for the lights.', zh: '不錯。反應有多快？沒人喜歡等燈亮。' },
      { who: 'you', en: 'It detects someone within one second, and an empty room within three seconds.', zh: '有人的話一秒內偵測到，房間沒人的話三秒內偵測到。' },
      { who: 'them', en: 'And what about false alarms?', zh: '那誤報呢？' },
      { who: 'you', en: 'The false alarm rate is under three percent.', zh: '誤報率低於百分之三。' },
      { who: 'them', en: 'That is good. Is it only for homes?', zh: '這很好。它只能用在家裡嗎？' },
      { who: 'you', en: 'It is for smart homes, senior living communities, and everyday safety.', zh: '它用於智慧家庭、長照住宅社區和日常安全。' },
      { who: 'them', en: 'Some of my customers are older and do not move much during the day.', zh: '我有些客人年紀比較大，白天不太動。' },
      { who: 'you', en: 'You can set an alert for when there is no activity for too long.', zh: '你可以設定「太久沒有活動」的警報。' },
      { who: 'them', en: 'Interesting. Can it count how many people are in the room?', zh: '有意思。它可以算房間裡有幾個人嗎？' },
      { who: 'you', en: "That's a good question. Let me check with our engineering team and get back to you.", zh: '這是個好問題。我會問工程團隊，再回覆你。' },
      { who: 'them', en: 'Fair enough. What about someone sleeping in bed?', zh: '好吧。那有人在床上睡覺呢？' },
      { who: 'you', en: "I'm not sure about that case, so I'll check it too instead of guessing.", zh: '這個情況我不確定，所以我也會去確認，而不是亂猜。' },
      { who: 'them', en: 'I appreciate the honesty. Could you send me the specs?', zh: '我很欣賞你的誠實。可以寄規格給我嗎？' },
      { who: 'you', en: "Sure. I'll email you the datasheet this week.", zh: '好。我這週會 email 規格表給你。' },
    ],
  },
  quiz: [
    {
      q: 'Mark 的客人抱怨什麼？',
      options: ['感應器太貴', '坐在沙發上不動，燈就關掉了', '感應器常常誤判成寵物'],
      answer: 1,
    },
    {
      q: '人體存在感測器跟一般動作感應器最大的差別是什麼？',
      options: ['價格比較低', '只能在戶外使用', '人靜止不動也偵測得到'],
      answer: 2,
    },
    {
      q: 'Queeni 說反應速度是多少？',
      options: ['有人一秒內、沒人三秒內', '有人三秒內、沒人一秒內', '有人和沒人都是五秒內'],
      answer: 0,
    },
    {
      q: 'Mark 問能不能算房間裡有幾個人，Queeni 怎麼回應？',
      options: ['說可以，最多十個人', '說不確定，會問工程團隊再回覆', '說不可以，沒有這個功能'],
      answer: 1,
    },
  ],
  roleplay: {
    intro: '智慧家居安裝商 Mark 用慣了一般的動作感應器，想知道人體存在感測器有什麼不一樣。能答的照事實說（靜止也偵測得到、分辨貓狗、1 秒和 3 秒、誤報率低於 3%、太久沒活動警報），不確定的就說確認後回覆。',
    start: 'n1',
    outro: '你用客人聽得懂的方式說清楚了差別：不用人一直動、分得出貓狗、反應快，也知道不確定的事要老實說。',
    nodes: [
      {
        id: 'n1',
        theyEn: 'Hi Queeni. I use regular motion sensors. What makes the Human Presence Sensor different?',
        theyZh: '嗨 Queeni。我用的是一般動作感應器。人體存在感測器有什麼不一樣？',
        choices: [
          { en: "It can detect someone even when they're sitting still.", zh: '即使有人坐著不動，它也偵測得到。', next: 'n2' },
          { en: 'A motion sensor only sees movement, but this one does not need people to move.', zh: '動作感應器只看得到動作，但這款不需要人一直動。', next: 'n2' },
          { en: 'Sorry, what problem are you trying to solve with your customers?', zh: '不好意思，你想幫客人解決什麼問題？', next: 'n1-ask' },
        ],
      },
      {
        id: 'n1-ask',
        theyEn: 'The lights turn off when someone sits still on the sofa. Customers hate it.',
        theyZh: '有人坐在沙發上不動，燈就關了。客人超討厭這點。',
        choices: [
          { en: "That's exactly where this sensor helps. It can detect someone even when they're sitting still.", zh: '這正是這款感測器能幫上忙的地方。即使有人坐著不動，它也偵測得到。', next: 'n2' },
          { en: 'I see. This sensor does not need people to move to detect them.', zh: '了解。這款感測器不需要人動，也偵測得到。', next: 'n2' },
        ],
      },
      {
        id: 'n2',
        theyEn: 'Interesting. And how does it know it is a person, not a cat or dog?',
        theyZh: '有意思。那它怎麼知道是人，而不是貓或狗？',
        choices: [
          { en: 'It can tell the difference between people and pets.', zh: '它分得出人跟寵物。', next: 'n3' },
          { en: 'It uses Edge AI on the device, and it separates people from cats and dogs.', zh: '它用裝置上的 Edge AI，分得出人跟貓狗。', next: 'n3' },
          { en: 'Sorry, could you say that again? Do you mean pets in the room?', zh: '不好意思，可以再說一次嗎？你是指房間裡有寵物嗎？', next: 'n2-repeat' },
        ],
      },
      {
        id: 'n2-repeat',
        theyEn: 'Yes. Many of my customers have cats and dogs. Will pets trigger the sensor?',
        theyZh: '對。我很多客人有貓狗。寵物會觸發感測器嗎？',
        choices: [
          { en: 'It can tell the difference between people and pets.', zh: '它分得出人跟寵物。', next: 'n3' },
          { en: 'The sensor is built to separate people from cats and dogs.', zh: '這款感測器設計成能分辨人和貓狗。', next: 'n3' },
        ],
      },
      {
        id: 'n3',
        theyEn: 'Good. How fast does it react? Nobody likes waiting for the lights.',
        theyZh: '很好。反應有多快？沒人喜歡等燈亮。',
        choices: [
          { en: 'It detects someone within one second, and an empty room within three seconds.', zh: '有人的話一秒內偵測到，房間沒人的話三秒內偵測到。', next: 'n4' },
          { en: 'About one second when someone enters, and three seconds when the room is empty.', zh: '有人進來大約一秒，房間沒人大約三秒。', next: 'n4' },
          { en: 'Those are the numbers I have. If you need test details, I can ask our engineers.', zh: '這是我手上的數字。如果你需要測試細節，我可以問工程師。', next: 'n4' },
        ],
      },
      {
        id: 'n4',
        theyEn: 'And what about false alarms? I get calls when sensors make mistakes.',
        theyZh: '那誤報呢？感測器出錯的時候，客人會打電話給我。',
        choices: [
          { en: 'The false alarm rate is under three percent.', zh: '誤報率低於百分之三。', next: 'n5' },
          { en: 'It is under three percent. Do you have a target in mind?', zh: '低於百分之三。你心中有目標數字嗎？', next: 'n5' },
          { en: 'Let me check how that number was measured, and get back to you.', zh: '我確認那個數字是怎麼量測的，再回覆你。', next: 'n5' },
        ],
      },
      {
        id: 'n5',
        theyEn: 'Okay. Some of my older customers do not move much during the day. Can I get an alert if nothing happens for a long time?',
        theyZh: '好。我有些年紀較大的客人白天不太動。如果很長時間都沒有活動，我能收到警報嗎？',
        choices: [
          { en: 'You can set an alert for when there is no activity for too long.', zh: '你可以設定「太久沒有活動」的警報。', next: 'n6' },
          { en: 'Yes, that is called an inactivity alert. It works with the CareCore ADLs platform.', zh: '可以，這叫 inactivity alert。它搭配 CareCore ADLs 平台運作。', next: 'n6' },
          { en: 'The platform also gives activity records and trend analysis.', zh: '平台也提供活動紀錄和趨勢分析。', next: 'n6' },
        ],
      },
      {
        id: 'n6',
        theyEn: 'Nice. Can it count how many people are in the room?',
        theyZh: '不錯。它可以算房間裡有幾個人嗎？',
        choices: [
          { en: "That's a good question. Let me check with our engineering team and get back to you.", zh: '這是個好問題。我會問工程團隊，再回覆你。', next: 'n7' },
          { en: "I'm not sure, so I don't want to guess. I'll check and email you.", zh: '我不確定，所以不想亂猜。我確認後 email 你。', next: 'n7' },
          { en: 'What would you use that for?', zh: '你會用在什麼地方？', next: 'n6-ask' },
        ],
      },
      {
        id: 'n6-ask',
        theyEn: 'Maybe to turn on the air conditioning only when the room has people. One or many does not matter.',
        theyZh: '也許只在房間有人的時候開冷氣。一個人或很多人都無所謂。',
        choices: [
          { en: 'For knowing if someone is in the room, the sensor works. Counting people, I need to check.', zh: '要知道房間有沒有人，這款可以。算人數的部分我需要確認。', next: 'n7' },
          { en: 'Good use case. I will check the counting question with engineering.', zh: '很好的用法。人數的問題我會問工程團隊。', next: 'n7' },
        ],
      },
      {
        id: 'n7',
        theyEn: 'Thanks, Queeni. Could you send me the specs so I can show my team?',
        theyZh: '謝謝，Queeni。你可以寄規格給我，讓我給團隊看嗎？',
        choices: specChoices,
      },
    ],
  },
  freeTalk: {
    prompt: '假裝智慧家居客人問你：「跟我的動作感應器有什麼不一樣？」用 30 秒回答：靜止也偵測得到、分辨人和寵物、反應多快。',
    hints: ['It can detect someone even when ___.', 'It can tell the difference between ___.', 'It detects a person within ___.'],
  },
  youtube: {
    label: '想多聽一點：人體存在感測 vs 動作感應',
    url: 'https://www.youtube.com/results?search_query=presence+sensor+vs+motion+sensor+smart+home',
  },
}
