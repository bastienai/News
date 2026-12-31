// 法语课程数据
export default {
  code: 'fr',
  name: '法语',
  native_name: 'Français',
  flag: '🇫🇷',
  accent: '#2e86de',
  speech_code: 'fr-FR',
  description: '从优雅的问候到日常交流，循序掌握地道法语表达。',
  order_index: 5,
  courses: [
    {
      level: 'A1',
      level_name: '入门',
      title: '法语入门 · 问候与自我介绍',
      description: '学会最基础的问候、礼貌用语与“是”的表达，鼓起勇气开口说法语。',
      order_index: 1,
      lessons: [
        {
          type: 'vocabulary',
          title: '基础问候语',
          summary: '学习 8 个高频问候与道别表达',
          duration_min: 8,
          xp_reward: 20,
          content: {
            intro: '问候是任何对话的起点。先记住这些常用表达，让交流自然地打开。',
            items: [
              { word: 'bonjour', reading: '/bɔ̃.ʒuʁ/', meaning: '你好', example: 'Bonjour, comment allez-vous ?', exampleTranslation: '你好，您好吗？', audioText: 'Bonjour' },
              { word: 'salut', reading: '/sa.ly/', meaning: '嗨（非正式）', example: 'Salut, ça va ?', exampleTranslation: '嗨，最近好吗？', audioText: 'Salut' },
              { word: 'bonsoir', reading: '/bɔ̃.swaʁ/', meaning: '晚上好', example: 'Bonsoir, madame.', exampleTranslation: '晚上好，女士。', audioText: 'Bonsoir' },
              { word: 'au revoir', reading: '/o ʁə.vwaʁ/', meaning: '再见', example: 'Au revoir, à demain !', exampleTranslation: '再见，明天见！', audioText: 'Au revoir' },
              { word: 'merci', reading: '/mɛʁ.si/', meaning: '谢谢', example: 'Merci beaucoup.', exampleTranslation: '非常感谢。', audioText: 'Merci' },
              { word: "s'il vous plaît", reading: '/sil vu plɛ/', meaning: '请', example: "Un café, s'il vous plaît.", exampleTranslation: '请给我一杯咖啡。', audioText: "S'il vous plaît" },
              { word: 'pardon', reading: '/paʁ.dɔ̃/', meaning: '对不起', example: 'Pardon, je suis en retard.', exampleTranslation: '对不起，我迟到了。', audioText: 'Pardon' },
              { word: 'excusez-moi', reading: '/ɛks.ky.ze mwa/', meaning: '打扰一下', example: 'Excusez-moi, où est la gare ?', exampleTranslation: '打扰一下，车站在哪里？', audioText: 'Excusez-moi' }
            ],
            quiz: [
              { question: '“晚上好”用法语怎么说？', options: ['Bonjour', 'Bonsoir', 'Salut', 'Merci'], answer: 1, explanation: 'soir 表示晚上，Bonsoir 即晚上好。' },
              { question: '别人帮了你，最合适的回应是？', options: ['Pardon', 'Merci', 'Au revoir', 'Salut'], answer: 1, explanation: '受到帮助时用 Merci 表示感谢。' },
              { question: '“打扰一下”对应的表达是？', options: ['Excusez-moi', 'Bonjour', 'Merci', 'Au revoir'], answer: 0, explanation: 'Excusez-moi 用于礼貌地引起对方注意。' },
              { question: '下列哪个词表示“再见”？', options: ['Bonsoir', 'Merci', 'Au revoir', 'Salut'], answer: 2, explanation: 'Au revoir 意为再见。' }
            ]
          }
        },
        {
          type: 'grammar',
          title: '动词 être：是',
          summary: '掌握法语最基本的“是”句型',
          duration_min: 10,
          xp_reward: 25,
          content: {
            explanation: 'être（是）是法语中最基础的动词。不同主语需要不同的变位形式，必须牢牢记住。',
            points: [
              { rule: 'je suis / tu es', detail: '第一人称与第二人称单数', examples: [{ text: 'Je suis étudiant.', translation: '我是学生。' }, { text: 'Tu es gentil.', translation: '你很友善。' }] },
              { rule: 'il est / elle est', detail: '第三人称单数', examples: [{ text: 'Il est professeur.', translation: '他是老师。' }, { text: 'Elle est contente.', translation: '她很开心。' }] },
              { rule: 'nous sommes / vous êtes', detail: '第一人称复数与第二人称', examples: [{ text: 'Nous sommes amis.', translation: '我们是朋友。' }, { text: 'Vous êtes prêt ?', translation: '您准备好了吗？' }] },
              { rule: 'ils sont / elles sont', detail: '第三人称复数', examples: [{ text: 'Ils sont à la maison.', translation: '他们在家。' }, { text: 'Elles sont voisines.', translation: '她们是邻居。' }] }
            ],
            exercises: [
              { question: 'Je ___ étudiant.', options: ['es', 'suis', 'est', 'sommes'], answer: 1, explanation: '主语 je 搭配 suis。' },
              { question: 'Elle ___ française.', options: ['est', 'suis', 'es', 'sont'], answer: 0, explanation: '主语 elle 是第三人称单数，用 est。' },
              { question: 'Nous ___ amis.', options: ['sont', 'êtes', 'sommes', 'est'], answer: 2, explanation: '主语 nous 用 sommes。' },
              { question: '选择正确的句子：', options: ['Tu est gentil.', 'Il suis là.', 'Vous êtes prêt.', 'Je sont content.'], answer: 2, explanation: '只有 Vous êtes prêt. 的主谓变位正确。' }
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
            tip: '先听标准发音，再跟读。注意法语中 je 在元音前会省音为 j’，如 j’ai、j’habite。',
            sentences: [
              { text: "Bonjour, je m'appelle Li Ming.", reading: '', translation: '你好，我叫李明。', audioText: "Bonjour, je m'appelle Li Ming." },
              { text: 'Enchanté de vous rencontrer.', reading: '', translation: '很高兴认识您。', audioText: 'Enchanté de vous rencontrer.' },
              { text: 'Je viens de Chine.', reading: '', translation: '我来自中国。', audioText: 'Je viens de Chine.' },
              { text: 'Comment vous appelez-vous ?', reading: '', translation: '您怎么称呼？', audioText: 'Comment vous appelez-vous ?' }
            ]
          }
        }
      ]
    },
    {
      level: 'A2',
      level_name: '初级',
      title: '法语初级 · 生活场景',
      description: '在购物、点单等真实场景中，用简单的法语自如交流。',
      order_index: 2,
      lessons: [
        {
          type: 'vocabulary',
          title: '购物常用词',
          summary: '掌握价格、尺码与付款相关词汇',
          duration_min: 8,
          xp_reward: 25,
          content: {
            intro: '在商店与市场购物时，价格、尺码和付款是最常出现的三类词。',
            items: [
              { word: 'prix', reading: '/pʁi/', meaning: '价格', example: 'Quel est le prix ?', exampleTranslation: '价格是多少？', audioText: 'Prix' },
              { word: 'réduction', reading: '/ʁe.dyk.sjɔ̃/', meaning: '折扣', example: 'Il y a une réduction ?', exampleTranslation: '有折扣吗？', audioText: 'Réduction' },
              { word: 'taille', reading: '/taj/', meaning: '尺码', example: 'Avez-vous une plus grande taille ?', exampleTranslation: '有更大的尺码吗？', audioText: 'Taille' },
              { word: 'espèces', reading: '/ɛs.pɛs/', meaning: '现金', example: 'Je paie en espèces.', exampleTranslation: '我用现金付款。', audioText: 'Espèces' },
              { word: 'reçu', reading: '/ʁə.sy/', meaning: '收据', example: "Gardez le reçu, s'il vous plaît.", exampleTranslation: '请保留收据。', audioText: 'Reçu' },
              { word: 'essayer', reading: '/e.se.je/', meaning: '试穿', example: 'Puis-je essayer ?', exampleTranslation: '我可以试穿吗？', audioText: 'Essayer' },
              { word: 'marché', reading: '/maʁ.ʃe/', meaning: '市场', example: 'Je vais au marché le samedi.', exampleTranslation: '我周六去市场。', audioText: 'Marché' },
              { word: 'cher', reading: '/ʃɛʁ/', meaning: '贵的', example: "C'est trop cher.", exampleTranslation: '这太贵了。', audioText: 'Cher' }
            ],
            quiz: [
              { question: '“折扣”对应的法语单词是？', options: ['prix', 'réduction', 'taille', 'reçu'], answer: 1, explanation: 'réduction 意为折扣。' },
              { question: '想试穿衣服时该说？', options: ['Puis-je essayer ?', 'Gardez le reçu ?', 'Quel est le prix ?', 'Je paie en espèces.'], answer: 0, explanation: 'essayer 表示试穿。' },
              { question: '“用现金付款”是 “Je paie en ___.”', options: ['prix', 'taille', 'espèces', 'marché'], answer: 2, explanation: 'en espèces 表示用现金付款。' },
              { question: '“这太贵了”用法语怎么说？', options: ["C'est trop cher.", 'Quel est le prix ?', 'Je vais au marché.', 'Puis-je essayer ?'], answer: 0, explanation: 'cher 意为贵的。' }
            ]
          }
        },
        {
          type: 'grammar',
          title: '第一组动词现在时',
          summary: '以 -er 结尾动词的变位规则',
          duration_min: 10,
          xp_reward: 25,
          content: {
            explanation: '以 -er 结尾的动词（如 parler 说话）属于第一组动词，是法语中数量最多、变位最规律的一类。去掉词尾 -er，再加上对应人称的词尾即可。',
            points: [
              { rule: 'je / tu / il elle 词尾为 -e / -es / -e', detail: '三人称单数词尾读音相近', examples: [{ text: 'Je parle français.', translation: '我讲法语。' }, { text: 'Tu parles vite.', translation: '你说得很快。' }] },
              { rule: 'nous parlons / vous parlez', detail: '复数第一、二人称词尾为 -ons / -ez', examples: [{ text: 'Nous parlons anglais.', translation: '我们讲英语。' }, { text: 'Vous parlez bien.', translation: '您说得好。' }] },
              { rule: 'ils / elles parlent', detail: '第三人称复数词尾为 -ent（不发音）', examples: [{ text: 'Ils parlent chinois.', translation: '他们讲中文。' }, { text: 'Elles parlent fort.', translation: '她们说话很大声。' }] }
            ],
            exercises: [
              { question: 'Je ___ français tous les jours.', options: ['parle', 'parles', 'parlons', 'parlez'], answer: 0, explanation: '主语 je 用 parle。' },
              { question: 'Nous ___ anglais.', options: ['parle', 'parlons', 'parlez', 'parlent'], answer: 1, explanation: '主语 nous 用 parlons。' },
              { question: 'Vous ___ très bien.', options: ['parle', 'parles', 'parlez', 'parlent'], answer: 2, explanation: '主语 vous 用 parlez。' },
              { question: '选择正确的句子：', options: ['Ils parle chinois.', 'Elle parlons ici.', 'Tu parles vite.', 'Nous parles fort.'], answer: 2, explanation: '只有 Tu parles vite. 的动词变位正确。' }
            ]
          }
        },
        {
          type: 'listening',
          title: '听力训练 · 在店里点单',
          summary: '听懂一段简短的买早餐对话',
          duration_min: 8,
          xp_reward: 25,
          content: {
            audioText: "Bonjour, je voudrais un croissant et un café, s'il vous plaît. Très bien, c'est tout ? Oui, c'est tout. Ça fait cinq euros. Voilà. Merci, au revoir.",
            translation: '你好，我想要一个可颂和一杯咖啡，谢谢。好的，就这些吗？是的，就这些。一共五欧元。给您。谢谢，再见。',
            transcript: [
              { text: "Bonjour, je voudrais un croissant et un café, s'il vous plaît.", translation: '你好，我想要一个可颂和一杯咖啡，谢谢。' },
              { text: "Très bien, c'est tout ?", translation: '好的，就这些吗？' },
              { text: "Oui, c'est tout. Ça fait cinq euros.", translation: '是的，就这些。一共五欧元。' },
              { text: 'Merci, au revoir.', translation: '谢谢，再见。' }
            ],
            questions: [
              { question: 'Que commande la personne ?', options: ['Un croissant et un café', 'Du pain et du thé', 'Un gâteau et un jus', 'Un sandwich et une soupe'], answer: 0, explanation: 'je voudrais un croissant et un café。' },
              { question: 'Combien ça coûte ?', options: ['Deux euros', 'Cinq euros', 'Dix euros', 'Quinze euros'], answer: 1, explanation: 'Ça fait cinq euros，一共五欧元。' },
              { question: 'Que dit la personne à la fin ?', options: ['Merci, au revoir', 'Bonjour', 'Bonsoir', 'Pardon'], answer: 0, explanation: '结尾说的是 Merci, au revoir。' }
            ]
          }
        }
      ]
    }
  ]
};
