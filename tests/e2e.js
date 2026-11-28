// Test przeglądarkowy głównych scenariuszy. Uruchom najpierw: python3 -m http.server 8765
const {chromium}=require('playwright');const D=require('os').tmpdir();
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:390,height:844},acceptDownloads:true});const p=await ctx.newPage();
const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await p.goto('http://localhost:8765/?t='+Date.now());await sleep(900);const sk=await p.$('.tskip');if(sk)await sk.click();
const ok=(n,v)=>console.log((v?'PASS ':'FAIL ')+n);
// 1 card names fit
const names=await p.evaluate(()=>{const b=document.querySelector('.front .fc b');const L=["Mądry umysł","Obserwowanie","Opisywanie","Samo­upra­wo­moc­nie­nie","Upra­wo­moc­nie­nie","Uczest­ni­cze­nie","Robienie jednej rzeczy naraz","Nieocenianie","Skuteczność","Za i przeciw","Odwracanie uwagi","Poprawianie chwili","Radykalna akceptacja","Nastawianie umysłu","Dobrowolność","Półuśmiech","Otwarte ramiona","Uważność myśli","Sprawdzanie faktów","Działanie przeciwstawne","Rozwiązywanie problemów","Uważność emocji","A krótkotrwałe","A długotrwałe","B – budowanie sprawności","C – radzenie sobie zawczasu","Uważność innych","Samokojenie"];
return L.map(n=>{b.className="";b.style.fontSize="";b.textContent=n;let fs=parseFloat(getComputedStyle(b).fontSize);while(b.scrollWidth>b.clientWidth+1&&fs>15){fs--;b.style.fontSize=fs+"px"}return [n.replace(/­/g,""),fs,b.scrollWidth<=b.clientWidth+1]})});
const bad=names.filter(x=>!x[2]);ok('all card names fit ('+names.length+'), smallest '+Math.min(...names.map(x=>x[1]))+'px',bad.length===0);if(bad.length)console.log(bad);
// 2 back button: start -> umiej -> module -> skill, back x3
await p.click('[data-tab="umiej"]');await p.click('[data-dot="1"]');await sleep(450);await p.click('.mc[data-k="1"]');await p.click('[data-skill="stop"]');await sleep(200);
await p.goBack();await sleep(300);ok('back: skill -> module',await p.$('.sc')!==null);
await p.goBack();await sleep(300);ok('back: module -> deck',await p.$('#deck')!==null);
await p.goBack();await sleep(300);ok('back: deck -> start',await p.$('#flip')!==null);
await p.click('#sos');await sleep(600);await p.goBack();await sleep(500);ok('back closes lily',await p.evaluate(()=>document.querySelector('#ovl').hidden));
// 3 PLEASE week
const open=async(dot,id)=>{await p.click('[data-tab="umiej"]');await p.click(`[data-dot="${dot}"]`);await sleep(450);await p.click(`.mc[data-k="${dot}"]`);await p.click(`[data-skill="${id}"]`);await p.click('[data-pt="p"]');await sleep(150)};
await open(2,'please');const wk=await p.$$eval('#week > div',d=>d.map(x=>x.textContent.trim()));ok('PLEASE week starts Monday: '+wk.join(' '),/^pon/.test(wk[0]));
await p.click('[data-pl="0"]');await p.click('[data-pl="3"]');const h=await p.$eval('#week .td span',e=>e.style.height);ok('PLEASE today bar updates ('+h+')',h==='40%');
// 4 zip edit
await open(1,'zip');await p.click('details.it summary');await p.click('[data-zedit]');await sleep(150);ok('zip edit loads values',(await p.inputValue('#imp')).length>0);
await p.fill('#imp','Zmieniony impuls');await p.click('#zsave');await sleep(150);ok('zip edit saved',(await p.textContent('details.it summary')).includes('Zmieniony impuls'));
// 5 fakty wizard full
await open(2,'fakty');await p.click('#wnew');
await p.fill('#wzin','złość');await p.$eval('#emoN',e=>{e.value=80;e.dispatchEvent(new Event('input'))});await p.click('#wnext');
await p.fill('#wzin','Koleżanka nie odpisała od rana.');await p.click('#wnext');await sleep(200);
ok('odd step shows description',(await p.textContent('.shw')).includes('nie odpisała'));
ok('odd step waits (Dalej disabled)',await p.$eval('#wnext',e=>e.disabled));const lbl=await p.textContent('#wnext');ok('countdown label "'+lbl+'"',/\(\d+ s\)/.test(lbl));
await sleep(10600);ok('odd unlocked after 10 s',!(await p.$eval('#wnext',e=>e.disabled)));await p.click('#wnext');
await p.fill('#wzin','Ma mnie dość.');await p.click('#wnext');
await p.fill('#wzin','Jest w pracy');await p.click('#wzadd');ok('inne needs 2',await p.$eval('#wnext',e=>e.disabled));await p.fill('#wzin','Rozładował się telefon');await p.click('#wzadd');ok('inne unlocked at 2',!(await p.$eval('#wnext',e=>e.disabled)));await p.click('#wnext');
ok('przef optional',!(await p.$eval('#wnext',e=>e.disabled)));await p.click('#wnext');
await p.click('[data-wopt="Tak"]');await p.click('#wnext');
await p.fill('#wzin','Że zerwie znajomość');await p.click('#wnext');
await p.fill('#wzin','Odpisze wieczorem');await p.click('#wzadd');await p.click('#wnext');
await p.fill('#wzin','Strata przyjaźni, poradzę sobie z pomocą innych');await p.click('#wnext');
await p.click('[data-wopt="Nie"]');await p.click('#wnext');
await p.$eval('#emoN2',e=>{e.value=40;e.dispatchEvent(new Event('input'))});const s2=await p.textContent('.shw');ok('emo2 shows start value',s2.includes('80/100'));await p.click('#wnext');await sleep(200);
ok('review screen',(await p.textContent('.wq')).includes('Przejrzyj'));
const nrev=(await p.$$('.rv')).length;ok('review lists '+nrev+' answers',nrev>=11);
await p.click('[data-wedit="1"]');await sleep(150);ok('edit from review shows "Wróć do przeglądu"',(await p.textContent('#wnext')).includes('przeglądu'));await p.click('#wnext');await sleep(150);ok('back to review',(await p.textContent('.wq')).includes('Przejrzyj'));
await p.click('#wsave');await sleep(200);const sum=await p.textContent('#wz');ok('summary has przec + TIP/samok/radyk',sum.includes('Działanie przeciwstawne')&&sum.includes('TIP')&&sum.includes('Samokojenie')&&sum.includes('Radykalna akceptacja'));
await p.click('#wdone');
// 6 probl with 60 s stop (fast-forward start time)
await open(2,'probl');await p.click('#wnew');for(const x of ['Nie zdążam','Termin w piątek','Oddać na czas']){await p.fill('#wzin',x);await p.click('#wnext')}
for(const x of ['Rozmowa','Pomoc kolegi']){await p.fill('#wzin',x);await p.click('#wzadd')}await p.click('#wnext');await sleep(200);
ok('stop step: 30 s wait',await p.$eval('#wnext',e=>e.disabled));ok('stop shows solutions',(await p.textContent('.shw')).includes('Pomoc kolegi'));ok('stop links',(await p.textContent('.wlinks')).includes('Za i przeciw'));
await p.evaluate(()=>{const L=JSON.parse(localStorage.getItem('dbt.wz.probl'));const e=L[L.length-1];e.a.stop_t0=Date.now()-31000;localStorage.setItem('dbt.wz.probl',JSON.stringify(L))});
await p.click('[data-tab="start"]');await open(2,'probl');await sleep(600);ok('stop unlocked after 30 s',!(await p.$eval('#wnext',e=>e.disabled)));await p.click('#wnext');
await p.click('[data-wpick="Rozmowa"]');await p.click('#wnext');await p.fill('#wzin','Napisać maila');await p.click('#wzadd');await p.click('#wnext');await p.click('#wsave');await sleep(150);ok('probl saved for evaluation',(await p.textContent('#wz')).includes('Wróć i oceń'));await p.click('#wdone');
// 7 adl goal tracker
await open(2,'adl');await p.click('#wnew');await p.fill('#wzin','Bliskość');await p.click('#wnext');await p.fill('#wzin','Odnowić kontakt ze znajomymi');await p.click('#wnext');
for(const x of ['Napisać do Ani','Umówić kawę','Zaprosić na urodziny']){await p.fill('#wzin',x);await p.click('#wzadd')}
await p.click('[data-wdn="0"]');const order=await p.$$eval('.wli span',e=>e.map(x=>x.textContent));ok('reorder ↓ works: '+order.join(' / '),order[0]==='Umówić kawę');
await p.click('#wnext');ok('dzis shows steps',(await p.$$('.wpick')).length===3);await p.click('[data-wpick="Napisać do Ani"]');await p.click('#wnext');await p.click('#wsave');await sleep(150);await p.click('#wdone');await sleep(150);

ok('goal card current = picked step',(await p.textContent('.gq')).includes('Napisać do Ani'));
await p.click('[data-gyes]');await sleep(100);await p.click('[data-gyes]');await sleep(100);await p.click('[data-gyes]');await sleep(100);
ok('goal achieved',(await p.textContent('.gdone')).includes('Cel osiągnięty'));await p.click('[data-gnew]');await sleep(150);ok('new goal keeps value: '+(await p.inputValue('#wzin')),(await p.inputValue('#wzin'))==='Bliskość');
// 8 sound + prelude on TIP
await open(1,'tip');await p.click('#go');await sleep(300);ok('prelude "Usiądź wygodnie"',(await p.textContent('#phase')).includes('Usiądź wygodnie'));await sleep(5400);ok('practice started after 5 s',/Wdech|Wydech/.test(await p.textContent('#phase')));await p.click('#go');
// 9 backup reminder
await p.evaluate(()=>{localStorage.setItem('dbt.bk.first',JSON.stringify(Date.now()-40*864e5));localStorage.removeItem('dbt.bk.last')});await p.click('[data-tab="start"]');await sleep(200);ok('backup reminder shown',await p.$('.bkr')!==null);

const [dl]=await Promise.all([p.waitForEvent('download'),p.click('#bkNow')]);await sleep(200);ok('reminder export + hides ('+dl.suggestedFilename()+')',await p.$('.bkr')===null);
// 10 save failure toast
await p.evaluate(()=>{const o=Storage.prototype.setItem;Storage.prototype.setItem=function(){throw new Error('QuotaExceeded')};window.__restore=()=>{Storage.prototype.setItem=o}});
await p.click('[data-tab="umiej"]');await p.click('[data-dot="0"]');await sleep(450);await p.click('.mc[data-k="0"]');await p.click('[data-skill="opis"]');await p.click('[data-star]');await sleep(200);
ok('save-failure toast',await p.$eval('.toast',e=>e.classList.contains('on')).catch(()=>false));await p.evaluate(()=>window.__restore());
console.log('errors:',errs.length?errs:'none');await b.close();})().catch(e=>{console.error(e);process.exit(1)});
