// 読みがな検索・用語から問題へ・お気に入り・50問の模擬試験・数式と表
const { chromium, ck, OFF, run } = require('./lib');
run(async()=>{const b=await chromium.launch();const c=await b.newContext({viewport:{width:390,height:844}});const p=await c.newPage();p.setDefaultTimeout(8000);const errs=[];p.on('pageerror',e=>errs.push(e.message));
const T=s=>p.textContent(s);await p.goto(OFF);await p.waitForSelector('#toka');
// 数式と表
const M=await p.evaluate(()=>{const t=x=>mathParse(x).t,bad=x=>{try{mathParse(x);return false}catch(e){return true}};return [t('\\frac{a+b}{2}'),t('x_i^2'),t('\\mat{1,2;3,4}'),t('\\sum_{i=1}^{n}x_i'),['\\frac{1}','\\foo','x^','\\mat{1,2;3}','{a'].every(bad),tx('<b>$a<b$'),plain('平均 $\\bar{x}$ は')]});
ck('数式の文字',JSON.stringify(M.slice(0,5))===JSON.stringify(['(a+b)/2','x_i^2','[1, 2; 3, 4]','Σ[i=1〜n]x_i',true]),JSON.stringify(M));ck('数式でもHTMLを無害にする',M[5].startsWith('&lt;b&gt;')&&!/<b>/.test(M[5]));ck('文字だけの形',M[6]==='平均 xバー は');
await p.evaluate(()=>{KL=[QA[0]];KI=0;KR=0;KW=[];RETS=[];kaShow()});ck('問題文の表と数式、選択肢5つ',await p.evaluate(()=>!!document.querySelector('.kq table.sc')&&!!document.querySelector('.kq .math')&&document.querySelectorAll('.opt').length===5));await p.click('.opt >> nth=0');ck('質問文に数式の記号が残らない',!/\$|\\/.test(await p.getAttribute('[data-ask]','data-ask')));await p.screenshot({path:'/tmp/ds-math.png',fullPage:true});await p.click('#logo');
await p.evaluate(()=>{KL=[QA[1]];KI=0;KR=0;KW=[];RETS=[];kaShow()});ck('図',await p.evaluate(()=>{const s=document.querySelector('.kq svg.fig');return !!s&&s.getAttribute('aria-label')==='仮の図の説明'&&s.querySelectorAll('.fp').length===2&&s.querySelectorAll('.fb,.fx').length===2&&s.getBoundingClientRect().width>250}));await p.click('.opt >> nth=0');ck('質問文に図の説明',(await p.getAttribute('[data-ask]','data-ask')).includes('仮の図の説明'));await p.click('#logo');
// 読みがな
await p.click('#todict');const S=async q=>{await p.fill('#dq',q);return p.$$eval('#dlist .dt',a=>a.slice(0,4).map(x=>x.textContent.trim()))};
for(const [q,w] of [['かせつ','仮説'],['じゅうようぎょう','KPI'],['kpi','KPI']]){const r=await S(q);ck('yomi '+q,r.some(x=>x.includes(w)),r.join('/'));}
// 用語→問題→戻る
await S('仮説');await p.click('#dlist .drow >> nth=0');await p.waitForSelector('#tqs .drow');const more=await p.$('#tqmore');ck('さらに表示がある',!!more);await p.click('#tqmore');ck('more',(await p.$$('#tqs .drow')).length>5);
const id=await p.getAttribute('#tqs .drow >> nth=0','data-tq');await p.click(`#tqs [data-tq="${id}"]`);ck('peek',/問 1 \/ 1/.test(await T('#no'))&&await p.evaluate(()=>document.getElementById('ov').hidden));await p.click('.opt >> nth=0');await p.click('#next');ck('back to term',!(await p.evaluate(()=>document.getElementById('ov').hidden))&&(await T('h1.term')).includes('仮説'));
await p.waitForTimeout(150);await p.click('#ovclose');ck('dict restored',(await p.inputValue('#dq'))==='仮説');
// 演習の途中から寄り道（入れ子）
await p.click('#logo');await p.click('#toka');await p.click('#kgo');await p.click('.opt >> nth=1');await p.click('#next');await p.click('.opt >> nth=1');const sc=await T('#sc');
await p.click('#fb .sib .tl >> nth=0');await p.waitForSelector('#tqs .drow');await p.click('#tqs .drow >> nth=0');await p.click('#quit');ck('quit returns',!(await p.evaluate(()=>document.getElementById('ov').hidden)));await p.waitForTimeout(150);
await p.click('#tqs .drow >> nth=0');await p.click('.opt >> nth=0');await p.click('#fb .sib .tl >> nth=0');await p.waitForSelector('#tqs .drow');await p.click('#tqs .drow >> nth=0');await p.click('.opt >> nth=0');await p.click('#next');await p.waitForTimeout(150);await p.click('#ovclose');await p.click('#next');await p.waitForTimeout(150);await p.click('#ovclose');
ck('session kept',(await T('#no')).includes('問 2 / 5')&&(await T('#sc'))===sc,await T('#no'));
// お気に入り
await p.click('#fb [data-fav]');ck('fav on',(await T('#fb [data-fav]')).includes('★'));for(let i=0;i<3;i++){await p.click('#next');await p.click('.opt >> nth=0');}await p.click('#next');ck('result',/\/ 5/.test(await T('.score')));
await p.click('#kmenu');await p.check('input[name=km][value=long]');ck('長文の絞り込み',(await T('#kcnt')).includes('13問'));
await p.check('input[name=km][value=fav]');ck('fav pool',(await T('#kcnt')).includes('1問'));await p.click('#kgo');ck('fav run',/1 \/ 1/.test(await T('#no')));await p.reload();await p.waitForSelector('#toka');ck('fav persists',await p.evaluate(()=>Object.keys(QFAV).length===1&&Object.keys(FAV).length===0));
// 50問
await p.click('#tomock');await p.check('input[name=mk][value=half]');await p.click('#mgo');ck('50q',await p.evaluate(()=>MK.a.length===50&&MK.b.length===0&&new Set(mockIds(MK)).size===50),await T('#no'));ck('50min',/^残り (50:00|49:5\d)/.test(await T('#sc')),await T('#sc'));
ck('ch mix',await p.evaluate(()=>{for(let i=0;i<30;i++){const c={};mockStart();MK.a.forEach(x=>{const k=qById(x[0]).ch;c[k]=(c[k]||0)+1});for(const k in MKA)if(Math.abs((c[k]||0)-MKA[k]/2)>.5)return false}return true}));
await p.click('.opt >> nth=0');await p.click('#mpause');ck('menu',/50問・50分/.test(await T('#box > .box')),await T('#box > .box'));await p.click('#mres');await p.evaluate(()=>{MK.el=mLim(MK)-1200});await p.waitForSelector('.score');ck('half timeup',(await T('#box')).includes('50分（時間切れ）'));
await p.click('#mmenu');ck('hist',(await T('#box')).includes('時間切れ / 50分'));await p.check('input[name=mk][value=full]');await p.click('#mgo');ck('full',await p.evaluate(()=>mockIds(MK).length===100&&mLim(MK)===6000000));
ck('エラーなし',!errs.length,errs);await b.close();});
