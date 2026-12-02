import type { Day, RoleplayChoice } from '../types'

const c8: RoleplayChoice[] = [
  { en: "It's our pleasure. Please be our guest tonight.", zh: '這是我們的榮幸。今晚請讓我們請客。', next: 'n9a' },
  { en: "Thank you, that's kind, but this is our welcome dinner.", zh: '謝謝你，你真好，但這是我們的歡迎晚餐。', next: 'n9b' },
  { en: 'Next time, you can treat me in Melbourne!', zh: '下次你可以在墨爾本請我！', next: 'n9c' },
]

const c7: RoleplayChoice[] = [
  { en: "Let's enjoy dinner tonight and talk business tomorrow.", zh: '今晚好好吃飯，明天再談正事。', next: 'n8a' },
  { en: 'Would you like some dessert? Mango shaved ice is popular here.', zh: '你想吃點甜點嗎？芒果冰在這裡很受歡迎。', next: 'n8b' },
  { en: 'I hope you enjoy the rest of your stay. Please tell me if you need anything.', zh: '希望你接下來在這裡玩得愉快。需要什麼請告訴我。', next: 'n8c' },
]

const c6: RoleplayChoice[] = [
  { en: 'I like that our products help people stay safe and independent.', zh: '我喜歡我們的產品能幫助人們安全、獨立地生活。', next: 'n7a' },
  { en: 'I enjoy meeting customers like you from different countries.', zh: '我很喜歡認識像你這樣來自不同國家的客戶。', next: 'n7b' },
  { en: 'I enjoy explaining how technology can help families and caregivers.', zh: '我喜歡說明科技怎麼幫助家人和照護人員。', next: 'n7c' },
]

const c5: RoleplayChoice[] = [
  { en: "What do you like to do when you're not working?", zh: '你不工作的時候喜歡做什麼？', next: 'n6a' },
  { en: 'Where was your favorite trip?', zh: '你最喜歡哪一趟旅行？', next: 'n6b' },
  { en: "What's Melbourne like? I would like to visit someday.", zh: '墨爾本是什麼樣子？我有一天想去看看。', next: 'n6c' },
]

const c4: RoleplayChoice[] = [
  { en: 'I like traveling. I took a big trip to the U.S. recently.', zh: '我喜歡旅行。我最近去美國玩了一趟。', next: 'n5a' },
  { en: 'I like trying new restaurants. What about you?', zh: '我喜歡嘗試新餐廳。你呢？', next: 'n5b' },
  { en: 'Mostly I rest and spend time with friends. I need that after a busy week!', zh: '我大多是休息和跟朋友相處。忙了一週之後我需要這樣！', next: 'n5c' },
]

const c3: RoleplayChoice[] = [
  { en: 'You should try a night market. The street food is fun.', zh: '你應該去逛夜市。街頭小吃很有趣。', next: 'n4a' },
  { en: 'Taipei is great for walking. Taiwanese people are very friendly and helpful.', zh: '台北很適合散步。台灣人非常友善、樂於幫忙。', next: 'n4b' },
  { en: 'If you have time, take the high-speed train to another city. It is fast and comfortable.', zh: '如果有時間，可以搭高鐵去別的城市。又快又舒服。', next: 'n4c' },
]

const c2: RoleplayChoice[] = [
  { en: "Please try this. It's a popular dish here.", zh: '請嚐嚐這個。這是這裡很受歡迎的菜。', next: 'n3a' },
  { en: 'Do you like spicy food? I can order something mild.', zh: '你吃辣嗎？我可以點不辣的。', next: 'n3b' },
  { en: "Let's order a few dishes and share. Is there anything you don't eat?", zh: '我們點幾道菜一起分著吃吧。有沒有什麼是你不吃的？', next: 'n3c' },
]

const c1: RoleplayChoice[] = [
  { en: 'Welcome to Taiwan! I hope you had a good flight.', zh: '歡迎來到台灣！希望你的飛行還順利。', next: 'n2a' },
  { en: "I'm so glad we finally met in person.", zh: '我好高興我們終於見面了。', next: 'n2b' },
  { en: 'Daniel! You made it. How is your hotel?', zh: 'Daniel！你到了。你的飯店怎麼樣？', next: 'n2c' },
]

const bye: RoleplayChoice[] = [
  { en: 'Thank you for tonight, Daniel. See you tomorrow!', zh: '謝謝你今晚，Daniel。明天見！', next: null },
  { en: 'It was a lovely evening. Have a good rest!', zh: '今晚很愉快。好好休息！', next: null },
  { en: 'Safe trip back to the hotel!', zh: '回飯店路上小心！', next: null },
]

export const day56: Day = {
  day: 56,
  title: '跟客戶吃飯的 small talk',
  scene: '台北的餐廳，歡迎 Daniel 的晚餐',
  emoji: '🍜',
  goal: '用輕鬆的話題（台灣、食物、旅行、工作）陪客戶吃一頓飯，會接話，也會反問。',
  phrases: [
    { id: 'd56-1', en: 'Welcome to Taiwan! I hope you had a good flight.', zh: '歡迎來到台灣！希望你的飛行還順利。', note: '客人到台灣時的第一句。先關心旅途，再切入正題，比直接談業務自然。' },
    { id: 'd56-2', en: 'Is this your first time in Taiwan?', zh: '這是你第一次來台灣嗎？', note: '很好用的開場問題。對方答「是」，你可以推薦美食和景點；答「不是」，就問他之前去過哪裡。' },
    { id: 'd56-3', en: "Please try this. It's a popular dish here.", zh: '請嚐嚐這個。這是這裡很受歡迎的菜。', note: '請客人吃東西時用。可以順便簡單說這道菜是什麼，聊天就有話題了。' },
    { id: 'd56-4', en: "What do you like to do when you're not working?", zh: '你不工作的時候喜歡做什麼？', note: '飯桌上最安全的反問句。對方說完，你再接一句「That sounds fun」就能續聊。' },
    { id: 'd56-5', en: "I'm so glad we finally met in person.", zh: '我好高興我們終於見面了。', note: '跟視訊認識很久的客人第一次見面時用。換成你自己的話也可以。' },
  ],
  dialogue: {
    title: '台北的歡迎晚餐',
    lines: [
      { who: 'you', en: 'Daniel, welcome to Taiwan! I hope you had a good flight.', zh: 'Daniel，歡迎來到台灣！希望你的飛行還順利。' },
      { who: 'them', en: 'Thank you, Queeni. It was a long flight, but I slept a little.', zh: '謝謝你，Queeni。飛行很久，不過我有睡一下。' },
      { who: 'you', en: "I'm so glad we finally met in person.", zh: '我好高興我們終於見面了。' },
      { who: 'them', en: 'Me too. Video calls are good, but this is much better.', zh: '我也是。視訊很好，但這樣好多了。' },
      { who: 'you', en: 'Is this your first time in Taiwan?', zh: '這是你第一次來台灣嗎？' },
      { who: 'them', en: "Yes, it is. I've heard so much about the food.", zh: '對，是第一次。我聽說過很多台灣的美食。' },
      { who: 'you', en: "Then you're in the right place. Please try this. It's a popular dish here.", zh: '那你來對地方了。請嚐嚐這個。這是這裡很受歡迎的菜。' },
      { who: 'them', en: "Mmm, this is delicious. What's in the soup?", zh: '嗯，好好吃。湯裡有什麼？' },
      { who: 'you', en: 'It is beef noodle soup, with a rich broth. Many people in Taiwan love it.', zh: '這是牛肉麵，湯頭很濃。很多台灣人都愛。' },
      { who: 'them', en: 'What else should I try while I am here?', zh: '我在這裡還應該吃什麼？' },
      { who: 'you', en: 'You should go to a night market. The street food is fun, and the people are very friendly.', zh: '你應該去逛夜市。街頭小吃很有趣，人也很友善。' },
      { who: 'them', en: "I'd love to. Do you go often?", zh: '我很想去。你常去嗎？' },
      { who: 'you', en: 'Sometimes, when I have time. What do you like to do when you are not working?', zh: '有時候，有空的時候。你不工作的時候喜歡做什麼？' },
      { who: 'them', en: 'I love hiking and cooking. We have beautiful trails near Melbourne. And I travel when I can.', zh: '我喜歡健行和下廚。墨爾本附近有很美的步道。我有機會也會去旅行。' },
      { who: 'you', en: 'That sounds nice. Where was your favorite trip?', zh: '聽起來很棒。你最喜歡哪一趟旅行？' },
      { who: 'them', en: 'New Zealand. The mountains there are incredible. You should go.', zh: '紐西蘭。那裡的山美得不可思議。你應該去。' },
      { who: 'you', en: 'I would love to. Travel is a great way to meet people.', zh: '我很想去。旅行是認識人的好方法。' },
      { who: 'them', en: 'Absolutely. In my work, I meet people from all over the world. It is the best part of the job.', zh: '完全同意。我工作上會認識世界各地的人，這是工作最棒的部分。' },
      { who: 'them', en: 'What do you enjoy about working with senior care products?', zh: '你喜歡處理長照產品的哪一點？' },
      { who: 'you', en: 'I like that our products help people stay safe and independent.', zh: '我喜歡我們的產品能幫助人們安全、獨立地生活。' },
      { who: 'them', en: "That's exactly why we want to work with you.", zh: '這正是我們想跟你們合作的原因。' },
      { who: 'you', en: 'Thank you, Daniel. That means a lot to me.', zh: '謝謝你，Daniel。這對我意義重大。' },
      { who: 'you', en: "Let's enjoy dinner tonight and talk business tomorrow.", zh: '今晚好好吃飯，明天再談正事。' },
      { who: 'them', en: 'Sounds perfect. Cheers!', zh: '聽起來很棒。乾杯！' },
    ],
  },
  quiz: [
    {
      q: '這次是 Daniel 第幾次來台灣？',
      options: ['第一次', '第三次', '他以前住過台灣'],
      answer: 0,
    },
    {
      q: 'Queeni 請 Daniel 吃的是什麼？',
      options: ['珍珠奶茶', '小籠包', '牛肉麵'],
      answer: 2,
    },
    {
      q: 'Queeni 推薦 Daniel 去哪裡？',
      options: ['故宮博物院', '夜市', '101 大樓'],
      answer: 1,
    },
    {
      q: 'Daniel 說他最喜歡的旅行地點是哪裡？',
      options: ['日本', '美國', '紐西蘭'],
      answer: 2,
    },
  ],
  roleplay: {
    intro: 'Daniel 來台灣出差，你請他吃歡迎晚餐。今晚不談生意，只輕鬆聊天：台灣、食物、旅行、工作都可以。記得多反問他，讓他也多說。提到你個人的事時，換成你的真實情況。',
    start: 'n1',
    outro: '很自然的一頓晚餐！會接話、會反問、也沒有聊到壓力大。客人記得的往往不是簡報，而是一起吃飯時的好感覺，這會讓下一次合作容易很多。',
    nodes: [
      {
        id: 'n1',
        theyEn: 'Hi Queeni! Wow, this restaurant looks great.',
        theyZh: '嗨 Queeni！哇，這間餐廳看起來很棒。',
        choices: c1,
      },
      {
        id: 'n2a',
        theyEn: "Thank you! It was long, but I'm happy to be here. Everything smells amazing. What do you recommend?",
        theyZh: '謝謝！很久，但我很高興來到這裡。每樣東西都好香。你推薦什麼？',
        choices: c2,
      },
      {
        id: 'n2b',
        theyEn: 'Me too! Video calls are good, but this is better. Everything smells amazing. What do you recommend?',
        theyZh: '我也是！視訊很好，但這樣更好。每樣東西都好香。你推薦什麼？',
        choices: c2,
      },
      {
        id: 'n2c',
        theyEn: "The hotel is lovely, thank you for booking it. Everything here smells amazing. What do you recommend?",
        theyZh: '飯店很棒，謝謝你安排。這裡每樣東西都好香。你推薦什麼？',
        choices: c2,
      },
      {
        id: 'n3a',
        theyEn: "Mmm, delicious! Taiwanese food is wonderful. It's my first time here. What should I see in Taiwan?",
        theyZh: '嗯，好好吃！台灣的食物太棒了。這是我第一次來。我在台灣應該看些什麼？',
        choices: c3,
      },
      {
        id: 'n3b',
        theyEn: "I love spicy food, but mild is good tonight. I'm still adjusting to the time zone. What should I see in Taiwan?",
        theyZh: '我愛吃辣，但今晚不辣也好。我還在調時差。我在台灣應該看些什麼？',
        choices: c3,
      },
      {
        id: 'n3c',
        theyEn: "I eat everything! Sharing is a great idea. What should I see in Taiwan?",
        theyZh: '我什麼都吃！一起分著吃是好主意。我在台灣應該看些什麼？',
        choices: c3,
      },
      {
        id: 'n4a',
        theyEn: "A night market sounds perfect. I'd like to try that. So, tell me about you. What do you like to do on your days off?",
        theyZh: '夜市聽起來太棒了。我想試試。那麼，說說你吧。你休假的時候喜歡做什麼？',
        choices: c4,
      },
      {
        id: 'n4b',
        theyEn: "Everyone here has been so kind already. I noticed that at the airport. So, tell me about you. What do you like to do on your days off?",
        theyZh: '這裡的人已經好親切。我在機場就注意到了。那麼，說說你吧。你休假的時候喜歡做什麼？',
        choices: c4,
      },
      {
        id: 'n4c',
        theyEn: "A train is a good idea. I like trains. So, tell me about you. What do you like to do on your days off?",
        theyZh: '搭火車是好主意。我喜歡火車。那麼，說說你吧。你休假的時候喜歡做什麼？',
        choices: c4,
      },
      {
        id: 'n5a',
        theyEn: "Oh, nice! A big trip is exciting. I love to travel too. Do you want to ask me anything?",
        theyZh: '喔，真好！大旅行很讓人興奮。我也喜歡旅行。你想問我什麼嗎？',
        choices: c5,
      },
      {
        id: 'n5b',
        theyEn: "New restaurants, that's a great hobby. I like that too. Do you want to ask me anything?",
        theyZh: '新餐廳，這是很棒的嗜好。我也喜歡。你想問我什麼嗎？',
        choices: c5,
      },
      {
        id: 'n5c',
        theyEn: "That's a good plan. Rest is important! I do the same. Do you want to ask me anything?",
        theyZh: '這是好計畫。休息很重要！我也一樣。你想問我什麼嗎？',
        choices: c5,
      },
      {
        id: 'n6a',
        theyEn: 'I love hiking and cooking. We have beautiful trails near Melbourne. And you? How do you like working with senior care products?',
        theyZh: '我喜歡健行和下廚。墨爾本附近有很美的步道。那你呢？你喜歡處理長照產品的哪一點？',
        choices: c6,
      },
      {
        id: 'n6b',
        theyEn: "New Zealand, easily. The mountains are incredible. You should go! By the way, how do you like working with senior care products?",
        theyZh: '紐西蘭，毫無疑問。那些山美得不可思議。你應該去！對了，你喜歡處理長照產品的哪一點？',
        choices: c6,
      },
      {
        id: 'n6c',
        theyEn: "Melbourne has great coffee and lots of parks. You'd love it. By the way, how do you like working with senior care products?",
        theyZh: '墨爾本有很棒的咖啡和很多公園。你會喜歡的。對了，你喜歡處理長照產品的哪一點？',
        choices: c6,
      },
      {
        id: 'n7a',
        theyEn: "That's a beautiful answer. That's exactly why we want to work with you. Well, this has been a lovely dinner.",
        theyZh: '這個回答很棒。這正是我們想跟你們合作的原因。嗯，這是一頓很愉快的晚餐。',
        choices: c7,
      },
      {
        id: 'n7b',
        theyEn: "I feel the same about meeting people. That's the best part of the job. Well, this has been a lovely dinner.",
        theyZh: '我對認識人也有同感。這是工作最棒的部分。嗯，這是一頓很愉快的晚餐。',
        choices: c7,
      },
      {
        id: 'n7c',
        theyEn: "Yes, caregivers need simple tools. I like how you explain things. Well, this has been a lovely dinner.",
        theyZh: '對，照護人員需要簡單的工具。我喜歡你說明事情的方式。嗯，這是一頓很愉快的晚餐。',
        choices: c7,
      },
      {
        id: 'n8a',
        theyEn: 'Good idea. I need to rest before tomorrow anyway. Now, may I pay for dinner tonight?',
        theyZh: '好主意。反正我明天前也需要休息。那麼，今晚可以讓我付晚餐錢嗎？',
        choices: c8,
      },
      {
        id: 'n8b',
        theyEn: "Mango shaved ice? Yes, please! I've heard about it. Also, may I pay for dinner tonight?",
        theyZh: '芒果冰？好啊！我聽說過。另外，今晚可以讓我付晚餐錢嗎？',
        choices: c8,
      },
      {
        id: 'n8c',
        theyEn: "That's very kind. Everyone has been so welcoming. May I pay for dinner tonight?",
        theyZh: '你真貼心。大家都這麼熱情。今晚可以讓我付晚餐錢嗎？',
        choices: c8,
      },
      {
        id: 'n9a',
        theyEn: "Thank you so much, that's very generous. I really enjoyed tonight.",
        theyZh: '真的很謝謝你，你太大方了。我今晚真的很開心。',
        choices: bye,
      },
      {
        id: 'n9b',
        theyEn: 'A welcome dinner, how lovely. Thank you for the warm welcome. I really enjoyed tonight.',
        theyZh: '歡迎晚餐，真好。謝謝你熱情的招待。我今晚真的很開心。',
        choices: bye,
      },
      {
        id: 'n9c',
        theyEn: "Deal! I'll take you to my favorite coffee place. I really enjoyed tonight.",
        theyZh: '一言為定！我會帶你去我最愛的咖啡店。我今晚真的很開心。',
        choices: bye,
      },
    ],
  },
  freeTalk: {
    prompt: '假設你正陪外國客人吃飯。用 30 秒練習 small talk：歡迎他來台灣、推薦一道食物，然後問他一個關於他的問題。',
    hints: ['Welcome to Taiwan! Is this your first time here?', 'Please try ___. It is popular here.', 'What do you like to ___?'],
  },
  youtube: {
    label: '想多聽一點：跟客戶吃飯的 small talk',
    url: 'https://www.youtube.com/results?search_query=business+dinner+small+talk+english+phrases',
  },
}
