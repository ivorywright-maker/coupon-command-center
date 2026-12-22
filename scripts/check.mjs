// Checks data/deals.json before the site goes live. If anything is off, the old version stays up.
import { readFileSync } from "node:fs";
const file = process.argv[2] || new URL("../data/deals.json", import.meta.url);
const bad = [], say = (id, m) => bad.push(`${id}: ${m}`);
const isDay = s => /^\d{4}-\d{2}-\d{2}$/.test(s) && !isNaN(Date.parse(s));
const money = n => typeof n === "number" && isFinite(n) && n >= 0 && n < 2000;
let b;
try { b = JSON.parse(readFileSync(file, "utf8")); } catch (e) { console.error("Not valid JSON:", e.message); process.exit(1); }
if (!isDay(b.updated)) say("board", "updated must be YYYY-MM-DD");
else if (Date.parse(b.updated) > Date.now() + 864e5) say("board", "updated is in the future");
if (!Array.isArray(b.dg5) || b.dg5.length !== 2 || !b.dg5.every(isDay)) say("board", 'dg5 must be two dates; use ["2000-01-01","2000-01-01"] for none');
const deals = Array.isArray(b.deals) ? b.deals : [];
if (deals.length < 15) say("board", `only ${deals.length} deals; a real week has far more`);
const seen = new Set();
for (const d of deals) {
  const id = d.id || "(no id)";
  if (!d.id || seen.has(d.id)) say(id, "id missing or used twice");
  seen.add(d.id);
  for (const k of ["store", "cat", "title", "how", "src"]) if (typeof d[k] !== "string" || !d[k].trim() || /[<>]/.test(d[k])) say(id, `${k} missing or has < or >`);
  if ((d.how || "").length > 320) say(id, "how is over 320 characters");
  if (/^(online|other area):|from a deal tracker/i.test(d.how || "")) say(id, "put area and source in area and src, not in how");
  for (const k of ["shelf", "pre", "pay"]) if (!money(d[k])) say(id, `${k} must be a dollar number`);
  if (!Array.isArray(d.back) || d.back.some(x => !x || typeof x.label !== "string" || !money(x.amount))) { say(id, "back must be a list of {label, amount}"); continue; }
  const dep = d.back.filter(x => /deposit/i.test(x.label)).reduce((a, x) => a + x.amount, 0), back = d.back.reduce((a, x) => a + x.amount, 0);
  if (d.pay > d.pre + dep + 0.011) say(id, `pay ${d.pay} is more than pre ${d.pre} plus deposit`);
  if (d.pre > d.shelf + 0.011) say(id, `pre ${d.pre} is more than shelf ${d.shelf}`);
  if (back > d.pay * 1.5 + 3) say(id, `gets back ${back} on a ${d.pay} purchase; check the math`);
  if (!["store", "online"].includes(d.area)) say(id, "area must be store or online");
  if (d.area === "online" && !isDay(d.seen)) say(id, "online deals need seen, the day the price was read");
  if (d.online !== undefined && d.online !== true) say(id, "online is true or left out");
  if (dep && /deposit/i.test(d.how || "")) say(id, "leave the can deposit out of how; the page adds it");
  if (d.also !== undefined && (!Array.isArray(d.also) || !d.also.length || d.also.length > 4 || d.also.some(x => !x || typeof x.src !== "string" || !x.src.trim() || /[<>]/.test(x.src) || x.src === d.src || !/^https:\/\/[^\s"'<>]+$/.test(x.url || "")))) say(id, "also must list 1 to 4 other sites as {src, url}");
  if (typeof d.tax !== "boolean") say(id, "tax must be true or false");
  if (d.exp !== "" && (!isDay(d.exp) || d.exp < b.updated)) say(id, 'exp must be a date on or after updated, or "" if none is posted');
  if (!/^https:\/\/[^\s"'<>]+$/.test(d.url || "")) say(id, "url must start with https://");
}
if (bad.length) { console.error(`${bad.length} problem(s):\n` + bad.join("\n")); process.exit(1); }
const by = {};
for (const d of deals) by[d.src] = (by[d.src] || 0) + 1;
const [top, n] = Object.entries(by).sort((a, b) => b[1] - a[1])[0];
if (n / deals.length > 0.65) console.log(`Note: ${Math.round(n / deals.length * 100)}% of deals come from ${top}. Look at more sites.`);
console.log(`OK: ${deals.length} deals, checked ${b.updated}`);
