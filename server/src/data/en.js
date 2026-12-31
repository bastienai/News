// 英语课程数据
export default {
  code: 'en',
  name: '英语',
  native_name: 'English',
  flag: '🇬🇧',
  accent: '#4f7cff',
  speech_code: 'en-US',
  description: '全球通用语言，从日常交流到职场表达的分级学习体系。',
  order_index: 1,
  courses: [
    {
      level: 'A1',
      level_name: '入门',
      title: '英语入门 · 日常问候',
      description: '掌握最基础的问候、自我介绍与礼貌用语，敢开口说第一句英语。',
      order_index: 1,
      lessons: [
        {
          type: 'vocabulary',
          title: '基础问候语',
          summary: '学习 8 个高频问候与道别表达',
          duration_min: 8,
          xp_reward: 20,
          content: {
            intro: '问候是任何对话的开始。先记住这些最常用的表达，让交流自然打开。',
            items: [
              { word: 'hello', reading: '/həˈloʊ/', meaning: '你好', example: 'Hello, nice to meet you.', exampleTranslation: '你好，很高兴认识你。', audioText: 'Hello' },
              { word: 'good morning', reading: '/ɡʊd ˈmɔːrnɪŋ/', meaning: '早上好', example: 'Good morning, everyone!', exampleTranslation: '大家早上好！', audioText: 'Good morning' },
              { word: 'how are you', reading: '/haʊ ɑːr juː/', meaning: '你好吗', example: 'How are you today?', exampleTranslation: '你今天好吗？', audioText: 'How are you' },
              { word: 'thank you', reading: '/θæŋk juː/', meaning: '谢谢', example: 'Thank you for your help.', exampleTranslation: '谢谢你的帮助。', audioText: 'Thank you' },
              { word: 'please', reading: '/pliːz/', meaning: '请', example: 'Please sit down.', exampleTranslation: '请坐。', audioText: 'Please' },
              { word: 'sorry', reading: '/ˈsɑːri/', meaning: '对不起', example: 'Sorry, I am late.', exampleTranslation: '对不起，我迟到了。', audioText: 'Sorry' },
              { word: 'excuse me', reading: '/ɪkˈskjuːz miː/', meaning: '打扰一下', example: 'Excuse me, where is the station?', exampleTranslation: '打扰一下，车站在哪里？', audioText: 'Excuse me' },
              { word: 'goodbye', reading: '/ˌɡʊdˈbaɪ/', meaning: '再见', example: 'Goodbye, see you tomorrow.', exampleTranslation: '再见，明天见。', audioText: 'Goodbye' }
            ],
            quiz: [
              { question: '“早上好”用英语怎么说？', options: ['Good night', 'Good morning', 'Good luck', 'Good job'], answer: 1, explanation: 'morning 表示早晨，Good morning 即早上好。' },
              { question: '别人帮了你，最合适的回应是？', options: ['Sorry', 'Excuse me', 'Thank you', 'Goodbye'], answer: 2, explanation: '受到帮助时用 Thank you 表示感谢。' },
              { question: '“Excuse me” 最接近下列哪个意思？', options: ['打扰一下', '再见', '请坐', '对不起我错了'], answer: 0, explanation: 'Excuse me 用于礼貌地引起对方注意或短暂打断。' },
              { question: 'Which one means “please”?', options: ['请', '谢谢', '你好', '晚上好'], answer: 0, explanation: 'please 意为“请”，用于表达礼貌的请求。' }
            ]
          }
        },
        {
          type: 'grammar',
          title: 'be 动词：am / is / are',
          summary: '掌握英语最基本的“是”句型',
          duration_min: 10,
          xp_reward: 25,
          content: {
            explanation: 'be 动词是英语的骨架。不同主语搭配不同的 be 动词：I 配 am，第三人称单数配 is，其余配 are。',
            points: [
              { rule: 'I + am', detail: '第一人称单数用 am', examples: [{ text: 'I am a student.', translation: '我是一名学生。' }, { text: 'I am happy.', translation: '我很开心。' }] },
              { rule: 'He / She / It + is', detail: '第三人称单数用 is', examples: [{ text: 'She is my teacher.', translation: '她是我的老师。' }, { text: 'It is cold today.', translation: '今天很冷。' }] },
              { rule: 'You / We / They + are', detail: '复数与第二人称用 are', examples: [{ text: 'You are kind.', translation: '你很善良。' }, { text: 'They are friends.', translation: '他们是朋友。' }] }
            ],
            exercises: [
              { question: 'I ___ a doctor.', options: ['is', 'am', 'are', 'be'], answer: 1, explanation: '主语 I 搭配 am。' },
              { question: 'She ___ from Japan.', options: ['am', 'are', 'is', 'be'], answer: 2, explanation: 'She 是第三人称单数，用 is。' },
              { question: 'They ___ my classmates.', options: ['is', 'am', 'are', 'be'], answer: 2, explanation: 'They 是复数，用 are。' },
              { question: '选择正确的句子：', options: ['You is nice.', 'We am ready.', 'He are tall.', 'They are happy.'], answer: 3, explanation: '只有 They are happy. 的主谓一致正确。' }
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
            tip: '先听标准发音，再跟读。注意 hello 的重音在第二音节，thank 的 th 是咬舌音。',
            sentences: [
              { text: 'Hello, my name is Li Ming.', reading: '', translation: '你好，我叫李明。', audioText: 'Hello, my name is Li Ming.' },
              { text: 'Nice to meet you.', reading: '', translation: '很高兴认识你。', audioText: 'Nice to meet you.' },
              { text: 'I am from China.', reading: '', translation: '我来自中国。', audioText: 'I am from China.' },
              { text: 'What is your name?', reading: '', translation: '你叫什么名字？', audioText: 'What is your name?' }
            ]
          }
        },
        {
          type: 'listening',
          title: '听力训练 · 自我介绍',
          summary: '听懂一段简短的自我介绍',
          duration_min: 8,
          xp_reward: 25,
          content: {
            audioText: 'Hello. My name is Anna. I am from Canada. I am a teacher. Nice to meet you.',
            translation: '你好。我叫安娜。我来自加拿大。我是一名老师。很高兴认识你。',
            transcript: [
              { text: 'Hello. My name is Anna.', translation: '你好，我叫安娜。' },
              { text: 'I am from Canada.', translation: '我来自加拿大。' },
              { text: 'I am a teacher.', translation: '我是一名老师。' },
              { text: 'Nice to meet you.', translation: '很高兴认识你。' }
            ],
            questions: [
              { question: 'What is her name?', options: ['Anna', 'Li Ming', 'Canada', 'Teacher'], answer: 0, explanation: '文中明确说 My name is Anna。' },
              { question: 'Where is she from?', options: ['China', 'Canada', 'Japan', 'Korea'], answer: 1, explanation: 'I am from Canada. 她来自加拿大。' },
              { question: 'What is her job?', options: ['A student', 'A doctor', 'A teacher', 'An engineer'], answer: 2, explanation: 'I am a teacher. 她是老师。' }
            ]
          }
        }
      ]
    },
    {
      level: 'A2',
      level_name: '初级',
      title: '英语初级 · 生活场景',
      description: '在购物、问路、点餐等真实场景中自如交流。',
      order_index: 2,
      lessons: [
        {
          type: 'vocabulary',
          title: '购物常用词',
          summary: '掌握价格、尺寸与付款相关词汇',
          duration_min: 8,
          xp_reward: 25,
          content: {
            intro: '购物场景中，价格、尺寸和付款是最常出现的三类词。',
            items: [
              { word: 'price', reading: '/praɪs/', meaning: '价格', example: 'What is the price?', exampleTranslation: '价格是多少？', audioText: 'Price' },
              { word: 'discount', reading: '/ˈdɪskaʊnt/', meaning: '折扣', example: 'Is there any discount?', exampleTranslation: '有折扣吗？', audioText: 'Discount' },
              { word: 'size', reading: '/saɪz/', meaning: '尺码', example: 'Do you have a larger size?', exampleTranslation: '有更大的尺码吗？', audioText: 'Size' },
              { word: 'cash', reading: '/kæʃ/', meaning: '现金', example: 'Can I pay in cash?', exampleTranslation: '我可以付现金吗？', audioText: 'Cash' },
              { word: 'receipt', reading: '/rɪˈsiːt/', meaning: '收据', example: 'Keep the receipt, please.', exampleTranslation: '请保留收据。', audioText: 'Receipt' },
              { word: 'try on', reading: '/traɪ ɑːn/', meaning: '试穿', example: 'May I try it on?', exampleTranslation: '我可以试穿吗？', audioText: 'Try on' }
            ],
            quiz: [
              { question: '“折扣”对应的单词是？', options: ['price', 'discount', 'receipt', 'cash'], answer: 1, explanation: 'discount 意为折扣。' },
              { question: '想试穿衣服时该说？', options: ['May I try it on?', 'May I pay?', 'May I leave?', 'May I sit?'], answer: 0, explanation: 'try on 表示试穿。' },
              { question: '付款后通常会说 “Keep the ___”。', options: ['size', 'price', 'receipt', 'discount'], answer: 2, explanation: 'receipt 即收据。' }
            ]
          }
        },
        {
          type: 'grammar',
          title: '一般现在时',
          summary: '描述习惯与事实的时态',
          duration_min: 10,
          xp_reward: 25,
          content: {
            explanation: '一般现在时用于描述经常发生的动作、习惯或客观事实。第三人称单数时动词要加 -s / -es。',
            points: [
              { rule: '主语 + 动词原形', detail: 'I / You / We / They 用动词原形', examples: [{ text: 'I work every day.', translation: '我每天工作。' }, { text: 'They play football.', translation: '他们踢足球。' }] },
              { rule: '第三人称单数 + 动词 -s', detail: 'He / She / It 后动词加 s', examples: [{ text: 'She likes coffee.', translation: '她喜欢咖啡。' }, { text: 'He goes to school.', translation: '他去上学。' }] },
              { rule: '否定与疑问用 do / does', detail: '借助助动词构成否定和疑问', examples: [{ text: 'She does not like tea.', translation: '她不喜欢茶。' }, { text: 'Do you speak English?', translation: '你说英语吗？' }] }
            ],
            exercises: [
              { question: 'He ___ to work by bus.', options: ['go', 'goes', 'going', 'went'], answer: 1, explanation: '第三人称单数，go 变 goes。' },
              { question: '___ they live in Beijing?', options: ['Do', 'Does', 'Is', 'Are'], answer: 0, explanation: '主语 they 用 Do 提问。' },
              { question: 'She ___ not like fish.', options: ['do', 'does', 'is', 'are'], answer: 1, explanation: '第三人称单数否定用 does not。' },
              { question: 'We ___ English every day.', options: ['studies', 'study', 'studying', 'studied'], answer: 1, explanation: '主语 We 用动词原形 study。' }
            ]
          }
        },
        {
          type: 'listening',
          title: '听力训练 · 问路',
          summary: '听懂一段问路对话',
          duration_min: 8,
          xp_reward: 25,
          content: {
            audioText: 'Excuse me, how can I get to the library? Go straight and turn left at the bank. Thank you very much. You are welcome.',
            translation: '打扰一下，请问怎么去图书馆？一直走，在银行那里左转。非常感谢。不客气。',
            transcript: [
              { text: 'Excuse me, how can I get to the library?', translation: '打扰一下，请问怎么去图书馆？' },
              { text: 'Go straight and turn left at the bank.', translation: '一直走，在银行处左转。' },
              { text: 'Thank you very much.', translation: '非常感谢。' },
              { text: 'You are welcome.', translation: '不客气。' }
            ],
            questions: [
              { question: 'Where does the person want to go?', options: ['The bank', 'The library', 'The school', 'The park'], answer: 1, explanation: '询问 how can I get to the library。' },
              { question: 'Where should they turn?', options: ['At the bank', 'At the library', 'At the park', 'At the school'], answer: 0, explanation: 'turn left at the bank，在银行处左转。' },
              { question: 'Is the library far away?', options: ['It is far', 'It is nearby', 'Not mentioned clearly', 'It is closed'], answer: 1, explanation: '只需直走再左转，说明很近。' }
            ]
          }
        },
        {
          type: 'speaking',
          title: '口语跟读 · 点餐',
          summary: '跟读餐厅点餐常用句',
          duration_min: 8,
          xp_reward: 25,
          content: {
            tip: '注意连读：Can I have 读作 /kən aɪ hæv/，语速自然一些。',
            sentences: [
              { text: 'A table for two, please.', reading: '', translation: '请给我一张两人桌。', audioText: 'A table for two, please.' },
              { text: 'Can I have the menu?', reading: '', translation: '可以给我菜单吗？', audioText: 'Can I have the menu?' },
              { text: 'I would like a cup of coffee.', reading: '', translation: '我想要一杯咖啡。', audioText: 'I would like a cup of coffee.' },
              { text: 'The bill, please.', reading: '', translation: '请结账。', audioText: 'The bill, please.' }
            ]
          }
        }
      ]
    },
    {
      level: 'B1',
      level_name: '中级',
      title: '英语中级 · 职场沟通',
      description: '在会议、电话和邮件场景中进行得体而专业的表达。',
      order_index: 3,
      lessons: [
        {
          type: 'vocabulary',
          title: '职场高频表达',
          summary: '会议与协作中的常用短语',
          duration_min: 10,
          xp_reward: 30,
          content: {
            intro: '职场英语讲究简洁与礼貌，这些短语能让你的表达更专业。',
            items: [
              { word: 'deadline', reading: '/ˈdedlaɪn/', meaning: '截止日期', example: 'The deadline is next Friday.', exampleTranslation: '截止日期是下周五。', audioText: 'Deadline' },
              { word: 'follow up', reading: '/ˈfɑːloʊ ʌp/', meaning: '跟进', example: 'I will follow up with the client.', exampleTranslation: '我会跟进客户。', audioText: 'Follow up' },
              { word: 'schedule', reading: '/ˈskedʒuːl/', meaning: '安排、日程', example: 'Let us schedule a meeting.', exampleTranslation: '我们来安排一次会议吧。', audioText: 'Schedule' },
              { word: 'in charge of', reading: '/ɪn tʃɑːrdʒ əv/', meaning: '负责', example: 'She is in charge of the project.', exampleTranslation: '她负责这个项目。', audioText: 'In charge of' },
              { word: 'on track', reading: '/ɑːn træk/', meaning: '按计划进行', example: 'Everything is on track.', exampleTranslation: '一切按计划进行。', audioText: 'On track' },
              { word: 'circle back', reading: '/ˈsɜːrkl bæk/', meaning: '稍后再讨论', example: 'Let us circle back later.', exampleTranslation: '我们稍后再讨论。', audioText: 'Circle back' }
            ],
            quiz: [
              { question: '“截止日期”是哪个词？', options: ['schedule', 'deadline', 'on track', 'follow up'], answer: 1, explanation: 'deadline 表示截止日期。' },
              { question: '项目进展顺利，可以说 “We are ___.”', options: ['on track', 'in charge', 'follow up', 'circle back'], answer: 0, explanation: 'on track 表示按计划顺利进行。' },
              { question: '“负责某事”用哪个短语？', options: ['on track', 'in charge of', 'follow up', 'deadline'], answer: 1, explanation: 'be in charge of 表示负责某事。' }
            ]
          }
        },
        {
          type: 'grammar',
          title: '现在完成时',
          summary: '表达经历与已完成动作对现在的影响',
          duration_min: 12,
          xp_reward: 30,
          content: {
            explanation: '现在完成时（have/has + 过去分词）连接过去与现在，用于表达经历、已完成的动作或持续到现在的状态。',
            points: [
              { rule: 'have / has + 过去分词', detail: '强调与现在的关联', examples: [{ text: 'I have finished the report.', translation: '我已经完成了报告。' }, { text: 'She has been to London.', translation: '她去过伦敦。' }] },
              { rule: '常搭配 already / yet / ever / never', detail: 'already 用于肯定，yet 用于否定与疑问', examples: [{ text: 'Have you ever tried sushi?', translation: '你吃过寿司吗？' }, { text: 'I have not seen it yet.', translation: '我还没看过。' }] },
              { rule: 'since / for 表持续', detail: 'since 接时间点，for 接时间段', examples: [{ text: 'I have worked here for three years.', translation: '我在这里工作三年了。' }, { text: 'She has lived here since 2020.', translation: '她自 2020 年起住在这里。' }] }
            ],
            exercises: [
              { question: 'I ___ just finished my homework.', options: ['have', 'has', 'am', 'was'], answer: 0, explanation: '主语 I 用 have + 过去分词。' },
              { question: 'She has ___ to Paris twice.', options: ['go', 'went', 'gone', 'going'], answer: 2, explanation: 'have/has + 过去分词 gone。' },
              { question: 'Have you ___ eaten lunch?', options: ['yet', 'already', 'ever', 'since'], answer: 1, explanation: '肯定疑问句中常用 already 表示“已经”。' },
              { question: 'We have known each other ___ 2015.', options: ['for', 'since', 'from', 'at'], answer: 1, explanation: 'since 接具体时间点。' }
            ]
          }
        },
        {
          type: 'listening',
          title: '听力训练 · 电话会议',
          summary: '听懂一段简短的商务电话',
          duration_min: 10,
          xp_reward: 30,
          content: {
            audioText: 'Good morning. This is David from the marketing team. I am calling to confirm our meeting on Thursday. Could you please send me the latest report before then? Thank you.',
            translation: '早上好，我是市场部的 David。我打电话是想确认我们周四的会议。能否在那之前把最新的报告发给我？谢谢。',
            transcript: [
              { text: 'This is David from the marketing team.', translation: '我是市场部的 David。' },
              { text: 'I am calling to confirm our meeting on Thursday.', translation: '我打电话是想确认周四的会议。' },
              { text: 'Could you please send me the latest report?', translation: '能否把最新的报告发给我？' }
            ],
            questions: [
              { question: 'Why is David calling?', options: ['To cancel a meeting', 'To confirm a meeting', 'To complain', 'To say goodbye'], answer: 1, explanation: 'I am calling to confirm our meeting。' },
              { question: 'When is the meeting?', options: ['Monday', 'Wednesday', 'Thursday', 'Friday'], answer: 2, explanation: 'our meeting on Thursday。' },
              { question: 'What does he want?', options: ['The latest report', 'A new client', 'A vacation', 'A laptop'], answer: 0, explanation: 'send me the latest report。' }
            ]
          }
        },
        {
          type: 'speaking',
          title: '口语跟读 · 会议表达',
          summary: '跟读会议中常见的礼貌表达',
          duration_min: 10,
          xp_reward: 30,
          content: {
            tip: '职场表达要礼貌得体，多用 Could you / I would like to 等委婉句式。',
            sentences: [
              { text: 'Could I add one point here?', reading: '', translation: '我可以补充一点吗？', audioText: 'Could I add one point here?' },
              { text: 'I would like to share my thoughts.', reading: '', translation: '我想分享一下我的想法。', audioText: 'I would like to share my thoughts.' },
              { text: 'Let us circle back to this later.', reading: '', translation: '我们稍后再讨论这一点。', audioText: 'Let us circle back to this later.' },
              { text: 'Thank you for your time today.', reading: '', translation: '感谢大家今天的时间。', audioText: 'Thank you for your time today.' }
            ]
          }
        }
      ]
    }
  ]
};
