import type { Day, RoleplayChoice } from '../types'

const endChoices: RoleplayChoice[] = [
  { en: "I'll send you a one-page explanation about privacy and installation today.", zh: '我今天會寄一頁關於隱私和安裝的說明給你。', next: null },
  { en: "Thank you for asking, Rachel. I'll email the details and the installation conditions.", zh: '謝謝你的提問，Rachel。我會 email 細節和安裝條件給你。', next: null },
]

export const day35: Day = {
  day: 35,
  title: '隱私與安裝：這是攝影機嗎？',
  scene: '客人擔心長輩的隱私',
  emoji: '🔒',
  goal: '客人擔心隱私時，能清楚說明資料在裝置上處理、不送原始影像，並回答壁掛、供電、Wi-Fi、偵測距離。',
  phrases: [
    { id: 'd35-1', en: 'It processes everything on the device.', zh: '所有處理都在裝置本身完成。', note: '這是隱私問題的第一句答案。Edge AI 的意思就是 AI 在裝置上跑，不用把資料送到別處。' },
    { id: 'd35-2', en: 'It only sends event and status data, and no raw images leave the device.', zh: '它只送出事件與狀態資料，原始影像不會離開裝置。', note: '重要：不要說「沒有鏡頭」或「不是攝影機」，因為官網沒有這樣寫。只說資料怎麼處理、送出什麼。raw images 就是原始影像。' },
    { id: 'd35-3', en: 'It mounts on the wall and uses USB Type-C power.', zh: '它是壁掛式，用 USB Type-C 供電。', note: '客人問跌倒偵測器怎麼安裝時用。只說壁掛，不要說天花板，因為不確定。注意：這是跌倒偵測器（SD42300N1）的資訊，人體存在感測器的安裝方式官網沒寫，被問到要先確認。' },
    { id: 'd35-4', en: 'It connects over Wi-Fi.', zh: '它透過 Wi-Fi 連線。', note: '很短的一句，講安裝時順便帶出。這也是跌倒偵測器的資訊；人體存在感測器怎麼連線官網沒寫，被問到要說確認後回覆。' },
    { id: 'd35-5', en: 'It detects up to six meters under specified installation conditions.', zh: '在指定的安裝條件下，最遠可偵測六公尺。', note: '六公尺一定要加上安裝條件，不能單獨講。客人追問條件是什麼，就說確認後回覆。' },
  ],
  dialogue: {
    title: 'Rachel 擔心：住戶會不會不舒服',
    lines: [
      { who: 'them', en: 'Hi Queeni, this is Rachel Adams. I manage a group of care homes. Before we go further, I have to ask about your Fall & Posture Sensor: is it a camera?', zh: '嗨 Queeni，我是 Rachel Adams，我管理一群照護機構。在繼續之前我得先問你們的跌倒偵測器：它是攝影機嗎？' },
      { who: 'you', en: 'I understand your concern, Rachel. The key point is that it processes everything on the device.', zh: '我了解你的擔心，Rachel。重點是，所有處理都在裝置本身完成。' },
      { who: 'them', en: 'Okay. So what does it actually send out?', zh: '好。那它實際上會送出什麼？' },
      { who: 'you', en: 'It only sends event and status data, and no raw images leave the device.', zh: '它只送出事件與狀態資料，原始影像不會離開裝置。' },
      { who: 'them', en: 'Can you give me an example of event and status data?', zh: '可以舉個事件與狀態資料的例子嗎？' },
      { who: 'you', en: 'For example, “a fall was detected” or “someone is in the room”.', zh: '例如「偵測到跌倒」或「房間裡有人」。' },
      { who: 'them', en: "That helps. The residents' families will ask the same question.", zh: '這有幫助。住戶的家屬也會問一樣的問題。' },
      { who: 'you', en: 'Yes, privacy matters a lot in care settings. I can send you a short explanation for the families.', zh: '對，在照護場所隱私非常重要。我可以寄一份給家屬看的簡短說明。' },
      { who: 'them', en: 'That would be great. Now, how is it installed?', zh: '那太好了。接下來，它怎麼安裝？' },
      { who: 'you', en: 'It mounts on the wall and uses USB Type-C power.', zh: '它是壁掛式，用 USB Type-C 供電。' },
      { who: 'them', en: 'Some of our buildings are quite old. What about the network?', zh: '我們有些建築很老舊。網路怎麼辦？' },
      { who: 'you', en: 'It connects over Wi-Fi.', zh: '它透過 Wi-Fi 連線。' },
      { who: 'them', en: 'Good. And our rooms are large. How far can it detect?', zh: '好。我們的房間很大。它可以偵測多遠？' },
      { who: 'you', en: 'It detects up to six meters under specified installation conditions.', zh: '在指定的安裝條件下，最遠可偵測六公尺。' },
      { who: 'them', en: 'What are those conditions exactly?', zh: '那些條件確切是什麼？' },
      { who: 'you', en: "That's a good question. Let me check the exact installation conditions with our engineering team.", zh: '這是個好問題。確切的安裝條件，我請工程團隊確認。' },
      { who: 'them', en: 'Okay. Can we also mount it on the ceiling?', zh: '好。我們也可以裝在天花板上嗎？' },
      { who: 'you', en: "I only know it mounts on the wall. I'll check about other options and get back to you.", zh: '我只確定它是壁掛式。其他安裝方式我確認後回覆你。' },
      { who: 'them', en: 'And how high should we mount it?', zh: '那應該裝多高？' },
      { who: 'you', en: "I don't have the exact height. I'll send it with the datasheet.", zh: '我手邊沒有確切的高度。我會連同規格表一起寄給你。' },
      { who: 'them', en: 'Fine. One more thing: will residents feel uncomfortable?', zh: '好。還有一件事：住戶會不會覺得不舒服？' },
      { who: 'you', en: 'Nobody has to wear anything or press a button, and only event and status data leaves the device.', zh: '不需要戴任何東西或按按鈕，而且只有事件與狀態資料會離開裝置。' },
      { who: 'them', en: "Thanks, that's reassuring. Please send me everything you have.", zh: '謝謝，這讓人安心。請把你有的資料都寄給我。' },
      { who: 'you', en: "I'll send you a one-page explanation about privacy and installation today.", zh: '我今天會寄一頁關於隱私和安裝的說明給你。' },
    ],
  },
  quiz: [
    {
      q: 'Rachel 最先擔心什麼？',
      options: ['價格太貴', '這是不是攝影機、住戶隱私怎麼辦', '安裝需要多久'],
      answer: 1,
    },
    {
      q: 'Queeni 說感測器會送出什麼資料？',
      options: ['即時影片', '事件與狀態資料，原始影像不會離開裝置', '住戶的個人資料'],
      answer: 1,
    },
    {
      q: '關於安裝，Queeni 確定可以說的是什麼？',
      options: ['壁掛、USB Type-C 供電、Wi-Fi 連線', '天花板安裝、電池供電', '需要拉網路線、裝在地板'],
      answer: 0,
    },
    {
      q: 'Rachel 問能不能裝天花板、要裝多高，Queeni 怎麼處理？',
      options: ['說都可以', '說不確定，會確認後連同規格表一起回覆', '請 Rachel 自己去問工程師'],
      answer: 1,
    },
  ],
  roleplay: {
    intro: '客人 Rachel 管理一群照護機構，正在評估跌倒偵測器，很擔心住戶的隱私。你要清楚說明資料在裝置上處理、不送原始影像，再回答安裝問題（壁掛、USB-C 供電、Wi-Fi、最遠 6 公尺）。注意：不要說「沒有鏡頭」，只說資料怎麼處理。',
    start: 'n1',
    outro: '隱私問題最怕講得含糊。你用事實回答：裝置上處理、只送事件與狀態資料，安裝問題也交代得清楚，不知道的就說確認後回覆。',
    nodes: [
      {
        id: 'n1',
        theyEn: 'Before we go further: is your Fall & Posture Sensor a camera? Some of our residents would be very uncomfortable.',
        theyZh: '在繼續之前：你們的跌倒偵測器是攝影機嗎？我們有些住戶會很不舒服。',
        choices: [
          { en: 'I understand your concern. It processes everything on the device.', zh: '我了解你的擔心。所有處理都在裝置本身完成。', next: 'n2' },
          { en: 'The key point is that no raw images leave the device.', zh: '重點是原始影像不會離開裝置。', next: 'n2' },
          { en: "Sorry, could you tell me what worries your residents the most?", zh: '不好意思，可以告訴我住戶最擔心什麼嗎？', next: 'n1-ask' },
        ],
      },
      {
        id: 'n1-ask',
        theyEn: 'They worry that someone is watching them, or that pictures are saved somewhere.',
        theyZh: '他們擔心有人在看他們，或是照片被存在某個地方。',
        choices: [
          { en: 'It processes everything on the device, and no raw images leave the device.', zh: '所有處理都在裝置上完成，原始影像不會離開裝置。', next: 'n2' },
          { en: 'That is an important concern. It only sends event and status data.', zh: '這是很重要的擔心。它只送出事件與狀態資料。', next: 'n2' },
        ],
      },
      {
        id: 'n2',
        theyEn: 'So what does it actually send out?',
        theyZh: '那它實際上會送出什麼？',
        choices: [
          { en: 'It only sends event and status data, and no raw images leave the device.', zh: '它只送出事件與狀態資料，原始影像不會離開裝置。', next: 'n3' },
          { en: 'For example, “a fall was detected” or “someone is in the room”.', zh: '例如「偵測到跌倒」或「房間裡有人」。', next: 'n3' },
          { en: 'Only the result goes out, for example an alert or a status. Not the pictures.', zh: '只有結果會送出去，例如警報或狀態，不是照片。', next: 'n3' },
        ],
      },
      {
        id: 'n3',
        theyEn: "That helps. The residents' families will ask the same thing. How can I explain it to them?",
        theyZh: '這有幫助。住戶的家屬也會問同樣的問題。我該怎麼跟他們解釋？',
        choices: [
          { en: 'Our goal is to support privacy and independent living. Nobody has to wear anything.', zh: '我們的目標是支持隱私與獨立生活。而且不需要戴任何東西。', next: 'n4' },
          { en: 'I can send you a short explanation to share with the families.', zh: '我可以寄一份簡短的說明讓你分享給家屬。', next: 'n4' },
          { en: 'You can say that the device processes everything locally and sends only event and status data.', zh: '你可以說裝置在本地處理所有資料，只送出事件與狀態資料。', next: 'n4' },
        ],
      },
      {
        id: 'n4',
        theyEn: 'Good. Now, how is it installed?',
        theyZh: '好。接下來，它怎麼安裝？',
        choices: [
          { en: 'It mounts on the wall and uses USB Type-C power.', zh: '它是壁掛式，用 USB Type-C 供電。', next: 'n5' },
          { en: 'It is wall-mounted. I can send you the installation details.', zh: '它是壁掛式。我可以寄安裝細節給你。', next: 'n5' },
          { en: 'Sorry, could you say that again? Do you mean who installs it, or how?', zh: '不好意思，可以再說一次嗎？你是問誰來安裝，還是怎麼安裝？', next: 'n4-repeat' },
        ],
      },
      {
        id: 'n4-repeat',
        theyEn: 'I mean how. What is the physical setup in a room?',
        theyZh: '我是問怎麼安裝。房間裡實際的安裝方式是什麼？',
        choices: [
          { en: 'It mounts on the wall and uses USB Type-C power.', zh: '它是壁掛式，用 USB Type-C 供電。', next: 'n5' },
          { en: 'It goes on the wall, with USB Type-C power. I will send the details.', zh: '裝在牆上，用 USB Type-C 供電。我會寄細節給你。', next: 'n5' },
        ],
      },
      {
        id: 'n5',
        theyEn: 'Some of our buildings are old. What about network connection?',
        theyZh: '我們有些建築很老舊。網路連線怎麼辦？',
        choices: [
          { en: 'It connects over Wi-Fi.', zh: '它透過 Wi-Fi 連線。', next: 'n6' },
          { en: 'It uses Wi-Fi. Do your buildings have Wi-Fi coverage in the rooms?', zh: '它用 Wi-Fi。你們的建築房間裡有 Wi-Fi 訊號覆蓋嗎？', next: 'n5-ask' },
          { en: "It's Wi-Fi, and it uses USB Type-C power.", zh: '是 Wi-Fi，用 USB Type-C 供電。', next: 'n6' },
        ],
      },
      {
        id: 'n5-ask',
        theyEn: 'Mostly yes, but a few rooms have weak signal.',
        theyZh: '大部分有，但有幾個房間訊號很弱。',
        choices: [
          { en: "Thanks for telling me. I'll ask our engineers what we should check for weak Wi-Fi.", zh: '謝謝告訴我。Wi-Fi 訊號弱的話要檢查什麼，我問工程師。', next: 'n6' },
          { en: "Good to know. Let's check your Wi-Fi coverage before installation.", zh: '知道了。安裝之前，我們先確認你們的 Wi-Fi 覆蓋情況。', next: 'n6' },
        ],
      },
      {
        id: 'n6',
        theyEn: 'Our rooms are large. How far can the Fall & Posture Sensor detect?',
        theyZh: '我們的房間很大。跌倒偵測器可以偵測多遠？',
        choices: [
          { en: 'It detects up to six meters under specified installation conditions.', zh: '在指定的安裝條件下，最遠可偵測六公尺。', next: 'n7' },
          { en: 'Up to six meters, depending on installation. I will send the conditions.', zh: '最遠六公尺，要看安裝情況。我會寄條件給你。', next: 'n7' },
          { en: 'How large are your rooms?', zh: '你們的房間有多大？', next: 'n6-ask' },
        ],
      },
      {
        id: 'n6-ask',
        theyEn: 'Mostly around five meters, but a few are bigger.',
        theyZh: '大部分大約五公尺，但有幾間更大。',
        choices: [
          { en: 'The range is up to six meters under specified conditions. For the bigger rooms, I will check with engineering.', zh: '在指定條件下最遠六公尺。比較大的房間我再問工程團隊。', next: 'n7' },
          { en: 'Thanks. Please send me the room sizes, and I will check the installation conditions.', zh: '謝謝。請把房間尺寸寄給我，我確認安裝條件。', next: 'n7' },
        ],
      },
      {
        id: 'n7',
        theyEn: 'Can we mount it on the ceiling, and how high should it be?',
        theyZh: '我們可以裝在天花板嗎？應該裝多高？',
        choices: [
          { en: "I only know it mounts on the wall. I'll check the other options and the height, and get back to you.", zh: '我只確定它是壁掛式。其他方式和高度我確認後回覆你。', next: 'n8' },
          { en: "That's a good question. Let me ask our engineering team and send the answer with the datasheet.", zh: '這是個好問題。我問工程團隊，連同規格表一起寄給你。', next: 'n8' },
          { en: "I don't have the exact height here. Can I reply by the end of this week?", zh: '我手邊沒有確切的高度。我可以在這週結束前回覆你嗎？', next: 'n8' },
        ],
      },
      {
        id: 'n8',
        theyEn: 'Fine. Thank you for being honest. What is the next step?',
        theyZh: '好。謝謝你的坦白。下一步是什麼？',
        choices: endChoices,
      },
    ],
  },
  freeTalk: {
    prompt: '假裝客人擔心隱私：用 30 秒說明資料在裝置上處理、只送事件與狀態資料，再說壁掛、USB-C 供電、Wi-Fi。不要說「沒有鏡頭」。',
    hints: ['It processes everything on ___.', 'It only sends ___ data, and no raw images ___.', 'It mounts on ___ and connects over ___.'],
  },
  youtube: {
    label: '想多聽一點：Edge AI 與隱私',
    url: 'https://www.youtube.com/results?search_query=edge+AI+privacy+explained',
  },
}
