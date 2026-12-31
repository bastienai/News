// 韩语课程数据
export default {
  code: 'ko',
  name: '韩语',
  native_name: '한국어',
  flag: '🇰🇷',
  accent: '#6c5ce7',
  speech_code: 'ko-KR',
  description: '从谚文与问候入门，逐步掌握日常场景中的实用韩语表达。',
  order_index: 3,
  courses: [
    {
      level: 'A1',
      level_name: '入门',
      title: '韩语入门 · 谚文与问候',
      description: '认识谚文，学会最基础的问候、感谢与自我介绍，敢开口说第一句韩语。',
      order_index: 1,
      lessons: [
        {
          type: 'vocabulary',
          title: '基础问候语',
          summary: '学习 8 个高频问候与礼貌表达',
          duration_min: 8,
          xp_reward: 20,
          content: {
            intro: '问候是任何对话的开始。先记住这些最常用的韩语表达，让交流自然打开。',
            items: [
              { word: '안녕하세요', reading: 'annyeonghaseyo', meaning: '你好', example: '안녕하세요, 만나서 반갑습니다.', exampleTranslation: '你好，很高兴见到你。', audioText: '안녕하세요' },
              { word: '안녕히 가세요', reading: 'annyeonghi gaseyo', meaning: '再见（对离开的人说）', example: '안녕히 가세요, 내일 봐요.', exampleTranslation: '再见，明天见。', audioText: '안녕히 가세요' },
              { word: '안녕히 계세요', reading: 'annyeonghi gyeseyo', meaning: '再见（对留下的人说）', example: '먼저 갈게요, 안녕히 계세요.', exampleTranslation: '我先走了，再见。', audioText: '안녕히 계세요' },
              { word: '감사합니다', reading: 'gamsahamnida', meaning: '谢谢', example: '도와주셔서 감사합니다.', exampleTranslation: '谢谢你的帮助。', audioText: '감사합니다' },
              { word: '죄송합니다', reading: 'joesonghamnida', meaning: '对不起', example: '늦어서 죄송합니다.', exampleTranslation: '对不起，我迟到了。', audioText: '죄송합니다' },
              { word: '실례합니다', reading: 'sillyehamnida', meaning: '打扰一下', example: '실례합니다, 역이 어디예요?', exampleTranslation: '打扰一下，车站在哪里？', audioText: '실례합니다' },
              { word: '네', reading: 'ne', meaning: '是、好的', example: '네, 맞아요.', exampleTranslation: '是的，没错。', audioText: '네' },
              { word: '아니요', reading: 'aniyo', meaning: '不是、不', example: '아니요, 괜찮아요.', exampleTranslation: '不，没关系。', audioText: '아니요' }
            ],
            quiz: [
              { question: '“你好”用韩语怎么说？', options: ['안녕히 가세요', '안녕하세요', '감사합니다', '죄송합니다'], answer: 1, explanation: '안녕하세요 是最常用的问候语，意为“你好”。' },
              { question: '别人帮了你，最合适的回应是？', options: ['죄송합니다', '실례합니다', '감사합니다', '안녕히 계세요'], answer: 2, explanation: '受到帮助时用 감사합니다 表示感谢。' },
              { question: '“실례합니다” 最接近下列哪个意思？', options: ['谢谢', '对不起我错了', '打扰一下', '再见'], answer: 2, explanation: '실례합니다 用于礼貌地引起对方注意或短暂打断。' },
              { question: '“네” 是什么意思？', options: ['不是', '谢谢', '是', '再见'], answer: 2, explanation: '네 表示肯定，意为“是、好的”。' }
            ]
          }
        },
        {
          type: 'grammar',
          title: '助词与“是”：은/는 · 이에요/예요',
          summary: '掌握韩语最基本的主题助词与判断句',
          duration_min: 10,
          xp_reward: 25,
          content: {
            explanation: '韩语句子靠助词连接成分。掌握主题助词 은/는、主格助词 이/가 以及表示“是”的 이에요/예요，就能说出最初级的句子。',
            points: [
              { rule: '은 / 는 主题助词', detail: '提示句子谈论的对象。前一词有收音时用 은，无收音时用 는。', examples: [{ text: '저는 학생이에요.', translation: '我是学生。' }, { text: '이것은 책이에요.', translation: '这是书。' }] },
              { rule: '이에요 / 예요（是）', detail: '接在名词后表示“是”。前一词有收音时用 이에요，无收音时用 예요。', examples: [{ text: '저는 의사예요.', translation: '我是医生。' }, { text: '이것은 물이에요.', translation: '这是水。' }] },
              { rule: '이 / 가 主格助词', detail: '标记句子的主语。前一词有收音时用 이，无收音时用 가。', examples: [{ text: '친구가 왔어요.', translation: '朋友来了。' }, { text: '물이 차가워요.', translation: '水很凉。' }] }
            ],
            exercises: [
              { question: '저는 학생___ .', options: ['예요', '이에요', '은', '가'], answer: 1, explanation: '학생 有收音，表示“是”用 이에요。' },
              { question: '저는 의사___ .', options: ['이에요', '예요', '가', '를'], answer: 1, explanation: '의사 无收音，表示“是”用 예요。' },
              { question: '친구___ 왔어요.（朋友来了）', options: ['는', '은', '가', '를'], answer: 2, explanation: '标记主语“朋友”，친구 无收音用 가。' },
              { question: '물___ 차가워요.（水很凉）', options: ['가', '이', '는', '를'], answer: 1, explanation: '标记主语“水”，물 有收音用 이。' }
            ]
          }
        },
        {
          type: 'speaking',
          title: '口语跟读 · 初次见面',
          summary: '跟读 4 句自我介绍与寒暄',
          duration_min: 8,
          xp_reward: 25,
          content: {
            tip: '韩语问候语调平缓，注意 안녕하세요 三个音节发音均匀；반갑습니다 结尾的 ㅂ니다 要读得干净利落。',
            sentences: [
              { text: '안녕하세요.', reading: 'annyeonghaseyo', translation: '你好。', audioText: '안녕하세요.' },
              { text: '제 이름은 왕리예요.', reading: 'je ireumeun wangniyeyo', translation: '我叫王丽。', audioText: '제 이름은 왕리예요.' },
              { text: '만나서 반갑습니다.', reading: 'mannaseo bangapseumnida', translation: '很高兴见到你。', audioText: '만나서 반갑습니다.' },
              { text: '저는 중국에서 왔어요.', reading: 'jeoneun jungugeseo wasseoyo', translation: '我来自中国。', audioText: '저는 중국에서 왔어요.' }
            ]
          }
        }
      ]
    },
    {
      level: 'A2',
      level_name: '初级',
      title: '韩语初级 · 日常场景',
      description: '在点餐、购物等真实场景中进行自然交流。',
      order_index: 2,
      lessons: [
        {
          type: 'vocabulary',
          title: '购物与点餐常用词',
          summary: '掌握价格、付款与点单相关词汇',
          duration_min: 8,
          xp_reward: 25,
          content: {
            intro: '购物与点餐场景中，价格、付款和点单是最常出现的三类词。',
            items: [
              { word: '얼마예요?', reading: 'eolmayeyo', meaning: '多少钱？', example: '이거 얼마예요?', exampleTranslation: '这个多少钱？', audioText: '얼마예요?' },
              { word: '비싸요', reading: 'bissayo', meaning: '贵', example: '너무 비싸요.', exampleTranslation: '太贵了。', audioText: '비싸요' },
              { word: '싸요', reading: 'ssayo', meaning: '便宜', example: '이거 싸요.', exampleTranslation: '这个很便宜。', audioText: '싸요' },
              { word: '할인', reading: 'harin', meaning: '折扣', example: '할인 있어요?', exampleTranslation: '有折扣吗？', audioText: '할인' },
              { word: '카드', reading: 'kadeu', meaning: '卡', example: '카드로 될까요?', exampleTranslation: '可以刷卡吗？', audioText: '카드' },
              { word: '현금', reading: 'hyeongeum', meaning: '现金', example: '현금으로 낼게요.', exampleTranslation: '我用现金付。', audioText: '현금' },
              { word: '영수증', reading: 'yeongsujeung', meaning: '收据', example: '영수증 주세요.', exampleTranslation: '请给我收据。', audioText: '영수증' },
              { word: '주문', reading: 'jumun', meaning: '点单', example: '주문할게요.', exampleTranslation: '我要点单。', audioText: '주문' }
            ],
            quiz: [
              { question: '“多少钱？”用韩语怎么说？', options: ['얼마예요?', '비싸요', '싸요', '주문'], answer: 0, explanation: '얼마예요? 用来询问价格。' },
              { question: '“收据”对应的词是？', options: ['카드', '현금', '영수증', '할인'], answer: 2, explanation: '영수증 意为收据。' },
              { question: '想说“太贵了”，应该用？', options: ['싸요', '비싸요', '할인', '주문'], answer: 1, explanation: '비싸요 表示“贵”。' }
            ]
          }
        },
        {
          type: 'grammar',
          title: '礼貌现在时：아요 / 어요',
          summary: '把动词和形容词变成日常敬语形式',
          duration_min: 10,
          xp_reward: 25,
          content: {
            explanation: '韩语动词和形容词的礼貌现在时，多在词干后加 아요/어요，是日常口语中最常用的语尾。选择哪一个取决于词干最后一个元音。',
            points: [
              { rule: '词干元音为 ㅏ / ㅗ → 아요', detail: '词干最后一个元音是 ㅏ 或 ㅗ 时接 아요。', examples: [{ text: '가다 → 가요', translation: '去 → 去（敬语）' }, { text: '좋다 → 좋아요', translation: '好 → 很好' }] },
              { rule: '其他元音 → 어요', detail: '词干最后一个元音不是 ㅏ/ㅗ 时接 어요。', examples: [{ text: '먹다 → 먹어요', translation: '吃 → 吃（敬语）' }, { text: '읽다 → 읽어요', translation: '读 → 读（敬语）' }] },
              { rule: '하다 → 해요', detail: '词干以 하다 结尾时变为 해요。', examples: [{ text: '공부하다 → 공부해요', translation: '学习 → 学习（敬语）' }, { text: '하다 → 해요', translation: '做 → 做（敬语）' }] }
            ],
            exercises: [
              { question: '먹다 变成礼貌现在时是？', options: ['먹아요', '먹어요', '먹해요', '먹예요'], answer: 1, explanation: '먹 的词干元音是 ㅓ，接 어요。' },
              { question: '가다 变成礼貌现在时是？', options: ['가아요', '가어요', '가요', '해요'], answer: 2, explanation: '词干元音是 ㅏ，接 아요 并缩合为 가요。' },
              { question: '공부하다 的礼貌现在时是？', options: ['공부아요', '공부어요', '공부해요', '공부예요'], answer: 2, explanation: '词干以 하다 结尾，变为 해요。' },
              { question: '下列哪个形式正确？', options: ['좋어요', '좋아요', '좋해요', '좋예요'], answer: 1, explanation: '좋 的词干元音是 ㅗ，接 아요 得到 좋아요。' }
            ]
          }
        },
        {
          type: 'listening',
          title: '听力训练 · 点餐',
          summary: '听懂一段简短的餐厅点餐对话',
          duration_min: 8,
          xp_reward: 25,
          content: {
            audioText: '어서 오세요. 뭐 드시겠어요? 비빔밥 하나 주세요. 음료는요? 콜라 주세요. 네, 잠시만 기다려 주세요.',
            translation: '欢迎光临。您想吃点什么？请给我一份拌饭。要饮料吗？请给我可乐。好的，请稍等。',
            transcript: [
              { text: '어서 오세요. 뭐 드시겠어요?', translation: '欢迎光临，您想吃点什么？' },
              { text: '비빔밥 하나 주세요.', translation: '请给我一份拌饭。' },
              { text: '음료는요? 콜라 주세요.', translation: '要饮料吗？请给我可乐。' },
              { text: '네, 잠시만 기다려 주세요.', translation: '好的，请稍等。' }
            ],
            questions: [
              { question: '客人点了什么主食？', options: ['김치찌개', '비빔밥', '불고기', '라면'], answer: 1, explanation: '客人说 비빔밥 하나 주세요，点了拌饭。' },
              { question: '客人要的饮料是什么？', options: ['물', '주스', '콜라', '커피'], answer: 2, explanation: '客人说 콜라 주세요，要可乐。' },
              { question: '店员最后说了什么？', options: ['请稍等', '欢迎光临', '谢谢', '再见'], answer: 0, explanation: '잠시만 기다려 주세요 意为“请稍等”。' }
            ]
          }
        }
      ]
    }
  ]
};
