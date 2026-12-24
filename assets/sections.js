/* experience: role tabs and the road demo */
(()=>{
const $=s=>document.querySelector(s),root=$('#experience');if(!root)return;
// ---- tabs
const tabs=[...root.querySelectorAll('#ex-tabs button')],pans=tabs.map(t=>$('#'+t.getAttribute('aria-controls')));
const views=[...$('#ex-side').children];
$('#ex-tabs').setAttribute('role','tablist');$('#ex-tabs').setAttribute('aria-label','Roles');
const pick=(k,f)=>{tabs.forEach((t,i)=>{t.setAttribute('aria-selected',i===k);t.tabIndex=i===k?0:-1;pans[i].hidden=i!==k;views[i].hidden=i!==k});if(f)tabs[k].focus()};
tabs.forEach((t,i)=>{t.setAttribute('role','tab');pans[i].setAttribute('role','tabpanel');t.onclick=()=>pick(i);
  t.onkeydown=e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();pick((i+d+tabs.length)%tabs.length,true)}else if(e.key==='Home'||e.key==='End'){e.preventDefault();pick(e.key==='Home'?0:tabs.length-1,true)}}});
pick(0);

// ---- side views: map strips, photos, identification key
const press=(bs,i)=>bs.forEach((b,k)=>b.setAttribute('aria-pressed',k===i));
const strips=[...$('#ex-maps').children];strips.forEach((b,i)=>{b.onclick=()=>press(strips,i);b.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')press(strips,i)})});press(strips,1);
const shots=[...$('#ex-shots').children],shot=$('#ex-shot');shots.forEach((b,i)=>b.onclick=()=>{const m=b.firstElementChild;shot.src=m.getAttribute('src');shot.alt=m.alt;press(shots,i)});press(shots,0);
{ // line drawings: a leaf blade is an outline, a midrib and side veins, placed and turned with a transform
  const blade=(x,y,a,L,w,o={})=>{const r=v=>v.toFixed(1),n=o.v??5;let e='';
    if(o.tooth){const N=9,up=[],dn=[];for(let i=1;i<N;i++){const t=i/N,h=w*Math.sin(Math.PI*Math.pow(t,.8));up.push(`${r(L*t-L*.03)} ${r(-h*.86)}L${r(L*t+L*.03)} ${r(-h*1.12)}`);dn.unshift(`${r(L*t+L*.03)} ${r(h*1.12)}L${r(L*t-L*.03)} ${r(h*.86)}`)}e=`M0 0L${up.join('L')}L${r(L)} 0L${dn.join('L')}Z`}
    else{const p=o.p??.45;e=`M0 0C${r(L*p*.4)} ${r(-w*1.3)} ${r(L*(p+.3))} ${r(-w*1.25)} ${r(L)} 0C${r(L*(p+.3))} ${r(w*1.25)} ${r(L*p*.4)} ${r(w*1.3)} 0 0Z`}
    let v=`M0 0H${r(L)}`;for(let i=1;i<=n;i++){const t=i/(n+1.4),h=w*.74*Math.sin(Math.PI*Math.min(.97,t+.1));v+=`M${r(L*t)} 0l${r(L*.11)} ${r(-h)}M${r(L*t)} 0l${r(L*.11)} ${r(h)}`}
    return`<g transform="translate(${r(x)} ${r(y)}) rotate(${r(a)})"><path d="${e}" fill="#2c4a3a"/><path d="${v}" stroke-width="1"/></g>`};
  const svg=s=>`<svg viewBox="0 0 240 180" fill="none" stroke="#dfe9e3" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${s}</svg>`;
  const twig='<path d="M120 176V10" stroke-width="3"/>';
  const one=svg(blade(36,140,-26,186,34,{v:8}));
  const pinnate=(t)=>{let s='<path d="M22 150Q120 110 222 34" stroke-width="2.4"/>';for(let i=0;i<6;i++){const u=.14+i*.14,x=22+200*u,y=150-80*u*u-40*u+4*u;s+=blade(x,y,-100+i*4,54,10,{v:3,tooth:t})+blade(x,y,30-i*3,54,10,{v:3,tooth:t})}return s+blade(220,36,-34,40,8,{v:2,tooth:t})};
  const palm=(()=>{let s='<path d="M120 178V104" stroke-width="2.4"/>';for(const a of[-172,-131,-90,-49,-8])s+=blade(120,104,a,90,17,{v:5});return svg(s)})();
  const twice=(()=>{let s='<path d="M120 178V12" stroke-width="2.4"/>';for(let i=0;i<6;i++){const y=154-i*25,l=88-i*9;for(const d of[-1,1]){s+=`<path d="M120 ${y}l${d*l} -22"/>`;for(let k=1;k<9;k++){const x=120+d*l*k/9,q=y-22*k/9;s+=`<ellipse cx="${x.toFixed(1)}" cy="${(q-5).toFixed(1)}" rx="2.4" ry="4.6" fill="#2c4a3a" stroke-width="1"/><ellipse cx="${x.toFixed(1)}" cy="${(q+5).toFixed(1)}" rx="2.4" ry="4.6" fill="#2c4a3a" stroke-width="1"/>`}}}return svg(s)})();
  const opp=svg(twig+[150,96].map(y=>blade(120,y,-28,100,27)+blade(120,y,-152,100,27)).join(''));
  const alt=svg(twig+[[158,-30],[126,-150],[92,-30],[60,-150]].map(([y,a])=>blade(120,y,a,100,18)).join(''));
  const drop=c=>svg(blade(120,118,-150,104,24)+`<path d="M120 118L176 146" stroke-width="3"/><path d="M178 152c-9 13-9 20 0 20s9-7 0-20z" fill="${c}"/>`);
  const pin=svg(pinnate(true));
  const END={teak:['Teak','Tectona grandis',opp,'Large, rough leaves set in opposite pairs.'],jack:['Jackfruit','Artocarpus heterophyllus',drop('#f4f1e6'),'Simple, leathery leaves and sticky white latex.'],mango:['Mango','Mangifera indica',alt,'Long, narrow leaves crowded toward the ends of the twigs.'],silk:['Red silk cotton','Bombax ceiba',palm,'Leaflets spread from one point like the fingers of a hand.'],neem:['Neem','Azadirachta indica',pin,'Leaflets along a central stalk, with toothed edges.'],flame:['Flame tree','Delonix regia',twice,'Feathery leaves divided twice into many tiny leaflets.']};
  const Q={start:['Is each leaf a single blade, or divided into leaflets?',['Single blade',one,'pair'],['Divided into leaflets',palm,'point']],
    pair:['How do the leaves sit on the twig?',['In opposite pairs','opp','teak'],['One at a time, alternating','alt','latex']],
    latex:['Snap a leaf stalk. What comes out?',['Thick, milky white latex',drop('#f4f1e6'),'jack'],['No milky latex',drop('none'),'mango']],
    point:['Where do the leaflets join?',['All at one point',palm,'silk'],['Along a central stalk',pin,'times']],
    times:['How many times is the leaf divided?',['Once, with toothed leaflets',pin,'neem'],['Twice, into tiny leaflets',twice,'flame']]};
  Q.pair[1][1]=opp;Q.pair[2][1]=alt;
  let path=['start'];const box=$('#ex-kopt'),back=$('#ex-kback');
  const show=f=>{const id=path[path.length-1],e=END[id];back.disabled=path.length<2;
    $('#ex-kstep').textContent=e?`Found in ${path.length-1} steps`:`Step ${path.length}`;$('#ex-kq').textContent=e?'Your tree is':Q[id][0];
    if(e){box.innerHTML=`<div class="ex-kend">${e[2]}<div><b>${e[0]}</b><i>${e[1]}</i><p>${e[3]}</p></div></div>`;if(f)$('#ex-kre').focus()}
    else{box.replaceChildren(...Q[id].slice(1).map(([t,s,to])=>{const b=document.createElement('button');b.type='button';b.innerHTML=s+`<span>${t}</span>`;b.onclick=()=>{path.push(to);show(true)};return b}));if(f)box.firstChild.focus({preventScroll:true})}};
  back.onclick=()=>{path.pop();show()};$('#ex-kre').onclick=()=>{path=['start'];show()};show();
}

// ---- routing
const router=g=>{
  const n=g.n.length/2,adj=Array.from({length:n},()=>[]);
  g.e.forEach((e,i)=>{adj[e[0]].push([e[1],i]);adj[e[1]].push([e[0],i])});
  return(a,b,ban)=>{
    const D=new Float64Array(n).fill(Infinity),F=new Int32Array(n).fill(-1),h=[[0,a]];D[a]=0;
    const push=v=>{let i=h.push(v)-1;while(i){const p=(i-1)>>1;if(h[p][0]<=v[0])break;h[i]=h[p];i=p}h[i]=v};
    const pop=()=>{const r=h[0],v=h.pop();if(h.length){let i=0;for(;;){let c=2*i+1;if(c>=h.length)break;if(c+1<h.length&&h[c+1][0]<h[c][0])c++;if(h[c][0]>=v[0])break;h[i]=h[c];i=c}h[i]=v}return r};
    while(h.length){const[d,x]=pop();if(x===b)break;if(d>D[x])continue;
      for(const[y,i]of adj[x])if(i!==ban&&d+g.e[i][3]<D[y]){D[y]=d+g.e[i][3];F[y]=i;push([D[y],y])}}
    if(D[b]===Infinity)return null;
    const ids=[];for(let x=b;x!==a;){const i=F[x];ids.push(i);x=g.e[i][0]===x?g.e[i][1]:g.e[i][0]}
    return{len:D[b],ids:ids.reverse()}}};
const edgePts=(g,i,from)=>{const e=g.e[i],p=[[g.n[2*e[0]],g.n[2*e[0]+1]]];for(let k=4;k<e.length;k+=2)p.push([e[k],e[k+1]]);p.push([g.n[2*e[1]],g.n[2*e[1]+1]]);return from!==undefined&&e[0]!==from?p.reverse():p};
// the road on this trip whose loss costs the most
const worst=(g,route,a,b,r)=>{let best=null;for(const i of r.ids){const q=route(a,b,i);if(q&&(!best||q.len>best.len))best={len:q.len,ids:q.ids,ban:i}}return best&&best.len>r.len+100?best:null};
// ---- end routing

const demo=$('#ex-demo'),stage=$('#ex-stage'),cv=$('#ex-gl');
if(typeof IntersectionObserver==='undefined')return;
const calm=matchMedia('(prefers-reduced-motion:reduce)');
const start=async()=>{
  const T=window.THREE;if(!T)throw 0;
  const R=new T.WebGLRenderer({canvas:cv,antialias:true,alpha:true});R.setClearColor(0,0);
  const g=await(await fetch('assets/roads-coxsbazar.json')).json(),route=router(g);
  const scene=new T.Scene(),cam=new T.PerspectiveCamera(36,1,100,30000);cam.up.set(0,0,1);
  const VS=`attribute vec2 nrm;attribute vec3 col;attribute float along,side;uniform float uW;varying vec3 vC;varying float vA,vS;varying vec2 vP;
void main(){vC=col;vA=along;vS=side;vP=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position.xy+nrm*uW,position.z,1.);}`;
  const FS=`uniform float uP,uO,uSoft,uDash,uFade;varying vec3 vC;varying float vA,vS;varying vec2 vP;
void main(){if(vA>uP)discard;if(uDash>0.&&fract(vA/max(uDash,1.))>.55)discard;float f=1.-smoothstep(2050.,2850.,length(vP-vec2(0.,-100.)));
float s=mix(1.,pow(max(0.,1.-abs(vS)),1.6),uSoft);gl_FragColor=vec4(vC,uO*s*mix(1.,f,uFade));}`;
  const mats=[];
  const mat=(o={})=>{const m=new T.ShaderMaterial({vertexShader:VS,fragmentShader:FS,transparent:true,depthTest:false,depthWrite:false,side:T.DoubleSide,uniforms:{uW:{value:1},uP:{value:1e9},uO:{value:o.o??1},uSoft:{value:o.soft?1:0},uDash:{value:o.dash||0},uFade:{value:o.top?0:1}}});mats.push(m);return m};
  // flat ribbons with mitred corners; rows: [points, half width, [r,g,b]]
  const ribbon=rows=>{const pos=[],nr=[],co=[],al=[],sd=[],ix=[];
    for(const[p,w,c]of rows){let L=0;const base=pos.length/3;
      p.forEach((q,i)=>{const a=p[i-1]||q,b=p[i+1]||q;let ux=q[0]-a[0],uy=q[1]-a[1],vx=b[0]-q[0],vy=b[1]-q[1];const lu=Math.hypot(ux,uy),lv=Math.hypot(vx,vy);L+=lu;
        if(lu){ux/=lu;uy/=lu}if(lv){vx/=lv;vy/=lv}if(!lu){ux=vx;uy=vy}if(!lv){vx=ux;vy=uy}
        let mx=ux+vx,my=uy+vy;const m=Math.hypot(mx,my)||1;mx/=m;my/=m;const k=w/Math.max(.5,mx*ux+my*uy);
        for(const s of[-1,1]){pos.push(q[0],q[1],0);nr.push(-my*k*s,mx*k*s);co.push(...c);al.push(L);sd.push(s)}
        if(i)ix.push(base+2*i-2,base+2*i-1,base+2*i,base+2*i-1,base+2*i+1,base+2*i)})}
    const G=new T.BufferGeometry(),f=(k,a,n)=>G.setAttribute(k,new T.Float32BufferAttribute(a,n));f('position',pos,3);f('nrm',nr,2);f('col',co,3);f('along',al,1);f('side',sd,1);G.setIndex(ix);return G};
  const add=(G,m,o)=>{const x=new T.Mesh(G,m);x.renderOrder=o;x.frustumCulled=false;scene.add(x);return x};
  const pairs=a=>{const r=[];for(let i=0;i<a.length;i+=2)r.push([a[i],a[i+1]]);return r};
  // sea, filled as strips from the shore so the edge fade is smooth
  {const sh=pairs(g.sea),pos=[],ix=[],K=14;sh.forEach((p,i)=>{for(let k=0;k<=K;k++){const t=k/K*2600;pos.push(p[0]-t*.8,p[1]-t*.6,0);if(i&&k){const a=(i-1)*(K+1)+k,b=i*(K+1)+k;ix.push(a-1,a,b-1,a,b,b-1)}}});
   const G=new T.BufferGeometry(),n=pos.length/3,f=(k,v)=>G.setAttribute(k,new T.Float32BufferAttribute(Array.from({length:n*v.length},(_,i)=>v[i%v.length]),v.length));
   G.setAttribute('position',new T.Float32BufferAttribute(pos,3));f('nrm',[0,0]);f('col',[.13,.29,.38]);f('along',[0]);f('side',[0]);G.setIndex(ix);add(G,mat({o:1}),0);
   add(ribbon([[sh,9,[.42,.62,.72]],...g.river.map(r=>[pairs(r),6,[.3,.48,.58]])]),mat({o:.8}),1)}
  const STY=[[17,[.91,.86,.76]],[12,[.72,.79,.75]],[6,[.45,.55,.5]],[4,[.3,.39,.35]]];
  add(ribbon([...g.e.keys()].sort((a,b)=>g.e[b][2]-g.e[a][2]).map(i=>[edgePts(g,i),...STY[g.e[i][2]]])),mat(),2);
  const none=new T.BufferGeometry(),glowM=mat({o:.5,soft:1,top:1}),lineM=mat({top:1}),gapM=mat({dash:60,top:1});
  const glow=add(none,glowM,3),line=add(none,lineM,4),gap=add(none,gapM,5);
  [glow,line,gap].forEach(m=>{m.visible=false});
  const L=(c,t)=>{const s=document.createElement('span');s.className=c;s.textContent=t;$('#ex-labels').append(s);return s};
  const lab={sea:L('ex-sea','Bay of Bengal'),a:L('ex-pin','From'),b:L('ex-pin','To'),gap:L('ex-gap','Missing road')};
  const at=n=>[g.n[2*n],g.n[2*n+1]];

  // ---- state
  const S={a:-1,b:-1,base:null,cut:null,missing:true,az:-.42,azT:-.42,pol:.82,P:1,run:0,vis:false,raf:0,last:0,total:1};
  const km=m=>(m/1000).toFixed(1)+' km',say=t=>{$('#ex-say').textContent=t};
  const draw=()=>{const r=S.b>=0&&S.base&&(S.missing&&S.cut?S.cut:S.base),off=!!(r&&S.cut&&S.missing);
    for(const m of[glow,line,gap])if(m.geometry!==none){m.geometry.dispose();m.geometry=none}
    glow.visible=line.visible=!!r;gap.visible=off;
    if(r){let x=S.a;const p=[at(x)],c=[.94,.66,.36];for(const i of r.ids){p.push(...edgePts(g,i,x).slice(1));x=g.e[i][0]===x?g.e[i][1]:g.e[i][0]}
      glow.geometry=ribbon([[p,95,c]]);line.geometry=ribbon([[p,19,c]]);if(off)gap.geometry=ribbon([[edgePts(g,S.cut.ban),17,[.95,.45,.34]]]);
      S.total=p.reduce((s,q,i)=>i?s+Math.hypot(q[0]-p[i-1][0],q[1]-p[i-1][1]):0,0);S.P=calm.matches?1:0}
    $('#ex-d0').textContent=r&&S.cut?km(S.cut.len):'–';$('#ex-d1').textContent=r?km(S.base.len):'–';
    $('#ex-n0').classList.toggle('ex-on',off);$('#ex-n1').classList.toggle('ex-on',!!r&&!off);
    const b=$('#ex-toggle');b.disabled=!(r&&S.cut);b.textContent=S.missing?'Add the missing road':'Take the road off again';
    if(!r)say('Now pick where the trip ends.');
    else if(!S.cut)say('This trip has good alternatives, so losing one road barely changes it. Try another.');
    else if(off)say(`One road is missing from the map, so the route has to go around it. That adds ${km(S.cut.len-S.base.len)}.`);
    else say(`With that road on the map, the trip is ${km(S.cut.len-S.base.len)} shorter. Finding and adding roads like this is map work.`);
    wake()};
  const trip=(a,b)=>{S.a=a;S.b=b;S.base=route(a,b,-1);S.cut=S.base&&worst(g,route,a,b,S.base);S.missing=true;draw()};
  const preset=()=>{const[a,b,x]=g.p;S.a=a;S.b=b;S.base=route(a,b,-1);S.cut={...route(a,b,x),ban:x};S.missing=true;S.azT=-.42;S.pol=.82;draw()};
  const N=g.n.length/2,near=n=>Math.hypot(g.n[2*n],g.n[2*n+1]+100)<2050;
  const other=()=>{for(let k=0;k<80;k++){const a=Math.random()*N|0,b=Math.random()*N|0,p=at(a),q=at(b),d=Math.hypot(p[0]-q[0],p[1]-q[1]);if(!near(a)||!near(b)||d<1200||d>3200)continue;
    const r=route(a,b,-1),c=r&&worst(g,route,a,b,r);if(c&&c.len>r.len*1.15&&c.len<r.len*2.5){trip(a,b);return}}preset()};
  $('#ex-toggle').onclick=()=>{S.missing=!S.missing;draw()};$('#ex-other').onclick=other;$('#ex-reset').onclick=preset;

  // ---- view
  const c0=new T.Vector3(150,-150,0),v=new T.Vector3();let W=0,H=0,dist=6000;
  const size=()=>{W=stage.clientWidth;H=stage.clientHeight;if(!W||!H)return;R.setPixelRatio(Math.min(devicePixelRatio||1,2));R.setSize(W,H,false);cam.aspect=W/H;cam.updateProjectionMatrix();
    dist=Math.max(5400,3700/(.65*cam.aspect));const k=Math.min(2.4,Math.max(1,dist*.65/H/6.2));mats.forEach(m=>{m.uniforms.uW.value=k});wake()};
  const put=(el,x,y,on,dy)=>{v.set(x,y,0).project(cam);const px=(v.x+1)/2*W,py=(1-v.y)/2*H,show=on&&px>-20&&px<W+20&&py>10&&py<H;el.style.visibility=show?'':'hidden';if(!show)return;const w=el.offsetWidth;el.style.transform=`translate(${Math.min(W-w-4,Math.max(4,px-w/2))}px,${py-dy}px)`};
  const paint=()=>{const s=Math.sin(S.pol),c=Math.cos(S.pol);cam.position.set(c0.x+Math.sin(S.az)*s*dist,c0.y-Math.cos(S.az)*s*dist,c*dist);cam.lookAt(c0);cam.updateMatrixWorld();
    const e=1-Math.pow(1-S.P,2.4);lineM.uniforms.uP.value=glowM.uniforms.uP.value=S.P>=1?1e9:e*S.total;
    R.render(scene,cam);
    put(lab.sea,-1750,-1700,true,8);put(lab.a,...at(Math.max(0,S.a)),S.a>=0,38);put(lab.b,...at(Math.max(0,S.b)),S.b>=0,38);
    if(gap.visible){const p=edgePts(g,S.cut.ban);put(lab.gap,...p[p.length>>1],true,-14)}else lab.gap.style.visibility='hidden'};
  const busy=()=>S.P<1||Math.abs(S.azT-S.az)>.0008;
  const frame=t=>{S.raf=0;const d=S.last?Math.min(.05,(t-S.last)/1000):.016;if(S.P<1)S.P=Math.min(1,S.P+d/1.5);S.az=calm.matches?S.azT:S.az+(S.azT-S.az)*(1-Math.exp(-d*7));paint();if(busy()){S.last=t;wake()}else S.last=0};
  const wake=()=>{if(S.vis&&!S.raf)S.raf=requestAnimationFrame(frame)};

  // ---- input
  const ray=new T.Raycaster(),ground=new T.Plane(new T.Vector3(0,0,1),0),hit=new T.Vector3();
  const nodeAt=e=>{const b=cv.getBoundingClientRect();ray.setFromCamera(new T.Vector2((e.clientX-b.left)/b.width*2-1,1-(e.clientY-b.top)/b.height*2),cam);if(!ray.ray.intersectPlane(ground,hit))return-1;
    let k=-1,m=600*600;for(let i=0;i<N;i++){const q=(g.n[2*i]-hit.x)**2+(g.n[2*i+1]-hit.y)**2;if(q<m){m=q;k=i}}return k};
  let D=null;
  cv.addEventListener('pointerdown',e=>{if(e.button)return;D={x:e.clientX,y:e.clientY,az:S.azT,pol:S.pol,moved:false,id:e.pointerId}});
  cv.addEventListener('pointermove',e=>{if(!D||e.pointerId!==D.id)return;if(e.pointerType==='mouse'&&!e.buttons){D=null;return}const dx=e.clientX-D.x,dy=e.clientY-D.y;if(!D.moved){if(Math.hypot(dx,dy)<7)return;D.moved=true;cv.setPointerCapture(e.pointerId)}
    S.azT=D.az-dx*.006;if(e.pointerType==='mouse')S.pol=Math.min(1.12,Math.max(.12,D.pol-dy*.004));wake()});
  cv.addEventListener('pointerup',e=>{const d=D;D=null;if(!d||d.moved||e.pointerId!==d.id)return;const n=nodeAt(e);if(n<0)return;
    if(S.b>=0||S.a<0){S.a=n;S.b=-1;S.base=S.cut=null;draw()}else if(n!==S.a)trip(S.a,n)});
  cv.addEventListener('pointercancel',()=>{D=null});
  cv.addEventListener('keydown',e=>{const d={ArrowLeft:-.2,ArrowRight:.2}[e.key];if(d){e.preventDefault();S.azT+=d;wake()}});
  cv.addEventListener('webglcontextlost',e=>{e.preventDefault();demo.hidden=true});

  preset();size();new ResizeObserver(size).observe(stage);
  new IntersectionObserver(es=>{const on=es[es.length-1].isIntersecting;if(on&&!S.vis){S.vis=true;if(!S.run){S.run=1;if(!calm.matches){S.az=-1.15;S.P=0}}S.last=0;wake()}else if(!on){S.vis=false;cancelAnimationFrame(S.raf);S.raf=0}},{threshold:.15}).observe(stage);
  window.__ex={settle(){S.run=1;S.az=S.azT;S.P=1;if(!W)size();paint()}};
};
// the demo loads shortly before it scrolls into view; if it cannot run, the text stands alone
const io=new IntersectionObserver(es=>{if(!es.some(e=>e.isIntersecting))return;io.disconnect();demo.hidden=false;
  start().catch(()=>{demo.hidden=true})},{rootMargin:'900px 0px'});
io.observe(root);
})();
{
const $=s=>document.querySelector(s);
const still=matchMedia('(prefers-reduced-motion:reduce)');
const gal=$('#tr-gal'),stage=$('#tr-stage'),figs=[...stage.children],prev=$('#tr-prev'),next=$('#tr-next'),dots=$('#tr-dots'),live=$('#tr-live');
const last=figs.length-1,clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
let pos=2,goal=2,front=-1,raf=0,drag=null,moved=false;
gal.classList.add('tr-on');
const btns=figs.map(f=>f.querySelector('button'));
const caption=i=>figs[i].querySelector('figcaption').textContent;

const draw=()=>{
  const w=figs[0].offsetWidth;
  figs.forEach((f,i)=>{
    const d=i-pos,a=Math.abs(d),s=Math.sign(d),n=Math.min(a,1);
    // front photo faces the viewer; the rest curve away on both sides
    const x=s*w*(n*.62+Math.max(0,a-1)*.34),z=-w*(n*.38+Math.max(0,a-1)*.2);
    f.style.transform=`translate3d(${x.toFixed(1)}px,0,${z.toFixed(1)}px) rotateY(${(-s*n*46).toFixed(2)}deg)`;
    f.style.zIndex=100-Math.round(a*10);
    f.style.setProperty('--dim',(Math.min(a*.32,.75)).toFixed(3));
    f.style.setProperty('--cap',clamp(1-a*2.4,0,1).toFixed(3));
    f.style.visibility=a>3.6?'hidden':'visible';
  });
  const k=clamp(Math.round(pos),0,last);
  if(k!==front){
    front=k;
    btns.forEach((b,i)=>{b.tabIndex=i===k?0:-1;if(i===k)figs[i].removeAttribute('aria-hidden');else figs[i].setAttribute('aria-hidden','true')});
    [...dots.children].forEach((b,i)=>i===k?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current'));
    prev.disabled=k===0;next.disabled=k===last;
  }
};
const step=()=>{
  raf=0;
  pos+=(goal-pos)*.14;
  if(Math.abs(goal-pos)<.001)pos=goal;
  draw();
  if(pos!==goal)raf=requestAnimationFrame(step);
};
const go=(i,say=true)=>{
  goal=clamp(i,0,last);
  if(still.matches){pos=goal;draw()}else if(!raf)raf=requestAnimationFrame(step);
  if(say)live.textContent=`Photo ${goal+1} of ${last+1}. ${caption(goal)}`;
};
figs.forEach((f,i)=>{const b=document.createElement('button');b.type='button';b.setAttribute('aria-label',`Photo ${i+1}`);b.onclick=()=>go(i);dots.append(b)});
prev.onclick=()=>go(Math.round(goal)-1);
next.onclick=()=>go(Math.round(goal)+1);
gal.addEventListener('keydown',e=>{
  const m={ArrowLeft:-1,ArrowRight:1}[e.key];if(!m)return;
  e.preventDefault();const had=btns.includes(document.activeElement);
  go(Math.round(goal)+m);if(had){btns[goal].tabIndex=0;btns[goal].focus({preventScroll:true})}
});

stage.addEventListener('pointerdown',e=>{if(e.button)return;moved=false;drag={id:e.pointerId,x:e.clientX,p:pos,lx:e.clientX,lt:e.timeStamp,v:0}});
addEventListener('pointermove',e=>{
  if(!drag||e.pointerId!==drag.id)return;
  const dx=e.clientX-drag.x;
  if(!moved){if(Math.abs(dx)<6)return;moved=true;stage.classList.add('tr-drag');if(raf){cancelAnimationFrame(raf);raf=0}}
  const w=figs[0].offsetWidth*.62,dt=Math.max(1,e.timeStamp-drag.lt);
  drag.v=drag.v*.6+(-(e.clientX-drag.lx)/w/dt)*.4;drag.lx=e.clientX;drag.lt=e.timeStamp;
  pos=clamp(drag.p-dx/w,-.35,last+.35);draw();
});
const drop=e=>{
  if(!drag||e.pointerId!==drag.id)return;
  const v=e.timeStamp-drag.lt>90?0:drag.v;drag=null;stage.classList.remove('tr-drag');
  if(moved)go(Math.round(pos+clamp(v*220,-2,2)));
};
addEventListener('pointerup',drop);addEventListener('pointercancel',drop);
stage.addEventListener('dragstart',e=>e.preventDefault());

const dlg=$('#tr-dlg'),big=$('#tr-big'),cap=$('#tr-cap');
const show=i=>{const im=btns[i].querySelector('img');big.src=im.currentSrc||im.src;big.alt=im.alt;cap.textContent=caption(i)};
btns.forEach((b,i)=>b.onclick=()=>{
  if(moved){moved=false;return}
  if(i!==front){go(i);return}
  show(i);dlg.showModal();
});
$('#tr-close').onclick=()=>dlg.close();
dlg.onclick=e=>{if(e.target===dlg)dlg.close()};
dlg.addEventListener('keydown',e=>{const m={ArrowLeft:-1,ArrowRight:1}[e.key];if(!m)return;e.preventDefault();go(Math.round(goal)+m,false);show(goal)});
dlg.addEventListener('close',()=>{btns[goal].tabIndex=0;btns[goal].focus({preventScroll:true})});

// 120 participants, regrouped
const field=$('#tr-field'),say=$('#tr-say'),steps=[...$('#tr-steps').children],texts=[...say.children],N=120;
const people=Array.from({length:N},()=>{const i=document.createElement('i');field.append(i);return i});
let mode=0;
const block=(k,n,cols,gap)=>{const rows=Math.ceil(n/cols);return[(k%cols-(cols-1)/2)*gap,(Math.floor(k/cols)-(rows-1)/2)*gap]};
const place=()=>{
  const w=field.clientWidth,h=field.clientHeight;if(!w)return;
  const g=Math.min(w/21,h/12,24);
  people.forEach((p,i)=>{
    let x,y;
    if(mode===0){const c=w<460?15:20,[a,b]=block(i,N,c,Math.min(w/(c+1),h/(N/c+1),30));x=w/2+a;y=h/2+b}
    else if(mode===1){const q=i%4,[a,b]=block(Math.floor(i/4),30,6,g);x=w*(q%2?.74:.26)+a;y=h*(q>1?.76:.24)+b}
    else{const q=i%8,[a,b]=block(Math.floor(i/8),15,5,Math.min(g,w/26));x=w*(.125+(q%4)*.25)+a;y=h*(q>3?.74:.26)+b}
    p.style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`;
    p.style.transitionDelay=still.matches?'0s':`${(i%24)*8}ms`;
    p.className=mode===3?(i%8===2?'tr-hot':'tr-cold'):'';
  });
};
const pick=m=>{mode=m;steps.forEach((b,i)=>b.setAttribute('aria-pressed',i===m));texts.forEach((t,i)=>t.hidden=i!==m);place()};
say.classList.add('tr-one');
steps.forEach((b,i)=>b.onclick=()=>pick(i));
pick(0);
new ResizeObserver(()=>{draw();place()}).observe(gal);
draw();
}
{
const $=s=>document.querySelector(s);
const wrap=$('#pb-wrap'),list=$('#pb-tabs'),tabs=[...list.children],panels=[...wrap.querySelectorAll('.pb-panel')];
const calm=matchMedia('(prefers-reduced-motion:reduce)'),small=matchMedia('(max-width:820px)');
wrap.classList.add('pb-on');
panels.forEach(p=>p.setAttribute('role','tabpanel'));
const pick=(i,focus)=>{
  tabs.forEach((t,k)=>{t.setAttribute('aria-selected',k===i);t.tabIndex=k===i?0:-1});
  panels.forEach((p,k)=>p.classList.toggle('pb-now',k===i));
  if(focus)tabs[i].focus();
};
tabs.forEach((t,i)=>t.onclick=()=>pick(i));
list.addEventListener('keydown',e=>{
  const i=tabs.indexOf(document.activeElement),n=tabs.length;
  const to={ArrowDown:(i+1)%n,ArrowRight:(i+1)%n,ArrowUp:(i+n-1)%n,ArrowLeft:(i+n-1)%n,Home:0,End:n-1}[e.key];
  if(i<0||to===undefined)return;
  e.preventDefault();pick(to,true);
});
const turn=()=>list.setAttribute('aria-orientation',small.matches?'horizontal':'vertical');
small.addEventListener('change',turn);turn();
pick(0);

setTimeout(()=>wrap.classList.add('pb-go'),60);

const dlg=$('#pb-dlg'),big=$('#pb-big');
const enlarge=(src,alt)=>{big.src=src;big.alt=alt;dlg.showModal()};
$('.pb-map').onclick=e=>{const b=e.currentTarget;enlarge(b.dataset.big,b.firstElementChild.alt)};
$('.pb-zoom').onclick=e=>{const m=e.currentTarget.firstElementChild;enlarge(m.src,m.alt)};
$('#pb-close').onclick=()=>dlg.close();
dlg.onclick=e=>{if(e.target===dlg)dlg.close()};

// slides and certificate
const card=$('#pb-card'),pic=card.firstElementChild,box=$('#pb-show'),cap=$('#pb-cap'),ths=[...$('#pb-thumbs').children];
let now=0;
const slide=i=>{now=(i+ths.length)%ths.length;const t=ths[now],im=t.firstElementChild;
  pic.src=t.dataset.src;pic.alt=im.alt;cap.textContent=im.alt;card.classList.toggle('pb-tilt','cert'in t.dataset);
  ths.forEach((b,k)=>b.setAttribute('aria-pressed',k===now))};
ths.forEach((b,i)=>b.onclick=()=>slide(i));
$('#pb-prev').onclick=()=>slide(now-1);$('#pb-next').onclick=()=>slide(now+1);
slide(0);
card.onclick=()=>enlarge(pic.src,pic.alt);
// both certificates lean gently toward the pointer
for(const[area,b]of[[box,card],[$('.pb-zoom').parentElement,$('.pb-zoom')]]){
  area.addEventListener('pointermove',e=>{
    if(calm.matches||e.pointerType==='touch')return;
    const r=area.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
    b.style.setProperty('--ry',(x*18).toFixed(1)+'deg');b.style.setProperty('--rx',(-y*14).toFixed(1)+'deg');
  });
  area.addEventListener('pointerleave',()=>{b.style.removeProperty('--ry');b.style.removeProperty('--rx')});
}
}
// skills network: a small 3D graph on a 2D canvas, so labels stay crisp
(()=>{
const $=s=>document.querySelector(s),cv=$('#sk-cv'),stage=$('#sk-stage'),pick=$('#sk-pick'),shown=$('#sk-shown');
if(!cv||!pick)return;
const PLACES={thesis:'MSc thesis',ra:'Research Assistant, SUST',tum:'TUM online course, 2024',conf:'South Asian Climate Conference, 2024',boh:'Bohubrihi, 2025',pathao:'Pathao',itree:'i-Tree training, 2023',herb:'Bangladesh National Herbarium',poster:'SUST poster, 2023',ms:'Journal manuscript',fivdb:'FIVDB and British Council'};
const KIT=[
 ['Google Earth Engine',[['thesis','Extracted vegetation index and surface temperature for twelve areas, 2009 to 2018'],['ra','Climate and vegetation data for a funded electricity study']]],
 ['R',[['thesis','Linear regression and analysis of variance across settlement types'],['tum','Data analysis for natural resource management'],['conf','Analysis behind the paper presented in Dhaka']]],
 ['Python',[['ra','Extraction and cleaning of climate data'],['boh','Introduction to Python Programming']]],
 ['QGIS and ArcGIS',[['thesis','Study area mapping and settlement classification'],['pathao','Checking road and address data']]],
 ['SQL and BigQuery',[['pathao','Measuring whether a map fix changed what happened to rides']]],
 ['OpenStreetMap',[['pathao','Road networks and routes in Bangladesh and Nepal, including Cumilla and Cox\u2019s Bazar']]],
 ['Tree and plant science',[['itree','Urban tree inventory'],['herb','Specimen identification, keys and digitisation'],['poster','Forest health and leaf physiology']]],
 ['Writing',[['ms','In preparation with three co-authors'],['conf','Conference paper presented in Dhaka'],['pathao','Product requirement documents']]],
 ['Teaching and facilitation',[['fivdb','Three-day climate course for 120 young people, eight action plans mentored'],['pathao','Trained the Nepal operations team on route tools']]]];
const N=[],L=[];
KIT.forEach(([t])=>N.push({t,skill:true,to:[]}));
const at={};Object.entries(PLACES).forEach(([k,t])=>{at[k]=N.length;N.push({t,to:[]})});
KIT.forEach(([,u],i)=>u.forEach(([k,d])=>{const j=at[k];L.push([i,j]);N[i].to.push([j,d]);N[j].to.push([i,d])}));

// fixed layout: springs along links, repulsion between all nodes, same result every visit
N.forEach((n,i)=>{const y=1-2*(i+.5)/N.length,r=Math.sqrt(1-y*y),a=i*2.39996;n.p=[r*Math.cos(a),y,r*Math.sin(a)]});
for(let s=0;s<420;s++){
  const k=.05*(1-s/460);N.forEach(n=>n.f=n.p.map(v=>-v*.35));
  for(let i=0;i<N.length;i++)for(let j=0;j<i;j++){const d=N[i].p.map((v,q)=>v-N[j].p[q]),m=d[0]**2+d[1]**2+d[2]**2+.02;d.forEach((v,q)=>{const f=v*.16/m/Math.sqrt(m);N[i].f[q]+=f;N[j].f[q]-=f})}
  for(const[i,j]of L){const d=N[i].p.map((v,q)=>v-N[j].p[q]),m=Math.hypot(...d)||1;d.forEach((v,q)=>{const f=v/m*(m-.62)*1.5;N[i].f[q]-=f;N[j].f[q]+=f})}
  N.forEach(n=>n.p=n.p.map((v,q)=>v+Math.max(-1,Math.min(1,n.f[q]))*k));
}
const big=Math.max(...N.map(n=>Math.hypot(...n.p)));
N.forEach(n=>{n.p=n.p.map(v=>v/big);n.a=0;n.g=1;n.side=0});

const calm=matchMedia('(prefers-reduced-motion:reduce)'),ctx=cv.getContext('2d');
let W=0,H=0,sel=-1,hov=-1,yaw=-1.1,pit=.35,ty=.25,tp=.16,seen=false,queued=false,last=0,drag=null;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));

const text=i=>{
  const h=document.createElement('h3');
  if(i<0){const p=document.createElement('p');h.textContent='Nine skills, eleven places';p.textContent='Choose a skill to see where it was used, or pick a project or role in the network to see which skills it needed.';shown.replaceChildren(h,p);return}
  const u=document.createElement('ul');h.textContent=N[i].t;
  N[i].to.forEach(([j,d])=>{const l=document.createElement('li'),b=document.createElement('b'),s=document.createElement('span');b.textContent=N[j].t;s.textContent=d;l.append(b,s);u.append(l)});
  shown.replaceChildren(h,u)};
const face=i=>{const[x,y,z]=N[i].p;let t=-Math.atan2(x,z);t+=Math.round((yaw-t)/6.28319)*6.28319;ty=t;tp=clamp(Math.atan2(y,Math.hypot(x,z)),-.55,.55)};
const choose=(i,turn)=>{sel=i;hov=-1;[...pick.children].forEach((b,n)=>b.setAttribute('aria-pressed',n===i));text(i);if(i>=0&&turn)face(i);ask()};
KIT.forEach(([t],i)=>{const b=document.createElement('button');b.type='button';b.textContent=t;b.setAttribute('aria-pressed','false');b.onclick=()=>choose(sel===i?-1:i,true);pick.append(b)});
text(-1);
if(!ctx)return;
stage.hidden=false;

const project=()=>{
  const cy=Math.cos(yaw),sy=Math.sin(yaw),cp=Math.cos(pit),sp=Math.sin(pit),R=Math.min(H*.43,W*.62),Rx=Math.min(W*.38,R*1.35);
  for(const n of N){const[x,y,z]=n.p,x1=x*cy+z*sy,z1=z*cy-x*sy,y2=y*cp-z1*sp,z2=y*sp+z1*cp,q=3.2/(3.2-z2);
    n.z=z2;n.q=q;n.x=W/2+x1*q*Rx;n.y=H/2-y2*q*R;n.r=(n.skill?8.5:7)*q}};
const near=i=>{const s=new Set([i]);N[i].to.forEach(([j])=>s.add(j));return s};

const draw=dt=>{
  const e=1-Math.exp(-dt*5.5),snap=dt>5||calm.matches;let busy=false;
  const go=(v,t,eps)=>{if(snap||Math.abs(t-v)<eps)return t;busy=true;return v+(t-v)*e};
  yaw=go(yaw,ty,.0008);pit=go(pit,tp,.0008);project();
  const cur=hov>=0?hov:sel,lit=cur>=0?near(cur):null;
  ctx.clearRect(0,0,W,H);ctx.font='600 '+(W<520?14:16)+'px "Barlow Semi Condensed","Arial Narrow",Arial,sans-serif';ctx.textBaseline='middle';
  N.forEach((n,i)=>n.g=go(n.g,!lit||lit.has(i)?1:.2,.01));
  for(const[i,j]of L){const a=N[i],b=N[j],on=cur===i||cur===j,k=Math.min(a.g,b.g)*clamp(.62+(a.z+b.z)*.2,.3,1);
    ctx.globalAlpha=on?1:k*(lit?.35:.6);ctx.strokeStyle=on?'#f0a95b':'#8fb0a0';ctx.lineWidth=on?2.4:1.3;
    ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke()}
  const order=N.map((_,i)=>i).sort((a,b)=>N[a].z-N[b].z);
  for(const i of order){const n=N[i],m=i===cur;ctx.globalAlpha=1;ctx.beginPath();ctx.arc(n.x,n.y,n.r+(m?3:0),0,7);
    ctx.fillStyle='#14241c';ctx.fill();ctx.globalAlpha=n.g*clamp(.75+n.z*.3,.5,1);
    if(n.skill){ctx.fillStyle='#f0a95b';ctx.fill()}else{ctx.lineWidth=2.4;ctx.strokeStyle='#dfe9e3';ctx.stroke()}
    if(m){ctx.globalAlpha=1;ctx.lineWidth=2;ctx.strokeStyle='#fff';ctx.beginPath();ctx.arc(n.x,n.y,n.r+7,0,7);ctx.stroke()}}
  // labels: most important first, skip any that would collide
  const rank=i=>(i===cur?20:0)+(lit&&lit.has(i)?10:0)+(N[i].skill?1.2:0)+N[i].z,put=[],h=20;
  for(const i of order.slice().sort((a,b)=>rank(b)-rank(a))){const n=N[i];let ok=false;
    if(!lit||lit.has(i)){const w=ctx.measureText(n.t).width+8,g=n.r+6+(i===cur?6:0);
      const spots=[[n.x+g,n.y-h/2],[n.x-g-w,n.y-h/2],[n.x-w/2,n.y+g],[n.x-w/2,n.y-g-h]];
      for(let s=0;s<4&&!ok;s++){const k=(n.side+s)%4;let[x,y]=spots[k];
        if(k>1)x=clamp(x,2,Math.max(2,W-w-2));
        if(x<0||x+w>W||y<0||y+h>H)continue;
        if(put.some(b=>x<b[0]+b[2]&&b[0]<x+w&&y<b[1]+h&&b[1]<y+h))continue;
        if(N.some(o=>o!==n&&(!lit||lit.has(N.indexOf(o)))&&o.x+o.r>x&&o.x-o.r<x+w&&o.y+o.r>y&&o.y-o.r<y+h))continue;
        ok=true;n.side=k;n.box=[x,y,w,h];put.push(n.box)}}
    n.a=go(n.a,ok?1:0,.02);if(!ok)n.box=n.a>.02&&n.box;
    if(ok&&n.a>.02){const[x,y]=n.box;ctx.globalAlpha=n.a*.72;ctx.fillStyle='#0c1812';ctx.fillRect(x,y,n.box[2],h);
      ctx.globalAlpha=n.a;ctx.fillStyle=i===cur?'#fff':n.skill?'#f7c890':'#e6efe9';ctx.fillText(n.t,x+4,y+h/2+1)}}
  ctx.globalAlpha=1;return busy};
const frame=t=>{queued=false;if(!seen||!W)return;const dt=Math.min(.05,(t-last)/1000||.016);last=t;if(draw(dt))ask()};
const ask=()=>{if(!queued&&seen){queued=true;requestAnimationFrame(frame)}};

const size=()=>{const b=cv.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);if(!b.width)return;W=b.width;H=b.height;cv.width=Math.round(W*d);cv.height=Math.round(H*d);ctx.setTransform(d,0,0,d,0,0);draw(0);ask()};
new ResizeObserver(size).observe(cv);
new IntersectionObserver(e=>{seen=e[e.length-1].isIntersecting;ask()}).observe(cv);
if(document.fonts)document.fonts.ready.then(ask);

const hit=(e,reach)=>{const b=cv.getBoundingClientRect(),x=e.clientX-b.left,y=e.clientY-b.top;let k=-1,m=reach;
  N.forEach((n,i)=>{const d=Math.hypot(n.x-x,n.y-y);if(d<m){m=d;k=i}});
  if(k<0)k=N.findIndex(n=>n.a>.5&&n.box&&x>=n.box[0]&&x<=n.box[0]+n.box[2]&&y>=n.box[1]&&y<=n.box[1]+n.box[3]);
  return k};
const point=i=>{if(i===hov)return;hov=i;cv.classList.toggle('sk-over',i>=0);text(i>=0?i:sel);ask()};
cv.addEventListener('pointerdown',e=>{if(e.button)return;drag={x:e.clientX,y:e.clientY,ty:yaw,tp:pit,far:false}});
cv.addEventListener('pointermove',e=>{
  if(!drag){if(e.pointerType==='mouse')point(hit(e,20));return}
  const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
  if(!drag.far&&Math.hypot(dx,dy)>6){drag.far=true;cv.setPointerCapture(e.pointerId);cv.classList.add('sk-drag');if(hov>=0)point(-1)}
  if(drag.far){ty=drag.ty+dx*.008;tp=clamp(drag.tp+dy*.006,-.9,.9);ask()}});
const end=()=>{drag=null;cv.classList.remove('sk-drag')};
cv.addEventListener('pointerup',e=>{if(drag&&!drag.far){const i=hit(e,e.pointerType==='mouse'?20:30);choose(i===sel?-1:i,i>=0)}end()});
cv.addEventListener('pointercancel',end);
cv.addEventListener('pointerleave',()=>{if(!drag)point(-1)});
cv.addEventListener('keydown',e=>{
  const s={ArrowRight:1,ArrowLeft:-1}[e.key];
  if(s){e.preventDefault();choose(sel<0?(s>0?0:N.length-1):(sel+s+N.length)%N.length,true)}
  else if(e.key==='Escape'&&sel>=0)choose(-1)});
window.__sk={settle(){if(!W)size();draw(99)}};
})();
// tree rings: one ring per year, drawn once as SVG with repeatable irregularity
(()=>{
const $=s=>document.querySelector(s),svg=$('#rg-svg'),years=$('#rg-years'),shown=$('#rg-shown'),key=$('#rg-key');
if(!svg)return;
const FOREST='BSc, Forestry and Environmental Science',MS='MSc, Forestry and Environmental Science';
const Y={
 2018:[['Started the '+FOREST,'SUST, Sylhet']],
 2019:[[FOREST,'SUST, Sylhet. Studies continued']],
 2020:[[FOREST,'SUST, Sylhet. Studies continued']],
 2021:[[FOREST,'SUST, Sylhet. Studies continued']],
 2022:[['Completed the BSc','CGPA 3.76 of 4.00, with distinction'],['Started the '+MS,'SUST, Sylhet']],
 2023:[['Research Assistant, SUST','From November, on temperature and electricity use'],['Poster on forest health and leaf physiology','SUST'],['i-Tree training on urban tree inventory','US Forest Service and USAID, online']],
 2024:[['Completed the MSc','CGPA 3.90 of 4.00, with distinction, and the Academic Distinction Award'],['Intern, Bangladesh National Herbarium','January to February'],['Paper at the 2nd South Asian Climate Conference','Dhaka, November'],['Youth Facilitator, FIVDB','From October, funded by the British Council'],['Natural Resource Management Data Analysis in R','Technical University of Munich, online']],
 2025:[['Finished as Research Assistant, SUST','February'],['Joined Pathao','May, as Associate, Map Operations'],['National Science and Technology Fellowship','Ministry of Science and Technology, Bangladesh'],['Finished as Youth Facilitator, FIVDB','March'],['Introduction to Python Programming','Bohubrihi']],
 2026:[['Maps and Operations Executive, Pathao','Since January'],['AI Fluency: Framework and Foundations','Anthropic']]};
const STAGE=[['BSc, 2018 to 2022','#1f6b4a',2018,2022],['MSc, 2022 to 2024','#2c6aa3',2022,2024],['Research and work, 2023 to 2026','#a63d2d',2023,2026]];
const main=y=>y<2022?0:y<2025?1:2;
const list=Object.keys(Y).map(Number),wide=[25,21,27,19,23,26,22,28,20];

const NS='http://www.w3.org/2000/svg';
const add=(tag,at,to=svg)=>{const e=document.createElementNS(NS,tag);for(const k in at)e.setAttribute(k,at[k]);to.append(e);return e};
const rnd=(s=>()=>{s=(s*16807)%2147483647;return s/2147483647})(20182026);
// every ring shares one trunk shape; each adds a slight wobble too small to cross its neighbour
const blob=(R,wob=1.1,ph=0,n=120)=>{let d='';for(let i=0;i<n;i++){const a=i/n*Math.PI*2,g=R/228;
  const r=R*(1+.022*Math.sin(a+.7)+.018*Math.sin(2*a+2.1)+.011*Math.sin(3*a+4.4)-.03*g*Math.exp(-(((a-2.35)/.22)**2)))+wob*(Math.sin(7*a+ph)+.7*Math.sin(13*a+ph*2.3));
  d+=(i?'L':'M')+(272+9*g+r*Math.cos(a)).toFixed(1)+' '+(280+4*g+r*Math.sin(a)).toFixed(1)}return d+'Z'};
const rough=(R,amp)=>{let d='';const n=190;for(let i=0;i<n;i++){const a=i/n*Math.PI*2,r=R*(1+.022*Math.sin(a+.7)+.018*Math.sin(2*a+2.1)+.011*Math.sin(3*a+4.4)-.03*Math.exp(-(((a-2.35)/.22)**2)))+amp*(rnd()-.5)*2;d+=(i?'L':'M')+(281+r*Math.cos(a)).toFixed(1)+' '+(284+r*Math.sin(a)).toFixed(1)}return d+'Z'};

add('path',{d:rough(247,3.4),fill:'#4a3323'});
add('path',{d:rough(240,2.2),fill:'#6d4d35'});
add('path',{d:rough(234,1.3),fill:'#c79f6d'});
const edge=[17];wide.forEach(w=>edge.push(edge[edge.length-1]+w));
const wood=['#c98f58','#cf9a63','#d4a46e','#d8ad78','#dcb682','#dfbc8a','#e2c293','#e5c89b','#e8cea4'];
for(let k=8;k>=0;k--)add('path',{d:blob(edge[k+1],1.1,k),fill:wood[k]});
add('path',{d:blob(edge[0],.5,9),fill:'#a96f41'});
add('path',{d:blob(5,.2,1),fill:'#5f3b20'});
// grain and rays sit above the wood and ignore the pointer
const tex=add('g',{class:'rg-tex',fill:'none',stroke:'#7a4c28'});
const rings=add('g',{});
for(let k=0;k<9;k++){const a=edge[k],w=wide[k];
  for(let m=1;m<6;m++)add('path',{d:blob(a+w*Math.pow(m/6,.72),1.1,k+m*.17),'stroke-width':.5,opacity:(.12+m*.05).toFixed(2)},tex);
  add('path',{d:blob(a+w,1.1,k),'stroke-width':1.8,opacity:.75},tex)}
let ray='';for(let i=0;i<150;i++){const a=rnd()*6.283,r=26+rnd()*150,l=14+rnd()*42;ray+=`M${(279+r*Math.cos(a)).toFixed(1)} ${(283+r*Math.sin(a)).toFixed(1)}L${(279+(r+l)*Math.cos(a+.01)).toFixed(1)} ${(283+(r+l)*Math.sin(a+.01)).toFixed(1)}`}
add('path',{d:ray,'stroke-width':.6,opacity:.2},tex);
add('path',{d:'M274 281L352 262L433 250L356 267ZM270 284L236 330L214 384L243 332Z',fill:'#5f3b20',stroke:'none',opacity:.42},tex);

const ring=list.map((y,k)=>add('path',{class:'rg-ring',d:blob(edge[k+1],1.1,k)+blob(edge[k],k?1.1:.5,k?k-1:9),'fill-rule':'evenodd',fill:STAGE[main(y)][1]},rings));
const num=list.map((y,k)=>{const t=add('text',{class:'rg-num',x:276+k,y:(282-(edge[k]+edge[k+1])/2*1.02).toFixed(1)});t.textContent=y;return t});

let sel=2024,stage=-1;
const make=(tag,txt)=>{const e=document.createElement(tag);e.textContent=txt;return e};
const light=(a,b)=>{svg.classList.add('rg-has');list.forEach((y,k)=>{const on=y>=a&&y<=b;ring[k].classList.toggle('rg-on',on);num[k].classList.toggle('rg-on',on)})};
const write=y=>{const u=document.createElement('ul');Y[y].forEach(([b,s])=>{const l=document.createElement('li');l.append(make('b',b),make('span',s));u.append(l)});shown.replaceChildren(make('h3',y),u)};
const press=()=>{[...years.children].forEach((b,i)=>b.setAttribute('aria-pressed',stage<0&&list[i]===sel));[...key.children].forEach((b,i)=>b.setAttribute('aria-pressed',i===stage))};
const rest=()=>{write(sel);stage<0?light(sel,sel):light(STAGE[stage][2],STAGE[stage][3])};
const choose=y=>{sel=y;stage=-1;press();rest()};
list.forEach((y,k)=>{const b=make('button',y);b.type='button';b.onclick=()=>choose(y);years.append(b);
  ring[k].addEventListener('click',()=>choose(y));
  ring[k].addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){light(y,y);write(y)}})});
rings.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')rest()});
STAGE.forEach(([t,c],i)=>{const b=document.createElement('button'),s=document.createElement('i');b.type='button';s.style.background=c;b.append(s,t);
  b.onclick=()=>{stage=stage===i?-1:i;press();rest()};key.append(b)});
press();rest();
$('#rg-live').hidden=false;
})();