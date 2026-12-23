/* PravaTest AI — AI Assistant (rule-based educational responses) */

const AI_KNOWLEDGE = [
  {
    keywords: ['qizil', 'красный', 'red', 'svetafor', 'светофор', 'traffic light', 'chiroq'],
    responses: {
      uz: 'Svetaforning qizil chirog\'i harakatni to\'liq taqiqlaydi. Haydovchi to\'xtashi shart. Sariq signal ogohlantirish, yashil esa harakatga ruxsat beradi (boshqa cheklovlar bo\'lmasa). Tartibga soluvchi signallari svetafor dan ustunlikka ega.',
      ru: 'Красный сигнал светофора полностью запрещает движение. Водитель обязан остановиться. Жёлтый — предупреждение, зелёный — движение разрешено (если нет других ограничений). Сигналы регулировщика имеют приоритет над светофором.',
      en: 'A red traffic light completely prohibits movement. The driver must stop. Yellow is a warning; green allows movement (unless other restrictions apply). Controller signals take priority over traffic lights.'
    }
  },
  {
    keywords: ['piyoda', 'пешеход', 'pedestrian', 'o\'tish', 'переход', 'crosswalk', 'crossing'],
    responses: {
      uz: 'Piyoda o\'tish joyida piyodalar ustunlikka ega. Haydovchi yo\'l berishi va tezlikni kamaytirishi kerak. Bolalar, keksalar va nogironlarga alohida e\'tibor bering. Belgilanmagan o\'tish joylarida ham ehtiyot bo\'ling.',
      ru: 'На пешеходном переходе пешеходы имеют преимущество. Водитель должен уступить и снизить скорость. Уделяйте особое внимание детям, пожилым и людям с ограниченными возможностями. Будьте осторожны и на нерегулируемых переходах.',
      en: 'Pedestrians have priority at crosswalks. Drivers must yield and reduce speed. Give special attention to children, elderly people and people with disabilities. Be careful at uncontrolled crossings as well.'
    }
  },
  {
    keywords: ['tezlik', 'скорость', 'speed', 'limit', 'chegarа', 'лимит', '60'],
    responses: {
      uz: 'Aholi punktlarida odatda tezlik chegarasi 60 km/soat (boshqa belgi bo\'lmasa). Har doim yo\'l sharoiti, ob-havo va ko\'rinishga mos tezlikni tanlang. Aniq qiymatlarni amaldagi qonunchilikka tekshiring.',
      ru: 'В населённых пунктах обычно действует лимит 60 км/ч (если нет иного знака). Всегда выбирайте скорость по дорожным условиям, погоде и видимости. Сверяйте точные значения с действующим законодательством.',
      en: 'In built-up areas the usual speed limit is 60 km/h (unless otherwise signed). Always choose a speed appropriate for road conditions, weather and visibility. Verify exact values with current legislation.'
    }
  },
  {
    keywords: ['ustunlik', 'приоритет', 'priority', 'yo\'l ber', 'уступи', 'give way', 'yield', 'o\'ng'],
    responses: {
      uz: 'Teng ahamiyatli chorrahada o\'ng tomondan kelayotgan transportga yo\'l beriladi («o\'ng qo\'l qoidasi»). Asosiy yo\'l belgisi bilan belgilangan yo\'lda harakatlanayotganlar ustunlikka ega. Aylanma harakatda odatda aylanma ichidagilar ustunlikka ega (belgilarga qarab).',
      ru: 'На равнозначном перекрёстке уступают транспорту справа («правило правой руки»). На главной дороге (по знаку) имеют преимущество. На круговом движении обычно приоритет у находящихся на круге (согласно знакам).',
      en: 'At equal-priority intersections, yield to traffic from the right (right-hand rule). Vehicles on a main road (per sign) have priority. On roundabouts, vehicles already on the circle usually have priority (according to signs).'
    }
  },
  {
    keywords: ['belgi', 'знак', 'sign', 'ogohlantir', 'предупрежд', 'warning', 'taqiqlov', 'запрещ'],
    responses: {
      uz: 'Yo\'l belgilari turlari: ogohlantiruvchi (uchburchak, xavf haqida), ustunlik (kimga yo\'l berish), taqiqlovchi (dumaloq, qizil hoshiya), majburiy (yo\'nalish), axborot va xizmat. Har bir belgining ma\'nosini «Yo\'l belgilari» bo\'limida ko\'rishingiz mumkin.',
      ru: 'Типы знаков: предупреждающие (треугольник, об опасности), приоритета (кому уступать), запрещающие (круг, красная кайма), предписывающие (направление), информационные и сервисные. Значения смотрите в разделе «Дорожные знаки».',
      en: 'Sign types: warning (triangle, danger), priority (who yields), prohibitory (circle, red border), mandatory (direction), information and service. See the Road Signs section for meanings.'
    }
  },
  {
    keywords: ['kamar', 'ремень', 'belt', 'xavfsizlik', 'безопасн', 'safety', 'bola', 'детск', 'child'],
    responses: {
      uz: 'Xavfsizlik kamari haydovchi va barcha yo\'lovchilar uchun muhim. Bolalar uchun yoshga mos o\'rindiq ishlating. Charchoq yoki mastlik holatida haydamang. Mobil telefondan foydalanishni cheklang.',
      ru: 'Ремень безопасности важен для водителя и всех пассажиров. Для детей используйте кресла по возрасту. Не управляйте в состоянии усталости или опьянения. Ограничьте использование телефона.',
      en: 'Seat belts are important for the driver and all passengers. Use age-appropriate child seats. Do not drive when tired or under the influence. Limit phone use.'
    }
  },
  {
    keywords: ['to\'xtash', 'остановка', 'stop', 'parkovka', 'стоянк', 'parking'],
    responses: {
      uz: 'Piyoda o\'tish joylarida, chorrahada, ko\'priklarda to\'xtash odatda taqiqlanadi. Belgilar va chiziqlar aniq ko\'rsatmalarni beradi. Avtobus to\'xtash joylarida boshqa transportga xalaqit bermang.',
      ru: 'На пешеходных переходах, перекрёстках, мостах остановка обычно запрещена. Знаки и разметка дают точные указания. Не создавайте помех на остановках общественного транспорта.',
      en: 'Stopping is usually prohibited at crosswalks, intersections and bridges. Signs and markings give precise instructions. Do not obstruct public transport stops.'
    }
  },
  {
    keywords: ['chorraha', 'перекрёсток', 'intersection', 'aylanma', 'кругов', 'roundabout'],
    responses: {
      uz: 'Chorrahalarda harakat tartibi belgilar, svetafor yoki umumiy qoidalar bilan belgilanadi. Teng ahamiyatli chorrahada o\'ng tomondan kelayotganlarga yo\'l bering. Tartibga soluvchi signallari eng yuqori ustunlikka ega.',
      ru: 'Порядок на перекрёстках определяется знаками, светофором или общими правилами. На равнозначном — уступайте справа. Сигналы регулировщика имеют наивысший приоритет.',
      en: 'Movement at intersections is set by signs, lights or general rules. At equal intersections yield to the right. Controller signals have the highest priority.'
    }
  }
];

function getAIResponse(userText) {
  const lower = userText.toLowerCase();
  const lang = currentLang;
  
  for (const item of AI_KNOWLEDGE) {
    if (item.keywords.some(kw => lower.includes(kw.toLowerCase()))) {
      return item.responses[lang] || item.responses.en;
    }
  }
  
  // Default responses
  const defaults = {
    uz: 'Savolingizni tushundim. Yo\'l harakati qoidalari, svetafor, piyodalar, tezlik, chorrahаlar yoki yo\'l belgilari haqida aniqroq so\'rang — batafsil tushuntiraman. Shuningdek, «Nazariya» va «Testlar» bo\'limlaridan foydalaning.',
    ru: 'Я понял ваш вопрос. Спросите конкретнее о правилах дорожного движения, светофоре, пешеходах, скорости, перекрёстках или знаках — объясню подробнее. Также пользуйтесь разделами «Теория» и «Тесты».',
    en: 'I understood your question. Ask more specifically about traffic rules, traffic lights, pedestrians, speed, intersections or signs — I will explain in more detail. Also use the Theory and Tests sections.'
  };
  return defaults[lang] || defaults.en;
}

function initAIChat() {
  const messagesEl = document.getElementById('chatMessages');
  const inputEl = document.getElementById('chatInput');
  const sendBtn = document.getElementById('chatSend');
  const suggestionsEl = document.getElementById('chatSuggestions');
  
  if (!messagesEl || !inputEl) return;
  
  function addMessage(text, isUser) {
    const div = document.createElement('div');
    div.className = 'message ' + (isUser ? 'user' : 'bot');
    if (!isUser) {
      div.innerHTML = `<div class="bot-label">PravaTest AI</div>${text}`;
    } else {
      div.textContent = text;
    }
    messagesEl.appendChild(div);
    messagesEl.scrollTop = messagesEl.scrollHeight;
  }
  
  function showTyping(cb) {
    const div = document.createElement('div');
    div.className = 'message bot';
    div.id = 'typingMsg';
    div.innerHTML = '<div class="bot-label">PravaTest AI</div><div class="typing-indicator"><span></span><span></span><span></span></div>';
    messagesEl.appendChild(div);
    messagesEl.scrollTop = messagesEl.scrollHeight;
    setTimeout(() => {
      div.remove();
      cb();
    }, 600 + Math.random() * 400);
  }
  
  function send() {
    const text = inputEl.value.trim();
    if (!text) return;
    addMessage(text, true);
    inputEl.value = '';
    
    showTyping(() => {
      const reply = getAIResponse(text);
      addMessage(reply, false);
    });
  }
  
  sendBtn.addEventListener('click', send);
  inputEl.addEventListener('keydown', e => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      send();
    }
  });
  
  // Suggestions
  if (suggestionsEl) {
    suggestionsEl.querySelectorAll('.suggestion').forEach(btn => {
      btn.addEventListener('click', () => {
        inputEl.value = btn.textContent;
        send();
      });
    });
  }
  
  // Welcome
  addMessage(t('ai_welcome'), false);
  
  // Re-welcome on language change
  window.addEventListener('languageChanged', () => {
    // Update suggestions text
    const keys = ['ai_suggestion1', 'ai_suggestion2', 'ai_suggestion3', 'ai_suggestion4'];
    suggestionsEl.querySelectorAll('.suggestion').forEach((btn, i) => {
      if (keys[i]) btn.textContent = t(keys[i]);
    });
  });
}

document.addEventListener('DOMContentLoaded', initAIChat);
