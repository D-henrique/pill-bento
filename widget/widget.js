// Pill Bento: a daily medication checklist in blocks of color. Resets at midnight.
// Edit names, icons (Phosphor) and times here. Keep the ids: saved marks depend on them.
const MEDS = [
  { id: "med1", name: "Ômega 3", icon: "fish", when: "Manhã" },
  { id: "med2", name: "Zinco", icon: "shield-check", when: "Manhã" },
  { id: "med3", name: "Creatina", icon: "barbell", when: "Manhã" },
  { id: "med4", name: "Cálcio", icon: "sparkle", when: "Manhã" },
  { id: "med5", name: "Ferro", icon: "drop", when: "Manhã" },
  { id: "med6", name: "Vitamina", icon: "sun", when: "Pós-almoço" },
];
const COUNT = MEDS.length;
if (COUNT < 1 || COUNT > 12) throw new Error("Pill Bento holds 1 to 12 items");
// The grid for each count, row by row: how many of the 3 columns each block takes. 6 items have a bento of their own
const ROWS = { 1: [[3]], 2: [[3], [3]], 3: [[3], [3], [3]], 4: [[2, 1], [1, 2]], 5: [[2, 1], [3], [1, 2]], 7: [[1, 1, 1], [1, 1, 1], [3]], 8: [[1, 1, 1], [1, 1, 1], [2, 1]], 9: [[1, 1, 1], [1, 1, 1], [1, 1, 1]],
  10: [[1, 1, 1], [1, 1, 1], [1, 1, 1], [3]], 11: [[1, 1, 1], [1, 1, 1], [1, 1, 1], [2, 1]], 12: [[1, 1, 1], [1, 1, 1], [1, 1, 1], [1, 1, 1]] };
// Which of the theme's 6 block colors each item takes. Past 6 items the order keeps equal colors apart
const COLOR_OF = COUNT > 6 ? [0, 1, 2, 3, 4, 1, 0, 2, 3, 1, 3, 0] : [0, 1, 2, 3, 4, 5];
const deal = (items, sizes) => { let i = 0; return sizes.map(n => items.slice(i, i += n)); };   // deal(items, [3, 2]): the rows
const PER_PAGE = 5, PAGES = COUNT > 6 ? Math.ceil(COUNT / PER_PAGE) : 1;                         // pages in the small size only
// Each theme: name, colors, and a map that says which color is the ground, the party ground and each of the 6 blocks
const A = [0, 2, 2, 3, 1, 4, 2, 1], N = [0, 2, 2, 3, 4, 1, 2, 4];
const THEMES = [
  ["Tropical", "FFF6E0 FF6B57 FFC23C B6E33A 19C7B5 FF8FA0 FF9A3C", [0, 2, 1, 2, 3, 4, 5, 6]],
  ["Chiclete", "FFF0F8 FF7AC6 B892FF 7CC8FF FFE066 FF9ED8 9AA5FF", [0, 1, 1, 2, 3, 4, 5, 6]],
  ["Neon", "0B0B0F 39FF88 FF3DAE 28E0FF F6FF3D B45CFF FF8A1F", [0, 5, 1, 2, 3, 4, 5, 6]],
  ["Sorvete", "FFFBF2 FFC2D4 B5E8CC FFE199 BFD1FF DDC2FF FFC9A3", [0, 1, 1, 2, 3, 4, 5, 6]],
  ["Aurora Night", "0B1033 3B1E8A 2E8BC0 4FF0B4 D6FFE9", N],
  ["Mango Tango", "FFF1B8 FFC24B FF8A3D F2545B 8E1F4A", A],
  ["Watermelon", "FFE3E3 FF8FA3 FF4D6D 6FD08C 1F7A4C", A],
  ["Sea Glass", "F2FFF9 C7F2E3 8FD9C4 5BA7A0 2F5D62", A],
  ["Neon Citrus", "F4FF61 B8F94A 4FE08A 12B5A6 0A5C7A", A],
  ["Desert Sand", "FFF5E1 F4D6A0 E0A96D B5674D 5E3023", A],
  ["Lilac Haze", "F6F0FF DCC8FF B49CFF 7C6CF2 3B2E9E", A],
  ["Coral Reef", "FFE5D9 FFB4A2 FF6F61 E63E6D 6B1E4F", A],
  ["Deep Ocean", "E0F7FF 7FD4F5 2A8FD8 1446A0 0A1A4A", A],
  ["Matcha Latte", "F7F3E3 DCE6B8 A9C97A 5E8F4A 24452C", A],
  ["Cotton Candy", "FFF3FA FFB3DE D6B8FF A9C8FF FFD6EC C9F2FF", [0, 5, 1, 3, 2, 4, 1, 2]],
  ["Volcanic", "0D0D0D 3A0A0A A10E0E FF4D1C FFB347", [0, 2, 3, 4, 4, 2, 3, 4]],
  ["Tropical Punch", "FFE14D FF9F1C FF4F79 B5179E 5A189A", A],
  ["Steel Sky", "F1F5F9 CBD5E1 94A3B8 475569 0F172A", A],
  ["Rosé Gold", "FFF4EC F8D7C9 E8A598 C27C7E 7A4A57", A],
  ["Cherry Cola", "FFE4E1 F28B82 C0262E 6E0F1A 2A0A0D", A],
  ["Electric Dream", "00F5D4 00BBF9 4361EE 9B5DE5 F15BB5", A],
  ["Peacock", "0B3D2E 0F7B6C 1C9BB8 3E5FD9 2A1E7A", [0, 2, 2, 3, 3, 1, 1, 2]],
  ["Grape Soda", "F3E8FF C084FC 9333EA 6B21A8 2E1065", A],
  ["Midnight Bloom", "0A0A1F 2A1650 7B2CBF E05297 FFC2E0", N],
];
const light = hex => { const [r, g, b] = [1, 3, 5].map(i => { const v = parseInt(hex.slice(i, i + 2), 16) / 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const ratio = (a, b) => { const x = light(a), y = light(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
// Ink for a background: the theme's darkest color if it is readable, else white, else near-black
const inkFor = (bg, dark) => [dark, "#FFFFFF"].find(c => ratio(c, bg) >= 4.8) ?? "#0D0D0D";
const themeOf = ctx => { const [name, list, map] = THEMES[((ctx.state.tema ?? 0) % THEMES.length + THEMES.length) % THEMES.length], c = list.split(" ").map(x => "#" + x);
  const dark = [...c].sort((a, b) => light(a) - light(b))[0]; return { name, dark, ground: c[map[0]], pop: c[map[1]], blocks: map.slice(2).map(i => c[i]) }; };

const FULL = { maxWidth: "infinity", maxHeight: "infinity" };
const LEFT = { maxWidth: "infinity", frameAlign: "leading" };
const DAY = 86400000;
const dayAt = (year, month, day) => Date.UTC(year, month - 1, day) / DAY;
const FORMATS = new Map(), formatOf = (locale, options) => { const key = locale + JSON.stringify(options); if (!FORMATS.has(key)) FORMATS.set(key, new Intl.DateTimeFormat(locale, options)); return FORMATS.get(key); };
const dayOf = (when, zone) => {
  if (typeof when === "string" && /^\d{4}-\d{2}-\d{2}([T ][\d:.]+)?$/.test(when)) return dayAt(+when.slice(0, 4), +when.slice(5, 7), +when.slice(8, 10));
  if (typeof when === "number" && Math.abs(when) < 1e7) return when;
  const date = new Date(typeof when === "number" && when >= 1e9 && when < 4e9 ? when * 1000 : when ?? NaN), p = {};
  if (isNaN(date)) return NaN;
  for (const { type, value } of formatOf("en-US", { timeZone: zone, year: "numeric", month: "numeric", day: "numeric" }).formatToParts(date)) p[type] = +value;
  return dayAt(p.year, p.month, p.day);
};
const midnights = (now, n = 3) => Array.from({ length: n }, (_, i) => { const d = new Date(now); return { at: new Date(d.getFullYear(), d.getMonth(), d.getDate() + i + 1).getTime() + 1000, state: {} }; });

const partsOf = day => { const d = new Date(day * DAY); return { year: d.getUTCFullYear(), month: d.getUTCMonth() + 1, n: d.getUTCDate(), weekday: d.getUTCDay() }; };   // weekday: 0 is Sunday
const sayDay = (day, locale, options = { weekday: "short", month: "short", day: "numeric" }) => formatOf(locale, { ...options, timeZone: "UTC" }).format(new Date(day * DAY));   // the weekday and the date from 1 number: "Sat, Nov 14"
const daysFrom = (first, n) => Array.from({ length: n }, (_, i) => first + i);                                      // a forecast: daysFrom(dayOf(now, zone), 5)
const weekOf = (day, firstWeekday = 0) => daysFrom(day - (partsOf(day).weekday - firstWeekday + 7) % 7, 7);         // the 7 days of the week that holds the day. firstWeekday: 0 Sunday, 1 Monday
const monthGrid = (year, month, firstWeekday = 0) => { const first = weekOf(dayAt(year, month, 1), firstWeekday)[0], weeks = Math.ceil((dayAt(year, month + 1, 1) - first) / 7); return Array.from({ length: weeks }, (_, w) => daysFrom(first + w * 7, 7).map(day => ({ day, n: partsOf(day).n, inMonth: partsOf(day).month === (month + 11) % 12 + 1 }))); };   // rows of 7 cells. Leave a cell empty, or faint, when inMonth is false
const weekdayLabels = (locale, firstWeekday = 0, width = "narrow") => daysFrom(3 + firstWeekday, 7).map(day => sayDay(day, locale, { weekday: width }));   // the head of the grid, in the same order
const streak = (markOf, today) => { if (markOf(today) === false) return 0; let n = 0; for (let day = markOf(today) ? today : today - 1; markOf(day) && n < 3660; day--) n++; return n; };

const today = ctx => dayOf(ctx.now, ctx.timeZone);
const doneOf = ctx => (ctx.state.dia === today(ctx) ? ctx.state.tomados.filter(id => MEDS.some(m => m.id === id)) : []);
// The headline, by how many are left
const say = left => (left === 0 ? "Zerou o dia!" : left === COUNT ? "Bora começar" : left === 1 ? "Só mais um!" : left === 2 ? "Quase lá" : left <= COUNT / 2 ? "Metade já foi" : left === COUNT - 1 ? "Bom começo" : "Tá indo bem");

widget = {
  layout: 2,
  initialState: { dia: 0, tomados: [], hist: {}, tema: 0, pagina: 0 },
  refreshMinutes: 720,
  leftOut: { small: ["theme"], ...(PAGES > 1 ? { medium: ["page"], large: ["page"], extraLarge: ["page"] } : {}) },
  timeline(ctx) { return midnights(ctx.now); },
  actions: {
    mark(ctx, a) {
      const s = ctx.state, d = today(ctx), done = doneOf(ctx);
      if (done.includes(a.id) === a.on) return;   // a tap on a stale snapshot
      s.tomados = a.on ? [...done, a.id] : done.filter(id => id !== a.id);
      s.dia = d;
      s.hist = Object.fromEntries([...Object.entries(s.hist).filter(([k]) => +k !== d && +k > d - 400), [d, s.tomados.length / COUNT]]);
    },
    theme(ctx, a) { ctx.state.tema = ((ctx.state.tema ?? 0) + a.by + THEMES.length) % THEMES.length; },
    ...(PAGES > 1 ? { page(ctx) { ctx.state.pagina = ((ctx.state.pagina ?? 0) + 1) % PAGES; } } : {}),
  },
  render(ctx) {
    const W = ctx.width, H = ctx.height, f = ctx.family, done = doneOf(ctx), n = done.length, left = COUNT - n, all = left === 0, d = today(ctx);
    const T = themeOf(ctx), ground = all ? T.pop : T.ground, INK = inkFor(ground, T.dark), soft = { color: INK, opacity: 0.14 };
    const shareOf = day => (day === d ? n / COUNT : day < d ? ctx.state.hist[day] ?? 0 : 0), run = streak(day => shareOf(day) >= 1 || undefined, d);
    const t = (s, font, weight = "regular", o = {}) => Text(s, { font, weight, color: INK, lineLimit: 1, ...o });
    const big = (s, font) => t(s, font, "bold", { contentTransition: "numericText", accentable: true, privacy: true });
    const root = { containerBackground: { linear: [ground, ground] }, tint: INK, color: INK, design: "rounded", lineGap: 3, align: "leading", spacing: 0, ...FULL };
    const missing = left === 1 ? "Falta 1 remédio" : "Faltam " + left + " remédios", days = run === 1 ? "1 dia seguido" : run + " dias seguidos";
    const isOn = m => done.includes(m.id), vivid = c => (all && ratio(c, ground) < 1.2 ? T.ground : c), colorOf = m => vivid(T.blocks[COLOR_OF[MEDS.indexOf(m)]]);   // on a complete day every block lights up again
    const fillOf = m => (isOn(m) && !all ? soft : colorOf(m)), inkOf = m => (isOn(m) && !all ? INK : inkFor(colorOf(m), T.dark));
    const press = (m, o, kid) => Button({ action: "mark", args: { id: m.id, on: !isOn(m) } }, ZStack({ background: fillOf(m), cornerRadius: 16, ...o }, kid));
    const pic = (m, font, party) => Icon(isOn(m) ? (all && party) || "check-circle" : m.icon, { font, style: "fill", color: inkOf(m), effect: { value: isOn(m) ? 1 : 0 }, label: isOn(m) ? "Tomado" : "Falta tomar" });
    const words = (m, o) => VStack({ align: "leading", spacing: 0, ...LEFT }, t(m.name, o, "bold", { color: inkOf(m), privacy: true, minScale: 0.7 }), t(isOn(m) ? (o === 13 ? "Feito" : "Desfazer") : m.when, 13, "regular", { color: inkOf(m), minScale: 0.7 }));
    const turn = (by, icon, label) => Button({ action: "theme", args: { by }, label }, ZStack({ width: 32, height: 32, background: soft, clip: "circle" }, Icon(icon, { font: 17, weight: "bold", color: INK })));
    // A key has an icon and no words, so its label says which item it is
    const key = (m, w, h) => Button({ action: "mark", args: { id: m.id, on: !isOn(m) }, label: (isOn(m) ? "Desfazer " : "Marcar ") + "remédio " + (MEDS.indexOf(m) + 1) },
      ZStack({ width: w, height: h, background: fillOf(m), cornerRadius: 14, ...(isOn(m) ? { border: { color: INK, width: 2 } } : {}) }, Icon(m.icon, { font: 20, style: "fill", color: inkOf(m) })));
    const share = (n, room = W - 32) => (room - 8 * (n - 1)) / n;   // the width of 1 of n equal blocks in a row

    if (f === "small") {
      const page = (ctx.state.pagina ?? 0) % PAGES, shown = PAGES > 1 ? MEDS.slice(page * PER_PAGE, (page + 1) * PER_PAGE) : MEDS;
      const sizes = PAGES > 1 ? [3, 2] : shown.length > 3 ? [3, shown.length - 3] : [shown.length], h = sizes.length > 1 ? 34 : 76;
      const next = Button({ action: "page", label: "Próximos remédios" }, ZStack({ width: share(3), height: 34, background: soft, cornerRadius: 14 }, Icon("caret-right", { font: 17, weight: "bold", color: INK })));
      // With pages, the last place is the page button and an empty place keeps its room
      const row = (items, i) => HStack({ spacing: 8 }, items.map(m => key(m, share(PAGES > 1 ? 3 : sizes[i]), h)),
        PAGES > 1 ? Array.from({ length: sizes[i] - items.length }, () => Spacer({ width: share(3), height: 34 })) : null, PAGES > 1 && i === 1 ? next : null);
      return VStack(root, VStack({ align: "leading", spacing: 0, padding: { horizontal: 4, top: 4 } }, t(all ? days : "Remédios", 15, "regular", { privacy: all }), big(left < 2 ? say(left) : "Faltam " + left, 17)), Spacer({ minLength: 0 }),
        VStack({ spacing: 8 }, deal(shown, sizes).map(row)));
    }
    if (f === "medium") {
      const cell = (m, w, h = 41) => press(m, { width: w, height: h, cornerRadius: 14 }, HStack({ spacing: 4, ...FULL, padding: { leading: 8 } }, ZStack({ width: 20, height: 24 }, pic(m, 17)), words(m, 13))), x = W - 48 - 294;
      // 6 items have widths of their own, more than 6 become keys, fewer share the row
      const widths = [104 + x, 88, 102, 94 + x, 84, 116], sizes = COUNT > 3 ? [Math.ceil(COUNT / 2), Math.floor(COUNT / 2)] : [COUNT];
      const rows = deal(MEDS, sizes).map(items => HStack({ spacing: 8 }, items.map(m => (COUNT > 6 ? key(m, share(items.length), 41) : COUNT === 6 ? cell(m, widths[MEDS.indexOf(m)]) : cell(m, share(items.length), sizes.length > 1 ? 41 : 90)))));
      return VStack(root, HStack({ spacing: 8, maxWidth: "infinity", height: 32 }, HStack({ ...LEFT, padding: { leading: 4 } }, big(left < 2 ? say(left) : missing, 20)), turn(-1, "caret-left", "Tema anterior"), turn(1, "palette", "Próximo tema")), Spacer({ minLength: 0 }),
        VStack({ spacing: 8 }, rows));
    }
    const wide = f === "extraWide", xl = f === "extraLarge", colW = wide ? (W - 64) / 2 : W - 32, u = (colW - 16) / 3, H1 = wide ? (H - 48) / 3 : xl ? 80 : 78;
    // Confetti, only on a complete day
    const confetti = HStack({ spacing: 4, height: 24, padding: { trailing: 4 }, label: "Festa" }, [30, 0, 60, 0, -40, 0, 15].map((turn, i) => { const fill = i % 3 === 2 ? INK : vivid(T.blocks[i % 6]);
      return VStack({ spacing: 0, height: 22 }, Spacer({ minLength: i % 2 ? 10 : 2 }), i % 2 ? Circle({ width: 7, height: 7, fill }) : RoundedRectangle({ width: 6, height: 10, radius: 2, rotation: turn, fill }), Spacer({ minLength: i % 2 ? 2 : 8 })); }));
    const head = HStack({ spacing: 8, align: "top", maxWidth: "infinity", height: 60 }, VStack({ align: "leading", spacing: 2, ...LEFT, padding: { leading: 4, top: 4 } }, t(all ? days : missing, 15, "regular", { privacy: true }), big(say(left), 28)),
      VStack({ align: "trailing", spacing: 4 }, HStack({ spacing: 8 }, turn(-1, "caret-left", "Tema anterior"), turn(1, "palette", "Próximo tema")), all ? confetti : t(T.name, 13, "regular", { height: 24, padding: { trailing: 4 } })));
    const one = (m, h = H1) => press(m, { width: u, height: h }, VStack({ align: "leading", spacing: 2, ...LEFT, padding: { leading: 12 } }, pic(m, 20), words(m, 15)));
    const slim = (m, h) => press(m, { width: u, height: h, cornerRadius: 14 }, HStack({ spacing: 4, ...FULL, padding: { leading: 8, trailing: 8 } }, ZStack({ width: 20, height: 24 }, pic(m, 17)), words(m, 13)));
    const broad = (m, span, h, party) => press(m, { width: u * span + 8 * (span - 1), height: h }, HStack({ spacing: 8, ...FULL, padding: { horizontal: 16 } }, words(m, 20), pic(m, 48, party)));
    const tall = (m, party) => press(m, { width: u, height: H1 * 2 + 8 }, VStack({ align: "leading", spacing: 8, ...FULL, padding: { horizontal: 12, vertical: 16 } }, pic(m, 48, party), Spacer({ minLength: 0 }), words(m, 15)));
    const grid = () => { const rows = ROWS[COUNT], h = (H1 * 3 + 16 - 8 * (rows.length - 1)) / rows.length, dealt = deal(MEDS, rows.map(r => r.length));
      return VStack({ spacing: 8 }, dealt.map((items, i) => HStack({ spacing: 8 }, items.map((m, k) => (rows[i][k] > 1 ? broad(m, rows[i][k], h, i ? "star" : "trophy") : rows.length > 3 && !wide ? slim(m, h) : one(m, h)))))); };
    const six = () => { const [a, b, c, d, e, g] = MEDS;
      return VStack({ spacing: 8 }, HStack({ spacing: 8 }, VStack({ spacing: 8 }, broad(a, 2, H1, "trophy"), HStack({ spacing: 8 }, one(c), one(d))), tall(b, "confetti")), HStack({ spacing: 8 }, one(e), broad(g, 2, H1, "star"))); };
    const bento = COUNT === 6 ? six() : grid();
    // The month: filled circle = all taken, outline = some taken, pale disc = today with nothing marked yet
    const calendar = room => { const p = partsOf(d), weeks = monthGrid(p.year, p.month), month = sayDay(d, "pt-BR", { month: "long" }), pitch = Math.floor((room - 46) / weeks.length), size = Math.min(26, pitch - 1);
      const cell = c => { const v = shareOf(c.day), whole = v >= 1, part = v > 0 && !whole; return ZStack({ maxWidth: "infinity", height: pitch, hidden: !c.inMonth },
        ZStack({ width: size, height: size }, whole ? Circle({ width: size, height: size, fill: INK, privacy: true }) : part ? Circle({ width: size - 2, height: size - 2, stroke: INK, lineWidth: 2, privacy: true }) : c.day === d ? Circle({ width: size, height: size, fill: soft }) : null,
          t(String(c.n), 13, c.day === d ? "bold" : "regular", { color: whole ? ground : INK, ...(c.day > d ? { opacity: 0.75 } : {}) }))); };
      return VStack({ spacing: 0, maxWidth: "infinity" }, HStack({ spacing: 4, height: 24, maxWidth: "infinity", padding: { horizontal: 4 } }, t(month[0].toUpperCase() + month.slice(1), 15, "semibold", LEFT), Icon("fire", { font: 15, style: "fill", color: INK }), t(days, 13, "semibold", { privacy: true })),
        HStack({ spacing: 0, height: 22, maxWidth: "infinity" }, weekdayLabels("pt-BR").map(l => t(l, 13, "regular", { maxWidth: "infinity" }))),
        weeks.map(week => HStack({ spacing: 0, maxWidth: "infinity" }, week.map(cell)))); };
    if (wide) return HStack({ ...root, spacing: 32 }, VStack({ align: "leading", spacing: 0, width: colW, maxHeight: "infinity" }, head, Spacer({ minLength: 8 }), calendar(236)), bento);
    return VStack(root, head, Spacer({ minLength: 8 }), bento, xl ? Spacer({ minLength: 8 }) : null, xl ? calendar(186) : null);
  },
  extraWide: ctx => widget.render(ctx),
  lockScreen: {
    circular: ctx => Gauge({ value: doneOf(ctx).length, max: MEDS.length, valueLabel: doneOf(ctx).length + "/" + MEDS.length, label: "Remédios", style: "circularCapacity", privacy: true }),
    rectangular: ctx => VStack({ align: "leading", spacing: 3, ...LEFT }, HStack({ spacing: 4 }, Icon("pill", { font: 14, style: "fill" }), Text("Remédios", { font: 15, weight: "semibold" })),
      Text(doneOf(ctx).length + " de " + MEDS.length + " tomados", { font: 15, lineLimit: 1, privacy: true }), Progress({ value: doneOf(ctx).length, total: MEDS.length, privacy: true })),
    inline: ctx => Text("Remédios: " + doneOf(ctx).length + " de " + MEDS.length, { privacy: true }),
  },
};
