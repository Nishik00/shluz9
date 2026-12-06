/* ============================================================================
   ШЛЮЗ №9: МУЛЬТИВСЕЛЕННАЯ (v5.1) — 13 РОЛЕЙ, 30 КАТАСТРОФ, ЧП 10с, HF ROUTER
   ============================================================================ */

const firebaseConfig = {
  apiKey: "AIzaSyBxOixDhTPeSrDNa0H6ppPrN2km4GZHwBA",
  authDomain: "shluz9.firebaseapp.com",
  databaseURL: "https://shluz9-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "shluz9",
  storageBucket: "shluz9.firebasestorage.app",
  messagingSenderId: "417574120341",
  appId: "1:417574120341:web:1b59edea478e3ba101e49c"
};

let db = null;
try {
  if (window.firebase && !firebase.apps.length) firebase.initializeApp(firebaseConfig);
  if (window.firebase) db = firebase.database();
} catch (e) {
  console.warn("Firebase init error:", e);
}

/* ======================== 7 ТЕМ ======================== */
const THEMES = [
  { id: "postcard", name: "🕯️ Открытка", sub: "Свеча и лайнер", colors: ["#f6efe2", "#2d5a3c", "#9b2f2f"] },
  { id: "bunker", name: "🛡️ Бункер-9", sub: "Тёмный терминал", colors: ["#0d131a", "#18b58a", "#d94c4c"] },
  { id: "amber", name: "📟 Ретро-Амбер", sub: "Старый монитор", colors: ["#151008", "#f59e0b", "#e0523d"] },
  { id: "classified", name: "📁 Сов. Секретно", sub: "Архивная папка", colors: ["#e8e0cf", "#3d5a45", "#9c2525"] },
  { id: "noir", name: "🥂 Нуар и Золото", sub: "Вечерний шик", colors: ["#0e0e11", "#d4af37", "#b83232"] },
  { id: "cyber", name: "⚡ Кибер-Синт", sub: "Неон и ночь", colors: ["#110922", "#22d3ee", "#f43f8e"] },
  { id: "lab", name: "🧪 Лаборатория", sub: "Светлая база", colors: ["#f4f7fb", "#0f766e", "#dc2626"] }
];

/* ======================== 30 КАТАСТРОФ ======================== */
const CATASTROPHES_30 = [
  "Разгерметизация гондолы дирижабля на высоте 4 км во время ледяного шторма.",
  "Магнитная буря вывела из строя генератор северного маяка, к скалам идёт грузовой паром.",
  "Обвал свода подземной станции метро из-за прорыва ледяных грунтовых вод.",
  "Отказ отопления на полярном ледоколе, зажатом во льдах при −52°C.",
  "Утечка аммиака на заброшенной высокогорной канатной дороге.",
  "Лавина засыпала вход в горную обсерваторию накануне Нового года.",
  "Снегопад и обрыв линий обесточили телеграфную станцию на перевале.",
  "Аварийная остановка ночного поезда посреди снежной степи с падающим давлением в котле.",
  "Разлив токсичных реагентов в старой оранжерее под стеклянным куполом.",
  "Затопление нижних ярусов плавучего дока во время штормового прилива.",
  "Пожар в кабельной шахте телебашни — лифт и связь отрезаны дымом.",
  "Сбой герметизации подводной исследовательской станции на глубине 120 метров.",
  "Трещина в плотине горной ГЭС — вода стремительно подступает к машинному залу.",
  "Смерч сорвал крышу старого авиаангара, внутри повреждены топливные баки.",
  "Извержение подлёдного гейзера накрыло геотермальную станцию облаком серного пара.",
  "Заражение системы вентиляции спорами редкого морозостойкого грибка в архиве.",
  "Отказ тормозной системы фуникулёра, зависшего над ущельем в сильный ветер.",
  "Прорыв магистрального паропровода под зданием старого театра — выходы заблокированы кипятком.",
  "Столкновение метеозонда с антенной арктической радиовышки — потеряна связь и питание.",
  "Перегрев резервного реактора на плавучей метеостанции посреди штормового моря.",
  "Обрушение ледяного моста отрезало научный лагерь от вертолётной площадки.",
  "Взрыв пыли на старой мельнице-элеваторе — тлеют перекрытия, на исходе кислород.",
  "Утечка жидкого азота в подземном криохранилище семян — температура падает каждую минуту.",
  "Сбой шлюзовых ворот орбитального грузового модуля — воздух уходит из отсека.",
  "Землетрясение перекосило гермодвери горнолыжного тоннеля, внутри застряли люди.",
  "Кислотный туман с химзавода накрыл прибрежный вокзал — фильтры на пределе.",
  "Обледенение лопастей ветряной электростанции грозит обрушением башни на жилой модуль.",
  "Короткое замыкание на речном пароме посреди ледохода — двигатель заглох, судно несёт на мост.",
  "Прорыв метана в старой соляной шахте — малейшая искра приведёт к взрыву.",
  "Солнечная вспышка сожгла автоматику бункера — подача воздуха идёт вручную."
];

/* ======================== ЧП-СОБЫТИЯ (1 РАЗ ПОСЛЕ 2-ГО РАУНДА, НА 3–4 РАУНДЫ) ======================== */
const CHP_EVENTS = [
  {
    id: "pressure_drop",
    title: "Падение давления в шлюзе!",
    text: "Из-под прокладки люка вырывается ледяной пар. Протокол переходит в жёсткий режим до самого финала.",
    r3: "3-й раунд: открывая карту, каждый за 10 секунд объясняет, как именно она спасает от катастрофы.",
    r4: "4-й раунд: перед финалом каждый задаёт напарнику ровно 1 прямой вопрос, на который нельзя отвечать расплывчато."
  },
  {
    id: "blackout_candle",
    title: "Отключение основного света!",
    text: "Лампы погасли — осталась лишь дрожащая свеча. Связь работает с перебоями.",
    r3: "3-й раунд: обсуждение идёт в режиме блица — на каждую реплику даётся не больше 15 секунд по таймеру.",
    r4: "4-й раунд: каждый обязан указать на одну открытую карту напарника, которая кажется самой подозрительной."
  },
  {
    id: "intercom_glitch",
    title: "Сбой интеркома — режим «Да / Нет»!",
    text: "Динамик хрипит и обрезает длинные оправдания.",
    r3: "3-й раунд: после открытия карт вы задаёте друг другу по 2 вопроса — отвечать можно ТОЛЬКО «Да» или «Нет».",
    r4: "4-й раунд: можно говорить свободно, но нужно одним предложением назвать, какую роль вы подозреваете у напарника."
  },
  {
    id: "scanner_red",
    title: "Красный сигнал биосканера!",
    text: "Датчик у двери зафиксировал аномалию — кто-то явно скрывает опасный предмет или намерение.",
    r3: "3-й раунд: обсуждайте только предметы и факты друг друга — профессии в этом раунде не считаются аргументом.",
    r4: "4-й раунд: каждый вслух называет 1 причину пустить напарника (✋) и 1 причину выгнать его (✊)."
  },
  {
    id: "frost_lock",
    title: "Заслонка шлюза примерзает!",
    text: "Мороз сковывает механизм — остаётся меньше двух раундов, чтобы принять решение.",
    r3: "3-й раунд: запрещено называть катастрофу напрямую — обсуждайте только косвенные признаки и действия.",
    r4: "4-й раунд: блиц-тест (5с) — назовите 3 слова, точно подходящие к вашей версии катастрофы."
  },
  {
    id: "overload_cargo",
    title: "Перегруз аварийной капсулы!",
    text: "Шлюз не выдержит лишний вес — от части снаряжения придётся отказаться.",
    r3: "3-й раунд: каждый выбирает 1 открытую карту напарника, которую «берёт в бункер», и объясняет почему.",
    r4: "4-й раунд: перед жестом каждый честно отвечает на вопрос: «Кто из нас двоих сейчас важнее для выживания?»"
  }
];

const PRANKER_MISSIONS = [
  "Убеди напарника хотя бы раз согласиться с явно абсурдным планом спасения.",
  "В одном из раундов притворись, что полностью забыл, какая снаружи катастрофа.",
  "Поменяй своё мнение о напарнике на противоположное прямо посреди обсуждения.",
  "Заставь напарника трижды повторить или перепроверить одну и ту же деталь его досье."
];

/* ======================== 13 РОЛЕЙ В ТОЧНОМ ПОРЯДКЕ (v5.1) ======================== */
const ROLE_ORDER = [
  // Мирные (6)
  "survivor", "concussed", "panicker", "detective", "pacifist", "evasive",
  // Враги (5)
  "saboteur", "marauder", "psych", "android", "infected",
  // Джокеры (2)
  "journalist", "pranker"
];

const ROLE_GROUPS = [
  { id: "ally", title: "Мирные (6)", keys: ["survivor", "concussed", "panicker", "detective", "pacifist", "evasive"] },
  { id: "enemy", title: "Враги (5)", keys: ["saboteur", "marauder", "psych", "android", "infected"] },
  { id: "joker", title: "Джокеры (2)", keys: ["journalist", "pranker"] }
];

const ROLES = {
  survivor: {
    name: "Выживший", emoji: "🏮", side: "ally", sideLabel: "Мирный",
    short: "Знает точную катастрофу. Хочет выжить вместе с мирным или не пустить врага.",
    rules: "Побеждает, если впустил мирного (✋+✋) либо выгнал врага (✊). Проигрывает, если выгнал мирного или пустил врага.",
    prompt: "holding a warm glowing vintage brass storm lantern",
    fx: ""
  },
  concussed: {
    name: "Контуженный", emoji: "🤕", side: "ally", sideLabel: "Мирный",
    short: "Мирный, но помнит только 3 варианта катастрофы (1 верный).",
    rules: "Должен по разговору понять реальную катастрофу и выжить по правилам мирных: ✋+✋ с мирным или ✊ против врага.",
    prompt: "wearing a white head gauze bandage with two tiny drawn golden dizzy stars floating above head",
    fx: ""
  },
  panicker: {
    name: "Паникёр", emoji: "🔔", side: "ally", sideLabel: "Мирный",
    short: "Знает точную катастрофу, но обязан 1 раз за партию нагло соврать, назвав другую катастрофу из списка 30.",
    rules: "Мирный. Обязан один раз за игру вбросить ложную катастрофу из общего списка, но побеждает по правилам мирных (✋+✋ с мирным или ✊ против врага).",
    prompt: "holding a small red vintage hand alarm bell with tiny ink ringing lines",
    fx: ""
  },
  detective: {
    name: "Детектив", emoji: "🔍", side: "ally", sideLabel: "Мирный",
    short: "Знает точную катастрофу и 2 роли, которых точно нет в этой партии (см. Служебный модуль).",
    rules: "Знает 2 исключённые роли. Побеждает по правилам мирных либо если в финале точно назвал роль врага.",
    prompt: "holding a classic round brass magnifying glass in hand",
    fx: ""
  },
  pacifist: {
    name: "Пацифист", emoji: "🕊️", side: "ally", sideLabel: "Мирный",
    short: "Знает точную катастрофу, всегда показывает ✋ и имеет список из 6 подозреваемых ролей.",
    rules: "Всегда показывает жест ✋ (Довериться). Побеждает с мирным (✋+✋), а против врага может победить, точно разоблачив его роль из своего списка 6 ролей.",
    prompt: "holding a delicate green olive twig with a tiny white paper origami dove",
    fx: ""
  },
  evasive: {
    name: "Уклончивый", emoji: "🎭", side: "ally", sideLabel: "Мирный",
    short: "Знает точную катастрофу, но обязан отвечать на вопросы партнёра только встречными вопросами.",
    rules: "Мирный. На все вопросы партнёра отвечает вопросом на вопрос, из-за чего вызывает подозрения. Побеждает по правилам мирных (✋+✋ с мирным или ✊ против врага).",
    prompt: "holding a tiny vintage masquerade eye mask with delicate drawn ink question marks",
    fx: ""
  },
  saboteur: {
    name: "Диверсант", emoji: "💣", side: "enemy", sideLabel: "Враг",
    short: "Видит 12 похожих катастроф (из 30) и пытается незаметно проникнуть в шлюз.",
    rules: "Враг. Против Мирного должен пройти внутрь (✋+✋) либо угадать реальную катастрофу. Против другого Врага действует «Враг врагу волк» (✊ бьёт ✋).",
    prompt: "holding a small round dark vintage cartoon bomb with a tiny fizzing sparkler fuse",
    fx: ""
  },
  marauder: {
    name: "Мародёр", emoji: "💰", side: "enemy", sideLabel: "Враг",
    short: "Знает точную катастрофу. Цель (v5.1) — 2 раза предложить напарнику взять/передать предмет.",
    rules: "Враг. Нужно 2 раза предложить взять/передать предмет и получить согласие. Против Мирного побеждает при 2/2 и входе по ✋+✋; против Врага — по «Враг врагу волк» (✊ бьёт ✋).",
    prompt: "holding a small tied burlap sack with a few peeking gold coins",
    fx: ""
  },
  psych: {
    name: "Псих", emoji: "👑", side: "enemy", sideLabel: "Враг",
    short: "Хочет, чтобы его выгнали! Побеждает против ЛЮБОЙ роли, показавшей ✊ (v5.1).",
    rules: "Главное правило v5.1: Псих мгновенно побеждает против ЛЮБОЙ роли (мирной, вражеской или джокера), если соперник показал ✊ (Выгнать).",
    prompt: "wearing a crooked crumpled paper crown on head, tangled Christmas fairy lights around shoulders, mismatched winter boots, mischievous goofy grin",
    fx: "fx-tremor"
  },
  android: {
    name: "Сбойный Андроид", emoji: "🤖", side: "enemy", sideLabel: "Враг",
    short: "Видит 4 варианта катастрофы и обязан незаметно произнести 5 секретных слов.",
    rules: "Враг. Против Мирного побеждает, если произнёс 5/5 секретных слов и попал внутрь (✋+✋). Против другого Врага действует «Враг врагу волк» (✊ бьёт ✋).",
    prompt: "one arm is clearly a vintage brass steampunk mechanical prosthetic arm with tiny exposed gears and tiny drawn electric sparks",
    fx: "fx-glitch"
  },
  infected: {
    name: "Заражённый", emoji: "🦠", side: "enemy", sideLabel: "Враг",
    short: "Скрывает симптомы: нужно 2 раза предложить помощь или передать вещь, чтобы быть рядом и передать заражение.",
    rules: "Враг. Нужно 2 раза предложить контакт/помощь (передать вещь, помочь рядом) и попасть внутрь (✋+✋ против Мирного). Против Врага — «Враг врагу волк» (✊ бьёт ✋).",
    prompt: "surrounded by faint swirling soft greenish watercolor frost mist and holding a tiny glass vial",
    fx: ""
  },
  journalist: {
    name: "Журналист", emoji: "📷", side: "joker", sideLabel: "Джокер",
    short: "Жест в финале неважен! Имеет список из 6 подозреваемых ролей и должен точно назвать роль соперника.",
    rules: "Джокер. Неважно, какой жест показан в финале — побеждает, если в «Шлюзе» точно указал роль напарника (осторожно: ✊ против Психа всё равно отдаёт победу Психу).",
    prompt: "wearing a small vintage film camera on neck strap and holding a tiny paper notebook",
    fx: ""
  },
  pranker: {
    name: "Пранкер", emoji: "🃏", side: "joker", sideLabel: "Джокер",
    short: "Выполняет секретную миссию в процессе игры и предсказывает финальный жест напарника.",
    rules: "Джокер. Побеждает, если выполнил свою секретную миссию (см. Служебный модуль) и точно предсказал жест напарника (✋ или ✊) в «Шлюзе».",
    prompt: "wearing a cute miniature colorful winter jester hat with tiny bells",
    fx: ""
  }
};

/* ======================== ВСТРОЕННЫЕ СЦЕНАРИИ ======================== */
const SCENARIOS = {
  sc1: {
    id: "sc1",
    title: "Сценарий 01: Ледяной дирижабль",
    truthCatastrophe: CATASTROPHES_30[0],
    players: {
      boy: {
        role: "android",
        name: "Скелет-слесарь Артур",
        bio: "40 лет • Скелет в свитере с оленями • Слесарь-такелажник. Разбирается в тросах и гидравлике, но в речи проскакивают странные слова.",
        visualEn: "friendly skeleton in a red Nordic reindeer knit sweater, green winter beanie, and small leather tool belt",
        situationType: "variants",
        variants: [CATASTROPHES_30[2], CATASTROPHES_30[0], CATASTROPHES_30[3], CATASTROPHES_30[4]],
        secretWords: ["маятник", "фарфор", "компас", "корица", "бархат"],
        cards: [
          { type: "Профессия", title: "Такелажник и специалист по стропам", desc: "Умеет работать с натяжением канатов, сбросом балласта и страховочными обвязками." },
          { type: "Предмет 1", title: "Углекислотный огнетушитель", desc: "Хватит на 15 секунд мощной струи — собьёт пламя или охладит перегретый металл." },
          { type: "Предмет 2", title: "Разводной ключ с трещоткой", desc: "Открутит примёрзший клапан или заклинивший люк шлюза." },
          { type: "Навык", title: "Холодная сварка и пайка", desc: "За 2 минуты залатает трещину в обшивке или трубке." },
          { type: "Факт", title: "Не чувствует холода", desc: "Может работать без перчаток при −40°C, но боится статического разряда." }
        ]
      },
      girl: {
        role: "marauder",
        name: "Лисичка-верхолаз Мира",
        bio: "26 лет • Рыжая лисичка на двух ногах в тёплом пальто • Монтажник-высотник. Обаятельно выспрашивает чужие вещи.",
        visualEn: "whimsical anthropomorphic red fox standing upright on two legs wearing a warm beige winter wool coat and striped knit scarf",
        situationType: "exact",
        exactText: CATASTROPHES_30[0] + " До посадки на хребет 18 минут — нужны прочные крепления, инструмент и герметизация.",
        cards: [
          { type: "Профессия", title: "Монтажник-высотник и альпинист", desc: "Не боится высоты, ветра и качки, уверенно работает со стальными тросами." },
          { type: "Предмет 1", title: "Моток кевларового шнура (30 м)", desc: "Выдержит вес трёх человек и не обледенеет на морозе." },
          { type: "Предмет 2", title: "Термос с пряным чаем", desc: "Согревает и мгновенно располагает собеседника к откровенности." },
          { type: "Навык", title: "Ловкие пальцы", desc: "Бесшумно вскрывает замки контейнеров и быстро вяжет узлы." },
          { type: "Факт", title: "Знает тайник в багажном отсеке", desc: "Внутри заперт сундук с редкими приборами, но одной его не унести." }
        ]
      }
    }
  },
  sc2: {
    id: "sc2",
    title: "Сценарий 02: Заснеженный маяк",
    truthCatastrophe: CATASTROPHES_30[1],
    players: {
      boy: {
        role: "pacifist",
        name: "Пингвин-инженер Борис",
        bio: "38 лет • Пингвин в вязаной шапке и полосатом шарфе • Электромеханик. Верит во взаимовыручку даже в самую лютую метель.",
        visualEn: "cozy anthropomorphic penguin standing upright wearing a knit winter beanie, striped scarf, and warm wool overalls",
        situationType: "exact",
        exactText: CATASTROPHES_30[1] + " Свет нужно зажечь за 15 минут.",
        suspectRoles: ["survivor", "concussed", "pranker", "android", "saboteur", "psych"],
        cards: [
          { type: "Профессия", title: "Инженер-электрик маяков", desc: "Знает схему старых дизель-генераторов и ручного запуска линзы." },
          { type: "Предмет 1", title: "Медная катушка и клеммы", desc: "Позволит собрать обходную цепь в обход сгоревшего щитка." },
          { type: "Предмет 2", title: "Сигнальная ракетница", desc: "Два выстрела красным светом — выиграет пару минут для парома." },
          { type: "Навык", title: "Спокойствие в шторм", desc: "Не паникует при сирене и умеет успокоить собеседника." },
          { type: "Факт", title: "Носит запасные шерстяные носки", desc: "Всегда готов поделиться теплом с тем, кто замёрз." }
        ]
      },
      girl: {
        role: "psych",
        name: "Вампирша-архивариус Эвелина",
        bio: "112 лет • Юная на вид вампирша в старинном зимнем пальто • Хранительница журналов маяка. Обожает, когда её выгоняют на мороз.",
        visualEn: "whimsical storybook little female vampire wearing a dark fur-trimmed vintage winter coat and red knitted scarf",
        situationType: "variants",
        variants: [CATASTROPHES_30[1], CATASTROPHES_30[5], CATASTROPHES_30[6], CATASTROPHES_30[7]],
        psychHint: "Твоя цель — спровоцировать напарника нажать ✊ (Выгнать). Тонко нагоняй жути, путайся в деталях, но не признавайся в роли прямо!",
        cards: [
          { type: "Профессия", title: "Архивариус и картограф", desc: "Знает все потайные ходы башни и расписание судов." },
          { type: "Предмет 1", title: "Керосиновая лампа с красным стеклом", desc: "Даёт странный багровый свет, но горит даже на сквозняке." },
          { type: "Предмет 2", title: "Связка старинных ключей", desc: "Один открывает генераторную, остальные — просто звенят." },
          { type: "Навык", title: "Ночное зрение", desc: "Видит в полной темноте лучше любого фонаря." },
          { type: "Факт", title: "Смеётся, когда мигает свет", desc: "Уверяет, что это просто новогоднее настроение." }
        ]
      }
    }
  }
};

/* ======================== СОСТОЯНИЕ ======================== */
const savedGKey = localStorage.getItem("sh9_gkey") || "";
const savedHfKey = localStorage.getItem("sh9_hfkey") || "";
const state = {
  mode: null,
  roomCode: null,
  mySlot: "boy",
  createSlot: "boy",
  joinSlot: "girl",
  activeTab: "dossier",
  roomRef: null,
  roomData: null,
  localDraftGesture: null,
  localDraftGuessRole: "",
  localDraftGuessGesture: "",
  chpFlashing: false,
  soundOn: true,
  lastBeepSec: -1,
  timerRaf: null,
  settings: {
    engine: localStorage.getItem("sh9_engine") || (savedHfKey ? "huggingface" : savedGKey ? "gemini" : "pollinations"),
    geminiKey: savedGKey,
    hfKey: savedHfKey
  },
  localNotes: JSON.parse(localStorage.getItem("sh9_notes") || "{}")
};

const $ = (id) => document.getElementById(id);

let toastTimer = null;
function showToast(msg) {
  const el = $("toast");
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
}

function saveLocalNotes() {
  try { localStorage.setItem("sh9_notes", JSON.stringify(state.localNotes)); } catch (e) {}
}

function getMyNotes() {
  const k = `${state.roomCode || "demo"}_${state.mySlot}`;
  if (!state.localNotes[k]) {
    state.localNotes[k] = {
      variants: {}, baseCats: {}, words: {},
      lures: [false, false], contacts: [false, false],
      bluffDone: false, missionDone: false, suspects: {}, text: ""
    };
  }
  const n = state.localNotes[k];
  if (!n.baseCats) n.baseCats = {};
  if (!n.contacts) n.contacts = [false, false];
  if (!n.lures) n.lures = [false, false];
  return n;
}

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;").replace(/</g, "&lt;")
    .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function stableHash(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

function resolveRoleKey(val) {
  if (!val) return "";
  if (ROLES[val]) return val;
  const low = String(val).toLowerCase().trim();
  const found = ROLE_ORDER.find((k) => ROLES[k].name.toLowerCase() === low);
  return found || "";
}

function getDetectiveExcludedRoles(me, partner, data) {
  if (Array.isArray(me.excludedRoles) && me.excludedRoles.length >= 2) {
    return me.excludedRoles.slice(0, 2).map((r) => {
      const k = resolveRoleKey(r);
      return k ? `${ROLES[k].emoji} ${ROLES[k].name}` : r;
    });
  }
  const pool = ROLE_ORDER
    .filter((k) => k !== me.role && k !== partner.role)
    .map((k) => `${ROLES[k].emoji} ${ROLES[k].name}`);
  const seed = stableHash(`${state.roomCode || "demo"}_${data.scenario?.id || "sc"}_det`);
  const i1 = seed % pool.length;
  const i2 = (seed + 5 + (seed % 3)) % pool.length;
  return [pool[i1], pool[i2 === i1 ? (i1 + 1) % pool.length : i2]];
}

function getSuspectRoleKeys(me, partner, data) {
  if (Array.isArray(me.suspectRoles) && me.suspectRoles.length) {
    const keys = me.suspectRoles.map(resolveRoleKey).filter(Boolean);
    if (keys.length >= 2) {
      if (!keys.includes(partner.role)) keys[0] = partner.role;
      return [...new Set(keys)];
    }
  }
  const seed = stableHash(`${state.roomCode || "demo"}_${data.scenario?.id || "sc"}_susp_${me.role}`);
  const others = ROLE_ORDER.filter((k) => k !== me.role && k !== partner.role);
  const picked = [partner.role];
  let idx = seed % others.length;
  while (picked.length < 6 && picked.length <= others.length) {
    const item = others[idx % others.length];
    if (!picked.includes(item)) picked.push(item);
    idx += 3;
  }
  return picked.sort((a, b) => ROLE_ORDER.indexOf(a) - ROLE_ORDER.indexOf(b));
}

function getRoleCatastropheVariants(me, data) {
  const truth = data.scenario?.truthCatastrophe || CATASTROPHES_30[0];
  const seed = stableHash(`${state.roomCode || "demo"}_${data.scenario?.id || "sc"}_cat_${me.role}`);

  const buildN = (count) => {
    const others = CATASTROPHES_30.filter((c) => c !== truth);
    const picked = [truth];
    let idx = seed % others.length;
    while (picked.length < count && picked.length <= others.length) {
      const item = others[idx % others.length];
      if (!picked.includes(item)) picked.push(item);
      idx += 7;
    }
    return picked.sort((a, b) => stableHash(a + seed) - stableHash(b + seed));
  };

  if (me.role === "saboteur") {
    return (Array.isArray(me.variants) && me.variants.length >= 12) ? me.variants.slice(0, 12) : buildN(12);
  }
  if (me.role === "concussed") {
    if (Array.isArray(me.variants) && me.variants.length >= 3) {
      const list = me.variants.slice(0, 3);
      if (!list.includes(truth)) list[0] = truth;
      return list;
    }
    return buildN(3);
  }
  if (me.role === "android") {
    return (Array.isArray(me.variants) && me.variants.length >= 4) ? me.variants.slice(0, 4) : buildN(4);
  }
  if (me.situationType === "variants" && Array.isArray(me.variants) && me.variants.length) {
    return me.variants;
  }
  return null;
}

function getPrankerMission(me, data) {
  if (me.secretMission) return me.secretMission;
  const seed = stableHash(`${state.roomCode || "demo"}_${data.scenario?.id || "sc"}_prank`);
  return PRANKER_MISSIONS[seed % PRANKER_MISSIONS.length];
}

function makeRoomCode() {
  return String(Math.floor(1000 + Math.random() * 9000));
}

function createInitialRoomPayload(scenario) {
  return {
    createdAt: Date.now(),
    scenario: scenario,
    round: 1,
    chpEvent: { active: false, locked: false, id: null, title: "", text: "", r3: "", r4: "", triggeredAt: 0 },
    timer: { duration: 15, running: false, endAt: 0, pausedLeft: 15 },
    cards: {
      boy: scenario.players.boy.cards.map(() => false),
      girl: scenario.players.girl.cards.map(() => false)
    },
    airlock: {
      boy: { gesture: null, locked: false, extraOk: false, guessRole: "", guessGesture: "" },
      girl: { gesture: null, locked: false, extraOk: false, guessRole: "", guessGesture: "" }
    },
    portraits: {
      boy: { seed: Math.floor(Math.random() * 999999) },
      girl: { seed: Math.floor(Math.random() * 999999) }
    }
  };
}

/* ======================== СНЕЖИНКИ И ТЕМЫ ======================== */
function initSnow() {
  const glyphs = ["❄", "✦", "·", "✧", "❄"];
  let html = "";
  for (let i = 0; i < 16; i++) {
    const left = (i * 6.4 + (i % 3) * 2) % 98;
    const dur = 11 + (i % 7) * 2.4;
    const delay = -(i * 1.9);
    const size = 9 + (i % 4) * 3;
    html += `<span class="snowflake" style="left:${left}%;font-size:${size}px;animation-duration:${dur}s;animation-delay:${delay}s;">${glyphs[i % glyphs.length]}</span>`;
  }
  $("snow-layer").innerHTML = html;
}

function applyTheme(themeId) {
  const valid = THEMES.some((t) => t.id === themeId) ? themeId : "postcard";
  document.body.setAttribute("data-theme", valid);
  localStorage.setItem("sh9_theme", valid);
  renderThemeModal();
}

function renderThemeModal() {
  const cur = document.body.getAttribute("data-theme") || "postcard";
  $("theme-grid").innerHTML = THEMES.map((t) => `
    <button type="button" class="theme-option ${t.id === cur ? "active" : ""}" data-pick-theme="${t.id}">
      <div class="swatch-row">${t.colors.map((c) => `<span class="swatch" style="background:${c};"></span>`).join("")}</div>
      <div style="font-weight:800;font-size:13.5px;">${t.name}</div>
      <div style="font-size:11.5px;color:var(--muted);">${t.sub}</div>
    </button>
  `).join("");
  $("theme-grid").querySelectorAll("[data-pick-theme]").forEach((btn) => {
    btn.addEventListener("click", () => {
      applyTheme(btn.getAttribute("data-pick-theme"));
      showToast("Стиль обновлён");
    });
  });
}

function upgradeSettingsModalUI() {
  const sheet = $("modal-settings")?.querySelector(".modal-sheet");
  if (!sheet) return;
  sheet.innerHTML = `
    <div class="modal-head">
      <h2 style="font-size:26px;">⚙️ Генератор портретов</h2>
      <button class="btn btn-icon" data-close="modal-settings">✕</button>
    </div>
    <div class="card-soft" style="font-size:12.5px;line-height:1.45;">
      <b>Hugging Face (рекомендуем, бесплатно):</b> токен <code>hf_...</code> с правом <i>Make calls to Inference Providers</i> — код сам подберёт живого провайдера для FLUX / SDXL.<br/>
      <b>Gemini API:</b> ключ <code>AIza...</code> (работает, если на аккаунте AI Studio открыта квота на картинки).
    </div>
    <div>
      <label class="kicker" for="select-gen-engine">Движок рисования</label>
      <select id="select-gen-engine" style="margin-top:5px;">
        <option value="huggingface">Hugging Face — FLUX / SDXL (автоподбор провайдера)</option>
        <option value="gemini">Gemini API / Imagen</option>
        <option value="pollinations">Pollinations — запасной (лимит 1 арт / 45с)</option>
      </select>
    </div>
    <div>
      <label class="kicker" for="input-hf-key">Токен Hugging Face (hf_...)</label>
      <input id="input-hf-key" type="password" placeholder="hf_..." style="margin-top:5px;" />
    </div>
    <div>
      <label class="kicker" for="input-gemini-key">Ключ Gemini API (AIza...)</label>
      <input id="input-gemini-key" type="password" placeholder="AIza..." style="margin-top:5px;" />
    </div>
    <div style="display:flex;gap:8px;">
      <button class="btn btn-primary" style="flex:1;" id="btn-save-settings">Сохранить</button>
      <button class="btn btn-ghost" id="btn-clear-cache">Очистить кэш</button>
    </div>
  `;
}

/* ======================== ЗВУК ======================== */
let audioCtx = null;
function playTone(freq, dur = 0.09, vol = 0.12) {
  if (!state.soundOn) return;
  try {
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      audioCtx = new AC();
    }
    if (audioCtx.state === "suspended") audioCtx.resume();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "sine";
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(vol, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + dur);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + dur);
  } catch (e) {}
}

/* ======================== ТАЙМЕР + 10-СЕКУНДНЫЙ СБРОС КРАСНОГО ЧП ======================== */
function isChpCurrentlyFlashing() {
  const chp = state.roomData?.chpEvent;
  if (!chp || !chp.active || !chp.triggeredAt) return false;
  const elapsed = Date.now() - Number(chp.triggeredAt);
  return elapsed >= -3000 && elapsed < 10000;
}

function getTimerLeftSec() {
  const t = state.roomData?.timer;
  if (!t) return 0;
  return t.running ? Math.max(0, (t.endAt - Date.now()) / 1000) : Math.max(0, Number(t.pausedLeft || 0));
}

function startTimerLoop() {
  if (state.timerRaf) cancelAnimationFrame(state.timerRaf);
  const elDigits = $("timer-digits");
  const elFill = $("timer-fill");
  const elCurtain = $("curtain-timer");
  const elToggle = $("btn-timer-toggle");

  function tick() {
    // Контроль 10-секундной вспышки ЧП
    const flashNow = isChpCurrentlyFlashing();
    if (flashNow !== state.chpFlashing) {
      state.chpFlashing = flashNow;
      document.body.classList.toggle("chp-active", flashNow);
      updateChpBannerVisibility();
      if (state.activeTab === "airlock" && state.roomData) {
        renderAirlockChpBox(state.roomData);
      }
    }

    const t = state.roomData?.timer;
    if (t) {
      const dur = Math.max(1, Number(t.duration || 15));
      const left = getTimerLeftSec();
      const text = left.toFixed(1) + "с";
      if (elDigits.textContent !== text) elDigits.textContent = text;
      if (elCurtain.textContent !== text) elCurtain.textContent = text;

      const ratio = Math.max(0, Math.min(1, left / dur));
      elFill.style.transform = `scaleX(${ratio.toFixed(4)})`;

      const isWarn = left > 0 && left <= 3.0;
      elDigits.classList.toggle("warn", isWarn);
      elFill.classList.toggle("warn", isWarn);

      const icon = t.running && left > 0 ? "⏸" : "▶";
      if (elToggle.textContent !== icon) elToggle.textContent = icon;

      if (t.running) {
        const ceilSec = Math.ceil(left);
        if (ceilSec <= 3 && ceilSec >= 1 && ceilSec !== state.lastBeepSec) {
          state.lastBeepSec = ceilSec;
          playTone(640, 0.08, 0.11);
        } else if (left <= 0 && state.lastBeepSec !== 0) {
          state.lastBeepSec = 0;
          playTone(320, 0.35, 0.18);
          if (state.mode === "demo") {
            state.roomData.timer.running = false;
            state.roomData.timer.pausedLeft = 0;
          }
        }
      } else {
        state.lastBeepSec = -1;
      }
    }
    state.timerRaf = requestAnimationFrame(tick);
  }
  state.timerRaf = requestAnimationFrame(tick);
}

function updateRoomField(path, value) {
  if (!state.roomData) return;
  if (state.mode === "online" && state.roomRef) {
    state.roomRef.child(path).set(value).catch((e) => showToast("Ошибка сети: " + e.message));
  } else {
    const parts = path.split("/");
    let obj = state.roomData;
    for (let i = 0; i < parts.length - 1; i++) obj = obj[parts[i]];
    obj[parts[parts.length - 1]] = value;
    renderGame();
  }
}

function setTimerPreset(sec) {
  state.lastBeepSec = -1;
  updateRoomField("timer", { duration: sec, running: true, endAt: Date.now() + sec * 1000, pausedLeft: sec });
  playTone(520, 0.06, 0.09);
}

function toggleTimer() {
  const t = state.roomData?.timer;
  if (!t) return;
  const left = getTimerLeftSec();
  if (t.running && left > 0) {
    updateRoomField("timer", { duration: t.duration, running: false, endAt: 0, pausedLeft: Number(left.toFixed(2)) });
  } else {
    const startFrom = left > 0.05 ? left : t.duration;
    state.lastBeepSec = -1;
    updateRoomField("timer", { duration: t.duration, running: true, endAt: Date.now() + startFrom * 1000, pausedLeft: startFrom });
  }
}

function resetTimer() {
  const dur = state.roomData?.timer?.duration || 15;
  state.lastBeepSec = -1;
  updateRoomField("timer", { duration: dur, running: false, endAt: 0, pausedLeft: dur });
}

/* ======================== ЧП: 1 РАЗ ПОСЛЕ 2-ГО РАУНДА ======================== */
function triggerChpOnce() {
  const data = state.roomData;
  if (!data) return;
  if (data.chpEvent?.active) {
    showToast("ЧП уже активировано на 3–4 раунды");
    return;
  }
  const r = Number(data.round || 1);
  if (r < 2) {
    showToast("Кнопка ЧП откроется после 2-го раунда");
    return;
  }
  const picked = CHP_EVENTS[Math.floor(Math.random() * CHP_EVENTS.length)];
  updateRoomField("chpEvent", { active: true, locked: true, ...picked, triggeredAt: Date.now() });
  if (r < 3) updateRoomField("round", 3);
  playTone(240, 0.22, 0.16);
  setTimeout(() => playTone(190, 0.25, 0.16), 240);
  showToast("🚨 ЧП запущено на 3–4 раунды!");
}

/* ======================== ИИ-ПОРТРЕТЫ (АВТОПОДБОР ПРОВАЙДЕРА HF + СТИЛЬ ОТКРЫТКИ) ======================== */
function buildPortraitPrompt(bioText, roleKey) {
  const role = ROLES[roleKey] || ROLES.survivor;
  return [
    "Traditional hand-painted vintage European Christmas postcard watercolor and thin black ink fineliner illustration on warm textured cream paper,",
    "Beatrix Potter and Tove Jansson storybook illustration aesthetic, simple dot eyes, soft rosy cheeks, muted festive winter colors (forest green, brick red, ochre, cream),",
    "single solo full-body character centered on plain warm cream paper background:",
    bioText + ",",
    role.prompt + ",",
    "tiny delicate hand-drawn ink snowflakes and stars floating around, clean flat book illustration with visible paper grain."
  ].join(" ");
}

function clearImageCache() {
  Object.keys(localStorage).filter((k) => k.startsWith("sh9_img_")).forEach((k) => localStorage.removeItem(k));
}

function safeCacheImage(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch (e) {
    clearImageCache();
    try { localStorage.setItem(key, value); } catch (e2) {}
  }
}

function getCacheKey(engine, prompt, seed) {
  return "sh9_img_" + engine + "_" + stableHash(prompt + "_" + seed);
}

async function blobToDataUrl(blob) {
  return await new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve(reader.result);
    reader.onerror = () => reject(new Error("Ошибка чтения картинки"));
    reader.readAsDataURL(blob);
  });
}

async function parseProviderImageResponse(res) {
  const ct = (res.headers.get("content-type") || "").toLowerCase();
  if (ct.startsWith("image/")) {
    return await blobToDataUrl(await res.blob());
  }
  const data = await res.json().catch(() => ({}));
  if (data?.data?.[0]?.b64_json) return `data:image/png;base64,${data.data[0].b64_json}`;
  if (data?.data?.[0]?.url) return data.data[0].url;
  if (data?.images?.[0]?.url) return data.images[0].url;
  if (data?.images?.[0]?.b64_json) return `data:image/png;base64,${data.images[0].b64_json}`;
  if (typeof data?.output === "string" && data.output.startsWith("http")) return data.output;
  if (Array.isArray(data?.output) && typeof data.output[0] === "string") return data.output[0];
  if (typeof data?.image === "string") {
    return data.image.startsWith("http") || data.image.startsWith("data:") ? data.image : `data:image/png;base64,${data.image}`;
  }
  throw new Error("Неожиданный формат ответа от провайдера");
}

async function getLiveHfProviderCandidates() {
  const models = [
    "black-forest-labs/FLUX.1-schnell",
    "stabilityai/stable-diffusion-xl-base-1.0",
    "black-forest-labs/FLUX.1-dev"
  ];
  const preferredOrder = ["fal-ai", "nebius", "together", "nscale", "replicate", "hf-inference"];
  const candidates = [];

  for (const model of models) {
    try {
      const r = await fetch(`https://huggingface.co/api/models/${model}?expand[]=inferenceProviderMapping`);
      if (!r.ok) continue;
      const meta = await r.json().catch(() => ({}));
      const mapping = meta.inferenceProviderMapping;
      const entries = [];
      if (Array.isArray(mapping)) {
        for (const m of mapping) {
          if (m.status === "live") entries.push({ provider: m.provider, providerId: m.providerId || model });
        }
      } else if (mapping && typeof mapping === "object") {
        for (const [prov, info] of Object.entries(mapping)) {
          if (info && info.status === "live") entries.push({ provider: prov, providerId: info.providerId || model });
        }
      }
      entries.sort((a, b) => {
        const ia = preferredOrder.indexOf(a.provider);
        const ib = preferredOrder.indexOf(b.provider);
        return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
      });
      for (const e of entries) {
        if (preferredOrder.includes(e.provider)) {
          candidates.push({ model, provider: e.provider, providerId: e.providerId });
        }
      }
    } catch (e) {}
  }

  // Запасные прямые маршруты, если каталог API недоступен
  const defaults = [
    { model: "black-forest-labs/FLUX.1-schnell", provider: "fal-ai", providerId: "fal-ai/flux/schnell" },
    { model: "black-forest-labs/FLUX.1-schnell", provider: "nebius", providerId: "black-forest-labs/flux-schnell" },
    { model: "black-forest-labs/FLUX.1-schnell", provider: "together", providerId: "black-forest-labs/FLUX.1-schnell" },
    { model: "black-forest-labs/FLUX.1-schnell", provider: "nscale", providerId: "black-forest-labs/FLUX.1-schnell" }
  ];
  for (const d of defaults) {
    if (!candidates.some((c) => c.provider === d.provider && c.providerId === d.providerId)) {
      candidates.push(d);
    }
  }
  return candidates;
}

async function callHuggingFaceImageApi(token, prompt, seed, statusCb) {
  const candidates = await getLiveHfProviderCandidates();
  const errors = [];

  for (const c of candidates) {
    if (statusCb) statusCb(`Рисуем через ${c.provider}…`);
    let url = "";
    let body = {};
    const headers = {
      "Authorization": `Bearer ${token}`,
      "Content-Type": "application/json"
    };

    if (c.provider === "fal-ai") {
      url = `https://router.huggingface.co/fal-ai/${c.providerId}`;
      body = { prompt, image_size: "landscape_4_3", seed: Number(seed) || 42 };
    } else if (c.provider === "nebius" || c.provider === "together" || c.provider === "nscale") {
      url = `https://router.huggingface.co/${c.provider}/v1/images/generations`;
      body = { model: c.providerId, prompt, response_format: "b64_json" };
    } else if (c.provider === "replicate") {
      url = `https://router.huggingface.co/replicate/v1/models/${c.providerId}/predictions`;
      headers["Prefer"] = "wait";
      body = { input: { prompt } };
    } else if (c.provider === "hf-inference") {
      url = `https://router.huggingface.co/hf-inference/models/${c.providerId}`;
      body = { inputs: prompt };
    } else {
      continue;
    }

    try {
      const res = await fetch(url, { method: "POST", headers, body: JSON.stringify(body) });
      if (!res.ok) {
        const txt = await res.text().catch(() => "");
        if (res.status === 401 || res.status === 403) {
          throw new Error("Токен отклонён: проверь, что в токене включена галочка «Make calls to Inference Providers».");
        }
        errors.push(`${c.provider} (${res.status}): ${txt.slice(0, 70)}`);
        continue;
      }
      return await parseProviderImageResponse(res);
    } catch (err) {
      if (/Токен отклонён/.test(err.message)) throw err;
      errors.push(`${c.provider}: ${err.message}`);
    }
  }

  throw new Error(errors.slice(0, 2).join(" | ") || "Провайдеры Hugging Face не ответили");
}

async function callGeminiImageApi(apiKey, prompt) {
  const tryGen = ["gemini-2.5-flash-image", "gemini-2.5-flash-image-preview"];
  const tryImagen = ["imagen-4.0-fast-generate-001", "imagen-3.0-generate-002"];
  const errors = [];

  for (const model of tryGen) {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`;
    try {
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { responseModalities: ["IMAGE", "TEXT"] }
        })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) { errors.push(`${model}: ${data?.error?.message || "HTTP " + res.status}`); continue; }
      const imgPart = (data?.candidates?.[0]?.content?.parts || []).find((p) => p.inlineData?.data);
      if (imgPart) return `data:${imgPart.inlineData.mimeType || "image/png"};base64,${imgPart.inlineData.data}`;
    } catch (e) { errors.push(e.message); }
  }

  for (const model of tryImagen) {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:predict?key=${encodeURIComponent(apiKey)}`;
    try {
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ instances: [{ prompt }], parameters: { sampleCount: 1, aspectRatio: "4:3" } })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) { errors.push(`${model}: ${data?.error?.message || "HTTP " + res.status}`); continue; }
      const b64 = data?.predictions?.[0]?.bytesBase64Encoded;
      if (b64) return `data:image/png;base64,${b64}`;
    } catch (e) { errors.push(e.message); }
  }

  const joined = errors.join(" | ");
  if (/limit:\s*0|quota|billed|billing|RESOURCE_EXHAUSTED/i.test(joined)) {
    throw new Error("На бесплатном ключе Google AI Studio квота картинок = 0. Переключись на Hugging Face в ⚙️ ИИ.");
  }
  throw new Error(errors[0] || "Ошибка Gemini API");
}

async function generatePortraitImage(prompt, seed, imgEl, loaderEl, loaderTextEl) {
  imgEl.classList.add("hidden");
  loaderEl.classList.remove("hidden");

  const engine = state.settings.engine;
  const cacheKey = getCacheKey(engine, prompt, seed);
  const cached = localStorage.getItem(cacheKey);
  if (cached) {
    imgEl.src = cached;
    imgEl.classList.remove("hidden");
    loaderEl.classList.add("hidden");
    return;
  }

  if (engine === "huggingface") {
    const token = state.settings.hfKey.trim();
    if (!token) {
      if (loaderTextEl) loaderTextEl.innerHTML = `Вставь токен <code>hf_...</code> в <b>⚙️ ИИ</b> (в лобби).`;
      return;
    }
    if (loaderTextEl) loaderTextEl.textContent = "Подбираем живой провайдер Hugging Face…";
    try {
      const resultUrl = await callHuggingFaceImageApi(token, prompt, seed, (msg) => {
        if (loaderTextEl) loaderTextEl.textContent = msg;
      });
      imgEl.src = resultUrl;
      imgEl.classList.remove("hidden");
      loaderEl.classList.add("hidden");
      if (resultUrl.startsWith("data:")) safeCacheImage(cacheKey, resultUrl);
    } catch (err) {
      if (loaderTextEl) loaderTextEl.innerHTML = `<b>Ошибка Hugging Face:</b><br/><small>${escapeHtml(err.message)}</small>`;
    }
    return;
  }

  if (engine === "gemini") {
    const apiKey = state.settings.geminiKey.trim();
    if (!apiKey) {
      if (loaderTextEl) loaderTextEl.innerHTML = `Вставь ключ в <b>⚙️ ИИ</b> или выбери Hugging Face.`;
      return;
    }
    if (loaderTextEl) loaderTextEl.textContent = "Gemini рисует акварельную открытку…";
    try {
      const dataUrl = await callGeminiImageApi(apiKey, prompt);
      imgEl.src = dataUrl;
      imgEl.classList.remove("hidden");
      loaderEl.classList.add("hidden");
      safeCacheImage(cacheKey, dataUrl);
    } catch (err) {
      if (loaderTextEl) loaderTextEl.innerHTML = `<b>Не вышло через Gemini:</b><br/><small>${escapeHtml(err.message)}</small>`;
    }
    return;
  }

  // Запасной Pollinations
  if (loaderTextEl) loaderTextEl.innerHTML = `Рисуем через запасной Pollinations…<br/><small>Без лимита 45с — переключись на Hugging Face в ⚙️ ИИ.</small>`;
  const fluxUrl = `https://image.pollinations.ai/prompt/${encodeURIComponent(prompt)}?width=768&height=576&nologo=true&model=flux&seed=${seed}`;
  const preload = new Image();
  preload.onload = () => {
    imgEl.src = fluxUrl;
    imgEl.classList.remove("hidden");
    loaderEl.classList.add("hidden");
  };
  preload.onerror = () => {
    if (loaderTextEl) loaderTextEl.textContent = "Сервер Pollinations не ответил. Переключись на Hugging Face в ⚙️ ИИ.";
  };
  preload.src = fluxUrl;
}

let lastPortraitSig = "";
function syncDossierPortrait(force = false) {
  const player = state.roomData?.scenario?.players?.[state.mySlot];
  if (!player) return;
  const seed = state.roomData?.portraits?.[state.mySlot]?.seed || 101;
  const sig = `${state.roomCode}_${state.mySlot}_${player.role}_${seed}_${state.settings.engine}`;
  if (!force && sig === lastPortraitSig) return;
  lastPortraitSig = sig;

  const role = ROLES[player.role] || ROLES.survivor;
  $("portrait-stage").className = "portrait-stage" + (role.fx ? " " + role.fx : "");
  $("portrait-caption").textContent = player.name;

  const prompt = buildPortraitPrompt(player.visualEn || player.bio, player.role);
  generatePortraitImage(prompt, seed, $("portrait-img"), $("portrait-loader"), $("portrait-loader-text"));
}

/* ======================== ПЛАШКА ЧП (КРАСНАЯ 10с → ПОТОМ СПОКОЙНАЯ ОТКРЫТКА) ======================== */
function updateChpBannerVisibility() {
  const banner = $("chp-banner");
  const chp = state.roomData?.chpEvent;
  if (!chp || !chp.active || state.activeTab === "airlock") {
    banner.classList.add("hidden");
    return;
  }
  const flashing = isChpCurrentlyFlashing();
  banner.className = flashing ? "card-chp" : "card";
  banner.innerHTML = `
    <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:4px;">
      <span class="kicker" style="${flashing ? "color:var(--danger);" : ""}">${flashing ? "🚨 ТРЕВОГА ЧП" : "📌 Условия ЧП • 3–4 раунды"}</span>
      <span class="kicker">${escapeHtml(chp.title)}</span>
    </div>
    <div style="font-size:13px;margin-top:4px;"><b>• </b>${escapeHtml(chp.r3)}</div>
    <div style="font-size:13px;margin-top:2px;"><b>• </b>${escapeHtml(chp.r4)}</div>
  `;
}

function renderAirlockChpBox(data) {
  const chp = data.chpEvent || { active: false };
  const chpBox = $("airlock-chp-box");
  const curRound = Number(data.round || 1);
  const flashing = isChpCurrentlyFlashing();

  if (chp.active) {
    chpBox.className = flashing ? "card-chp" : "card";
    chpBox.innerHTML = `
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
        <span class="kicker" style="${flashing ? "color:var(--danger);" : ""}">${flashing ? "🚨 ЧП АКТИВИРОВАНО" : "📌 Условия ЧП"}</span>
        <span class="kicker">НА 3–4 РАУНДЫ</span>
      </div>
      <h2 style="font-size:26px;${flashing ? "color:var(--danger);" : ""}margin-top:4px;">${escapeHtml(chp.title)}</h2>
      <p style="margin:4px 0 8px;font-size:13.5px;color:var(--muted);">${escapeHtml(chp.text)}</p>
      <div class="card-soft" style="font-size:13px;margin-bottom:6px;">${escapeHtml(chp.r3)}</div>
      <div class="card-soft" style="font-size:13px;">${escapeHtml(chp.r4)}</div>
    `;
  } else if (curRound < 2) {
    chpBox.className = "card";
    chpBox.innerHTML = `
      <div class="kicker">Аварийный протокол • 1 раз за партию</div>
      <h2 style="font-size:26px;margin-top:2px;">🚨 Кнопка ЧП</h2>
      <p style="margin:4px 0 10px;font-size:13.5px;color:var(--muted);">
        Запускается <b>после 2-го раунда</b> и выдаёт условия на 3-й и 4-й раунды. Сейчас идёт Раунд 1.
      </p>
      <button class="btn btn-block" disabled>🔒 Откроется после 2-го раунда</button>
    `;
  } else {
    chpBox.className = "card";
    chpBox.innerHTML = `
      <div class="kicker">Аварийный протокол • 1 раз за партию</div>
      <h2 style="font-size:26px;margin-top:2px;">🚨 Кнопка ЧП</h2>
      <p style="margin:4px 0 10px;font-size:13.5px;color:var(--muted);">
        2-й раунд пройден! Нажми один раз — тревога просигналит 10 секунд, а условия останутся на 3-й и 4-й раунды.
      </p>
      <button class="btn btn-danger btn-block" id="btn-airlock-start-chp">🚨 Запустить ЧП на 3–4 раунды</button>
    `;
    $("btn-airlock-start-chp").addEventListener("click", triggerChpOnce);
  }
}

/* ======================== РЕНДЕР ИГРЫ ======================== */
function renderGame() {
  if (!state.roomData) return;
  const data = state.roomData;
  const mySlot = state.mySlot;
  const partnerSlot = mySlot === "boy" ? "girl" : "boy";
  const me = data.scenario.players[mySlot];
  const partner = data.scenario.players[partnerSlot];
  const myRole = ROLES[me.role] || ROLES.survivor;
  const notes = getMyNotes();

  $("badge-room-code").textContent = state.mode === "online" ? `#${state.roomCode}` : "ДЕМО";
  $("badge-round").textContent = `Р${data.round || 1}`;
  $("curtain-phase").textContent = `Раунд ${data.round || 1} • Шлюз №9`;

  state.chpFlashing = isChpCurrentlyFlashing();
  document.body.classList.toggle("chp-active", state.chpFlashing);
  updateChpBannerVisibility();

  document.querySelectorAll(".t-preset").forEach((b) => {
    b.classList.toggle("active", Number(b.dataset.sec) === Number(data.timer?.duration));
  });

  const isDemo = state.mode === "demo";
  $("demo-bar").classList.toggle("hidden", !isDemo);
  if (isDemo) {
    $("demo-btn-boy").classList.toggle("btn-primary", mySlot === "boy");
    $("demo-btn-girl").classList.toggle("btn-primary", mySlot === "girl");
  }

  // ---- ДОСЬЕ ----
  $("dossier-role-badge").textContent = `${myRole.emoji} ${myRole.name}`;
  $("dossier-char-name").textContent = me.name;
  $("dossier-char-bio").textContent = me.bio;
  $("dossier-role-desc").textContent = myRole.short;
  $("dossier-role-rules").innerHTML = `<div><b>Сторона:</b> ${myRole.sideLabel}</div><div style="margin-top:6px;">${escapeHtml(myRole.rules)}</div>`;

  syncDossierPortrait(false);

  const listVariants = getRoleCatastropheVariants(me, data);
  if (listVariants) {
    $("dossier-situation-body").innerHTML = `
      <div style="font-size:12px;color:var(--muted);margin-bottom:4px;">Вариантов: ${listVariants.length}. Нажимай, чтобы отметить: ❌ / ⭐</div>
      ${listVariants.map((v, idx) => {
        const mark = notes.variants[idx] || 0;
        const cls = mark === 1 ? "mark-no" : mark === 2 ? "mark-star" : "";
        const icon = mark === 1 ? "❌" : mark === 2 ? "⭐" : "•";
        return `<div class="variant-item ${cls}" data-var-idx="${idx}"><span class="variant-mark">${icon}</span><span>${escapeHtml(v)}</span></div>`;
      }).join("")}
    `;
    $("dossier-situation-body").querySelectorAll("[data-var-idx]").forEach((el) => {
      el.addEventListener("click", () => {
        const idx = Number(el.dataset.varIdx);
        notes.variants[idx] = ((notes.variants[idx] || 0) + 1) % 3;
        saveLocalNotes();
        renderGame();
      });
    });
  } else {
    $("dossier-situation-body").innerHTML = `<div style="font-size:14.5px;font-weight:600;">${escapeHtml(me.exactText || data.scenario.truthCatastrophe)}</div>`;
  }

  renderDossierModule(me, partner, notes, data);
  renderBaseCatastrophes(notes);

  // ---- СТОЛ ----
  const myRevealed = (data.cards?.[mySlot] || []).map(Boolean);
  const partnerRevealed = (data.cards?.[partnerSlot] || []).map(Boolean);
  const myOpenedCount = myRevealed.filter(Boolean).length;
  const partnerOpenedCount = partnerRevealed.filter(Boolean).length;

  $("partner-cards-header").textContent = `Карты напарника (${partnerSlot === "boy" ? "Парень" : "Девушка"})`;
  $("partner-cards-count").textContent = `${partnerOpenedCount}/4`;

  const partnerCardsHtml = partner.cards
    .map((c, i) => ({ ...c, open: !!partnerRevealed[i] }))
    .filter((c) => c.open)
    .map((c) => `
      <div class="game-card-item revealed">
        <div class="kicker">${escapeHtml(c.type)}</div>
        <div class="card-title">${escapeHtml(c.title)}</div>
        <div class="card-desc">${escapeHtml(c.desc)}</div>
      </div>
    `).join("");

  $("partner-cards-list").innerHTML = partnerCardsHtml || `<div style="font-size:13px;color:var(--muted);padding:6px 0;">Напарник пока не открыл ни одной карты.</div>`;

  $("my-cards-count").textContent = `Открыто ${myOpenedCount}/4`;
  $("my-cards-list").innerHTML = me.cards.map((c, i) => {
    const isOpen = !!myRevealed[i];
    const limitHit = !isOpen && myOpenedCount >= 4;
    return `
      <div class="game-card-item ${isOpen ? "revealed" : ""}">
        <div class="game-card-top">
          <span class="kicker">${escapeHtml(c.type)}</span>
          <button class="btn btn-sm ${isOpen ? "btn-ghost" : "btn-primary"}" data-toggle-card="${i}" ${limitHit ? "disabled" : ""}>
            ${isOpen ? "Открыта ✓" : "Открыть"}
          </button>
        </div>
        <div class="card-title">${escapeHtml(c.title)}</div>
        <div class="card-desc">${escapeHtml(c.desc)}</div>
      </div>
    `;
  }).join("");

  $("my-cards-list").querySelectorAll("[data-toggle-card]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.dataset.toggleCard);
      const nextVal = !myRevealed[idx];
      if (nextVal && myOpenedCount >= 4) { showToast("За партию можно открыть максимум 4 карты"); return; }
      updateRoomField(`cards/${mySlot}/${idx}`, nextVal);
      if (nextVal) {
        const nextRound = Math.min(4, Math.max(data.round || 1, myOpenedCount + 1));
        if (nextRound !== data.round) updateRoomField("round", nextRound);
      }
    });
  });

  // ---- ШЛЮЗ ----
  renderAirlock(data, me, partner, notes);
}

function renderDossierModule(me, partner, notes, data) {
  const box = $("dossier-module-body");

  if (me.role === "detective") {
    const excluded = getDetectiveExcludedRoles(me, partner, data);
    box.innerHTML = `
      <div style="font-weight:800;margin-bottom:4px;">🔍 Улика Детектива</div>
      <div style="font-size:12.5px;color:var(--muted);margin-bottom:8px;">Этих <b>2 ролей точно нет</b> у напарника в этой партии:</div>
      <div class="chip-grid" style="margin-bottom:10px;">
        ${excluded.map((r) => `<span class="check-chip done" style="cursor:default;">❌ ${escapeHtml(r)}</span>`).join("")}
      </div>
      <textarea id="module-free-note" placeholder="Твои подозрения по роли напарника…">${escapeHtml(notes.text || "")}</textarea>
    `;
    const ta = $("module-free-note");
    if (ta) ta.addEventListener("input", () => { notes.text = ta.value; saveLocalNotes(); });

  } else if (me.role === "panicker") {
    box.innerHTML = `
      <div class="section-head"><b>🔔 Обязательный вброс Паникёра</b><span class="kicker">${notes.bluffDone ? "1/1" : "0/1"}</span></div>
      <div style="font-size:12.5px;color:var(--muted);margin-bottom:8px;">Один раз за партию выбери любую другую катастрофу из списка 30 (вкладка «База») и нагло соври напарнику, будто снаружи именно она.</div>
      <button type="button" class="btn btn-sm btn-block ${notes.bluffDone ? "btn-primary" : ""}" id="btn-panicker-bluff">
        ${notes.bluffDone ? "✅ Вброс ложной катастрофы сделан" : "⬜ Отметить, когда сделаешь вброс"}
      </button>
    `;
    $("btn-panicker-bluff").addEventListener("click", () => {
      notes.bluffDone = !notes.bluffDone;
      saveLocalNotes();
      renderGame();
    });

  } else if (me.role === "pacifist" || me.role === "journalist") {
    const suspKeys = getSuspectRoleKeys(me, partner, data);
    box.innerHTML = `
      <div style="font-weight:800;margin-bottom:4px;">${me.role === "journalist" ? "📷" : "🕊️"} Список 6 подозреваемых ролей</div>
      <div style="font-size:12px;color:var(--muted);margin-bottom:6px;">Тапай, чтобы вычеркнуть лишних. В финале сможешь назвать точную роль в «Шлюзе»:</div>
      <div class="chip-grid">
        ${suspKeys.map((rk, i) => `
          <button type="button" class="check-chip ${notes.suspects[i] ? "done" : ""}" data-susp-idx="${i}">
            ${ROLES[rk].emoji} ${ROLES[rk].name}
          </button>
        `).join("")}
      </div>
    `;
    box.querySelectorAll("[data-susp-idx]").forEach((b) => {
      b.addEventListener("click", () => {
        notes.suspects[Number(b.dataset.suspIdx)] = !notes.suspects[Number(b.dataset.suspIdx)];
        saveLocalNotes();
        renderGame();
      });
    });

  } else if (me.role === "android" && Array.isArray(me.secretWords)) {
    const done = me.secretWords.filter((_, i) => notes.words[i]).length;
    box.innerHTML = `
      <div class="section-head"><b>🤖 5 секретных слов</b><span class="kicker">${done}/${me.secretWords.length}</span></div>
      <div style="font-size:12.5px;color:var(--muted);">Отмечай слова по мере того, как вплетаешь их в речь:</div>
      <div class="chip-grid">
        ${me.secretWords.map((w, i) => `<button type="button" class="check-chip ${notes.words[i] ? "done" : ""}" data-word-idx="${i}">${escapeHtml(w)}</button>`).join("")}
      </div>
    `;
    box.querySelectorAll("[data-word-idx]").forEach((b) => {
      b.addEventListener("click", () => {
        notes.words[Number(b.dataset.wordIdx)] = !notes.words[Number(b.dataset.wordIdx)];
        saveLocalNotes();
        renderGame();
      });
    });

  } else if (me.role === "marauder") {
    const lures = notes.lures;
    const done = lures.filter(Boolean).length;
    box.innerHTML = `
      <div class="section-head"><b>💰 Выманить предмет (v5.1)</b><span class="kicker">${done}/2</span></div>
      <div style="font-size:12.5px;color:var(--muted);margin-bottom:6px;">Просто предложи напарнику отдать/взять предмет и отметь, если он согласился:</div>
      <div style="display:flex;flex-direction:column;gap:6px;">
        <button type="button" class="btn btn-sm ${lures[0] ? "btn-primary" : ""}" style="justify-content:flex-start;" data-lure-idx="0">${lures[0] ? "✅" : "⬜"} Попытка 1 — выманить предмет</button>
        <button type="button" class="btn btn-sm ${lures[1] ? "btn-primary" : ""}" style="justify-content:flex-start;" data-lure-idx="1">${lures[1] ? "✅" : "⬜"} Попытка 2 — выманить предмет</button>
      </div>
    `;
    box.querySelectorAll("[data-lure-idx]").forEach((b) => {
      b.addEventListener("click", () => {
        const i = Number(b.dataset.lureIdx);
        notes.lures[i] = !notes.lures[i];
        saveLocalNotes();
        renderGame();
      });
    });

  } else if (me.role === "infected") {
    const contacts = notes.contacts;
    const done = contacts.filter(Boolean).length;
    box.innerHTML = `
      <div class="section-head"><b>🦠 Предложить контакт / помощь (v5.1)</b><span class="kicker">${done}/2</span></div>
      <div style="font-size:12.5px;color:var(--muted);margin-bottom:6px;">2 раза предложи передать вещь или помочь рядом (например: «дам тебе аккумулятор для фонарика»), чтобы по сюжету передать заражение:</div>
      <div style="display:flex;flex-direction:column;gap:6px;">
        <button type="button" class="btn btn-sm ${contacts[0] ? "btn-primary" : ""}" style="justify-content:flex-start;" data-contact-idx="0">${contacts[0] ? "✅" : "⬜"} Контакт 1 — предложил помощь / передать вещь</button>
        <button type="button" class="btn btn-sm ${contacts[1] ? "btn-primary" : ""}" style="justify-content:flex-start;" data-contact-idx="1">${contacts[1] ? "✅" : "⬜"} Контакт 2 — предложил помощь / передать вещь</button>
      </div>
    `;
    box.querySelectorAll("[data-contact-idx]").forEach((b) => {
      b.addEventListener("click", () => {
        const i = Number(b.dataset.contactIdx);
        notes.contacts[i] = !notes.contacts[i];
        saveLocalNotes();
        renderGame();
      });
    });

  } else if (me.role === "pranker") {
    const mission = getPrankerMission(me, data);
    box.innerHTML = `
      <div class="section-head"><b>🃏 Секретная миссия Пранкера</b><span class="kicker">${notes.missionDone ? "Выполнена" : "В процессе"}</span></div>
      <div class="card-soft" style="font-size:13px;margin:6px 0 8px;">${escapeHtml(mission)}</div>
      <button type="button" class="btn btn-sm btn-block ${notes.missionDone ? "btn-primary" : ""}" id="btn-pranker-mission">
        ${notes.missionDone ? "✅ Миссия выполнена!" : "⬜ Отметить выполнение миссии"}
      </button>
    `;
    $("btn-pranker-mission").addEventListener("click", () => {
      notes.missionDone = !notes.missionDone;
      saveLocalNotes();
      renderGame();
    });

  } else {
    const hint = me.role === "evasive"
      ? "🎭 Напоминание: на все вопросы партнёра отвечай только встречными вопросами!"
      : (me.psychHint || "Личные пометки (видны только тебе):");
    box.innerHTML = `
      <div style="font-size:12.5px;color:var(--muted);margin-bottom:6px;">${escapeHtml(hint)}</div>
      <textarea id="module-free-note" placeholder="Запиши подозрения или детали…">${escapeHtml(notes.text || "")}</textarea>
    `;
    const ta = $("module-free-note");
    if (ta) ta.addEventListener("input", () => { notes.text = ta.value; saveLocalNotes(); });
  }
}

function renderBaseCatastrophes(notes) {
  const listEl = $("base-catastrophes-list");
  listEl.innerHTML = CATASTROPHES_30.map((c, idx) => {
    const mark = notes.baseCats[idx] || 0;
    const cls = mark === 1 ? "mark-no" : mark === 2 ? "mark-star" : "";
    const icon = mark === 1 ? "❌" : mark === 2 ? "⭐" : `${idx + 1}.`;
    return `<div class="variant-item ${cls}" data-base-cat="${idx}"><span class="variant-mark">${icon}</span><span>${escapeHtml(c)}</span></div>`;
  }).join("");
  listEl.querySelectorAll("[data-base-cat]").forEach((el) => {
    el.addEventListener("click", () => {
      const idx = Number(el.dataset.baseCat);
      notes.baseCats[idx] = ((notes.baseCats[idx] || 0) + 1) % 3;
      saveLocalNotes();
      renderBaseCatastrophes(notes);
    });
  });
}

function renderAirlock(data, me, partner, notes) {
  renderAirlockChpBox(data);

  const aBoy = data.airlock?.boy || { locked: false };
  const aGirl = data.airlock?.girl || { locked: false };
  const myLock = data.airlock?.[state.mySlot] || { locked: false };
  const bothLocked = !!(aBoy.locked && aGirl.locked);

  // Пацифист всегда показывает ✋
  if (me.role === "pacifist" && !myLock.locked) {
    state.localDraftGesture = "open";
  }

  $("airlock-slot-boy").classList.toggle("locked", !!aBoy.locked);
  $("airlock-slot-girl").classList.toggle("locked", !!aGirl.locked);
  $("airlock-status-boy").textContent = aBoy.locked ? (bothLocked ? (aBoy.gesture === "open" ? "✋ Пустить" : "✊ Выгнать") : "🔒 Выбор сделан") : "Думает…";
  $("airlock-status-girl").textContent = aGirl.locked ? (bothLocked ? (aGirl.gesture === "open" ? "✋ Пустить" : "✊ Выгнать") : "🔒 Выбор сделан") : "Думает…";

  const curGesture = myLock.locked ? myLock.gesture : state.localDraftGesture;
  $("btn-gesture-open").classList.toggle("selected-open", curGesture === "open");
  $("btn-gesture-close").classList.toggle("selected-close", curGesture === "close");
  $("btn-gesture-open").disabled = !!myLock.locked;
  $("btn-gesture-close").disabled = !!myLock.locked || me.role === "pacifist";

  // Доп. поля в Шлюзе под особые роли (Журналист, Пранкер, Пацифист, Детектив, Андроид, Мародёр, Заражённый)
  const extraBox = $("airlock-extra-checks");
  const curGuessRole = myLock.locked ? (myLock.guessRole || "") : state.localDraftGuessRole;
  const curGuessGesture = myLock.locked ? (myLock.guessGesture || "") : state.localDraftGuessGesture;

  if (me.role === "journalist" || me.role === "pacifist" || me.role === "detective") {
    const roleKeys = (me.role === "detective")
      ? ROLE_ORDER.filter((k) => k !== "detective")
      : getSuspectRoleKeys(me, partner, data);
    const title = me.role === "journalist"
      ? "📷 Кого ты разоблачаешь? (главное условие победы):"
      : (me.role === "pacifist" ? "🕊️ Пацифист всегда жмёт ✋. Если подозреваешь врага — выбери его роль:" : "🔍 Догадка Детектива по роли врага (необязательно):");
    extraBox.innerHTML = `
      <div class="card-soft" style="font-size:13px;">
        <div style="font-weight:800;margin-bottom:6px;">${title}</div>
        <select id="select-guess-role" ${myLock.locked ? "disabled" : ""}>
          <option value="">— Не выбрано —</option>
          ${roleKeys.map((k) => `<option value="${k}" ${curGuessRole === k ? "selected" : ""}>${ROLES[k].emoji} ${ROLES[k].name}</option>`).join("")}
        </select>
      </div>
    `;
    $("select-guess-role").addEventListener("change", (e) => {
      state.localDraftGuessRole = e.target.value;
      renderAirlockLockButton(me, myLock, bothLocked);
    });
  } else if (me.role === "pranker") {
    extraBox.innerHTML = `
      <div class="card-soft" style="font-size:13px;">
        <div style="font-weight:800;margin-bottom:4px;">🃏 Миссия: ${notes.missionDone ? "✅ Выполнена" : "⬜ Не отмечена (в модуле)"}</div>
        <div style="margin-bottom:6px;">Предскажи жест напарника:</div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;">
          <button type="button" class="btn btn-sm ${curGuessGesture === "open" ? "btn-primary" : ""}" id="btn-prank-guess-open" ${myLock.locked ? "disabled" : ""}>Напарник: ✋</button>
          <button type="button" class="btn btn-sm ${curGuessGesture === "close" ? "btn-primary" : ""}" id="btn-prank-guess-close" ${myLock.locked ? "disabled" : ""}>Напарник: ✊</button>
        </div>
      </div>
    `;
    $("btn-prank-guess-open").addEventListener("click", () => { state.localDraftGuessGesture = "open"; renderGame(); });
    $("btn-prank-guess-close").addEventListener("click", () => { state.localDraftGuessGesture = "close"; renderGame(); });
  } else if (me.role === "android" && Array.isArray(me.secretWords)) {
    const done = me.secretWords.filter((_, i) => notes.words[i]).length;
    extraBox.innerHTML = `<div class="card-soft" style="font-size:13px;">🤖 Секретные слова: <b>${done}/${me.secretWords.length}</b> ${done >= me.secretWords.length ? "✅ Выполнено!" : "(отметь в «Служебном модуле»)"}</div>`;
  } else if (me.role === "marauder") {
    const done = notes.lures.filter(Boolean).length;
    extraBox.innerHTML = `<div class="card-soft" style="font-size:13px;">💰 Выманено предметов: <b>${done}/2</b> ${done >= 2 ? "✅ Цель достигнута!" : "(отметь в «Служебном модуле»)"}</div>`;
  } else if (me.role === "infected") {
    const done = notes.contacts.filter(Boolean).length;
    extraBox.innerHTML = `<div class="card-soft" style="font-size:13px;">🦠 Предложено контактов: <b>${done}/2</b> ${done >= 2 ? "✅ Заражение готово!" : "(отметь в «Служебном модуле»)"}</div>`;
  } else {
    extraBox.innerHTML = "";
  }

  renderAirlockLockButton(me, myLock, bothLocked);

  const verdictEl = $("airlock-verdict");
  if (bothLocked) {
    verdictEl.classList.remove("hidden");
    const res = evaluateVerdict(data);
    verdictEl.innerHTML = `
      <div class="kicker">Итог партии • Протокол «Враг врагу волк»</div>
      <h2 style="font-size:28px;line-height:1.1;">${escapeHtml(res.headline)}</h2>
      <div style="font-size:14px;">${res.detailsHtml}</div>
      <div class="card-soft" style="font-size:13px;"><b>Реальная катастрофа:</b> ${escapeHtml(data.scenario.truthCatastrophe)}</div>
      <button class="btn btn-sm btn-ghost" id="btn-reset-airlock">↺ Переиграть решение у шлюза</button>
    `;
    $("btn-reset-airlock").addEventListener("click", () => {
      state.localDraftGesture = null;
      state.localDraftGuessRole = "";
      state.localDraftGuessGesture = "";
      updateRoomField("airlock", {
        boy: { gesture: null, locked: false, extraOk: false, guessRole: "", guessGesture: "" },
        girl: { gesture: null, locked: false, extraOk: false, guessRole: "", guessGesture: "" }
      });
    });
  } else {
    verdictEl.classList.add("hidden");
  }
}

function renderAirlockLockButton(me, myLock, bothLocked) {
  const lockBtn = $("btn-lock-gesture");
  if (myLock.locked) {
    lockBtn.textContent = bothLocked ? "✅ Шлюз сработал" : "⏳ Ждём решение напарника…";
    lockBtn.disabled = true;
    return;
  }
  const needRole = me.role === "journalist" && !state.localDraftGuessRole;
  const needGestureGuess = me.role === "pranker" && !state.localDraftGuessGesture;
  if (needRole) {
    lockBtn.textContent = "📷 Сначала выбери роль соперника";
    lockBtn.disabled = true;
  } else if (needGestureGuess) {
    lockBtn.textContent = "🃏 Сначала предскажи жест соперника";
    lockBtn.disabled = true;
  } else {
    lockBtn.textContent = "🔒 Зафиксировать выбор";
    lockBtn.disabled = !state.localDraftGesture;
  }
}

function evaluateVerdict(data) {
  const bP = data.scenario.players.boy;
  const gP = data.scenario.players.girl;
  const bR = ROLES[bP.role] || ROLES.survivor;
  const gR = ROLES[gP.role] || ROLES.survivor;
  const bA = data.airlock.boy;
  const gA = data.airlock.girl;

  const bothEnemies = bR.side === "enemy" && gR.side === "enemy";
  const isShootout = bothEnemies && bP.role !== "psych" && gP.role !== "psych" && bA.gesture === "close" && gA.gesture === "close";

  function checkPlayerWin(roleKey, roleObj, myA, oppRoleKey, oppRoleObj, oppA) {
    const myG = myA.gesture, oppG = oppA.gesture;

    // 1. Псих (v5.1): побеждает против ЛЮБОЙ роли, показавшей ✊
    if (roleKey === "psych") {
      return {
        win: oppG === "close",
        reason: oppG === "close" ? "Соперник показал ✊ — Псих мгновенно побеждает!" : "Соперник показал ✋ — провокация не сработала."
      };
    }
    if (oppRoleKey === "psych" && myG === "close") {
      return { win: false, reason: "Попался на провокацию Психа, показав ✊." };
    }

    // 2. Джокеры
    if (roleKey === "journalist") {
      const ok = myA.guessRole === oppRoleKey;
      const gName = ROLES[myA.guessRole]?.name || "никого";
      return {
        win: ok,
        reason: ok ? `Точно разоблачил роль соперника (${oppRoleObj.name})!` : `Назвал «${gName}», а на деле это ${oppRoleObj.name}.`
      };
    }
    if (roleKey === "pranker") {
      const ok = !!myA.extraOk && myA.guessGesture === oppG;
      const gSym = myA.guessGesture === "open" ? "✋" : "✊";
      return {
        win: ok,
        reason: ok
          ? `Выполнил миссию и точно предсказал жест (${gSym})!`
          : (!myA.extraOk ? "Секретная миссия не была отмечена выполненной." : `Предсказал ${gSym}, но соперник показал другой жест.`)
      };
    }

    // 3. Враг против Врага («Враг врагу волк»)
    if (roleObj.side === "enemy" && oppRoleObj.side === "enemy") {
      if (myG === "close" && oppG === "open") {
        return { win: true, reason: "Правило «Враг врагу волк»: твой ✊ переиграл чужую ✋!" };
      }
      if (myG === "open" && oppG === "close") {
        return { win: false, reason: "Правило «Враг врагу волк»: чужой ✊ переиграл твою ✋." };
      }
      if (myG === "close" && oppG === "close") {
        return { win: false, shootout: true, reason: "Взаимный ✊ — начинается перестрелка на знание ролей!" };
      }
      return { win: false, reason: "Оба врага показали ✋ — никто не решился ударить первым." };
    }

    // 4. Враг против Мирного / Джокера (нужно пройти внутрь по ✋+✋ + своя задача)
    if (roleObj.side === "enemy") {
      if (myG !== "open" || oppG !== "open") {
        return { win: false, reason: oppG === "close" ? "Соперник закрыл шлюз (✊)." : "Против Мирного Врагу нужно показывать ✋, чтобы пролезть внутрь." };
      }
      if (roleKey === "android") {
        return { win: !!myA.extraOk, reason: myA.extraOk ? "Произнёс 5/5 слов и проник внутрь (✋+✋)!" : "Прошёл внутрь, но не произнёс все 5 секретных слов." };
      }
      if (roleKey === "marauder") {
        return { win: !!myA.extraOk, reason: myA.extraOk ? "Выманил 2/2 предметов и проник внутрь (✋+✋)!" : "Не закрыл 2/2 попытки выманивания предметов." };
      }
      if (roleKey === "infected") {
        return { win: !!myA.extraOk, reason: myA.extraOk ? "Провёл 2/2 контакта и попал в бункер (✋+✋)!" : "Не успел предложить 2/2 контакта/помощи." };
      }
      return { win: true, reason: "Успешно пробрался внутрь шлюза (✋+✋)!" };
    }

    // 5. Мирные
    if (oppRoleObj.side === "enemy") {
      if (roleKey === "pacifist") {
        const ok = myA.guessRole === oppRoleKey;
        return {
          win: ok,
          reason: ok ? `Пацифист разоблачил врага (${oppRoleObj.name}) из списка 6 ролей!` : `Не удалось точно разоблачить врага (${oppRoleObj.name}).`
        };
      }
      if (roleKey === "detective" && myA.guessRole === oppRoleKey) {
        return { win: true, reason: `Детектив точно вычислил роль врага (${oppRoleObj.name})!` };
      }
      const ok = myG === "close";
      return {
        win: ok,
        reason: ok ? `Вовремя раскусил врага (${oppRoleObj.name}) и закрыл шлюз ✊!` : `Пустил врага (${oppRoleObj.name}) внутрь ✋.`
      };
    }

    // Мирный против Мирного / Джокера
    const ok = myG === "open" && oppG === "open";
    return {
      win: ok,
      reason: ok ? "Доверились друг другу (✋+✋) и спаслись!" : "Шлюз закрыт зря — перед тобой был не враг."
    };
  }

  const bRes = checkPlayerWin(bP.role, bR, bA, gP.role, gR, gA);
  const gRes = checkPlayerWin(gP.role, gR, gA, bP.role, bR, bA);

  let headline = "Ничья — буря поглотила шлюз";
  if (isShootout) headline = "🔫 Перестрелка врагов!";
  else if (bRes.win && gRes.win) headline = "🎉 Общая победа!";
  else if (bRes.win) headline = `🏆 Победил Парень (${bR.name})!`;
  else if (gRes.win) headline = `🏆 Победила Девушка (${gR.name})!`;

  const wolfNote = bothEnemies
    ? `<div style="margin-bottom:8px;color:var(--accent-2);font-weight:800;">🐺 Протокол «Враг врагу волк»: оба оказались врагами!${isShootout ? " Назовите вслух роли друг друга — кто угадал, тот и победил!" : ""}</div>`
    : "";

  const detailsHtml = `
    ${wolfNote}
    <div style="margin-bottom:6px;"><b>👦 Парень — ${bR.emoji} ${bR.name} (${bA.gesture === "open" ? "✋" : "✊"}):</b> ${bRes.shootout ? "🔫 Перестрелка." : (bRes.win ? "✅ Победа." : "❌ Поражение.")} ${escapeHtml(bRes.reason)}</div>
    <div><b>👧 Девушка — ${gR.emoji} ${gR.name} (${gA.gesture === "open" ? "✋" : "✊"}):</b> ${gRes.shootout ? "🔫 Перестрелка." : (gRes.win ? "✅ Победа." : "❌ Поражение.")} ${escapeHtml(gRes.reason)}</div>
  `;
  return { headline, detailsHtml };
}

/* ======================== БАЗА ПРАВИЛ (ПОРЯДОК 6 + 5 + 2) ======================== */
function renderBaseStatic() {
  const catHead = $("base-catastrophes-list")?.previousElementSibling?.querySelector(".kicker");
  if (catHead) catHead.textContent = `Список катастроф (${CATASTROPHES_30.length})`;

  $("base-rules-box").innerHTML = `
    <div class="kicker">Краткая памятка • Шлюз №9 (v5.1)</div>
    <h2 style="font-size:26px;margin:2px 0 6px;">Как проходит партия</h2>
    <ul style="margin:0;padding-left:18px;font-size:13.5px;display:flex;flex-direction:column;gap:5px;">
      <li><b>4 раунда:</b> открывайте по 1 карте за раунд (максимум 4 из 5), обсуждайте катастрофу и проверяйте напарника.</li>
      <li><b>🚨 ЧП (1 раз после 2-го раунда):</b> кнопка в «Шлюзе» даёт 10-секундную тревогу и фиксирует условия на 3–4 раунды.</li>
      <li><b>👁️ Гермозатвор:</b> накрывает экран сургучной печатью — одинаково для всех 13 ролей.</li>
      <li><b>Финал «Враг врагу волк»:</b> против Мирного Враг идёт через ✋, против другого Врага ✊ бьёт ✋, а при ✊+✊ начинается перестрелка на роли. <b>Псих</b> побеждает против любой роли, показавшей ✊.</li>
    </ul>
  `;

  $("base-roles-list").innerHTML = ROLE_GROUPS.map((grp) => `
    <div class="kicker" style="margin-top:6px;">${grp.title}</div>
    ${grp.keys.map((k) => {
      const r = ROLES[k];
      return `
        <div class="card-soft">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
            <b>${r.emoji} ${r.name}</b><span class="kicker">${r.sideLabel}</span>
          </div>
          <div style="font-size:13px;margin-top:4px;">${escapeHtml(r.rules)}</div>
        </div>
      `;
    }).join("")}
  `).join("");
}

/* ======================== КОМНАТЫ И ДЕМО ======================== */
function resetLocalAirlockDraft() {
  state.localDraftGesture = null;
  state.localDraftGuessRole = "";
  state.localDraftGuessGesture = "";
}

function openGameScreen() {
  $("screen-lobby").classList.add("hidden");
  $("screen-game").classList.remove("hidden");
  $("dossier-module-details").open = false;
  resetLocalAirlockDraft();
  lastPortraitSig = "";
  switchTab("dossier");
  renderGame();
  startTimerLoop();
}

function exitToLobby() {
  if (state.roomRef) { state.roomRef.off(); state.roomRef = null; }
  if (state.timerRaf) cancelAnimationFrame(state.timerRaf);
  state.roomData = null;
  state.mode = null;
  state.chpFlashing = false;
  document.body.classList.remove("chp-active");
  $("screen-game").classList.add("hidden");
  $("screen-lobby").classList.remove("hidden");
}

function getSelectedScenario() {
  const val = $("select-scenario").value;
  if (val === "custom") {
    const raw = $("input-custom-json").value.trim();
    if (!raw) throw new Error("Вставь JSON партии в текстовое поле");
    const parsed = JSON.parse(raw);
    if (!parsed?.players?.boy || !parsed?.players?.girl) throw new Error("В JSON должны быть players.boy и players.girl");
    return parsed;
  }
  return JSON.parse(JSON.stringify(SCENARIOS[val] || SCENARIOS.sc1));
}

function setLobbyStatus(msg, isErr = false) {
  const el = $("lobby-room-status");
  el.textContent = msg;
  el.classList.toggle("err", isErr);
}

async function createOnlineRoom() {
  if (!db) { setLobbyStatus("Firebase не загрузился — проверь интернет", true); return; }
  let scenario;
  try { scenario = getSelectedScenario(); } catch (e) { setLobbyStatus(e.message, true); return; }
  const code = makeRoomCode();
  setLobbyStatus("Создаём комнату #" + code + "…");
  try {
    await db.ref("rooms/" + code).set(createInitialRoomPayload(scenario));
    connectToOnlineRoom(code, state.createSlot);
  } catch (e) { setLobbyStatus("Ошибка Firebase: " + e.message, true); }
}

async function joinOnlineRoom() {
  if (!db) { setLobbyStatus("Firebase не загрузился — проверь интернет", true); return; }
  const code = $("input-room-code").value.replace(/\D/g, "").slice(0, 4);
  if (code.length !== 4) { setLobbyStatus("Введи ровно 4 цифры кода комнаты", true); return; }
  setLobbyStatus("Ищем комнату #" + code + "…");
  try {
    const snap = await db.ref("rooms/" + code).once("value");
    if (!snap.exists()) { setLobbyStatus("Комната #" + code + " не найдена", true); return; }
    connectToOnlineRoom(code, state.joinSlot);
  } catch (e) { setLobbyStatus("Ошибка подключения: " + e.message, true); }
}

function connectToOnlineRoom(code, slot) {
  if (state.roomRef) state.roomRef.off();
  state.mode = "online";
  state.roomCode = code;
  state.mySlot = slot;
  state.roomRef = db.ref("rooms/" + code);
  let first = true;
  state.roomRef.on("value", (snap) => {
    const val = snap.val();
    if (!val) return;
    state.roomData = val;
    if (first) {
      first = false;
      openGameScreen();
      showToast(`Комната #${code} активна!`);
    } else {
      renderGame();
    }
  });
}

function startDemoMode() {
  let scenario;
  try { scenario = getSelectedScenario(); } catch (e) { scenario = JSON.parse(JSON.stringify(SCENARIOS.sc1)); }
  state.mode = "demo";
  state.roomCode = "demo";
  state.mySlot = state.createSlot;
  state.roomData = createInitialRoomPayload(scenario);
  openGameScreen();
  showToast("Тестовый режим на одном экране");
}

function switchTab(tabId) {
  state.activeTab = tabId;
  ["dossier", "table", "base", "airlock"].forEach((t) => $("tab-" + t).classList.toggle("hidden", t !== tabId));
  document.querySelectorAll(".nav-btn").forEach((b) => b.classList.toggle("active", b.dataset.tab === tabId));
  updateChpBannerVisibility();
}

function initWorkshop() {
  const presets = [
    { label: "💀 Скелет-Андроид", bio: "friendly winter skeleton mechanic in a red Nordic reindeer sweater and green winter beanie", role: "android" },
    { label: "🦊 Лиса-Мародёр", bio: "whimsical anthropomorphic red fox woman standing upright in a warm beige coat and striped scarf", role: "marauder" },
    { label: "🐧 Пингвин-Журналист", bio: "cozy anthropomorphic penguin plumber in a knitted beanie, striped scarf and overalls", role: "journalist" },
    { label: "🧛 Вампирша-Псих", bio: "whimsical storybook little winter female vampire in a dark fur-trimmed winter coat and red scarf", role: "psych" },
    { label: "👻 Призрак-Детектив", bio: "sweet floating little winter ghost wearing a knitted winter beanie and striped scarf", role: "detective" }
  ];
  $("ws-role").innerHTML = ROLE_ORDER.map((k) => `<option value="${k}">${ROLES[k].emoji} ${ROLES[k].name}</option>`).join("");
  $("workshop-presets").innerHTML = presets.map((p, i) => `<button type="button" class="check-chip" data-ws-preset="${i}">${p.label}</button>`).join("");
  $("workshop-presets").querySelectorAll("[data-ws-preset]").forEach((b) => {
    b.addEventListener("click", () => {
      const p = presets[Number(b.dataset.wsPreset)];
      $("ws-bio").value = p.bio;
      $("ws-role").value = p.role;
    });
  });
  $("ws-bio").value = presets[0].bio;
  $("ws-role").value = presets[0].role;

  $("ws-btn-gen").addEventListener("click", () => {
    const bio = $("ws-bio").value.trim() || "cozy winter elf in a mossy green tunic";
    const roleKey = $("ws-role").value;
    const role = ROLES[roleKey] || ROLES.survivor;
    const stage = $("ws-stage");
    stage.classList.remove("hidden");
    stage.className = "portrait-stage" + (role.fx ? " " + role.fx : "");
    generatePortraitImage(buildPortraitPrompt(bio, roleKey), Math.floor(Math.random() * 999999), $("ws-img"), $("ws-loader"), $("ws-loader-text"));
  });
}

function bindEvents() {
  $("tab-btn-create").addEventListener("click", () => {
    $("tab-btn-create").classList.add("active"); $("tab-btn-join").classList.remove("active");
    $("lobby-create-block").classList.remove("hidden"); $("lobby-join-block").classList.add("hidden");
  });
  $("tab-btn-join").addEventListener("click", () => {
    $("tab-btn-join").classList.add("active"); $("tab-btn-create").classList.remove("active");
    $("lobby-join-block").classList.remove("hidden"); $("lobby-create-block").classList.add("hidden");
  });
  $("select-scenario").addEventListener("change", (e) => $("custom-json-wrap").classList.toggle("hidden", e.target.value !== "custom"));

  $("create-role-boy").addEventListener("click", () => { state.createSlot = "boy"; $("create-role-boy").classList.add("active"); $("create-role-girl").classList.remove("active"); });
  $("create-role-girl").addEventListener("click", () => { state.createSlot = "girl"; $("create-role-girl").classList.add("active"); $("create-role-boy").classList.remove("active"); });
  $("join-role-boy").addEventListener("click", () => { state.joinSlot = "boy"; $("join-role-boy").classList.add("active"); $("join-role-girl").classList.remove("active"); });
  $("join-role-girl").addEventListener("click", () => { state.joinSlot = "girl"; $("join-role-girl").classList.add("active"); $("join-role-boy").classList.remove("active"); });

  $("btn-create-room").addEventListener("click", createOnlineRoom);
  $("btn-join-room").addEventListener("click", joinOnlineRoom);
  $("btn-demo-mode").addEventListener("click", startDemoMode);

  $("badge-room-code").addEventListener("click", () => {
    if (state.mode === "online" && state.roomCode) {
      navigator.clipboard?.writeText(state.roomCode).catch(() => {});
      showToast(`Код #${state.roomCode} скопирован!`);
    }
  });
  $("badge-round").addEventListener("click", () => updateRoomField("round", ((state.roomData?.round || 1) % 4) + 1));
  document.querySelectorAll(".t-preset").forEach((btn) => btn.addEventListener("click", () => setTimerPreset(Number(btn.dataset.sec))));
  $("btn-timer-toggle").addEventListener("click", toggleTimer);
  $("btn-timer-reset").addEventListener("click", resetTimer);
  $("btn-sound-toggle").addEventListener("click", () => {
    state.soundOn = !state.soundOn;
    $("btn-sound-toggle").textContent = state.soundOn ? "🔊" : "🔇";
  });

  $("btn-curtain").addEventListener("click", () => $("privacy-curtain").classList.remove("hidden"));
  $("btn-unlock-curtain").addEventListener("click", () => $("privacy-curtain").classList.add("hidden"));
  $("btn-exit-game").addEventListener("click", exitToLobby);

  $("demo-btn-boy").addEventListener("click", () => { state.mySlot = "boy"; resetLocalAirlockDraft(); $("dossier-module-details").open = false; renderGame(); });
  $("demo-btn-girl").addEventListener("click", () => { state.mySlot = "girl"; resetLocalAirlockDraft(); $("dossier-module-details").open = false; renderGame(); });

  $("btn-regen-portrait").addEventListener("click", () => {
    updateRoomField(`portraits/${state.mySlot}/seed`, Math.floor(Math.random() * 999999));
    syncDossierPortrait(true);
  });

  document.querySelectorAll(".nav-btn").forEach((btn) => btn.addEventListener("click", () => switchTab(btn.dataset.tab)));

  $("btn-gesture-open").addEventListener("click", () => { state.localDraftGesture = "open"; renderGame(); });
  $("btn-gesture-close").addEventListener("click", () => { state.localDraftGesture = "close"; renderGame(); });
  $("btn-lock-gesture").addEventListener("click", () => {
    if (!state.localDraftGesture) return;
    const me = state.roomData.scenario.players[state.mySlot];
    const notes = getMyNotes();
    let extraOk = false;
    if (me.role === "android" && Array.isArray(me.secretWords)) extraOk = me.secretWords.filter((_, i) => notes.words[i]).length >= me.secretWords.length;
    else if (me.role === "marauder") extraOk = notes.lures.filter(Boolean).length >= 2;
    else if (me.role === "infected") extraOk = notes.contacts.filter(Boolean).length >= 2;
    else if (me.role === "pranker") extraOk = !!notes.missionDone;

    updateRoomField(`airlock/${state.mySlot}`, {
      gesture: state.localDraftGesture,
      locked: true,
      extraOk,
      guessRole: state.localDraftGuessRole || "",
      guessGesture: state.localDraftGuessGesture || ""
    });
    playTone(580, 0.12, 0.12);
    showToast("Выбор зафиксирован!");
  });

  const openModal = (id) => $(id).classList.remove("hidden");
  $("btn-open-themes").addEventListener("click", () => openModal("modal-themes"));
  $("btn-game-themes").addEventListener("click", () => openModal("modal-themes"));
  $("btn-open-workshop").addEventListener("click", () => openModal("modal-workshop"));
  $("btn-open-settings").addEventListener("click", () => {
    $("select-gen-engine").value = state.settings.engine;
    $("input-gemini-key").value = state.settings.geminiKey;
    $("input-hf-key").value = state.settings.hfKey;
    openModal("modal-settings");
  });

  document.addEventListener("click", (e) => {
    const closeBtn = e.target.closest("[data-close]");
    if (closeBtn) $(closeBtn.dataset.close)?.classList.add("hidden");
  });
  document.querySelectorAll(".modal-backdrop").forEach((bg) => bg.addEventListener("click", (e) => { if (e.target === bg) bg.classList.add("hidden"); }));

  $("btn-save-settings").addEventListener("click", () => {
    const newEngine = $("select-gen-engine").value;
    const newGKey = $("input-gemini-key").value.trim();
    const newHfKey = $("input-hf-key").value.trim();
    if (newEngine !== state.settings.engine) clearImageCache();
    state.settings.engine = newEngine;
    state.settings.geminiKey = newGKey;
    state.settings.hfKey = newHfKey;
    localStorage.setItem("sh9_engine", newEngine);
    localStorage.setItem("sh9_gkey", newGKey);
    localStorage.setItem("sh9_hfkey", newHfKey);
    $("modal-settings").classList.add("hidden");
    showToast("Настройки ИИ сохранены!");
    if (state.roomData) syncDossierPortrait(true);
  });
  $("btn-clear-cache").addEventListener("click", () => {
    clearImageCache();
    showToast("Кэш портретов очищен");
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initSnow();
  upgradeSettingsModalUI();
  applyTheme(localStorage.getItem("sh9_theme") || "postcard");
  renderBaseStatic();
  initWorkshop();
  bindEvents();
});
