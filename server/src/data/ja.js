// 日语课程数据
export default {
  code: 'ja',
  name: '日语',
  native_name: '日本語',
  flag: '🇯🇵',
  accent: '#ff5c8a',
  speech_code: 'ja-JP',
  description: '从五十音与基础问候到敬语表达，循序渐进掌握地道的日语沟通能力。',
  order_index: 2,
  courses: [
    {
      level: 'A1',
      level_name: '入门',
      title: '日语入门 · 问候与五十音',
      description: '从最基础的寒暄语与「です」句型开始，敢开口说出第一句日语。',
      order_index: 1,
      lessons: [
        {
          type: 'vocabulary',
          title: '基础问候语',
          summary: '学习 8 个高频寒暄表达',
          duration_min: 8,
          xp_reward: 20,
          content: {
            intro: '问候是日语交流的第一步。先记住这些最常用的寒暄表达，让对话自然开始。',
            items: [
              { word: 'こんにちは', reading: 'こんにちは', meaning: '你好（白天问候）', example: 'こんにちは、田中さん。', exampleTranslation: '你好，田中先生。', audioText: 'こんにちは' },
              { word: 'おはようございます', reading: 'おはようございます', meaning: '早上好', example: 'おはようございます、先生。', exampleTranslation: '早上好，老师。', audioText: 'おはようございます' },
              { word: 'こんばんは', reading: 'こんばんは', meaning: '晚上好', example: 'こんばんは、いい夜ですね。', exampleTranslation: '晚上好，夜色真好。', audioText: 'こんばんは' },
              { word: 'ありがとうございます', reading: 'ありがとうございます', meaning: '谢谢', example: '手伝ってくれて、ありがとうございます。', exampleTranslation: '谢谢你帮我。', audioText: 'ありがとうございます' },
              { word: 'すみません', reading: 'すみません', meaning: '对不起；打扰一下', example: 'すみません、ちょっといいですか。', exampleTranslation: '打扰一下，可以吗？', audioText: 'すみません' },
              { word: 'さようなら', reading: 'さようなら', meaning: '再见', example: 'さようなら、また明日。', exampleTranslation: '再见，明天见。', audioText: 'さようなら' },
              { word: 'はじめまして', reading: 'はじめまして', meaning: '初次见面', example: 'はじめまして、どうぞよろしく。', exampleTranslation: '初次见面，请多关照。', audioText: 'はじめまして' },
              { word: 'おやすみなさい', reading: 'おやすみなさい', meaning: '晚安', example: 'おやすみなさい、また明日。', exampleTranslation: '晚安，明天见。', audioText: 'おやすみなさい' }
            ],
            quiz: [
              { question: '「早上好」用日语怎么说？', options: ['こんばんは', 'おはようございます', 'こんにちは', 'おやすみなさい'], answer: 1, explanation: 'おはようございます 用于上午问候，表示早上好。' },
              { question: '表达「谢谢」时最礼貌的说法是？', options: ['すみません', 'さようなら', 'ありがとうございます', 'はじめまして'], answer: 2, explanation: 'ありがとうございます 是礼貌的感谢表达。' },
              { question: '「すみません」最接近下列哪个意思？', options: ['打扰一下／对不起', '早上好', '晚安', '初次见面'], answer: 0, explanation: 'すみません 可用于道歉，也可礼貌地引起对方注意。' },
              { question: '初次见面时打招呼用哪一句？', options: ['おやすみなさい', 'はじめまして', 'こんばんは', 'ありがとう'], answer: 1, explanation: 'はじめまして 用于初次见面时的问候。' }
            ]
          }
        },
        {
          type: 'grammar',
          title: '名词句：は…です',
          summary: '掌握日语最基本的判断句型',
          duration_min: 10,
          xp_reward: 25,
          content: {
            explanation: '日语句子的基本结构是「A は B です」，表示“A 是 B”。は 是主题助词，作助词时读作 wa；です 是礼貌体的判断词，结句时读得轻而短。',
            points: [
              { rule: 'A は B です', detail: '表示 A 是 B，は 作助词时读作 wa', examples: [{ text: 'わたしは学生です。', translation: '我是学生。' }, { text: 'これは本です。', translation: '这是书。' }] },
              { rule: 'A は B ではありません', detail: '否定句，表示 A 不是 B', examples: [{ text: 'わたしは先生ではありません。', translation: '我不是老师。' }, { text: 'これはペンではありません。', translation: '这不是笔。' }] },
              { rule: 'A は B ですか', detail: '疑问句，在句末加 か', examples: [{ text: 'あなたは学生ですか。', translation: '你是学生吗？' }, { text: 'それは何ですか。', translation: '那是什么？' }] }
            ],
            exercises: [
              { question: 'わたし ___ 学生です。', options: ['は', 'を', 'に', 'で'], answer: 0, explanation: '提示主题用助词 は。' },
              { question: 'これは本 ___ ありません。', options: ['は', 'では', 'に', 'も'], answer: 1, explanation: '否定句用 ではありません。' },
              { question: 'あなた ___ 田中さんですか。', options: ['は', 'を', 'が', 'へ'], answer: 0, explanation: '疑问句的主题用助词 は。' },
              { question: '选择正确的句子：', options: ['わたしが学生です。', 'ですわたしは学生。', 'わたしは学生です。', 'これはです本。'], answer: 2, explanation: '只有「わたしは学生です」的结构正确。' }
            ]
          }
        },
        {
          type: 'speaking',
          title: '口语跟读 · 自我介绍',
          summary: '跟读 4 句自我介绍与寒暄',
          duration_min: 8,
          xp_reward: 25,
          content: {
            tip: '日语语调较为平稳，です 要读得轻而短。注意助词「は」读 wa，「を」读 o，「へ」读 e。',
            sentences: [
              { text: 'はじめまして。わたしは李明です。', reading: 'はじめまして。わたしは りめいです。', translation: '初次见面，我是李明。', audioText: 'はじめまして。わたしは李明です。' },
              { text: 'どうぞよろしくお願いします。', reading: 'どうぞよろしく おねがいします。', translation: '请多多关照。', audioText: 'どうぞよろしくお願いします。' },
              { text: 'わたしは中国から来ました。', reading: 'わたしは ちゅうごくから きました。', translation: '我来自中国。', audioText: 'わたしは中国から来ました。' },
              { text: 'お名前は何ですか。', reading: 'おなまえは なんですか。', translation: '你叫什么名字？', audioText: 'お名前は何ですか。' }
            ]
          }
        }
      ]
    },
    {
      level: 'A2',
      level_name: '初级',
      title: '日语初级 · 日常场景',
      description: '掌握动词的ます形，在购物、出行等真实场景中自如交流。',
      order_index: 2,
      lessons: [
        {
          type: 'vocabulary',
          title: '日常生活常用词',
          summary: '掌握出行、购物与生活相关高频词',
          duration_min: 8,
          xp_reward: 25,
          content: {
            intro: '在出行、购物和日常生活中，这些名词几乎每天都会用到。',
            items: [
              { word: '電車', reading: 'でんしゃ', meaning: '电车', example: '電車で行きます。', exampleTranslation: '坐电车去。', audioText: '電車' },
              { word: '駅', reading: 'えき', meaning: '车站', example: '駅はどこですか。', exampleTranslation: '车站在哪里？', audioText: '駅' },
              { word: '買い物', reading: 'かいもの', meaning: '购物', example: 'デパートで買い物をします。', exampleTranslation: '在百货商店购物。', audioText: '買い物' },
              { word: '料理', reading: 'りょうり', meaning: '料理；菜肴', example: '日本料理が好きです。', exampleTranslation: '我喜欢日本料理。', audioText: '料理' },
              { word: '休み', reading: 'やすみ', meaning: '休息；假日', example: '明日は休みです。', exampleTranslation: '明天休息。', audioText: '休み' },
              { word: 'お金', reading: 'おかね', meaning: '钱', example: 'お金が足りません。', exampleTranslation: '钱不够。', audioText: 'お金' },
              { word: '勉強', reading: 'べんきょう', meaning: '学习', example: '毎日、日本語を勉強します。', exampleTranslation: '每天学习日语。', audioText: '勉強' }
            ],
            quiz: [
              { question: '「车站」用日语说是？', options: ['電車', '駅', '買い物', '料理'], answer: 1, explanation: '駅（えき）意为车站。' },
              { question: '「购物」对应下面哪个词？', options: ['お金', '休み', '買い物', '勉強'], answer: 2, explanation: '買い物（かいもの）意为购物。' },
              { question: '「毎日、日本語を___します」中表示“学习”的是？', options: ['料理', '勉強', '買い物', '休み'], answer: 1, explanation: '勉強（べんきょう）意为学习。' }
            ]
          }
        },
        {
          type: 'grammar',
          title: '动词ます形',
          summary: '用礼貌体表达日常动作',
          duration_min: 10,
          xp_reward: 25,
          content: {
            explanation: '动词的礼貌体称为「ます形」，用于陈述日常动作。ます形分为现在与过去、肯定与否定，是最常用的敬体形式。',
            points: [
              { rule: '五段动词：词尾变い段 + ます', detail: '如 行く→行きます，話す→話します', examples: [{ text: '毎日、学校へ行きます。', translation: '每天去学校。' }, { text: '日本語を話します。', translation: '说日语。' }] },
              { rule: '一段动词：去る + ます', detail: '如 食べる→食べます，見る→見ます', examples: [{ text: '朝ごはんを食べます。', translation: '吃早饭。' }, { text: 'テレビを見ます。', translation: '看电视。' }] },
              { rule: '否定用ません，过去用ました', detail: 'ます 的否定是 ません，过去式是 ました', examples: [{ text: 'お酒を飲みません。', translation: '不喝酒。' }, { text: '昨日、映画を見ました。', translation: '昨天看了电影。' }] }
            ],
            exercises: [
              { question: '毎日、日本語を ___。', options: ['勉強する', '勉強します', '勉強です', '勉強ました'], answer: 1, explanation: '礼貌体现在时用 ます形「勉強します」。' },
              { question: '昨日、映画を ___。', options: ['見ます', '見ません', '見ました', '見るです'], answer: 2, explanation: '过去式用「ました」。' },
              { question: '朝ごはんを ___。', options: ['食べます', '食べる', '食べです', '食べだ'], answer: 0, explanation: '现在／将来动作用「食べます」。' },
              { question: 'お酒を ___。（否定）', options: ['飲みます', '飲みました', '飲みません', '飲みる'], answer: 2, explanation: '否定用「ません」。' }
            ]
          }
        },
        {
          type: 'listening',
          title: '听力训练 · 商店购物',
          summary: '听懂一段简短的购物对话',
          duration_min: 8,
          xp_reward: 25,
          content: {
            audioText: 'すみません、このかばんはいくらですか。三千円です。じゃあ、これをください。ありがとうございます。',
            translation: '打扰一下，这个包多少钱？三千日元。那么，请给我这个。谢谢。',
            transcript: [
              { text: 'すみません、このかばんはいくらですか。', translation: '打扰一下，这个包多少钱？' },
              { text: '三千円です。', translation: '三千日元。' },
              { text: 'じゃあ、これをください。', translation: '那么，请给我这个。' },
              { text: 'ありがとうございます。', translation: '谢谢。' }
            ],
            questions: [
              { question: '客人想买什么？', options: ['鞋子', '包', '手表', '书'], answer: 1, explanation: '询问「このかばん」，「かばん」即包。' },
              { question: '这个包多少钱？', options: ['一千日元', '两千日元', '三千日元', '四千日元'], answer: 2, explanation: '回答是「三千円です」。' },
              { question: '客人最后说了什么？', options: ['请给我这个', '请便宜一点', '我不要了', '再见'], answer: 0, explanation: '「これをください」意为请给我这个。' }
            ]
          }
        }
      ]
    },
    {
      level: 'B1',
      level_name: '中级',
      title: '日语中级 · 敬语与职场',
      description: '掌握尊敬语与谦让语，在职场和正式场合得体而专业地表达。',
      order_index: 3,
      lessons: [
        {
          type: 'vocabulary',
          title: '职场高频词',
          summary: '会议与商务场合的常用词',
          duration_min: 10,
          xp_reward: 30,
          content: {
            intro: '在职场和正式场合，这些词与寒暄语能让你的表达更加专业得体。',
            items: [
              { word: '会議', reading: 'かいぎ', meaning: '会议', example: '午後から会議があります。', exampleTranslation: '下午有会议。', audioText: '会議' },
              { word: '資料', reading: 'しりょう', meaning: '资料', example: '資料を送ってください。', exampleTranslation: '请把资料发给我。', audioText: '資料' },
              { word: '締め切り', reading: 'しめきり', meaning: '截止日期', example: '締め切りは金曜日です。', exampleTranslation: '截止日期是周五。', audioText: '締め切り' },
              { word: '確認', reading: 'かくにん', meaning: '确认', example: '内容を確認します。', exampleTranslation: '确认一下内容。', audioText: '確認' },
              { word: '打ち合わせ', reading: 'うちあわせ', meaning: '商谈；碰头会', example: '明日、打ち合わせをしましょう。', exampleTranslation: '明天开个碰头会吧。', audioText: '打ち合わせ' },
              { word: '出張', reading: 'しゅっちょう', meaning: '出差', example: '来週、大阪へ出張します。', exampleTranslation: '下周去大阪出差。', audioText: '出張' },
              { word: 'お世話になっております', reading: 'おせわになっております', meaning: '承蒙关照（商务寒暄）', example: 'いつもお世話になっております。', exampleTranslation: '一直承蒙您的关照。', audioText: 'お世話になっております' }
            ],
            quiz: [
              { question: '「截止日期」用日语说是？', options: ['会議', '資料', '締め切り', '確認'], answer: 2, explanation: '締め切り 意为截止日期。' },
              { question: '商务邮件开头常用的寒暄是？', options: ['お世話になっております', 'さようなら', 'おやすみなさい', 'いただきます'], answer: 0, explanation: 'お世話になっております 是商务场合常用的开场寒暄。' },
              { question: '「出差」对应下面哪个词？', options: ['打ち合わせ', '出張', '確認', '資料'], answer: 1, explanation: '出張 意为出差。' }
            ]
          }
        },
        {
          type: 'grammar',
          title: '敬语基础：尊敬语与谦让语',
          summary: '用敬语得体地表达对他人与自己的行为',
          duration_min: 12,
          xp_reward: 30,
          content: {
            explanation: '日语敬语分为尊敬语（抬高对方）和谦让语（压低自己）。职场与正式场合中，正确使用敬语能体现礼貌与素养。',
            points: [
              { rule: '尊敬语：お + 动词 + になる', detail: '用于描述对方的行为，表示尊敬', examples: [{ text: '社長はもうお帰りになりました。', translation: '社长已经回去了。' }, { text: '先生は何をお読みになりますか。', translation: '老师您读什么呢？' }] },
              { rule: '谦让语：お + 动词 + します', detail: '用于描述自己的行为，向对方表示谦逊', examples: [{ text: '資料をお持ちします。', translation: '我来拿资料。' }, { text: '私がご案内します。', translation: '由我来为您带路。' }] },
              { rule: '特殊敬语动词', detail: '如 いる→いらっしゃる／おる，する→なさる／いたす', examples: [{ text: 'どちらにいらっしゃいますか。', translation: '您在哪里（住在哪里）？' }, { text: '私がいたします。', translation: '由我来做。' }] }
            ],
            exercises: [
              { question: '社長は会議室に ___。（尊敬）', options: ['います', 'いらっしゃいます', 'おります', 'まいります'], answer: 1, explanation: '尊敬语用「いらっしゃいます」。' },
              { question: '私が資料を ___。（谦让）', options: ['お持ちします', 'お持ちになります', '持ちたい', '持つ'], answer: 0, explanation: '谦让语用「お持ちします」。' },
              { question: '「する」的尊敬语是？', options: ['いたす', 'なさる', 'おる', 'まいる'], answer: 1, explanation: '「する」的尊敬语是「なさる」。' },
              { question: '先生、何を ___ か。', options: ['食べます', '召し上がります', 'いただきます', '食べる'], answer: 1, explanation: '尊敬语用「召し上がります」。' }
            ]
          }
        },
        {
          type: 'speaking',
          title: '口语跟读 · 商务寒暄与请求',
          summary: '跟读 4 句职场礼貌表达',
          duration_min: 10,
          xp_reward: 30,
          content: {
            tip: '商务场合多使用敬语和委婉表达，注意「いらっしゃいます」「いたします」等敬语动词的读音与语气。',
            sentences: [
              { text: 'いつもお世話になっております。', reading: 'いつも おせわになっております。', translation: '一直承蒙您的关照。', audioText: 'いつもお世話になっております。' },
              { text: '恐れ入りますが、資料をお送りいただけますか。', reading: 'おそれいりますが、しりょうを おおくりいただけますか。', translation: '不好意思，可以把资料发给我吗？', audioText: '恐れ入りますが、資料をお送りいただけますか。' },
              { text: 'かしこまりました。すぐにご用意いたします。', reading: 'かしこまりました。すぐに ごよういいたします。', translation: '明白了，我马上为您准备。', audioText: 'かしこまりました。すぐにご用意いたします。' },
              { text: 'よろしくお願いいたします。', reading: 'よろしく おねがいいたします。', translation: '拜托您了。', audioText: 'よろしくお願いいたします。' }
            ]
          }
        }
      ]
    }
  ]
};
