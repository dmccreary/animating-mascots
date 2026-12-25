/* promo.js: builds a 30-second book promo from window.PROMO and window.NARRATION
   (both in the book's narration.js, written by prepare.py from promo.json).

   No timers: everything that moves is a Web Animation on one 30 s loop, created once at
   load, so the renderer (render_frames.py) seeks every frame exactly. Bounce, when he is
   the narrator, runs in his own render mode and is stepped through window.__seek.

   Scene kinds (promo.json "scenes"): shot, grid, stats, title, cover. See ../README.md. */
(function(){
  var P=window.PROMO, N=window.NARRATION||{segments:[]}, LOOP=30000, EPS=0.0004;
  var root=document.documentElement, stage=document.querySelector('.stage');

  /* ---------- helpers ---------- */
  function el(tag,cls,parent,html){var e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;if(parent)parent.appendChild(e);return e}
  function img(src,cls,parent){var e=el('img',cls,parent);e.src=src;e.alt='';e.decoding='sync';return e}
  /* keys: [[ms, {css}], ...] in time order. Held before the first key and after the last. */
  function track(e,keys,easing){
    var kf=[],last=-1;
    keys.forEach(function(k){
      var o=Math.min(1,Math.max(0,k[0]/LOOP)); if(o<=last)o=last+EPS; if(o>1)return; last=o;
      kf.push(Object.assign({offset:o,easing:easing||'ease-out'},k[1]));
    });
    if(!kf.length)return;
    if(kf[0].offset>0)kf.unshift(Object.assign({},kf[0],{offset:0}));
    if(kf[kf.length-1].offset<1)kf.push(Object.assign({},kf[kf.length-1],{offset:1}));
    e.animate(kf,{duration:LOOP,iterations:Infinity,fill:'both'});
  }
  /* show from a to b (ms): fade in over fin, out over fout */
  function show(e,a,b,on,off,fin,fout){
    fin=fin==null?300:fin; fout=fout==null?250:fout;
    track(e,[[a,off],[a+fin,on],[Math.max(a+fin,b),on],[Math.max(a+fin,b)+fout,off]]);
  }
  var FADE={o:{opacity:1,transform:'none'},x:{opacity:0,transform:'translateY(10px)'}};
  function words(){var w=[];N.segments.forEach(function(s){w=w.concat(s.pieces)});return w}
  function norm(s){return String(s).toLowerCase().replace(/[^a-z0-9]/g,'')}
  /* the moment a word is spoken (first match in the scene's line, else anywhere) */
  function wordAt(word,beat){
    var segs=N.segments.filter(function(s){return beat==null||s.beat===beat}).concat(N.segments);
    for(var i=0;i<segs.length;i++)for(var j=0;j<segs[i].pieces.length;j++)
      if(norm(segs[i].pieces[j].text)===norm(word))return segs[i].pieces[j].startMs;
    return null;
  }

  /* ---------- theme ---------- */
  var T=P.theme||{};
  Object.keys(T).forEach(function(k){root.style.setProperty('--'+k,T[k])});
  var rig=(P.mascot&&P.mascot.rig)||'png'; root.setAttribute('data-rig',rig);
  document.title=P.book.title+': 30-second promo';

  /* ---------- captions: one per run of scenes that share a headline ---------- */
  var caps=[];
  P.scenes.forEach(function(sc){
    if(sc.head===undefined&&caps.length){caps[caps.length-1].b=sc.endMs;return}
    caps.push({head:sc.head,a:sc.startMs,b:sc.endMs});
  });
  caps.forEach(function(c){
    if(!c.head)return;
    var cap=el('div','cap',stage);
    el('div','kick',cap,P.book.kicker||P.book.title); el('div','head',cap,c.head);
    show(cap,Math.max(c.a,500)+80,c.b-300,FADE.o,FADE.x,420,300);
  });

  /* ---------- the card: one layer per scene ---------- */
  var card=el('div','card',stage);
  var BOX={w:740,h:510};
  function fitted(parent,it,inset){
    /* draw it.img fitted inside the card, optionally cropped to it.crop [x,y,w,h] (needs it.size) */
    inset=inset==null?14:inset;
    var bw=BOX.w-2*inset, bh=BOX.h-2*inset;
    if(it.crop&&it.size){
      var c=it.crop, s=Math.min(bw/c[2],bh/c[3]), w=c[2]*s, h=c[3]*s;
      var win=el('div','',parent); win.style.cssText='position:absolute;overflow:hidden;border-radius:10px;left:'+(inset+(bw-w)/2)+'px;top:'+(inset+(bh-h)/2)+'px;width:'+w+'px;height:'+h+'px';
      var im=img(it.img,'',win); im.style.cssText='position:absolute;max-width:none;left:'+(-c[0]*s)+'px;top:'+(-c[1]*s)+'px;width:'+(it.size[0]*s)+'px;height:'+(it.size[1]*s)+'px';
      return win;
    }
    return img(it.img,'shot-img'+(it.fit==='fill'?' fill':''),parent);
  }
  var LAYER={o:{opacity:1,transform:'none'},x:{opacity:0,transform:'scale(.97)'}};

  P.scenes.forEach(function(sc,i){
    var a=sc.startMs, b=sc.endMs, d=b-a, L=el('div','layer',card);
    show(L,a,b,LAYER.o,LAYER.x,i===0?10:320,260);
    var k=sc.kind;

    if(k==='shot'){
      if(sc.bg!==false)img(sc.img,'shot-bg',L);
      var kb=el('div','shot-kb',L); kb.style.transformOrigin=(sc.origin||'50% 50%');
      fitted(kb,sc);
      track(kb,[[a,{transform:'scale(1)'}],[b+300,{transform:'scale('+(sc.zoom||1.06)+')'}]],'linear');
      if(sc.chip){
        var ch=el('div','chip',L,(sc.chip.tag?'<b>'+sc.chip.tag+'</b>':'')+sc.chip.text);
        show(ch,a+550,b,{opacity:1,transform:'none'},{opacity:0,transform:'translateY(12px)'},350,200);
      }
    }

    if(k==='grid'){
      (sc.items||[]).slice(0,4).forEach(function(it,j){
        var t=el('div','tile',L); img(it.img,'',t);
        if(it.crop&&it.size){t.querySelector('img').style.objectPosition=(it.pos||'50% 0%')}
        else if(it.pos)t.querySelector('img').style.objectPosition=it.pos;
        if(it.label)el('span','',t,it.label);
        var at=a+250+j*(sc.stagger||180);
        track(t,[[at,{opacity:0,transform:'scale(.82)'}],[at+260,{opacity:1,transform:'scale(1.03)'}],[at+380,{opacity:1,transform:'none'}]]);
      });
    }

    if(k==='stats'){
      var box=el('div','stats',L);
      (sc.items||[]).forEach(function(it,j){
        var row=el('div','stat',box), win=el('div','st-win',row), strip=el('div','',win), n=it.n, steps=10;
        for(var s=0;s<=steps;s++){
          var v=Math.round(n*s/steps); el('div','st-num',strip,(it.prefix||'')+v.toLocaleString('en-US')+(s===steps&&it.plus?'+':''));
        }
        el('div','st-lab',row,it.label);
        var at=(it.word&&wordAt(it.word,sc.beat))!=null?wordAt(it.word,sc.beat)-250:a+250+j*450;
        track(row,[[at,{opacity:0,transform:'translateX(-14px)'}],[at+250,{opacity:1,transform:'none'}]]);
        var endY='translateY(-'+(96*steps)+'px)';
        strip.animate([{offset:0,transform:'none'},{offset:Math.max(EPS,at/LOOP),transform:'none',easing:'steps('+steps+',end)'},
          {offset:Math.min(1,(at+800)/LOOP),transform:endY},{offset:1,transform:endY}],
          {duration:LOOP,iterations:Infinity,fill:'both'});
      });
      if(sc.note){var nt=el('div','stats-note',L,sc.note); show(nt,a+1200,b,{opacity:1},{opacity:0},400,200)}
    }

    if(k==='title'){
      var tc=el('div','tcard',L);
      if(sc.big)el('div','tc-big',tc,sc.big);
      if(sc.small)el('div','tc-small',tc,sc.small);
      if(sc.pills){
        var pr=el('div','pills',tc);
        sc.pills.forEach(function(p,j){
          var pe=el('div','pill',pr,typeof p==='string'?p:p.text);
          var at=(p.word&&wordAt(p.word,sc.beat))!=null?wordAt(p.word,sc.beat)-150:a+500+j*(sc.stagger||260);
          track(pe,[[at,{opacity:0,transform:'translateY(10px) scale(.9)'}],[at+260,{opacity:1,transform:'none'}]]);
        });
      }
    }

    if(k==='cover'){
      var cv=img(sc.img||P.book.cover,'cov',L); if(sc.pos)cv.style.objectPosition=sc.pos;
      el('div','url',L,P.book.url.replace(/^https?:\/\//,'').replace(/\/$/,''));
      var fr=el('div','free',L,'<span>'+(sc.free||'Free and open')+'</span>');
      var ft=sc.freeWord&&wordAt(sc.freeWord,sc.beat); ft=ft!=null?ft-150:a+1400;
      track(fr,[[ft,{opacity:0,transform:'translateY(10px)'}],[ft+400,{opacity:1,transform:'none'}]]);
    }
  });

  /* ---------- the mascot ---------- */
  /* entrance pop, then a celebration hop when the finale starts */
  function entrance(hop){
    var h0=last.startMs+200;
    track(hop,[[0,{opacity:0,transform:'translateY(60px) scale(.85)'}],[350,{opacity:0,transform:'translateY(60px) scale(.85)'}],
      [700,{opacity:1,transform:'translateY(-14px) scale(1.02)'}],[900,{opacity:1,transform:'none'}],
      [h0,{opacity:1,transform:'none'}],[h0+180,{opacity:1,transform:'translateY(-46px) scale(.98,1.03)'}],
      [h0+380,{opacity:1,transform:'translateY(0) scale(1.04,.95)'}],[h0+480,{opacity:1,transform:'translateY(-12px)'}],[h0+620,{opacity:1,transform:'none'}]]);
  }
  var ALL=words(), last=P.scenes[P.scenes.length-1];
  if(rig==='bounce'){
    var fr2=el('iframe','bounce',stage); fr2.title=P.mascot.name; fr2.scrolling='no';
    fr2.src=P.mascot.frame+'?render&seed='+(P.mascot.seed||7);
    var send=function(){
      fr2.contentWindow.postMessage({b3plugin:'init',features:[]},'*');
      fr2.contentWindow.postMessage({b3plugin:'timeline',value:{segments:N.segments}},'*');
    };
    fr2.addEventListener('load',send);
    window.addEventListener('message',function(e){if(e.source===fr2.contentWindow&&e.data&&e.data.b3plugin==='hello')send()});
  } else if(rig==='slate'){
    /* Slate, drawn live in this page by media/mascots/slate/rig/rig.js (promo.json mascot.script).
       The rig does its own mouth, blinks, breathing and gestures; the page adds the pop-in and hop. */
    var sm=el('div','mascot',stage); el('div','m-shadow',sm);
    var sh2=el('div','m-hop',sm), box=el('div','m-idle',sh2);
    entrance(sh2);
    window.__mountSlate=function(){
      var s=window.SlateRig.create(box,N,{seed:P.mascot.seed||7}), svg=s.svg, rendering=false;
      svg.setAttribute('viewBox','-30 0 1195 1200'); svg.style.overflow='visible'; svg.style.display='block';
      window.__seek=function(ms){
        rendering=true; s.draw(ms);
        svg.style.display='none'; svg.getBoundingClientRect(); svg.style.display='block'; /* repaint from scratch */
      };
      (function live(){
        if(rendering)return;
        var a=document.getAnimations()[0]; if(a)s.draw((+a.currentTime||0)%LOOP);
        requestAnimationFrame(live);
      })();
    };
    document.write('<script src="'+P.mascot.script+'"><\/script><script>window.__mountSlate()<\/script>');
  } else {
    /* a drawn mascot: pose pictures swapped per scene, a bob on every spoken word,
       a breath when idle, a pop-in at the start and a hop at the finale */
    var m=el('div','mascot',stage); el('div','m-shadow',m);
    var hop=el('div','m-hop',m), idle=el('div','m-idle',hop), talk=el('div','m-talk',idle);
    var runs=[];
    P.scenes.forEach(function(sc){
      var p=sc.pose||(runs.length?runs[runs.length-1].p:'welcome');
      if(runs.length&&runs[runs.length-1].p===p){runs[runs.length-1].b=sc.endMs;return}
      runs.push({p:p,a:sc.startMs,b:sc.endMs});
    });
    runs.forEach(function(r,i){
      var pe=img(P.mascot.poses[r.p],'pose',talk);
      var a=i===0?0:r.a, b=i===runs.length-1?LOOP+1000:r.b;
      track(pe,[[a,{opacity:i===0?1:0}],[a+(i===0?0:180),{opacity:1}],[b,{opacity:1}],[b+180,{opacity:0}]],'linear');
    });
    /* "lipsync": true: a moving mouth over the pictures. Written here so that every book's
       animation.html stays the same; both files load right after this script. */
    if(P.mascot.lipsync){
      var sh=document.currentScript.getAttribute('src').replace(/[^\/]*$/,'');
      document.write('<script src="mouth.js"><\/script><script src="'+sh+'lipsync.js"><\/script>');
    }
    /* talk: a small stretch-and-tilt on each word */
    var tk=[[0,{transform:'none'}]];
    ALL.forEach(function(w,j){
      var s=w.startMs, e=Math.max(w.endMs,s+120), up=s+Math.min(110,(e-s)*.5), side=j%2?1:-1;
      tk.push([s,{transform:'none'}]);
      tk.push([up,{transform:'translateY(-5px) rotate('+(1.3*side)+'deg) scale(.99,1.025)'}]);
      tk.push([e,{transform:'none'}]);
    });
    track(talk,tk,'ease-in-out');
    /* idle: a slow breath all through */
    var ik=[]; for(var t=0;t<=LOOP;t+=1250)ik.push([t,{transform:(t/1250)%2?'scale(1.012,.988)':'none'}]);
    track(idle,ik,'ease-in-out');
    entrance(hop);
  }

  /* ---------- the speech bubble (from the Bounce template) ---------- */
  var bubble=el('div','bubble',stage);
  var segs=N.segments, endTalk=segs.length?segs[segs.length-1].endMs+600:28300;
  track(bubble,[[400,{opacity:0,transform:'scale(.92)'}],[700,{opacity:1,transform:'none'}],[endTalk,{opacity:1,transform:'none'}],[endTalk+300,{opacity:0,transform:'scale(.96)'}]]);
  var OFFW={backgroundColor:'rgba(0,0,0,0)',color:'#1f2a44'}, ONW={backgroundColor:T.word||T.accent||'#117bf2',color:'#ffffff'};
  function win(e,a,b,on,off){
    var A=Math.max(EPS,a/LOOP), B=Math.min(1-EPS,b/LOOP);
    e.animate([Object.assign({offset:0},off),Object.assign({offset:A-EPS},off),Object.assign({offset:A},on),
               Object.assign({offset:B},on),Object.assign({offset:B+EPS},off),Object.assign({offset:1},off)],
              {duration:LOOP,iterations:Infinity,fill:'both'});
  }
  var chunks=[], MAXC=P.bubbleChars||38;
  N.segments.forEach(function(s){
    var text=s.text,pos=0,ws=s.pieces.map(function(w){
      var at=text.indexOf(w.text,pos); if(at<0)at=pos;
      var end=at+w.text.length; while(end<text.length&&/[,.!?;:'’]/.test(text[end]))end++;
      var o={text:text.slice(at,end),s:w.startMs,e:w.endMs}; pos=end; return o;});
    var cur=[];
    ws.forEach(function(w,i){
      cur.push(w);
      var len=cur.map(function(x){return x.text}).join(' ').length, nx=ws[i+1], grow=nx?len+1+nx.text.length:0;
      if(!nx||/[.!?]$/.test(w.text)||(/,$/.test(w.text)&&len>14)||grow>MAXC){chunks.push(cur);cur=[];}
    });
  });
  chunks.forEach(function(c,i){
    var ce=el('div','chunk',bubble);
    c.forEach(function(w,j){
      var sp=el('span','w',ce); sp.textContent=w.text; if(j<c.length-1)ce.appendChild(document.createTextNode(' '));
      var next=c[j+1]?c[j+1].s:w.e+120; win(sp,w.s-40,Math.max(w.e,next-40),ONW,OFFW);
    });
    var a=c[0].s-150, nxt=chunks[i+1], b=nxt&&nxt[0].s-c[c.length-1].e<2500?nxt[0].s-150:c[c.length-1].e+700;
    win(ce,a,b,{opacity:1},{opacity:0});
  });

  /* ---------- chrome: progress bar and the fade from/to background ---------- */
  el('div','prog-track',stage); var pf=el('div','prog-fill',stage);
  track(pf,[[0,{transform:'scaleX(0)'}],[LOOP,{transform:'scaleX(1)'}]],'linear');
  var cov=el('div','cover',stage);
  track(cov,[[0,{opacity:1}],[400,{opacity:1}],[1000,{opacity:0}],[29200,{opacity:0}],[30000,{opacity:1}]],'linear');
})();
