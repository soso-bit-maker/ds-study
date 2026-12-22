// 模擬試験（100問・100分）
const { chromium, ck, OFF, run } = require('./lib');
run(async()=>{const b=await chromium.launch();const c=await b.newContext({viewport:{width:390,height:844}});const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
const T=s=>p.textContent(s);await p.goto(OFF);await p.waitForSelector('#tomock');ck('事例問題のボタンは出ない',!(await p.$('#tokb')));
await p.click('#tomock');await p.click('#mgo');
ck('章ごとの配分',await p.evaluate(()=>{const c={};MK.a.forEach(x=>{const q=qById(x[0]);c[q.ch]=(c[q.ch]||0)+1});return new Set(mockIds(MK)).size===100&&JSON.stringify(c)===JSON.stringify(MKA)&&Object.values(MKA).reduce((a,b)=>a+b)===MKN}));
ck('9章は長文を12問以上',await p.evaluate(()=>{for(let i=0;i<20;i++){mockStart();const n=MK.a.filter(x=>qById(x[0]).lg).length;if(n<12||n>13)return false}return true}));
const pick=(ok)=>p.evaluate(ok=>{const x=mockAt(MK,MK.i);const o=ok?x.q.a:(x.q.a+1)%x.q.c.length;document.querySelector(`.opt[data-o="${o}"]`).click();},ok);
let ex=0;
for(let i=0;i<98;i++){const ok=i%3!==0;await pick(ok);if(ok)ex++;if(i===4){await pick(false);await pick(true);}if(i===5||i===50)await p.click('#mflag');
 if(i===7)ck('答えが見えない',!(await p.$('.opt.ok'))&&!(await p.$('.okm')));
 if(i===20){await p.waitForTimeout(2300);const e1=await p.evaluate(()=>MK.el);ck('ticks',e1>800,e1);await p.click('#mpause');await p.waitForTimeout(1500);const e2=await p.evaluate(()=>MK.el);await p.waitForTimeout(1500);ck('paused',e2===await p.evaluate(()=>MK.el));
  await p.click('#mback');ck('home resume',(await T('#tomk')).includes('再開'));const o=await p.evaluate(()=>JSON.stringify(MK.a));await p.reload();await p.waitForSelector('#tomock');await p.click('#tomock');await p.click('#mres');
  ck('reload keeps',o===await p.evaluate(()=>JSON.stringify(MK.a))&&(await p.evaluate(()=>MK.i))===20&&!!(await p.$('.opt.sel')));
  await p.click('#dictbtn');const e3=await p.evaluate(()=>MK.el);await p.waitForTimeout(1500);ck('dict pauses',e3===await p.evaluate(()=>MK.el));await p.click('#logo');await p.click('#tomock');await p.click('#mres');}
 i%2?await p.click('#mnext'):await p.keyboard.press('ArrowRight');}
await p.click('#mfin');ck('未解答の知らせ',(await T('#box')).includes('未解答 2問'));const d0=await p.evaluate(()=>(DAYS[dkey()]||[0])[0]);await p.click('#mdo');
ck('score',(await T('.score')).startsWith(ex+'%'),(await T('.score'))+' '+ex);ck('合格の目安',(await T('.res')).includes('正答率80%')&&(await T('.res')).includes('あと'+(80-ex)+'%'),await T('.res'));ck('days +98',(await p.evaluate(()=>DAYS[dkey()][0]))-d0===98);ck('科目の区分が残っていない',!/科目|IRT|1000点/.test(await T('#box')));
await p.screenshot({path:'/tmp/ds-m6png.png',fullPage:true});
await p.click('[data-rv="0"]');ck('review',(await T('.res')).includes('×'));await p.evaluate(()=>mockReview(LS.get('mocklast'),99));ck('last unanswered',(await T('.res')).includes('未解答'));await p.click('#rlist');
await p.reload();await p.waitForSelector('#tomock');await p.click('#tomock');await p.click('#mlast');ck('last result reload',(await T('#box')).includes('弱点'));
await p.click('#mmenu');await p.click('#mgo');await pick(true);await p.evaluate(()=>{MK.el=mLim(MK)-1500});await p.waitForSelector('.score',{timeout:6000});ck('timeup',(await T('#box')).includes('時間切れ'));ck('score 1/100',(await T('.score')).startsWith('1%'));
await p.click('[data-mw] >> nth=0');ck('weak practice',/問題演習　問 1/.test(await T('#no')),await T('#no'));
await p.click('#logo');await p.click('#torec');ck('records',(await T('#box')).includes('これまでの模擬試験')&&(await T('#box')).includes('問題演習（章ごと）'));
await p.evaluate(()=>{LS.set('mock',{t:1,a:[['zzz',[0,1,2,3]]],b:[],ans:{},fl:{},i:0,el:0})});await p.reload();await p.waitForSelector('#tomock');await p.click('#tomock');ck('stale discarded',!!(await p.$('#mgo')));
await p.evaluate(()=>{QA=QA.slice(0,99);recompute();home()});ck('100問未満では出ない',!(await p.$('#tomock')));await p.click('#toka');ck('足りないことを知らせる',(await T('#box')).includes('100問そろうと'));
ck('エラーなし',!errs.length,errs);await b.close();});
