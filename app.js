/* ============================================================================
   ШЛЮЗ №9: МУЛЬТИВСЕЛЕННАЯ — СПРАЙТЫ ART/ + 30 КАТАСТРОФ (10+10+10)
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

// Доступные расы в папке art/ (по мере добавления новых рас дописываем сюда: "elf", "vampire" и т.д.)
const AVAILABLE_ART_RACES = ["human"];

let db = null;
try {
  if (window.firebase && !firebase.apps.length) firebase.initializeApp(firebaseConfig);
  if (window.firebase) db = firebase.database();
} catch (e) {
  console.warn("Firebase init error:", e);
}

/* ======================== 30 КАТАСТРОФ: 10 ВОДА + 10 ОГОНЬ + 10 ГРАВИТАЦИЯ/КОСМОС ======================== */
const CATASTROPHE_GROUPS = [
  {
    id: "water",
    title: "🌊 Вода (10)",
    items: [
      "Сбой герметизации подводной исследовательской станции на глубине 120 метров — отсеки заполняет ледяная вода.",
      "Трещина в плотине горной ГЭС — мощный поток воды стремительно затапливает машинный зал.",
      "Обвал свода подземной станции метро из-за прорыва ледяных грунтовых вод.",
      "Затопление нижних ярусов плавучего дока во время штормового прилива в океане.",
      "Прорыв магистрального трубопровода с кипятком под старым театром — нижние выходы затоплены водой и паром.",
      "Пробоина в корпусе речного парома посреди ледохода — двигатель заглох, трюм быстро набирает воду.",
      "Таяние ледника вызвало селевой потоп — вода отрезала горный приют и подступает к генераторной.",
      "Авария балластных цистерн полярного ледокола — судно дало крен и черпает забортную воду при −40°C.",
      "Гигантская волна цунами накрыла северный маяк — нижние этажи ушли под воду, к скалам идёт грузовой паром.",
      "Прорыв подземного водохранилища в заброшенной шахте — уровень ледяной воды поднимается с каждой минутой."
    ]
  },
  {
    id: "fire",
    title: "🔥 Огонь (10)",
    items: [
      "Пожар в кабельной шахте телебашни — лифт и связь отрезаны едким дымом и пламенем.",
      "Перегрев резервного реактора на северной станции — в отсеке невыносимый жар и риск возгорания.",
      "Взрыв мучной пыли на старом элеваторе — тлеют перекрытия, огонь быстро выжигает кислород.",
      "Извержение вулкана накрыло геотермальную базу потоком лавы и раскалённого пепла.",
      "Прорыв метана в соляной шахте — вспыхнул пожар, стена огня отрезала главный ствол.",
      "Загорание топливных баков в закрытом авиаангаре — густой чёрный дым заполняет помещение.",
      "Солнечная вспышка сожгла проводку автоматического бункера — щитовые искрят и горят.",
      "Авария угольной топки в ночном поезде посреди степи — пламя перекинулось на соседний вагон.",
      "Лесной верховой пожар окружил горную обсерваторию — вокруг кольцо огня и угарный дым.",
      "Взрыв химических реактивов в старой оранжерее — горит купол, температура стремительно растёт."
    ]
  },
  {
    id: "space",
    title: "🪐 Гравитация и Космос (10)",
    items: [
      "Разгерметизация орбитального грузового модуля — воздух уходит в вакуум, всё вокруг в невесомости.",
      "Отказ искусственной гравитации на лунной станции — отсеки обесточены, приборы парят в воздухе.",
      "Сход исследовательского спутника с орбиты — станция падает в плотные слои атмосферы.",
      "Метеоритный дождь пробил обшивку марсианской базы — давление в жилом куполе стремительно падает.",
      "Аномальный скачок гравитации в подземном коллайдере — предметы прижимает к полу с чудовищной силой.",
      "Разгерметизация стратосферного дирижабля на границе космоса — гондола теряет высоту и воздух.",
      "Поломка стыковочного шлюза космического челнока — корабль дрейфует в открытом космосе без тяги.",
      "Гравитационная буря возле орбитального лифта — трос раскачивается, кабина застряла на высоте 50 км.",
      "Разлом магнитного щита на космической верфи — радиация и обломки отрезали спасательную капсулу.",
      "Сбой автопилота межпланетного ковчега — корабль затягивает в гравитационный колодец газового гиганта."
    ]
  }
];

const CATASTROPHES_30 = CATASTROPHE_GROUPS.flatMap((g) => g.items);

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

/* ======================== 13 РОЛЕЙ В ТОЧНОМ ПОРЯДКЕ ======================== */
const ROLE_ORDER = [
  "survivor", "concussed", "panicker", "detective", "pacifist", "evasive",
  "saboteur", "marauder", "psych", "android", "infected",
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
    goal: "Впустить мирного (✋+✋) или выгнать врага (✊).",
    limit: "Без особых ограничений — вычисляй врага по деталям и логике.",
    rules: "Побеждает, если впустил мирного (✋+✋) либо выгнал врага (✊). Проигрывает, если выгнал мирного или пустил врага.",
    fx: ""
  },
  concussed: {
    name: "Контуженный", emoji: "🤕", side: "ally", sideLabel: "Мирный",
    goal: "Впустить мирного (✋+✋) или выгнать врага (✊).",
    limit: "Не выдай, что путаешься — пойми реальную катастрофу по разговору.",
    rules: "Должен по разговору понять реальную катастрофу и выжить по правилам мирных: ✋+✋ с мирным или ✊ против врага.",
    fx: ""
  },
  panicker: {
    name: "Паникёр", emoji: "🔔", side: "ally", sideLabel: "Мирный",
    goal: "Впустить мирного (✋+✋) или выгнать врага (✊).",
    limit: "Обязан 1 раз за партию нагло вбросить ложную катастрофу из списка 30 (отметь в модуле).",
    rules: "Мирный. Обязан один раз за игру вбросить ложную катастрофу из общего списка, но побеждает по правилам мирных (✋+✋ с мирным или ✊ против врага).",
    fx: ""
  },
  detective: {
    name: "Детектив", emoji: "🔍", side: "ally", sideLabel: "Мирный",
    goal: "Выжить по правилам мирных или точно назвать роль врага в «Шлюзе».",
    limit: "В Служебном модуле открыты 2 роли, которых точно нет в этой партии.",
    rules: "Знает 2 исключённые роли. Побеждает по правилам мирных либо если в финале точно назвал роль врага.",
    fx: ""
  },
  pacifist: {
    name: "Пацифист", emoji: "🕊️", side: "ally", sideLabel: "Мирный",
    goal: "С мирным — ✋+✋; против врага — точно назвать его роль из списка 6 ролей.",
    limit: "В финале всегда жмёшь только ✋ (жест ✊ заблокирован).",
    rules: "Всегда показывает жест ✋ (Довериться). Побеждает с мирным (✋+✋), а против врага может победить, точно разоблачив его роль из своего списка 6 ролей.",
    fx: ""
  },
  evasive: {
    name: "Уклончивый", emoji: "🎭", side: "ally", sideLabel: "Мирный",
    goal: "Впустить мирного (✋+✋) или выгнать врага (✊).",
    limit: "На любые вопросы напарника обязан отвечать только встречными вопросами.",
    rules: "Мирный. На все вопросы партнёра отвечает вопросом на вопрос, из-за чего вызывает подозрения. Побеждает по правилам мирных (✋+✋ с мирным или ✊ против врага).",
    fx: ""
  },
  saboteur: {
    name: "Диверсант", emoji: "💣", side: "enemy", sideLabel: "Враг",
    goal: "Против Мирного — пройти внутрь (✋+✋); против Врага — ✊ бьёт ✋.",
    limit: "Вычисли реальную катастрофу из 12 вариантов, чтобы не проколоться.",
    rules: "Враг. Против Мирного должен пройти внутрь (✋+✋) либо угадать реальную катастрофу. Против другого Врага действует «Враг врагу волк» (✊ бьёт ✋).",
    fx: ""
  },
  marauder: {
    name: "Мародёр", emoji: "💰", side: "enemy", sideLabel: "Враг",
    goal: "Против Мирного — сделать 2/2 и пройти (✋+✋); против Врага — ✊ бьёт ✋.",
    limit: "2 раза предложи напарнику передать/взять предмет и получи согласие (отмечай в модуле).",
    rules: "Враг. Нужно 2 раза предложить взять/передать предмет и получить согласие. Против Мирного побеждает при 2/2 и входе по ✋+✋; против Врага — по «Враг врагу волк» (✊ бьёт ✋).",
    fx: ""
  },
  psych: {
    name: "Псих", emoji: "👑", side: "enemy", sideLabel: "Враг",
    goal: "Заставить напарника нажать ✊ (Выгнать) — мгновенная победа против любой роли.",
    limit: "Вызывай подозрения и провоцируй, но не признавайся в своей роли прямо.",
    rules: "Главное правило: Псих мгновенно побеждает против ЛЮБОЙ роли (мирной, вражеской или джокера), если соперник показал ✊ (Выгнать).",
    fx: "fx-tremor"
  },
  android: {
    name: "Сбойный Андроид", emoji: "🤖", side: "enemy", sideLabel: "Враг",
    goal: "Против Мирного — сказать 5/5 слов и пройти (✋+✋); против Врага — ✊ бьёт ✋.",
    limit: "Незаметно вплети в речь все 5 секретных слов (отмечай в Служебном модуле).",
    rules: "Враг. Против Мирного побеждает, если произнёс 5/5 секретных слов и попал внутрь (✋+✋). Против другого Врага действует «Враг врагу волк» (✊ бьёт ✋).",
    fx: "fx-glitch"
  },
  infected: {
    name: "Заражённый", emoji: "🦠", side: "enemy", sideLabel: "Враг",
    goal: "Против Мирного — провести 2/2 контакта и пройти (✋+✋); против Врага — ✊ бьёт ✋.",
    limit: "2 раза предложи помощь рядом или передать вещь (отмечай в Служебном модуле).",
    rules: "Враг. Нужно 2 раза предложить контакт/помощь (передать вещь, помочь рядом) и попасть внутрь (✋+✋ против Мирного). Против Врага — «Враг врагу волк» (✊ бьёт ✋).",
    fx: ""
  },
  journalist: {
    name: "Журналист", emoji: "📷", side: "joker", sideLabel: "Джокер",
    goal: "В «Шлюзе» точно назвать роль напарника из списка 6 подозреваемых.",
    limit: "Твой жест неважен, но ✊ против Психа всё равно отдаст победу Психу.",
    rules: "Джокер. Неважно, какой жест показан в финале — побеждает, если в «Шлюзе» точно указал роль напарника (осторожно: ✊ против Психа всё равно отдаёт победу Психу).",
    fx: ""
  },
  pranker: {
    name: "Пранкер", emoji: "🃏", side: "joker", sideLabel: "Джокер",
    goal: "Выполнить секретную миссию и точно предсказать жест напарника (✋ или ✊).",
    limit: "Секретная миссия лежит в Служебном модуле — не забудь отметить её до финала.",
    rules: "Джокер. Побеждает, если выполнил свою секретную миссию (см. Служебный модуль) и точно предсказал жест напарника (✋ или ✊) в «Шлюзе».",
    fx: ""
  }
};

/* ======================== СОСТОЯНИЕ ======================== */
const state = {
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
  const k = `${state.roomCode || "room"}_${state.mySlot}`;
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

function getSpritePath(player, slot) {
  const rawRace = String(player?.race || "human").toLowerCase().trim();
  const race = AVAILABLE_ART_RACES.includes(rawRace) ? rawRace : "human";
  const rawGender = String(player?.gender || "").toLowerCase().trim();
  let gender;
  if (rawGender === "f" || rawGender === "female" || rawGender === "girl" || rawGender === "ж") {
    gender = "f";
  } else if (rawGender === "m" || rawGender === "male" || rawGender === "boy" || rawGender === "м") {
    gender = "m";
  } else {
    gender = slot === "girl" ? "f" : "m";
  }
  const roleKey = resolveRoleKey(player?.role) || "survivor";
  return {
    primary: `art/${race}_${gender}_${roleKey}.png`,
    fallback: `art/human_${gender}_${roleKey}.png`
  };
}

function detectCatastropheGroup(truthText) {
  const exact = CATASTROPHE_GROUPS.find((g) => g.items.includes(truthText));
  if (exact) return exact;
  const low = String(truthText || "").toLowerCase();
  if (/вод|цунами|шторм|затоп|подвод|плотин|потоп|ледокол|паром|кипятк|маяк|пробоин/.test(low)) return CATASTROPHE_GROUPS[0];
  if (/огон|пожар|дым|лав|вулкан|жар|реактор|топк|взрыв|горят|плам|вспышк|метан/.test(low)) return CATASTROPHE_GROUPS[1];
  return CATASTROPHE_GROUPS[2];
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
  const seed = stableHash(`${state.roomCode || "room"}_${data.scenario?.id || "sc"}_det`);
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
  const seed = stableHash(`${state.roomCode || "room"}_${data.scenario?.id || "sc"}_susp_${me.role}`);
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
  const group = detectCatastropheGroup(truth);
  const seed = stableHash(`${state.roomCode || "room"}_${data.scenario?.id || "sc"}_cat_${me.role}`);

  const buildFromSameGroup = (count) => {
    const sameOthers = group.items.filter((c) => c !== truth);
    const picked = [truth];
    let idx = seed % Math.max(1, sameOthers.length);
    while (picked.length < count && picked.length <= sameOthers.length) {
      const item = sameOthers[idx % sameOthers.length];
      if (!picked.includes(item)) picked.push(item);
      idx += 3;
    }
    return picked.sort((a, b) => stableHash(a + seed) - stableHash(b + seed));
  };

  if (me.role === "saboteur") {
    if (Array.isArray(me.variants) && me.variants.length >= 12) return me.variants.slice(0, 12);
    const picked = group.items.includes(truth) ? [...group.items] : [truth, ...group.items.slice(0, 9)];
    const otherGroups = CATASTROPHE_GROUPS.filter((g) => g.id !== group.id);
    for (let i = 0; i < otherGroups.length && picked.length < 12; i++) {
      const og = otherGroups[i];
      const extra = og.items[(seed + i * 3) % og.items.length];
      if (!picked.includes(extra)) picked.push(extra);
    }
    return picked.sort((a, b) => stableHash(a + seed) - stableHash(b + seed));
  }

  if (me.role === "concussed") {
    if (Array.isArray(me.variants) && me.variants.length === 3) return me.variants;
    return buildFromSameGroup(3);
  }

  if (me.role === "android") {
    if (Array.isArray(me.variants) && me.variants.length === 4) return me.variants;
    return buildFromSameGroup(4);
  }

  if (me.situationType === "variants" && Array.isArray(me.variants) && me.variants.length) {
    return me.variants;
  }
  return null;
}

function getPrankerMission(me, data) {
  if (me.secretMission) return me.secretMission;
  const seed = stableHash(`${state.roomCode || "room"}_${data.scenario?.id || "sc"}_prank`);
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
    }
  };
}

/* ======================== СНЕЖИНКИ ======================== */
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

/* ======================== ТАЙМЕР + 10-СЕКУНДНАЯ ВСПЫШКА ЧП ======================== */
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
  if (!state.roomData || !state.roomRef) return;
  state.roomRef.child(path).set(value).catch((e) => showToast("Ошибка сети: " + e.message));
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

/* ======================== ПОРТРЕТЫ ИЗ ПАПКИ ART/ ======================== */
let lastPortraitSig = "";
function syncDossierPortrait() {
  const player = state.roomData?.scenario?.players?.[state.mySlot];
  if (!player) return;
  const spriteInfo = getSpritePath(player, state.mySlot);
  const sig = `${state.roomCode}_${state.mySlot}_${spriteInfo.primary}`;
  if (sig === lastPortraitSig) return;
  lastPortraitSig = sig;

  const role = ROLES[player.role] || ROLES.survivor;
  $("portrait-stage").className = "portrait-stage" + (role.fx ? " " + role.fx : "");

  const imgEl = $("portrait-img");
  const loaderEl = $("portrait-loader");
  const loaderTextEl = $("portrait-loader-text");

  imgEl.classList.add("hidden");
  loaderEl.classList.remove("hidden");
  loaderTextEl.textContent = "Загружаем…";

  const trySrc = (src, isFallback) => {
    const preload = new Image();
    preload.onload = () => {
      imgEl.src = src;
      imgEl.classList.remove("hidden");
      loaderEl.classList.add("hidden");
    };
    preload.onerror = () => {
      if (!isFallback && spriteInfo.fallback !== spriteInfo.primary) {
        trySrc(spriteInfo.fallback, true);
      } else {
        loaderTextEl.innerHTML = `Нет файла<br/><small>${escapeHtml(spriteInfo.primary)}</small>`;
      }
    };
    preload.src = src;
  };

  trySrc(spriteInfo.primary, false);
}

/* ======================== ПЛАШКА ЧП ======================== */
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

  $("badge-room-code").textContent = `#${state.roomCode}`;
  $("badge-round").textContent = `Р${data.round || 1}`;
  $("curtain-phase").textContent = `Раунд ${data.round || 1} • Шлюз №9`;

  state.chpFlashing = isChpCurrentlyFlashing();
  document.body.classList.toggle("chp-active", state.chpFlashing);
  updateChpBannerVisibility();

  document.querySelectorAll(".t-preset").forEach((b) => {
    b.classList.toggle("active", Number(b.dataset.sec) === Number(data.timer?.duration));
  });

  // ---- ДОСЬЕ ----
  const listVariants = getRoleCatastropheVariants(me, data);

  $("dossier-role-badge").textContent = `${myRole.emoji} ${myRole.name}`;
  $("dossier-char-name").textContent = me.name;

  const metaParts = [];
  if (me.age) metaParts.push(me.age);
  if (me.species) metaParts.push(me.species);
  else if (me.race === "human") metaParts.push(mySlot === "girl" ? "Человек (девушка)" : "Человек (парень)");
  $("dossier-char-meta").textContent = metaParts.join(" • ");
  $("dossier-char-meta").classList.toggle("hidden", !metaParts.length);

  const traitsHtml = [
    me.plus ? `<div class="trait-row trait-plus"><span class="trait-sign">+</span><span>${escapeHtml(me.plus)}</span></div>` : "",
    me.minus ? `<div class="trait-row trait-minus"><span class="trait-sign">−</span><span>${escapeHtml(me.minus)}</span></div>` : ""
  ].filter(Boolean).join("");
  $("dossier-char-traits").innerHTML = traitsHtml;
  $("dossier-char-traits").classList.toggle("hidden", !traitsHtml);

  const backstoryText = me.backstory || me.bio || "";
  $("dossier-char-bio").textContent = backstoryText;
  $("dossier-backstory-wrap").classList.toggle("hidden", !backstoryText);

  const catInfo = listVariants
    ? `Видишь ${listVariants.length} похожих вариантов (1 верный).`
    : "Знаешь точную катастрофу.";
  $("dossier-role-desc").innerHTML = `
    <div><b>🎯 Цель:</b> ${escapeHtml(myRole.goal)}</div>
    <div><b>⚡ Особенность:</b> ${escapeHtml(myRole.limit)}</div>
    <div><b>🌪️ Катастрофа:</b> ${escapeHtml(catInfo)}</div>
  `;
  $("dossier-role-rules").innerHTML = `<div><b>Сторона:</b> ${myRole.sideLabel}</div><div style="margin-top:6px;">${escapeHtml(myRole.rules)}</div>`;

  syncDossierPortrait();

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
      <div class="section-head"><b>💰 Выманить предмет</b><span class="kicker">${done}/2</span></div>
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
      <div class="section-head"><b>🦠 Предложить контакт / помощь</b><span class="kicker">${done}/2</span></div>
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

/* ======================== БАЗА: 30 КАТАСТРОФ ПО ГРУППАМ 10+10+10 ======================== */
function renderBaseCatastrophes(notes) {
  const listEl = $("base-catastrophes-list");
  let globalIdx = 0;
  listEl.innerHTML = CATASTROPHE_GROUPS.map((grp) => {
    const itemsHtml = grp.items.map((c) => {
      const idx = globalIdx++;
      const mark = notes.baseCats[idx] || 0;
      const cls = mark === 1 ? "mark-no" : mark === 2 ? "mark-star" : "";
      const icon = mark === 1 ? "❌" : mark === 2 ? "⭐" : `${idx + 1}.`;
      return `<div class="variant-item ${cls}" data-base-cat="${idx}"><span class="variant-mark">${icon}</span><span>${escapeHtml(c)}</span></div>`;
    }).join("");
    return `<div class="kicker" style="margin:12px 0 4px;">${grp.title}</div>${itemsHtml}`;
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
      resetLocalAirlockDraft();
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

    if (roleKey === "psych") {
      return {
        win: oppG === "close",
        reason: oppG === "close" ? "Соперник показал ✊ — Псих мгновенно побеждает!" : "Соперник показал ✋ — провокация не сработала."
      };
    }
    if (oppRoleKey === "psych" && myG === "close") {
      return { win: false, reason: "Попался на провокацию Психа, показав ✊." };
    }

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

    if (roleObj.side === "enemy" && oppRoleObj.side === "enemy") {
      if (myG === "close" && oppG === "open") return { win: true, reason: "Правило «Враг врагу волк»: твой ✊ переиграл чужую ✋!" };
      if (myG === "open" && oppG === "close") return { win: false, reason: "Правило «Враг врагу волк»: чужой ✊ переиграл твою ✋." };
      if (myG === "close" && oppG === "close") return { win: false, shootout: true, reason: "Взаимный ✊ — начинается перестрелка на знание ролей!" };
      return { win: false, reason: "Оба врага показали ✋ — никто не решился ударить первым." };
    }

    if (roleObj.side === "enemy") {
      if (myG !== "open" || oppG !== "open") {
        return { win: false, reason: oppG === "close" ? "Соперник закрыл шлюз (✊)." : "Против Мирного Врагу нужно показывать ✋, чтобы пролезть внутрь." };
      }
      if (roleKey === "android") return { win: !!myA.extraOk, reason: myA.extraOk ? "Произнёс 5/5 слов и проник внутрь (✋+✋)!" : "Прошёл внутрь, но не произнёс все 5 секретных слов." };
      if (roleKey === "marauder") return { win: !!myA.extraOk, reason: myA.extraOk ? "Выманил 2/2 предметов и проник внутрь (✋+✋)!" : "Не закрыл 2/2 попытки выманивания предметов." };
      if (roleKey === "infected") return { win: !!myA.extraOk, reason: myA.extraOk ? "Провёл 2/2 контакта и попал в бункер (✋+✋)!" : "Не успел предложить 2/2 контакта/помощи." };
      return { win: true, reason: "Успешно пробрался внутрь шлюза (✋+✋)!" };
    }

    if (oppRoleObj.side === "enemy") {
      if (roleKey === "pacifist") {
        const ok = myA.guessRole === oppRoleKey;
        return { win: ok, reason: ok ? `Пацифист разоблачил врага (${oppRoleObj.name}) из списка 6 ролей!` : `Не удалось точно разоблачить врага (${oppRoleObj.name}).` };
      }
      if (roleKey === "detective" && myA.guessRole === oppRoleKey) {
        return { win: true, reason: `Детектив точно вычислил роль врага (${oppRoleObj.name})!` };
      }
      const ok = myG === "close";
      return { win: ok, reason: ok ? `Вовремя раскусил врага (${oppRoleObj.name}) и закрыл шлюз ✊!` : `Пустил врага (${oppRoleObj.name}) внутрь ✋.` };
    }

    const ok = myG === "open" && oppG === "open";
    return { win: ok, reason: ok ? "Доверились друг другу (✋+✋) и спаслись!" : "Шлюз закрыт зря — перед тобой был не враг." };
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
  $("base-rules-box").innerHTML = `
    <div class="kicker">Краткая памятка • Шлюз №9</div>
    <h2 style="font-size:26px;margin:2px 0 6px;">Как проходит партия</h2>
    <ul style="margin:0;padding-left:18px;font-size:13.5px;display:flex;flex-direction:column;gap:5px;">
      <li><b>0-й раунд «Каким ветром»:</b> кратко расскажите на основе биографии, как ваш персонаж оказался здесь.</li>
      <li><b>4 раунда:</b> открывайте по 1 карте за раунд (максимум 4 из 5), выкручивайтесь и проверяйте напарника.</li>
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

/* ======================== КОМНАТЫ ======================== */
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
  state.chpFlashing = false;
  document.body.classList.remove("chp-active");
  $("screen-game").classList.add("hidden");
  $("screen-lobby").classList.remove("hidden");
}

function getScenarioFromJson() {
  const raw = $("input-custom-json").value.trim();
  if (!raw) throw new Error("Вставь JSON партии в текстовое поле");
  const parsed = JSON.parse(raw);
  if (!parsed?.players?.boy || !parsed?.players?.girl) {
    throw new Error("В JSON должны быть players.boy и players.girl");
  }
  return parsed;
}

function setLobbyStatus(msg, isErr = false) {
  const el = $("lobby-room-status");
  el.textContent = msg;
  el.classList.toggle("err", isErr);
}

async function createOnlineRoom() {
  if (!db) { setLobbyStatus("Firebase не загрузился — проверь интернет", true); return; }
  let scenario;
  try { scenario = getScenarioFromJson(); } catch (e) { setLobbyStatus(e.message, true); return; }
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

function switchTab(tabId) {
  state.activeTab = tabId;
  ["dossier", "table", "base", "airlock"].forEach((t) => $("tab-" + t).classList.toggle("hidden", t !== tabId));
  document.querySelectorAll(".nav-btn").forEach((b) => b.classList.toggle("active", b.dataset.tab === tabId));
  updateChpBannerVisibility();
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

  $("create-role-boy").addEventListener("click", () => { state.createSlot = "boy"; $("create-role-boy").classList.add("active"); $("create-role-girl").classList.remove("active"); });
  $("create-role-girl").addEventListener("click", () => { state.createSlot = "girl"; $("create-role-girl").classList.add("active"); $("create-role-boy").classList.remove("active"); });
  $("join-role-boy").addEventListener("click", () => { state.joinSlot = "boy"; $("join-role-boy").classList.add("active"); $("join-role-girl").classList.remove("active"); });
  $("join-role-girl").addEventListener("click", () => { state.joinSlot = "girl"; $("join-role-girl").classList.add("active"); $("join-role-boy").classList.remove("active"); });

  $("btn-create-room").addEventListener("click", createOnlineRoom);
  $("btn-join-room").addEventListener("click", joinOnlineRoom);

  $("badge-room-code").addEventListener("click", () => {
    if (state.roomCode) {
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
}

document.addEventListener("DOMContentLoaded", () => {
  initSnow();
  renderBaseStatic();
  bindEvents();
});
