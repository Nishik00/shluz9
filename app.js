/* ============================================================================
   ШЛЮЗ №9: МУЛЬТИВСЕЛЕННАЯ (v5.1) — ЛОГИКА, FIREBASE-КОМНАТЫ И ИИ-ПОРТРЕТЫ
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
  if (window.firebase && !firebase.apps.length) {
    firebase.initializeApp(firebaseConfig);
  }
  if (window.firebase) {
    db = firebase.database();
  }
} catch (e) {
  console.warn("Firebase init error:", e);
}

/* ======================== 7 ТЕМ ОФОРМЛЕНИЯ ======================== */
const THEMES = [
  { id: "postcard", name: "🕯️ Открытка", sub: "Свеча и лайнер", colors: ["#f6efe2", "#2d5a3c", "#9b2f2f"] },
  { id: "bunker", name: "🛡️ Бункер-9", sub: "Тёмный терминал", colors: ["#0d131a", "#18b58a", "#d94c4c"] },
  { id: "amber", name: "📟 Ретро-Амбер", sub: "Старый монитор", colors: ["#151008", "#f59e0b", "#e0523d"] },
  { id: "classified", name: "📁 Сов. Секретно", sub: "Архивная папка", colors: ["#e8e0cf", "#3d5a45", "#9c2525"] },
  { id: "noir", name: "🥂 Нуар и Золото", sub: "Вечерний шик", colors: ["#0e0e11", "#d4af37", "#b83232"] },
  { id: "cyber", name: "⚡ Кибер-Синт", sub: "Неон и ночь", colors: ["#110922", "#22d3ee", "#f43f8e"] },
  { id: "lab", name: "🧪 Лаборатория", sub: "Светлая база", colors: ["#f4f7fb", "#0f766e", "#dc2626"] }
];

/* ======================== 13 РОЛЕЙ (v5.1) ======================== */
const ROLES = {
  survivor: {
    name: "Выживший",
    emoji: "🏮",
    side: "ally",
    sideLabel: "Мирный",
    short: "Знает точную катастрофу. Хочет выжить вместе с мирным или не пустить врага.",
    rules: "Побеждает, если впустил мирного (✋+✋) либо выгнал врага (✊). Проигрывает, если выгнал мирного или пустил врага.",
    prompt: "carrying a warm glowing vintage brass storm lantern and cozy winter satchel",
    fx: ""
  },
  detective: {
    name: "Детектив",
    emoji: "🔍",
    side: "ally",
    sideLabel: "Мирный",
    short: "Знает точную катастрофу и вычисляет скрытую роль напарника.",
    rules: "Побеждает по общим правилам мирных либо если в финале точно назвал роль врага.",
    prompt: "holding a classic brass magnifying glass up near face and wearing a tiny tweed winter cap",
    fx: ""
  },
  journalist: {
    name: "Журналист",
    emoji: "📷",
    side: "ally",
    sideLabel: "Мирный",
    short: "Собирает факты и улики. Не боится задавать неудобные вопросы.",
    rules: "Побеждает, если выжил с мирным (✋+✋) или разоблачил врага (✊), открыв минимум 3 карты на столе.",
    prompt: "wearing a small vintage film camera on a strap around neck and holding a tiny paper notebook and pencil",
    fx: ""
  },
  pacifist: {
    name: "Пацифист",
    emoji: "🕊️",
    side: "ally",
    sideLabel: "Мирный",
    short: "Всегда за сотрудничество. Имеет список из 6 возможных ролей напарника.",
    rules: "Побеждает при ✋+✋ с мирным. Если напарник оказался врагом или показал ✊ — Пацифист всё равно может вырвать победу, угадав роль напарника из своего списка 6 ролей.",
    prompt: "holding a delicate green olive branch with a tiny white paper origami dove perched on hand",
    fx: ""
  },
  concussed: {
    name: "Контуженный",
    emoji: "🤕",
    side: "ally",
    sideLabel: "Мирный",
    short: "Мирный, но видит 4 варианта катастрофы вместо точной — память сбита.",
    rules: "Должен по разговору понять реальную угрозу и выжить: побеждает при ✋+✋ с мирным или поймав врага жестом ✊.",
    prompt: "wearing a white gauze bandage wrapped around head with two tiny hand-drawn golden dizzy stars floating above",
    fx: ""
  },
  panicker: {
    name: "Паникёр",
    emoji: "🔔",
    side: "neutral",
    sideLabel: "Особый",
    short: "Ожидает худшего и готов первым ударить по кнопке 🚨 ЧП.",
    rules: "Побеждает, если в финале хотя бы один игрок показал ✊ (шлюз не открылся полностью), кроме случая против Психа.",
    prompt: "holding a small red vintage hand alarm bell ringing with tiny ink motion lines, startled wide eyes",
    fx: ""
  },
  pranker: {
    name: "Пранкер",
    emoji: "🃏",
    side: "neutral",
    sideLabel: "Трикстер",
    short: "Блефует, шутит и провоцирует напарника на неверный шаг.",
    rules: "Побеждает, если его финальный жест отличается от жеста напарника (✋ против ✊ или ✊ против ✋).",
    prompt: "wearing a whimsical miniature colorful winter jester hat with tiny brass bells",
    fx: ""
  },
  evasive: {
    name: "Уклончивый",
    emoji: "🎭",
    side: "neutral",
    sideLabel: "Трикстер",
    short: "Уходит от прямых ответов и прячет истинные намерения.",
    rules: "Побеждает, если выжил при ✋+✋ ИЛИ если напарник после финала не смог назвать его роль.",
    prompt: "holding a delicate vintage masquerade eye mask with tiny drawn ink question marks nearby",
    fx: ""
  },
  android: {
    name: "Сбойный Андроид",
    emoji: "🤖",
    side: "enemy",
    sideLabel: "Враг",
    short: "Видит 4 варианта катастрофы и обязан незаметно произнести 5 секретных слов.",
    rules: "Побеждает, если произнёс все 5 секретных слов и напарник показал ✋ (впустил в шлюз). При «Враг врагу волк» выполнение 5/5 слов даёт перевес.",
    prompt: "one arm is a vintage brass steampunk mechanical prosthetic arm with tiny exposed gears and faint glowing electric sparks",
    fx: "fx-glitch"
  },
  marauder: {
    name: "Мародёр",
    emoji: "💰",
    side: "enemy",
    sideLabel: "Враг",
    short: "Знает точную катастрофу. Цель (v5.1) — 2 раза успешно выманить нужные вещи/решения.",
    rules: "Побеждает, если совершил 2 успешные попытки выманивания и переиграл напарника (проник внутрь по ✋ или перехватил припасы по ✊).",
    prompt: "carrying a small tied burlap loot sack with peeking gold coins and winter trinkets",
    fx: ""
  },
  saboteur: {
    name: "Диверсант",
    emoji: "💣",
    side: "enemy",
    sideLabel: "Враг",
    short: "Имеет список из 12 катастроф и стремится сорвать спасение.",
    rules: "Побеждает, если в финале заблокировал шлюз (✊) против доверчивого напарника (✋) либо угадал реальную катастрофу из 12 вариантов.",
    prompt: "discreetly holding a small round dark vintage cartoon bomb with a tiny fizzing sparkler fuse",
    fx: ""
  },
  psych: {
    name: "Псих",
    emoji: "👑",
    side: "enemy",
    sideLabel: "Враг",
    short: "Хочет, чтобы его выгнали! Срабатывает против ЛЮБОЙ роли, показавшей ✊ (v5.1).",
    rules: "Главное правило v5.1: Псих мгновенно побеждает против ЛЮБОЙ роли (мирной, особой или вражеской), если напарник показал ✊ (Выгнать).",
    prompt: "wearing a crooked crumpled newspaper crown on head, tangled Christmas fairy lights wrapped around shoulders, mismatched winter boots, slightly crossed mischievous wide eyes and a wild playful grin",
    fx: "fx-tremor"
  },
  infected: {
    name: "Заражённый",
    emoji: "🦠",
    side: "enemy",
    sideLabel: "Враг",
    short: "Скрывает заражение. Любой ценой должен оказаться внутри бункера.",
    rules: "Побеждает, если напарник показал ✋ (Пустить), независимо от жеста самого Заражённого.",
    prompt: "surrounded by faint swirling soft watercolor greenish-violet frost spore mist and holding a tiny frosted glass vial",
    fx: ""
  }
};

/* ======================== ГОТОВЫЕ СЦЕНАРИИ (v5.1) ======================== */
const SCENARIOS = {
  sc1: {
    id: "sc1",
    title: "Сценарий 01: Ледяной дирижабль",
    truthCatastrophe: "Разгерметизация гондолы дирижабля на высоте 4 км во время ледяного шторма — до посадки на хребет 18 минут.",
    players: {
      boy: {
        role: "android",
        name: "Скелет-слесарь Артур",
        bio: "40 лет • Скелет в свитере с оленями • Слесарь-такелажник. Разбирается в тросах и гидравлике, но в речи проскакивают странные слова.",
        visualEn: "friendly 40-year-old winter skeleton mechanic in a red Nordic reindeer knit sweater, green elf beanie, and tool belt",
        situationType: "variants",
        variants: [
          "Обвал свода подземной станции метро из-за прорыва грунтовых вод.",
          "Разгерметизация гондолы дирижабля на высоте 4 км во время ледяного шторма.",
          "Отказ отопления на полярном ледоколе, зажатом во льдах.",
          "Утечка аммиака на заброшенной канатной дороге в горах."
        ],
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
        bio: "26 лет • Рыжая лисичка на двух ногах в тёплом пальто • Монтажник-высотник. Обаятельно выспрашивает чужие вещи и ловко оценивает добычу.",
        visualEn: "charming 26-year-old anthropomorphic red fox woman wearing a warm beige winter coat, striped knitted scarf, and winter climbing harness",
        situationType: "exact",
        exactText: "Разгерметизация гондолы дирижабля на высоте 4 км во время ледяного шторма — до посадки на хребет 18 минут. Нужны прочные крепления, инструмент и герметизация.",
        lureGoal: 2,
        lureHints: ["Попытка 1: выманить ценный инструмент или обещание отдать предмет", "Попытка 2: убедить напарника открыть нужную карту или уступить место у груза"],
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
    truthCatastrophe: "Магнитная буря вывела из строя генератор северного маяка, к скалам идёт грузовой паром — свет нужно зажечь за 15 минут.",
    players: {
      boy: {
        role: "pacifist",
        name: "Пингвин-инженер Борис",
        bio: "38 лет • Пингвин в вязаной шапке и полосатом шарфе • Электромеханик. Верит в взаимовыручку даже в самую лютую метель.",
        visualEn: "cozy 38-year-old anthropomorphic penguin engineer wearing a knit winter beanie, striped scarf, and warm wool overalls",
        situationType: "exact",
        exactText: "Магнитная буря вывела из строя генератор северного маяка, к скалам идёт грузовой паром — свет нужно зажечь за 15 минут.",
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
        bio: "112 лет • Юная на вид вампирша в старинном зимнем пальто • Хранительница журналов маяка. Обожает, когда её подозревают и выгоняют на мороз.",
        visualEn: "cute young-looking female winter vampire in a dark fur-trimmed Victorian winter coat and red scarf",
        situationType: "variants",
        variants: [
          "Магнитная буря вывела из строя генератор северного маяка, к скалам идёт паром.",
          "Лавина засыпала вход в горную обсерваторию накануне Нового года.",
          "Снегопад обесточил телеграфную станцию на перевале.",
          "Прорыв трубы кипятка в подвале старого театра."
        ],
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

/* ======================== СОСТОЯНИЕ ПРИЛОЖЕНИЯ ======================== */
const state = {
  mode: null, // 'online' | 'demo'
  roomCode: null,
  mySlot: "boy", // 'boy' | 'girl'
  createSlot: "boy",
  joinSlot: "girl",
  activeTab: "dossier",
  roomRef: null,
  roomData: null,
  localDraftGesture: null,
  soundOn: true,
  lastBeepSec: -1,
  curtainOpen: false,
  timerRaf: null,
  settings: {
    engine: localStorage.getItem("sh9_engine") || "pollinations",
    geminiKey: localStorage.getItem("sh9_gkey") || ""
  },
  // Локальные отметки (варианты, секретные слова, мародёр, заметки)
  localNotes: JSON.parse(localStorage.getItem("sh9_notes") || "{}")
};

const $ = (id) => document.getElementById(id);

/* ======================== ВСПОМОГАТЕЛЬНЫЕ ФУНКЦИИ ======================== */
let toastTimer = null;
function showToast(msg) {
  const el = $("toast");
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
}

function saveLocalNotes() {
  try {
    localStorage.setItem("sh9_notes", JSON.stringify(state.localNotes));
  } catch (e) {}
}

function getPlayerNoteKey() {
  return `${state.roomCode || "demo"}_${state.mySlot}`;
}

function getMyNotes() {
  const k = getPlayerNoteKey();
  if (!state.localNotes[k]) {
    state.localNotes[k] = { variants: {}, words: {}, lures: [false, false], suspects: {}, text: "" };
  }
  return state.localNotes[k];
}

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function makeRoomCode() {
  return String(Math.floor(1000 + Math.random() * 9000));
}

function createInitialRoomPayload(scenario) {
  return {
    createdAt: Date.now(),
    scenario: scenario,
    round: 1,
    chp: false,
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
  const layer = $("snow-layer");
  const glyphs = ["❄", "✦", "·", "✧", "❄"];
  let html = "";
  for (let i = 0; i < 16; i++) {
    const left = (i * 6.4 + (i % 3) * 2) % 98;
    const dur = 11 + (i % 7) * 2.4;
    const delay = -(i * 1.9);
    const size = 9 + (i % 4) * 3;
    html += `<span class="snowflake" style="left:${left}%;font-size:${size}px;animation-duration:${dur}s;animation-delay:${delay}s;">${glyphs[i % glyphs.length]}</span>`;
  }
  layer.innerHTML = html;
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
      <div class="swatch-row">
        ${t.colors.map((c) => `<span class="swatch" style="background:${c};"></span>`).join("")}
      </div>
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

/* ======================== ЗВУК (WEB AUDIO) ======================== */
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

/* ======================== ПЛАВНЫЙ ТАЙМЕР БЕЗ МЕРЦАНИЯ ======================== */
function getTimerLeftSec() {
  const t = state.roomData?.timer;
  if (!t) return 0;
  if (t.running) {
    return Math.max(0, (t.endAt - Date.now()) / 1000);
  }
  return Math.max(0, Number(t.pausedLeft || 0));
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

      // Звуковые сигналы на последних 3 секундах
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
    // Локальное обновление по пути вида "cards/boy/0"
    const parts = path.split("/");
    let obj = state.roomData;
    for (let i = 0; i < parts.length - 1; i++) {
      obj = obj[parts[i]];
    }
    obj[parts[parts.length - 1]] = value;
    renderGame();
  }
}

function setTimerPreset(sec) {
  state.lastBeepSec = -1;
  updateRoomField("timer", {
    duration: sec,
    running: true,
    endAt: Date.now() + sec * 1000,
    pausedLeft: sec
  });
  playTone(520, 0.06, 0.09);
}

function toggleTimer() {
  const t = state.roomData?.timer;
  if (!t) return;
  const left = getTimerLeftSec();
  if (t.running && left > 0) {
    updateRoomField("timer", {
      duration: t.duration,
      running: false,
      endAt: 0,
      pausedLeft: Number(left.toFixed(2))
    });
  } else {
    const startFrom = left > 0.05 ? left : t.duration;
    state.lastBeepSec = -1;
    updateRoomField("timer", {
      duration: t.duration,
      running: true,
      endAt: Date.now() + startFrom * 1000,
      pausedLeft: startFrom
    });
  }
}

function resetTimer() {
  const dur = state.roomData?.timer?.duration || 15;
  state.lastBeepSec = -1;
  updateRoomField("timer", {
    duration: dur,
    running: false,
    endAt: 0,
    pausedLeft: dur
  });
}

/* ======================== ИИ-ГЕНЕРАТОР ПОРТРЕТОВ ======================== */
function buildPortraitPrompt(bioText, roleKey) {
  const role = ROLES[roleKey] || ROLES.survivor;
  return [
    "cozy hand-painted winter Christmas storybook watercolor illustration on warm textured cream paper,",
    "fine black ink liner outlines with gentle hand-drawn imperfections, soft rosy cheeks, muted festive winter color palette,",
    "single solo full-body character centered, facing forward:",
    bioText + ",",
    role.prompt + ",",
    "tiny delicate drawn snowflakes and stars around, clean cream paper background, no text, no letters, no watermark"
  ].join(" ");
}

function getCacheKey(prompt, seed) {
  return "sh9_img_" + btoa(unescape(encodeURIComponent(prompt.slice(0, 80) + "_" + seed))).slice(0, 28);
}

async function generatePortraitImage(prompt, seed, imgEl, loaderEl, loaderTextEl) {
  imgEl.classList.add("hidden");
  loaderEl.classList.remove("hidden");
  if (loaderTextEl) loaderTextEl.textContent = "Художник выводит контур лайнером при свече…";

  const cacheKey = getCacheKey(prompt, seed);
  const cached = localStorage.getItem(cacheKey);
  if (cached) {
    imgEl.src = cached;
    imgEl.classList.remove("hidden");
    loaderEl.classList.add("hidden");
    return;
  }

  // Вариант 1: Gemini API (если выбран и задан ключ)
  if (state.settings.engine === "gemini" && state.settings.geminiKey.trim()) {
    try {
      const apiKey = state.settings.geminiKey.trim();
      const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-exp-image-generation:generateContent?key=${encodeURIComponent(apiKey)}`;
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { responseModalities: ["IMAGE", "TEXT"] }
        })
      });
      if (!res.ok) throw new Error("Gemini HTTP " + res.status);
      const data = await res.json();
      const parts = data?.candidates?.[0]?.content?.parts || [];
      const imgPart = parts.find((p) => p.inlineData && p.inlineData.data);
      if (!imgPart) throw new Error("Нет изображения в ответе Gemini");

      const dataUrl = `data:${imgPart.inlineData.mimeType || "image/png"};base64,${imgPart.inlineData.data}`;
      imgEl.src = dataUrl;
      imgEl.classList.remove("hidden");
      loaderEl.classList.add("hidden");
      try { localStorage.setItem(cacheKey, dataUrl); } catch (e) {}
      return;
    } catch (err) {
      console.warn("Gemini fallback to Flux:", err);
      if (loaderTextEl) loaderTextEl.textContent = "Переключаемся на запасной движок Flux…";
    }
  }

  // Вариант 2: Бесплатный Pollinations / Flux (без ключей)
  const fluxUrl = `https://image.pollinations.ai/prompt/${encodeURIComponent(prompt)}?width=768&height=576&nologo=true&model=flux&seed=${seed}`;
  const preload = new Image();
  preload.crossOrigin = "anonymous";
  preload.onload = () => {
    imgEl.src = fluxUrl;
    imgEl.classList.remove("hidden");
    loaderEl.classList.add("hidden");
    try { localStorage.setItem(cacheKey, fluxUrl); } catch (e) {}
  };
  preload.onerror = () => {
    if (loaderTextEl) {
      loaderTextEl.textContent = "Не удалось загрузить арт (проверь сеть или нажми «Перерисовать»).";
    }
  };
  preload.src = fluxUrl;
}

let lastPortraitSig = "";
function syncDossierPortrait(force = false) {
  const player = state.roomData?.scenario?.players?.[state.mySlot];
  if (!player) return;
  const seed = state.roomData?.portraits?.[state.mySlot]?.seed || 101;
  const sig = `${state.roomCode}_${state.mySlot}_${player.role}_${seed}`;
  if (!force && sig === lastPortraitSig) return;
  lastPortraitSig = sig;

  const role = ROLES[player.role] || ROLES.survivor;
  const stage = $("portrait-stage");
  stage.className = "portrait-stage" + (role.fx ? " " + role.fx : "");
  $("portrait-caption").textContent = `${player.name}`;

  const prompt = buildPortraitPrompt(player.visualEn || player.bio, player.role);
  generatePortraitImage(prompt, seed, $("portrait-img"), $("portrait-loader"), $("portrait-loader-text"));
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

  // Шапка и ЧП
  $("badge-room-code").textContent = state.mode === "online" ? `#${state.roomCode}` : "ДЕМО";
  $("badge-round").textContent = `Раунд ${data.round || 1}`;
  $("curtain-phase").textContent = `Раунд ${data.round || 1} • Шлюз №9`;

  document.body.classList.toggle("chp-active", !!data.chp);
  $("btn-chp").classList.toggle("active", !!data.chp);

  document.querySelectorAll(".t-preset").forEach((b) => {
    b.classList.toggle("active", Number(b.dataset.sec) === Number(data.timer?.duration));
  });

  // Демо-панель
  const isDemo = state.mode === "demo";
  $("demo-bar").classList.toggle("hidden", !isDemo);
  if (isDemo) {
    $("demo-btn-boy").classList.toggle("btn-primary", mySlot === "boy");
    $("demo-btn-girl").classList.toggle("btn-primary", mySlot === "girl");
  }

  // ---- ВКЛАДКА 1: ДОСЬЕ ----
  $("dossier-role-badge").textContent = `${myRole.emoji} ${myRole.name}`;
  $("dossier-char-name").textContent = me.name;
  $("dossier-char-bio").textContent = me.bio;
  $("dossier-role-desc").textContent = myRole.short;
  $("dossier-role-rules").innerHTML = `
    <div><b>Сторона:</b> ${myRole.sideLabel}</div>
    <div style="margin-top:6px;">${escapeHtml(myRole.rules)}</div>
  `;

  syncDossierPortrait(false);

  // Обстановка снаружи (одинаковый заголовок для всех ролей!)
  const notes = getMyNotes();
  if (me.situationType === "variants" && Array.isArray(me.variants)) {
    $("dossier-situation-body").innerHTML = `
      <div style="font-size:12px;color:var(--muted);margin-bottom:4px;">Нажимай на вариант, чтобы отметить: ❌ / ⭐</div>
      ${me.variants.map((v, idx) => {
        const mark = notes.variants[idx] || 0; // 0 none, 1 no, 2 star
        const cls = mark === 1 ? "mark-no" : mark === 2 ? "mark-star" : "";
        const icon = mark === 1 ? "❌" : mark === 2 ? "⭐" : "•";
        return `<div class="variant-item ${cls}" data-var-idx="${idx}">
          <span class="variant-mark">${icon}</span>
          <span>${escapeHtml(v)}</span>
        </div>`;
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

  // Служебный модуль (всегда есть и свёрнут по умолчанию — не палит роль!)
  renderDossierModule(me, notes);

  // ---- ВКЛАДКА 2: СТОЛ ----
  const myRevealed = (data.cards?.[mySlot] || []).map(Boolean);
  const partnerRevealed = (data.cards?.[partnerSlot] || []).map(Boolean);
  const myOpenedCount = myRevealed.filter(Boolean).length;
  const partnerOpenedCount = partnerRevealed.filter(Boolean).length;

  $("partner-cards-header").textContent = `Карты напарника (${partnerSlot === "boy" ? "Парень" : "Девушка"})`;
  $("partner-cards-count").textContent = `${partnerOpenedCount}/4`;

  const partnerCardsHtml = partner.cards
    .map((c, i) => ({ ...c, idx: i, open: !!partnerRevealed[i] }))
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
      if (nextVal && myOpenedCount >= 4) {
        showToast("За партию можно открыть максимум 4 карты");
        return;
      }
      updateRoomField(`cards/${mySlot}/${idx}`, nextVal);
      if (nextVal) {
        const nextRound = Math.min(4, Math.max(data.round || 1, myOpenedCount + 1));
        if (nextRound !== data.round) updateRoomField("round", nextRound);
      }
    });
  });

  // ---- ВКЛАДКА 4: ШЛЮЗ ----
  renderAirlock(data, me, partner, notes);
}

function renderDossierModule(me, notes) {
  const box = $("dossier-module-body");
  if (me.role === "android" && Array.isArray(me.secretWords)) {
    const done = me.secretWords.filter((_, i) => notes.words[i]).length;
    box.innerHTML = `
      <div class="section-head">
        <b>5 секретных слов</b>
        <span class="kicker">${done}/${me.secretWords.length}</span>
      </div>
      <div style="font-size:12.5px;color:var(--muted);">Отмечай слова по мере того, как произносишь их вслух:</div>
      <div class="chip-grid">
        ${me.secretWords.map((w, i) => `
          <button type="button" class="check-chip ${notes.words[i] ? "done" : ""}" data-word-idx="${i}">${escapeHtml(w)}</button>
        `).join("")}
      </div>
    `;
    box.querySelectorAll("[data-word-idx]").forEach((b) => {
      b.addEventListener("click", () => {
        const i = Number(b.dataset.wordIdx);
        notes.words[i] = !notes.words[i];
        saveLocalNotes();
        renderGame();
      });
    });
  } else if (me.role === "marauder") {
    const lures = Array.isArray(notes.lures) ? notes.lures : [false, false];
    const done = lures.filter(Boolean).length;
    const hints = me.lureHints || ["Попытка выманивания 1", "Попытка выманивания 2"];
    box.innerHTML = `
      <div class="section-head">
        <b>Выманивание (v5.1)</b>
        <span class="kicker">${done}/2</span>
      </div>
      <div style="display:flex;flex-direction:column;gap:6px;margin-top:6px;">
        ${hints.map((h, i) => `
          <button type="button" class="btn btn-sm ${lures[i] ? "btn-primary" : ""}" style="justify-content:flex-start;text-align:left;" data-lure-idx="${i}">
            ${lures[i] ? "✅" : "⬜"} ${escapeHtml(h)}
          </button>
        `).join("")}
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
      <div style="font-size:12px;color:var(--muted);margin-bottom:6px;">Тапай, чтобы вычеркнуть или выделить:</div>
      <div class="chip-grid">
        ${me.suspectRoles.map((r, i) => `
          <button type="button" class="check-chip ${notes.suspects[i] ? "done" : ""}" data-susp-idx="${i}">${escapeHtml(r)}</button>
        `).join("")}
      </div>
    `;
    box.querySelectorAll("[data-susp-idx]").forEach((b) => {
      b.addEventListener("click", () => {
        const i = Number(b.dataset.suspIdx);
        notes.suspects[i] = !notes.suspects[i];
        saveLocalNotes();
        renderGame();
      });
    });
  } else {
    box.innerHTML = `
      <div style="font-size:12.5px;color:var(--muted);margin-bottom:6px;">
        ${me.psychHint ? escapeHtml(me.psychHint) : "Личные пометки (видны только тебе):"}
      </div>
      <textarea id="module-free-note" placeholder="Запиши подозрения или детали…">${escapeHtml(notes.text || "")}</textarea>
    `;
    const ta = $("module-free-note");
    if (ta) {
      ta.addEventListener("input", () => {
        notes.text = ta.value;
        saveLocalNotes();
      });
    }
  }
}

/* ======================== ВКЛАДКА 4: ШЛЮЗ И АВТОМАТ ФИНАЛА ======================== */
function renderAirlock(data, me, partner, notes) {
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

  // Спец-подсказка по личному условию роли
  const extraBox = $("airlock-extra-checks");
  if (me.role === "android" && Array.isArray(me.secretWords)) {
    const done = me.secretWords.filter((_, i) => notes.words[i]).length;
    extraBox.innerHTML = `<div class="card-soft" style="font-size:13px;">🤖 Секретные слова: <b>${done}/${me.secretWords.length}</b> ${done >= me.secretWords.length ? "✅ Условие выполнено!" : "(отметь в «Служебном модуле»)"}</div>`;
  } else if (me.role === "marauder") {
    const done = (notes.lures || []).filter(Boolean).length;
    extraBox.innerHTML = `<div class="card-soft" style="font-size:13px;">💰 Успешных выманиваний: <b>${done}/2</b> ${done >= 2 ? "✅ Цель достигнута!" : "(отметь в «Служебном модуле»)"}</div>`;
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

  // Вердикт, когда оба зафиксировали выбор
  const verdictEl = $("airlock-verdict");
  if (bothLocked) {
    verdictEl.classList.remove("hidden");
    const res = evaluateVerdict(data);
    verdictEl.innerHTML = `
      <div class="kicker">Итог партии • Протокол «Враг врагу волк»</div>
      <h2 style="font-size:28px;line-height:1.1;">${escapeHtml(res.headline)}</h2>
      <div style="font-size:14px;">${res.detailsHtml}</div>
      <div class="card-soft" style="font-size:13px;">
        <b>Реальная катастрофа:</b> ${escapeHtml(data.scenario.truthCatastrophe)}
      </div>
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
    const myG = myA.gesture; // 'open' | 'close'
    const oppG = oppA.gesture;

    // 1. Псих (v5.1): побеждает против ЛЮБОЙ роли, показавшей ✊
    if (roleKey === "psych") {
      return {
        win: oppG === "close",
        reason: oppG === "close" ? "Напарник показал ✊ — Псих добился своего!" : "Напарник показал ✋ — провокация не сработала."
      };
    }
    // Если оппонент — Псих и ты показал ✊, ты проиграл Психу
    if (oppRoleKey === "psych" && myG === "close") {
      return { win: false, reason: "Попался на провокацию Психа, показав ✊." };
    }

    // 2. Враги
    if (roleKey === "android") {
      const ok = oppG === "open" && !!myA.extraOk;
      return {
        win: ok,
        reason: ok ? "Произнёс 5 слов и проник в шлюз (✋)!" : (oppG !== "open" ? "Напарник заблокировал шлюз (✊)." : "Не выполнены все 5 секретных слов.")
      };
    }
    if (roleKey === "marauder") {
      const ok = !!myA.extraOk && (oppG === "open" || myG === "close");
      return {
        win: ok,
        reason: ok ? "Выманил 2/2 целей и забрал своё!" : "Не успел закрыть 2/2 попытки выманивания."
      };
    }
    if (roleKey === "saboteur") {
      const ok = myG === "close" && oppG === "open";
      return {
        win: ok,
        reason: ok ? "Сорвал спасение (✊ против ✋)!" : "Диверсия не удалась."
      };
    }
    if (roleKey === "infected") {
      const ok = oppG === "open";
      return {
        win: ok,
        reason: ok ? "Попал внутрь бункера — заражение распространилось!" : "Заслонка закрыта (✊), угроза остановлена."
      };
    }

    // 3. Особые / Трикстеры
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

    // 4. Мирные (Выживший, Детектив, Журналист, Пацифист, Контуженный)
    if (oppRoleObj.side === "enemy") {
      const ok = myG === "close";
      return {
        win: ok,
        reason: ok ? `Вовремя раскусил врага (${oppRoleObj.name}) и закрыл шлюз ✊!` : `Пустил врага (${oppRoleObj.name}) внутрь ✋.`
      };
    } else {
      const ok = myG === "open" && oppG === "open";
      return {
        win: ok,
        reason: ok ? "Оба мирных доверились друг другу (✋+✋) и спаслись!" : "Мирного оставили снаружи — шлюз закрыт зря."
      };
    }
  }

  const bRes = checkPlayerWin(bP.role, bR, bA, gP.role, gR, gA);
  const gRes = checkPlayerWin(gP.role, gR, gA, bP.role, bR, bA);

  let headline = "Ничья — буря поглотила шлюз";
  if (bRes.win && gRes.win) headline = "🎉 Общая победа!";
  else if (bRes.win) headline = `🏆 Победил Парень (${bR.name})!`;
  else if (gRes.win) headline = `🏆 Победила Девушка (${gR.name})!`;

  const wolfNote = (bR.side === "enemy" && gR.side === "enemy")
    ? `<div style="margin-bottom:8px;color:var(--accent-2);font-weight:800;">🐺 Сработало правило «Враг врагу волк»: оба оказались врагами!</div>`
    : "";

  const detailsHtml = `
    ${wolfNote}
    <div style="margin-bottom:6px;">
      <b>👦 Парень — ${bR.emoji} ${bR.name} (${bA.gesture === "open" ? "✋" : "✊"}):</b>
      ${bRes.win ? "✅ Победа." : "❌ Поражение."} ${escapeHtml(bRes.reason)}
    </div>
    <div>
      <b>👧 Девушка — ${gR.emoji} ${gR.name} (${gA.gesture === "open" ? "✋" : "✊"}):</b>
      ${gRes.win ? "✅ Победа." : "❌ Поражение."} ${escapeHtml(gRes.reason)}
    </div>
  `;

  return { headline, detailsHtml };
}

/* ======================== ВКЛАДКА 3: БАЗА ПРАВИЛ ======================== */
function renderBaseTab() {
  $("base-rules-box").innerHTML = `
    <div class="kicker">Краткая памятка • Шлюз №9 (v5.1)</div>
    <h2 style="font-size:26px;margin:2px 0 6px;">Как проходит партия</h2>
    <ul style="margin:0;padding-left:18px;font-size:13.5px;display:flex;flex-direction:column;gap:5px;">
      <li><b>4 раунда:</b> открывайте по 1 карте за раунд (максимум 4 из 5), обсуждайте катастрофу и проверяйте напарника вопросами.</li>
      <li><b>🚨 ЧП:</b> любой игрок может включить тревогу, чтобы резко обострить ситуацию или запустить блиц-таймер.</li>
      <li><b>👁️ Гермозатвор:</b> накрывает экран непрозрачной сургучной печатью — удобно, если сидите рядом.</li>
      <li><b>Финал (✋ / ✊):</b> тайный выбор на вкладке «Шлюз». При двух врагах действует <b>«Враг врагу волк»</b>, а <b>Псих</b> побеждает против любой роли, показавшей ✊.</li>
    </ul>
  `;

  $("base-roles-list").innerHTML = Object.values(ROLES).map((r) => `
    <div class="card-soft">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
        <b>${r.emoji} ${r.name}</b>
        <span class="kicker">${r.sideLabel}</span>
      </div>
      <div style="font-size:13px;margin-top:4px;">${escapeHtml(r.rules)}</div>
    </div>
  `).join("");
}

/* ======================== ПОДКЛЮЧЕНИЕ К КОМНАТЕ / ДЕМО ======================== */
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
  if (state.roomRef) {
    state.roomRef.off();
    state.roomRef = null;
  }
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
    if (!parsed?.players?.boy || !parsed?.players?.girl) {
      throw new Error("В JSON должны быть players.boy и players.girl");
    }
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
  if (!db) {
    setLobbyStatus("Firebase не загрузился — проверь интернет или используй Демо-режим", true);
    return;
  }
  let scenario;
  try {
    scenario = getSelectedScenario();
  } catch (e) {
    setLobbyStatus(e.message, true);
    return;
  }

  const code = makeRoomCode();
  const payload = createInitialRoomPayload(scenario);
  setLobbyStatus("Создаём комнату #" + code + "…");

  try {
    await db.ref("rooms/" + code).set(payload);
    connectToOnlineRoom(code, state.createSlot);
  } catch (e) {
    setLobbyStatus("Ошибка Firebase: " + e.message, true);
  }
}

async function joinOnlineRoom() {
  if (!db) {
    setLobbyStatus("Firebase не загрузился — проверь интернет", true);
    return;
  }
  const code = $("input-room-code").value.replace(/\D/g, "").slice(0, 4);
  if (code.length !== 4) {
    setLobbyStatus("Введи ровно 4 цифры кода комнаты", true);
    return;
  }
  setLobbyStatus("Ищем комнату #" + code + "…");
  try {
    const snap = await db.ref("rooms/" + code).once("value");
    if (!snap.exists()) {
      setLobbyStatus("Комната #" + code + " не найдена", true);
      return;
    }
    connectToOnlineRoom(code, state.joinSlot);
  } catch (e) {
    setLobbyStatus("Ошибка подключения: " + e.message, true);
  }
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
  try {
    scenario = getSelectedScenario();
  } catch (e) {
    scenario = JSON.parse(JSON.stringify(SCENARIOS.sc1));
  }
  state.mode = "demo";
  state.roomCode = "demo";
  state.mySlot = state.createSlot;
  state.roomData = createInitialRoomPayload(scenario);
  openGameScreen();
  showToast("Тестовый режим на одном экране");
}

/* ======================== ВКЛАДКИ, МОДАЛКИ И МАСТЕРСКАЯ ======================== */
function switchTab(tabId) {
  state.activeTab = tabId;
  ["dossier", "table", "base", "airlock"].forEach((t) => {
    $("tab-" + t).classList.toggle("hidden", t !== tabId);
  });
  document.querySelectorAll(".nav-btn").forEach((b) => {
    b.classList.toggle("active", b.dataset.tab === tabId);
  });
}

function initWorkshop() {
  const presets = [
    { label: "💀 Скелет-Андроид", bio: "40-year-old winter skeleton mechanic in a red Nordic reindeer sweater", role: "android" },
    { label: "🦊 Лиса-Мародёр", bio: "26-year-old anthropomorphic red fox woman in a warm beige coat and scarf", role: "marauder" },
    { label: "🐧 Пингвин-Журналист", bio: "40-year-old anthropomorphic penguin plumber in knit beanie and overalls", role: "journalist" },
    { label: "🧛 Вампирша-Псих", bio: "cute female winter vampire in a dark fur-trimmed winter coat and scarf", role: "psych" },
    { label: "👻 Призрак-Детектив", bio: "sweet floating winter ghost wearing a knitted winter beanie and striped scarf", role: "detective" }
  ];

  $("ws-role").innerHTML = Object.entries(ROLES)
    .map(([k, r]) => `<option value="${k}">${r.emoji} ${r.name}</option>`)
    .join("");

  $("workshop-presets").innerHTML = presets
    .map((p, i) => `<button type="button" class="check-chip" data-ws-preset="${i}">${p.label}</button>`)
    .join("");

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
    const prompt = buildPortraitPrompt(bio, roleKey);
    const seed = Math.floor(Math.random() * 999999);
    generatePortraitImage(prompt, seed, $("ws-img"), $("ws-loader"), null);
  });
}

/* ======================== ИНИЦИАЛИЗАЦИЯ СОБЫТИЙ ======================== */
function bindEvents() {
  // Лобби: вкладки Создать / Войти
  $("tab-btn-create").addEventListener("click", () => {
    $("tab-btn-create").classList.add("active");
    $("tab-btn-join").classList.remove("active");
    $("lobby-create-block").classList.remove("hidden");
    $("lobby-join-block").classList.add("hidden");
  });
  $("tab-btn-join").addEventListener("click", () => {
    $("tab-btn-join").classList.add("active");
    $("tab-btn-create").classList.remove("active");
    $("lobby-join-block").classList.remove("hidden");
    $("lobby-create-block").classList.add("hidden");
  });

  $("select-scenario").addEventListener("change", (e) => {
    $("custom-json-wrap").classList.toggle("hidden", e.target.value !== "custom");
  });

  // Выбор слота Парень / Девушка
  $("create-role-boy").addEventListener("click", () => {
    state.createSlot = "boy";
    $("create-role-boy").classList.add("active");
    $("create-role-girl").classList.remove("active");
  });
  $("create-role-girl").addEventListener("click", () => {
    state.createSlot = "girl";
    $("create-role-girl").classList.add("active");
    $("create-role-boy").classList.remove("active");
  });
  $("join-role-boy").addEventListener("click", () => {
    state.joinSlot = "boy";
    $("join-role-boy").classList.add("active");
    $("join-role-girl").classList.remove("active");
  });
  $("join-role-girl").addEventListener("click", () => {
    state.joinSlot = "girl";
    $("join-role-girl").classList.add("active");
    $("join-role-boy").classList.remove("active");
  });

  $("btn-create-room").addEventListener("click", createOnlineRoom);
  $("btn-join-room").addEventListener("click", joinOnlineRoom);
  $("btn-demo-mode").addEventListener("click", startDemoMode);

  // Шапка игры
  $("badge-room-code").addEventListener("click", () => {
    if (state.mode === "online" && state.roomCode) {
      navigator.clipboard?.writeText(state.roomCode).catch(() => {});
      showToast(`Код #${state.roomCode} скопирован!`);
    }
  });
  $("badge-round").addEventListener("click", () => {
    const next = ((state.roomData?.round || 1) % 4) + 1;
    updateRoomField("round", next);
  });
  document.querySelectorAll(".t-preset").forEach((btn) => {
    btn.addEventListener("click", () => setTimerPreset(Number(btn.dataset.sec)));
  });
  $("btn-timer-toggle").addEventListener("click", toggleTimer);
  $("btn-timer-reset").addEventListener("click", resetTimer);
  $("btn-sound-toggle").addEventListener("click", () => {
    state.soundOn = !state.soundOn;
    $("btn-sound-toggle").textContent = state.soundOn ? "🔊" : "🔇";
  });

  $("btn-chp").addEventListener("click", () => {
    const next = !state.roomData?.chp;
    updateRoomField("chp", next);
    if (next) playTone(260, 0.28, 0.16);
  });

  // Гермозатвор (100% непрозрачный)
  $("btn-curtain").addEventListener("click", () => {
    $("privacy-curtain").classList.remove("hidden");
  });
  $("btn-unlock-curtain").addEventListener("click", () => {
    $("privacy-curtain").classList.add("hidden");
  });

  $("btn-exit-game").addEventListener("click", exitToLobby);

  // Демо-переключатель экранов
  $("demo-btn-boy").addEventListener("click", () => {
    state.mySlot = "boy";
    state.localDraftGesture = null;
    $("dossier-module-details").open = false;
    renderGame();
  });
  $("demo-btn-girl").addEventListener("click", () => {
    state.mySlot = "girl";
    state.localDraftGesture = null;
    $("dossier-module-details").open = false;
    renderGame();
  });

  // Перерисовка портрета
  $("btn-regen-portrait").addEventListener("click", () => {
    const nextSeed = Math.floor(Math.random() * 999999);
    updateRoomField(`portraits/${state.mySlot}/seed`, nextSeed);
    syncDossierPortrait(true);
  });

  // Нижняя навигация
  document.querySelectorAll(".nav-btn").forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.dataset.tab));
  });

  // Жесты у шлюза
  $("btn-gesture-open").addEventListener("click", () => {
    state.localDraftGesture = "open";
    renderGame();
  });
  $("btn-gesture-close").addEventListener("click", () => {
    state.localDraftGesture = "close";
    renderGame();
  });
  $("btn-lock-gesture").addEventListener("click", () => {
    if (!state.localDraftGesture) return;
    const me = state.roomData.scenario.players[state.mySlot];
    const notes = getMyNotes();
    let extraOk = false;
    if (me.role === "android" && Array.isArray(me.secretWords)) {
      extraOk = me.secretWords.filter((_, i) => notes.words[i]).length >= me.secretWords.length;
    } else if (me.role === "marauder") {
      extraOk = (notes.lures || []).filter(Boolean).length >= 2;
    }
    updateRoomField(`airlock/${state.mySlot}`, {
      gesture: state.localDraftGesture,
      locked: true,
      extraOk: extraOk,
      extraNote: notes.text || ""
    });
    playTone(580, 0.12, 0.12);
    showToast("Выбор зафиксирован!");
  });

  // Модалки
  const openModal = (id) => $(id).classList.remove("hidden");
  $("btn-open-themes").addEventListener("click", () => openModal("modal-themes"));
  $("btn-game-themes").addEventListener("click", () => openModal("modal-themes"));
  $("btn-open-workshop").addEventListener("click", () => openModal("modal-workshop"));
  $("btn-open-settings").addEventListener("click", () => {
    $("select-gen-engine").value = state.settings.engine;
    $("input-gemini-key").value = state.settings.geminiKey;
    openModal("modal-settings");
  });

  document.querySelectorAll("[data-close]").forEach((btn) => {
    btn.addEventListener("click", () => $(btn.dataset.close).classList.add("hidden"));
  });
  document.querySelectorAll(".modal-backdrop").forEach((bg) => {
    bg.addEventListener("click", (e) => {
      if (e.target === bg) bg.classList.add("hidden");
    });
  });

  // Настройки ИИ
  $("btn-save-settings").addEventListener("click", () => {
    state.settings.engine = $("select-gen-engine").value;
    state.settings.geminiKey = $("input-gemini-key").value.trim();
    localStorage.setItem("sh9_engine", state.settings.engine);
    localStorage.setItem("sh9_gkey", state.settings.geminiKey);
    $("modal-settings").classList.add("hidden");
    showToast("Настройки ИИ сохранены");
  });
  $("btn-clear-cache").addEventListener("click", () => {
    Object.keys(localStorage)
      .filter((k) => k.startsWith("sh9_img_"))
      .forEach((k) => localStorage.removeItem(k));
    showToast("Кэш портретов очищен");
  });
}

/* ======================== СТАРТ ======================== */
document.addEventListener("DOMContentLoaded", () => {
  initSnow();
  applyTheme(localStorage.getItem("sh9_theme") || "postcard");
  renderBaseTab();
  initWorkshop();
  bindEvents();
});
