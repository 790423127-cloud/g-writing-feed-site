window.G_WRITING_FEED = {
  templateHref: "../../作文模版/index.html",
  lessonPacks: [
    { id: "all", label: "全部知识点", hint: "G类写作 + Task 2" },
    { id: "g-writing", label: "G类写作知识点", hint: "Task 1 书信 · 语法 · 校对 · 稳 5 分" },
    { id: "task2", label: "Task 2 知识点", hint: "三模板 · 答全题 · 延伸 T1 错法" },
    { id: "corrections", label: "老师改错专区", hint: "课堂真实错句" }
  ],
  cards: [
    // ── G类写作知识点 ─────────────────────────────────────────
    {
      id: "t1-pick-letter-type",
      lesson: "g-writing", lessonCode: "G-T1-00", feedOrder: 1, kind: "rule",
      category: "G类写作知识点",
      title: "Task 1 先判信种：写给谁决定套哪套",
      note: "稳 5 分第一步不是写句子，是选对模板。机构/陌生人 → 正式信；朋友/熟人 → 私人信。",
      rule: "写给公司/委员会/陌生负责人 → 正式信；写给朋友/家人/很熟的人 → 私人信；知道姓氏的负责人 → 半正式。",
      bad: "Dear Sir or Madam, … Best wishes, Li Hua",
      good: "写给酒店经理（知姓氏）→ Dear Mr Johnson, … Yours sincerely,\n写给公司（不知名）→ Dear Sir or Madam, … Yours faithfully,\n写给朋友 → Dear Lily, … Best wishes,",
      examples: [
        "<strong>正式：</strong>complain to a company / apply to a school",
        "<strong>半正式：</strong>write to your landlord Mr Brown",
        "<strong>私人：</strong>invite a friend / apologise to a colleague you know well"
      ],
      tags: ["Task 1", "5分稳拿", "选模板"],
      source: "作文模版 · 考场速选",
      templateScope: "t1_formal"
    },
    {
      id: "formal-greeting",
      lesson: "g-writing", lessonCode: "G-T1-01", feedOrder: 2, kind: "rule",
      category: "G类写作知识点",
      title: "正式信：Dear Sir or Madam + Yours faithfully",
      note: "写给机构、公司，不知道对方姓名时必须用这一套。",
      rule: "不知姓名：Dear Sir or Madam；结尾 Yours faithfully；不要用 Best wishes / Thanks a lot。",
      bad: "Dear manager,\n\nThanks for your help.\n\nBest wishes,",
      good: "Dear Sir or Madam,\n\nI am writing to complain about the service I received on 12 May.\n\nYours faithfully,",
      examples: [
        "I am writing to complain about …",
        "I am writing to apply for …",
        "I am writing to request information about …"
      ],
      tags: ["Formal", "Task 1", "5分稳拿"],
      source: "0527 / 作文模版 T1-①",
      templateScope: "t1_formal"
    },
    {
      id: "t1-regarding-points",
      lesson: "g-writing", lessonCode: "G-T1-02", feedOrder: 3, kind: "rule",
      category: "G类写作知识点",
      title: "正式信三段：Regarding the first/second/third point",
      note: "9 道正式题通用段首。三个 bullet 各一段，段首背这三句就能稳住 Task Achievement。",
      rule: "Bullet 1 → Regarding the first point, …；Bullet 2 → Regarding the second point, …；Bullet 3 → Regarding the third point, …",
      bad: "The room was dirty and the staff were rude and I want a refund all in one paragraph.",
      good: "Regarding the first point, my room was not clean when I arrived.\n\nRegarding the second point, the air conditioner did not work during the night.\n\nRegarding the third point, I would like you to offer a partial refund.",
      examples: [
        "Regarding the first point, [answer bullet 1]. [one detail].",
        "Regarding the second point, [answer bullet 2]. [result or reason].",
        "Regarding the third point, [what you want them to do]."
      ],
      tags: ["Formal", "Task 1", "5分稳拿", "模版联动"],
      source: "作文模版 T1-① · 最优先背诵",
      templateScope: "t1_formal"
    },
    {
      id: "t1-grateful-request",
      lesson: "g-writing", lessonCode: "G-T1-03", feedOrder: 4, kind: "rule",
      category: "G类写作知识点",
      title: "正式请求：I would be grateful if you could ...",
      note: "正式信第三段提出具体要求时的高频安全句型。",
      rule: "礼貌请求：I would be grateful if you could + 动词原形；比 I want you to 更正式、更稳。",
      bad: "I want you give me money back quick.",
      good: "I would be grateful if you could investigate this matter and reply within seven days.",
      examples: [
        "I would be grateful if you could send me more details about the course.",
        "I would appreciate a reply when convenient.",
        "I hope you can deal with this matter as soon as possible."
      ],
      tags: ["Formal", "请求", "Task 1"],
      source: "0527 / 作文模版",
      templateScope: "t1_formal"
    },
    {
      id: "semi-formal-letter",
      lesson: "g-writing", lessonCode: "G-T1-04", feedOrder: 5, kind: "rule",
      category: "G类写作知识点",
      title: "半正式信：Dear Mr/Ms + 姓，结尾 Yours sincerely",
      note: "写给房东、经理等「认识名字但不亲近」的人。",
      rule: "知道姓氏：Dear Mr Smith / Dear Ms Lee；结尾 Yours sincerely；语气礼貌，不用 Best wishes。",
      bad: "Dear hotel manager,\n\nThanks a lot.\n\nBest wishes,",
      good: "Dear Mr Johnson,\n\nI am writing to report that I left some important papers after a meeting at your hotel.\n\nYours sincerely,",
      examples: [
        "Dear Mr Brown, I am writing about the broken washing machine in my flat.",
        "I would be grateful if you could help me locate the documents.",
        "Yours sincerely,"
      ],
      tags: ["Semi-formal", "Task 1"],
      source: "0521 / 0527",
      templateScope: "t1_semi"
    },
    {
      id: "t1-personal-opening",
      lesson: "g-writing", lessonCode: "G-T1-05", feedOrder: 6, kind: "rule",
      category: "G类写作知识点",
      title: "私人信开场：I hope you are well. I am writing to ... about ...",
      note: "15 道私人题通用开头。普通邀请/请求/道歉题优先用这句，比硬套「好久没联系」更稳。",
      rule: "Dear/Hi + 名字 → I hope you are well → I am writing to + 目的 + about + 话题。",
      bad: "Dear Tom, I want to tell you something.",
      good: "Dear Tom,\n\nI hope you are well. I am writing to invite you to spend a weekend with me in my city.",
      examples: [
        "I am writing to apologise for missing your party last Saturday.",
        "I am writing to ask for your help with my work shift next Tuesday.",
        "I am writing to thank you for looking after my cat last month."
      ],
      tags: ["Informal", "Task 1", "5分稳拿", "模版联动"],
      source: "作文模版 T1-② · 最优先背诵",
      templateScope: "t1_informal"
    },
    {
      id: "t1-first-also-finally",
      lesson: "g-writing", lessonCode: "G-T1-06", feedOrder: 7, kind: "rule",
      category: "G类写作知识点",
      title: "私人信三段：First, / Also, / Finally,",
      note: "私人信 15 题通用段首，和题目三个 bullet 一一对应。",
      rule: "Bullet 1 → First, …；Bullet 2 → Also, …；Bullet 3 → Finally, …；顺序不能乱。",
      bad: "I think college is good and work is also good and you should choose what you like.",
      good: "First, I need to change my shift because I have a dentist appointment at 6 p.m.\n\nAlso, I would like to ask whether you could cover my shift from 5 p.m. to 9 p.m.\n\nFinally, in return, I can take your Friday afternoon shift later this month.",
      examples: [
        "First, [answer bullet 1]. [one detail].",
        "Also, [answer bullet 2]. [reason or extra detail].",
        "Finally, [answer bullet 3]. [plan / offer / request]."
      ],
      tags: ["Informal", "Task 1", "5分稳拿", "模版联动"],
      source: "作文模版 T1-② · 最优先背诵",
      templateScope: "t1_informal"
    },
    {
      id: "one-question-per-paragraph",
      lesson: "g-writing", lessonCode: "G-T1-07", feedOrder: 8, kind: "rule",
      category: "G类写作知识点",
      title: "三个 bullet 必须分三段，每段 3–4 句",
      note: "Band 5 官方描述：addresses main parts but may lack detail。漏 bullet 或挤在一段里会直接掉 Task Achievement。",
      rule: "一 bullet 一段；每段 3–4 句；每句尽量 10–15 词；先写清楚，再考虑换词。",
      bad: "The room was dirty, the staff were rude, and I want a refund because everything was bad.",
      good: "First, my room was not clean when I arrived. This happened at about 5 p.m. on 12 June. I had to wait for staff to clean it.\n\nAlso, the air conditioner did not work. I could not sleep well before an important meeting.",
      examples: [
        "<strong>正式信：</strong>Regarding the first / second / third point",
        "<strong>私人信：</strong>First / Also / Finally",
        "<strong>字数：</strong>每段写满 2–3 句，总词数才够 160+"
      ],
      tags: ["段落纪律", "Task 1", "5分稳拿"],
      source: "0521 课堂 / IELTS Band 5 评分：须覆盖题目主要部分",
      templateScope: "t1_informal"
    },
    {
      id: "t1-word-count",
      lesson: "g-writing", lessonCode: "G-T1-08", feedOrder: 9, kind: "rule",
      category: "G类写作知识点",
      title: "Task 1 字数：写到 160–180 词才稳 5 分",
      note: "官方要求至少 150 词；少于 150 词按词数比例扣分。你模版目标 160–180，安全且好背。",
      rule: "目标 160–180 词；每段 2–4 句；某段偏短就在段末加一句细节，不要凑无关内容。",
      bad: "Dear Sir or Madam, I am writing to complain. The room was bad. Please help. Yours faithfully, (约 20 词)",
      good: "称呼 + 目的（2 句）+ 三段各 3 句 + 收尾 2 句 ≈ 170 词。",
      examples: [
        "段末可加：This problem is important to me, so I hope you can help.",
        "段末可加：I can give you more details if you need them.",
        "不要为凑字数写与题目无关的长句"
      ],
      tags: ["字数", "Task 1", "5分稳拿"],
      source: "IELTS 官方 · 少于 150 词扣分"
    },
    {
      id: "informal-structure",
      lesson: "g-writing", lessonCode: "G-T1-09", feedOrder: 10, kind: "rule",
      category: "G类写作知识点",
      title: "久未联系的朋友信：补差 + 目的（6 段位置）",
      note: "题目暗示「好久没见/很久没联系」时，在 I hope you are well 之后加补差句。",
      rule: "称谓 →（可选）补差 It has been … since … → 目的 I am writing to … → 三段答 bullet → 收尾 → 署名。",
      bad: "Dear Lily, I want to give you advice. Go to college because it is good. Best wishes.",
      good: "Dear Lily,\n\nIt has been a long time since we last spoke. I heard that you are deciding whether to go to college or get a job, so I am writing to share my thoughts.",
      examples: [
        "<strong>补差：</strong>It has been a long time since we last spoke.",
        "<strong>背景：</strong>I heard that you are planning a reunion …",
        "<strong>目的：</strong>… so I am writing to share my experience."
      ],
      tags: ["Informal", "Task 1"],
      source: "0521 / 0522 课堂",
      templateScope: "t1_informal"
    },
    {
      id: "it-has-been-since",
      lesson: "g-writing", lessonCode: "G-T1-10", feedOrder: 11, kind: "rule",
      category: "G类写作知识点",
      title: "补差句：It has been ... since ...（好久没联系）",
      note: "补差句最高频骨架；课堂高频改错点见下方错句。",
      rule: "It has been + 一段时间 + since + 主语 + 过去式。不要写 Since we have been long time。",
      bad: "Since we last talked, we have been long time.",
      good: "It has been a long time since we last talked.",
      examples: [
        "It has been ten years since I left college.",
        "It has been a few months since we last met.",
        "It has been a long time since our last meeting."
      ],
      tags: ["Informal", "固定句型", "5分稳拿"],
      source: "0522 / 0527 课堂",
      templateScope: "t1_informal"
    },
    {
      id: "correction-since-long",
      lesson: "g-writing", lessonCode: "G-T1-CORR-01", feedOrder: 12, kind: "correction",
      category: "G类写作知识点",
      title: "【改错】好久没联系不能写 have been long time",
      note: "把中文「好久」硬译成 have been long time，是课堂最高频错句之一。",
      rule: "正确：It has been + 时间 + since + 过去式。错误：Since we have been long time。",
      bad: "Since we last talked, we have been long time.",
      good: "It has been a long time since we last talked.",
      examples: [
        "It has been ten years since I graduated from college.",
        "It has been a few months since our last meeting."
      ],
      tags: ["改错", "现在完成时", "高频"],
      source: "0522 / 0530 课堂改错"
    },
    {
      id: "fact-vs-opinion",
      lesson: "g-writing", lessonCode: "G-T1-11", feedOrder: 13, kind: "rule",
      category: "G类写作知识点",
      title: "bullet 分两类：fact 写事实，opinion 写观点",
      note: "where/when/what you did = fact；why/helpful/think = opinion。",
      rule: "事实题：具体信息 + 过去时；观点题：In my opinion / I think / From my perspective。",
      bad: "I think Australia is good. I studied there. It was nice.",
      good: "I studied in Melbourne for one year. (fact)\n\nFrom my perspective, this experience was helpful because it improved my independence. (opinion)",
      examples: [
        "<strong>fact：</strong>I studied computer science in Sydney.",
        "<strong>opinion：</strong>In my opinion, this choice was helpful for my career.",
        "<strong>opinion：</strong>I think work experience can be equally valuable."
      ],
      tags: ["Task 1", "答题策略"],
      source: "0527 课堂",
      templateScope: "t1_informal"
    },
    {
      id: "look-forward-to",
      lesson: "g-writing", lessonCode: "G-T1-12", feedOrder: 14, kind: "rule",
      category: "G类写作知识点",
      title: "书信收尾：look forward to + doing",
      note: "to 是介词，不是不定式；正式信和私人信收尾都极高频。",
      rule: "look forward to + 名词 / doing；错：look forward to hear。",
      bad: "I look forward to hear from you soon.",
      good: "I look forward to hearing from you soon.",
      examples: [
        "I look forward to receiving your reply.",
        "I look forward to meeting you in person next month.",
        "I would love to hear from you soon."
      ],
      tags: ["书信结尾", "介词", "5分稳拿"],
      source: "0522 课堂",
      templateScope: "t1_informal"
    },
    {
      id: "proofread-four-steps",
      lesson: "g-writing", lessonCode: "G-PROOF-00", feedOrder: 15, kind: "rule",
      category: "G类写作知识点",
      title: "写后校对四步链（Task 1 交卷前必做）",
      note: "Band 5 语法：errors frequent but meaning usually clear。按顺序查，能稳住 accuracy。",
      rule: "① 主谓完整 → ② 数（单复数）和时 → ③ 词性（形/副/名）→ ④ 再考虑换词。先对后难。",
      bad: "写完直接交卷，或先纠结高级词导致主谓漏查。",
      good: "逐句标主语和谓语 → 查 was/were、-s、过去式 → 查形容词/副词位置 → 最后读一遍连接词。",
      examples: [
        "<strong>①：</strong>每句有主语+谓语",
        "<strong>②：</strong>workers arrived / furniture（不可数）",
        "<strong>③：</strong>spoke clearly（副词修饰动词）",
        "<strong>④：</strong>先保证正确，再追求多样"
      ],
      tags: ["proofreading", "5分稳拿", "交卷前"],
      source: "0522 课堂 / IELTS Band 5：grammar errors frequent"
    },
    {
      id: "subject-verb",
      lesson: "g-writing", lessonCode: "G-PROOF-01", feedOrder: 16, kind: "rule",
      category: "G类写作知识点",
      title: "校对 ①：每句必须有主语 + 谓语",
      note: "中文可省略主语，英文书信每句都要完整。碎片句是 Band 5 以下标志。",
      rule: "一句一个核心谓语；多个动作拆两句；悬空单句如 Because … 要接主句。",
      bad: "These jobs practical skills and I think you would do them well.",
      good: "These jobs require practical skills. I think you would do them well.",
      examples: [
        "The course will improve my professional knowledge.",
        "Because traffic was heavy, I arrived late.",
        "It is very important to check the test date."
      ],
      tags: ["proofreading", "基础语法", "5分稳拿"],
      source: "0522 课堂 / 句子成分课"
    },
    {
      id: "check-number-tense",
      lesson: "g-writing", lessonCode: "G-PROOF-02", feedOrder: 17, kind: "rule",
      category: "G类写作知识点",
      title: "校对 ②：先查单复数和时态",
      rule: "叙述过去用过去式；不可数名词 furniture / information / advice 不加 -s。",
      bad: "The worker arrive on time and moved my furnitures carefully.",
      good: "The workers arrived on time and moved my furniture carefully.",
      examples: [
        "<strong>数：</strong>one employee / two employees",
        "<strong>时：</strong>The workers arrived on time yesterday.",
        "<strong>不可数：</strong>furniture, information, advice"
      ],
      tags: ["proofreading", "单复数", "过去时"],
      source: "0522 课堂",
      note: "老师顺序：句子成分 → 数时 → 词性 → accuracy / variety。"
    },
    {
      id: "check-word-form",
      lesson: "g-writing", lessonCode: "G-PROOF-03", feedOrder: 18, kind: "rule",
      category: "G类写作知识点",
      title: "校对 ③：词性要对（形修饰名，副修饰动）",
      note: "Band 5 常见 word formation errors；修饰动词用副词，修饰名词用形容词。",
      rule: "动词前用副词：speak clearly / arrived safely；be 后用形容词：is important / feel confident。",
      bad: "The tutor explained clear how to write the letter.",
      good: "The tutor explained clearly how to write the letter.",
      examples: [
        "She handled my request very politely.",
        "Living in halls is very convenient for students.",
        "I feel confident when I use this template."
      ],
      tags: ["proofreading", "词性", "5分稳拿"],
      source: "0522 课堂 / IELTS Band 5 lexical resource"
    },
    {
      id: "interested-in-doing",
      lesson: "g-writing", lessonCode: "G-VERB-01", feedOrder: 19, kind: "rule",
      category: "G类写作知识点",
      title: "be interested in + 名词 / doing",
      rule: "介词 in 后接名词或 doing，不接动词原形。",
      bad: "I am interested at study abroad.",
      good: "I am interested in studying abroad.",
      examples: [
        "I am interested in learning practical skills.",
        "She is interested in a career in computer science.",
        "Many young people are interested in working overseas."
      ],
      tags: ["动词形式", "介词"],
      source: "0522 课堂",
      note: "介词 in 后不能直接接动词原形。"
    },
    {
      id: "keep-doing",
      lesson: "g-writing", lessonCode: "G-VERB-02", feedOrder: 20, kind: "rule",
      category: "G类写作知识点",
      title: "keep + doing（持续做）",
      rule: "keep doing sth；不要写 keep to do。",
      bad: "You should keep to practise English every day.",
      good: "You should keep practising English every day.",
      examples: [
        "People should keep exercising regularly.",
        "The company should keep improving its service.",
        "She kept studying even when the course became difficult."
      ],
      tags: ["动词形式"],
      source: "0527 课堂",
      note: "老师课堂明确：keep doing sth。"
    },
    {
      id: "want-someone-to-do",
      lesson: "g-writing", lessonCode: "G-VERB-03", feedOrder: 21, kind: "rule",
      category: "G类写作知识点",
      title: "want / would like + 人 + to do",
      rule: "want the manager to help；would like you to investigate。",
      bad: "I want the manager help me find the papers.",
      good: "I want the manager to help me find the papers.",
      examples: [
        "I would like you to investigate this matter.",
        "I want the company to improve its customer service.",
        "I would appreciate it if you could contact me soon."
      ],
      tags: ["正式信", "请求"],
      source: "0527 课堂",
      templateScope: "t1_formal",
      note: "正式信里提出明确要求时高频。"
    },
    {
      id: "between",
      lesson: "g-writing", lessonCode: "G-PREP-01", feedOrder: 22, kind: "rule",
      category: "G类写作知识点",
      title: "between A and B（两选一）",
      rule: "between + A + and + B；代词用宾格 between you and me。",
      bad: "There is a difference between college to work.",
      good: "There is a big difference between going to college and getting a job.",
      examples: [
        "You need to choose between studying abroad and working locally.",
        "The misunderstanding was between my neighbour and me.",
        "She is deciding between two job offers."
      ],
      tags: ["介词", "选择"],
      source: "0527 课堂",
      note: "between 后接两个对象，用 and 连接。"
    },
    {
      id: "because-so",
      lesson: "g-writing", lessonCode: "G-LOGIC-01", feedOrder: 23, kind: "rule",
      category: "G类写作知识点",
      title: "because 和 so 二选一，不要堆一句",
      rule: "表原因用 because；表结果用 so / as a result；不要 Because …, so …。",
      bad: "Because the workers were careful, so I was satisfied.",
      good: "The workers were careful, so I was satisfied.\n\n或：I was satisfied because the workers were careful.",
      examples: [
        "The centre is important because local families use it every week.",
        "The staff worked efficiently, so the move was completed early.",
        "As a result, I could not sleep well before the meeting."
      ],
      tags: ["连接词", "Task 1", "5分稳拿"],
      source: "0530 课堂"
    },
    {
      id: "and-also",
      lesson: "g-writing", lessonCode: "G-LOGIC-02", feedOrder: 24, kind: "rule",
      category: "G类写作知识点",
      title: "and 和 also 不要同时表「也」",
      rule: "同一句选 and 或 also 之一；补充信息可拆成第二句 + also。",
      bad: "I had coffee, and also I had bread.",
      good: "I had a cup of coffee and some bread.\n\n或：I had a cup of coffee. I also had some bread.",
      examples: [
        "The employee was polite and helpful.",
        "The employee was polite. He also handled my furniture carefully.",
        "The course improves my skills and helps me work more efficiently."
      ],
      tags: ["连接词", "5分稳拿"],
      source: "0530 课堂"
    },
    {
      id: "correction-coffee-also",
      lesson: "g-writing", lessonCode: "G-LOGIC-CORR", feedOrder: 25, kind: "correction",
      category: "G类写作知识点",
      title: "【改错】I had coffee, and also I had bread",
      note: "0530 课堂典型错句：and 和 also 重复表「也」。",
      rule: "并列用 and；补充「也」拆成第二句 + also。",
      bad: "I had coffee, and also I had bread.",
      good: "I had a cup of coffee and some bread.",
      examples: [
        "I had a cup of coffee. I also had some bread.",
        "The staff were polite and helpful."
      ],
      tags: ["改错", "连接词"],
      source: "0530 课堂板书"
    },
    {
      id: "whether-or",
      lesson: "g-writing", lessonCode: "G-LOGIC-03", feedOrder: 26, kind: "rule",
      category: "G类写作知识点",
      title: "whether A or B / whether or not",
      rule: "两选一：whether A or B；是否：whether or not；书面语优先 whether。",
      bad: "I do not know if go to college or work is better.",
      good: "I am not sure whether going to college or getting a job is better for you.",
      examples: [
        "She is deciding whether to study abroad or work locally.",
        "I would like to ask whether you could cover my shift.",
        "I do not know whether or not the centre will close."
      ],
      tags: ["连接词", "Formal"],
      source: "0530 课堂",
      note: "正式信和书面建议里，whether 比 if 更稳。"
    },
    {
      id: "if-were-you",
      lesson: "g-writing", lessonCode: "G-ADV-01", feedOrder: 27, kind: "rule",
      category: "G类写作知识点",
      title: "给朋友建议：If I were you, I would ...",
      rule: "If I were you, I would + 动词原形；were 不写成 was。",
      bad: "If I was you, I will go to college.",
      good: "If I were you, I would go to college first.",
      examples: [
        "If I were you, I would choose a job that matches your interests.",
        "If I were you, I would save some money before studying abroad.",
        "If I were you, I would ask the company for more details."
      ],
      tags: ["Informal", "建议"],
      source: "0530 课堂",
      templateScope: "t1_informal"
    },
    {
      id: "parallel-list",
      lesson: "g-writing", lessonCode: "G-PAT-01", feedOrder: 28, kind: "rule",
      category: "G类写作知识点",
      title: "列举同级：A, B and C / such as",
      rule: "A、B、C 同一层级；或 D such as A and B；上位词用 other + 类别。",
      bad: "I like jazz, K-pop and other music.",
      good: "I like jazz, K-pop and other kinds of music.\n\n或：I like music such as jazz and K-pop.",
      examples: [
        "I enjoy apples, bananas and other fruits.",
        "The centre offers activities such as swimming and badminton.",
        "The company moved my furniture, boxes and other belongings."
      ],
      tags: ["列举", "词汇准确"],
      source: "0522 / 0602 课堂"
    },
    {
      id: "event-vs-activities",
      lesson: "g-writing", lessonCode: "G-VOC-01", feedOrder: 29, kind: "rule",
      category: "G类写作知识点",
      title: "event（完整活动）≠ activities（零散项目）",
      rule: "聚会/庆典/周年 → event / reunion；日常项目 → activities。",
      bad: "I want to organise some activities for our college anniversary event party.",
      good: "I would like to organise a reunion event to celebrate our ten-year anniversary.",
      examples: [
        "We could hold a dinner event for former classmates.",
        "The sports centre offers activities such as swimming and yoga.",
        "A reunion event would be meaningful for our class."
      ],
      tags: ["词汇", "Informal"],
      source: "0527 课堂"
    },
    {
      id: "no-noun-vs-doing",
      lesson: "g-writing", lessonCode: "G-FOR-01", feedOrder: 30, kind: "rule",
      category: "G类写作知识点",
      title: "No pets（名词）vs No drinking（doing）",
      rule: "禁止物品：No pets；禁止行为：No drinking / No smoking。",
      bad: "No drink in the centre. No to bring pets.",
      good: "No pets are allowed. No drinking is permitted in the sports hall.",
      examples: [
        "You should not bring pets.",
        "No smoking in the building.",
        "Visitors should not bring drinks into the meeting room."
      ],
      tags: ["Formal", "否定表达"],
      source: "0522 课堂"
    },
    {
      id: "hear-from",
      lesson: "g-writing", lessonCode: "G-CORR-02", feedOrder: 31, kind: "correction",
      category: "G类写作知识点",
      title: "【改错】hear from 人 ≠ hear news from 人",
      rule: "收到某人消息：hear from + 人；听说某事：hear that / hear about。",
      bad: "I heard news from your sister.",
      good: "I heard from your sister that you are considering studying abroad.",
      examples: [
        "I heard that you are planning to apply for a new job.",
        "I heard about the new training course yesterday.",
        "I was pleased to hear from you last week."
      ],
      tags: ["改错", "Informal"],
      source: "0527 课堂",
      note: "老师改错：收到某人消息用 hear from。"
    },
    {
      id: "formal-cannot",
      lesson: "g-writing", lessonCode: "G-FOR-02", feedOrder: 32, kind: "rule",
      category: "G类写作知识点",
      title: "正式书信用 cannot / do not，不用 can't / don't",
      rule: "正式信优先 cannot / will not / do not；缩写偏口语。",
      bad: "The company can't help me and I don't know what to do.",
      good: "The company cannot help me at the moment, and I do not know what to do next.",
      examples: [
        "I cannot change the appointment again.",
        "The centre should not close without a public meeting.",
        "I will not be available on Tuesday evening."
      ],
      tags: ["Formal", "语气", "Task 1"],
      source: "0602 课堂 / 作文模版",
      templateScope: "t1_formal"
    },

    // ── Task 2 知识点 ─────────────────────────────────────────
    {
      id: "task2-pick-template",
      lesson: "task2", lessonCode: "T2-00", feedOrder: 101, kind: "rule",
      category: "Task 2知识点",
      title: "Task 2 先选题干动词，再选三模板之一",
      note: "稳 5 分核心：题型选对，比背高级句更重要。",
      rule: "agree/disagree → 立场题；discuss both / advantages → 双方题；两个问号 → 双问题。",
      bad: "题目有两个问号，却只写 I agree/disagree 立场段。",
      good: "Why…? What is your opinion? → 双问题模板\nDo you agree or disagree? → 立场模板\nDiscuss both views → 双方模板",
      examples: [
        "<strong>立场题 9 道：</strong>Firstly / Secondly / In conclusion",
        "<strong>双方题 5 道：</strong>On the one hand / On the other hand",
        "<strong>双问题 13 道：</strong>Regarding the first/second question"
      ],
      tags: ["Task 2", "5分稳拿", "选模板"],
      source: "作文模版 · 考场速选",
      templateScope: "t2_opinion"
    },
    {
      id: "task2-intro-band5",
      lesson: "task2", lessonCode: "T2-01", feedOrder: 102, kind: "rule",
      category: "Task 2知识点",
      title: "5 分开头固定三句：改写 + 表态/预告 + In this essay",
      note: "不照抄题目整句；第二句必须回应题目；第三句预告下文。",
      rule: "句1 改写背景；句2 表态或预告两问；句3 In this essay, I will explain / discuss / answer …",
      bad: "Some people think crime shows are popular. I will discuss. (漏表态、漏预告)",
      good: "Nowadays, crime books and crime TV shows are becoming more popular in many countries. I will explain why people like them and give my opinion. In this essay, I will answer both questions clearly.",
      examples: [
        "<strong>立场题句2：</strong>I agree / disagree because [简单原因].",
        "<strong>双方题句2：</strong>It has good and bad points, but I think … is stronger.",
        "<strong>句3：</strong>In this essay, I will explain my opinion clearly."
      ],
      tags: ["Task 2", "Introduction", "5分稳拿"],
      source: "作文模版 T2 开头三句 / IELTS Band 5：addresses main parts",
      templateScope: "t2_opinion"
    },
    {
      id: "task2-paraphrase",
      lesson: "task2", lessonCode: "T2-02", feedOrder: 103, kind: "rule",
      category: "Task 2知识点",
      title: "开头改写题目：换词不改意思，不要整句照抄",
      note: "Band 5 不要求高级 paraphrase；简单换 2–3 个词即可。",
      rule: "popular → more popular；in many countries today → in many countries；will choose to → may … and not …",
      bad: "In many countries today, crime novels and TV crime dramas are becoming more and more popular. (照抄)",
      good: "Nowadays, crime books and crime TV shows are becoming more popular in many countries.",
      examples: [
        "more and more → becoming more",
        "Nowadays many people complain → Many people today say",
        "is becoming increasingly common → is becoming common"
      ],
      tags: ["Task 2", "改写", "5分稳拿"],
      source: "作文模版 T2_INTRO_GUIDE"
    },
    {
      id: "task2-opinion-body",
      lesson: "task2", lessonCode: "T2-03", feedOrder: 104, kind: "rule",
      category: "Task 2知识点",
      title: "立场题主体：Firstly, ... Secondly, ...",
      note: "agree/disagree 题最稳结构；两个理由段，每段 3–4 句。",
      rule: "P2：Firstly, [理由1]. [解释]. For example, [生活例子]. [结果].\nP3：Secondly, [理由2]. [解释]. For example, [例子].",
      bad: "I agree because it is good. It helps people. Also money. In conclusion I agree.",
      good: "Firstly, money is one big reason. Travel abroad is often expensive. For example, a family can take a train and stay in a small hotel without spending too much.\n\nSecondly, it is also easier. People do not need to worry about language problems at the airport.",
      examples: [
        "Firstly, [reason]. [simple explanation]. For example, [life example].",
        "Secondly, [reason]. [simple explanation]. For example, [second example].",
        "结尾必须有 In conclusion + 重申 agree/disagree"
      ],
      tags: ["Task 2", "立场题", "5分稳拿"],
      source: "作文模版 T2-①",
      templateScope: "t2_opinion"
    },
    {
      id: "task2-two-sides-band5",
      lesson: "task2", lessonCode: "T2-04", feedOrder: 105, kind: "rule",
      category: "Task 2知识点",
      title: "双方题主体：On the one hand / On the other hand",
      note: "discuss both views / advantages and disadvantages 必写两边，结尾选边。",
      rule: "P2 写一方 + 解释 + For example；P3 写另一方 + 解释 + For example；不能一边倒。",
      bad: "Mobile payment is good. It is fast. It is very good for everyone. (只写一方)",
      good: "On the one hand, phone payment is very easy and fast. For example, in busy cities, small payments by phone can save time in shops.\n\nOn the other hand, there are also problems. Older people may not know how to use apps.",
      examples: [
        "On the one hand, [advantage / view A]. [explanation]. For example, …",
        "On the other hand, [disadvantage / view B]. [explanation]. For example, …",
        "In conclusion, both sides are important, but I think [your side] is stronger because …"
      ],
      tags: ["Task 2", "双方题", "5分稳拿"],
      source: "作文模版 T2-②",
      templateScope: "t2_two_sides"
    },
    {
      id: "task2-two-questions",
      lesson: "task2", lessonCode: "T2-05", feedOrder: 106, kind: "rule",
      category: "Task 2知识点",
      title: "双问题题：Regarding the first/second question",
      note: "13 道双问题题最多；漏答第二问是 Band 5 以下最常见失误。",
      rule: "开头预告两问 → P2 答第一问 → P3 答第二问 → 结论概括两问答案。",
      bad: "Why are they popular? Because they are exciting. (没答 What is your opinion?)",
      good: "Regarding the first question, one reason is that these stories are exciting. People want to know who did the crime, so they keep watching.\n\nRegarding the second question, I think crime stories are enjoyable if people do not watch too much.",
      examples: [
        "I will write about [Q1] and [Q2]. In this essay, I will answer both questions clearly.",
        "Regarding the first question, [direct answer]. [explanation]. For example, …",
        "Regarding the second question, [direct answer / opinion / solution]."
      ],
      tags: ["Task 2", "双问题", "5分稳拿", "模版联动"],
      source: "作文模版 T2-③ · 13 题",
      templateScope: "t2_two_question"
    },
    {
      id: "task2-body-band5",
      lesson: "task2", lessonCode: "T2-06", feedOrder: 107, kind: "rule",
      category: "Task 2知识点",
      title: "主体段 5 分公式：观点 + 解释 + For example",
      note: "不需要 Meanwhile 双论证；一段一组「观点→解释→例子」就够稳 5 分。",
      rule: "[观点]. [This is because / 简单解释]. For example, [具体生活例子]. [可选：结果句].",
      bad: "Holidays at home are good. It is important. Many people like it.",
      good: "A holiday at home is usually cheaper. This is because people do not need flights or travel insurance. For example, a family can take a train and still have a good time.",
      examples: [
        "For example, a family can take a train …",
        "For example, in busy cities, small payments by phone can save time.",
        "结果句：As a result, … / This helps people …"
      ],
      tags: ["Task 2", "主体段", "5分稳拿"],
      source: "作文模版 / IELTS Band 5：presents main ideas, limited development",
      templateScope: "t2_opinion"
    },
    {
      id: "task2-conclusion-band5",
      lesson: "task2", lessonCode: "T2-07", feedOrder: 108, kind: "rule",
      category: "Task 2知识点",
      title: "5 分结论：In conclusion + 重申立场/概括两问",
      note: "不引入新论点；立场题重申 agree/disagree；双方题选边；双问题概括两答。",
      rule: "立场题：In conclusion, I agree/disagree because A and B.\n双方题：…but I think [side] is stronger because …\n双问题：In conclusion, [Q1 answer], but [Q2 answer].",
      bad: "In conclusion, this is a complex issue with many factors. (没表态、没答题)",
      good: "In conclusion, I agree that more people will holiday in their own country because it saves money and is easier.",
      examples: [
        "In conclusion, I disagree because … and …",
        "In conclusion, both sides are important, but I think the good points are a little stronger.",
        "In conclusion, crime stories are popular because they are exciting, and I think they are fine in moderation."
      ],
      tags: ["Task 2", "Conclusion", "5分稳拿"],
      source: "作文模版 T2 三模板",
      templateScope: "t2_opinion"
    },
    {
      id: "task2-answer-all",
      lesson: "task2", lessonCode: "T2-08", feedOrder: 109, kind: "rule",
      category: "Task 2知识点",
      title: "Task 2 必须答全：立场 / 两边 / 两问",
      note: "IELTS Band 5 Task Response：addresses main parts but may lack detail。漏一部分就掉档。",
      rule: "立场题：开头+结尾都要表态；双方题：两边都要写；双问题：每个问号都要有一段直接回答。",
      bad: "Discuss both views 题只写支持方；双问题只答 Why 不答 opinion。",
      good: "写前圈出题干：几个任务？→ 规划几段 → 写完逐条核对是否都答了。",
      examples: [
        "<strong>立场题：</strong>Do you agree? → 必须写 I agree/disagree",
        "<strong>双方题：</strong>discuss both → 两段各写一方",
        "<strong>双问题：</strong>两个问号 → Regarding first + second"
      ],
      tags: ["Task 2", "5分稳拿", "答题策略"],
      source: "IELTS Band 5 Task Achievement"
    },
    {
      id: "task2-word-count",
      lesson: "task2", lessonCode: "T2-09", feedOrder: 110, kind: "rule",
      category: "Task 2知识点",
      title: "Task 2 字数：255–275 词才稳 5 分",
      note: "官方最低 250 词；少于 250 按词数比例扣分。你模版 255–275 最安全。",
      rule: "开头 3 句 + 主体 2 段各 4–5 句 + 结论 1–2 句 ≈ 260 词。",
      bad: "开头 1 句 + 两段各 2 句 + 结论 1 句 (约 120 词)",
      good: "每段写满：观点 + 解释 + For example + 结果，自然达到 250+。",
      examples: [
        "某段偏短：加一句 For example 或 This helps …",
        "不要凑无关背景凑字数",
        "目标 255–275，和模版画面对照"
      ],
      tags: ["Task 2", "字数", "5分稳拿"],
      source: "IELTS 官方 · 少于 250 词扣分 / 作文模版"
    },
    {
      id: "task2-avoid-phrases",
      lesson: "task2", lessonCode: "T2-10", feedOrder: 111, kind: "rule",
      category: "Task 2知识点",
      title: "5 分不要背高分套话（写了反而像背错）",
      rule: "禁用：Every coin has two sides / There is no doubt that / As far as I am concerned / 虚构专家调查。",
      bad: "There is no doubt that technology has both advantages and disadvantages. Every coin has two sides.",
      good: "Nowadays, paying by mobile phone apps is becoming common. It has good and bad points, but I think the good points are a little stronger.",
      examples: [
        "用简单词：good/bad, easy, help, problem, important",
        "用简单连接：Firstly, Also, For example, In conclusion",
        "例子写生活场景：family, work, school, shopping"
      ],
      tags: ["Task 2", "5分稳拿", "避免扣分"],
      source: "作文模版审计 · 禁用表达清单"
    },
    {
      id: "task2-proofread-same",
      lesson: "task2", lessonCode: "T2-11", feedOrder: 112, kind: "rule",
      category: "Task 2知识点",
      title: "【延伸 T1】Task 2 交卷前同样走四步校对",
      note: "Task 1 错的语法，Task 2 一样错。不要觉得议论文可以放松检查。",
      rule: "① 主谓完整 → ② 数时 → ③ 词性 → ④ 连接词；Task 2 更要用简单句保正确。",
      bad: "People thinks … / It are important … / They goes …",
      good: "People think … / It is important … / They go …",
      examples: [
        "逐段检查：Firstly 段、Secondly 段各几句？每句有主语吗？",
        "时态：一般现在时论述；举过去例子用过去式",
        "先保证正确，再考虑换词"
      ],
      tags: ["Task 2", "proofreading", "延伸T1", "5分稳拿"],
      source: "0522 四步校对链 → Task 2"
    },
    {
      id: "task2-subject-fragment",
      lesson: "task2", lessonCode: "T2-12", feedOrder: 113, kind: "rule",
      category: "Task 2知识点",
      title: "【延伸 T1】Task 2 禁止碎片句和缺主语句",
      rule: "每句有主语+谓语；Because/Although 从句后接主句；不要写 Is very important 缺主语。",
      bad: "Because traffic is heavy. / Is very important to study. / Looking younger good for confidence.",
      good: "Because traffic is heavy, many people take the bus. / It is very important to study. / Looking younger is good for confidence.",
      examples: [
        "People should … / The government could … / It is important to …",
        "Fragments: Because … alone → 加主句",
        "分词悬空 Hoping to improve. → I hope to improve my score."
      ],
      tags: ["Task 2", "语法", "延伸T1", "5分稳拿"],
      source: "句子成分课 → Task 2"
    },
    {
      id: "task2-number-tense",
      lesson: "task2", lessonCode: "T2-13", feedOrder: 114, kind: "rule",
      category: "Task 2知识点",
      title: "【延伸 T1】Task 2 主谓一致和时态",
      rule: "People think（复数）；The government should（三单）；举个人经历用过去式，论述用一般现在。",
      bad: "People thinks mobile payment are good. Last year I go abroad and I think it are easy.",
      good: "People think mobile payment is useful. Last year I went abroad and I thought it was easy.",
      examples: [
        "Many students prefer … / The policy helps …",
        "For example, I visited … (过去式例子)",
        "不可数：information, advice, furniture 不加 -s"
      ],
      tags: ["Task 2", "单复数", "时态", "延伸T1"],
      source: "0522 校对② → Task 2"
    },
    {
      id: "task2-word-forms",
      lesson: "task2", lessonCode: "T2-14", feedOrder: 115, kind: "rule",
      category: "Task 2知识点",
      title: "【延伸 T1】Task 2 词性：副词修饰动词，形容词修饰名词",
      rule: "work efficiently / speak clearly；a serious problem / busy cities。",
      bad: "People can pay easy with phone apps. This is a seriously problem.",
      good: "People can pay easily with phone apps. This is a serious problem.",
      examples: [
        "travel abroad frequently → travel abroad often（5 分用简单词）",
        "feel confident / become independent",
        "explain clearly / develop quickly"
      ],
      tags: ["Task 2", "词性", "延伸T1"],
      source: "0522 校对③ → Task 2"
    },
    {
      id: "task2-because-so",
      lesson: "task2", lessonCode: "T2-15", feedOrder: 116, kind: "rule",
      category: "Task 2知识点",
      title: "【延伸 T1】Task 2 里 because 和 so 不要连用",
      rule: "Because …, so … 是中式英语；二选一。",
      bad: "Because mobile payment is fast, so many people use it.",
      good: "Mobile payment is fast, so many people use it.\n\n或：Many people use it because it is fast.",
      examples: [
        "Travel abroad is expensive, so some families stay at home.",
        "I agree because it is cheaper and easier.",
        "As a result, older people may feel left out."
      ],
      tags: ["Task 2", "连接词", "延伸T1", "5分稳拿"],
      source: "0530 because/so → Task 2"
    },
    {
      id: "task2-and-also",
      lesson: "task2", lessonCode: "T2-16", feedOrder: 117, kind: "rule",
      category: "Task 2知识点",
      title: "【延伸 T1】Task 2 里 and 和 also 不要重复",
      rule: "同一句 and 和 also 表「也」只留一个；复杂信息拆两句。",
      bad: "It saves time, and also it saves money for families.",
      good: "It saves time and money for families.\n\n或：It saves time. It also saves money for families.",
      examples: [
        "The policy is fair and practical.",
        "The policy is fair. It also helps low-income families.",
        "Firstly … Secondly … 已经起到分段作用，段内不必堆 also"
      ],
      tags: ["Task 2", "连接词", "延伸T1"],
      source: "0530 and/also → Task 2"
    },
    {
      id: "task2-cannot",
      lesson: "task2", lessonCode: "T2-17", feedOrder: 118, kind: "rule",
      category: "Task 2知识点",
      title: "【延伸 T1】Task 2 用 cannot / do not，少用 can't / don't",
      rule: "议论文属 formal writing；cannot / should not / will not 更稳。",
      bad: "People can't live without phones and governments don't do anything.",
      good: "People cannot live without phones in modern life, and governments should not ignore this issue.",
      examples: [
        "Older people cannot use apps easily.",
        "This treatment cannot guarantee long-term results.",
        "Schools should not ignore students' mental health."
      ],
      tags: ["Task 2", "语气", "延伸T1"],
      source: "0602 formal register → Task 2",
      templateScope: "t2_opinion"
    },
    {
      id: "this-such",
      lesson: "task2", lessonCode: "T2-18", feedOrder: 119, kind: "rule",
      category: "Task 2知识点",
      title: "指代清楚：this / such + 名词",
      rule: "避免 it 指代模糊；用 this behaviour / this trend / such problems。",
      bad: "People spend too much on treatments. It has negative effects.",
      good: "People may spend too much on treatments. This behaviour can have negative effects on their finances.",
      examples: [
        "This trend is becoming common among young adults.",
        "Such problems affect ordinary families, not only rich people.",
        "This kind of treatment can be unsafe."
      ],
      tags: ["Task 2", "指代", "5分稳拿"],
      source: "0602 课堂",
      templateScope: "t2_opinion"
    }
  ]
};