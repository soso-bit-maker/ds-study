// 本物の教材：全部の用語と問題を1つずつ開き、表示の崩れやエラーがないか確かめる
const { chromium, ck, run } = require('./lib');
run(async () => {
  const b = await chromium.launch(), errs = [], p = await (await b.newContext({ viewport: { width: 360, height: 780 } })).newPage(); p.on('pageerror', e => errs.push(e.message));
  await p.goto('file://' + process.env.DS_REALHTML); await p.waitForSelector('#todict'); await p.screenshot({ path: '/tmp/ds-real-home.png', fullPage: true });
  const r = await p.evaluate(() => {
    const o = { n: TERMS.length, q: QA.length, over: [], raw: [] }, wide = () => document.documentElement.scrollWidth > innerWidth, raw = e => /\$|\\[a-z]|undefined|NaN/.test(e.innerText);
    TERMS.forEach(t => { DS = [t.id]; renderTerm(); if (document.getElementById('ovbody').scrollWidth > innerWidth) o.over.push(t.id); if (raw(document.getElementById('ovbody'))) o.raw.push(t.id); }); DS = []; renderTerm();
    TERMS.forEach(t => ['def', 'rev', 'tf'].forEach(f => { QF = f; list = [t]; base = 1; idx = 0; right = 0; wrong = []; retried = {}; mode = 'n'; show(); answer(cur, -1); if (wide()) o.over.push(t.id + f); if (raw(document.getElementById('box'))) o.raw.push(t.id + f); }));
    QA.forEach(q => { RETS = []; KL = [q]; KI = 0; KR = 0; KW = []; kaShow(); document.querySelector('#idk').click(); if (wide()) o.over.push(q.id); if (raw(document.getElementById('box'))) o.raw.push(q.id); });
    home(); return o; });
  ck('用語と問題がある', r.n > 0 && r.q > 0, r.n + '語・' + r.q + '問'); ck('横にはみ出さない', !r.over.length, r.over.slice(0, 9)); ck('数式の書き方が残っていない', !r.raw.length, r.raw.slice(0, 9)); ck('エラーなし', !errs.length, errs); await b.close();
});
