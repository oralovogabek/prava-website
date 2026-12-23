/* PravaTest AI — Educational Content Data
   Theoretical driving exam preparation for Uzbekistan.
   Content is educational; not an official exam.
*/

const LESSONS = [
  {
    id: 'gen-1',
    category: 'general',
    title: { uz: 'Yo\'l harakati qoidalari asoslari', ru: 'Основы правил дорожного движения', en: 'Basics of traffic rules' },
    desc: { uz: 'Yo\'l harakati ishtirokchilari, transport vositalari va asosiy tushunchalar.', ru: 'Участники дорожного движения, транспортные средства и основные понятия.', en: 'Road users, vehicles and basic concepts.' },
    content: {
      uz: `<p>Yo'l harakati qoidalari (YHQ) barcha ishtirokchilar — haydovchilar, piyodalar va yo'lovchilar uchun majburiydir.</p>
      <p><strong>Asosiy tushunchalar:</strong></p>
      <ul>
        <li><strong>Haydovchi</strong> — transport vositasini boshqarayotgan shaxs.</li>
        <li><strong>Piyoda</strong> — yo'lda piyoda harakatlanayotgan shaxs.</li>
        <li><strong>Yo'l</strong> — transport vositalari harakati uchun mo'ljallangan yer yoki sun'iy inshoot.</li>
        <li><strong>Qatnov qismi</strong> — transport vositalari harakati uchun mo'ljallangan yo'l qismi.</li>
      </ul>
      <p class="note"><strong>Muhim:</strong> Har bir ishtirokchi xavfsizlikni ta'minlash va boshqalarga xalaqit bermaslik majburiyatiga ega.</p>`,
      ru: `<p>Правила дорожного движения (ПДД) обязательны для всех участников — водителей, пешеходов и пассажиров.</p>
      <p><strong>Основные понятия:</strong></p>
      <ul>
        <li><strong>Водитель</strong> — лицо, управляющее транспортным средством.</li>
        <li><strong>Пешеход</strong> — лицо, находящееся вне транспортного средства на дороге.</li>
        <li><strong>Дорога</strong> — обустроенная или приспособленная полоса земли для движения ТС.</li>
        <li><strong>Проезжая часть</strong> — элемент дороги, предназначенный для движения транспортных средств.</li>
      </ul>
      <p class="note"><strong>Важно:</strong> Каждый участник обязан обеспечивать безопасность и не создавать помех другим.</p>`,
      en: `<p>Traffic rules are mandatory for all road users — drivers, pedestrians and passengers.</p>
      <p><strong>Basic concepts:</strong></p>
      <ul>
        <li><strong>Driver</strong> — a person driving a vehicle.</li>
        <li><strong>Pedestrian</strong> — a person moving on the road outside a vehicle.</li>
        <li><strong>Road</strong> — a strip of land or structure intended for vehicle traffic.</li>
        <li><strong>Carriageway</strong> — the part of the road intended for vehicle movement.</li>
      </ul>
      <p class="note"><strong>Important:</strong> Every participant must ensure safety and not create obstacles for others.</p>`
    }
  },
  {
    id: 'sig-1',
    category: 'signals',
    title: { uz: 'Svetafor va tartibga soluvchi signallari', ru: 'Светофор и сигналы регулировщика', en: 'Traffic lights and controller signals' },
    desc: { uz: 'Svetafor ranglari va tartibga soluvchi ishoralarining ma\'nosi.', ru: 'Значение цветов светофора и жестов регулировщика.', en: 'Meaning of traffic light colors and controller gestures.' },
    content: {
      uz: `<p>Svetafor yo'l harakatini tartibga soladi.</p>
      <ul>
        <li><strong>Qizil</strong> — harakat taqiqlangan. To'liq to'xtash kerak.</li>
        <li><strong>Sariq</strong> — ogohlantirish; qizilga o'tish yoki harakatni boshlashga tayyorgarlik.</li>
        <li><strong>Yashil</strong> — harakatga ruxsat berilgan (boshqa cheklovlar bo'lmasa).</li>
        <li><strong>Yashil miltillovchi</strong> — tez orada signal o'zgaradi.</li>
      </ul>
      <p>Tartibga soluvchi signallari svetafor dan ustunlikka ega.</p>`,
      ru: `<p>Светофор регулирует дорожное движение.</p>
      <ul>
        <li><strong>Красный</strong> — движение запрещено. Необходимо полностью остановиться.</li>
        <li><strong>Жёлтый</strong> — предупреждение; переход на красный или подготовка к движению.</li>
        <li><strong>Зелёный</strong> — движение разрешено (при отсутствии других ограничений).</li>
        <li><strong>Зелёный мигающий</strong> — сигнал скоро сменится.</li>
      </ul>
      <p>Сигналы регулировщика имеют приоритет над светофором.</p>`,
      en: `<p>Traffic lights regulate road traffic.</p>
      <ul>
        <li><strong>Red</strong> — movement prohibited. Full stop required.</li>
        <li><strong>Yellow</strong> — warning; about to turn red or prepare to move.</li>
        <li><strong>Green</strong> — movement allowed (unless other restrictions apply).</li>
        <li><strong>Flashing green</strong> — signal is about to change.</li>
      </ul>
      <p>Controller signals take priority over traffic lights.</p>`
    }
  },
  {
    id: 'ped-1',
    category: 'pedestrian',
    title: { uz: 'Piyodalar va piyoda o\'tish joylari', ru: 'Пешеходы и пешеходные переходы', en: 'Pedestrians and crosswalks' },
    desc: { uz: 'Piyodalarga nisbatan haydovchi majburiyatlari.', ru: 'Обязанности водителя в отношении пешеходов.', en: 'Driver duties towards pedestrians.' },
    content: {
      uz: `<p>Piyoda o'tish joyida piyodalar ustunlikka ega.</p>
      <ul>
        <li>Belgilanmagan o'tish joylarida ham piyodalarga yo'l berish kerak bo'lishi mumkin.</li>
        <li>Bolalar, keksalar va nogironlar alohida e'tiborga loyiq.</li>
        <li>Piyoda o'tish joyiga yaqinlashganda tezlikni kamaytiring.</li>
      </ul>`,
      ru: `<p>На пешеходном переходе пешеходы имеют преимущество.</p>
      <ul>
        <li>Даже на нерегулируемых переходах водитель должен уступать пешеходам.</li>
        <li>Дети, пожилые и люди с ограниченными возможностями требуют особого внимания.</li>
        <li>При приближении к переходу снижайте скорость.</li>
      </ul>`,
      en: `<p>Pedestrians have priority at crosswalks.</p>
      <ul>
        <li>Even at uncontrolled crossings, drivers should yield to pedestrians.</li>
        <li>Children, elderly and people with disabilities require special attention.</li>
        <li>Reduce speed when approaching a crosswalk.</li>
      </ul>`
    }
  },
  {
    id: 'int-1',
    category: 'intersections',
    title: { uz: 'Chorrahlar va ustunlik', ru: 'Перекрёстки и приоритет', en: 'Intersections and priority' },
    desc: { uz: 'Regulyatsiya qilinadigan va qilinmaydigan chorrahlar.', ru: 'Регулируемые и нерегулируемые перекрёстки.', en: 'Controlled and uncontrolled intersections.' },
    content: {
      uz: `<p>Chorrahalarda harakat tartibi belgilar, svetafor yoki umumiy qoidalar bilan belgilanadi.</p>
      <ul>
        <li><strong>Asosiy yo'l</strong> — ustunlik belgisi bilan belgilanadi.</li>
        <li><strong>Teng ahamiyatli yo'llar</strong> — o'ng tomondan kelayotgan transportga yo'l beriladi.</li>
        <li>Aylanma harakatda odatda aylanma ichidagilar ustunlikka ega (belgilarga qarab).</li>
      </ul>`,
      ru: `<p>Порядок движения на перекрёстках определяется знаками, светофором или общими правилами.</p>
      <ul>
        <li><strong>Главная дорога</strong> — обозначается знаком приоритета.</li>
        <li><strong>Равнозначные дороги</strong> — уступается транспорт, приближающийся справа.</li>
        <li>На круговом движении обычно приоритет у находящихся на круге (согласно знакам).</li>
      </ul>`,
      en: `<p>Movement at intersections is determined by signs, traffic lights or general rules.</p>
      <ul>
        <li><strong>Main road</strong> — indicated by a priority sign.</li>
        <li><strong>Equal roads</strong> — yield to traffic approaching from the right.</li>
        <li>On roundabouts, vehicles already on the circle usually have priority (per signs).</li>
      </ul>`
    }
  },
  {
    id: 'spd-1',
    category: 'speed',
    title: { uz: 'Tezlik cheklovlari', ru: 'Ограничения скорости', en: 'Speed limits' },
    desc: { uz: 'Shahar, qishloq va avtomagistrallarda tezlik.', ru: 'Скорость в городе, вне населённых пунктов и на магистралях.', en: 'Speed in cities, outside settlements and on highways.' },
    content: {
      uz: `<p>Tezlik chegaralari yo'l sharoitiga va transport turiga bog'liq.</p>
      <ul>
        <li>Aholi punktlarida odatda <strong>60 km/soat</strong> (agar boshqa belgi bo'lmasa).</li>
        <li>Aholi punktidan tashqarida yuqoriroq chegaralar qo'llanilishi mumkin.</li>
        <li>Har doim yo'l sharoiti, ob-havo va ko'rinishga mos tezlikni tanlang.</li>
      </ul>
      <p class="note">Eslatma: Aniq raqamlar amaldagi qonunchilikka muvofiq tekshirilishi kerak.</p>`,
      ru: `<p>Ограничения скорости зависят от условий дороги и типа транспорта.</p>
      <ul>
        <li>В населённых пунктах обычно <strong>60 км/ч</strong> (если нет иного знака).</li>
        <li>Вне населённых пунктов могут действовать более высокие лимиты.</li>
        <li>Всегда выбирайте скорость, соответствующую дорожным условиям, погоде и видимости.</li>
      </ul>
      <p class="note">Примечание: Точные значения следует сверять с действующим законодательством.</p>`,
      en: `<p>Speed limits depend on road conditions and vehicle type.</p>
      <ul>
        <li>In built-up areas usually <strong>60 km/h</strong> (unless otherwise signed).</li>
        <li>Outside built-up areas higher limits may apply.</li>
        <li>Always choose a speed appropriate for road conditions, weather and visibility.</li>
      </ul>
      <p class="note">Note: Exact values should be verified against current legislation.</p>`
    }
  },
  {
    id: 'park-1',
    category: 'parking',
    title: { uz: 'To\'xtash va to\'xtab turish', ru: 'Остановка и стоянка', en: 'Stopping and parking' },
    desc: { uz: 'Qayerda to\'xtash mumkin va taqiqlangan.', ru: 'Где разрешена и запрещена остановка и стоянка.', en: 'Where stopping and parking are allowed or prohibited.' },
    content: {
      uz: `<p>To'xtash va to'xtab turish qoidalari xavfsizlik va oqimni ta'minlash uchun muhim.</p>
      <ul>
        <li>Piyoda o'tish joylarida, chorrahada, ko'priklarda to'xtash odatda taqiqlanadi.</li>
        <li>Belgilar va chiziqlar aniq ko'rsatmalarni beradi.</li>
        <li>Avtobus to'xtash joylarida boshqa transportga xalaqit bermang.</li>
      </ul>`,
      ru: `<p>Правила остановки и стоянки важны для безопасности и потока движения.</p>
      <ul>
        <li>На пешеходных переходах, перекрёстках, мостах остановка обычно запрещена.</li>
        <li>Знаки и разметка дают точные указания.</li>
        <li>Не создавайте помех на остановках общественного транспорта.</li>
      </ul>`,
      en: `<p>Stopping and parking rules are important for safety and traffic flow.</p>
      <ul>
        <li>Stopping is usually prohibited at crosswalks, intersections and bridges.</li>
        <li>Signs and markings give precise instructions.</li>
        <li>Do not obstruct public transport stops.</li>
      </ul>`
    }
  },
  {
    id: 'safe-1',
    category: 'safety',
    title: { uz: 'Xavfsizlik asoslari', ru: 'Основы безопасности', en: 'Safety basics' },
    desc: { uz: 'Xavfsizlik kamarlari, bolalar o\'rindiqlari va e\'tibor.', ru: 'Ремни безопасности, детские кресла и внимание.', en: 'Seat belts, child seats and attention.' },
    content: {
      uz: `<p>Xavfsizlik har bir sayohatning asosidir.</p>
      <ul>
        <li>Xavfsizlik kamarini taqing (haydovchi va yo'lovchilar).</li>
        <li>Bolalar uchun yoshga mos o'rindiq ishlating.</li>
        <li>Mobil telefondan foydalanishni cheklang yoki hands-free ishlating.</li>
        <li>Charchoq va mastlik holatida haydamang.</li>
      </ul>`,
      ru: `<p>Безопасность — основа каждой поездки.</p>
      <ul>
        <li>Пристегивайтесь ремнём безопасности (водитель и пассажиры).</li>
        <li>Используйте детские кресла, соответствующие возрасту.</li>
        <li>Ограничьте использование телефона или используйте hands-free.</li>
        <li>Не управляйте в состоянии усталости или опьянения.</li>
      </ul>`,
      en: `<p>Safety is the foundation of every trip.</p>
      <ul>
        <li>Wear a seat belt (driver and passengers).</li>
        <li>Use age-appropriate child seats.</li>
        <li>Limit phone use or use hands-free.</li>
        <li>Do not drive when tired or under the influence.</li>
      </ul>`
    }
  },
  {
    id: 'sign-1',
    category: 'signs',
    title: { uz: 'Yo\'l belgilari turlari', ru: 'Типы дорожных знаков', en: 'Types of road signs' },
    desc: { uz: 'Ogohlantiruvchi, taqiqlovchi, majburiy va boshqa belgilar.', ru: 'Предупреждающие, запрещающие, предписывающие и другие знаки.', en: 'Warning, prohibitory, mandatory and other signs.' },
    content: {
      uz: `<p>Yo'l belgilari bir necha guruhga bo'linadi:</p>
      <ul>
        <li><strong>Ogohlantiruvchi</strong> — xavf haqida ogohlantiradi (uchburchak).</li>
        <li><strong>Ustunlik</strong> — kimga yo'l berish kerakligini ko'rsatadi.</li>
        <li><strong>Taqiqlovchi</strong> — ma'lum harakatlarni taqiqlaydi (dumaloq, qizil hoshiya).</li>
        <li><strong>Majburiy</strong> — majburiy yo'nalish yoki harakatni ko'rsatadi.</li>
        <li><strong>Axborot</strong> — yo'nalish, masofa va boshqa ma'lumot.</li>
      </ul>`,
      ru: `<p>Дорожные знаки делятся на несколько групп:</p>
      <ul>
        <li><strong>Предупреждающие</strong> — предупреждают об опасности (треугольник).</li>
        <li><strong>Приоритета</strong> — указывают, кому уступать.</li>
        <li><strong>Запрещающие</strong> — запрещают определённые действия (круг, красная кайма).</li>
        <li><strong>Предписывающие</strong> — предписывают направление или действие.</li>
        <li><strong>Информационные</strong> — направление, расстояние и другая информация.</li>
      </ul>`,
      en: `<p>Road signs are divided into several groups:</p>
      <ul>
        <li><strong>Warning</strong> — warn of danger (triangle).</li>
        <li><strong>Priority</strong> — indicate who must yield.</li>
        <li><strong>Prohibitory</strong> — prohibit certain actions (circle, red border).</li>
        <li><strong>Mandatory</strong> — prescribe direction or action.</li>
        <li><strong>Information</strong> — direction, distance and other information.</li>
      </ul>`
    }
  }
];

const QUESTIONS = [
  {
    id: 'q1',
    category: 'signals',
    text: {
      uz: 'Svetaforning qizil chirog\'i nima anglatadi?',
      ru: 'Что означает красный сигнал светофора?',
      en: 'What does a red traffic light mean?'
    },
    options: {
      uz: ['Harakatga ruxsat', 'Harakat taqiqlangan', 'Ogohlantirish', 'Tezlikni oshirish'],
      ru: ['Движение разрешено', 'Движение запрещено', 'Предупреждение', 'Увеличить скорость'],
      en: ['Movement allowed', 'Movement prohibited', 'Warning', 'Increase speed']
    },
    correct: 1,
    explanation: {
      uz: 'Qizil signal harakatni to\'liq taqiqlaydi. Haydovchi to\'xtashi shart.',
      ru: 'Красный сигнал полностью запрещает движение. Водитель обязан остановиться.',
      en: 'A red signal completely prohibits movement. The driver must stop.'
    }
  },
  {
    id: 'q2',
    category: 'pedestrian',
    text: {
      uz: 'Piyoda o\'tish joyida kim ustunlikka ega?',
      ru: 'Кто имеет преимущество на пешеходном переходе?',
      en: 'Who has priority at a pedestrian crossing?'
    },
    options: {
      uz: ['Haydovchi', 'Piyoda', 'Avtobus', 'Velosipedchi'],
      ru: ['Водитель', 'Пешеход', 'Автобус', 'Велосипедист'],
      en: ['The driver', 'The pedestrian', 'The bus', 'The cyclist']
    },
    correct: 1,
    explanation: {
      uz: 'Piyoda o\'tish joyida piyodalar ustunlikka ega. Haydovchi yo\'l berishi kerak.',
      ru: 'На пешеходном переходе преимущество имеют пешеходы. Водитель должен уступить.',
      en: 'Pedestrians have priority at a crosswalk. The driver must yield.'
    }
  },
  {
    id: 'q3',
    category: 'speed',
    text: {
      uz: 'Aholi punktlarida odatdagi tezlik chegarasi qancha (belgi bo\'lmasa)?',
      ru: 'Какой обычный лимит скорости в населённых пунктах (если нет знака)?',
      en: 'What is the usual speed limit in built-up areas (if no sign)?'
    },
    options: {
      uz: ['40 km/soat', '60 km/soat', '80 km/soat', '90 km/soat'],
      ru: ['40 км/ч', '60 км/ч', '80 км/ч', '90 км/ч'],
      en: ['40 km/h', '60 km/h', '80 km/h', '90 km/h']
    },
    correct: 1,
    explanation: {
      uz: 'Aholi punktlarida odatda 60 km/soat chegarasi qo\'llaniladi (boshqa belgi bo\'lmasa). Aniq qiymatni amaldagi qoidalarga tekshiring.',
      ru: 'В населённых пунктах обычно действует лимит 60 км/ч (если нет иного знака). Сверяйте точное значение с действующими правилами.',
      en: 'In built-up areas the usual limit is 60 km/h (unless otherwise signed). Verify exact values with current rules.'
    }
  },
  {
    id: 'q4',
    category: 'intersections',
    text: {
      uz: 'Teng ahamiyatli chorrahada kimga yo\'l beriladi?',
      ru: 'Кому уступают на равнозначном перекрёстке?',
      en: 'Who is yielded to at an equal-priority intersection?'
    },
    options: {
      uz: ['Chap tomondan kelayotganlarga', 'O\'ng tomondan kelayotganlarga', 'Oldindan kelayotganlarga', 'Hech kimga'],
      ru: ['Приближающимся слева', 'Приближающимся справа', 'Приближающимся спереди', 'Никому'],
      en: ['Those approaching from the left', 'Those approaching from the right', 'Those approaching from the front', 'No one']
    },
    correct: 1,
    explanation: {
      uz: 'Teng ahamiyatli chorrahada o\'ng tomondan kelayotgan transportga yo\'l beriladi («o\'ng qo\'l qoidasi»).',
      ru: 'На равнозначном перекрёстке уступают транспорту, приближающемуся справа («правило правой руки»).',
      en: 'At an equal-priority intersection, yield to traffic approaching from the right (right-hand rule).'
    }
  },
  {
    id: 'q5',
    category: 'signals',
    text: {
      uz: 'Yashil miltillovchi signal nima anglatadi?',
      ru: 'Что означает зелёный мигающий сигнал?',
      en: 'What does a flashing green signal mean?'
    },
    options: {
      uz: ['Harakat taqiqlangan', 'Tez orada signal o\'zgaradi', 'Tezlikni oshirish', 'Faqat o\'ngga burilish'],
      ru: ['Движение запрещено', 'Сигнал скоро сменится', 'Увеличить скорость', 'Только поворот направо'],
      en: ['Movement prohibited', 'Signal is about to change', 'Increase speed', 'Right turn only']
    },
    correct: 1,
    explanation: {
      uz: 'Yashil miltillovchi signal tez orada o\'zgarishini bildiradi. Haydovchi tayyorlanishi kerak.',
      ru: 'Зелёный мигающий сигнал означает, что он скоро сменится. Водитель должен быть готов.',
      en: 'A flashing green means the signal is about to change. The driver should be prepared.'
    }
  },
  {
    id: 'q6',
    category: 'safety',
    text: {
      uz: 'Xavfsizlik kamarini kim taqishi kerak?',
      ru: 'Кто должен быть пристёгнут ремнём безопасности?',
      en: 'Who should wear a seat belt?'
    },
    options: {
      uz: ['Faqat haydovchi', 'Faqat old o\'rindiqdagi yo\'lovchi', 'Haydovchi va barcha yo\'lovchilar', 'Faqat bolalar'],
      ru: ['Только водитель', 'Только пассажир спереди', 'Водитель и все пассажиры', 'Только дети'],
      en: ['Only the driver', 'Only the front passenger', 'The driver and all passengers', 'Only children']
    },
    correct: 2,
    explanation: {
      uz: 'Xavfsizlik kamari haydovchi va barcha yo\'lovchilar uchun majburiy (qoida va transport turiga qarab).',
      ru: 'Ремень безопасности обязателен для водителя и всех пассажиров (в зависимости от правил и типа ТС).',
      en: 'Seat belts are mandatory for the driver and all passengers (subject to rules and vehicle type).'
    }
  },
  {
    id: 'q7',
    category: 'signs',
    text: {
      uz: 'Uchburchak shaklidagi qizil hoshiyali belgi odatda qaysi tur?',
      ru: 'Знак в форме треугольника с красной каймой обычно относится к какой группе?',
      en: 'A triangular sign with a red border usually belongs to which group?'
    },
    options: {
      uz: ['Taqiqlovchi', 'Ogohlantiruvchi', 'Majburiy', 'Axborot'],
      ru: ['Запрещающие', 'Предупреждающие', 'Предписывающие', 'Информационные'],
      en: ['Prohibitory', 'Warning', 'Mandatory', 'Information']
    },
    correct: 1,
    explanation: {
      uz: 'Uchburchak shaklidagi qizil hoshiyali belgilar odatda ogohlantiruvchi belgilardir.',
      ru: 'Треугольные знаки с красной каймой обычно являются предупреждающими.',
      en: 'Triangular signs with a red border are typically warning signs.'
    }
  },
  {
    id: 'q8',
    category: 'parking',
    text: {
      uz: 'Piyoda o\'tish joyida to\'xtash odatda ...',
      ru: 'Остановка на пешеходном переходе обычно ...',
      en: 'Stopping on a pedestrian crossing is usually ...'
    },
    options: {
      uz: ['Ruxsat etilgan', 'Taqiqlangan', 'Faqat tungi vaqtda ruxsat', 'Faqat 5 daqiqaga ruxsat'],
      ru: ['Разрешена', 'Запрещена', 'Разрешена только ночью', 'Разрешена только на 5 минут'],
      en: ['Allowed', 'Prohibited', 'Allowed only at night', 'Allowed only for 5 minutes']
    },
    correct: 1,
    explanation: {
      uz: 'Piyoda o\'tish joylarida to\'xtash odatda taqiqlanadi, chunki bu piyodalarga xalaqit qiladi va xavf tug\'diradi.',
      ru: 'Остановка на пешеходных переходах обычно запрещена, так как мешает пешеходам и создаёт опасность.',
      en: 'Stopping on pedestrian crossings is usually prohibited because it obstructs pedestrians and creates danger.'
    }
  },
  {
    id: 'q9',
    category: 'general',
    text: {
      uz: 'Yo\'l harakati qoidalari kimlarga taalluqli?',
      ru: 'На кого распространяются правила дорожного движения?',
      en: 'To whom do traffic rules apply?'
    },
    options: {
      uz: ['Faqat haydovchilarga', 'Faqat piyodalarga', 'Barcha ishtirokchilarga', 'Faqat professional haydovchilarga'],
      ru: ['Только на водителей', 'Только на пешеходов', 'На всех участников', 'Только на профессиональных водителей'],
      en: ['Only drivers', 'Only pedestrians', 'All road users', 'Only professional drivers']
    },
    correct: 2,
    explanation: {
      uz: 'Yo\'l harakati qoidalari haydovchilar, piyodalar, yo\'lovchilar va boshqa ishtirokchilarga taalluqli.',
      ru: 'Правила дорожного движения распространяются на водителей, пешеходов, пассажиров и других участников.',
      en: 'Traffic rules apply to drivers, pedestrians, passengers and other road users.'
    }
  },
  {
    id: 'q10',
    category: 'intersections',
    text: {
      uz: 'Tartibga soluvchi signallari svetafor bilan solishtirganda ...',
      ru: 'Сигналы регулировщика по сравнению со светофором ...',
      en: 'Compared to traffic lights, controller signals ...'
    },
    options: {
      uz: ['Pastroq ahamiyatga ega', 'Ustunlikka ega', 'Bir xil ahamiyatga ega', 'Faqat tungi vaqtda ishlatiladi'],
      ru: ['Имеют меньший приоритет', 'Имеют приоритет', 'Имеют равный приоритет', 'Используются только ночью'],
      en: ['Have lower priority', 'Take priority', 'Have equal priority', 'Are used only at night']
    },
    correct: 1,
    explanation: {
      uz: 'Tartibga soluvchi signallari svetafor va belgilardan ustunlikka ega.',
      ru: 'Сигналы регулировщика имеют приоритет над светофором и знаками.',
      en: 'Controller signals take priority over traffic lights and signs.'
    }
  }
];

const SIGNS = [
  {
    id: 's1',
    category: 'warning',
    emoji: '⚠️',
    name: { uz: 'Xavfli burilish', ru: 'Опасный поворот', en: 'Dangerous curve' },
    meaning: {
      uz: 'Oldinda xavfli burilish borligini ogohlantiradi. Tezlikni kamaytiring.',
      ru: 'Предупреждает об опасном повороте впереди. Снизьте скорость.',
      en: 'Warns of a dangerous curve ahead. Reduce speed.'
    },
    example: {
      uz: 'Tog\'li yo\'llarda yoki keskin burilishlardan oldin.',
      ru: 'На горных дорогах или перед крутыми поворотами.',
      en: 'On mountain roads or before sharp bends.'
    }
  },
  {
    id: 's2',
    category: 'warning',
    emoji: '🚸',
    name: { uz: 'Piyodalar', ru: 'Пешеходный переход', en: 'Pedestrian crossing' },
    meaning: {
      uz: 'Oldinda piyoda o\'tish joyi bor. Ehtiyot bo\'ling va yo\'l bering.',
      ru: 'Впереди пешеходный переход. Будьте внимательны и уступайте.',
      en: 'Pedestrian crossing ahead. Be careful and yield.'
    },
    example: {
      uz: 'Maktablar, bozorlar va aholi punktlari yaqinida.',
      ru: 'Возле школ, рынков и в населённых пунктах.',
      en: 'Near schools, markets and in built-up areas.'
    }
  },
  {
    id: 's3',
    category: 'priority',
    emoji: '🔺',
    name: { uz: 'Asosiy yo\'l', ru: 'Главная дорога', en: 'Main road' },
    meaning: {
      uz: 'Siz asosiy yo\'lda harakatlanyapsiz. Chorrahada ustunlikka egasiz (boshqa cheklov bo\'lmasa).',
      ru: 'Вы движетесь по главной дороге. На перекрёстке имеете преимущество (при отсутствии иных ограничений).',
      en: 'You are on the main road. You have priority at the intersection (unless otherwise restricted).'
    },
    example: {
      uz: 'Chorrahalarda ustunlikni belgilash uchun.',
      ru: 'Для обозначения приоритета на перекрёстках.',
      en: 'To indicate priority at intersections.'
    }
  },
  {
    id: 's4',
    category: 'priority',
    emoji: '🔻',
    name: { uz: 'Yo\'l bering', ru: 'Уступите дорогу', en: 'Give way' },
    meaning: {
      uz: 'Boshqa yo\'ldan kelayotgan transportga yo\'l bering.',
      ru: 'Уступите дорогу транспорту, движущемуся по другой дороге.',
      en: 'Yield to traffic on the other road.'
    },
    example: {
      uz: 'Asosiy yo\'lga chiqishda yoki aylanma oldida.',
      ru: 'При выезде на главную дорогу или перед круговым движением.',
      en: 'When entering a main road or before a roundabout.'
    }
  },
  {
    id: 's5',
    category: 'prohibit',
    emoji: '🚫',
    name: { uz: 'Kirish taqiqlangan', ru: 'Въезд запрещён', en: 'No entry' },
    meaning: {
      uz: 'Ushbu yo\'nalishga kirish taqiqlangan.',
      ru: 'Въезд в данном направлении запрещён.',
      en: 'Entry in this direction is prohibited.'
    },
    example: {
      uz: 'Bir tomonlama yo\'llarning teskari tomonida.',
      ru: 'На противоположной стороне односторонних дорог.',
      en: 'On the wrong end of one-way streets.'
    }
  },
  {
    id: 's6',
    category: 'prohibit',
    emoji: '⛔',
    name: { uz: 'Harakat taqiqlangan', ru: 'Движение запрещено', en: 'No vehicles' },
    meaning: {
      uz: 'Barcha transport vositalari harakati taqiqlangan (istisnolar bo\'lishi mumkin).',
      ru: 'Движение всех транспортных средств запрещено (возможны исключения).',
      en: 'Movement of all vehicles is prohibited (exceptions may apply).'
    },
    example: {
      uz: 'Piyoda zonalarida yoki maxsus hududlarda.',
      ru: 'В пешеходных зонах или на специальных участках.',
      en: 'In pedestrian zones or special areas.'
    }
  },
  {
    id: 's7',
    category: 'mandatory',
    emoji: '➡️',
    name: { uz: 'Faqat o\'ngga', ru: 'Движение направо', en: 'Turn right only' },
    meaning: {
      uz: 'Faqat ko\'rsatilgan yo\'nalishda harakatlanish majburiy.',
      ru: 'Движение только в указанном направлении обязательно.',
      en: 'Movement only in the indicated direction is mandatory.'
    },
    example: {
      uz: 'Chorrahalarda majburiy burilish.',
      ru: 'Обязательный поворот на перекрёстках.',
      en: 'Mandatory turns at intersections.'
    }
  },
  {
    id: 's8',
    category: 'info',
    emoji: '🅿️',
    name: { uz: 'Avtoturargoh', ru: 'Парковка', en: 'Parking' },
    meaning: {
      uz: 'Avtomobillarni to\'xtab turish uchun ruxsat etilgan joy.',
      ru: 'Место, где разрешена стоянка автомобилей.',
      en: 'Place where parking of vehicles is allowed.'
    },
    example: {
      uz: 'Shahar markazlari, savdo markazlari yonida.',
      ru: 'В центрах городов, возле торговых центров.',
      en: 'In city centres, near shopping centres.'
    }
  },
  {
    id: 's9',
    category: 'service',
    emoji: '⛽',
    name: { uz: 'Yoqilg\'i quyish shoxobchasi', ru: 'АЗС', en: 'Fuel station' },
    meaning: {
      uz: 'Oldinda yoqilg\'i quyish shoxobchasi bor.',
      ru: 'Впереди автозаправочная станция.',
      en: 'Fuel station ahead.'
    },
    example: {
      uz: 'Magistral yo\'llar va shahar chetlarida.',
      ru: 'На магистралях и окраинах городов.',
      en: 'On highways and city outskirts.'
    }
  },
  {
    id: 's10',
    category: 'additional',
    emoji: '📏',
    name: { uz: 'Masofa', ru: 'Расстояние', en: 'Distance' },
    meaning: {
      uz: 'Asosiy belgi amal qiladigan masofani ko\'rsatadi.',
      ru: 'Указывает расстояние, на котором действует основной знак.',
      en: 'Indicates the distance over which the main sign applies.'
    },
    example: {
      uz: 'Ogohlantiruvchi yoki taqiqlovchi belgilar ostida.',
      ru: 'Под предупреждающими или запрещающими знаками.',
      en: 'Under warning or prohibitory signs.'
    }
  },
  {
    id: 's11',
    category: 'warning',
    emoji: '🚂',
    name: { uz: 'Temir yo\'l o\'tish joyi', ru: 'Железнодорожный переезд', en: 'Railway crossing' },
    meaning: {
      uz: 'Oldinda temir yo\'l o\'tish joyi. Ehtiyot choralarini ko\'ring.',
      ru: 'Впереди железнодорожный переезд. Примите меры предосторожности.',
      en: 'Railway crossing ahead. Take precautions.'
    },
    example: {
      uz: 'Temir yo\'llar kesishgan joylarda.',
      ru: 'В местах пересечения с железной дорогой.',
      en: 'Where roads cross railway lines.'
    }
  },
  {
    id: 's12',
    category: 'prohibit',
    emoji: '🛑',
    name: { uz: 'To\'xtash taqiqlangan', ru: 'Остановка запрещена', en: 'No stopping' },
    meaning: {
      uz: 'Ushbu hududda to\'xtash taqiqlangan.',
      ru: 'Остановка в данной зоне запрещена.',
      en: 'Stopping is prohibited in this area.'
    },
    example: {
      uz: 'Tor yo\'llar, chorrahlar yaqinida.',
      ru: 'На узких дорогах, возле перекрёстков.',
      en: 'On narrow roads, near intersections.'
    }
  }
];
