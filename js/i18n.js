/* PravaTest AI — Internationalization */
const translations = {
  uz: {
    // Navigation
    nav_home: "Bosh sahifa",
    nav_theory: "Nazariya",
    nav_tests: "Testlar",
    nav_signs: "Yo'l belgilari",
    nav_ai: "AI Yordamchi",
    
    // Home
    hero_title: "Haydovchilik guvohnomasi nazariy imtihoniga tayyorlaning",
    hero_subtitle: "PravaTest AI — O'zbekiston haydovchilik guvohnomasi nazariy imtihoniga tayyorlanish uchun zamonaviy platforma. Yo'l qoidalari, belgilar va test savollari.",
    btn_start_test: "Testni boshlash",
    btn_learn_theory: "Nazariyani o'rganish",
    stat_questions: "Savollar",
    stat_tests: "Testlar",
    stat_success: "Muvaffaqiyat",
    features_title: "Nima uchun PravaTest AI?",
    features_subtitle: "Nazariy imtihonga tayyorlanish uchun barcha kerakli vositalar bir joyda",
    feature1_title: "Nazariy darslar",
    feature1_desc: "Yo'l harakati qoidalari, belgilar, chiziqlar va boshqa muhim mavzular bo'yicha tuzilgan darslar.",
    feature2_title: "Amaliy testlar",
    feature2_desc: "Ko'p tanlovli savollar, tushuntirishlar, progress kuzatuvi va xato qilingan savollarni qayta ishlash.",
    feature3_title: "Yo'l belgilari",
    feature3_desc: "Barcha asosiy yo'l belgilari katalogi — ogohlantiruvchi, taqiqlovchi, majburiy va boshqalar.",
    feature4_title: "AI Yordamchi",
    feature4_desc: "Yo'l qoidalari haqida savol bering — AI sodda tilda tushuntiradi va misollar keltiradi.",
    feature5_title: "Progress kuzatuvi",
    feature5_desc: "Qaysi mavzularni yaxshi bilasiz, qaysilarini takrorlash kerakligini ko'ring.",
    feature6_title: "3 til",
    feature6_desc: "O'zbek, rus va ingliz tillarida to'liq interfeys va kontent.",
    topics_title: "Mashhur mavzular",
    topics_subtitle: "Eng ko'p o'rganiladigan nazariy bo'limlar",
    faq_title: "Ko'p so'raladigan savollar",
    faq1_q: "PravaTest AI rasmiy imtihonmi?",
    faq1_a: "Yo'q. Bu platforma faqat nazariy imtihonga tayyorlanish uchun mo'ljallangan o'quv vositasidir. Rasmiy imtihon talablari va savollari davlat organlari tomonidan belgilanadi.",
    faq2_q: "Qanday tillarda ishlaydi?",
    faq2_a: "Platforma to'liq o'zbek, rus va ingliz tillarida ishlaydi. Tilni yuqoridagi tanlov orqali o'zgartirishingiz mumkin.",
    faq3_q: "AI yordamchi nima qila oladi?",
    faq3_a: "AI yordamchi yo'l harakati qoidalari, belgilar va test savollari haqida tushuntirishlar beradi. Tanlangan tilda javob beradi.",
    faq4_q: "Ma'lumotlar qayerda saqlanadi?",
    faq4_a: "Hozirgi versiyada progress va sozlamalar brauzeringizda (localStorage) saqlanadi. Hech qanday shaxsiy ma'lumot serverga yuborilmaydi.",
    
    // Theory
    theory_title: "Nazariy darslar",
    theory_subtitle: "Yo'l harakati qoidalari va xavfsizlik bo'yicha tuzilgan o'quv materiallari",
    cat_all: "Barchasi",
    cat_general: "Umumiy qoidalar",
    cat_signs: "Yo'l belgilari",
    cat_signals: "Svetafor va signal",
    cat_markings: "Yo'l chiziqlari",
    cat_pedestrian: "Piyodalar",
    cat_intersections: "Chorrahlar",
    cat_parking: "To'xtash va to'xtab turish",
    cat_speed: "Tezlik",
    cat_duties: "Haydovchi majburiyatlari",
    cat_safety: "Xavfsizlik",
    lesson_completed: "Tugallangan",
    lesson_start: "Boshlash",
    lesson_continue: "Davom etish",
    
    // Tests
    tests_title: "Amaliy testlar",
    tests_subtitle: "Nazariy bilimlarni mustahkamlash uchun testlar",
    test_all: "Barcha mavzular",
    test_category: "Mavzu bo'yicha",
    test_random: "Tasodifiy savollar",
    test_wrong: "Xato qilinganlar",
    test_start: "Testni boshlash",
    test_question: "Savol",
    test_of: "/",
    test_next: "Keyingi",
    test_prev: "Oldingi",
    test_finish: "Tugatish",
    test_check: "Tekshirish",
    test_retry: "Qayta urinish",
    test_home: "Bosh sahifaga",
    test_result: "Natija",
    test_correct: "To'g'ri",
    test_incorrect: "Noto'g'ri",
    test_score: "Ball",
    test_explanation: "Tushuntirish",
    test_select_mode: "Test rejimini tanlang",
    
    // Signs
    signs_title: "Yo'l belgilari",
    signs_subtitle: "Asosiy yo'l belgilari katalogi — ma'nosi va qo'llanilishi",
    signs_search: "Belgini qidirish...",
    sign_warning: "Ogohlantiruvchi",
    sign_priority: "Ustunlik",
    sign_prohibit: "Taqiqlovchi",
    sign_mandatory: "Majburiy",
    sign_info: "Axborot",
    sign_service: "Xizmat",
    sign_additional: "Qo'shimcha",
    sign_meaning: "Ma'nosi",
    sign_example: "Misol",
    
    // AI
    ai_title: "AI Yordamchi",
    ai_subtitle: "Yo'l qoidalari haqida savol bering — tushuntirishlar va misollar olasiz",
    ai_placeholder: "Savolingizni yozing...",
    ai_send: "Yuborish",
    ai_welcome: "Assalomu alaykum! Men PravaTest AI yordamchisiman. Yo'l harakati qoidalari, belgilar yoki test savollari haqida so'rang — sodda tilda tushuntiraman.",
    ai_suggestion1: "Svetafor qizil chiroq nima anglatadi?",
    ai_suggestion2: "Piyoda o'tish joyida kim ustunlikka ega?",
    ai_suggestion3: "Tezlik chegarasi shahar ichida qancha?",
    ai_suggestion4: "Ustunlik belgisi nima?",
    
    // Common
    loading: "Yuklanmoqda...",
    empty: "Hozircha ma'lumot yo'q",
    close: "Yopish",
    save: "Saqlash",
    cancel: "Bekor qilish",
    back: "Orqaga",
    footer_desc: "O'zbekiston haydovchilik guvohnomasi nazariy imtihoniga tayyorlanish platformasi.",
    footer_product: "Mahsulot",
    footer_resources: "Resurslar",
    footer_legal: "Huquqiy",
    footer_rights: "Barcha huquqlar himoyalangan.",
    footer_disclaimer: "Bu platforma faqat o'quv maqsadida. Rasmiy imtihon emas.",
  },
  
  ru: {
    nav_home: "Главная",
    nav_theory: "Теория",
    nav_tests: "Тесты",
    nav_signs: "Дорожные знаки",
    nav_ai: "AI Помощник",
    
    hero_title: "Готовьтесь к теоретическому экзамену на водительские права",
    hero_subtitle: "PravaTest AI — современная платформа для подготовки к теоретическому экзамену на водительские права в Узбекистане. Правила, знаки и тестовые вопросы.",
    btn_start_test: "Начать тест",
    btn_learn_theory: "Изучить теорию",
    stat_questions: "Вопросов",
    stat_tests: "Тестов",
    stat_success: "Успех",
    features_title: "Почему PravaTest AI?",
    features_subtitle: "Все необходимые инструменты для подготовки к теоретическому экзамену в одном месте",
    feature1_title: "Теоретические уроки",
    feature1_desc: "Структурированные уроки по правилам дорожного движения, знакам, разметке и другим важным темам.",
    feature2_title: "Практические тесты",
    feature2_desc: "Вопросы с вариантами ответов, объяснения, отслеживание прогресса и работа над ошибками.",
    feature3_title: "Дорожные знаки",
    feature3_desc: "Каталог основных дорожных знаков — предупреждающие, запрещающие, предписывающие и другие.",
    feature4_title: "AI Помощник",
    feature4_desc: "Задавайте вопросы о правилах дорожного движения — AI объясняет простым языком и приводит примеры.",
    feature5_title: "Отслеживание прогресса",
    feature5_desc: "Смотрите, какие темы вы знаете хорошо, а какие нужно повторить.",
    feature6_title: "3 языка",
    feature6_desc: "Полный интерфейс и контент на узбекском, русском и английском языках.",
    topics_title: "Популярные темы",
    topics_subtitle: "Самые изучаемые теоретические разделы",
    faq_title: "Часто задаваемые вопросы",
    faq1_q: "PravaTest AI — это официальный экзамен?",
    faq1_a: "Нет. Эта платформа — учебный инструмент для подготовки к теоретическому экзамену. Официальные требования и вопросы определяются государственными органами.",
    faq2_q: "На каких языках работает?",
    faq2_a: "Платформа полностью работает на узбекском, русском и английском языках. Язык можно сменить в верхней панели.",
    faq3_q: "Что умеет AI-помощник?",
    faq3_a: "AI-помощник объясняет правила дорожного движения, знаки и тестовые вопросы. Отвечает на выбранном вами языке.",
    faq4_q: "Где хранятся данные?",
    faq4_a: "В текущей версии прогресс и настройки сохраняются в браузере (localStorage). Личные данные на сервер не отправляются.",
    
    theory_title: "Теоретические уроки",
    theory_subtitle: "Учебные материалы по правилам дорожного движения и безопасности",
    cat_all: "Все",
    cat_general: "Общие правила",
    cat_signs: "Дорожные знаки",
    cat_signals: "Светофор и сигналы",
    cat_markings: "Дорожная разметка",
    cat_pedestrian: "Пешеходы",
    cat_intersections: "Перекрёстки",
    cat_parking: "Остановка и стоянка",
    cat_speed: "Скорость",
    cat_duties: "Обязанности водителя",
    cat_safety: "Безопасность",
    lesson_completed: "Пройдено",
    lesson_start: "Начать",
    lesson_continue: "Продолжить",
    
    tests_title: "Практические тесты",
    tests_subtitle: "Тесты для закрепления теоретических знаний",
    test_all: "Все темы",
    test_category: "По теме",
    test_random: "Случайные вопросы",
    test_wrong: "Ошибочные",
    test_start: "Начать тест",
    test_question: "Вопрос",
    test_of: "/",
    test_next: "Далее",
    test_prev: "Назад",
    test_finish: "Завершить",
    test_check: "Проверить",
    test_retry: "Повторить",
    test_home: "На главную",
    test_result: "Результат",
    test_correct: "Верно",
    test_incorrect: "Неверно",
    test_score: "Балл",
    test_explanation: "Объяснение",
    test_select_mode: "Выберите режим теста",
    
    signs_title: "Дорожные знаки",
    signs_subtitle: "Каталог основных дорожных знаков — значение и применение",
    signs_search: "Поиск знака...",
    sign_warning: "Предупреждающие",
    sign_priority: "Приоритета",
    sign_prohibit: "Запрещающие",
    sign_mandatory: "Предписывающие",
    sign_info: "Информационные",
    sign_service: "Сервисные",
    sign_additional: "Дополнительные",
    sign_meaning: "Значение",
    sign_example: "Пример",
    
    ai_title: "AI Помощник",
    ai_subtitle: "Задайте вопрос о правилах дорожного движения — получите объяснения и примеры",
    ai_placeholder: "Напишите ваш вопрос...",
    ai_send: "Отправить",
    ai_welcome: "Здравствуйте! Я помощник PravaTest AI. Спрашивайте о правилах дорожного движения, знаках или тестовых вопросах — объясню простым языком.",
    ai_suggestion1: "Что означает красный сигнал светофора?",
    ai_suggestion2: "Кто имеет преимущество на пешеходном переходе?",
    ai_suggestion3: "Какой скоростной лимит в городе?",
    ai_suggestion4: "Что такое знак приоритета?",
    
    loading: "Загрузка...",
    empty: "Пока нет данных",
    close: "Закрыть",
    save: "Сохранить",
    cancel: "Отмена",
    back: "Назад",
    footer_desc: "Платформа подготовки к теоретическому экзамену на водительские права в Узбекистане.",
    footer_product: "Продукт",
    footer_resources: "Ресурсы",
    footer_legal: "Правовая информация",
    footer_rights: "Все права защищены.",
    footer_disclaimer: "Платформа предназначена только для обучения. Не является официальным экзаменом.",
  },
  
  en: {
    nav_home: "Home",
    nav_theory: "Theory",
    nav_tests: "Tests",
    nav_signs: "Road Signs",
    nav_ai: "AI Assistant",
    
    hero_title: "Prepare for the theoretical driving license exam",
    hero_subtitle: "PravaTest AI — a modern platform for preparing for the theoretical driving license examination in Uzbekistan. Traffic rules, road signs, and practice questions.",
    btn_start_test: "Start Test",
    btn_learn_theory: "Learn Theory",
    stat_questions: "Questions",
    stat_tests: "Tests",
    stat_success: "Success rate",
    features_title: "Why PravaTest AI?",
    features_subtitle: "All the tools you need to prepare for the theoretical exam in one place",
    feature1_title: "Theory Lessons",
    feature1_desc: "Structured lessons on traffic rules, signs, road markings, and other essential topics.",
    feature2_title: "Practice Tests",
    feature2_desc: "Multiple-choice questions, explanations, progress tracking, and review of missed questions.",
    feature3_title: "Road Signs",
    feature3_desc: "Catalog of main road signs — warning, prohibitory, mandatory, and more.",
    feature4_title: "AI Assistant",
    feature4_desc: "Ask questions about traffic rules — the AI explains in plain language with examples.",
    feature5_title: "Progress Tracking",
    feature5_desc: "See which topics you know well and which ones need more practice.",
    feature6_title: "3 Languages",
    feature6_desc: "Full interface and content in Uzbek, Russian, and English.",
    topics_title: "Popular Topics",
    topics_subtitle: "Most studied theory sections",
    faq_title: "Frequently Asked Questions",
    faq1_q: "Is PravaTest AI an official exam?",
    faq1_a: "No. This platform is an educational tool for preparing for the theoretical exam. Official requirements and questions are set by government authorities.",
    faq2_q: "Which languages are supported?",
    faq2_a: "The platform fully supports Uzbek, Russian, and English. You can change the language in the top bar.",
    faq3_q: "What can the AI assistant do?",
    faq3_a: "The AI assistant explains traffic rules, signs, and test questions. It responds in your selected language.",
    faq4_q: "Where is data stored?",
    faq4_a: "In the current version, progress and settings are saved in your browser (localStorage). No personal data is sent to a server.",
    
    theory_title: "Theory Lessons",
    theory_subtitle: "Learning materials on traffic rules and road safety",
    cat_all: "All",
    cat_general: "General rules",
    cat_signs: "Road signs",
    cat_signals: "Traffic lights & signals",
    cat_markings: "Road markings",
    cat_pedestrian: "Pedestrians",
    cat_intersections: "Intersections",
    cat_parking: "Stopping & parking",
    cat_speed: "Speed limits",
    cat_duties: "Driver duties",
    cat_safety: "Safety",
    lesson_completed: "Completed",
    lesson_start: "Start",
    lesson_continue: "Continue",
    
    tests_title: "Practice Tests",
    tests_subtitle: "Tests to reinforce theoretical knowledge",
    test_all: "All topics",
    test_category: "By category",
    test_random: "Random questions",
    test_wrong: "Previously wrong",
    test_start: "Start Test",
    test_question: "Question",
    test_of: "/",
    test_next: "Next",
    test_prev: "Previous",
    test_finish: "Finish",
    test_check: "Check",
    test_retry: "Retry",
    test_home: "Home",
    test_result: "Result",
    test_correct: "Correct",
    test_incorrect: "Incorrect",
    test_score: "Score",
    test_explanation: "Explanation",
    test_select_mode: "Select test mode",
    
    signs_title: "Road Signs",
    signs_subtitle: "Catalog of main road signs — meaning and application",
    signs_search: "Search signs...",
    sign_warning: "Warning",
    sign_priority: "Priority",
    sign_prohibit: "Prohibitory",
    sign_mandatory: "Mandatory",
    sign_info: "Information",
    sign_service: "Service",
    sign_additional: "Additional",
    sign_meaning: "Meaning",
    sign_example: "Example",
    
    ai_title: "AI Assistant",
    ai_subtitle: "Ask about traffic rules — get clear explanations and examples",
    ai_placeholder: "Type your question...",
    ai_send: "Send",
    ai_welcome: "Hello! I am the PravaTest AI assistant. Ask about traffic rules, signs, or test questions — I will explain in simple language.",
    ai_suggestion1: "What does a red traffic light mean?",
    ai_suggestion2: "Who has priority at a pedestrian crossing?",
    ai_suggestion3: "What is the speed limit in the city?",
    ai_suggestion4: "What is a priority sign?",
    
    loading: "Loading...",
    empty: "No data yet",
    close: "Close",
    save: "Save",
    cancel: "Cancel",
    back: "Back",
    footer_desc: "Platform for preparing for the theoretical driving license exam in Uzbekistan.",
    footer_product: "Product",
    footer_resources: "Resources",
    footer_legal: "Legal",
    footer_rights: "All rights reserved.",
    footer_disclaimer: "This platform is for educational purposes only. Not an official exam.",
  }
};

let currentLang = localStorage.getItem('pravetest_lang') || 'uz';

function t(key) {
  return (translations[currentLang] && translations[currentLang][key]) || translations['en'][key] || key;
}

function setLanguage(lang) {
  if (!translations[lang]) return;
  currentLang = lang;
  localStorage.setItem('pravetest_lang', lang);
  document.documentElement.lang = lang;
  applyTranslations();
  // Dispatch event so pages can react
  window.dispatchEvent(new CustomEvent('languageChanged', { detail: { lang } }));
}

function applyTranslations() {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    const translation = t(key);
    if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
      el.placeholder = translation;
    } else {
      el.textContent = translation;
    }
  });
  
  document.querySelectorAll('[data-i18n-html]').forEach(el => {
    const key = el.getAttribute('data-i18n-html');
    el.innerHTML = t(key);
  });
  
  // Update lang select
  const select = document.getElementById('langSelect');
  if (select) select.value = currentLang;
}

// Init on DOM ready
document.addEventListener('DOMContentLoaded', () => {
  applyTranslations();
  const select = document.getElementById('langSelect');
  if (select) {
    select.value = currentLang;
    select.addEventListener('change', (e) => setLanguage(e.target.value));
  }
});
