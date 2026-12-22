// 教材（content/*.json）の検査。使い方： node tools/check.mjs ../ds-study-data
import fs from "node:fs"; import path from "node:path"; import { fileURLToPath } from "node:url";
const app = path.resolve(path.dirname(fileURLToPath(import.meta.url)), ".."), dir = path.join(path.resolve(process.argv[2] || path.join(app, "../ds-study-data")), "content");
const src = fs.readFileSync(path.join(app, "app.js"), "utf8"), i = src.indexOf("function checkContent("), checkContent = new Function(src.slice(i, src.indexOf("\n}", i) + 2) + "; return checkContent;")();
const k0 = src.indexOf("function mathParse("), mathParse = new Function(src.slice(k0, src.indexOf("\n}", k0) + 2) + "; return mathParse;")();
const D = {}; let ng = 0; const bad = (m) => { ng++; console.log("誤り：" + m); };
for (const f of ["meta", "terms", "abbr", "explain", "qa", "qb", "yomi"]) { try { D[f] = JSON.parse(fs.readFileSync(path.join(dir, f + ".json"), "utf8")); checkContent(f, D[f]); } catch (e) { bad(f + ".json：" + e.message); } }
if (!ng) {
  const T = new Set(D.terms.map((t) => t.id)), nm = {};
  for (const t of D.terms) { if (!D.meta.chapters[t.ch] || !D.meta.sections[t.sec]) bad(t.id + " の章か節がありません"); if (!D.explain.items[t.id]) bad(t.id + " " + t.term + " の解説がありません"); if (/[一-龥]/.test(t.term) && !D.yomi.items[t.id]) bad(t.id + " " + t.term + " の読みがながありません"); if (nm[t.term]) bad(t.term + " が2つあります"); nm[t.term] = 1; }
  for (const k of ["explain", "yomi"]) for (const id of Object.keys(D[k].items)) if (!T.has(id)) bad(k + " の " + id + " にあたる用語がありません");
  for (const q of [...D.qa.items, ...D.qb.items]) for (const t of q.t || []) if (!T.has(t)) bad(q.id + " の関係する用語 " + t + " がありません");
  // 図（fig）：説明があるか、点や線が軸の範囲に入っているか
  for (const q of D.qa.items) if (q.fig) { const f = q.fig, w = q.id + " の図"; if (!f.alt || !f.x || !f.y || !Array.isArray(f.m)) { bad(w + "の項目が足りません"); continue; } const inn = (v, a) => typeof v === "number" && v >= a.r[0] && v <= a.r[1]; for (const m of f.m) { const ok = m[0] === "pts" || m[0] === "line" ? m[1].every((p) => inn(p[0], f.x) && inn(p[1], f.y)) : m[0] === "bar" ? m[1].every((p) => inn(p[0], f.x) && inn(p[1], f.x) && inn(p[2], f.y)) : m[0] === "box" ? inn(m[1], f.y) && m[2].length === 5 && m[2].every((v, i) => inn(v, f.x) && (!i || v >= m[2][i - 1])) : m[0] === "txt" ? inn(m[1], f.x) && inn(m[2], f.y) : false; if (!ok) bad(w + "の " + m[0] + " が正しくありません"); } }
  // 数式（$…$）の書き方と、| で書いた表の列の数
  const walk = (x, w) => { if (typeof x === "string") { const n = (x.match(/\$/g) || []).length; if (n % 2) bad(w + " の $ の数が合いません"); for (const m of x.matchAll(/\$([^$\n]+)\$/g)) try { mathParse(m[1]); } catch (e) { bad(w + " " + e.message); } let c = 0; for (const l of x.split("\n")) { if (l[0] !== "|") { c = 0; continue; } const k = l.replace(/^\||\|$/g, "").split("|").length; if (c && k !== c) bad(w + " の表の列の数がそろっていません"); c = k; } } else if (x && typeof x === "object") for (const k of Object.keys(x)) walk(x[k], w + "." + k); };
  for (const t of D.terms) walk(t, t.id); for (const id of Object.keys(D.explain.items)) walk(D.explain.items[id], "解説 " + id); for (const q of [...D.qa.items, ...D.qb.items]) walk(q, q.id);
  for (const [n, a] of [["選択問題", D.qa.items], ["事例問題", D.qb.items]].filter((x) => x[1].length)) { const L = a.filter((q) => q.c.every((c, k) => k === q.a || c.length < q.c[q.a].length)).length; console.log(`${n} ${a.length}問：正解だけが一番長い問題 ${L}問（${Math.round(L / a.length * 100)}%。偏りがなければ20〜30%）`); }
  console.log(`用語 ${D.terms.length}語`);
}
console.log(ng ? ng + "件の誤りがあります" : "誤りはありません"); process.exit(ng ? 1 : 0);
