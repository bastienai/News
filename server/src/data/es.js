// 西班牙语课程数据
export default {
  code: 'es',
  name: '西班牙语',
  native_name: 'Español',
  flag: '🇪🇸',
  accent: '#ff9f43',
  speech_code: 'es-ES',
  description: '热情洋溢的罗曼语，从日常问候到生活场景的分级学习体系。',
  order_index: 4,
  courses: [
    {
      level: 'A1',
      level_name: '入门',
      title: '西班牙语入门 · 日常问候',
      description: '掌握最基础的问候、自我介绍与冠词用法，敢开口说第一句西班牙语。',
      order_index: 1,
      lessons: [
        {
          type: 'vocabulary',
          title: '基础问候语',
          summary: '学习 8 个高频问候与礼貌用语',
          duration_min: 8,
          xp_reward: 20,
          content: {
            intro: '问候是任何对话的开始。先记住这些最常用的表达，让交流自然打开。',
            items: [
              { word: 'hola', reading: '/ˈola/', meaning: '你好', example: '¡Hola! ¿Cómo estás?', exampleTranslation: '你好！你怎么样？', audioText: 'Hola' },
              { word: 'buenos días', reading: '/ˈbwenos ˈdias/', meaning: '早上好', example: 'Buenos días, señora García.', exampleTranslation: '早上好，加西亚女士。', audioText: 'Buenos días' },
              { word: 'buenas tardes', reading: '/ˈbwenas ˈtaɾðes/', meaning: '下午好', example: 'Buenas tardes, ¿tiene una mesa?', exampleTranslation: '下午好，请问有桌子吗？', audioText: 'Buenas tardes' },
              { word: 'buenas noches', reading: '/ˈbwenas ˈnotʃes/', meaning: '晚上好；晚安', example: 'Buenas noches, hasta mañana.', exampleTranslation: '晚安，明天见。', audioText: 'Buenas noches' },
              { word: 'gracias', reading: '/ˈɡɾasjas/', meaning: '谢谢', example: 'Muchas gracias por tu ayuda.', exampleTranslation: '非常感谢你的帮助。', audioText: 'Gracias' },
              { word: 'por favor', reading: '/poɾ faˈβoɾ/', meaning: '请', example: 'Un café, por favor.', exampleTranslation: '请给我一杯咖啡。', audioText: 'Por favor' },
              { word: 'perdón', reading: '/peɾˈðon/', meaning: '对不起；打扰一下', example: 'Perdón, ¿dónde está el baño?', exampleTranslation: '打扰一下，洗手间在哪里？', audioText: 'Perdón' },
              { word: 'adiós', reading: '/aˈðjos/', meaning: '再见', example: 'Adiós, ¡hasta luego!', exampleTranslation: '再见，回头见！', audioText: 'Adiós' }
            ],
            quiz: [
              { question: '“早上好”用西班牙语怎么说？', options: ['Buenas noches', 'Buenos días', 'Buenas tardes', 'Adiós'], answer: 1, explanation: 'días 表示白天，Buenos días 即早上好。' },
              { question: '别人帮了你，最合适的回应是？', options: ['Perdón', 'Por favor', 'Gracias', 'Adiós'], answer: 2, explanation: '受到帮助时用 Gracias 表示感谢。' },
              { question: '“Por favor” 最接近下列哪个意思？', options: ['请', '再见', '谢谢', '对不起'], answer: 0, explanation: 'por favor 意为“请”，用于礼貌地提出请求。' },
              { question: '晚上道别时说的 “晚安” 是？', options: ['Buenos días', 'Buenas tardes', 'Buenas noches', 'Hasta luego'], answer: 2, explanation: 'noches 表示夜晚，Buenas noches 用于晚上问候或道晚安。' }
            ]
          }
        },
        {
          type: 'grammar',
          title: '名词的性与定冠词 el / la',
          summary: '掌握西班牙语名词的阴阳性与冠词搭配',
          duration_min: 10,
          xp_reward: 25,
          content: {
            explanation: '西班牙语的名词分阳性和阴性，定冠词与不定冠词都要随之变化。掌握这一点是造出正确句子的关键。',
            points: [
              { rule: '阳性名词 + el / un', detail: '多以 -o 结尾的名词为阳性，用 el 或 un。', examples: [{ text: 'el libro', translation: '这本书' }, { text: 'un chico', translation: '一个男孩' }] },
              { rule: '阴性名词 + la / una', detail: '多以 -a 结尾的名词为阴性，用 la 或 una。', examples: [{ text: 'la casa', translation: '这座房子' }, { text: 'una mesa', translation: '一张桌子' }] },
              { rule: '复数 + los / las', detail: '名词变复数后，定冠词用 los（阳性）或 las（阴性）。', examples: [{ text: 'los libros', translation: '这些书' }, { text: 'las casas', translation: '这些房子' }] }
            ],
            exercises: [
              { question: '___ libro es nuevo.', options: ['La', 'El', 'Los', 'Las'], answer: 1, explanation: 'libro 以 -o 结尾为阳性单数，用 El。' },
              { question: 'Quiero ___ mesa, por favor.', options: ['un', 'una', 'unos', 'unas'], answer: 1, explanation: 'mesa 是阴性单数，用 una。' },
              { question: '___ casas son grandes.', options: ['El', 'La', 'Los', 'Las'], answer: 3, explanation: 'casas 是阴性复数，用 Las。' },
              { question: '选择正确的一项：', options: ['el casa', 'la libro', 'el chico', 'los mesa'], answer: 2, explanation: 'chico 为阳性名词，搭配 el，即 el chico。' }
            ]
          }
        },
        {
          type: 'speaking',
          title: '口语跟读 · 初次见面',
          summary: '跟读 5 句自我介绍与寒暄',
          duration_min: 8,
          xp_reward: 25,
          content: {
            tip: '注意西班牙语的 h 不发音，hola 读作 /ˈola/；ll 发 /ʝ/ 音，j 是喉音。',
            sentences: [
              { text: '¡Hola! Me llamo Li Ming.', reading: '', translation: '你好！我叫李明。', audioText: '¡Hola! Me llamo Li Ming.' },
              { text: 'Soy de China.', reading: '', translation: '我来自中国。', audioText: 'Soy de China.' },
              { text: 'Mucho gusto.', reading: '', translation: '很高兴认识你。', audioText: 'Mucho gusto.' },
              { text: '¿Cómo te llamas?', reading: '', translation: '你叫什么名字？', audioText: '¿Cómo te llamas?' },
              { text: 'Encantado de conocerte.', reading: '', translation: '很高兴认识你。（男性用语）', audioText: 'Encantado de conocerte.' }
            ]
          }
        }
      ]
    },
    {
      level: 'A2',
      level_name: '初级',
      title: '西班牙语初级 · 生活场景',
      description: '在购物、点餐等真实场景中自如交流，并掌握动词变位。',
      order_index: 2,
      lessons: [
        {
          type: 'vocabulary',
          title: '购物常用词',
          summary: '掌握价格、尺码与付款相关词汇',
          duration_min: 8,
          xp_reward: 25,
          content: {
            intro: '在西班牙购物时，价格、尺码和付款方式是最常遇到的三类词。',
            items: [
              { word: 'precio', reading: '/ˈpɾeθjo/', meaning: '价格', example: '¿Cuál es el precio?', exampleTranslation: '价格是多少？', audioText: 'Precio' },
              { word: 'rebaja', reading: '/reˈβaxa/', meaning: '折扣；减价', example: 'Está de rebaja esta semana.', exampleTranslation: '这周在打折。', audioText: 'Rebaja' },
              { word: 'talla', reading: '/ˈtaʝa/', meaning: '尺码', example: '¿Tiene una talla más grande?', exampleTranslation: '有大一号的尺码吗？', audioText: 'Talla' },
              { word: 'probarse', reading: '/pɾoˈβaɾse/', meaning: '试穿', example: '¿Puedo probármelo?', exampleTranslation: '我可以试穿吗？', audioText: 'Probarse' },
              { word: 'efectivo', reading: '/efeɣˈtiβo/', meaning: '现金', example: '¿Puedo pagar en efectivo?', exampleTranslation: '我可以付现金吗？', audioText: 'Efectivo' },
              { word: 'tarjeta', reading: '/taɾˈxeta/', meaning: '银行卡；卡片', example: 'Pago con tarjeta.', exampleTranslation: '我用银行卡付款。', audioText: 'Tarjeta' },
              { word: 'cuenta', reading: '/ˈkwenta/', meaning: '账单', example: 'La cuenta, por favor.', exampleTranslation: '请结账。', audioText: 'Cuenta' }
            ],
            quiz: [
              { question: '“折扣”对应的单词是？', options: ['precio', 'rebaja', 'talla', 'efectivo'], answer: 1, explanation: 'rebaja 意为折扣、减价。' },
              { question: '想试穿衣服时该说？', options: ['¿Puedo probármelo?', '¿Puedo pagar?', '¿Cuál es el precio?', 'La cuenta, por favor.'], answer: 0, explanation: 'probarse 表示试穿。' },
              { question: '想用银行卡付款，可以说 “Pago con ___”。', options: ['efectivo', 'talla', 'tarjeta', 'precio'], answer: 2, explanation: 'tarjeta 意为银行卡。' },
              { question: '“账单”用哪个词？', options: ['cuenta', 'rebaja', 'precio', 'talla'], answer: 0, explanation: 'cuenta 意为账单。' }
            ]
          }
        },
        {
          type: 'grammar',
          title: '规则 -ar 动词的现在时',
          summary: '掌握 hablar 类动词的现在时变位',
          duration_min: 10,
          xp_reward: 25,
          content: {
            explanation: '西班牙语动词要随主语变位。-ar 结尾的规则动词有固定词尾，记住 hablar 的变位就能套用大部分动词。',
            points: [
              { rule: 'yo hablo / tú hablas', detail: '第一人称 yo 用词尾 -o，第二人称 tú 用 -as。', examples: [{ text: 'Yo hablo español.', translation: '我说西班牙语。' }, { text: 'Tú trabajas mucho.', translation: '你工作很努力。' }] },
              { rule: 'él / ella habla', detail: '第三人称单数用词尾 -a。', examples: [{ text: 'Ella estudia inglés.', translation: '她学英语。' }, { text: 'Él compra pan.', translation: '他买面包。' }] },
              { rule: 'nosotros hablamos / ellos hablan', detail: '第一人称复数用 -amos，第三人称复数用 -an。', examples: [{ text: 'Nosotros cenamos a las ocho.', translation: '我们八点吃晚饭。' }, { text: 'Ellos bailan muy bien.', translation: '他们舞跳得很好。' }] }
            ],
            exercises: [
              { question: 'Yo ___ español todos los días.', options: ['hablas', 'hablo', 'habla', 'hablan'], answer: 1, explanation: '主语 yo 对应词尾 -o，即 hablo。' },
              { question: 'Tú ___ en un banco.', options: ['trabajas', 'trabajo', 'trabaja', 'trabajan'], answer: 0, explanation: '主语 tú 对应词尾 -as，即 trabajas。' },
              { question: 'Ella ___ café por la mañana.', options: ['tomas', 'tomo', 'toma', 'toman'], answer: 2, explanation: '主语 ella 对应词尾 -a，即 toma。' },
              { question: 'Nosotros ___ a las ocho.', options: ['ceno', 'cenas', 'cena', 'cenamos'], answer: 3, explanation: '主语 nosotros 对应词尾 -amos，即 cenamos。' }
            ]
          }
        },
        {
          type: 'listening',
          title: '听力训练 · 餐厅点餐',
          summary: '听懂一段简短的点餐对话',
          duration_min: 8,
          xp_reward: 25,
          content: {
            audioText: 'Buenas tardes. ¿Qué desea? Quiero una paella y una ensalada, por favor. ¿Para beber? Agua sin gas. Muy bien. La cuenta, por favor.',
            translation: '下午好。您想要点什么？我想要一份海鲜饭和一份沙拉。喝点什么？不带气的水。好的。请结账。',
            transcript: [
              { text: 'Buenas tardes. ¿Qué desea?', translation: '下午好。您想要点什么？' },
              { text: 'Quiero una paella y una ensalada, por favor.', translation: '我想要一份海鲜饭和一份沙拉。' },
              { text: '¿Para beber? Agua sin gas.', translation: '喝点什么？不带气的水。' },
              { text: 'La cuenta, por favor.', translation: '请结账。' }
            ],
            questions: [
              { question: '¿Qué pide el cliente para comer?', options: ['Una sopa', 'Una paella y una ensalada', 'Un postre', 'Un café'], answer: 1, explanation: '客人点了 paella 和 ensalada。' },
              { question: '¿Qué quiere beber?', options: ['Vino', 'Café', 'Agua sin gas', 'Zumo'], answer: 2, explanation: '要的是 agua sin gas，即不带气的水。' },
              { question: '¿Qué pide al final?', options: ['La carta', 'La cuenta', 'El menú', 'La propina'], answer: 1, explanation: '最后说 La cuenta, por favor，即结账。' }
            ]
          }
        }
      ]
    }
  ]
};
