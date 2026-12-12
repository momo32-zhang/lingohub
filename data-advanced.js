// 进阶课程：雅思英语 + 日语 N3 + 韩语 TOPIK 3 + 西语 DELE B1
// 公开资料参考：IELTS.org、British Council Take IELTS、JLPT 官方网站、
// TOPIK 官方网站（NIIED）、Instituto Cervantes DELE 公开样题；
// 文学阅读建议使用 Project Gutenberg、Aozora Bunko 等公版资源。
(function () {
  const ADV = {
    en: [
      {
        id: "en-9",
        title: "IELTS 学术阅读",
        subtitle: "Academic Reading · B2–C1 · 参考 ielts.org 公开评分标准",
        vocab: [
          { w: "analyse", p: "ˈænəlaɪz", m: "分析" },
          { w: "assess", p: "əˈses", m: "评估" },
          { w: "significant", p: "sɪɡˈnɪfɪkənt", m: "显著的；重要的" },
          { w: "hypothesis", p: "haɪˈpɒθəsɪs", m: "假设" },
          { w: "evidence", p: "ˈevɪdəns", m: "证据" },
          { w: "implication", p: "ˌɪmplɪˈkeɪʃn", m: "影响；含义" },
          { w: "phenomenon", p: "fəˈnɒmɪnən", m: "现象" },
          { w: "methodology", p: "ˌmeθəˈdɒlədʒi", m: "研究方法" },
          { w: "correlation", p: "ˌkɒrəˈleɪʃn", m: "相关性" },
          { w: "sustainable", p: "səˈsteɪnəbl", m: "可持续的" }
        ],
        phrases: [
          { t: "skim the passage for main ideas", m: "快速浏览文章抓主旨" },
          { t: "scan for specific data", m: "扫读定位具体数据" },
          { t: "paraphrase the question", m: "改写题干，识别同义替换" },
          { t: "distinguish fact from opinion", m: "区分事实与观点" },
          { t: "identify the writer's claim", m: "识别作者的主张" },
          { t: "match headings to paragraphs", m: "段落标题匹配" }
        ],
        dialogue: [
          { who: "Text", text: "Urban green spaces are increasingly recognised as essential infrastructure rather than decorative amenities.", m: "城市绿地越来越被视为必要的基础设施，而非装饰性配套。" },
          { who: "Text", text: "A review of 68 studies found a consistent association between access to parks and lower levels of stress.", m: "一项对 68 项研究的综述发现，公园可达性与较低压力水平之间存在稳定关联。" },
          { who: "Text", text: "However, the evidence is largely correlational; few studies establish a causal mechanism.", m: "然而，证据主要是相关性的；很少有研究确立因果机制。" },
          { who: "Text", text: "The authors therefore recommend longitudinal designs before drawing firm policy conclusions.", m: "因此作者建议，在得出明确政策结论前应采用纵向研究设计。" }
        ],
        quiz: [
          { q: "文章的主要目的是？", options: ["介绍公园设计风格", "讨论绿地与健康的证据及局限", "批评城市规划者", "推广某种建筑材料"], answer: 1 },
          { q: "“correlational” 在文中的意思是？", options: ["因果的", "相关性的", "实验性的", "统计错误的"], answer: 1 },
          { q: "作者对现有证据的态度是？", options: ["完全否定", "谨慎乐观并指出局限", "毫无保留地支持", "认为与研究无关"], answer: 1 },
          { q: "“longitudinal designs” 最接近？", options: ["横断面调查", "长期追踪研究", "随机访谈", "文献综述"], answer: 1 },
          { q: "哪一项最符合“同义替换”的阅读策略？", options: ["逐字翻译", "把题干关键词换成文中近义表达", "只看首段", "先做匹配题"], answer: 1 },
          { q: "“firm policy conclusions” 中的 firm 意为？", options: ["公司的", "坚定的；明确的", "柔软的", "临时的"], answer: 1 }
        ]
      },
      {
        id: "en-10",
        title: "IELTS 写作 Task 1",
        subtitle: "数据图描述 · 趋势、比较与 overview",
        vocab: [
          { w: "increase", p: "ɪnˈkriːs", m: "上升；增加" },
          { w: "decrease", p: "dɪˈkriːs", m: "下降；减少" },
          { w: "fluctuate", p: "ˈflʌktʃueɪt", m: "波动" },
          { w: "plateau", p: "ˈplætəʊ", m: "趋于平稳" },
          { w: "peak", p: "piːk", m: "达到峰值" },
          { w: "decline", p: "dɪˈklaɪn", m: "下降；衰退" },
          { w: "marginal", p: "ˈmɑːdʒɪnl", m: "微小的；边缘的" },
          { w: "respectively", p: "rɪˈspektɪvli", m: "分别地" }
        ],
        phrases: [
          { t: "The chart illustrates changes in...", m: "该图表展示了……的变化" },
          { t: "Overall, the most striking trend is...", m: "总体而言，最显著的趋势是……" },
          { t: "Figures rose sharply before levelling off.", m: "数据大幅上升后趋于平稳。" },
          { t: "X accounted for approximately...", m: "X 约占……" },
          { t: "Compared with X, Y remained relatively stable.", m: "与 X 相比，Y 相对稳定。" },
          { t: "By contrast, ...", m: "相比之下……" }
        ],
        dialogue: [
          { who: "Text", text: "The line graph illustrates the proportion of households with internet access in three countries between 2005 and 2020.", m: "该折线图展示 2005 至 2020 年三个国家家庭互联网普及率。" },
          { who: "Text", text: "Overall, all three countries experienced an upward trend, although the pace of growth varied considerably.", m: "总体而言，三国均呈上升趋势，但增长速度差异明显。" },
          { who: "Text", text: "Country A rose sharply from 20% to 85%, whereas Country C grew more gradually, reaching 60% by 2020.", m: "A 国从 20% 大幅升至 85%，而 C 国增长更平缓，2020 年达到 60%。" },
          { who: "Text", text: "By 2020, the gap had narrowed, although Country A remained ahead.", m: "到 2020 年差距缩小，但 A 国仍领先。" }
        ],
        quiz: [
          { q: "Task 1 中 overview 通常放在？", options: ["开头或结尾，概括主要趋势", "只放在图表标题里", "不需要写", "每个数据点后面"], answer: 0 },
          { q: "“levelled off” 的意思是？", options: ["急剧上升", "趋于平稳", "跌至零", "反复波动"], answer: 1 },
          { q: "描述两个对象时，respectively 表示？", options: ["大约", "分别地", "相反地", "总计"], answer: 1 },
          { q: "哪句最适合做 overview？", options: ["In 2005, the figure was 20%.", "Overall, access increased in all three countries.", "Country A is better.", "The chart is blue."], answer: 1 },
          { q: "Task 1 不应出现的是？", options: ["数据比较", "趋势描述", "个人观点和原因分析", "时间范围"], answer: 2 },
          { q: "“a marginal increase” 指？", options: ["大幅上升", "小幅上升", "急剧下降", "完全不变"], answer: 1 }
        ]
      },
      {
        id: "en-11",
        title: "IELTS 写作 Task 2",
        subtitle: "议论文 · 立场、让步与论证",
        vocab: [
          { w: "argue", p: "ˈɑːɡjuː", m: "主张；论证" },
          { w: "advocate", p: "ˈædvəkeɪt", m: "提倡；拥护" },
          { w: "drawback", p: "ˈdrɔːbæk", m: "缺点；不利因素" },
          { w: "controversial", p: "ˌkɒntrəˈvɜːʃl", m: "有争议的" },
          { w: "inevitable", p: "ɪnˈevɪtəbl", m: "不可避免的" },
          { w: "mitigate", p: "ˈmɪtɪɡeɪt", m: "减轻；缓和" },
          { w: "prioritise", p: "praɪˈɒrətaɪz", m: "优先考虑" },
          { w: "justify", p: "ˈdʒʌstɪfaɪ", m: "证明……合理" }
        ],
        phrases: [
          { t: "Some people believe that...", m: "一些人认为……" },
          { t: "While there are clear benefits, ...", m: "尽管有明显好处，但……" },
          { t: "This essay will argue that...", m: "本文将论证……" },
          { t: "A further consideration is...", m: "另一个需要考虑的因素是……" },
          { t: "Critics may argue that...", m: "批评者可能会说……" },
          { t: "In conclusion, ...", m: "总之……" }
        ],
        dialogue: [
          { who: "Text", text: "Some people believe that university education should focus on employable skills, while others value academic enquiry for its own sake.", m: "一些人认为大学教育应聚焦就业技能，另一些人则重视学术探究本身的价值。" },
          { who: "Text", text: "While there are clear economic benefits to vocational training, this essay will argue that a broad academic foundation remains essential.", m: "尽管职业培训有明显经济收益，本文仍认为宽厚的学术基础不可或缺。" },
          { who: "Text", text: "Critics may argue that such courses are impractical, yet the ability to evaluate evidence is itself a transferable skill.", m: "批评者可能认为这类课程不实用，但评估证据的能力本身就是可迁移技能。" },
          { who: "Text", text: "In practice, the most effective programmes combine vocational training with broader academic skills.", m: "实践中，最有效的课程会把职业培训与更宽的学术能力结合起来。" }
        ],
        quiz: [
          { q: "Task 2 的 thesis statement 应该？", options: ["只重复题目", "明确表达全文立场", "列出所有例子", "放在最后一句"], answer: 1 },
          { q: "“While there are clear benefits, ...” 的作用是？", options: ["让步后转折", "完全同意", "举例", "总结数据"], answer: 0 },
          { q: "“mitigate” 最接近？", options: ["加剧", "减轻", "忽视", "证明"], answer: 1 },
          { q: "哪句是有效的让步？", options: ["I think so.", "Critics may argue that..., yet...", "The chart shows...", "In 2020, 50%..."], answer: 1 },
          { q: "Task 2 结论段通常应？", options: ["引入全新论点", "重申立场并概括理由", "只写一个例子", "抄题干"], answer: 1 },
          { q: "“prioritise” 的意思是？", options: ["优先考虑", "平均分配", "彻底否定", "推迟"], answer: 0 }
        ]
      },
      {
        id: "en-12",
        title: "IELTS 口语 Part 2/3",
        subtitle: "话题卡 · 深入讨论 · 衔接与展开",
        vocab: [
          { w: "memorable", p: "ˈmemərəbl", m: "难忘的" },
          { w: "atmosphere", p: "ˈætməsfɪə", m: "氛围" },
          { w: "tradition", p: "trəˈdɪʃn", m: "传统" },
          { w: "recommend", p: "ˌrekəˈmend", m: "推荐" },
          { w: "perspective", p: "pəˈspektɪv", m: "视角" },
          { w: "challenging", p: "ˈtʃælɪndʒɪŋ", m: "具有挑战性的" },
          { w: "gradually", p: "ˈɡrædʒuəli", m: "逐渐地" },
          { w: "appreciate", p: "əˈpriːʃieɪt", m: "欣赏；感激" }
        ],
        phrases: [
          { t: "I'd like to talk about...", m: "我想谈谈……" },
          { t: "What stands out is...", m: "最突出的是……" },
          { t: "Looking back, I realise...", m: "回想起来，我意识到……" },
          { t: "I suppose the main reason is...", m: "我想主要原因是……" },
          { t: "It depends on the situation.", m: "这取决于具体情况。" },
          { t: "That's an interesting question. I'd say...", m: "这是个有趣的问题，我会说……" }
        ],
        dialogue: [
          { who: "Text", text: "I'd like to talk about a small bookshop near my old school. What stands out is the quiet atmosphere and the owner's recommendations.", m: "我想谈谈旧学校附近的一家小书店。最突出的是安静的氛围和店主的推荐。" },
          { who: "Text", text: "Looking back, I realise it gradually changed how I read: I began to appreciate slower, longer books.", m: "回想起来，我意识到它逐渐改变了我的阅读方式：我开始欣赏更慢、更长的书。" },
          { who: "Text", text: "Part 3: Why do some people prefer independent bookshops to online stores? I suppose the main reason is the sense of discovery and personal service.", m: "Part 3：为什么有人更喜欢独立书店而非网店？我想主要原因是发现感和个性化服务。" },
          { who: "Text", text: "Part 3: How has technology changed the way people discover books? It has broadened access, but recommendations feel less personal.", m: "Part 3：科技如何改变人们发现书的方式？它扩大了获取渠道，但推荐少了些人情味。" }
        ],
        quiz: [
          { q: "Part 2 话题卡通常需要说多久？", options: ["10 秒", "1–2 分钟", "5 分钟", "不需要展开"], answer: 1 },
          { q: "“What stands out is...” 用来？", options: ["强调最突出的点", "道歉", "结束话题", "询问价格"], answer: 0 },
          { q: "Part 3 更侧重？", options: ["背稿", "抽象讨论和原因分析", "只描述图片", "拼写"], answer: 1 },
          { q: "遇到不会的词，较好的策略是？", options: ["停下沉默", "换一种说法解释", "反复重复", "直接放弃"], answer: 1 },
          { q: "“It depends on...” 表示？", options: ["绝对同意", "视情况而定", "完全反对", "总结"], answer: 1 },
          { q: "Part 2 结构建议？", options: ["what/when/where + why it matters", "只列名词", "只讲语法", "读题干"], answer: 0 }
        ]
      }
    ],
    ja: [
      {
        id: "ja-9",
        title: "N3 语法与阅读",
        subtitle: "JLPT N3 · 中级 · 参考 jlpt.jp 公开样题",
        vocab: [
          { w: "経験", p: "keiken", m: "经验" },
          { w: "環境", p: "kankyou", m: "环境" },
          { w: "増加", p: "zouka", m: "增加" },
          { w: "減少", p: "genshou", m: "减少" },
          { w: "影響", p: "eikyou", m: "影响" },
          { w: "原因", p: "gen'in", m: "原因" },
          { w: "解決", p: "kaiketsu", m: "解决" },
          { w: "具体的", p: "gutaiteki", m: "具体的" }
        ],
        phrases: [
          { t: "〜ようにしています", p: "you ni shite imasu", m: "努力做到……" },
          { t: "〜ために", p: "tame ni", m: "为了……" },
          { t: "〜ながら", p: "nagara", m: "一边……一边……" },
          { t: "〜たばかりです", p: "ta bakari desu", m: "刚刚……" },
          { t: "〜てしまいました", p: "te shimaimashita", m: "不小心……了" },
          { t: "〜かもしれません", p: "kamoshiremasen", m: "也许……" }
        ],
        dialogue: [
          { who: "Text", text: "最近、都市の環境問題が増加しています。", p: "saikin, toshi no kankyou mondai ga zouka shite imasu", m: "最近城市环境问题在增加。" },
          { who: "Text", text: "私たちはゴミを減らすために、買い物のときマイバッグを持参するようにしています。", p: "watashitachi wa gomi o herasu tame ni, kaimono no toki maibaggu o jisan suru you ni shite imasu", m: "为了减少垃圾，我们购物时尽量自带环保袋。" },
          { who: "Text", text: "便利さと環境保護のバランスを考える必要があります。", p: "benrisa to kankyou hogo no baransu o kangaeru hitsuyou ga arimasu", m: "需要思考便利与环保的平衡。" },
          { who: "Text", text: "このように、一人ひとりの行動が大切だと思います。", p: "kono you ni, hitorihitori no koudou ga taisetsu da to omoimasu", m: "因此，我认为每个人的行动都很重要。" }
        ],
        quiz: [
          { q: "「〜ために」表示？", options: ["原因", "目的", "让步", "否定"], answer: 1 },
          { q: "「〜ながら」表示？", options: ["同时进行", "刚刚", "也许", "为了"], answer: 0 },
          { q: "「増加」的意思是？", options: ["减少", "增加", "解决", "影响"], answer: 1 },
          { q: "「〜てしまいました」常表示？", options: ["遗憾或不小心", "尊敬", "命令", "假设"], answer: 0 },
          { q: "「具体的」的意思是？", options: ["抽象的", "具体的", "紧急的", "困难的"], answer: 1 }
        ]
      }
    ],
    ko: [
      {
        id: "ko-9",
        title: "TOPIK 3 语法与阅读",
        subtitle: "TOPIK II · 中级 · 参考 topik.go.kr 公开样题",
        vocab: [
          { w: "경험", p: "gyeongheom", m: "经验" },
          { w: "환경", p: "hwangyeong", m: "环境" },
          { w: "증가", p: "jeungga", m: "增加" },
          { w: "감소", p: "gamso", m: "减少" },
          { w: "영향", p: "yeonghyang", m: "影响" },
          { w: "원인", p: "wonin", m: "原因" },
          { w: "해결", p: "haegyeol", m: "解决" },
          { w: "구체적", p: "guchejeok", m: "具体的" }
        ],
        phrases: [
          { t: "〜도록 하다", p: "dorok hada", m: "努力做到……" },
          { t: "〜기 위해", p: "gi wihae", m: "为了……" },
          { t: "〜으면서", p: "eumyeonseo", m: "一边……一边……" },
          { t: "〜은 지 얼마 안 되다", p: "eun ji eolma an doeda", m: "……没多久" },
          { t: "〜아/어 버리다", p: "a/eo beorida", m: "不小心……了" },
          { t: "〜ㄹ 수도 있다", p: "l sudo itda", m: "也可能……" }
        ],
        dialogue: [
          { who: "Text", text: "최근 도시 환경 문제가 증가하고 있습니다.", p: "choegeun dosi hwangyeong munje ga jeungga hago itseumnida", m: "最近城市环境问题在增加。" },
          { who: "Text", text: "우리는 쓰레기를 줄이기 위해 장바구니를 사용하도록 하고 있습니다.", p: "urineun sseuregi reul jurigi wihae jangbaguni reul sayonghadorok hago itseumnida", m: "为了减少垃圾，我们尽量使用购物袋。" },
          { who: "Text", text: "편리함과 환경 보호의 균형을 생각해야 합니다.", p: "pyeonriham gwa hwangyeong boho ui gyunhyeong eul saenggakhaeya hamnida", m: "需要思考便利与环保的平衡。" },
          { who: "Text", text: "이처럼 개인의 행동이 중요합니다.", p: "icheoreom gaein ui haengdong i jungyohamnida", m: "因此，个人行动很重要。" }
        ],
        quiz: [
          { q: "「〜기 위해」表示？", options: ["原因", "目的", "让步", "否定"], answer: 1 },
          { q: "「〜으면서」表示？", options: ["同时进行", "刚刚", "也许", "为了"], answer: 0 },
          { q: "「증가」的意思是？", options: ["减少", "增加", "解决", "影响"], answer: 1 },
          { q: "「〜아/어 버리다」常表示？", options: ["遗憾或不小心", "尊敬", "命令", "假设"], answer: 0 },
          { q: "「구체적」的意思是？", options: ["抽象的", "具体的", "紧急的", "困难的"], answer: 1 }
        ]
      }
    ],
    es: [
      {
        id: "es-9",
        title: "DELE B1 阅读与表达",
        subtitle: "DELE B1 · 中级 · 参考 cervantes.es 公开样题",
        vocab: [
          { w: "el medio ambiente", p: "el medio ambiente", m: "环境" },
          { w: "el aumento", p: "el aumento", m: "增加" },
          { w: "la disminución", p: "la disminusión", m: "减少" },
          { w: "influir", p: "influir", m: "影响" },
          { w: "la causa", p: "la kausa", m: "原因" },
          { w: "la solución", p: "la solusión", m: "解决方案" },
          { w: "el desarrollo", p: "el desarrollo", m: "发展" },
          { w: "aunque", p: "aunke", m: "虽然；尽管" }
        ],
        phrases: [
          { t: "Para empezar, ...", m: "首先……" },
          { t: "Por un lado, ...", m: "一方面……" },
          { t: "Sin embargo, ...", m: "然而……" },
          { t: "En mi opinión, ...", m: "在我看来……" },
          { t: "En conclusión, ...", m: "总之……" },
          { t: "Es importante tener en cuenta que...", m: "重要的是要考虑到……" }
        ],
        dialogue: [
          { who: "Text", text: "El aumento de la contaminación influye en la salud de las personas.", p: "el aumento de la kontaminasión influye en la salud de las personas", m: "污染的增加影响人们的健康。" },
          { who: "Text", text: "Por un lado, necesitamos más transporte público; por otro, debemos reducir el uso del coche.", p: "por un lado, nesesitamos más transporte publikó; por otro, debemos reduzir el uso del koche", m: "一方面我们需要更多公共交通；另一方面应减少汽车使用。" },
          { who: "Text", text: "En mi opinión, la solución requiere la participación de todos.", p: "en mi opinión, la solusión rekiere la partisipasión de todos", m: "在我看来，解决方案需要所有人参与。" },
          { who: "Text", text: "Así, todos podemos contribuir con pequeñas acciones.", p: "así, todos podemos kontribuir kon pekeñas aksiones", m: "这样，我们都能通过小行动做出贡献。" }
        ],
        quiz: [
          { q: "「Sin embargo」表示？", options: ["因此", "然而", "首先", "总之"], answer: 1 },
          { q: "「el aumento」的意思是？", options: ["减少", "增加", "原因", "方案"], answer: 1 },
          { q: "「aunque」表示？", options: ["因为", "虽然", "所以", "并且"], answer: 1 },
          { q: "表达个人观点常用？", options: ["En mi opinión", "Por la mañana", "Hace frío", "A las tres"], answer: 0 },
          { q: "「la solución」的意思是？", options: ["问题", "解决方案", "发展", "影响"], answer: 1 }
        ]
      }
    ]
  };
  Object.keys(ADV).forEach(function (k) { COURSES[k].units.push.apply(COURSES[k].units, ADV[k]); });
})();
