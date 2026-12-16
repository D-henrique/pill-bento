// widget/widget.js is a plain script for the widget host, not a module.
// This is the one place that reads it, so themes and items have a single source.
import fs from "node:fs";
import vm from "node:vm";

const FILE = new URL("../../widget/widget.js", import.meta.url);

/** A stand-in for the host: every node type becomes { type, props, children }. */
const NODES = ["Text", "Icon", "Button", "VStack", "HStack", "ZStack", "Spacer", "Circle", "RoundedRectangle", "Gauge", "Progress"];
const isNode = (x) => Boolean(x?.type && x.children);
const node = (type) => (...args) => {
  const flat = args.flat(Infinity).filter((x) => x !== null && x !== undefined && x !== false);
  const props = Object.assign({}, ...flat.filter((x) => typeof x === "object" && !isNode(x)));
  return { type, props, children: flat.filter((x) => typeof x !== "object" || isNode(x)) };
};

/** Reads the widget. With `count`, the demo items give way to that many test items. */
export function readWidget(count) {
  let source = fs.readFileSync(FILE, "utf8");
  if (count !== undefined) {
    const items = Array.from({ length: count }, (_, i) => ({ id: `med${i + 1}`, name: `Item ${i + 1}`, icon: "pill", when: "Manhã" }));
    source = source.replace(/const MEDS = \[[\s\S]*?\n\];/, () => `const MEDS = ${JSON.stringify(items)};`);
  }
  const context = vm.createContext({ Intl, ...Object.fromEntries(NODES.map((type) => [type, node(type)])) });
  vm.runInContext(`${source}\n;globalThis.out = { widget, MEDS, THEMES, A, N, ratio, inkFor, themeOf, dayOf };`, context);
  const { MEDS: meds, THEMES: themes, ...rest } = context.out;
  const themeSource = source.slice(source.indexOf("const A ="), source.indexOf("const FULL")).trim();
  return { source: source.trim(), themeSource, meds, themes, ...rest };
}

/** Every node of a tree, the root first. */
export const walk = (tree) => [tree, ...tree.children.filter(isNode).flatMap(walk)];
