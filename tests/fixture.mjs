// テスト用の仮の教材を作る（9章・90節・900語・選択問題180問）。本物の教材の量や内容が変わっても、テストが影響を受けないようにする
// 使い方： node tests/fixture.mjs <出力フォルダ>
import fs from "node:fs"; import path from "node:path";
const out = path.join(process.argv[2], "content"); fs.mkdirSync(out, { recursive: true });
const chapters = {}, sections = [], terms = [], explain = {}, yomi = {}, qa = [];
const pad = (n) => String(n).padStart(4, "0"), W = ["あか", "みどり", "きいろ", "むらさき", "しろ", "くろ", "みずいろ", "はいいろ", "ちゃいろ", "ももいろ"];
for (let c = 1; c <= 9; c++) {
  chapters[c] = `第${c}章 仮の章${c}`;
  for (let s = 1; s <= 10; s++) {
    const sec = sections.length; sections.push(`${c}-${s} 仮の節${c}の${s}`);
    for (let k = 0; k < 10; k++) {
      const n = terms.length + 1, id = "t" + pad(n), nm = `用語${pad(n)}番`;
      terms.push({ id, ch: c, sec, term: nm, key: `${W[k]}の要点${n}`, mean: `${W[k]}色の箱に入っている、${n}番目の仮の説明文。`, book: k % 3, imp: k < 3 ? 2 : k < 7 ? 1 : 0 });
      explain[id] = { short: `${nm}は、${W[k]}色の箱に入っている仮の用語です。`, points: [`用語${pad(n % 900 + 1)}番と一緒に使うことが多く、組み合わせて覚えると分かりやすくなる。`], src: { official: "p." + n } }; yomi[id] = `ようご${W[k]}${n}`;
    }
    for (let k = 1; k <= 2; k++) qa.push({ id: `q${c}-${s}-0${k}`, ch: c, sec, q: `仮の問題 ${c}-${s}-${k}。正しいものはどれか。`, c: ["正解の文", "誤りの文その1", "誤りの文その2", "誤りの文その3"], a: 0, e: ["正しい。理由", "誤り1の理由", "誤り2の理由", "誤り3の理由"], t: [terms[sec * 10].id, terms[sec * 10 + 1].id], p: "仮のポイント" });
  }
}
// 特別な用語・問題（検索、数式、表、選択肢の数）
Object.assign(terms[0], { term: "仮説", key: "仮の答え" }); yomi.t0001 = "かせつ"; Object.assign(terms[1], { term: "KPI（重要業績評価指標）", key: "途中の指標" }); yomi.t0002 = "けーぴーあい|じゅうようぎょうせきひょうかしひょう";
Object.assign(terms[2], { mean: "平均は $\\bar{x}=\\frac{1}{n}\\sum_{i=1}^{n}x_i$ で求める仮の説明文。" });
Object.assign(qa[0], { q: "次の表の平均はどれか。$\\bar{x}$ を求める。\n|値|個数|\n|1|2|\n|4|1|", c: ["$2$", "$\\frac{5}{2}$", "$3$", "$\\sqrt{2}$", "$4$"], e: ["正しい。$\\frac{1\\times2+4}{3}=2$", "誤り", "誤り", "誤り", "誤り"], t: ["t0001", "t0002"] });
qa[1].fig = { alt: "仮の図の説明", x: { r: [0, 10], t: [0, 5, 10], l: "横" }, y: { r: [0, 10], t: [0, 5, 10], l: "縦" }, m: [["pts", [[1, 2], [3, 4]]], ["line", [[0, 0], [10, 10]], "A"], ["bar", [[0, 5, 3]]], ["box", 5, [1, 2, 3, 4, 5]], ["txt", 5, 5, "B"]] };
qa.filter((q) => q.ch === 9).slice(0, 13).forEach((q) => (q.lg = 1));   // 長文の問題
qa.filter((q, i) => i && i < 8).forEach((q) => q.t.push("t0001"));
const w = (f, d) => fs.writeFileSync(path.join(out, f + ".json"), JSON.stringify(d));
w("meta", { version: 1, chapters, sections, books: [{ id: "official", short: "本A", title: "仮の本A" }, { id: "text", short: "本B", title: "仮の本B" }] });
w("terms", terms); w("explain", { version: 1, items: explain }); w("yomi", { version: 1, items: yomi }); w("qa", { version: 1, items: qa }); w("qb", { version: 1, items: [] }); w("abbr", { KPI: "Key Performance Indicator" });
