import assert from "node:assert/strict";
import { test } from "node:test";
import { readWidget, walk } from "../scripts/lib/widget-source.mjs";

const { widget, meds, themes, ratio, inkFor, themeOf, dayOf } = readWidget();
const SIZES = { small: [162, 162], medium: [342, 162], large: [342, 358], extraLarge: [342, 554], extraWide: [742, 358] };
const ids = meds.map((m) => m.id);
const at = (iso) => new Date(`${iso}-03:00`).getTime();

const context = (state = {}, { family = "large", now = at("2026-12-16T09:00:00") } = {}) => ({
  state: { ...structuredClone(widget.initialState), ...state },
  family, now, width: SIZES[family][0], height: SIZES[family][1], timeZone: "America/Belem", locale: "pt-BR",
});
const mark = (ctx, id, on = true) => widget.actions.mark(ctx, { id, on });
const textOf = (tree) => walk(tree).filter((n) => n.type === "Text").map((n) => n.children.join(""));
const buttons = (tree, action) => walk(tree).filter((n) => n.type === "Button" && n.props.action === action);

test("each theme is well formed", () => {
  assert.equal(themes.length, 24);
  assert.equal(new Set(themes.map(([name]) => name)).size, themes.length);
  for (const [name, list, map] of themes) {
    const colors = list.split(" ");
    assert.ok(colors.every((c) => /^[0-9A-F]{6}$/.test(c)), name);
    assert.equal(map.length, 8, name);
    assert.ok(map.every((i) => i < colors.length), name);
  }
});

test("text reaches 4.5:1 on every ground and block, and blocks stand out from the ground", () => {
  themes.forEach(([name], tema) => {
    const { ground, pop, blocks, dark } = themeOf({ state: { tema } });
    for (const color of [ground, pop, ...blocks]) assert.ok(ratio(inkFor(color, dark), color) >= 4.5, `${name}: text on ${color}`);
    for (const block of blocks) assert.ok(ratio(block, ground) >= 1.15, `${name}: ${block} on ${ground}`);
  });
});

test("every size, theme and count renders, with all items tappable", () => {
  for (const family of Object.keys(SIZES)) {
    for (let tema = 0; tema < themes.length; tema++) {
      for (let count = 0; count <= ids.length; count++) {
        const ctx = context({ tema }, { family });
        ids.slice(0, count).forEach((id) => mark(ctx, id));
        const marks = buttons(widget.render(ctx), "mark");
        assert.deepEqual(marks.map((b) => b.props.args.id).sort(), [...ids].sort());
        assert.equal(marks.filter((b) => !b.props.args.on).length, count);
      }
    }
  }
});

test("1 to 12 items: none is hidden, and the day can be completed in every size", () => {
  for (let count = 1; count <= 12; count++) {
    const { widget: w, meds: items } = readWidget(count);
    for (const family of Object.keys(SIZES)) {
      const ctx = context({ pagina: 0 }, { family });
      const seen = new Set();
      for (let page = 0; page < 12; page++) {
        for (const button of buttons(w.render(ctx), "mark")) seen.add(button.props.args.id);
        if (!buttons(w.render(ctx), "page").length) break;
        w.actions.page(ctx);
      }
      assert.equal(seen.size, count, `${family} with ${count}`);
      items.forEach((m) => w.actions.mark(ctx, { id: m.id, on: true }));
      assert.ok(textOf(w.render(ctx)).includes("Zerou o dia!"), `${family} with ${count}`);
    }
  }
});

test("a count outside 1 to 12 fails loudly instead of hiding an item", () => {
  assert.throws(() => readWidget(0), /1 to 12/);
  assert.throws(() => readWidget(13), /1 to 12/);
});

test("a tap marks, a second tap undoes, and a stale tap changes nothing", () => {
  const ctx = context();
  mark(ctx, ids[0]);
  mark(ctx, ids[0]);
  assert.equal(ctx.state.tomados.length, 1);
  mark(ctx, ids[0], false);
  assert.equal(ctx.state.tomados.length, 0);
});

test("the headline follows the count", () => {
  const ctx = context();
  assert.ok(textOf(widget.render(ctx)).includes("Faltam 6 remédios"));
  ids.slice(1).forEach((id) => mark(ctx, id));
  assert.ok(textOf(widget.render(ctx)).includes("Falta 1 remédio"));
  mark(ctx, ids[0]);
  assert.ok(textOf(widget.render(ctx)).includes("Zerou o dia!"));
  assert.ok(textOf(widget.render(ctx)).includes("1 dia seguido"));
});

test("the list resets at local midnight and the calendar keeps the day", () => {
  const ctx = context({}, { family: "extraLarge", now: at("2026-12-16T23:59:00") });
  ids.forEach((id) => mark(ctx, id));
  ctx.now = at("2026-12-17T00:01:00");
  const text = textOf(widget.render(ctx));
  assert.ok(text.includes("Faltam 6 remédios"));
  assert.ok(text.includes("1 dia seguido"));
  assert.equal(ctx.state.hist[dayOf(at("2026-12-16T12:00:00"), ctx.timeZone)], 1);
});

test("the streak ignores an open today and breaks on a partial day", () => {
  const today = dayOf(at("2026-12-16T09:00:00"), "America/Belem");
  const days = (hist) => textOf(widget.render(context({ hist }, { family: "extraLarge" })));
  assert.ok(days({ [today - 1]: 1, [today - 2]: 1 }).includes("2 dias seguidos"));
  assert.ok(days({ [today - 1]: 0.5, [today - 2]: 1 }).includes("0 dias seguidos"));
});

test("the calendar fits months of 4, 5 and 6 weeks", () => {
  for (const [month, last] of [["2026-02", 28], ["2026-12", 31], ["2026-08", 31]]) {
    const text = textOf(widget.render(context({}, { family: "extraLarge", now: at(`${month}-10T09:00:00`) })));
    assert.ok(text.includes(String(last)), month);
  }
});

test("themes go round in both directions", () => {
  const ctx = context();
  widget.actions.theme(ctx, { by: -1 });
  assert.equal(ctx.state.tema, themes.length - 1);
  widget.actions.theme(ctx, { by: 1 });
  assert.equal(ctx.state.tema, 0);
});

test("the Lock Screen shows the count and no names", () => {
  for (const draw of Object.values(widget.lockScreen)) {
    const said = JSON.stringify(draw(context()));
    for (const { name } of meds) assert.ok(!said.includes(name), name);
  }
});
