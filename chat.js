// ── MBTI QUESTIONS ────────────────────────────────────────────────────────
const QUESTIONS = [
  // E/I
  { dim: 'EI', dim_label: { ru: 'Энергия', en: 'Energy', uz: 'Energiya' },
    text: { ru: 'После напряжённой недели вам больше хочется…', en: 'After a tough week, you\'d rather…', uz: 'Qiyin haftadan keyin siz ko\'proq…' },
    a: { ru: 'Провести время с друзьями и зарядиться общением', en: 'Go out and recharge through socialising', uz: 'Do\'stlar bilan vaqt o\'tkazish va muloqotdan kuch olish' },
    b: { ru: 'Побыть в одиночестве и восстановить силы', en: 'Stay in alone and recover quietly', uz: 'Yolg\'iz bo\'lib va tinchgina kuch yig\'ish' },
    scoreA: 'E', scoreB: 'I' },

  { dim: 'EI', dim_label: { ru: 'Энергия', en: 'Energy', uz: 'Energiya' },
    text: { ru: 'На вечеринке или в большой группе вы обычно…', en: 'At a party or in a large group, you usually…', uz: 'To\'ydа yoki katta guruhda siz odatda…' },
    a: { ru: 'Легко общаетесь со многими и получаете удовольствие', en: 'Chat with many people and enjoy it', uz: 'Ko\'pchilik bilan bemalol muloqot qilasiz va zavqlanasiz' },
    b: { ru: 'Предпочитаете разговор с одним-двумя близкими', en: 'Prefer a deeper talk with one or two people', uz: 'Bir-ikki yaqin kishi bilan chuqurroq suhbatni afzal ko\'rasiz' },
    scoreA: 'E', scoreB: 'I' },

  { dim: 'EI', dim_label: { ru: 'Энергия', en: 'Energy', uz: 'Energiya' },
    text: { ru: 'Когда вам нужно принять важное решение, вы…', en: 'When you need to make an important decision, you…', uz: 'Muhim qaror qabul qilishingiz kerak bo\'lganda, siz…' },
    a: { ru: 'Обсуждаете с другими, чтобы прояснить мысли', en: 'Talk it through with others to clarify your thinking', uz: 'Fikrlaringizni aniqlashtirish uchun boshqalar bilan muhokama qilasiz' },
    b: { ru: 'Обдумываете в одиночестве — это помогает лучше сосредоточиться', en: 'Think it through alone — it helps you focus better', uz: 'Yolg\'iz o\'ylanasiz — bu yaxshiroq e\'tibor qaratishga yordam beradi' },
    scoreA: 'E', scoreB: 'I' },

  { dim: 'EI', dim_label: { ru: 'Энергия', en: 'Energy', uz: 'Energiya' },
    text: { ru: 'В свободное время вы чаще…', en: 'In your free time, you more often…', uz: 'Bo\'sh vaqtingizda siz ko\'pincha…' },
    a: { ru: 'Ищете активности с людьми: кафе, события, встречи', en: 'Seek activities with people: cafés, events, meet-ups', uz: 'Odamlar bilan faoliyat izlaysiz: kafe, tadbirlar, uchrashuvlar' },
    b: { ru: 'Наслаждаетесь тихими занятиями: книга, фильм, прогулка', en: 'Enjoy quiet activities: reading, film, a walk alone', uz: 'Tinch mashg\'ulotlardan zavqlansiz: kitob, film, yolg\'iz sayr' },
    scoreA: 'E', scoreB: 'I' },

  // S/N
  { dim: 'SN', dim_label: { ru: 'Восприятие', en: 'Perception', uz: 'Idrok' },
    text: { ru: 'Вы предпочитаете работать с…', en: 'You prefer working with…', uz: 'Siz quyidagi bilan ishlashni afzal ko\'rasiz…' },
    a: { ru: 'Конкретными фактами, деталями и проверенными данными', en: 'Concrete facts, details and proven data', uz: 'Aniq faktlar, tafsilotlar va isbotlangan ma\'lumotlar' },
    b: { ru: 'Идеями, концепциями и скрытыми смыслами', en: 'Ideas, concepts and hidden meanings', uz: 'G\'oyalar, tushunchalar va yashirin ma\'nolar' },
    scoreA: 'S', scoreB: 'N' },

  { dim: 'SN', dim_label: { ru: 'Восприятие', en: 'Perception', uz: 'Idrok' },
    text: { ru: 'Когда вы учите что-то новое, вы предпочитаете…', en: 'When learning something new, you prefer…', uz: 'Yangi narsa o\'rganayotganda, siz afzal ko\'rasiz…' },
    a: { ru: 'Чёткие пошаговые инструкции с примерами', en: 'Clear step-by-step instructions with examples', uz: 'Misollar bilan aniq bosqichma-bosqich ko\'rsatmalar' },
    b: { ru: 'Понять общую картину, а детали разобрать потом', en: 'Understand the big picture first, details later', uz: 'Avval umumiy manzarani tushunish, tafsilotlarni keyinroq' },
    scoreA: 'S', scoreB: 'N' },

  { dim: 'SN', dim_label: { ru: 'Восприятие', en: 'Perception', uz: 'Idrok' },
    text: { ru: 'При решении проблемы вы больше доверяете…', en: 'When solving a problem, you trust more…', uz: 'Muammoni hal qilishda siz ko\'proq ishonasiz…' },
    a: { ru: 'Опыту и проверенным методам, которые уже работали', en: 'Experience and proven methods that have worked before', uz: 'Tajriba va avval ishlagan usullar' },
    b: { ru: 'Интуиции и новым, нестандартным подходам', en: 'Intuition and fresh, unconventional approaches', uz: 'Intuitsiya va yangi, noodatiy yondashuvlar' },
    scoreA: 'S', scoreB: 'N' },

  { dim: 'SN', dim_label: { ru: 'Восприятие', en: 'Perception', uz: 'Idrok' },
    text: { ru: 'Вас больше вдохновляет…', en: 'You are more inspired by…', uz: 'Sizni ko\'proq ilhomlantiradi…' },
    a: { ru: 'То, что реально и достижимо прямо сейчас', en: 'What is real and achievable right now', uz: 'Hozir haqiqiy va erishish mumkin bo\'lgan narsa' },
    b: { ru: 'То, что возможно и пока не существует', en: 'What is possible and doesn\'t yet exist', uz: 'Imkonli va hali mavjud bo\'lmagan narsa' },
    scoreA: 'S', scoreB: 'N' },

  // T/F
  { dim: 'TF', dim_label: { ru: 'Решения', en: 'Decisions', uz: 'Qarorlar' },
    text: { ru: 'Принимая решения, вы в первую очередь опираетесь на…', en: 'When making decisions, you primarily rely on…', uz: 'Qaror qabul qilishda siz birinchi navbatda…ga tayanasiz' },
    a: { ru: 'Логику, объективный анализ и последовательность', en: 'Logic, objective analysis and consistency', uz: 'Mantiq, ob\'ektiv tahlil va izchillik' },
    b: { ru: 'Ценности, чувства и их влияние на людей', en: 'Values, feelings and how decisions affect people', uz: 'Qadriyatlar, his-tuyg\'ular va ularning odamlarga ta\'siri' },
    scoreA: 'T', scoreB: 'F' },

  { dim: 'TF', dim_label: { ru: 'Решения', en: 'Decisions', uz: 'Qarorlar' },
    text: { ru: 'Когда друг делится проблемой, вы в первую очередь…', en: 'When a friend shares a problem, you first…', uz: 'Do\'st muammo bilan bo\'lishsa, siz birinchi navbatda…' },
    a: { ru: 'Предлагаете конкретное решение или совет', en: 'Offer a concrete solution or advice', uz: 'Aniq yechim yoki maslahat taklif qilasiz' },
    b: { ru: 'Выслушиваете и эмоционально поддерживаете', en: 'Listen and offer emotional support', uz: 'Tinglab emotsional qo\'llab-quvvatlaysiz' },
    scoreA: 'T', scoreB: 'F' },

  { dim: 'TF', dim_label: { ru: 'Решения', en: 'Decisions', uz: 'Qarorlar' },
    text: { ru: 'Критику вы воспринимаете лучше, когда она…', en: 'You handle criticism better when it\'s…', uz: 'Tanqidni yaxshiroq qabul qilasiz, u…bo\'lganda' },
    a: { ru: 'Честная и прямая, даже если звучит резко', en: 'Honest and direct, even if it sounds blunt', uz: 'Rost va to\'g\'ridan-to\'g\'ri, qo\'pol eshitilsa ham' },
    b: { ru: 'Тактичная, мягкая и с уважением к чувствам', en: 'Tactful, gentle and respectful of feelings', uz: 'Nozik, yumshoq va his-tuyg\'ularga hurmat bilan' },
    scoreA: 'T', scoreB: 'F' },

  { dim: 'TF', dim_label: { ru: 'Решения', en: 'Decisions', uz: 'Qarorlar' },
    text: { ru: 'В команде вы больше цените…', en: 'In a team, you value more…', uz: 'Jamoada siz ko\'proq qadrlaydigan…' },
    a: { ru: 'Компетентность и достижение результата', en: 'Competence and getting results', uz: 'Kompetentlik va natijaga erishish' },
    b: { ru: 'Гармонию в отношениях и поддержку друг друга', en: 'Harmony in relationships and mutual support', uz: 'Munosabatlardagi uyg\'unlik va o\'zaro qo\'llab-quvvatlash' },
    scoreA: 'T', scoreB: 'F' },

  // J/P
  { dim: 'JP', dim_label: { ru: 'Образ жизни', en: 'Lifestyle', uz: 'Turmush tarzi' },
    text: { ru: 'Ваш рабочий стол или комната обычно…', en: 'Your desk or room is usually…', uz: 'Sizning stol yoki xonangiz odatda…' },
    a: { ru: 'Организованы: у всего есть своё место', en: 'Organised: everything has its place', uz: 'Tartibli: hamma narsaning o\'z joyi bor' },
    b: { ru: 'Творческий беспорядок: хаос, в котором вы ориентируетесь', en: 'Creative chaos: disorder only you can navigate', uz: 'Ijodiy tartibsizlik: faqat siz yo\'l topa oladigan tartibsizlik' },
    scoreA: 'J', scoreB: 'P' },

  { dim: 'JP', dim_label: { ru: 'Образ жизни', en: 'Lifestyle', uz: 'Turmush tarzi' },
    text: { ru: 'Вы предпочитаете…', en: 'You prefer…', uz: 'Siz afzal ko\'rasiz…' },
    a: { ru: 'Заранее спланированный день со чётким расписанием', en: 'A planned day with a clear schedule', uz: 'Aniq jadval bilan oldindan rejalashtirilgan kun' },
    b: { ru: 'Гибкий распорядок — куда день приведёт, туда и пойдём', en: 'A flexible day — see where it leads', uz: 'Moslashuvchan kun — qaerga olib borsa, o\'sha yerga boramiz' },
    scoreA: 'J', scoreB: 'P' },

  { dim: 'JP', dim_label: { ru: 'Образ жизни', en: 'Lifestyle', uz: 'Turmush tarzi' },
    text: { ru: 'Дедлайны для вас — это…', en: 'Deadlines for you are…', uz: 'Sizning uchun muddatlar — bu…' },
    a: { ru: 'Необходимая структура, которая организует и мотивирует', en: 'Necessary structure that organises and motivates you', uz: 'Sizni tartiblaydigan va rag\'batlantiradigan zaruriy tuzilma' },
    b: { ru: 'Ограничение, которое сдерживает творческий процесс', en: 'A constraint that limits the creative process', uz: 'Ijodiy jarayonni cheklaydigan to\'siq' },
    scoreA: 'J', scoreB: 'P' },

  { dim: 'JP', dim_label: { ru: 'Образ жизни', en: 'Lifestyle', uz: 'Turmush tarzi' },
    text: { ru: 'Начиная новый проект, вы…', en: 'When starting a new project, you…', uz: 'Yangi loyiha boshlaganda, siz…' },
    a: { ru: 'Составляете чёткий план и следуете ему', en: 'Make a clear plan and stick to it', uz: 'Aniq reja tuzing va unga rioya qiling' },
    b: { ru: 'Сразу начинаете и разбираетесь по ходу', en: 'Dive in and figure it out as you go', uz: 'Darhol boshlaysiz va jarayon davomida tushunasiz' },
    scoreA: 'J', scoreB: 'P' },
];

// ── MBTI TYPES DATA ────────────────────────────────────────────────────────
const MBTI_TYPES = {
  INTJ: {
    name: { ru: 'Стратег', en: 'Architect', uz: 'Strateg' },
    desc: { ru: 'Независимый мыслитель с острым умом и стратегическим видением. Ценит компетентность и эффективность.', en: 'Independent thinker with a sharp mind and strategic vision. Values competence and efficiency.', uz: 'Keskin fikri va strategik ko\'rishi bilan mustaqil mutafakkir. Kompetentlik va samaradorlikni qadrlayd.' },
    traits: { ru: ['Аналитичность', 'Стратегия', 'Независимость', 'Перфекционизм'], en: ['Analytical', 'Strategic', 'Independent', 'Perfectionist'], uz: ['Analitiklik', 'Strategiya', 'Mustaqillik', 'Mukammallik'] },
    careers: ['data_analyst', 'software_engineer', 'researcher']
  },
  INTP: {
    name: { ru: 'Учёный', en: 'Logician', uz: 'Olim' },
    desc: { ru: 'Гибкий мыслитель с оригинальными идеями и жаждой знаний. Обожает теории и абстрактные концепции.', en: 'Flexible thinker with original ideas and thirst for knowledge. Loves theories and abstract concepts.', uz: 'Asl g\'oyalari va bilimga ishtiyoqi bo\'lgan moslashuvchan mutafakkir.' },
    traits: { ru: ['Логика', 'Оригинальность', 'Объективность', 'Любопытство'], en: ['Logical', 'Original', 'Objective', 'Curious'], uz: ['Mantiqiy', 'Asl', 'Ob\'ektiv', 'Qiziquvchan'] },
    careers: ['programmer', 'data_analyst', 'researcher']
  },
  ENTJ: {
    name: { ru: 'Командир', en: 'Commander', uz: 'Qo\'mondон' },
    desc: { ru: 'Прирождённый лидер с харизмой и уверенностью. Умеет собирать команды и вести их к цели.', en: 'Born leader with charisma and confidence. Knows how to build teams and lead them to goals.', uz: 'Xarizma va ishonch bilan tug\'ilgan rahbar.' },
    traits: { ru: ['Лидерство', 'Решительность', 'Харизма', 'Эффективность'], en: ['Leadership', 'Decisiveness', 'Charisma', 'Efficiency'], uz: ['Rahbarlik', 'Qat\'iyat', 'Xarizma', 'Samaradorlik'] },
    careers: ['project_manager', 'entrepreneur', 'lawyer']
  },
  ENTP: {
    name: { ru: 'Полемист', en: 'Debater', uz: 'Polemist' },
    desc: { ru: 'Умный и любопытный мыслитель, которому нравится бросать вызов идеям и искать новые решения.', en: 'Smart and curious thinker who enjoys challenging ideas and finding new solutions.', uz: 'G\'oyalarga munosabat bildirishni va yangi yechimlar topishni yaxshi ko\'radigan aqlli va qiziquvchan mutafakkir.' },
    traits: { ru: ['Изобретательность', 'Харизма', 'Вызов', 'Гибкость'], en: ['Inventive', 'Charismatic', 'Challenging', 'Flexible'], uz: ['Ixtirochilik', 'Xarizma', 'Munosabat', 'Moslashuvchanlik'] },
    careers: ['entrepreneur', 'marketing_manager', 'ux_designer']
  },
  INFJ: {
    name: { ru: 'Советник', en: 'Advocate', uz: 'Maslahatchi' },
    desc: { ru: 'Тихий и мистический, но очень вдохновляющий. Действует с твёрдыми принципами и заботой о других.', en: 'Quiet and mystical, yet very inspiring. Acts with firm principles and genuine care for others.', uz: 'Tinch va sirli, lekin juda ilhomlantiruvchi. Qat\'iy tamoyillar va boshqalarga g\'amxo\'rlik bilan harakat qiladi.' },
    traits: { ru: ['Интуиция', 'Эмпатия', 'Принципиальность', 'Дальновидность'], en: ['Intuitive', 'Empathetic', 'Principled', 'Visionary'], uz: ['Intuitsiya', 'Empatiya', 'Tamoyillilik', 'Ko\'rgazmalilik'] },
    careers: ['psychologist', 'ux_designer', 'surgeon']
  },
  INFP: {
    name: { ru: 'Посредник', en: 'Mediator', uz: 'Vositachi' },
    desc: { ru: 'Поэтичный, добросердечный и альтруистичный. Всегда готов помочь другим и искать смысл.', en: 'Poetic, kind-hearted and altruistic. Always eager to help others and seek meaning.', uz: 'Shoirona, mehribon va bag\'rikeng. Boshqalarga yordam berishga va ma\'no izlashga doim tayyor.' },
    traits: { ru: ['Эмпатия', 'Идеализм', 'Творчество', 'Страстность'], en: ['Empathetic', 'Idealistic', 'Creative', 'Passionate'], uz: ['Empatiya', 'Idealizm', 'Ijodkorlik', 'G\'ayrat'] },
    careers: ['ux_designer', 'psychologist', 'marketing_manager']
  },
  ENFJ: {
    name: { ru: 'Наставник', en: 'Protagonist', uz: 'Murabbiy' },
    desc: { ru: 'Харизматичный и вдохновляющий лидер, способный завораживать слушателей.', en: 'Charismatic and inspiring leader, able to captivate audiences.', uz: 'Xarizmali va ilhomlantiruvchi rahbar, tinglovchilarni maftun eta oladi.' },
    traits: { ru: ['Харизма', 'Альтруизм', 'Дипломатия', 'Надёжность'], en: ['Charismatic', 'Altruistic', 'Diplomatic', 'Reliable'], uz: ['Xarizma', 'Bag\'rikenglik', 'Diplomatiya', 'Ishonchlilik'] },
    careers: ['project_manager', 'marketing_manager', 'psychologist']
  },
  ENFP: {
    name: { ru: 'Борец', en: 'Campaigner', uz: 'Kurashchi' },
    desc: { ru: 'Свободолюбивый дух с заразительным энтузиазмом и творческим взглядом на мир.', en: 'Free-spirited with infectious enthusiasm and a creative worldview.', uz: 'Yuqumli ishtiyoq va ijodiy dunyoqarash bilan erkinsevar ruh.' },
    traits: { ru: ['Энтузиазм', 'Творчество', 'Общительность', 'Оптимизм'], en: ['Enthusiastic', 'Creative', 'Sociable', 'Optimistic'], uz: ['Ishtiyoq', 'Ijodkorlik', 'Muomalagir', 'Optimizm'] },
    careers: ['marketing_manager', 'ux_designer', 'entrepreneur']
  },
  ISTJ: {
    name: { ru: 'Администратор', en: 'Logistician', uz: 'Administrator' },
    desc: { ru: 'Практичный и надёжный. Ценит традиции, порядок и выполнение обязательств.', en: 'Practical and dependable. Values tradition, order and fulfilling obligations.', uz: 'Amaliy va ishonchli. An\'ana, tartib va majburiyatlarni bajarishni qadrlayd.' },
    traits: { ru: ['Надёжность', 'Терпение', 'Точность', 'Ответственность'], en: ['Dependable', 'Patient', 'Precise', 'Responsible'], uz: ['Ishonchlilik', 'Sabr', 'Aniqlik', 'Mas\'uliyat'] },
    careers: ['accountant', 'software_engineer', 'data_analyst']
  },
  ISFJ: {
    name: { ru: 'Защитник', en: 'Defender', uz: 'Himoyachi' },
    desc: { ru: 'Очень преданный и заботливый. Всегда готов помочь и защитить тех, кто нуждается в помощи.', en: 'Very dedicated and caring. Always ready to help and protect those in need.', uz: 'Juda bag\'ishlanган va g\'amxo\'r. Yordamga muhtoj bo\'lganlarga har doim yordam berishga tayyor.' },
    traits: { ru: ['Преданность', 'Терпение', 'Наблюдательность', 'Энтузиазм'], en: ['Dedicated', 'Patient', 'Observant', 'Supportive'], uz: ['Bag\'ishlangan', 'Sabr', 'Kuzatuvchan', 'Qo\'llab-quvvatlovchi'] },
    careers: ['dentist', 'surgeon', 'psychologist']
  },
  ESTJ: {
    name: { ru: 'Менеджер', en: 'Executive', uz: 'Menejer' },
    desc: { ru: 'Отличный организатор. Представляет традиции и порядок, живёт следуя правилам.', en: 'Excellent organiser. Represents tradition and order, lives by the rules.', uz: 'Ajoyib tashkilotchi. An\'ana va tartibni ifodalaydi, qoidalarga amal qilib yashaydi.' },
    traits: { ru: ['Лидерство', 'Организованность', 'Преданность', 'Прямота'], en: ['Leadership', 'Organised', 'Dedicated', 'Direct'], uz: ['Rahbarlik', 'Tartiblilik', 'Bag\'ishlangan', 'To\'g\'rilik'] },
    careers: ['project_manager', 'accountant', 'entrepreneur']
  },
  ESFJ: {
    name: { ru: 'Консул', en: 'Consul', uz: 'Konsul' },
    desc: { ru: 'Заботливые, добросовестные, популярные. Всегда готовы помочь и хотят, чтобы окружающие были счастливы.', en: 'Caring, conscientious and popular. Always ready to help and want everyone around them to be happy.', uz: 'G\'amxo\'r, vijdonli va mashhur. Har doim yordam berishga tayyor.' },
    traits: { ru: ['Забота', 'Лояльность', 'Практичность', 'Чуткость'], en: ['Caring', 'Loyal', 'Practical', 'Sensitive'], uz: ['G\'amxo\'rlik', 'Sadoqat', 'Amaliylik', 'Sezgirlik'] },
    careers: ['dentist', 'project_manager', 'marketing_manager']
  },
  ISTP: {
    name: { ru: 'Виртуоз', en: 'Virtuoso', uz: 'Virtuoz' },
    desc: { ru: 'Дерзкий и практичный экспериментатор. Мастер своего дела, любит работать руками.', en: 'Bold and practical experimenter. Master of their craft, loves hands-on work.', uz: 'Jasur va amaliy tajribachi. O\'z sohasining ustasi, qo\'l ishi bilan ishlashni yaxshi ko\'radi.' },
    traits: { ru: ['Оптимизм', 'Любовь к риску', 'Прагматизм', 'Мастерство'], en: ['Optimistic', 'Risk-taking', 'Pragmatic', 'Masterful'], uz: ['Optimizm', 'Xavf olish', 'Pragmatizm', 'Mahorat'] },
    careers: ['surgeon', 'software_engineer', 'robotics_engineer']
  },
  ISFP: {
    name: { ru: 'Артист', en: 'Adventurer', uz: 'Artist' },
    desc: { ru: 'Гибкий и очаровательный художник, всегда готовый исследовать и открывать новые возможности.', en: 'Flexible and charming artist, always ready to explore and find new possibilities.', uz: 'Moslashuvchan va jozibali san\'atkor, har doim yangi imkoniyatlarni o\'rganishga tayyor.' },
    traits: { ru: ['Художественность', 'Очарование', 'Зачинательность', 'Воображение'], en: ['Artistic', 'Charming', 'Imaginative', 'Passionate'], uz: ['Badiiylik', 'Jozibadorlik', 'Tasavvur', 'G\'ayrat'] },
    careers: ['ux_designer', 'dentist', 'marketing_manager']
  },
  ESTP: {
    name: { ru: 'Делец', en: 'Entrepreneur', uz: 'Tadbirkor' },
    desc: { ru: 'Умный, энергичный и очень восприимчивый. Наслаждается жизнью в движении и действует.', en: 'Smart, energetic and very perceptive. Enjoys living in the moment and taking action.', uz: 'Aqlli, energetik va juda idrokli. Harakatda yashashdan va harakat qilishdan zavqlanaд.' },
    traits: { ru: ['Смелость', 'Общительность', 'Прямота', 'Восприимчивость'], en: ['Bold', 'Sociable', 'Direct', 'Perceptive'], uz: ['Jasurlik', 'Muomalagirlik', 'To\'g\'rilik', 'Idroklilik'] },
    careers: ['entrepreneur', 'project_manager', 'robotics_engineer']
  },
  ESFP: {
    name: { ru: 'Развлекатель', en: 'Entertainer', uz: 'Ko\'ngilochar' },
    desc: { ru: 'Самопроизвольный, энергичный и жизнерадостный. Жизнь — это никогда не скучно с ними рядом.', en: 'Spontaneous, energetic and enthusiastic. Life is never boring around them.', uz: 'O\'z-o\'zidan, energetik va hayajonli. Ular bilan hech qachon zerikarli emas.' },
    traits: { ru: ['Смелость', 'Оригинальность', 'Эстетика', 'Обаяние'], en: ['Bold', 'Original', 'Aesthetic', 'Charming'], uz: ['Jasurlik', 'Originalllik', 'Estetika', 'Jozibacharlik'] },
    careers: ['marketing_manager', 'entrepreneur', 'ux_designer']
  }
};

// ── CAREERS DATA ───────────────────────────────────────────────────────────
const CAREERS = {
  data_analyst: {
    icon: '📊',
    name: { ru: 'Аналитик данных', en: 'Data Analyst', uz: 'Ma\'lumotlar tahlilchisi' },
    salary: { ru: '3–12 млн сум/мес', en: '3–12M UZS/mo', uz: '3–12 mln so\'m/oy' },
    match: '92%'
  },
  software_engineer: {
    icon: '💻',
    name: { ru: 'Разработчик ПО', en: 'Software Engineer', uz: 'Dasturiy ta\'minot muhandisi' },
    salary: { ru: '5–20 млн сум/мес', en: '5–20M UZS/mo', uz: '5–20 mln so\'m/oy' },
    match: '89%'
  },
  researcher: {
    icon: '🔬',
    name: { ru: 'Исследователь', en: 'Researcher', uz: 'Tadqiqotchi' },
    salary: { ru: '2–8 млн сум/мес', en: '2–8M UZS/mo', uz: '2–8 mln so\'m/oy' },
    match: '85%'
  },
  programmer: {
    icon: '⌨️',
    name: { ru: 'Программист', en: 'Programmer', uz: 'Dasturchi' },
    salary: { ru: '5–18 млн сум/мес', en: '5–18M UZS/mo', uz: '5–18 mln so\'m/oy' },
    match: '90%'
  },
  project_manager: {
    icon: '📋',
    name: { ru: 'Менеджер проекта', en: 'Project Manager', uz: 'Loyiha menejeri' },
    salary: { ru: '4–15 млн сум/мес', en: '4–15M UZS/mo', uz: '4–15 mln so\'m/oy' },
    match: '87%'
  },
  entrepreneur: {
    icon: '🚀',
    name: { ru: 'Предприниматель', en: 'Entrepreneur', uz: 'Tadbirkor' },
    salary: { ru: 'Варьируется', en: 'Varies', uz: 'Turlicha' },
    match: '88%'
  },
  lawyer: {
    icon: '⚖️',
    name: { ru: 'Юрист', en: 'Lawyer', uz: 'Yurist' },
    salary: { ru: '3–12 млн сум/мес', en: '3–12M UZS/mo', uz: '3–12 mln so\'m/oy' },
    match: '83%'
  },
  ux_designer: {
    icon: '🎨',
    name: { ru: 'UX-дизайнер', en: 'UX Designer', uz: 'UX dizayner' },
    salary: { ru: '3–14 млн сум/мес', en: '3–14M UZS/mo', uz: '3–14 mln so\'m/oy' },
    match: '91%'
  },
  marketing_manager: {
    icon: '📣',
    name: { ru: 'Маркетолог', en: 'Marketing Manager', uz: 'Marketing menejeri' },
    salary: { ru: '3–10 млн сум/мес', en: '3–10M UZS/mo', uz: '3–10 mln so\'m/oy' },
    match: '86%'
  },
  psychologist: {
    icon: '🧠',
    name: { ru: 'Психолог', en: 'Psychologist', uz: 'Psixolog' },
    salary: { ru: '2–8 млн сум/мес', en: '2–8M UZS/mo', uz: '2–8 mln so\'m/oy' },
    match: '84%'
  },
  accountant: {
    icon: '📒',
    name: { ru: 'Бухгалтер', en: 'Accountant', uz: 'Buxgalter' },
    salary: { ru: '2–7 млн сум/мес', en: '2–7M UZS/mo', uz: '2–7 mln so\'m/oy' },
    match: '82%'
  },
  surgeon: {
    icon: '🏥',
    name: { ru: 'Хирург', en: 'Surgeon', uz: 'Jarroh' },
    salary: { ru: '5–20 млн сум/мес', en: '5–20M UZS/mo', uz: '5–20 mln so\'m/oy' },
    match: '88%'
  },
  dentist: {
    icon: '🦷',
    name: { ru: 'Стоматолог', en: 'Dentist', uz: 'Stomatolog' },
    salary: { ru: '4–15 млн сум/мес', en: '4–15M UZS/mo', uz: '4–15 mln so\'m/oy' },
    match: '85%'
  },
  robotics_engineer: {
    icon: '🤖',
    name: { ru: 'Инженер-робототехник', en: 'Robotics Engineer', uz: 'Robototexnika muhandisi' },
    salary: { ru: '5–18 млн сум/мес', en: '5–18M UZS/mo', uz: '5–18 mln so\'m/oy' },
    match: '89%'
  }
};

// ── TEST STATE ──────────────────────────────────────────────────────────────
let currentQ = 0;
let scores = { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 };

function calcType() {
  const E = scores.E >= scores.I ? 'E' : 'I';
  const S = scores.S >= scores.N ? 'S' : 'N';
  const T = scores.T >= scores.F ? 'T' : 'F';
  const J = scores.J >= scores.P ? 'J' : 'P';
  return E + S + T + J;
}

function renderQuestion() {
  const lang = currentLang;
  const q = QUESTIONS[currentQ];
  const total = QUESTIONS.length;
  const pct = Math.round((currentQ / total) * 100);

  const tr = TRANSLATIONS[lang]?.test || TRANSLATIONS.ru.test;
  document.querySelector('.progress-fill').style.width = pct + '%';
  document.querySelector('.progress-count').textContent = `${currentQ + 1} / ${total}`;
  document.querySelector('.question-dim').textContent = q.dim_label[lang] || q.dim_label.ru;
  document.querySelector('.question-text').textContent = q.text[lang] || q.text.ru;

  const opts = document.querySelectorAll('.option-btn');
  opts[0].textContent = (q.a[lang] || q.a.ru);
  opts[1].textContent = (q.b[lang] || q.b.ru);
  opts[0].onclick = () => answer('A');
  opts[1].onclick = () => answer('B');

  document.querySelector('.question-card').style.animation = 'none';
  requestAnimationFrame(() => {
    document.querySelector('.question-card').style.animation = 'fadeInUp 0.4s ease';
  });
}

function answer(choice) {
  const q = QUESTIONS[currentQ];
  if (choice === 'A') scores[q.scoreA]++;
  else scores[q.scoreB]++;
  currentQ++;

  if (currentQ >= QUESTIONS.length) {
    finishTest();
  } else {
    renderQuestion();
  }
}

function finishTest() {
  const type = calcType();
  localStorage.setItem('cq_mbti', type);
  localStorage.setItem('cq_scores', JSON.stringify(scores));

  document.querySelector('.question-card').innerHTML = `
    <div class="test-loading">
      <div class="loader"></div>
      <div style="font-size:20px;font-weight:700;margin-bottom:8px">${TRANSLATIONS[currentLang]?.test?.loading_title || TRANSLATIONS.ru.test.loading_title}</div>
      <div style="color:var(--text-mid);font-size:14px">${TRANSLATIONS[currentLang]?.test?.loading_sub || TRANSLATIONS.ru.test.loading_sub}</div>
    </div>`;

  setTimeout(() => { window.location.href = 'results.html'; }, 2200);
}

function initTest() {
  if (!document.querySelector('.question-card')) return;
  currentQ = 0;
  scores = { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 };
  renderQuestion();
}

// ── RESULTS PAGE ───────────────────────────────────────────────────────────
function renderResults() {
  const type = localStorage.getItem('cq_mbti') || 'ENFP';
  const typeData = MBTI_TYPES[type] || MBTI_TYPES.ENFP;
  const lang = currentLang;

  // Badge
  const badge = document.getElementById('mbti-badge');
  if (badge) badge.textContent = type;

  const typeName = document.getElementById('mbti-type-name');
  if (typeName) typeName.textContent = typeData.name[lang] || typeData.name.ru;

  const typeDesc = document.getElementById('mbti-type-desc');
  if (typeDesc) typeDesc.textContent = typeData.desc[lang] || typeData.desc.ru;

  // Traits
  const traitsEl = document.getElementById('type-traits');
  if (traitsEl) {
    const traits = typeData.traits[lang] || typeData.traits.ru;
    traitsEl.innerHTML = traits.map(t => `<span class="trait-tag">${t}</span>`).join('');
  }

  // Careers
  const careersEl = document.getElementById('careers-grid');
  if (!careersEl) return;
  const careerKeys = typeData.careers;
  careersEl.innerHTML = careerKeys.map(key => {
    const c = CAREERS[key];
    if (!c) return '';
    return `
      <div class="career-card">
        <div class="career-icon">${c.icon}</div>
        <div class="career-title">${c.name[lang] || c.name.ru}</div>
        <div class="career-salary">${TRANSLATIONS[lang]?.results?.salary || TRANSLATIONS.ru.results.salary}: ${c.salary[lang] || c.salary.ru}</div>
        <span class="career-match">✓ ${c.match} ${lang === 'ru' ? 'совпадение' : lang === 'uz' ? 'mos' : 'match'}</span>
      </div>`;
  }).join('');
}
