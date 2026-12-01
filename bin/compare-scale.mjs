#!/usr/bin/env node
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const items = JSON.parse(readFileSync(join(dirname(fileURLToPath(import.meta.url)), "../data/scale-269.json"), "utf8"));
const [aQuery, bQuery] = process.argv.slice(2);
if (!aQuery || !bQuery) {
  console.log(`Loaded ${items.length} verified real-world scale entries. Usage: node bin/compare-scale.mjs <itemA> <itemB>`);
  process.exit(0);
}
const find = q => items.find(x => x.id === q.toLowerCase() || x.name.toLowerCase().includes(q.toLowerCase()));
const a = find(aQuery), b = find(bQuery);
if (!a || !b) {
  console.error("Could not match both items. Try IDs like: sun, earth, jupiter, texas, alaska, blue-whale, megalodon, burj-khalifa, germany, japan");
  process.exit(1);
}
if (a.domainType !== b.domainType) {
  console.error(`Domain mismatch: ${a.name} (${a.unit}) vs ${b.name} (${b.unit})`);
  process.exit(1);
}
const [big, small] = a.value >= b.value ? [a, b] : [b, a];
const ratio = (big.value / small.value).toFixed(2);
console.log(`${big.name} (${big.value.toLocaleString()} ${big.unit}) is ${ratio}x ${small.name} (${small.value.toLocaleString()} ${small.unit})`);
console.log(`  • ${big.name}: ${big.fact}`);
console.log(`  • ${small.name}: ${small.fact}`);
console.log(`  • 1:1 3D view: https://playsizecomparison.com/${a.domainType === "area" ? "country-size-comparison-game" : ""}#compare=${a.id},${b.id}`);
