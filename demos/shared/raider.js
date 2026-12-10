/* shared/raider.js — one persistent Raider ID shared by Gauntlet and Drop Duel.
   Profile (localStorage with in-memory fallback), daily streak, daily quests,
   local analytics ring buffer (+ optional beacon when ?collect=<url> is given),
   and DOM overlays: Shop (fake door), Pass preview, Quests, Settings.
   Fair Play Promise: money only buys looks. Nothing here sells power, retries, slots, rerolls or streak saves. */
(function(){
  'use strict';
  // STORE_BUILD: set true for any Play/App Store build. It removes the fake-door shop/pass prices (store policy).
  const STORE_BUILD=false;
  const KEY='raider.v1',LOGKEY='raider.log.v1',BUILD='proto-3',LOGMAX=800;
  let mem={},memOnly=false,p=null;
  const store={get(k){if(memOnly)return k in mem?mem[k]:null;try{return localStorage.getItem(k)}catch(e){memOnly=true;return k in mem?mem[k]:null}},
    set(k,v){mem[k]=v;if(memOnly)return;try{localStorage.setItem(k,v)}catch(e){memOnly=true}},
    del(k){delete mem[k];if(memOnly)return;try{localStorage.removeItem(k)}catch(e){memOnly=true}}};
  // All day keys are UTC so friends in different time zones share the same daily layout / quests.
  const today=(ms)=>new Date(ms==null?Date.now()+R_offset():ms).toISOString().slice(0,10);
  const dayNum=s=>Math.round(Date.parse(s+'T00:00:00Z')/864e5);
  const uidGen=()=>'r'+Math.random().toString(36).slice(2,8)+Date.now().toString(36).slice(-4);
  const ADJ=['Rusty','Sneaky','Molten','Cursed','Golden','Grumpy','Turbo','Spooky','Wobbly','Savage','Velvet','Haunted'];
  const NOUN=['Crypt','Corridor','Gauntlet','Vault','Maze','Tomb','Alley','Furnace','Labyrinth','Pit','Temple','Hall'];

  function fresh(){const d=today();return{v:1,uid:uidGen(),created:Date.now(),first_seen_date:d,name:'Raider'+Math.floor(100+Math.random()*900),
    xp:0,level:1,coins:0,gems:0,gemsMonth:{m:d.slice(0,7),got:0},sessions:0,lastSeen:Date.now(),offsetMs:0,referrer_uid:null,
    streak:{n:0,last:null,claimed:null},quests:{},adsToday:{d:null,n:0},
    settings:{sound:true,haptics:true},owned:['skin_teal','trail_none'],equipped:{skin:'skin_teal',trail:'trail_none'},
    g:{trophies:0,peak:0,victims:0,raids:0,clears:0,gauntletName:null,lastReport:null,openAt:null,revenge:[],firstFail:{},clearsToday:{d:null,n:0},tut:0,daily:{}},
    d:{trophies:0,peak:0,matches:0,wins:0,h2h:{},streak:0,best:0,tut:0,daily:{}}}}
  function load(){try{const s=JSON.parse(store.get(KEY));if(s&&s.v===1){const f=fresh();for(const k in f)if(!(k in s))s[k]=f[k];for(const k of ['g','d','settings','equipped'])for(const kk in f[k])if(!(kk in s[k]))s[k][kk]=f[k][kk];return s}}catch(e){}return fresh()}
  function R_offset(){return p&&p.offsetMs||0}
  p=load();
  const now=()=>Date.now()+(p.offsetMs||0);
  function save(){store.set(KEY,JSON.stringify(p))}

  // ---------- session / ref / sim ----------
  const qs=new URLSearchParams(location.search),hash=location.hash.slice(1);
  const cleanRef=v=>(v&&/^[a-z0-9]{1,16}$/.test(v))?v:null;
  const cleanCollect=v=>{try{const u=new URL(v);return(u.protocol==='https:'||/^(localhost|127\.0\.0\.1)$/.test(u.hostname))?u.href:null}catch(e){return null}};
  const session={id:Math.random().toString(36).slice(2,10),index:0,sim:p.offsetMs?1:0,start:Date.now(),ref:cleanRef(qs.get('ref'))||cleanRef((hash.match(/(?:^|-)r-([a-z0-9]+)$/)||[])[1]),collect:cleanCollect(qs.get('collect'))};
  p.sessions++;session.index=p.sessions;if(session.ref&&!p.referrer_uid&&session.ref!==p.uid)p.referrer_uid=session.ref;
  const day_index=()=>dayNum(today())-dayNum(p.first_seen_date);

  // ---------- analytics ----------
  let logBuf=[];try{logBuf=JSON.parse(store.get(LOGKEY))||[]}catch(e){logBuf=[]}
  let beaconQ=[],logT=0,wiped=false;
  function persistLog(){logT=0;if(!wiped)store.set(LOGKEY,JSON.stringify(logBuf))}
  function log(ev,props){const e=Object.assign({ev,ts:Date.now(),uid:p.uid,sid:session.id,si:session.index,day:day_index(),build:BUILD,ref:p.referrer_uid,sim:session.sim,game:R.game||null},props||{});
    logBuf.push(e);if(logBuf.length>LOGMAX)logBuf=logBuf.slice(-LOGMAX);if(!logT)logT=setTimeout(persistLog,400);
    if(session.collect&&p.collectOk){beaconQ.push(e);if(beaconQ.length>=10)flush()}}
  function flush(){if(!beaconQ.length||!session.collect)return;try{navigator.sendBeacon&&navigator.sendBeacon(session.collect,JSON.stringify(beaconQ))}catch(e){}beaconQ=[]}
  addEventListener('pagehide',()=>{persistLog();flush()});document.addEventListener('visibilitychange',()=>{if(document.hidden){persistLog();flush();log('session_pause',{len_s:Math.round((Date.now()-session.start)/1000)})}});

  // ---------- streak (7-day loop, never restorable for money) ----------
  const STREAK=[{c:50},{c:80},{g:5},{c:120},{c:150},{g:10},{c:300,box:true}];
  function touchStreak(){const t=today();if(p.streak.last===t)return false;const gap=p.streak.last?dayNum(t)-dayNum(p.streak.last):1;
    p.streak.n=gap===1?(p.streak.n%7)+1:1;p.streak.last=t;save();log('streak_day',{n:p.streak.n,gap});return true}
  function claimStreak(){const t=today();if(p.streak.claimed===t)return null;const r=STREAK[(p.streak.n-1+7)%7];p.streak.claimed=t;if(r.c)p.coins+=r.c;if(r.g)addGems(r.g,'streak');save();log('streak_claim',{n:p.streak.n});return r}

  // ---------- currencies ----------
  const GEM_CAP=800;
  function addGems(n,src){const m=today().slice(0,7);if(p.gemsMonth.m!==m)p.gemsMonth={m,got:0};const room=Math.max(0,GEM_CAP-p.gemsMonth.got),got=Math.min(room,n);p.gemsMonth.got+=got;p.gems+=got;save();log('gems_earned',{n:got,src});return got}
  function addXP(n){p.xp+=n;let up=false;while(p.xp>=xpNext()){p.xp-=xpNext();p.level++;up=true}save();if(up)log('level_up',{level:p.level});return up}
  const xpNext=()=>Math.round(80*Math.pow(p.level,1.1));

  // ---------- quests ----------
  const QDEF={
    g:[{id:'clear2',t:'Crack 2 vaults',n:2,c:60},{id:'close3',t:'3 CLOSE CALLs',n:3,c:60},{id:'vict3',t:'3 raiders fall to your traps',n:3,c:80},{id:'daily',t:'Run the Daily Gauntlet',n:1,c:50},{id:'revenge',t:'Take one revenge',n:1,c:70},{id:'share',t:'Share a challenge link',n:1,c:40}],
    d:[{id:'land3',t:'Land 3 hazards on rivals',n:3,c:60},{id:'win1',t:'Win a duel',n:1,c:60},{id:'dodge4',t:'Dodge 4 hazards',n:4,c:60},{id:'rematch',t:'Rematch once',n:1,c:40},{id:'daily',t:'Play Daily Sabotage',n:1,c:50},{id:'gift_boost',t:'Win while gifting a boost',n:1,c:80}]};
  function quests(game){const t=today();let q=p.quests[game];if(!q||q.d!==t){const defs=QDEF[game],seed=dayNum(t);const pick=[];for(let i=0;pick.length<3;i++){const d=defs[(seed*7+i*5)%defs.length];if(!pick.includes(d))pick.push(d)}
      q=p.quests[game]={d:t,list:pick.map(d=>({id:d.id,t:d.t,n:d.n,c:d.c,have:0,done:false,claimed:false}))};save()}return q.list}
  function progress(game,id,n){const done=[];for(const q of quests(game))if(q.id===id&&!q.done){q.have=Math.min(q.n,q.have+(n||1));if(q.have>=q.n){q.done=true;done.push(q);log('quest_done',{q:id})}}save();return done}
  function claimQuest(game,id){const q=quests(game).find(q=>q.id===id);if(!q||!q.done||q.claimed)return 0;q.claimed=true;p.coins+=q.c;addXP(40);save();log('quest_claim',{q:id});return q.c}
  const questBadge=game=>quests(game).filter(q=>q.done&&!q.claimed).length;

  // ---------- rewarded ad placeholder (PvE chest only, capped) ----------
  const AD_CAP=4;
  function adsLeft(){const t=today();if(p.adsToday.d!==t)p.adsToday={d:t,n:0};return AD_CAP-p.adsToday.n}

  // ---------- catalogue (cosmetics only) ----------
  const SKUS=[
    {id:'starter',name:'Starter Pack',price:'$1.99',desc:'Runner skin "Ember" + 300 coins + 50 gems. Looks only.',kind:'bundle'},
    {id:'pass',name:'Raider Pass (30 days)',price:'$4.99',desc:'Premium lane: 2 skins, 2 trails, trap paint, KO-cam frame, 300 gems back. No tier skips sold.',kind:'pass',perDay:'$0.17/day'},
    {id:'weekpass',name:'Week Pass (7 days)',price:'$0.99',desc:'One trail + one KO-cam frame + 60 gems. Same honest per-day price shown.',kind:'pass',perDay:'$0.14/day'},
    {id:'skin_neon',name:'Neon Runner',price:'300 gems',desc:'Runner skin. Same hitbox, same speed.',kind:'skin',col:'#ff4fd8'},
    {id:'skin_gold',name:'Gilded Runner',price:'450 gems',desc:'Runner skin. Same hitbox, same speed.',kind:'skin',col:'#ffcf3f'},
    {id:'trail_fire',name:'Fire Fling Trail',price:'250 gems',desc:'Drop Duel fling trail. Cosmetic.',kind:'trail'},
    {id:'nonads',name:'No Ads',price:'$2.99',desc:'Removes the optional chest ad prompt. Rewards stay.',kind:'util'},
    {id:'gems_80',name:'80 gems',price:'$0.99',kind:'gems'},{id:'gems_500',name:'500 gems',price:'$4.99',kind:'gems'},{id:'gems_1200',name:'1,200 gems',price:'$9.99',kind:'gems'},
    {id:'gems_6500',name:'6,500 gems',price:'$49.99',kind:'gems'}];
  const FREE_SKINS=[{id:'skin_teal',name:'Teal',col:'#18b3a3',unlock:0},{id:'skin_cobalt',name:'Cobalt',col:'#2f6bff',unlock:60},{id:'skin_plum',name:'Plum',col:'#9a4fd8',unlock:160},{id:'skin_lime',name:'Lime',col:'#7ed321',unlock:320}];
  function skinColor(){const id=p.equipped.skin;const f=FREE_SKINS.find(s=>s.id===id)||SKUS.find(s=>s.id===id);return(f&&f.col)||'#18b3a3'}

  // ---------- DOM overlays ----------
  const css=`.rz-ov{position:fixed;inset:0;z-index:50;background:#0009;display:flex;align-items:flex-end;justify-content:center;font:700 15px Nunito,system-ui,sans-serif;color:#2b1b17;animation:rzf .15s}
.rz-sh{background:#fff4e0;width:min(420px,100%);max-height:88vh;overflow:auto;border-radius:20px 20px 0 0;padding:16px 16px 22px;box-shadow:0 -8px 30px #0006;animation:rzu .2s ease-out}
.rz-sh h2{font:400 26px "Lilita One",system-ui,sans-serif;margin:0 0 4px;color:#2b1b17}.rz-sh h3{font:400 18px "Lilita One",system-ui,sans-serif;margin:14px 0 6px}
.rz-note{font-size:12px;color:#7a5a45;margin:0 0 10px;line-height:1.35}.rz-row{display:flex;align-items:center;gap:10px;background:#fff;border:2px solid #2b1b17;border-radius:14px;padding:10px 12px;margin:8px 0}
.rz-row b{display:block;font-weight:900}.rz-row small{display:block;color:#7a5a45;font-size:12px;line-height:1.3}.rz-grow{flex:1;min-width:0}
.rz-btn{font:400 17px "Lilita One",system-ui,sans-serif;background:#ffcf3f;color:#2b1b17;border:2.5px solid #2b1b17;border-radius:12px;padding:10px 14px;min-height:44px;min-width:44px;box-shadow:0 3px 0 #0005;cursor:pointer}
.rz-btn.alt{background:#fff}.rz-btn:disabled{opacity:.45}.rz-close{position:sticky;top:0;float:right;margin:-4px -4px 0 0}
.rz-bar{height:10px;background:#0002;border-radius:6px;overflow:hidden;margin-top:6px}.rz-bar i{display:block;height:100%;background:#18b3a3}
.rz-pill{display:inline-block;font-size:11px;font-weight:900;background:#2b1b17;color:#fff4e0;border-radius:10px;padding:2px 8px;margin-left:6px;vertical-align:middle}
.rz-tog{display:flex;justify-content:space-between;align-items:center;padding:8px 0;border-bottom:1px solid #0001}
.rz-sel{width:100%;font:inherit;padding:10px;border:2px solid #2b1b17;border-radius:10px;box-sizing:border-box;user-select:text;-webkit-user-select:text}
.rz-sw{width:28px;height:28px;border-radius:50%;border:2.5px solid #2b1b17;flex:none}
@keyframes rzf{from{opacity:0}}@keyframes rzu{from{transform:translateY(40px)}}@media (prefers-reduced-motion:reduce){.rz-ov,.rz-sh{animation:none}}`;
  function injectCSS(){if(document.getElementById('rz-css'))return;const s=document.createElement('style');s.id='rz-css';s.textContent=css;document.head.appendChild(s)}
  let ovEl=null;
  function sheet(html,onMount){injectCSS();const nested=!!ovEl;if(ovEl)ovEl.remove();ovEl=document.createElement('div');ovEl.className='rz-ov';ovEl.innerHTML=`<div class="rz-sh" role="dialog" aria-modal="true"><button class="rz-btn alt rz-close" data-x aria-label="Close">✕</button>${html}</div>`;
    ovEl.addEventListener('click',e=>{if(e.target===ovEl)close()});ovEl.querySelector('[data-x]').onclick=close;document.body.appendChild(ovEl);R.open=true;if(!nested&&R.onOpen)try{R.onOpen()}catch(e){}if(onMount)onMount(ovEl);
    const f=ovEl.querySelector('.rz-sh button:not([disabled]):not([data-x])')||ovEl.querySelector('[data-x]');try{f.focus({preventScroll:true})}catch(e){}
    ovEl.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{try{Juice&&Juice.sfx('tap')}catch(e){}}))}
  function close(){if(ovEl){ovEl.remove();ovEl=null;R.open=false;try{window.Juice&&Juice.lock(250)}catch(e){};if(R.onClose)try{R.onClose()}catch(e){}}}
  addEventListener('keydown',e=>{if(ovEl&&e.key==='Escape'){e.preventDefault();close()}},true);
  const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

  function openShop(src){log('shop_open',{src});if(STORE_BUILD){sheet(`<h2>Shop</h2><p class="rz-note">Cosmetics are coming soon. Money will only ever buy looks.</p>`);return}const m=today().slice(0,7);if(p.gemsMonth.m!==m)p.gemsMonth={m,got:0};
    const tile=s=>`<div class="rz-row"><div class="rz-grow"><b>${esc(s.name)}${s.perDay?`<span class="rz-pill">${s.perDay}</span>`:''}</b>${s.desc?`<small>${esc(s.desc)}</small>`:''}</div><button class="rz-btn" data-sku="${s.id}">${esc(s.price)}</button></div>`;
    sheet(`<h2>Shop</h2><p class="rz-note"><b>Preview only. Nothing is sold or charged in this prototype.</b> Tapping a price counts interest anonymously. Money only buys looks: never power, retries, slots or rerolls.</p>
      <div class="rz-row"><div class="rz-grow"><b>Gems ${p.gems}</b><small>Free gems this month ${p.gemsMonth.got}/${GEM_CAP} (earned by playing)</small><div class="rz-bar"><i style="width:${Math.min(100,p.gemsMonth.got/GEM_CAP*100)}%"></i></div></div></div>
      <h3>Featured</h3>${SKUS.filter(s=>['starter','pass','weekpass'].includes(s.id)).map(tile).join('')}
      <h3>Looks</h3>${SKUS.filter(s=>['skin','trail'].includes(s.kind)).map(tile).join('')}
      <h3>Gems</h3>${SKUS.filter(s=>s.kind==='gems').map(tile).join('')}
      <h3>Other</h3>${SKUS.filter(s=>s.kind==='util').map(tile).join('')}`,el=>{
      el.querySelectorAll('[data-sku]').forEach(b=>b.onclick=()=>{const s=SKUS.find(x=>x.id===b.dataset.sku);log('sku_tap',{sku:s.id,price:s.price,src,session_index:session.index});fakeDoor(s,src)})})}
  function fakeDoor(s,src){sheet(`<h2>${esc(s.name)}</h2><p class="rz-note">${esc(s.desc||'')}</p><div class="rz-row"><div class="rz-grow"><b>Prototype: no purchase, nothing charged.</b><small>Your tap was counted as interest at ${esc(s.price)}. Thanks, that helps decide what gets made.</small></div></div><button class="rz-btn" data-back style="width:100%">Back to shop</button>`,
    el=>el.querySelector('[data-back]').onclick=()=>openShop(src))}
  function openPass(src){log('pass_open',{src});if(STORE_BUILD){sheet(`<h2>Raider Pass</h2><p class="rz-note">Season pass coming soon. Cosmetic only, no tier skips.</p>`);return}const lvl=Math.min(30,p.level);
    const tiers=[[1,'100 coins','Trail: Sparks'],[3,'20 gems','Runner: Ember'],[5,'Trap paint: Rust','KO-cam frame: Comic'],[8,'150 coins','Runner: Neon'],[10,'Emote: Shrug','300 gems back']];
    sheet(`<h2>Raider Pass <span class="rz-pill">season 1</span></h2><p class="rz-note">Free lane for everyone; premium lane is cosmetic only. <b>No tier skips are sold.</b> Preview only, nothing is sold here.</p>
      ${tiers.map(([t,f,pr])=>`<div class="rz-row"><b style="width:44px">T${t}</b><div class="rz-grow"><small>FREE</small><b>${f}</b></div><div class="rz-grow"><small>PREMIUM</small><b>${pr}</b></div>${lvl>=t?'<span class="rz-pill">reached</span>':''}</div>`).join('')}
      <div style="display:flex;gap:8px;margin-top:10px"><button class="rz-btn" data-sku="pass" style="flex:1">Pass $4.99 · $0.17/day</button><button class="rz-btn alt" data-sku="weekpass" style="flex:1">Week $0.99 · $0.14/day</button></div>`,
      el=>el.querySelectorAll('[data-sku]').forEach(b=>b.onclick=()=>{const s=SKUS.find(x=>x.id===b.dataset.sku);log('sku_tap',{sku:s.id,price:s.price,src:'pass',session_index:session.index});fakeDoor(s,'pass')}))}
  function openQuests(game,onChange){const list=quests(game);const st=STREAK.map((r,i)=>`<div style="flex:1;text-align:center;padding:6px 0;border-radius:10px;border:2px solid #2b1b17;background:${i<p.streak.n?'#ffcf3f':'#fff'};font-size:11px;font-weight:900">D${i+1}<br>${r.c?r.c+'c':r.g+'💎'}</div>`).join('');
    sheet(`<h2>Today</h2><p class="rz-note">Quests reset at 00:00 UTC. Missing a day only resets the streak; it can never be bought back.</p>
      <h3>Streak · day ${p.streak.n}/7</h3><div style="display:flex;gap:4px">${st}</div>
      <button class="rz-btn" data-streak style="width:100%;margin-top:8px" ${p.streak.claimed===today()?'disabled':''}>${p.streak.claimed===today()?'Chest opened · next one tomorrow':'Open daily chest · day '+p.streak.n}</button>
      <h3>Quests</h3>${list.map(q=>`<div class="rz-row"><div class="rz-grow"><b>${esc(q.t)}</b><small>${q.have}/${q.n} · +${q.c} coins</small><div class="rz-bar"><i style="width:${q.have/q.n*100}%"></i></div></div><button class="rz-btn ${q.done&&!q.claimed?'':'alt'}" data-q="${q.id}" ${q.done&&!q.claimed?'':'disabled'}>${q.claimed?'✓':'Claim'}</button></div>`).join('')}`,
      el=>{el.querySelector('[data-streak]').onclick=()=>{const r=claimStreak();if(r){try{Juice.sfx('unlock');Juice.buzz(30)}catch(e){}chestResult(r,game,onChange)}else openQuests(game,onChange);onChange&&onChange()};
        el.querySelectorAll('[data-q]').forEach(b=>b.onclick=()=>{if(claimQuest(game,b.dataset.q)){try{Juice.sfx('coin');Juice.buzz(30)}catch(e){}}openQuests(game,onChange);onChange&&onChange()})})}
  // Daily chest: the ONLY rewarded-ad placement in the prototype (PvE, opened from the lobby, never after a raid/duel result).
  function chestResult(r,game,onChange){const base=r.c?r.c+' coins':r.g+' gems',left=adsLeft();
    if(left>0&&!p.noAds)log('ad_prompt_shown',{place:'daily_chest',left});
    sheet(`<h2>Daily chest</h2><div class="rz-row"><div class="rz-grow"><b>+${esc(base)}</b><small>Day ${p.streak.n} of 7. Already added to your wallet.</small></div></div>
      ${left>0?`<button class="rz-btn" data-ad style="width:100%">Double it · watch a prototype ad (${left}/${AD_CAP} left today)</button>`:'<p class="rz-note">Ad doubles used up for today.</p>'}
      <button class="rz-btn alt" data-skip style="width:100%;margin-top:8px">Keep ${esc(base)}</button>`,
      el=>{const ad=el.querySelector('[data-ad]');if(ad)ad.onclick=()=>{if(!R.useAd())return;log('ad_watch',{place:'daily_chest'});let n=3;
          sheet(`<h2>Prototype ad</h2><p class="rz-note">A real rewarded video would play here. Nothing is shown or tracked by an ad network in this prototype.</p><div class="rz-row" style="justify-content:center"><b data-n style="font:400 40px 'Lilita One',sans-serif">3</b></div>`,el2=>{
            const iv=setInterval(()=>{n--;const t=el2.querySelector('[data-n]');if(t)t.textContent=n;if(n<=0){clearInterval(iv);if(r.c)p.coins+=r.c;if(r.g)addGems(r.g,'chest_ad');save();log('ad_reward',{place:'daily_chest'});try{Juice.sfx('coin')}catch(e){}
              sheet(`<h2>Doubled!</h2><div class="rz-row"><div class="rz-grow"><b>+${esc(base)} more</b></div></div><button class="rz-btn" data-ok style="width:100%">Nice</button>`,el3=>el3.querySelector('[data-ok]').onclick=()=>{openQuests(game,onChange);onChange&&onChange()})}},1000)})};
        el.querySelector('[data-skip]').onclick=()=>{log('ad_skip',{place:'daily_chest'});openQuests(game,onChange);onChange&&onChange()}})}
  function openSettings(extra){const tog=(k,l)=>`<div class="rz-tog"><span>${l}</span><button class="rz-btn ${p.settings[k]?'':'alt'}" data-t="${k}">${p.settings[k]?'ON':'OFF'}</button></div>`;
    sheet(`<h2>Settings</h2>${tog('sound','Sound')}${tog('haptics','Vibration (Android)')}
      <h3>Fair Play Promise</h3><p class="rz-note">Money only buys looks. You can never pay for power, extra retries, extra slots, rerolls, tier skips or streak saves. Every gauntlet is cleared by a bot before anyone can raid it. Bots and ghosts are always labelled.</p>
      <h3>Your Raider ID</h3><p class="rz-note">ID ${esc(p.uid)} · level ${p.level} · ${p.sessions} sessions · day ${day_index()+1}</p>
      <h3>Playtest data</h3><p class="rz-note">Anonymous events are stored on this device only${session.collect?' and, because this build was opened with a collect link, sent anonymously to the playtest server'+(p.collectOk?'':' (off until you allow it)'):''}. Copy them to share with the team.</p>
      <button class="rz-btn alt" data-copy style="width:100%">Copy event log (${logBuf.length})</button><textarea class="rz-sel" data-out rows="3" readonly style="display:none;margin-top:8px"></textarea>
      ${session.collect?`<button class="rz-btn alt" data-collect style="width:100%;margin-top:8px">${p.collectOk?'Stop sending playtest data':'Allow sending playtest data'}</button>`:''}
      <h3>Test tools</h3><p class="rz-note">For playtesters. Fast-forward marks this session as simulated (sim=1) so it is excluded from retention numbers.</p>
      <button class="rz-btn alt" data-ff style="width:100%">Fast-forward +8 hours</button>${p.offsetMs?'<button class="rz-btn alt" data-clr style="width:100%;margin-top:8px">Clear test clock</button>':''}
      <button class="rz-btn alt" data-reset style="width:100%;margin-top:8px">Reset profile</button>${extra||''}`,
      el=>{el.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{p.settings[b.dataset.t]=!p.settings[b.dataset.t];save();log('setting',{k:b.dataset.t,v:p.settings[b.dataset.t]});openSettings(extra)});
        el.querySelector('[data-copy]').onclick=async()=>{const s=JSON.stringify(logBuf);const out=el.querySelector('[data-out]');try{await navigator.clipboard.writeText(s);el.querySelector('[data-copy]').textContent='Copied '+logBuf.length+' events'}catch(e){out.style.display='block';out.value=s;out.focus();out.select()}};
        const c=el.querySelector('[data-collect]');if(c)c.onclick=()=>{p.collectOk=!p.collectOk;save();openSettings(extra)};
        el.querySelector('[data-ff]').onclick=()=>{fastForward(8);close()};const clr=el.querySelector('[data-clr]');if(clr)clr.onclick=()=>{p.offsetMs=0;save();location.reload()};
        el.querySelector('[data-reset]').onclick=()=>{if(el.querySelector('[data-reset]').dataset.sure){wiped=true;clearTimeout(logT);store.del(KEY);store.del(LOGKEY);location.reload()}else{el.querySelector('[data-reset]').dataset.sure=1;el.querySelector('[data-reset]').textContent='Tap again to wipe everything'}}})}
  function fastForward(h){p.offsetMs=(p.offsetMs||0)+h*3600e3;session.sim=1;save();testBadge();log('sim_fastforward',{h});if(R.onFastForward)try{R.onFastForward(h)}catch(e){}}
  function shareSheet(title,text,url,src){log('share_open',{src});sheet(`<h2>${esc(title)}</h2><p class="rz-note">Send this to a friend. The link opens straight into the game.</p><textarea class="rz-sel" rows="5" readonly>${esc(text+'\n'+url)}</textarea>
      <div style="display:flex;gap:8px;margin-top:8px"><button class="rz-btn" data-copy style="flex:1">Copy</button>${navigator.share?'<button class="rz-btn alt" data-native style="flex:1">Share…</button>':''}</div>`,
      el=>{const ta=el.querySelector('textarea');el.querySelector('[data-copy]').onclick=async()=>{try{await navigator.clipboard.writeText(ta.value);el.querySelector('[data-copy]').textContent='Copied!';log('share_copy',{src})}catch(e){ta.focus();ta.select();el.querySelector('[data-copy]').textContent='Select + copy above'}};
        const n=el.querySelector('[data-native]');if(n)n.onclick=()=>{navigator.share({title,text,url}).then(()=>log('share_native',{src})).catch(()=>{})}})}
  function consentOnce(){if(!session.collect||p.collectAsked)return;p.collectAsked=true;save();
    sheet(`<h2>Playtest build</h2><p class="rz-note">This link is for a playtest. May we send anonymous gameplay events to <b>${esc(new URL(session.collect).host)}</b> (no name, no contacts, random ID only) to the team? You can change this in Settings.</p><div style="display:flex;gap:8px"><button class="rz-btn" data-y style="flex:1">Allow</button><button class="rz-btn alt" data-n style="flex:1">No thanks</button></div>`,
      el=>{el.querySelector('[data-y]').onclick=()=>{p.collectOk=true;save();close()};el.querySelector('[data-n]').onclick=()=>{p.collectOk=false;save();close()}})}

  function testBadge(){if(!p.offsetMs)return;let b=document.getElementById('rz-test');if(!b){b=document.createElement('div');b.id='rz-test';b.style.cssText='position:fixed;right:6px;bottom:6px;z-index:40;font:900 11px Nunito,system-ui,sans-serif;background:#c0392b;color:#fff;padding:3px 8px;border-radius:9px;pointer-events:none';document.body.appendChild(b)}
    b.textContent='TEST CLOCK +'+Math.round(p.offsetMs/36e5)+'h · sim'}
  if(document.body)testBadge();else addEventListener('DOMContentLoaded',testBadge);
  const R={get p(){return p},save,log,flush,session,day_index,today,now,touchStreak,claimStreak,STREAK,addGems,addXP,xpNext,quests,progress,claimQuest,questBadge,adsLeft,AD_CAP,
    SKUS,FREE_SKINS,skinColor,openShop,openPass,openQuests,openSettings,shareSheet,consentOnce,close,fastForward,setting:k=>p.settings[k],open:false,game:null,onClose:null,onFastForward:null,
    randomName:()=>ADJ[Math.floor(Math.random()*ADJ.length)]+' '+NOUN[Math.floor(Math.random()*NOUN.length)],ADJ,NOUN,
    getLog:()=>logBuf.slice(),useAd(){if(adsLeft()<=0)return false;p.adsToday.n++;save();return true},onOpen:null,STORE_BUILD,cleanRef,cleanCollect,dayNum};
  window.Raider=R;save();
})();
