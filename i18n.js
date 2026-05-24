const TRANSLATIONS = {
  ru: {
    nav: {
      home: 'Главная', test: 'Пройти тест', map: 'Карта Компаний',
      cost: 'Стоимость ошибки', stories: 'Истории Успеха',
      profile: 'Профиль', simulation: 'Симуляция', chatbot: 'AI Советник'
    },
    index: {
      eyebrow: 'EdTech платформа · Узбекистан',
      hero_title_1: 'Найди профессию,', hero_title_2: 'которая создана',
      hero_title_3: 'для тебя.',
      hero_desc: 'Пройди тест личности, исследуй реальные карьерные пути Узбекистана и попробуй профессию через интерактивные симуляции — прежде чем принять решение.',
      cta_test: 'Пройти тест',
      cta_map: 'Карта Компаний',
      card1_title: 'Тест личности MBTI', card1_sub: '16 вопросов · 5 минут',
      card2_title: 'Симуляция профессий', card2_sub: 'Попробуй изнутри',
      card3_title: 'Карта Компаний УЗ', card3_sub: 'Реальные данные',
      feat_title: 'Всё, что тебе нужно',
      feat_sub: 'Один платформ — полный путь от «кем стать» до первого трудоустройства.',
      f1_title: 'MBTI тест', f1_desc: 'Классический тест личности, адаптированный для выбора профессии. Узнай свой тип и получи персональные рекомендации.',
      f2_title: 'Карта Компаний', f2_desc: 'Интерактивная база профессий Узбекистана: зарплаты, компании по регионам, навыки и перспективы роста.',
      f3_title: 'Симуляция', f3_desc: 'Проживи рабочий день в любой профессии. Принимай решения и почувствуй работу изнутри — до выбора специальности.',
      f4_title: 'Стоимость ошибки', f4_desc: 'Узнай, во сколько реально обходится неправильный выбор профессии — в годах, деньгах и упущенных возможностях.',
      f5_title: 'Для компаний', f5_desc: 'Платформа для прямого контакта между работодателями Узбекистана и студентами, уже знакомыми с вашей сферой.',
      f6_title: 'Мифы и реальность', f6_desc: 'Сравниваем популярные представления о профессиях с тем, как они выглядят на самом деле каждый день.',
      open: 'Открыть →',
      stat1_num: '40+', stat1_label: 'Профессий в базе',
      stat2_num: '15+', stat2_label: 'Компаний-партнёров',
      stat3_num: '16', stat3_label: 'Типов личности MBTI',
    },
    test: {
      title: 'Тест личности', subtitle: 'Ответь честно — нет правильных или неправильных ответов.',
      progress: 'Прогресс', loading_title: 'Анализируем твои ответы…',
      loading_sub: 'Подбираем профессии специально для тебя'
    },
    results: {
      title: 'Твой результат', type_label: 'Твой тип личности',
      careers_title: 'Подходящие профессии',
      careers_sub: 'Основано на твоём типе личности и рынке Узбекистана',
      try_sim: 'Попробовать симуляцию',
      view_profile: 'Открыть профиль',
      salary: 'Ср. зарплата в Узбекистане'
    },
    profile: {
      title: 'Мой профиль', name_placeholder: 'Введи своё имя',
      edit_profile: 'Редактировать профиль', save: 'Сохранить',
      type_label: 'Тип личности', no_type: 'Пройди тест',
      progress_title: 'Прогресс симуляций',
      saved_title: 'Сохранённые профессии', no_saved: 'Ещё нет сохранённых профессий',
      personal_info: 'Личная информация', age: 'Возраст', city: 'Город',
      interests: 'Интересы'
    },
    map: {
      title: 'Карта Компаний', title_highlight: 'Узбекистана',
      subtitle: 'Реальные данные о зарплатах, компаниях и перспективах по каждой специальности.',
      all: 'Все', it: 'IT и Технологии', medicine: 'Медицина',
      engineering: 'Инженерия', business: 'Бизнес и Финансы', creative: 'Творческие',
      salary_label: 'Средняя зарплата / месяц', companies_label: 'Топ компании'
    },
    cost: {
      title: 'Стоимость ошибки', title_highlight: '',
      subtitle: 'Сколько стоит выбрать не ту профессию?',
      desc: 'Неправильный выбор профессии — это не просто разочарование. Это реальные потери.',
      c1_num: '4 года', c1_label: 'Потраченного времени', c1_desc: 'Средний срок обучения по ненужной специальности',
      c2_num: '88 млн', c2_label: 'Сум на обучение', c2_desc: 'Средняя стоимость 4 лет контрактного обучения в Узбекистане',
      c3_num: '144 млн', c3_label: 'Упущенный доход', c3_desc: 'Сколько можно было заработать за те же 4 года в правильной сфере',
      calc_title: 'Посчитай свои риски', calc_sub: 'Выбери профессию, которую рассматриваешь, и узнай стоимость ошибки.',
      select_prof: 'Выберите профессию…', years_label: 'Лет обучения',
      tuition_label: 'Стоимость обучения', lost_income: 'Упущенный доход',
      opportunity: 'Альтернативные расходы', total_label: 'Итого риск'
    },
    companies: {
      title: 'Для компаний',
      subtitle: 'Партнёрство с CareerQuest — прямой доступ к мотивированным студентам, уже знакомым с вашей сферой.',
      b1_title: 'Целевая аудитория', b1_desc: 'Студенты, уже прошедшие симуляцию в вашей отрасли и проявившие интерес.',
      b2_title: 'Узнаваемость бренда', b2_desc: 'Ваша компания появляется в Карте профессий как работодатель.',
      b3_title: 'Ранний найм', b3_desc: 'Находите таланты раньше конкурентов — ещё на этапе учёбы.',
      form_title: 'Оставить заявку', form_sub: 'Расскажите о вашей компании — мы свяжемся с вами.',
      company_name: 'Название компании', contact: 'Контактное лицо',
      email: 'Email', industry: 'Отрасль', submit: 'Отправить заявку',
      coming: 'Партнёрская программа в разработке. Будьте первыми!'
    },
    simulation: {
      coming_title: 'Симуляция профессий',
      coming_desc: 'Скоро вы сможете прожить целый рабочий день в любой профессии — принимать решения, справляться с вызовами и получать обратную связь от ИИ.',
      f1: 'Реалистичные рабочие сценарии', f2: 'Геймификация и прогресс',
      f3: 'Данные по компаниям Узбекистана', f4: 'ИИ-оценка и обратная связь',
      cta: 'Пройти тест пока', notify: 'Уведомить меня'
    },
    footer: {
      tagline: 'Платформа профориентации нового поколения для студентов Узбекистана.',
      platform: 'Платформа', product: 'Продукт', company: 'Компания',
      links_test: 'Пройти тест', links_map: 'Карта профессий',
      links_cost: 'Стоимость ошибки', links_sim: 'Симуляция',
      links_companies: 'Для компаний', links_about: 'О нас',
      links_contact: 'Контакты', links_privacy: 'Политика конфиденциальности',
      copy: '© 2026 CareerQuest. Все права защищены.'
    }
  },

  en: {
    nav: {
      home: 'Home', test: 'Take Test', map: 'Career Map',
      cost: 'Cost of Mistake', companies: 'For Companies',
      profile: 'Profile', simulation: 'Simulation', chatbot: 'AI Advisor'
    },
    index: {
      eyebrow: 'EdTech Platform · Uzbekistan',
      hero_title_1: 'Find the career', hero_title_2: 'that was built',
      hero_title_3: 'for you.',
      hero_desc: 'Take a personality test, explore real career paths in Uzbekistan, and experience professions through interactive simulations — before making a decision.',
      cta_test: 'Take the Test',
      cta_map: 'Career Map',
      card1_title: 'MBTI Personality Test', card1_sub: '16 questions · 5 minutes',
      card2_title: 'Job Simulation', card2_sub: 'Experience it from inside',
      card3_title: 'UZ Career Map', card3_sub: 'Real data',
      feat_title: 'Everything you need',
      feat_sub: 'One platform — the full journey from "what should I be?" to your first job.',
      f1_title: 'MBTI Test', f1_desc: 'Classic personality test adapted for career discovery. Find your type and get personalized profession recommendations.',
      f2_title: 'Career Map', f2_desc: 'Interactive database of Uzbekistan professions: salaries, companies by region, required skills and growth paths.',
      f3_title: 'Simulation', f3_desc: 'Live a work day in any profession. Make real decisions and feel the job from the inside — before choosing a major.',
      f4_title: 'Cost of Mistake', f4_desc: 'See the real cost of the wrong career choice — in years, money, and missed opportunities.',
      f5_title: 'For Companies', f5_desc: 'Direct connection between Uzbekistan employers and students already familiar with your industry.',
      f6_title: 'Myth vs Reality', f6_desc: 'We compare popular beliefs about professions with what the job actually looks like every day.',
      open: 'Open →',
      stat1_num: '40+', stat1_label: 'Professions in database',
      stat2_num: '15+', stat2_label: 'Partner companies',
      stat3_num: '16', stat3_label: 'MBTI personality types',
    },
    test: {
      title: 'Personality Test', subtitle: 'Answer honestly — there are no right or wrong answers.',
      progress: 'Progress', loading_title: 'Analysing your answers…',
      loading_sub: 'Finding the best professions for you'
    },
    results: {
      title: 'Your Result', type_label: 'Your personality type',
      careers_title: 'Matching Careers',
      careers_sub: 'Based on your personality type and the Uzbekistan job market',
      try_sim: 'Try Simulation',
      view_profile: 'Open Profile',
      salary: 'Avg. salary in Uzbekistan'
    },
    profile: {
      title: 'My Profile', name_placeholder: 'Enter your name',
      edit_profile: 'Edit Profile', save: 'Save',
      type_label: 'Personality Type', no_type: 'Take the test',
      progress_title: 'Simulation Progress',
      saved_title: 'Saved Professions', no_saved: 'No saved professions yet',
      personal_info: 'Personal Info', age: 'Age', city: 'City',
      interests: 'Interests'
    },
    map: {
      title: 'Career Map of', title_highlight: 'Uzbekistan',
      subtitle: 'Real salary data, companies and prospects for every profession.',
      all: 'All', it: 'IT & Technology', medicine: 'Medicine',
      engineering: 'Engineering', business: 'Business & Finance', creative: 'Creative',
      salary_label: 'Average salary / month', companies_label: 'Top companies'
    },
    cost: {
      title: 'The Cost of', title_highlight: 'a Wrong Choice',
      subtitle: 'How much does it cost to choose the wrong profession?',
      desc: 'The wrong career choice is not just disappointment. These are real losses.',
      c1_num: '4 years', c1_label: 'Time wasted', c1_desc: 'Average study period for an unwanted degree',
      c2_num: '88M', c2_label: 'UZS on tuition', c2_desc: 'Average cost of 4 years of contract education in Uzbekistan',
      c3_num: '144M', c3_label: 'Lost income', c3_desc: 'How much you could have earned in the right field in those 4 years',
      calc_title: 'Calculate your risk', calc_sub: 'Select the profession you\'re considering and see the cost of being wrong.',
      select_prof: 'Select a profession…', years_label: 'Years of study',
      tuition_label: 'Tuition cost', lost_income: 'Lost income',
      opportunity: 'Opportunity cost', total_label: 'Total risk'
    },
    companies: {
      title: 'For Companies',
      subtitle: 'Partner with CareerQuest — direct access to motivated students already familiar with your industry.',
      b1_title: 'Targeted Audience', b1_desc: 'Students who have already completed a simulation in your field and shown interest.',
      b2_title: 'Brand Awareness', b2_desc: 'Your company appears on the Career Map as a top employer.',
      b3_title: 'Early Hiring', b3_desc: 'Find talent before competitors — while they\'re still studying.',
      form_title: 'Apply for Partnership', form_sub: 'Tell us about your company — we\'ll reach out.',
      company_name: 'Company name', contact: 'Contact person',
      email: 'Email', industry: 'Industry', submit: 'Submit Application',
      coming: 'Partnership programme in development. Be the first!'
    },
    simulation: {
      coming_title: 'Job Simulation',
      coming_desc: 'Soon you\'ll be able to live a full work day in any profession — make decisions, handle challenges, and get AI feedback.',
      f1: 'Realistic work scenarios', f2: 'Gamification and progress',
      f3: 'Uzbekistan company data', f4: 'AI evaluation and feedback',
      cta: 'Take the test for now', notify: 'Notify me'
    },
    footer: {
      tagline: 'Next-generation career platform for students of Uzbekistan.',
      platform: 'Platform', product: 'Product', company: 'Company',
      links_test: 'Take Test', links_map: 'Career Map',
      links_cost: 'Cost of Mistake', links_sim: 'Simulation',
      links_companies: 'For Companies', links_about: 'About',
      links_contact: 'Contact', links_privacy: 'Privacy Policy',
      copy: '© 2026 CareerQuest. All rights reserved.'
    }
  },

  uz: {
    nav: {
      home: 'Bosh sahifa', test: 'Test olish', map: 'Kasblar xaritasi',
      cost: 'Xato narxi', companies: 'Kompaniyalar uchun',
      profile: 'Profil', simulation: 'Simulyatsiya', chatbot: 'AI Maslahatchi'
    },
    index: {
      eyebrow: 'EdTech Platforma · O\'zbekiston',
      hero_title_1: 'O\'zing uchun', hero_title_2: 'yaratilgan kasbni',
      hero_title_3: 'top.',
      hero_desc: 'Shaxsiyat testini o\'ta, O\'zbekistondagi real kasbiy yo\'llarni o\'rgan va qaror qabul qilishdan oldin interaktiv simulyatsiyalar orqali kasbni sinab ko\'r.',
      cta_test: 'Testni boshlash',
      cta_map: 'Kasblar xaritasi',
      card1_title: 'MBTI Shaxsiyat testi', card1_sub: '16 savol · 5 daqiqa',
      card2_title: 'Kasb simulyatsiyasi', card2_sub: 'Ichidan boshdan kechiр',
      card3_title: 'O\'zbekiston kasb xaritasi', card3_sub: 'Real ma\'lumotlar',
      feat_title: 'Kerak bo\'lgan hamma narsa',
      feat_sub: 'Bitta platforma — "kim bo\'laman?" savolidan birinchi ishgacha.',
      f1_title: 'MBTI testi', f1_desc: 'Kasb tanlash uchun moslashtirilgan klassik shaxsiyat testi. Turini top va shaxsiy tavsiyalar ol.',
      f2_title: 'Kasblar xaritasi', f2_desc: 'O\'zbekiston kasblari interaktiv bazasi: maoshlar, regionlardagi kompaniyalar, kerakli ko\'nikmalar.',
      f3_title: 'Simulyatsiya', f3_desc: 'Istalgan kasbda bir ish kunini kechir. Real qarorlar qabul qil va ixtisoslik tanlashdan oldin kasbni his et.',
      f4_title: 'Xato narxi', f4_desc: 'Noto\'g\'ri kasb tanlashning real narxini bil — yillar, pul va o\'tkazib yuborilgan imkoniyatlarda.',
      f5_title: 'Kompaniyalar uchun', f5_desc: 'O\'zbekiston ish beruvchilari va sohangizni allaqachon taniyotgan talabalar o\'rtasida to\'g\'ridan-to\'g\'ri aloqa.',
      f6_title: 'Mif va haqiqat', f6_desc: 'Kasblar haqidagi mashhur tasavvurlarni ularning har kungi ko\'rinishi bilan solishtiramiz.',
      open: 'Ochish →',
      stat1_num: '40+', stat1_label: 'Bazadagi kasblar',
      stat2_num: '15+', stat2_label: 'Hamkor kompaniyalar',
      stat3_num: '16', stat3_label: 'MBTI shaxsiyat turlari',
    },
    test: {
      title: 'Shaxsiyat testi', subtitle: 'Halol javob ber — to\'g\'ri yoki noto\'g\'ri javoblar yo\'q.',
      progress: 'Jarayon', loading_title: 'Javoblaringiz tahlil qilinmoqda…',
      loading_sub: 'Siz uchun eng mos kasblar tanlanmoqda'
    },
    results: {
      title: 'Natijang', type_label: 'Shaxsiyat turing',
      careers_title: 'Mos kasblar',
      careers_sub: 'Shaxsiyat turing va O\'zbekiston mehnat bozori asosida',
      try_sim: 'Simulyatsiyani sinash',
      view_profile: 'Profilni ochish',
      salary: 'O\'rtacha maosh (O\'zbekiston)'
    },
    profile: {
      title: 'Mening profilim', name_placeholder: 'Ismingizni kiriting',
      edit_profile: 'Profilni tahrirlash', save: 'Saqlash',
      type_label: 'Shaxsiyat turi', no_type: 'Testni o\'t',
      progress_title: 'Simulyatsiya jarayoni',
      saved_title: 'Saqlangan kasblar', no_saved: 'Hali saqlangan kasblar yo\'q',
      personal_info: 'Shaxsiy ma\'lumot', age: 'Yosh', city: 'Shahar',
      interests: 'Qiziqishlar'
    },
    map: {
      title: 'O\'zbekiston', title_highlight: 'Kasblar xaritasi',
      subtitle: 'Har bir kasb bo\'yicha real maosh, kompaniyalar va istiqbollar.',
      all: 'Hammasi', it: 'IT va Texnologiya', medicine: 'Tibbiyot',
      engineering: 'Muhandislik', business: 'Biznes va Moliya', creative: 'Ijodiy',
      salary_label: 'O\'rtacha maosh / oy', companies_label: 'Top kompaniyalar'
    },
    cost: {
      title: 'Xato', title_highlight: 'narxi',
      subtitle: 'Noto\'g\'ri kasb tanlash qancha turadi?',
      desc: 'Noto\'g\'ri kasb tanlash — bu nafaqat umidsizlik. Bu real yo\'qotishlar.',
      c1_num: '4 yil', c1_label: 'Sarflangan vaqt', c1_desc: 'Keraksiz mutaxassislik bo\'yicha o\'rtacha ta\'lim muddati',
      c2_num: '88 mln', c2_label: 'So\'m ta\'lim uchun', c2_desc: 'O\'zbekistonda 4 yillik shartnomaviy ta\'limning o\'rtacha narxi',
      c3_num: '144 mln', c3_label: 'Yo\'qotilgan daromad', c3_desc: 'To\'g\'ri sohada o\'sha 4 yilda necha pul ishlanishi mumkin edi',
      calc_title: 'Xavfingizni hisoblang', calc_sub: 'Ko\'rib chiqayotgan kasbni tanlang va xato narxini biling.',
      select_prof: 'Kasb tanlang…', years_label: 'Ta\'lim yillari',
      tuition_label: 'Ta\'lim narxi', lost_income: 'Yo\'qotilgan daromad',
      opportunity: 'Muqobil xarajatlar', total_label: 'Jami xavf'
    },
    companies: {
      title: 'Kompaniyalar uchun',
      subtitle: 'CareerQuest bilan hamkorlik — sohangizni allaqachon taniyotgan talabalar bilan to\'g\'ridan-to\'g\'ri aloqa.',
      b1_title: 'Maqsadli auditoriya', b1_desc: 'Sohangizda simulyatsiyani allaqachon o\'tgan va qiziqish bildirglar.',
      b2_title: 'Brend taniqlilik', b2_desc: 'Kompaniyangiz Kasblar xaritasida yetakchi ish beruvchi sifatida paydo bo\'ladi.',
      b3_title: 'Erta yollash', b3_desc: 'Raqobatchilardan oldin iqtidorlarni top — hali o\'qish davridayoq.',
      form_title: 'Ariza qoldirish', form_sub: 'Kompaniyangiz haqida ayting — biz siz bilan bog\'lanamiz.',
      company_name: 'Kompaniya nomi', contact: 'Aloqa shaxsi',
      email: 'Email', industry: 'Soha', submit: 'Arizani yuborish',
      coming: 'Hamkorlik dasturi ishlab chiqilmoqda. Birinchilar qatorida bo\'ling!'
    },
    simulation: {
      coming_title: 'Kasb simulyatsiyasi',
      coming_desc: 'Tez orada siz istalgan kasbda to\'liq bir ish kunini o\'tashingiz mumkin bo\'ladi — qarorlar qabul qiling, qiyinchiliklarni yechib, AI baholashini oling.',
      f1: 'Realistik ish stsenariylari', f2: 'Geymifikatsiya va jarayon',
      f3: 'O\'zbekiston kompaniyalari ma\'lumotlari', f4: 'AI baholash va fikr-mulohaza',
      cta: 'Hozircha testni o\'t', notify: 'Xabar ber'
    },
    footer: {
      tagline: 'O\'zbekiston talabalari uchun yangi avlod kasb yo\'naltirish platformasi.',
      platform: 'Platforma', product: 'Mahsulot', company: 'Kompaniya',
      links_test: 'Test olish', links_map: 'Kasblar xaritasi',
      links_cost: 'Xato narxi', links_sim: 'Simulyatsiya',
      links_companies: 'Kompaniyalar uchun', links_about: 'Biz haqimizda',
      links_contact: 'Aloqa', links_privacy: 'Maxfiylik siyosati',
      copy: '© 2026 CareerQuest. Barcha huquqlar himoyalangan.'
    }
  }
};
