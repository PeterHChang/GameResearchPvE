/* shared/juice.js — feel + robustness layer shared by every demo.
   - roundRect polyfill (old Android WebView / Safari < 16 rendered a blank canvas)
   - WebAudio synthesised SFX (no audio files; unlocked on first user gesture)
   - haptics (navigator.vibrate; Android only, silently ignored elsewhere)
   - screen shake, hit-stop, particles, floating number pops
   - input lock after screen changes (stops double-tap skipping screens)
   - pause on tab hide / window blur (games read Juice.paused)
   Exposes window.Juice. Reads sound/haptics settings from window.Raider if present. */
(function(){
  'use strict';
  // ---------- roundRect polyfill ----------
  const P=window.CanvasRenderingContext2D&&CanvasRenderingContext2D.prototype;
  if(P&&!P.roundRect){
    P.roundRect=function(x,y,w,h,r){r=Math.max(0,Math.min(typeof r==='number'?r:(r&&r[0])||0,Math.abs(w)/2,Math.abs(h)/2));
      this.moveTo(x+r,y);this.lineTo(x+w-r,y);this.quadraticCurveTo(x+w,y,x+w,y+r);this.lineTo(x+w,y+h-r);this.quadraticCurveTo(x+w,y+h,x+w-r,y+h);
      this.lineTo(x+r,y+h);this.quadraticCurveTo(x,y+h,x,y+h-r);this.lineTo(x,y+r);this.quadraticCurveTo(x,y,x+r,y);this.closePath();return this};
  }
  const setting=k=>{try{return !window.Raider||Raider.setting(k)!==false}catch(e){return true}};
  const reduced=!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);

  // ---------- audio ----------
  let ac=null,master=null;
  function unlock(){if(ac){if(ac.state==='suspended')ac.resume().catch(()=>{});return}
    try{const A=window.AudioContext||window.webkitAudioContext;if(!A)return;ac=new A();master=ac.createGain();master.gain.value=0.5;master.connect(ac.destination)}catch(e){ac=null}}
  ['pointerdown','pointerup','touchend','keydown','click'].forEach(ev=>addEventListener(ev,unlock,{capture:true,passive:true}));
  function tone(o){if(!ac||!setting('sound')||ac.state!=='running')return;const t=ac.currentTime+(o.delay||0);
    const osc=ac.createOscillator(),g=ac.createGain();osc.type=o.type||'square';osc.frequency.setValueAtTime(o.f,t);
    if(o.f2)osc.frequency.exponentialRampToValueAtTime(Math.max(20,o.f2),t+o.d);
    g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(o.v||0.25,t+0.008);g.gain.exponentialRampToValueAtTime(0.0001,t+o.d);
    osc.connect(g);g.connect(master);osc.start(t);osc.stop(t+o.d+0.02)}
  function noise(o){if(!ac||!setting('sound')||ac.state!=='running')return;const t=ac.currentTime+(o.delay||0),len=Math.floor(ac.sampleRate*o.d);
    const buf=ac.createBuffer(1,len,ac.sampleRate),ch=buf.getChannelData(0);for(let i=0;i<len;i++)ch[i]=(Math.random()*2-1)*(1-i/len);
    const src=ac.createBufferSource();src.buffer=buf;const f=ac.createBiquadFilter();f.type=o.ft||'lowpass';f.frequency.setValueAtTime(o.f||1200,t);if(o.f2)f.frequency.exponentialRampToValueAtTime(o.f2,t+o.d);
    const g=ac.createGain();g.gain.setValueAtTime(o.v||0.4,t);g.gain.exponentialRampToValueAtTime(0.0001,t+o.d);src.connect(f);f.connect(g);g.connect(master);src.start(t)}
  const SFX={
    tap:()=>tone({f:660,f2:880,d:0.06,type:'triangle',v:0.15}),
    whoosh:()=>noise({d:0.16,ft:'bandpass',f:600,f2:2400,v:0.35}),
    jump:()=>tone({f:300,f2:760,d:0.16,type:'square',v:0.12}),
    hit:()=>{noise({d:0.22,f:900,f2:120,v:0.6});tone({f:140,f2:50,d:0.22,type:'sawtooth',v:0.25})},
    boom:()=>{noise({d:0.55,f:1400,f2:60,v:0.8});tone({f:90,f2:30,d:0.5,type:'sine',v:0.5})},
    close:()=>tone({f:880,f2:1320,d:0.12,type:'triangle',v:0.15}),
    coin:()=>{tone({f:988,d:0.08,type:'square',v:0.12});tone({f:1319,d:0.22,type:'square',v:0.12,delay:0.07})},
    win:()=>[523,659,784,1047].forEach((f,i)=>tone({f,d:0.18,type:'square',v:0.13,delay:i*0.09})),
    lose:()=>[392,330,262].forEach((f,i)=>tone({f,d:0.22,type:'triangle',v:0.16,delay:i*0.12})),
    count:()=>tone({f:520,d:0.1,type:'square',v:0.14}),
    go:()=>tone({f:1040,d:0.25,type:'square',v:0.16}),
    fling:()=>{noise({d:0.2,ft:'bandpass',f:400,f2:3000,v:0.3});tone({f:400,f2:900,d:0.15,type:'triangle',v:0.1})},
    splat:()=>noise({d:0.18,f:500,f2:150,v:0.5}),
    pop:()=>tone({f:520,f2:1100,d:0.09,type:'sine',v:0.2}),
    tick:()=>tone({f:1500,d:0.03,type:'square',v:0.06}),
    ko:()=>{noise({d:0.35,f:2200,f2:100,v:0.7});tone({f:220,f2:55,d:0.35,type:'sawtooth',v:0.3})},
    unlock:()=>[784,988,1175,1568].forEach((f,i)=>tone({f,d:0.25,type:'triangle',v:0.15,delay:i*0.08})),
  };
  function sfx(name){try{SFX[name]&&SFX[name]()}catch(e){}}

  // ---------- haptics ----------
  function buzz(p){if(!setting('haptics'))return;if(navigator.userActivation&&!navigator.userActivation.hasBeenActive)return;try{navigator.vibrate&&navigator.vibrate(p)}catch(e){}}

  // ---------- shake / hit-stop / particles / pops ----------
  const fx={shake:0,stop:0,parts:[],pops:[]};
  function shake(a){if(!reduced)fx.shake=Math.max(fx.shake,a)}
  function hitStop(sec){fx.stop=Math.max(fx.stop,sec)}
  function burst(x,y,col,n,spd){spd=spd||240;for(let i=0;i<n;i++){const a=Math.random()*6.283,v=spd*(0.4+Math.random()*0.6);
    fx.parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-60,life:0.5+Math.random()*0.4,max:0.9,col,s:3+Math.random()*4})}}
  function pop(text,x,y,col,size){size=size||22;const half=text.length*size*0.28;x=Math.max(8+half,Math.min(352-half,x));fx.pops.push({text,x,y,col:col||'#fff',size,life:0.9})}
  function update(dt){if(fx.shake>0)fx.shake=Math.max(0,fx.shake-dt*30);if(fx.stop>0)fx.stop-=dt;
    for(const p of fx.parts){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=500*dt;p.life-=dt}fx.parts=fx.parts.filter(p=>p.life>0);
    for(const p of fx.pops){p.y-=40*dt;p.life-=dt}fx.pops=fx.pops.filter(p=>p.life>0)}
  function preShake(ctx){if(fx.shake>0){ctx.save();ctx.translate((Math.random()-.5)*fx.shake,(Math.random()-.5)*fx.shake);return true}return false}
  function drawFx(ctx){for(const p of fx.parts){ctx.globalAlpha=Math.max(0,Math.min(1,p.life/0.5));ctx.fillStyle=p.col;ctx.fillRect(p.x-p.s/2,p.y-p.s/2,p.s,p.s)}ctx.globalAlpha=1;
    for(const p of fx.pops){ctx.globalAlpha=Math.max(0,Math.min(1,p.life/0.4));ctx.font=`${p.size}px "Lilita One",system-ui,sans-serif`;ctx.textAlign='center';ctx.textBaseline='middle';
      ctx.lineWidth=4;ctx.strokeStyle='#000a';ctx.strokeText(p.text,p.x,p.y);ctx.fillStyle=p.col;ctx.fillText(p.text,p.x,p.y)}ctx.globalAlpha=1}
  function clearFx(){fx.parts=[];fx.pops=[];fx.shake=0;fx.stop=0}

  // ---------- input lock ----------
  let lockUntil=0;
  function lock(ms){lockUntil=Math.max(lockUntil,performance.now()+(ms==null?350:ms))}
  const locked=()=>performance.now()<lockUntil;

  // ---------- pause on hide / blur ----------
  const J={paused:false,onPause:null,onResume:null};
  function setPaused(v){if(J.paused===v)return;J.paused=v;try{(v?J.onPause:J.onResume)&&(v?J.onPause:J.onResume)()}catch(e){}
    if(v&&ac&&ac.state==='running')ac.suspend().catch(()=>{});if(!v&&ac&&ac.state==='suspended')ac.resume().catch(()=>{})}
  document.addEventListener('visibilitychange',()=>setPaused(document.hidden));
  addEventListener('blur',()=>setPaused(true));
  addEventListener('focus',()=>{if(!document.hidden)setPaused(false)});
  addEventListener('pagehide',()=>setPaused(true));
  addEventListener('pageshow',()=>{if(!document.hidden)setPaused(false)});

  Object.assign(J,{sfx,buzz,shake,hitStop,burst,pop,update,preShake,drawFx,clearFx,fx,lock,locked,setPaused,reduced,unlock});
  window.Juice=J;
})();
