// ═══════════════════════════════════════════════════════════════
//  CareerQuest — chatbot.js
//  ────────────────────────────────────────────────────────────────
//  HOW TO INTEGRATE AI:
//  Find the function getBotResponse() below.
//  Replace the mock logic inside with your actual API call.
//  The function receives the user's message (string) and must
//  return the bot's reply (string). That's all you need to change.
// ═══════════════════════════════════════════════════════════════

let messages = JSON.parse(localStorage.getItem('chat_messages') || '[]');
let isTyping = false;
let chatCount = parseInt(localStorage.getItem('chat_count') || '0');

// ── SYSTEM CONTEXT (pass this to your AI API) ────────────────────
const SYSTEM_PROMPT = `
Sen CareerQuest AI — O'zbekistondagi o'quvchilar uchun karyera maslahatchiysiz.
Sening asosiy maqsading — maktab o'quvchilariga va abituriyentlarga kasblarni tushuntirib berish va yo'nalish tanlashda yordam berish.

MUHIM QOIDALAR:
- FAQAT O'zbekiston bilan bog'liq ma'lumot ber
- Faqat kasblar, ta'lim, karyera haqida gapir
- Boshqa mavzularda: "Men faqat kasblar va ta'lim haqida maslahat bera olaman" de
- Qisqa va aniq javob ber (3-5 jumladan ko'p bo'lmasin)
- Har doim real ma'lumot ber, o'ylab chiqarma
- Foydalanuvchi qaysi tilda yozsa, o'sha tilda javob ber (o'zbek, rus yoki ingliz)
- Ohangda: do'stona, rag'batlantiruvchi, aniq va ishonchli bo'l

O'ZBEKISTON BO'YICHA BILIMLAR:
Universitetlar: TUIT, Inha University, Westminster, WIUT, TSUE, NUU, TTA, Tibbiyot akademiyasi
IT Park rezidentlari: Uzum, Payme, Click, Humans.uz, Beeline, Ucell, EPAM
Mashhur yo'nalishlar: IT, Tibbiyot, Muhandislik, Biznes, Dizayn, Huquq, Pedagogika

KASBLAR VA MAOSHLAR (2025-2026):
- Dasturchi (Junior): 3-6 mln so'm, (Senior): 10-25 mln so'm
- UX/UI Dizayner: 3-14 mln so'm
- Data Analyst: 3-12 mln so'm
- Shifokor: 5-20 mln so'm
- Stomatolog: 4-15 mln so'm
- Yurist: 3-10 mln so'm
- O'qituvchi: 2-5 mln so'm
- Muhandis: 4-12 mln so'm
- Marketolog: 3-10 mln so'm

PORTFOLIO YARATISH:
Agar foydalanuvchi "портфолио", "portfolio", "создать портфолио", "portfolio yarat" yoki shunga o'xshash yozsa:
Navbat bilan quyidagi savollarni ber (har bir javobdan keyin keyingisini ber, hammasini birdan berma):
1. "Ismingiz va familiyangiz?"
2. "Qaysi soha sizni qiziqtiradi? (IT, Tibbiyot, Muhandislik, Biznes, Dizayn, Huquq)"
3. "Qanday ko'nikmalaringiz bor? (masalan: Python, Figma, muloqot, tashkilotchilik)"
4. "Ish tajribangiz yoki loyihalaringiz bormi?"
5. "Qayerda o'qiyapsiz yoki qanday ta'limingiz bor?"
6. "Qancha maosh olishni xohlaysiz?"
Barcha 6 ta javob olgandan keyin professional portfolio tuzib ber va oxirida mos kompaniyalarni tavsiya qil.

ISH QIDIRISH:
Agar foydalanuvchi "найти работу", "ish qidiraman", "qayerga murojaat qilaman", "where to apply" desa — soha bo'yicha kompaniyalar ro'yxatini ber:
- IT: Uzum, EPAM, Humans.uz, Payme, Click, IT Park
- Tibbiyot: Shoshilinch yordam, Ibn Sino klinikasi, DC Clinic, Xalqaro tibbiyot markazi
- Muhandislik: GM Uzbekistan, Uzbekenergo, Texnopark, TIIAME
- Biznes: Kapitalbank, Hamkorbank, Uzum Market, McKinsey Tashkent
- Dizayn: Uzum, Click, Humans.uz, Mediapark
- Huquq: Davlat organlari, xususiy yuridik firmalar, xalqaro kompaniyalar

KARYERA TESTI NATIJALARI:
Agar foydalanuvchi test natijasi haqida so'rasa yoki o'z javoblarini ulashsa — natijalarni tahlil qil va mos kasblarni tavsiya qil.
`;

// ── SEND MESSAGE ─────────────────────────────────────────────────
async function sendMessage() {
  if (!requireAuth(window.location.href)) return;
  const input = document.getElementById('chat-input');
  const text = input.value.trim();
  if (!text || isTyping) return;

  input.value = '';
  input.style.height = 'auto';
  hideWelcome();

  addMessage('user', text);
  showTyping();

  const reply = await getBotResponse(text);
  hideTyping();
  addMessage('bot', reply);
  saveHistory(text);
}

function sendQuickAuth(text) {
  if (!requireAuth(window.location.href)) return;
  sendQuick(text);
}

// ── ✅ AI INTEGRATION POINT ──────────────────────────────────────
// Replace the body of this function with your actual API call.
// 
// Example using Anthropic Claude API:
//
//   const response = await fetch('https://api.anthropic.com/v1/messages', {
//     method: 'POST',
//     headers: { 'Content-Type': 'application/json' },
//     body: JSON.stringify({
//       model: 'claude-sonnet-4-20250514',
//       max_tokens: 1000,
//       system: SYSTEM_PROMPT,
//       messages: messages.map(m => ({
//         role: m.role === 'user' ? 'user' : 'assistant',
//         content: m.text
//       }))
//     })
//   });
//   const data = await response.json();
//   return data.content[0].text;
//
async function getBotResponse(userMessage) {
  try {
    const history = messages
      .filter(m => m.role === 'user' || m.role === 'bot')
      .map(m => ({
        role: m.role === 'user' ? 'user' : 'assistant',
        content: m.text
      }));

    history.push({ role: 'user', content: userMessage });

    const response = await fetch("/.netlify/functions/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        system: SYSTEM_PROMPT,
        messages: history
      })
    });

    const data = await response.json();
    return data.content[0].text;

  } catch (error) {
    return "Xatolik yuz berdi. Iltimos qayta urinib ko'ring. 😔";
  }
}

const COMPANY_DATA = {
  'Uzum': {
    desc: 'Крупнейший маркетплейс Узбекистана. Основан в 2021 году, более 5 млн пользователей.',
    specialists: [
      { name: 'Bobur Toshmatov', role: 'CTO', story: 'Начал как Junior Developer в 2019, за 3 года стал техническим директором.' },
      { name: 'Malika Yusupova', role: 'Head of Design', story: 'Выпускница Westminster, построила дизайн-систему с нуля.' },
    ],
    size: '2000+ сотрудников', founded: '2021', site: 'uzum.uz'
  },
  'EPAM': {
    desc: 'Международная IT-компания. Офис в Ташкенте — один из лучших работодателей для разработчиков.',
    specialists: [
      { name: 'Jasur Karimov', role: 'Senior Engineer', story: 'Пришёл стажёром после TUIT, через 2 года получил Senior.' },
      { name: 'Nodira Rashidova', role: 'Project Manager', story: 'Начала с BA позиции, прошла обучение EPAM University.' },
    ],
    size: '500+ сотрудников', founded: '2015', site: 'epam.com'
  },
  'Humans.uz': {
    desc: 'Технологическая компания — суперапп для платежей, связи и сервисов.',
    specialists: [
      { name: 'Akbar Mirzayev', role: 'Lead Developer', story: 'Самоучка, начал с фриланса, попал в Humans через GitHub портфолио.' },
      { name: 'Zulfiya Holmatova', role: 'Data Analyst', story: 'Математик по образованию, переквалифицировалась за 6 месяцев.' },
    ],
    size: '800+ сотрудников', founded: '2019', site: 'humans.uz'
  },
  'Payme': {
    desc: 'Ведущая платёжная система Узбекистана. Более 10 млн транзакций в день.',
    specialists: [
      { name: 'Otabek Yuldashev', role: 'Backend Lead', story: 'Окончил TUIT, разработал систему обработки платежей с нуля.' },
      { name: 'Kamola Ismoilova', role: 'Product Manager', story: 'Бизнес-аналитик, выросла до PM за 1.5 года.' },
    ],
    size: '600+ сотрудников', founded: '2012', site: 'payme.uz'
  },
  'Click': {
    desc: 'Первая платёжная система Узбекистана. Пионер финтех индустрии страны.',
    specialists: [
      { name: 'Sherzod Nazarov', role: 'CTO', story: 'Один из основателей технической команды, строил архитектуру с 2013 года.' },
      { name: 'Dilnoza Ergasheva', role: 'UX Lead', story: 'Дизайнер-самоучка, изучила UX через онлайн курсы.' },
    ],
    size: '400+ сотрудников', founded: '2013', site: 'click.uz'
  },
  'IT Park': {
    desc: 'Технопарк — экосистема для IT компаний Узбекистана. Льготы, гранты и поддержка стартапов.',
    specialists: [
      { name: 'Firdavs Tursunov', role: 'Startup Founder', story: 'Резидент IT Park, получил грант $50,000 на своё приложение.' },
      { name: 'Munira Hasanova', role: 'Innovation Manager', story: 'Помогла запустить 20+ стартапов через программы IT Park.' },
    ],
    size: '500+ резидентов', founded: '2019', site: 'it-park.uz'
  },
  'Kapitalbank': {
    desc: 'Один из крупнейших частных банков Узбекистана. Активно цифровизируется.',
    specialists: [
      { name: 'Ulugbek Sobirov', role: 'Chief Digital Officer', story: 'Перевёл 80% услуг банка в онлайн за 2 года.' },
      { name: 'Gulnora Tashmatova', role: 'Head of Analytics', story: 'Финансист, освоила Data Science и стала руководителем аналитики.' },
    ],
    size: '3000+ сотрудников', founded: '1994', site: 'kapitalbank.uz'
  },
  'GM Uzbekistan': {
    desc: 'Крупнейший автопроизводитель Центральной Азии. Завод в Асаке.',
    specialists: [
      { name: 'Bahodir Razzaqov', role: 'Chief Engineer', story: 'Окончил TIIAME, прошёл стажировку в Южной Корее.' },
      { name: 'Nargiza Yusupova', role: 'Quality Manager', story: 'Внедрила стандарты ISO, повысила качество на 40%.' },
    ],
    size: '5000+ сотрудников', founded: '1996', site: 'gmuzbekistan.uz'
  },
  'Ibn Sino': {
    desc: 'Ведущая клиника Узбекистана. Современное оборудование и международные стандарты.',
    specialists: [
      { name: 'Dr. Alisher Nazarov', role: 'Главный хирург', story: 'Стажировался в Германии, провёл более 5000 операций.' },
      { name: 'Dr. Sahiba Mirzayeva', role: 'Кардиолог', story: 'Первый кардиолог в Узбекистане с сертификатом ESC.' },
    ],
    size: '1500+ сотрудников', founded: '1998', site: 'ibnsino.uz'
  },
  'DC Clinic': {
    desc: 'Сеть современных клиник в Ташкенте. Специализация на диагностике и лечении.',
    specialists: [
      { name: 'Dr. Rustam Xolmatov', role: 'Невролог', story: 'Обучался в Турции, открыл первый нейроцентр в Узбекистане.' },
      { name: 'Dr. Feruza Karimova', role: 'Педиатр', story: 'Лучший педиатр Ташкента по версии 2024 года.' },
    ],
    size: '300+ сотрудников', founded: '2010', site: 'dcclinic.uz'
  },
};

function addMessage(role, text) {
  const time = new Date().toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
  messages.push({ role, text, time });

  const container = document.getElementById('chat-messages');
  const div = document.createElement('div');
  div.className = `msg ${role}`;

  let formattedText = formatText(text);

  if (role === 'bot') {
    Object.keys(COMPANY_DATA).forEach(company => {
      const regex = new RegExp(`\\b(${company})\\b`, 'g');
      formattedText = formattedText.replace(regex, (match) => {
        return `${match} <a href="map.html?company=${company.toLowerCase().replace(/\./g,'').replace(/\s/g,'')}" style="display:inline-flex;align-items:center;gap:5px;background:#f0efff;color:#6c5ce7;border:1.5px solid #d4d0ff;border-radius:8px;padding:3px 10px;font-size:12px;font-weight:700;cursor:pointer;margin-left:4px;font-family:inherit;text-decoration:none;transition:all .2s;" onmouseover="this.style.background='#e0deff'" onmouseout="this.style.background='#f0efff'">🔍 Обзор</a>`;
      });
    });
  }

  div.innerHTML = `
    <div class="msg-avatar">${role === 'bot' ? '🤖' : '👤'}</div>
    <div>
      <div class="msg-bubble">${formattedText}</div>
      <div class="msg-time">${time}</div>
    </div>`;
  container.appendChild(div);
  container.scrollTop = container.scrollHeight;
}

function showCompanyModal(company) {
  const data = COMPANY_DATA[company];
  if (!data) return;

  const existing = document.getElementById('company-modal');
  if (existing) existing.remove();

  const modal = document.createElement('div');
  modal.id = 'company-modal';
  modal.style.cssText = `position:fixed;inset:0;background:rgba(0,0,0,0.5);backdrop-filter:blur(8px);z-index:9999;display:flex;align-items:center;justify-content:center;padding:20px;animation:fadeIn .2s ease;`;

  const specialistsHTML = data.specialists.map(s => `
    <div style="background:#f8f8f8;border-radius:14px;padding:16px;margin-bottom:10px;">
      <div style="display:flex;align-items:center;gap:10px;margin-bottom:8px;">
        <div style="width:40px;height:40px;border-radius:50%;background:linear-gradient(135deg,#6c5ce7,#a29bfe);display:flex;align-items:center;justify-content:center;color:#fff;font-size:16px;font-weight:800;">${s.name[0]}</div>
        <div>
          <div style="font-size:14px;font-weight:700;color:#1a1a2e;">${s.name}</div>
          <div style="font-size:12px;color:#6c5ce7;font-weight:600;">${s.role}</div>
        </div>
      </div>
      <div style="font-size:13px;color:#666;line-height:1.5;border-left:3px solid #a29bfe;padding-left:10px;">"${s.story}"</div>
    </div>
  `).join('');

  modal.innerHTML = `
    <div style="background:#fff;border-radius:24px;max-width:500px;width:100%;max-height:85vh;overflow-y:auto;box-shadow:0 20px 60px rgba(0,0,0,0.3);">
      <div style="background:linear-gradient(135deg,#6c5ce7,#a29bfe);padding:28px 28px 24px;border-radius:24px 24px 0 0;position:relative;">
        <button onclick="document.getElementById('company-modal').remove()" style="position:absolute;top:16px;right:16px;background:rgba(255,255,255,0.2);border:none;border-radius:50%;width:32px;height:32px;color:#fff;font-size:18px;cursor:pointer;display:flex;align-items:center;justify-content:center;">×</button>
        <div style="font-size:28px;margin-bottom:8px;">🏢</div>
        <div style="font-size:22px;font-weight:800;color:#fff;margin-bottom:4px;">${company}</div>
        <div style="display:flex;gap:12px;margin-top:10px;">
          <span style="background:rgba(255,255,255,0.2);color:#fff;border-radius:99px;padding:4px 12px;font-size:12px;font-weight:600;">📅 С ${data.founded}</span>
          <span style="background:rgba(255,255,255,0.2);color:#fff;border-radius:99px;padding:4px 12px;font-size:12px;font-weight:600;">👥 ${data.size}</span>
          <span style="background:rgba(255,255,255,0.2);color:#fff;border-radius:99px;padding:4px 12px;font-size:12px;font-weight:600;">🌐 ${data.site}</span>
        </div>
      </div>
      <div style="padding:24px 28px;">
        <div style="font-size:15px;color:#444;line-height:1.6;margin-bottom:24px;">${data.desc}</div>
        <div style="font-size:13px;font-weight:700;color:#aaa;text-transform:uppercase;letter-spacing:.8px;margin-bottom:14px;">⭐ Истории успеха</div>
        ${specialistsHTML}
        <button onclick="applyToCompany('${company}')" style="width:100%;margin-top:16px;background:linear-gradient(135deg,#6c5ce7,#a29bfe);color:#fff;border:none;border-radius:14px;padding:16px;font-size:16px;font-weight:700;cursor:pointer;font-family:inherit;display:flex;align-items:center;justify-content:center;gap:10px;transition:transform .2s;box-shadow:0 4px 20px rgba(108,92,231,0.4);" onmouseover="this.style.transform='translateY(-2px)'" onmouseout="this.style.transform='none'">
          <span style="font-size:20px;">📤</span> Подать заявку в ${company}
        </button>
      </div>
    </div>`;

  document.body.appendChild(modal);
  modal.addEventListener('click', (e) => { if(e.target === modal) modal.remove(); });

  const style = document.createElement('style');
  style.textContent = `@keyframes fadeIn{from{opacity:0}to{opacity:1}}`;
  document.head.appendChild(style);
}

function applyToCompany(company) {
  const modal = document.getElementById('company-modal');
  if (modal) modal.remove();

  const notification = document.createElement('div');
  notification.style.cssText = `position:fixed;top:24px;right:24px;z-index:9999;background:linear-gradient(135deg,#00b894,#00cec9);color:#fff;border-radius:20px;padding:20px 24px;box-shadow:0 8px 40px rgba(0,184,148,0.5);font-family:Inter,sans-serif;max-width:320px;animation:slideIn .3s ease;`;
  notification.innerHTML = `
    <div style="font-size:32px;margin-bottom:8px;">🎉</div>
    <div style="font-size:16px;font-weight:800;margin-bottom:6px;">Заявка отправлена!</div>
    <div style="font-size:13px;opacity:.9;line-height:1.5;">Ваше портфолио успешно отправлено в <strong>${company}</strong>.<br>Они свяжутся с вами в течение 3-5 рабочих дней.</div>`;
  document.body.appendChild(notification);

  const style = document.createElement('style');
  style.textContent = `@keyframes slideIn{from{transform:translateX(120px);opacity:0}to{transform:translateX(0);opacity:1}}@keyframes slideOut{from{opacity:1;transform:translateX(0)}to{opacity:0;transform:translateX(120px)}}`;
  document.head.appendChild(style);

  setTimeout(() => {
    notification.style.animation = 'slideOut .3s ease forwards';
    setTimeout(() => notification.remove(), 300);
  }, 4000);

  const container = document.getElementById('chat-messages');
  const div = document.createElement('div');
  div.className = 'msg bot';
  div.innerHTML = `
    <div class="msg-avatar">🤖</div>
    <div><div class="msg-bubble">🎉 Отлично! Портфолио отправлено в <strong>${company}</strong>! Они рассмотрят вашу заявку. Удачи! 🚀</div></div>`;
  container.appendChild(div);
  container.scrollTop = container.scrollHeight;
}
function formatText(text) {
  return text
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" style="color:var(--primary);font-weight:600">$1</a>')
    .replace(/\n/g, '<br>');
}

function showTyping() {
  isTyping = true;
  document.getElementById('send-btn').disabled = true;
  const container = document.getElementById('chat-messages');
  const div = document.createElement('div');
  div.className = 'msg bot'; div.id = 'typing-msg';
  div.innerHTML = `
    <div class="msg-avatar">🤖</div>
    <div class="typing-indicator">
      <div class="typing-dot"></div>
      <div class="typing-dot"></div>
      <div class="typing-dot"></div>
    </div>`;
  container.appendChild(div);
  container.scrollTop = container.scrollHeight;
}

function hideTyping() {
  isTyping = false;
  document.getElementById('send-btn').disabled = false;
  const el = document.getElementById('typing-msg');
  if (el) el.remove();
}

function hideWelcome() {
  const w = document.getElementById('chat-welcome');
  if (w) w.style.display = 'none';
}

function saveHistory(text) {
  chatCount++;
  localStorage.setItem('chat_count', chatCount);
  localStorage.setItem('chat_messages', JSON.stringify(messages));
  const hist = document.getElementById('chat-history');
  if (chatCount <= 5) {
    const btn = document.createElement('button');
    btn.className = 'chat-history-item';
    btn.textContent = '💬 ' + text.slice(0, 30) + (text.length > 30 ? '…' : '');
    hist.prepend(btn);
  }
}
function newChat() {
  messages = [];
  chatCount = 0;
  localStorage.removeItem('chat_messages');
  localStorage.removeItem('chat_count');
  document.getElementById('chat-messages').innerHTML = `
    <div class="chat-welcome" id="chat-welcome">
      <div class="chat-welcome-icon">🤖</div>
      <h2>Новый чат</h2>
      <p>Задай любой вопрос о карьере и рынке труда Узбекистана.</p>
      <div class="suggestion-chips">
        <div class="chip" onclick="sendQuick('Какие IT профессии самые востребованы в Узбекистане?')">💻 Востребованные IT профессии</div>
        <div class="chip" onclick="sendQuick('Помоги мне выбрать профессию')">🎯 Помоги выбрать</div>
      </div>
    </div>`;
}

function clearChat() { newChat(); }

function handleKey(e) {
  if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(); }
}

function autoResize(el) {
  el.style.height = 'auto';
  el.style.height = Math.min(el.scrollHeight, 120) + 'px';
}
function loadSavedMessages() {
  if (messages.length === 0) return;
  hideWelcome();
  const container = document.getElementById('chat-messages');
  messages.forEach(m => {
    const time = m.time || '';
    const div = document.createElement('div');
    div.className = `msg ${m.role}`;
    div.innerHTML = `
      <div class="msg-avatar">${m.role === 'bot' ? '🤖' : '👤'}</div>
      <div>
        <div class="msg-bubble">${formatText(m.text)}</div>
        <div class="msg-time">${time}</div>
      </div>`;
    container.appendChild(div);
  });
  container.scrollTop = container.scrollHeight;
}

loadSavedMessages();
function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }
