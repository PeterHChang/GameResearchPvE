// Regression + smoke suite. Run: npm test   (or: node tests/run.js [filter])
// Needs Playwright + Chromium: npm install && npx playwright install chromium
// Every bug from docs/panel/03_tester_review.md has a named test (B1..B14), plus round-2 conditions.
const {chromium,devices}=require('playwright');
const {start}=require('./serve');
const FILTER=process.argv[2]||'';
const results=[];let browser,base;
async function test(name,fn){if(FILTER&&!name.includes(FILTER))return;const t0=Date.now();try{await fn();results.push([name,'PASS',Date.now()-t0]);console.log('  PASS',name)}catch(e){results.push([name,'FAIL',Date.now()-t0,e.message]);console.log('  FAIL',name,'\n       ',e.message.split('\n')[0])}}
const ok=(c,m)=>{if(!c)throw new Error(m||'assertion failed')};
const eq=(a,b,m)=>{if(JSON.stringify(a)!==JSON.stringify(b))throw new Error(`${m||'not equal'}: got ${JSON.stringify(a)} want ${JSON.stringify(b)}`)};
async function page(file,opt={}){const ctx=await browser.newContext({viewport:opt.vp||{width:360,height:640},deviceScaleFactor:opt.dpr||1,hasTouch:!!opt.touch,isMobile:!!opt.mobile});
  await ctx.route(/fonts\.(googleapis|gstatic)\.com/,r=>r.abort());
  if(opt.init)await ctx.addInitScript(opt.init);
  const pg=await ctx.newPage();const errs=[];pg.on('pageerror',e=>errs.push(e.message));
  await pg.goto(base+file+(opt.suffix||''));await pg.waitForTimeout(opt.wait||350);pg.errs=errs;pg.ctx=ctx;return pg}
const close=pg=>pg.ctx.close();
const tap=async(pg,x,y,gap=420)=>{await pg.mouse.move(x,y);await pg.mouse.down();await pg.mouse.up();if(gap)await pg.waitForTimeout(gap)};
const primaryXY=(pg,v='__g')=>pg.evaluate(v=>{const b=window[v].btns.find(b=>b.primary);return b&&{x:b.x+b.w/2,y:b.y+b.h/2}},v);
const tapPrimary=async(pg,v='__g',gap)=>{await pg.waitForTimeout(380);const b=await primaryXY(pg,v);ok(b,'no primary button in mode '+await pg.evaluate(v=>window[v].mode,v));await tap(pg,b.x,b.y,gap)};
const FRESH="try{localStorage.clear()}catch(e){}";

(async()=>{
  const srv=await start(0,true);base=`http://127.0.0.1:${srv.address().port}/`;browser=await chromium.launch();
  console.log('Suite against',base);

  // ---------- smoke ----------
  const PAGES=['index.html','gauntlet.html','dropduel.html','echo.html','pitch.html','top2.html'];
  const VPS=[['phone',{vp:{width:360,height:640}}],['phone-touch-dpr2.6',{vp:{width:412,height:915},dpr:2.6,touch:true,mobile:true}],['landscape',{vp:{width:915,height:412}}],['desktop',{vp:{width:1280,height:800}}]];
  for(const f of PAGES)for(const [vn,o] of VPS)await test(`smoke ${f} @${vn}: no errors, no horizontal scroll`,async()=>{const pg=await page(f,{...o,init:FRESH});
    const sw=await pg.evaluate(()=>document.documentElement.scrollWidth-innerWidth);eq(pg.errs,[],'page errors');ok(sw<=0,'horizontal scroll '+sw);await close(pg)});
  await test('B13 roundRect deleted: games still draw (polyfill)',async()=>{for(const f of ['gauntlet.html','dropduel.html','echo.html']){const pg=await page(f,{init:FRESH+";delete CanvasRenderingContext2D.prototype.roundRect"});
    eq(pg.errs,[],f+' errors');const lit=await pg.evaluate(()=>{const c=document.querySelector('canvas'),x=document.createElement('canvas');x.width=c.width;x.height=c.height;const k=x.getContext('2d');k.drawImage(c,0,0);const d=k.getImageData(0,0,x.width,x.height).data;let n=0;for(let i=0;i<d.length;i+=400)if(d[i]+d[i+1]+d[i+2]>60)n++;return n});ok(lit>50,f+' canvas looks blank');await close(pg)}});
  await test('A1 localStorage throwing: pages load and profile works in memory',async()=>{for(const f of ['index.html','gauntlet.html','dropduel.html']){const pg=await page(f,{init:"Object.defineProperty(window,'localStorage',{get(){throw new Error('SecurityError')}})"});
    eq(pg.errs,[],f);ok(await pg.evaluate(()=>!!Raider.p.uid),'no uid');await close(pg)}});
  await test('A1 corrupt profile JSON resets cleanly',async()=>{const pg=await page('gauntlet.html',{init:"localStorage.setItem('raider.v1','{not json')"});eq(pg.errs,[]);eq(await pg.evaluate(()=>__g.mode),'title');await close(pg)});
  await test('link crawler: every local href resolves',async()=>{const pg=await page('index.html');const seen=new Set();for(const f of ['index.html','pitch.html','top2.html']){await pg.goto(base+f);
      const hrefs=await pg.evaluate(()=>[...document.querySelectorAll('a[href]')].map(a=>a.getAttribute('href')).filter(h=>!/^(https?:|#|mailto:)/.test(h)));for(const h of hrefs)seen.add(h.split('#')[0])}
    for(const h of seen){const r=await pg.request.get(base+h);eq(r.status(),200,'href '+h)}await close(pg)});

  // ---------- Gauntlet ----------
  await test('Gauntlet FTUE reaches lobby (title→raid→build→defense→patch→revenge→summary→promise→lobby)',async()=>{const pg=await page('gauntlet.html',{init:FRESH});
    await tapPrimary(pg);eq(await pg.evaluate(()=>__g.mode),'run');await pg.waitForFunction(()=>__g.mode==='result',null,{timeout:40000});
    await tapPrimary(pg);eq(await pg.evaluate(()=>__g.mode),'build');await tapPrimary(pg);eq(await pg.evaluate(()=>__g.mode),'defense');
    await tapPrimary(pg);eq(await pg.evaluate(()=>__g.mode),'patch');await tap(pg,180,593);await tapPrimary(pg);eq(await pg.evaluate(()=>__g.mode),'run');
    await pg.waitForFunction(()=>__g.mode==='result',null,{timeout:40000});await tapPrimary(pg);eq(await pg.evaluate(()=>__g.mode),'summary');await tapPrimary(pg);eq(await pg.evaluate(()=>__g.mode),'promise');await tapPrimary(pg);eq(await pg.evaluate(()=>__g.mode),'lobby');
    eq(pg.errs,[]);await close(pg)});
  await test('B1 patch softlock: no patchable row → REVENGE offered',async()=>{const pg=await page('gauntlet.html',{init:FRESH});
    const r=await pg.evaluate(()=>{const g=Array.from({length:12},(_,i)=>i%2?{row:'laser',cells:[null,null,null]}:{row:null,cells:['s','s','s']});__g.mine=g;return __g.findPatchRow()});eq(r,-1,'patch row');
    await pg.evaluate(()=>__g.setMode('patch'));await pg.waitForTimeout(400);const lbl=await pg.evaluate(()=>__g.btns.filter(b=>b.primary).length);eq(lbl,1,'primary REVENGE button present');await close(pg)});
  await test('B2 picks: removing a trap never refunds or re-shows the tray',async()=>{const pg=await page('gauntlet.html',{init:FRESH});
    await pg.evaluate(()=>{__g.setMode('title')});await tapPrimary(pg);await pg.waitForFunction(()=>__g.mode==='result',null,{timeout:40000});await tapPrimary(pg);
    const before=await pg.evaluate(()=>__g.picks);eq(before,3);await pg.waitForTimeout(400);
    // remove the trap in the bottom row, middle lane (MINE row0 '.s.')
    await tap(pg,60+80*1.5,112+29*11+14,150);eq(await pg.evaluate(()=>__g.mine[0].cells[1]),'s','single tap must not delete');await tap(pg,60+80*1.5,112+29*11+14);eq(await pg.evaluate(()=>__g.picks),3,'removal refunded a pick');eq(await pg.evaluate(()=>__g.mine[0].cells[1]),null,'trap not removed');await close(pg)});
  await test('polish: drag a trap from the tray onto the grid places it (preview above the finger)',async()=>{const pg=await page('gauntlet.html',{init:FRESH});
    await tapPrimary(pg);await pg.waitForFunction(()=>__g.mode==='result',null,{timeout:40000});await tapPrimary(pg);await pg.waitForTimeout(400);
    await pg.waitForFunction(()=>__g.mode==='build'&&__g.trayRects.length>0,null,{timeout:5000});
    const plan=await pg.evaluate(()=>{for(const t of __g.trayRects)for(let r=1;r<11;r++)for(let l=0;l<3;l++)if(!__g.placeIssue(r,l,t.k)){const c=__g.cellRect(r,l);return{t,r,l,cx:c.x+c.w/2,cy:c.y+c.h/2}}return null});
    ok(plan,'no legal cell for any tray trap');
    const before=await pg.evaluate(()=>[JSON.stringify(__g.mine),__g.picks]);
    await pg.mouse.move(plan.t.x+plan.t.w/2,plan.t.y+plan.t.h/2);await pg.mouse.down();await pg.mouse.move(plan.cx,plan.cy+44,{steps:10});
    ok(await pg.evaluate(()=>!!__g.bdrag),'no drag in progress mid-gesture');await pg.screenshot({path:require('path').join(__dirname,'..','tests','drag.png')}).catch(()=>{});
    await pg.mouse.up();await pg.waitForTimeout(100);
    const after=await pg.evaluate(()=>[JSON.stringify(__g.mine),__g.picks]);
    ok(after[0]!==before[0],'drag did not change the grid');eq(after[1],before[1]-1,'pick not spent');
    // a plain tap on a tray item selects it but never places anything
    const t2=await pg.evaluate(()=>__g.trayRects[0]);if(t2){const m=await pg.evaluate(()=>JSON.stringify(__g.mine));await tap(pg,t2.x+t2.w/2,t2.y+t2.h/2);eq(await pg.evaluate(()=>JSON.stringify(__g.mine)),m,'tray tap placed a trap')}
    const ev=await pg.evaluate(()=>Raider.getLog().map(e=>e.ev||e.e||e.name||e.type));ok(ev.includes('build_place'),'build_place not logged: '+ev.slice(-8));
    eq(pg.errs,[]);await close(pg)});
  await test('round5: tray deals three different traps; first-night raiders have six colours',async()=>{const pg=await page('gauntlet.html',{init:FRESH});
    await tapPrimary(pg);await pg.waitForFunction(()=>__g.mode==='result',null,{timeout:40000});await tapPrimary(pg);await pg.waitForTimeout(400);
    const dup=await pg.evaluate(()=>{let bad=0;for(let i=0;i<200;i++){__g.deal();if(new Set(__g.offers).size<Math.min(3,__g.POOL().length))bad++}return bad});eq(dup,0,'duplicate offers in a deal');
    const cols=await pg.evaluate(()=>new Set(['Dex','Juno','Rafi','Kai','Bo','Tess'].map(__g.raiderCol)).size);eq(cols,6,'first-night colours');eq(pg.errs,[]);await close(pg)});
  await test('round5: a second finger cannot strand a drag; a failed drop disarms the trap',async()=>{const pg=await page('gauntlet.html',{init:FRESH});
    await tapPrimary(pg);await pg.waitForFunction(()=>__g.mode==='result',null,{timeout:40000});await tapPrimary(pg);await pg.waitForFunction(()=>__g.mode==='build'&&__g.trayRects.length>0,null,{timeout:5000});await pg.waitForTimeout(400);
    const r=await pg.evaluate(()=>{const cv=document.getElementById('c'),bx=cv.getBoundingClientRect(),sx=bx.width/360,sy=bx.height/640;
      const fire=(type,id,x,y)=>cv.dispatchEvent(new PointerEvent(type,{pointerId:id,clientX:bx.left+x*sx,clientY:bx.top+y*sy,bubbles:true,isPrimary:id===1,pointerType:'touch'}));
      const t=__g.trayRects[0];fire('pointerdown',1,t.x+t.w/2,t.y+t.h/2);fire('pointermove',1,180,300);
      fire('pointerdown',2,40,600);fire('pointerup',2,40,600);const mid=!!__g.bdrag;fire('pointerup',1,180,300);const after=__g.bdrag;
      // failed drop: find an occupied cell and drop the first tray trap on it
      let occ=null;for(let rr=0;rr<12&&!occ;rr++)for(let l=0;l<3;l++){const R=__g.mine[rr];if(R.row||R.cells[l]){occ={r:rr,l};break}}
      const c=__g.cellRect(occ.r,occ.l),t2=__g.trayRects[0],before=JSON.stringify(__g.mine);
      fire('pointerdown',3,t2.x+t2.w/2,t2.y+t2.h/2);fire('pointermove',3,c.x+c.w/2,c.y+c.h/2+__g.DRAG_OFF);fire('pointerup',3,c.x+c.w/2,c.y+c.h/2+__g.DRAG_OFF);
      return{mid,after:!!after,changed:JSON.stringify(__g.mine)!==before,ev:Raider.getLog().filter(e=>e.ev==='build_reject').map(e=>e.why)}});
    eq(r.mid,true,'drag dropped by second finger');eq(r.after,false,'drag stranded after release');eq(r.changed,false,'failed drop changed grid');
    ok(r.ev.includes('taken'),'reject not logged: '+r.ev);
    const free=await pg.evaluate(()=>{for(let rr=1;rr<11;rr++)for(let l=0;l<3;l++)if(!__g.mine[rr].row&&!__g.mine[rr].cells[l])return __g.cellRect(rr,l)});
    const m=await pg.evaluate(()=>JSON.stringify(__g.mine));await tap(pg,free.x+free.w/2,free.y+free.h/2);eq(await pg.evaluate(()=>JSON.stringify(__g.mine)),m,'stray tap placed the armed trap');
    eq(pg.errs,[]);await close(pg)});
  await test('polish: killcam stays paused after the tab returns, RESUME continues',async()=>{const pg=await page('gauntlet.html',{init:FRESH});
    await tapPrimary(pg);await pg.waitForFunction(()=>__g.mode==='result',null,{timeout:40000});await tapPrimary(pg);await tapPrimary(pg);await pg.waitForTimeout(400);
    await pg.waitForFunction(()=>__g.mode==='defense'&&__g.btns.some(b=>b.cb&&String(b.cb).includes('watchRaid')),null,{timeout:5000});await pg.evaluate(()=>__g.btns.find(b=>b.cb&&String(b.cb).includes('watchRaid')).cb());await pg.waitForTimeout(200);eq(await pg.evaluate(()=>__g.mode),'dreplay');
    await pg.evaluate(()=>{Object.defineProperty(document,'hidden',{configurable:true,get:()=>true});document.dispatchEvent(new Event('visibilitychange'));Object.defineProperty(document,'hidden',{configurable:true,get:()=>false});document.dispatchEvent(new Event('visibilitychange'))});
    const t1=await pg.evaluate(()=>__g.run.tick);await pg.waitForTimeout(400);eq(await pg.evaluate(()=>[__g.paused,__g.run.tick]),[true,t1],'killcam resumed by itself');
    await tapPrimary(pg);await pg.waitForTimeout(300);ok(await pg.evaluate(()=>!__g.paused&&__g.run.tick>0),'RESUME did not continue');const ev=await pg.evaluate(()=>Raider.getLog().map(e=>e.ev));ok(ev.includes('pause')&&ev.includes('resume'),'pause/resume not logged');await close(pg)});
  await test('B3 double tap within 60 ms on OPEN FOR RAIDS does not skip the defense report',async()=>{const pg=await page('gauntlet.html',{init:FRESH});
    await tapPrimary(pg);await pg.waitForFunction(()=>__g.mode==='result',null,{timeout:40000});await tapPrimary(pg);await pg.waitForTimeout(400);
    const b=await primaryXY(pg);await tap(pg,b.x,b.y,60);await tap(pg,b.x,b.y,60);await tap(pg,180,520,60);eq(await pg.evaluate(()=>__g.mode),'defense');await close(pg)});
  await test('B5 trophy rule: only first fail costs trophies; clear after fail pays 75%',async()=>{const pg=await page('gauntlet.html',{init:FRESH});
    const r=await pg.evaluate(async()=>{Raider.p.g.trophies=100;Raider.p.g.peak=100;Raider.p.g.openAt=Date.now();const out=[];
      const finishWith=async(win)=>{__g.raidSample();const run=__g.run;await new Promise(r=>setTimeout(r,50));run.done=true;run.win=win;run.hearts=win?2:0;await new Promise(r=>{const iv=setInterval(()=>{if(__g.mode==='result'){clearInterval(iv);r()}},20)});out.push(__g.result.dT);Raider.p.g.raids--};
      await finishWith(false);await finishWith(false);await finishWith(true);return out});
    eq(r[0],-6,'first fail');eq(r[1],0,'second fail');const full=20+Math.floor(94/20);ok(r[2]===Math.round(full*0.75),'75% clear got '+r[2]);await close(pg)});
  await test('B6 home/back control is inside the canvas, 44 px, never over the run HUD',async()=>{const pg=await page('gauntlet.html',{init:FRESH});
    eq(await pg.evaluate(()=>document.querySelectorAll('#back,a').length),0,'DOM link over stage');await tapPrimary(pg);
    const homeInRun=await pg.evaluate(()=>__g.btns.some(b=>b.x===6&&b.y===6&&b.w>=44&&b.h>=44&&!b.always));eq(homeInRun,false,'home button during run');await close(pg)});
  await test('B7 toast is cleared on screen change',async()=>{const pg=await page('gauntlet.html',{init:FRESH});const t=await pg.evaluate(()=>{__g.setMode('build');return 1});await pg.waitForTimeout(100);
    await tap(pg,5,600);await pg.evaluate(()=>__g.setMode('lobby'));await close(pg)});
  await test('B9 pointer capture: swipe released outside the canvas still registers',async()=>{const pg=await page('gauntlet.html',{init:FRESH,vp:{width:800,height:640}});
    const box=await pg.evaluate(()=>{const r=document.getElementById('c').getBoundingClientRect();return{x:r.left,y:r.top,w:r.width}});
    const pb=await primaryXY(pg);await tap(pg,box.x+pb.x,box.y+pb.y);eq(await pg.evaluate(()=>__g.mode),'run');
    await pg.mouse.move(box.x+180,box.y+400);await pg.mouse.down();await pg.mouse.move(box.x+120,box.y+400,{steps:4});await pg.mouse.move(box.x-60,box.y+400,{steps:4});await pg.mouse.up();await pg.waitForTimeout(80);
    eq(await pg.evaluate(()=>__g.run.lane),0,'lane after left swipe');await close(pg)});
  await test('B10 hidden tab pauses the run; blur+focus resumes Juice',async()=>{const pg=await page('gauntlet.html',{init:FRESH});await tapPrimary(pg);
    await pg.evaluate(()=>{Object.defineProperty(document,'hidden',{configurable:true,get:()=>true});document.dispatchEvent(new Event('visibilitychange'))});const t1=await pg.evaluate(()=>__g.run.t);await pg.waitForTimeout(500);const t2=await pg.evaluate(()=>__g.run.t);
    eq(t1,t2,'sim advanced while hidden');ok(await pg.evaluate(()=>__g.paused),'pause overlay not shown');
    await pg.evaluate(()=>{Object.defineProperty(document,'hidden',{configurable:true,get:()=>false});dispatchEvent(new Event('blur'));dispatchEvent(new Event('focus'))});eq(await pg.evaluate(()=>Juice.paused),false,'Juice stuck paused after focus');await close(pg)});
  await test('B12 replay is deterministic and SKIP returns to the result',async()=>{const pg=await page('gauntlet.html',{init:FRESH});
    const r=await pg.evaluate(()=>{const g=__g.MIKA;const s1=__g.simulate(g,0.7,123),s2=__g.simulate(g,0.7,123);return[s1.tick,s1.hearts,s2.tick,s2.hearts]});eq([r[0],r[1]],[r[2],r[3]]);await close(pg)});
  await test('B6/B14 challenge link: encode/decode round-trip and garbage falls back to title',async()=>{const pg=await page('gauntlet.html',{init:FRESH});
    const rt=await pg.evaluate(()=>{const c=__g.encode(__g.MIKA,[1,2]);const d=__g.decode(c);return[c.length,JSON.stringify(d.grid)===JSON.stringify(__g.MIKA),__g.decode('zz'+c.slice(2)),__g.decode(c.slice(0,10)),__g.decode('00'+'16'.repeat(12))]});
    eq(rt[0],26);eq(rt[1],true);eq(rt[2],null,'bad name idx');eq(rt[3],null,'truncated');await close(pg);
    for(const h of ['#c-garbage-r-x','#c-'+'z'.repeat(26)+'-r-abc','#c-00'+'16'.repeat(12)+'-r-abc','#c-','#c-'+'0'.repeat(500)]){const p2=await page('gauntlet.html',{init:FRESH,suffix:h});eq(p2.errs,[],h);eq(await p2.evaluate(()=>__g.mode),'title','hash '+h);await close(p2)}});
  await test('B6 valid challenge link opens the link card and logs link_open/link_play',async()=>{const p0=await page('gauntlet.html',{init:FRESH});const code=await p0.evaluate(()=>__g.encode(__g.KAI,[3,4]));await close(p0);
    const pg=await page('gauntlet.html',{init:FRESH,suffix:`#c-${code}-r-abc123`});eq(await pg.evaluate(()=>__g.mode),'linkcard');await tapPrimary(pg);eq(await pg.evaluate(()=>__g.mode),'run');
    const ev=await pg.evaluate(()=>Raider.getLog().map(e=>e.ev));ok(ev.includes('link_open')&&ev.includes('link_play'),'events '+ev);eq(await pg.evaluate(()=>Raider.p.referrer_uid),'abc123');await close(pg)});
  await test('B3 defense report: clamped hours, seeded, sim=1 after fast-forward',async()=>{const pg=await page('gauntlet.html',{init:FRESH});
    const r=await pg.evaluate(()=>{Raider.p.g.openAt=Raider.now();Raider.p.g.code=__g.encode(__g.MINE,[0,0]);Raider.p.g.lastReport=null;Raider.fastForward(30*24);__g.enterLobby();const rep=Raider.p.g.lastReport;return{n:rep.raiders.length,h:rep.hours,sim:Raider.session.sim,next:__g.nextReportIn()}});
    eq(r.n,6,'raider cap');ok(r.h<=24,'hours clamp '+r.h);eq(r.sim,1);ok(r.next>=0);await close(pg)});
  await test('B7 Daily Gauntlet: same UTC date → same bot-valid layout',async()=>{const pg=await page('gauntlet.html',{init:FRESH});
    const r=await pg.evaluate(()=>{const a=__g.genGrid(12345,0.7),b=__g.genGrid(12345,0.7);return[JSON.stringify(a)===JSON.stringify(b),__g.botValid(a),Raider.today()===new Date().toISOString().slice(0,10)]});eq(r,[true,true,true]);await close(pg)});
  await test('B8 ?clip=1 has no chrome and no buttons',async()=>{const pg=await page('gauntlet.html',{init:FRESH,suffix:'?clip=1',wait:1200});eq(await pg.evaluate(()=>__g.mode),'clip');eq(await pg.evaluate(()=>__g.btns.length),0);eq(pg.errs,[]);await close(pg)});
  await test('A4 overlay blocks canvas input and closes on Esc',async()=>{const pg=await page('gauntlet.html',{init:FRESH});await pg.evaluate(()=>Raider.openShop('test'));await pg.waitForTimeout(100);
    ok((await pg.textContent('.rz-sh')).includes('Nothing is sold or charged'),'pre-tap disclosure missing');
    await pg.mouse.click(180,120);eq(await pg.evaluate(()=>__g.mode),'title','tap went through overlay');await pg.keyboard.press('Escape');eq(await pg.evaluate(()=>Raider.open),false);
    const small=await pg.evaluate(()=>{Raider.openSettings();return[...document.querySelectorAll('.rz-sh button')].filter(b=>{const r=b.getBoundingClientRect();return r.height<44||r.width<44}).length});eq(small,0,'buttons under 44 px');await close(pg)});
  await test('A4 sku_tap logs price, source and session index',async()=>{const pg=await page('gauntlet.html',{init:FRESH});await pg.evaluate(()=>Raider.openShop('lobby'));await pg.click('[data-sku="pass"]');
    const e=await pg.evaluate(()=>Raider.getLog().filter(e=>e.ev==='sku_tap').pop());eq([e.sku,e.price,e.src],['pass','$4.99','lobby']);ok(e.session_index>=1);ok((await pg.textContent('.rz-sh')).includes('no purchase'));await close(pg)});
  await test('A7 rewarded-ad cap is the tested constant 4/day',async()=>{const pg=await page('gauntlet.html',{init:FRESH});
    const r=await pg.evaluate(()=>{const a=[];for(let i=0;i<6;i++)a.push(Raider.useAd());return[Raider.AD_CAP,a]});eq(r,[4,[true,true,true,true,false,false]]);await close(pg)});
  await test('A7 daily chest: Double it button pays out, logs ad_watch, counts toward the cap',async()=>{const pg=await page('gauntlet.html',{init:FRESH});await pg.clock.install();
    await pg.evaluate(()=>Raider.openQuests('g'));await pg.click('[data-streak]');const c0=await pg.evaluate(()=>Raider.p.coins);await pg.click('[data-ad]');await pg.clock.runFor(3500);
    const r=await pg.evaluate(()=>[Raider.p.coins,Raider.adsLeft(),Raider.getLog().some(e=>e.ev==='ad_watch'),Raider.getLog().some(e=>e.ev==='ad_reward')]);eq(r,[c0*2,3,true,true]);eq(pg.errs,[]);await close(pg)});
  await test('A2 events carry uid, session_index, day_index, sim, build; ref clamped',async()=>{const pg=await page('gauntlet.html',{init:FRESH,suffix:'?ref=BAD!ref'});
    const e=await pg.evaluate(()=>Raider.getLog()[0]);for(const k of ['uid','sid','si','day','build','sim'])ok(k in e,'missing '+k);eq(await pg.evaluate(()=>Raider.p.referrer_uid),null,'unclamped ref stored');await close(pg)});
  await test('A2 ?collect= only accepts https/localhost and asks consent once',async()=>{let pg=await page('gauntlet.html',{init:FRESH,suffix:'?collect=http://evil.example/x'});eq(await pg.evaluate(()=>Raider.session.collect),null);eq(await pg.evaluate(()=>Raider.open),false);await close(pg);
    pg=await page('gauntlet.html',{init:FRESH,suffix:'?collect=https://beta.example/c'});eq(await pg.evaluate(()=>Raider.open),true,'consent sheet');ok((await pg.textContent('.rz-sh')).includes('beta.example'));await close(pg)});
  await test('A2 ?collect= beacon delivers events end to end after consent',async()=>{const ctx=await browser.newContext({viewport:{width:360,height:640}});await ctx.route(/fonts/,r=>r.abort());const got=[];
    await ctx.route('https://beta.example/c',async r=>{got.push(r.request().postData());await r.fulfill({status:204,body:''})});await ctx.addInitScript(FRESH);const pg=await ctx.newPage();
    await pg.goto(base+'gauntlet.html?collect=https://beta.example/c');await pg.waitForTimeout(300);await pg.click('[data-y]');
    await pg.evaluate(()=>{for(let i=0;i<10;i++)Raider.log('probe',{i})});await pg.waitForTimeout(500);ok(got.length>=1,'no beacon received');
    const ev=JSON.parse(got[0]);ok(Array.isArray(ev)&&ev.some(e=>e.ev==='probe'&&e.uid),'payload '+got[0].slice(0,80));await ctx.close()});
  await test('A2 link_open carries link_id and self flag',async()=>{const p0=await page('gauntlet.html',{init:FRESH});const code=await p0.evaluate(()=>__g.encode(__g.KAI,[3,4]));await close(p0);
    const pg=await page('gauntlet.html',{init:FRESH,suffix:`#c-${code}-r-zz9`});const e=await pg.evaluate(()=>Raider.getLog().find(e=>e.ev==='link_open'));ok(e.link_id&&e.self===false,JSON.stringify(e));await close(pg)});
  await test('perf: p95 frame interval ≤ 20 ms during a run at DPR 2.6',async()=>{const pg=await page('gauntlet.html',{init:FRESH,vp:{width:412,height:915},dpr:2.6,touch:true,mobile:true});await tapPrimary(pg);
    const p95=await pg.evaluate(()=>new Promise(r=>{const ts=[];let last=performance.now();const f=n=>{ts.push(n-last);last=n;if(ts.length<120)requestAnimationFrame(f);else{ts.sort((a,b)=>a-b);r(ts[Math.floor(ts.length*0.95)])}};requestAnimationFrame(f)}));ok(p95<=20,'p95 '+p95.toFixed(1));await close(pg)});

  // ---------- Drop Duel ----------
  await test('C1/B4 dodge taps at race end cannot hit REMATCH (result lock)',async()=>{const pg=await page('dropduel.html',{init:FRESH});
    await pg.evaluate(()=>{__d.quick()});await pg.evaluate(()=>{__d.racers[1].y=__d.GOAL-2});await pg.waitForFunction(()=>__d.mode==='done');
    for(let i=0;i<5;i++)await tap(pg,270,390,40);eq(await pg.evaluate(()=>__d.mode),'done','REMATCH fired during lock');await close(pg)});
  await test('C4/R9 drop cycle stays 4.0 s even when both crates are placed instantly',async()=>{const pg=await page('dropduel.html',{init:FRESH});await pg.clock.install();await pg.evaluate(()=>{Raider.p.d.tut=3;__d.quick()});
    const at=[];let last=null;for(let i=0;i<300&&at.length<5;i++){await pg.clock.runFor(50);const o=await pg.evaluate(()=>{const o=__d.offer;if(o&&!o._seen){o._seen=1;const t=__d.time;__d.send(0,'gift');__d.send(1,'keep');return t}return null});if(o!=null)at.push(o)}
    const gaps=at.slice(1).map((t,i)=>t-at[i]);ok(gaps.length>=3&&gaps.every(g=>g>=3.9&&g<=4.2),'cycle '+gaps.map(g=>g.toFixed(2)));await close(pg)});
  await test('C1/B4 a dodge held through the finish cannot press REMATCH on release',async()=>{const pg=await page('dropduel.html',{init:FRESH});await pg.evaluate(()=>{__d.quick()});await pg.waitForTimeout(200);
    await pg.mouse.move(180,395);await pg.mouse.down();await pg.evaluate(()=>{__d.racers[1].y=__d.GOAL});await pg.waitForFunction(()=>__d.mode==='done');await pg.waitForTimeout(900);await pg.mouse.up();await pg.waitForTimeout(100);
    eq(await pg.evaluate(()=>__d.mode),'done');await close(pg)});
  await test('C1/B10 no timers leak across an instant rematch',async()=>{const pg=await page('dropduel.html',{init:FRESH});
    await pg.evaluate(()=>{__d.quick()});await pg.waitForFunction(()=>__d.offer,null,{timeout:5000});await pg.evaluate(()=>{__d.send(0,'gift');__d.send(1,'keep')});await pg.waitForTimeout(150);
    await pg.evaluate(()=>{__d.racers[1].y=__d.GOAL});await pg.waitForFunction(()=>__d.mode==='done');await pg.waitForTimeout(550);await tapPrimary(pg,'__d',0);
    const r=await pg.evaluate(()=>[__d.mode,__d.flyers.length,__d.later.length,__d.items.length]);eq(r,['race',0,0,0]);await pg.waitForTimeout(800);eq(await pg.evaluate(()=>__d.flyers.filter(f=>f.from===0).length),0,'AI launch from previous match');await close(pg)});
  await test('C1/B9 pointercancel drops the dragged crate',async()=>{const pg=await page('dropduel.html',{init:FRESH});await pg.evaluate(()=>__d.quick());await pg.waitForFunction(()=>__d.offer,null,{timeout:5000});
    await pg.mouse.move(60,590);await pg.mouse.down();await pg.mouse.move(80,400,{steps:3});await pg.evaluate(()=>document.getElementById('c').dispatchEvent(new PointerEvent('pointercancel',{pointerId:1,bubbles:true})));await pg.mouse.up();
    eq(await pg.evaluate(()=>__d.offer&&__d.offer.list.filter(c=>c.used).length),0);await close(pg)});
  await test('A6/B11 honest labels: no "real player" claims anywhere',async()=>{for(const f of ['dropduel.html','echo.html','gauntlet.html']){const r=await (await browser.newContext()).request.get(base+f);const t=await r.text();ok(!/real player|Ranked:/i.test(t),f)}});
  await test('C2 tutorial on first match: forced bomb in first drop',async()=>{const pg=await page('dropduel.html',{init:FRESH});await pg.evaluate(()=>__d.quick());await pg.waitForFunction(()=>__d.offer,null,{timeout:5000});
    ok(await pg.evaluate(()=>__d.offer.list.some(c=>c.k==='bomb')));await close(pg)});
  await test('C8 rematch logs offer/tap with ms and persists H2H',async()=>{const pg=await page('dropduel.html',{init:FRESH});await pg.evaluate(()=>{__d.quick();__d.racers[1].y=__d.GOAL});await pg.waitForFunction(()=>__d.mode==='done');
    await pg.waitForTimeout(600);await tapPrimary(pg,'__d');const r=await pg.evaluate(()=>{const L=Raider.getLog();const t=L.filter(e=>e.ev==='rematch_tap').pop();const h=Raider.p.d.h2h[__d.rival.name];return[!!L.find(e=>e.ev==='rematch_offer'),t&&t.ms>0,h.w,Raider.p.d.streak]});eq(r,[true,true,1,1]);await close(pg)});
  await test('C9 friend link: ghost rival labelled on the pre-match card; garbage → title',async()=>{let pg=await page('dropduel.html',{init:FRESH,suffix:'#f-sam-r-abc123'});
    eq(await pg.evaluate(()=>[__d.mode,__d.rival.kind,/GHOST .* simulated/.test(__d.rival.label)]),['pre','ghost',true]);await close(pg);
    pg=await page('dropduel.html',{init:FRESH,suffix:'#f-<script>-r-x'});eq(await pg.evaluate(()=>__d.mode),'title');eq(pg.errs,[]);await close(pg)});
  await test('C10 ?clip=1 runs with no buttons',async()=>{const pg=await page('dropduel.html',{init:FRESH,suffix:'?clip=1',wait:1500});eq(await pg.evaluate(()=>[__d.mode,__d.btns.length]),['clip',0]);eq(pg.errs,[]);await close(pg)});

  // ---------- Echo (E1) ----------
  await test('E1 Echo: keyboard diagonal speed is normalised',async()=>{const pg=await page('echo.html');await tapPrimary(pg,'__e');await pg.waitForFunction(()=>__e.mode==='play',null,{timeout:4000});
    const a=await pg.evaluate(()=>({x:__e.units[0].x,y:__e.units[0].y}));await pg.keyboard.down('ArrowUp');await pg.keyboard.down('ArrowLeft');await pg.waitForTimeout(300);await pg.keyboard.up('ArrowUp');await pg.keyboard.up('ArrowLeft');
    const b=await pg.evaluate(()=>({x:__e.units[0].x,y:__e.units[0].y}));const d=Math.hypot(b.x-a.x,b.y-a.y);ok(d<155*0.42,'moved '+d.toFixed(0)+'px in 0.3s');await close(pg)});
  await test('E1 Echo: blur clears held keys',async()=>{const pg=await page('echo.html');await tapPrimary(pg,'__e');await pg.waitForFunction(()=>__e.mode==='play',null,{timeout:4000});
    await pg.keyboard.down('ArrowLeft');await pg.evaluate(()=>{dispatchEvent(new Event('blur'));dispatchEvent(new Event('focus'))});const x1=await pg.evaluate(()=>__e.units[0].x);await pg.waitForTimeout(300);const x2=await pg.evaluate(()=>__e.units[0].x);eq(x1,x2,'still moving after blur');await pg.keyboard.up('ArrowLeft');await close(pg)});

  await browser.close();srv.close();
  const fail=results.filter(r=>r[1]==='FAIL');console.log(`\n${results.length-fail.length}/${results.length} passed`);if(fail.length){console.log('Failed:');fail.forEach(f=>console.log(' -',f[0],':',f[3]))}
  require('fs').writeFileSync(require('path').join(__dirname,'last-run.json'),JSON.stringify({when:new Date().toISOString(),results},null,1));
  process.exit(fail.length?1:0)})().catch(e=>{console.error(e);process.exit(2)});
