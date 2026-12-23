/* lipsync.js: gives a drawn (PNG) mascot a moving mouth. promo.js loads it, after the recipe's
   mouth.js (window.MOUTH, made by make_mouth.py), when promo.json has mascot.lipsync: true.

   Over each pose picture it lays an SVG with a patch of bare face that hides the drawn smile,
   and one mouth drawn from a few numbers. Every shape of the chart uses the same numbers, so going from
   one to the next is a real movement of the lips, not a cross-fade. The teeth and the tongue are
   layers of their own, cut off by the lips.

   The renderer steps it with window.__seek(ms); in a browser it follows the page's animations. */
(function(){
  var M=window.MOUTH, NS='http://www.w3.org/2000/svg', LOOP=30000, MOVE=75, RENDERING=false;
  if(!M)return;
  /* w half-width, c corner height, t/b middle of the upper/lower lip (y grows down; the rest smile's
     corners are at 0), r roundness, tt/tb upper/lower teeth, g tongue size, gy tongue raised.
     Units: the rest smile is 40 half-wide and 25 deep. */
  var S={
    X:{w:40,c:0, t:25,b:25,r:0,  tt:0, tb:0, g:0, gy:0},
    A:{w:36,c:7, t:18,b:18,r:0,  tt:0, tb:0, g:0, gy:0},
    B:{w:40,c:2, t:11,b:34,r:.15,tt:13,tb:11, g:0, gy:0},
    C:{w:40,c:1, t:8, b:42,r:.25,tt:12,tb:0, g:.7,gy:0},
    D:{w:39,c:0, t:3, b:53,r:.4,tt:13, tb:0, g:1, gy:0},
    E:{w:26,c:12,t:0, b:42,r:.95,tt:8, tb:0, g:.6,gy:0},
    F:{w:15,c:20,t:5, b:36,r:1,  tt:0, tb:0, g:0, gy:0},
    G:{w:35,c:3, t:10,b:29,r:.1, tt:14,tb:0, g:0, gy:0},
    H:{w:37,c:1, t:5, b:44,r:.35,tt:8, tb:0, g:.9,gy:15}
  };
  var NUM=['w','c','t','b','r','tt','tb','g','gy'];

  function n(tag,at,parent){var e=document.createElementNS(NS,tag);for(var k in at)e.setAttribute(k,at[k]);if(parent)parent.appendChild(e);return e}
  function smooth(x){return x*x*(3-2*x)}
  function shape(key){ /* a key's numbers; louder vowels open further */
    var s=Object.assign({},S[key[1]]); s.b=s.t+(s.b-s.t)*key[2]; return s;
  }
  function at(ms){
    var K=M.keys, lo=0, hi=K.length-1;
    while(lo<hi){var m=(lo+hi+1)>>1; if(K[m][0]<=ms)lo=m; else hi=m-1}
    var a=K[lo], b=K[lo+1], s=shape(a); s.name=a[1];
    if(!b)return s;
    var d=Math.min(MOVE,(b[0]-a[0])*.7), x=(ms-(b[0]-d))/d;
    if(x<=0)return s;
    var q=shape(b), y=smooth(Math.min(1,x));
    NUM.forEach(function(k){s[k]+=(q[k]-s[k])*y}); if(x>.5)s.name=b[1];
    return s;
  }
  /* one lip, corner to corner through the middle (0,y), moved down by o */
  function lip(s,y,o,back){
    var hx=.2*(1-s.r), hy=.8+(.55-.8)*s.r, m=.45+.1*s.r, w=s.w, c=s.c+o; y+=o;
    var L=[-w,c], a=[-w*(1-hx),c+(y-c)*hy], b=[-w*m,y], T=[0,y], d=[w*m,y], e=[w*(1-hx),c+(y-c)*hy], R=[w,c];
    var p=back?[R,e,d,T,b,a,L]:[L,a,b,T,d,e,R];
    p=p.map(function(v){return v[0].toFixed(2)+' '+v[1].toFixed(2)});
    return p[0]+' C'+p[1]+' '+p[2]+' '+p[3]+' C'+p[4]+' '+p[5]+' '+p[6];
  }

  var rigs=[];
  Object.keys(window.PROMO.mascot.poses).forEach(function(k){
    var P=M.poses[k]; if(!P)return;
    document.querySelectorAll('.mascot img.pose').forEach(function(im){
      if(im.getAttribute('src')!==window.PROMO.mascot.poses[k])return;
      var v=n('svg',{'class':'pose',viewBox:'0 0 '+P.size[0]+' '+P.size[1],preserveAspectRatio:'xMidYMax meet'});
      v.style.filter='none'; im.parentNode.insertBefore(v,im.nextSibling);
      /* fade in and out exactly as the picture does */
      im.getAnimations().forEach(function(a){v.animate(a.effect.getKeyframes(),a.effect.getTiming())});
      n('image',{x:P.patch[0],y:P.patch[1],width:P.patch[2],height:P.patch[3],href:P.patchUrl},v);
      var id='lips'+rigs.length, clip=n('path',{},n('clipPath',{id:id},n('defs',{},v))), sc=P.w/S.X.w;
      var g=n('g',{transform:'translate('+P.x+' '+P.y+') rotate('+P.angle+') scale('+sc+')'},v);
      var inn=n('g',{'clip-path':'url(#'+id+')'},g);
      rigs.push({clip:clip, dark:n('path',{fill:'#3b1410'},inn), tongue:n('ellipse',{cx:0,fill:'#f0683c'},inn),
        low:n('path',{fill:'#fff'},inn), up:n('path',{fill:'#fff'},inn),
        lw:P.line/sc, room:(P.room-P.line*.35-4)/sc, line:n('path',{fill:'none',stroke:P.ink,'stroke-linejoin':'round','stroke-linecap':'round'},g), k:(P.depth/sc)/S.X.b});
    });
  });

  function draw(ms){
    var s=at(ms), gap;
    document.documentElement.setAttribute('data-mouth',s.name);
    rigs.forEach(function(r){
      var q=Object.assign({},s); gap=q.b-q.t; q.t*=r.k; q.c*=r.k;   /* this pose's own depth of smile */
      q.b=Math.min(q.t+gap, r.room); gap=q.b-q.t;                          /* never past the edge of the face */
      r.line.setAttribute('stroke-width',r.lw*(1-.4*Math.min(1,gap/22)));  /* an open mouth has a finer outline */
      var d='M'+lip(q,q.t,0)+' L'+lip(q,q.b,0,true)+'Z';
      r.clip.setAttribute('d',d); r.dark.setAttribute('d',d); r.line.setAttribute('d',d);
      var tt=Math.min(q.tt,gap*.6), tb=Math.min(q.tb,gap*.47);
      r.up.setAttribute('d','M'+lip(q,q.t,-12)+' L'+lip(q,q.t,tt,true)+'Z');
      r.low.setAttribute('d','M'+lip(q,q.b,-tb)+' L'+lip(q,q.b,12,true)+'Z');
      r.low.style.display=q.tb>.5?'':'none'; r.up.style.display=q.tt>.5?'':'none';
      r.tongue.setAttribute('rx',Math.max(0,q.w*.62*Math.min(1,q.g+.2))); r.tongue.setAttribute('ry',Math.max(0,15*q.g));
      r.tongue.setAttribute('cy',q.b+3-q.gy); r.tongue.style.display=q.g>.05?'':'none';
    });
  }
  window.__mouthShape=function(name){M.keys=[[0,name,1]];draw(0)};  /* for looking at one shape */
  window.__seek=function(ms){RENDERING=true;draw(ms)};
  (function live(){
    if(RENDERING)return;
    var a=document.getAnimations()[0]; if(a)draw((+a.currentTime||0)%LOOP);
    requestAnimationFrame(live);
  })();
})();
