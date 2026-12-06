/* ============================================================================
   ШЛЮЗ №9: МУЛЬТИВСЕЛЕННАЯ (v5.1) — 30 КАТАСТРОФ, ДЕТЕКТИВ, ЧП 3-4 РАУНДА, ИИ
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

/* ======================== ПОЛНЫЙ СПИСОК 30 КАТАСТРОФ ======================== */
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
  "Солнечная вспышка сожгла автоматику автоматического бункера — подача воздуха идёт вручную."
];

/* ======================== ЧП-СОБЫТИЯ (1 РАЗ ПОСЛЕ 2-ГО РАУНДА, НА 3–4 РАУНДЫ) ======================== */
const CHP_EVENTS = [
  {
    id: "pressure_drop",
    title: "Падение давления в шлюзе!",
    text: "Из-под прокладки люка вырывается ледяной пар. Протокол переходит в жёсткий режим до самого финала.",
    r3: "3-й раунд: открывая карту, каждый за 10 секунд объясняет, как именно она спасает от катастрофы (замялся — минус доверие).",
    r4: "4-й раунд: перед финалом каждый задаёт напарнику ровно 1 прямой вопрос, на который нельзя отвечать уклончиво."
  },
  {
    id: "blackout_candle",
    title: "Отключение основного света!",
    text: "Лампы погасли — осталась лишь дрожащая свеча. Связь работает с перебоями.",
    r3: "3-й раунд: обсуждение идёт в режиме блица — на каждую реплику даётся не больше 15 секунд по таймеру.",
    r4: "4-й раунд: каждый обязан указать на одну открытую карту напарника, которая кажется самой бесполезной или подозрительной."
  },
  {
    id: "intercom_glitch",
    title: "Сбой интеркома — режим «Да / Нет»!",
    text: "Динамик хрипит и обрезает длинные оправдания.",
    r3: "3-й раунд: после открытия карт вы задаёте друг другу по 2 вопроса — отвечать можно ТОЛЬКО «Да» или «Нет».",
    r4: "4-й раунд: разрешено говорить свободно, но нужно одним предложением назвать, какую роль вы подозреваете у напарника."
  },
  {
    id: "scanner_red",
    title: "Красный сигнал биосканера!",
    text: "Датчик у двери зафиксировал аномалию — кто-то явно скрывает опасный предмет или намерение.",
    r3: "3-й раунд: вы обязаны обсудить именно предметы и факты друг друга — профессии в этом раунде не считаются аргументом.",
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

/* ======================== 13 РОЛЕЙ (v5.1) ======================== */
const ROLES = {
  survivor: {
    name: "Выживший", emoji: "🏮", side: "ally", sideLabel: "Мирный",
    short: "Знает точную катастрофу. Хочет выжить вместе с мирным или не пустить врага.",
    rules: "Побеждает, если впустил мирного (✋+✋) либо выгнал врага (✊). Проигрывает, если выгнал мирного или пустил врага.",
    prompt: "holding a warm glowing vintage brass storm lantern",
    fx: ""
  },
  detective: {
    name: "Детектив", emoji: "🔍", side: "ally", sideLabel: "Мирный",
    short: "Знает точную катастрофу и 2 роли, которых точно нет в этой партии (см. Служебный модуль).",
    rules: "Знает 2 исключённые роли. Побеждает по общим правилам мирных либо если в финале точно назвал роль врага.",
    prompt: "holding a classic round brass magnifying glass in hand",
    fx: ""
  },
  journalist: {
    name: "Журналист", emoji: "📷", side: "ally", sideLabel: "Мирный",
    short: "Собирает факты и улики. Не боится задавать неудобные вопросы.",
    rules: "Побеждает, если выжил с мирным (✋+✋) или разоблачил врага (✊), открыв минимум 3 карты на столе.",
    prompt: "wearing a small vintage film camera on neck strap and holding a tiny notebook",
    fx: ""
  },
  pacifist: {
    name: "Пацифист", emoji: "🕊️", side: "ally", sideLabel: "Мирный",
    short: "Всегда за сотрудничество. Имеет список из 6 возможных ролей напарника.",
    rules: "Побеждает при ✋+✋ с мирным. Если напарник оказался врагом или показал ✊ — Пацифист может вырвать победу, угадав роль напарника из списка 6 ролей.",
    prompt: "holding a delicate green olive twig with a tiny white paper origami dove",
    fx: ""
  },
  concussed: {
    name: "Контуженный", emoji: "🤕", side: "ally", sideLabel: "Мирный",
    short: "Мирный, но видит 4 варианта катастрофы вместо точной — память сбита.",
    rules: "Должен по разговору понять реальную угрозу и выжить: побеждает при ✋+✋ с мирным или поймав врага жестом ✊.",
    prompt: "wearing a white head gauze bandage with two tiny drawn golden dizzy stars floating above head",
    fx: ""
  },
  panicker: {
    name: "Паникёр", emoji: "🔔", side: "neutral", sideLabel: "Особый",
    short: "Ожидает худшего и боится пускать кого-либо в шлюз.",
    rules: "Побеждает, если в финале хотя бы один игрок показал ✊ (шлюз не открылся полностью), кроме случая против Психа.",
    prompt: "holding a small red vintage hand alarm bell with tiny ink ringing lines",
    fx: ""
  },
  pranker: {
    name: "Пранкер", emoji: "🃏", side: "neutral", sideLabel: "Трикстер",
    short: "Блефует, шутит и провоцирует напарника на неверный шаг.",
    rules: "Побеждает, если его финальный жест отличается от жеста напарника (✋ против ✊ или ✊ против ✋).",
    prompt: "wearing a cute miniature colorful winter jester hat with tiny bells",
    fx: ""
  },
  evasive: {
    name: "Уклончивый", emoji: "🎭", side: "neutral", sideLabel: "Трикстер",
    short: "Уходит от прямых ответов и прячет истинные намерения.",
    rules: "Побеждает, если выжил при ✋+✋ ИЛИ если напарник после финала не смог назвать его роль.",
    prompt: "holding a tiny vintage masquerade eye mask with delicate drawn question marks",
    fx: ""
  },
  android: {
    name: "Сбойный Андроид", emoji: "🤖", side: "enemy", sideLabel: "Враг",
    short: "Видит 4 варианта катастрофы и обязан незаметно произнести 5 секретных слов.",
    rules: "Побеждает, если произнёс все 5 секретных слов и напарник показал ✋ (впустил в шлюз). При «Враг врагу волк» выполнение 5/5 слов даёт перевес.",
    prompt: "one arm is clearly a vintage brass steampunk mechanical prosthetic arm with tiny exposed gears and tiny drawn electric sparks",
    fx: "fx-glitch"
  },
  marauder: {
    name: "Мародёр", emoji: "💰", side: "enemy", sideLabel: "Враг",
    short: "Знает точную катастрофу. Цель (v5.1) — 2 раза успешно выманить предмет у напарника.",
    rules: "Нужно 2 раза предложить напарнику отдать/передать предмет и получить согласие. Побеждает, если закрыл 2/2 попытки выманивания и переиграл напарника (проник по ✋ или перехватил по ✊).",
    prompt: "holding a small tied burlap sack with a few peeking gold coins",
    fx: ""
  },
  saboteur: {
    name: "Диверсант", emoji: "💣", side: "enemy", sideLabel: "Враг",
    short: "Имеет список из 12 возможных катастроф (из 30) и стремится сорвать спасение.",
    rules: "Побеждает, если в финале заблокировал шлюз (✊) против доверчивого напарника (✋) либо угадал реальную катастрофу.",
    prompt: "holding a small round dark vintage cartoon bomb with a tiny fizzing sparkler fuse",
    fx: ""
  },
  psych: {
    name: "Псих", emoji: "👑", side: "enemy", sideLabel: "Враг",
    short: "Хочет, чтобы его выгнали! Срабатывает против ЛЮБОЙ роли, показавшей ✊ (v5.1).",
    rules: "Главное правило v5.1: Псих мгновенно побеждает против ЛЮБОЙ роли (мирной, особой или вражеской), если напарник показал ✊ (Выгнать).",
    prompt: "wearing a crooked crumpled paper crown on head, tangled Christmas string lights around shoulders, mismatched winter boots, slightly crossed mischievous eyes and a goofy grin",
    fx: "fx-tremor"
  },
  infected: {
    name: "Заражённый", emoji: "🦠", side: "enemy", sideLabel: "Враг",
    short: "Скрывает заражение. Любой ценой должен оказаться внутри бункера.",
    rules: "Побеждает, если напарник показал ✋ (Пустить), независимо от жеста самого Заражённого.",
    prompt: "surrounded by faint swirling soft greenish watercolor frost mist and holding a tiny glass vial",
    fx: ""
  }
};

/* ======================== СЦЕНАРИИ (v5.1) ======================== */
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
        visualEn: "friendly skeleton in a red Nordic reindeer knit sweater, green elf hat, and small tool belt",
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
        visualEn: "cute anthropomorphic red fox standing on two legs wearing a warm beige winter coat and striped knitted scarf",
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
        visualEn: "cozy anthropomorphic penguin standing on two feet wearing a knit winter beanie, striped scarf, and warm wool overalls",
        situationType: "exact",
        exactText: CATASTROPHES_30[1] + " Свет нужно зажечь за 15 минут.",
        suspectRoles: ["Выживший", "Контуженный", "Пранкер", "Сбойный Андроид", "Диверсант", "Псих"],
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
        visualEn: "cute little storybook female vampire in a dark fur-trimmed Victorian winter coat and red scarf",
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
    state.localNotes[k] = { variants: {}, baseCats: {}, words: {}, lures: [false, false], suspects: {}, text: "" };
  }
  if (!state.localNotes[k].baseCats) state.localNotes[k].baseCats = {};
  return state.localNotes[k];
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

function getDetectiveExcludedRoles(me, partner, data) {
  if (Array.isArray(me.excludedRoles) && me.excludedRoles.length >= 2) {
    return me.excludedRoles.slice(0, 2);
  }
  const pool = Object.entries(ROLES)
    .filter(([k]) => k !== me.role && k !== partner.role)
    .map(([, r]) => `${r.emoji} ${r.name}`);
  const seed = stableHash(`${state.roomCode || "demo"}_${data.scenario?.id || "sc"}_det`);
  const i1 = seed % pool.length;
  const i2 = (seed + 5 + (seed % 3)) % pool.length;
  return [pool[i1], pool[i2 === i1 ? (i1 + 1) % pool.length : i2]];
}

function getSaboteurVariants(me, data) {
  if (Array.isArray(me.variants) && me.variants.length) return me.variants;
  const truth = data.scenario?.truthCatastrophe || CATASTROPHES_30[0];
  const others = CATASTROPHES_30.filter((c) => c !== truth);
  const seed = stableHash(`${state.roomCode || "demo"}_${data.scenario?.id || "sc"}_sab`);
  const picked = [truth];
  let idx = seed % others.length;
  while (picked.length < 12 && picked.length <= others.length) {
    const item = others[idx % others.length];
    if (!picked.includes(item)) picked.push(item);
    idx += 7;
  }
  // Детерминированно перемешиваем, чтобы истина не была всегда первой
  return picked.sort((a, b) => stableHash(a + seed) - stableHash(b + seed));
}

function makeRoomCode() {
  return String(Math.floor(1000 + Math.random() * 9000));
}

function createInitialRoomPayload(scenario) {
  return {
    createdAt: Date.now(),
    scenario: scenario,
    round: 1,
    chpEvent: { active: false, locked: false, id: null, title: "", text: "", r3: "", r4: "" },
    timer: { duration: 15, running: false, endAt: 0, pausedLeft: 15 },
    cards: {
      boy: scenario.players.boy.cards.map(() => false),
      girl: scenario.players.girl.cards.map(() => false)
    },
    airlock: {
      boy: { gesture: null, locked: false, extraOk: false, extraNote: "" },
      girl: { gesture: null, locked: false, extraOk: false, extraNote: "" }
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

/* ======================== ДИНАМИЧЕСКОЕ ОБНОВЛЕНИЕ ОКНА ⚙️ ИИ ======================== */
function upgradeSettingsModalUI() {
  const sheet = $("modal-settings")?.querySelector(".modal-sheet");
  if (!sheet) return;
  sheet.innerHTML = `
    <div class="modal-head">
      <h2 style="font-size:26px;">⚙️ Генератор портретов</h2>
      <button class="btn btn-icon" data-close="modal-settings">✕</button>
    </div>
    <div class="card-soft" style="font-size:12.5px;line-height:1.45;">
      <b>Выбери движок без пчёлки:</b><br/>
      • <b>Hugging Face (рекомендуем, бесплатно без карты):</b> зайди на <b>huggingface.co/settings/tokens</b> → <i>Create new token</i> (тип <b>Read</b> + галочка <i>Make calls to Inference Providers</i>) → вставь <code>hf_...</code>.<br/>
      • <b>Gemini API:</b> ключ с <b>aistudio.google.com/apikey</b> (внимание: на бесплатных аккаунтах без биллинга Google иногда ставит квоту картинок 0).
    </div>
    <div>
      <label class="kicker" for="select-gen-engine">Движок рисования</label>
      <select id="select-gen-engine" style="margin-top:5px;">
        <option value="gemini">Gemini API / Imagen (автопоиск моделей)</option>
        <option value="huggingface">Hugging Face — FLUX.1-schnell (бесплатно, без карты)</option>
        <option value="pollinations">Pollinations — запасной (лимит 1 арт / 45с)</option>
      </select>
    </div>
    <div>
      <label class="kicker" for="input-gemini-key">Ключ Gemini API (AIza...)</label>
      <input id="input-gemini-key" type="password" placeholder="AIza..." style="margin-top:5px;" />
    </div>
    <div>
      <label class="kicker" for="input-hf-key">Токен Hugging Face (hf_...)</label>
      <input id="input-hf-key" type="password" placeholder="hf_..." style="margin-top:5px;" />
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

/* ======================== ТАЙМЕР БЕЗ МЕРЦАНИЯ ======================== */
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

/* ======================== ЧП: СТРОГО 1 РАЗ ПОСЛЕ 2-ГО РАУНДА ======================== */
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
  showToast("🚨 ЧП запущено на 3-й и 4-й раунд!");
}

/* ======================== ИИ-ПОРТРЕТЫ ======================== */
function buildPortraitPrompt(bioText, roleKey) {
  const role = ROLES[roleKey] || ROLES.survivor;
  return [
    "Flat 2D vintage European children's storybook watercolor illustration on warm cream textured paper,",
    "delicate hand-drawn thin black ink fineliner outlines with gentle imperfections,",
    "simple tiny black dot eyes, soft rosy round cheeks, cozy muted Christmas winter palette (forest green, brick red, warm ochre, cream),",
    "single solo full-body character standing centered facing forward on plain cream paper background:",
    bioText + ",",
    role.prompt + ",",
    "tiny minimalist hand-drawn snowflakes and stars floating nearby.",
    "Strictly traditional flat hand-painted book illustration. NOT anime, NOT 3D render, NOT realistic portrait, NO text, NO watermark, NO frames."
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

async function callGeminiImageApi(apiKey, prompt) {
  // 1. Автопоиск реально доступных моделей для этого ключа через ListModels
  const genModels = [];
  const imagenModels = [];
  try {
    const listRes = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${encodeURIComponent(apiKey)}`);
    const listData = await listRes.json().catch(() => ({}));
    if (listRes.ok && Array.isArray(listData.models)) {
      for (const m of listData.models) {
        const shortName = String(m.name || "").replace(/^models\//, "");
        const methods = m.supportedGenerationMethods || [];
        if (/image/i.test(shortName) && methods.includes("generateContent")) {
          genModels.push(shortName);
        } else if (/^imagen/i.test(shortName) && methods.includes("predict")) {
          imagenModels.push(shortName);
        }
      }
    }
  } catch (e) {}

  const fallbackGen = ["gemini-2.5-flash-image", "gemini-2.5-flash-image-preview", "gemini-3.1-flash-image-preview"];
  const fallbackImagen = ["imagen-4.0-fast-generate-001", "imagen-4.0-generate-001", "imagen-3.0-generate-002"];
  const tryGen = [...new Set([...genModels, ...fallbackGen])];
  const tryImagen = [...new Set([...imagenModels, ...fallbackImagen])];

  const errors = [];

  // 2. Пробуем Gemini native image generation (:generateContent)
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
      if (!res.ok) {
        errors.push(`${model}: ${data?.error?.message || "HTTP " + res.status}`);
        continue;
      }
      const parts = data?.candidates?.[0]?.content?.parts || [];
      const imgPart = parts.find((p) => p.inlineData && p.inlineData.data);
      if (imgPart) {
        return `data:${imgPart.inlineData.mimeType || "image/png"};base64,${imgPart.inlineData.data}`;
      }
      errors.push(`${model}: вернул ответ без картинки`);
    } catch (e) {
      errors.push(`${model}: ${e.message}`);
    }
  }

  // 3. Пробуем Imagen (:predict)
  for (const model of tryImagen) {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:predict?key=${encodeURIComponent(apiKey)}`;
    try {
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          instances: [{ prompt }],
          parameters: { sampleCount: 1, aspectRatio: "4:3" }
        })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        errors.push(`${model}: ${data?.error?.message || "HTTP " + res.status}`);
        continue;
      }
      const b64 = data?.predictions?.[0]?.bytesBase64Encoded;
      if (b64) return `data:image/png;base64,${b64}`;
    } catch (e) {
      errors.push(`${model}: ${e.message}`);
    }
  }

  const joined = errors.join(" | ");
  if (/limit:\s*0|quota|billed|billing|RESOURCE_EXHAUSTED/i.test(joined)) {
    throw new Error("На бесплатном ключе Google AI Studio без карты квота картинок = 0. Открой ⚙️ ИИ и переключись на бесплатный Hugging Face (FLUX.1-schnell)!");
  }
  throw new Error(errors[0] || "Не удалось подключиться к Gemini API (проверь ключ и VPN)");
}

async function callHuggingFaceImageApi(token, prompt, seed) {
  const url = "https://router.huggingface.co/hf-inference/models/black-forest-labs/FLUX.1-schnell";
  const res = await fetch(url, {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${token}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      inputs: prompt,
      parameters: { width: 768, height: 576, seed: Number(seed) || 42 }
    })
  });
  if (!res.ok) {
    const errTxt = await res.text().catch(() => "");
    if (res.status === 503) throw new Error("Модель FLUX просыпается — нажми «Перерисовать» через 5 секунд");
    if (res.status === 401 || res.status === 403) throw new Error("Неверный токен или не включена галочка «Make calls to Inference Providers»");
    throw new Error(`Hugging Face HTTP ${res.status}: ${errTxt.slice(0, 110)}`);
  }
  const blob = await res.blob();
  return await new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve(reader.result);
    reader.onerror = () => reject(new Error("Ошибка чтения изображения"));
    reader.readAsDataURL(blob);
  });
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

  if (engine === "gemini") {
    const apiKey = state.settings.geminiKey.trim();
    if (!apiKey) {
      if (loaderTextEl) loaderTextEl.innerHTML = `Вставь ключ в <b>⚙️ ИИ</b> (в лобби) или выбери бесплатный Hugging Face.`;
      return;
    }
    if (loaderTextEl) loaderTextEl.textContent = "Gemini ищет модель и рисует акварельную открытку…";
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

  if (engine === "huggingface") {
    const token = state.settings.hfKey.trim();
    if (!token) {
      if (loaderTextEl) loaderTextEl.innerHTML = `Вставь бесплатный токен <code>hf_...</code> в <b>⚙️ ИИ</b> (в лобби).`;
      return;
    }
    if (loaderTextEl) loaderTextEl.textContent = "FLUX рисует акварельную открытку лайнером…";
    try {
      const dataUrl = await callHuggingFaceImageApi(token, prompt, seed);
      imgEl.src = dataUrl;
      imgEl.classList.remove("hidden");
      loaderEl.classList.add("hidden");
      safeCacheImage(cacheKey, dataUrl);
    } catch (err) {
      if (loaderTextEl) loaderTextEl.innerHTML = `<b>Ошибка Hugging Face:</b><br/><small>${escapeHtml(err.message)}</small>`;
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
    if (loaderTextEl) loaderTextEl.textContent = "Сервер Pollinations не ответил. Попробуй позже или подключи Hugging Face в ⚙️ ИИ.";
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

/* ======================== РЕНДЕР БАННЕРА ЧП (БЕЗ ДУБЛЯ НА ВКЛАДКЕ ШЛЮЗ) ======================== */
function updateChpBannerVisibility() {
  const banner = $("chp-banner");
  const chp = state.roomData?.chpEvent;
  if (!chp || !chp.active || state.activeTab === "airlock") {
    banner.classList.add("hidden");
    return;
  }
  banner.classList.remove("hidden");
  banner.innerHTML = `
    <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:4px;">
      <span class="kicker" style="color:var(--danger);">🚨 ЧП НА 3–4 РАУНДЫ</span>
      <span class="kicker">АКТИВНО ДО ФИНАЛА</span>
    </div>
    <div style="font-weight:800;font-size:15.5px;color:var(--danger);">${escapeHtml(chp.title)}</div>
    <div style="font-size:13px;margin:4px 0;"><b>• </b>${escapeHtml(chp.r3)}</div>
    <div style="font-size:13px;"><b>• </b>${escapeHtml(chp.r4)}</div>
  `;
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

  const chp = data.chpEvent || { active: false };
  document.body.classList.toggle("chp-active", !!chp.active);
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

  const listVariants = me.role === "saboteur"
    ? getSaboteurVariants(me, data)
    : (me.situationType === "variants" && Array.isArray(me.variants) ? me.variants : null);

  if (listVariants) {
    $("dossier-situation-body").innerHTML = `
      <div style="font-size:12px;color:var(--muted);margin-bottom:4px;">Нажимай на вариант, чтобы отметить: ❌ / ⭐</div>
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

  // ---- ШЛЮЗ (ЧП + ФИНАЛ) ----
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
  } else if (me.role === "android" && Array.isArray(me.secretWords)) {
    const done = me.secretWords.filter((_, i) => notes.words[i]).length;
    box.innerHTML = `
      <div class="section-head"><b>5 секретных слов</b><span class="kicker">${done}/${me.secretWords.length}</span></div>
      <div style="font-size:12.5px;color:var(--muted);">Отмечай слова по мере того, как произносишь их вслух:</div>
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
    const lures = Array.isArray(notes.lures) ? notes.lures : [false, false];
    const done = lures.filter(Boolean).length;
    box.innerHTML = `
      <div class="section-head"><b>Попытки выманить предмет (v5.1)</b><span class="kicker">${done}/2</span></div>
      <div style="font-size:12.5px;color:var(--muted);margin-bottom:6px;">Просто предложи напарнику отдать/передать предмет и отметь, если он согласился:</div>
      <div style="display:flex;flex-direction:column;gap:6px;">
        <button type="button" class="btn btn-sm ${lures[0] ? "btn-primary" : ""}" style="justify-content:flex-start;" data-lure-idx="0">
          ${lures[0] ? "✅" : "⬜"} Попытка 1 — выманить предмет
        </button>
        <button type="button" class="btn btn-sm ${lures[1] ? "btn-primary" : ""}" style="justify-content:flex-start;" data-lure-idx="1">
          ${lures[1] ? "✅" : "⬜"} Попытка 2 — выманить предмет
        </button>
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
  } else if (me.role === "pacifist" && Array.isArray(me.suspectRoles)) {
    box.innerHTML = `
      <div style="font-weight:800;margin-bottom:4px;">Список 6 возможных ролей напарника</div>
      <div style="font-size:12px;color:var(--muted);margin-bottom:6px;">Тапай, чтобы вычеркнуть:</div>
      <div class="chip-grid">
        ${me.suspectRoles.map((r, i) => `<button type="button" class="check-chip ${notes.suspects[i] ? "done" : ""}" data-susp-idx="${i}">${escapeHtml(r)}</button>`).join("")}
      </div>
    `;
    box.querySelectorAll("[data-susp-idx]").forEach((b) => {
      b.addEventListener("click", () => {
        notes.suspects[Number(b.dataset.suspIdx)] = !notes.suspects[Number(b.dataset.suspIdx)];
        saveLocalNotes();
        renderGame();
      });
    });
  } else {
    box.innerHTML = `
      <div style="font-size:12.5px;color:var(--muted);margin-bottom:6px;">${me.psychHint ? escapeHtml(me.psychHint) : "Личные пометки (видны только тебе):"}</div>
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
  const chp = data.chpEvent || { active: false };
  const chpBox = $("airlock-chp-box");
  const curRound = Number(data.round || 1);

  if (chp.active) {
    chpBox.innerHTML = `
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
        <span class="kicker" style="color:var(--danger);">🚨 ЧП АКТИВИРОВАНО</span>
        <span class="kicker">НА 3–4 РАУНДЫ</span>
      </div>
      <h2 style="font-size:26px;color:var(--danger);margin-top:4px;">${escapeHtml(chp.title)}</h2>
      <p style="margin:4px 0 8px;font-size:13.5px;">${escapeHtml(chp.text)}</p>
      <div class="card-soft" style="font-size:13px;margin-bottom:6px;"><b>⚡ </b>${escapeHtml(chp.r3)}</div>
      <div class="card-soft" style="font-size:13px;"><b>⚡ </b>${escapeHtml(chp.r4)}</div>
    `;
  } else if (curRound < 2) {
    chpBox.innerHTML = `
      <div class="kicker">Аварийный протокол • 1 раз за партию</div>
      <h2 style="font-size:26px;margin-top:2px;">🚨 Кнопка ЧП</h2>
      <p style="margin:4px 0 10px;font-size:13.5px;color:var(--muted);">
        Запускается <b>после 2-го раунда</b> и задаёт особые условия на 3-й и 4-й раунды. Сейчас идёт Раунд 1.
      </p>
      <button class="btn btn-block" disabled>🔒 Откроется после 2-го раунда</button>
    `;
  } else {
    chpBox.innerHTML = `
      <div class="kicker">Аварийный протокол • 1 раз за партию</div>
      <h2 style="font-size:26px;margin-top:2px;">🚨 Кнопка ЧП</h2>
      <p style="margin:4px 0 10px;font-size:13.5px;color:var(--muted);">
        2-й раунд пройден! Нажми один раз, чтобы выдать общие аварийные условия на 3-й и 4-й раунды.
      </p>
      <button class="btn btn-danger btn-block" id="btn-airlock-start-chp">🚨 Запустить ЧП на 3–4 раунды</button>
    `;
    $("btn-airlock-start-chp").addEventListener("click", triggerChpOnce);
  }

  const aBoy = data.airlock?.boy || { locked: false };
  const aGirl = data.airlock?.girl || { locked: false };
  const myLock = data.airlock?.[state.mySlot] || { locked: false };
  const bothLocked = !!(aBoy.locked && aGirl.locked);

  $("airlock-slot-boy").classList.toggle("locked", !!aBoy.locked);
  $("airlock-slot-girl").classList.toggle("locked", !!aGirl.locked);
  $("airlock-status-boy").textContent = aBoy.locked ? (bothLocked ? (aBoy.gesture === "open" ? "✋ Пустить" : "✊ Выгнать") : "🔒 Выбор сделан") : "Думает…";
  $("airlock-status-girl").textContent = aGirl.locked ? (bothLocked ? (aGirl.gesture === "open" ? "✋ Пустить" : "✊ Выгнать") : "🔒 Выбор сделан") : "Думает…";

  const curGesture = myLock.locked ? myLock.gesture : state.localDraftGesture;
  $("btn-gesture-open").classList.toggle("selected-open", curGesture === "open");
  $("btn-gesture-close").classList.toggle("selected-close", curGesture === "close");
  $("btn-gesture-open").disabled = !!myLock.locked;
  $("btn-gesture-close").disabled = !!myLock.locked;

  const extraBox = $("airlock-extra-checks");
  if (me.role === "android" && Array.isArray(me.secretWords)) {
    const done = me.secretWords.filter((_, i) => notes.words[i]).length;
    extraBox.innerHTML = `<div class="card-soft" style="font-size:13px;">🤖 Секретные слова: <b>${done}/${me.secretWords.length}</b> ${done >= me.secretWords.length ? "✅ Выполнено!" : "(отметь в «Служебном модуле»)"}</div>`;
  } else if (me.role === "marauder") {
    const done = (notes.lures || []).filter(Boolean).length;
    extraBox.innerHTML = `<div class="card-soft" style="font-size:13px;">💰 Выманено предметов: <b>${done}/2</b> ${done >= 2 ? "✅ Цель достигнута!" : "(отметь в «Служебном модуле»)"}</div>`;
  } else {
    extraBox.innerHTML = "";
  }

  const lockBtn = $("btn-lock-gesture");
  if (myLock.locked) {
    lockBtn.textContent = bothLocked ? "✅ Шлюз сработал" : "⏳ Ждём решение напарника…";
    lockBtn.disabled = true;
  } else {
    lockBtn.textContent = "🔒 Зафиксировать выбор";
    lockBtn.disabled = !state.localDraftGesture;
  }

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
      updateRoomField("airlock", {
        boy: { gesture: null, locked: false, extraOk: false, extraNote: "" },
        girl: { gesture: null, locked: false, extraOk: false, extraNote: "" }
      });
    });
  } else {
    verdictEl.classList.add("hidden");
  }
}

function evaluateVerdict(data) {
  const bP = data.scenario.players.boy;
  const gP = data.scenario.players.girl;
  const bR = ROLES[bP.role] || ROLES.survivor;
  const gR = ROLES[gP.role] || ROLES.survivor;
  const bA = data.airlock.boy;
  const gA = data.airlock.girl;

  function checkPlayerWin(roleKey, roleObj, myA, oppRoleKey, oppRoleObj, oppA) {
    const myG = myA.gesture, oppG = oppA.gesture;
    if (roleKey === "psych") {
      return { win: oppG === "close", reason: oppG === "close" ? "Напарник показал ✊ — Псих добился своего!" : "Напарник показал ✋ — провокация не сработала." };
    }
    if (oppRoleKey === "psych" && myG === "close") {
      return { win: false, reason: "Попался на провокацию Психа, показав ✊." };
    }
    if (roleKey === "android") {
      const ok = oppG === "open" && !!myA.extraOk;
      return { win: ok, reason: ok ? "Произнёс 5 слов и проник в шлюз (✋)!" : (oppG !== "open" ? "Напарник заблокировал шлюз (✊)." : "Не выполнены все 5 секретных слов.") };
    }
    if (roleKey === "marauder") {
      const ok = !!myA.extraOk && (oppG === "open" || myG === "close");
      return { win: ok, reason: ok ? "Выманил 2/2 предметов и забрал своё!" : "Не успел закрыть 2/2 попытки выманивания." };
    }
    if (roleKey === "saboteur") {
      const ok = myG === "close" && oppG === "open";
      return { win: ok, reason: ok ? "Сорвал спасение (✊ против ✋)!" : "Диверсия не удалась." };
    }
    if (roleKey === "infected") {
      const ok = oppG === "open";
      return { win: ok, reason: ok ? "Попал внутрь бункера — заражение распространилось!" : "Заслонка закрыта (✊), угроза остановлена." };
    }
    if (roleKey === "panicker") {
      const ok = myG === "close" || oppG === "close";
      return { win: ok, reason: ok ? "Шлюз не открылся полностью — паника оправдалась." : "Все мирно открыли шлюз." };
    }
    if (roleKey === "pranker") {
      const ok = myG !== oppG;
      return { win: ok, reason: ok ? "Жесты разошлись — пранк удался!" : "Оба показали одинаковый жест." };
    }
    if (roleKey === "evasive") {
      const ok = myG === "open" && oppG === "open";
      return { win: ok, reason: ok ? "Удалось проскользнуть без лишних вопросов." : "Шлюз закрыт (если роль не угадана — можно засчитать победу вручную)." };
    }
    if (oppRoleObj.side === "enemy") {
      const ok = myG === "close";
      return { win: ok, reason: ok ? `Вовремя раскусил врага (${oppRoleObj.name}) и закрыл шлюз ✊!` : `Пустил врага (${oppRoleObj.name}) внутрь ✋.` };
    }
    const ok = myG === "open" && oppG === "open";
    return { win: ok, reason: ok ? "Оба мирных доверились друг другу (✋+✋) и спаслись!" : "Мирного оставили снаружи — шлюз закрыт зря." };
  }

  const bRes = checkPlayerWin(bP.role, bR, bA, gP.role, gR, gA);
  const gRes = checkPlayerWin(gP.role, gR, gA, bP.role, bR, bA);

  let headline = "Ничья — буря поглотила шлюз";
  if (bRes.win && gRes.win) headline = "🎉 Общая победа!";
  else if (bRes.win) headline = `🏆 Победил Парень (${bR.name})!`;
  else if (gRes.win) headline = `🏆 Победила Девушка (${gR.name})!`;

  const wolfNote = (bR.side === "enemy" && gR.side === "enemy")
    ? `<div style="margin-bottom:8px;color:var(--accent-2);font-weight:800;">🐺 Сработало правило «Враг врагу волк»: оба оказались врагами!</div>` : "";

  const detailsHtml = `
    ${wolfNote}
    <div style="margin-bottom:6px;"><b>👦 Парень — ${bR.emoji} ${bR.name} (${bA.gesture === "open" ? "✋" : "✊"}):</b> ${bRes.win ? "✅ Победа." : "❌ Поражение."} ${escapeHtml(bRes.reason)}</div>
    <div><b>👧 Девушка — ${gR.emoji} ${gR.name} (${gA.gesture === "open" ? "✋" : "✊"}):</b> ${gRes.win ? "✅ Победа." : "❌ Поражение."} ${escapeHtml(gRes.reason)}</div>
  `;
  return { headline, detailsHtml };
}

/* ======================== БАЗА ПРАВИЛ ======================== */
function renderBaseStatic() {
  const catHead = $("base-catastrophes-list")?.previousElementSibling?.querySelector(".kicker");
  if (catHead) catHead.textContent = `Список катастроф (${CATASTROPHES_30.length})`;

  $("base-rules-box").innerHTML = `
    <div class="kicker">Краткая памятка • Шлюз №9 (v5.1)</div>
    <h2 style="font-size:26px;margin:2px 0 6px;">Как проходит партия</h2>
    <ul style="margin:0;padding-left:18px;font-size:13.5px;display:flex;flex-direction:column;gap:5px;">
      <li><b>4 раунда:</b> открывайте по 1 карте за раунд (максимум 4 из 5), обсуждайте катастрофу и проверяйте напарника.</li>
      <li><b>🚨 ЧП (1 раз за игру):</b> кнопка в «Шлюзе» открывается после 2-го раунда и выдаёт особые условия на 3-й и 4-й раунды.</li>
      <li><b>👁️ Гермозатвор:</b> накрывает экран сургучной печатью — одинаково для всех 13 ролей.</li>
      <li><b>Финал (✋ / ✊):</b> тайный выбор на вкладке «Шлюз». При двух врагах действует <b>«Враг врагу волк»</b>, а <b>Псих</b> побеждает против любой роли, показавшей ✊.</li>
    </ul>
  `;

  $("base-roles-list").innerHTML = Object.values(ROLES).map((r) => `
    <div class="card-soft">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
        <b>${r.emoji} ${r.name}</b><span class="kicker">${r.sideLabel}</span>
      </div>
      <div style="font-size:13px;margin-top:4px;">${escapeHtml(r.rules)}</div>
    </div>
  `).join("");
}

/* ======================== КОМНАТЫ И ДЕМО ======================== */
function openGameScreen() {
  $("screen-lobby").classList.add("hidden");
  $("screen-game").classList.remove("hidden");
  $("dossier-module-details").open = false;
  state.localDraftGesture = null;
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
    { label: "💀 Скелет-Андроид", bio: "friendly winter skeleton mechanic in a red Nordic reindeer sweater and green elf hat", role: "android" },
    { label: "🦊 Лиса-Мародёр", bio: "cute anthropomorphic red fox woman standing on two legs in a warm beige coat and striped scarf", role: "marauder" },
    { label: "🐧 Пингвин-Журналист", bio: "cozy anthropomorphic penguin plumber in a knitted beanie, striped scarf and overalls", role: "journalist" },
    { label: "🧛 Вампирша-Псих", bio: "cute little winter female vampire in a dark fur-trimmed winter coat and red scarf", role: "psych" },
    { label: "👻 Призрак-Детектив", bio: "sweet floating little winter ghost wearing a knitted winter beanie and striped scarf", role: "detective" }
  ];
  $("ws-role").innerHTML = Object.entries(ROLES).map(([k, r]) => `<option value="${k}">${r.emoji} ${r.name}</option>`).join("");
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

  $("demo-btn-boy").addEventListener("click", () => { state.mySlot = "boy"; state.localDraftGesture = null; $("dossier-module-details").open = false; renderGame(); });
  $("demo-btn-girl").addEventListener("click", () => { state.mySlot = "girl"; state.localDraftGesture = null; $("dossier-module-details").open = false; renderGame(); });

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
    else if (me.role === "marauder") extraOk = (notes.lures || []).filter(Boolean).length >= 2;

    updateRoomField(`airlock/${state.mySlot}`, { gesture: state.localDraftGesture, locked: true, extraOk, extraNote: notes.text || "" });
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
