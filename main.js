{
const $=i=>document.getElementById(i),cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ph=(p,a,b)=>{const t=cl((p-a)/(b-a));return t*t*(3-2*t)},mix=(a,b,t)=>a+(b-a)*t;
const root=document.documentElement,isFlat=()=>root.classList.contains('flat'),still=matchMedia('(prefers-reduced-motion:reduce)'),mob=()=>innerWidth<=760,small=()=>innerWidth<=1000,dpr=()=>Math.min(devicePixelRatio||1,2);
const prog=e=>{const r=e.getBoundingClientRect();return cl((65-r.top)/(r.height-innerHeight+65))};
const fit=(c,w,h)=>{const d=dpr(),W=Math.round(w*d),H=Math.round(h*d);if(c.width!==W||c.height!==H){c.width=W;c.height=H}return d};
/* hero: scroll position to film frame. Slow stretches are where a caption is read */
const KEY=[[0,0],[.05,11],[.11,22],[.17,34],[.27,56],[.34,68],[.44,86],[.55,108],[.62,122],[.68,130],[.73,143],[.775,153],[.805,157],[.86,171],[.89,176],[.94,190],[.975,200],[1,203]],CAP=[9,25,57,107,135,158,178,999],words=[...$('words').children];
const frameAt=p=>{let i=1;while(i<KEY.length-1&&p>KEY[i][0])i++;const[a,b]=[KEY[i-1],KEY[i]];return mix(a[1],b[1],cl((p-a[0])/(b[0]-a[0])))};
const film={N:204,step:1,dir:'f',blob:[],bmp:new Map,busy:new Set,at:0,want:0,raf:0,shown:-1,w:0,h:0};
const near=(n,d)=>{const s=film.step;for(let k=0;k<film.N;k+=s){for(const q of d?[n+k*d,n-k*d]:[n+k,n-k])if(film.bmp.has(q))return q}return -1};
const paint=()=>{const c=$('gl'),x=c.getContext&&c.getContext('2d');if(!x)return;const s=film.step,f=film.at,a=Math.min(film.N-s,Math.floor(f/s)*s),b=Math.min(film.N-s,a+s),t=(f-a)/s,A=near(a),B=film.bmp.has(b)&&A===a?b:A;if(A<0)return;
 const key=A+'/'+B+'/'+t.toFixed(2)+'/'+c.width+'x'+c.height;if(key===film.shown)return;film.shown=key;
 const put=(m,al)=>{const k=Math.min(c.height/m.height,c.width/(m.width*(m.width>800?.62:.9))),w=m.width*k,h=m.height*k;x.globalAlpha=al;x.drawImage(m,(c.width-w)/2,(c.height-h)/2,w,h)};
 x.globalAlpha=1;x.fillStyle='#000';x.fillRect(0,0,c.width,c.height);put(film.bmp.get(A),1);if(B!==A&&t>.02)put(film.bmp.get(B),t);if(!root.classList.contains('live'))root.classList.add('live')};
const stock=()=>{const s=film.step,c=Math.round(film.want/s)*s,keep=q=>Math.abs(q-c)<=14*s;for(const[q,m]of film.bmp)if(!keep(q)&&q!==near(Math.floor(film.at/s)*s)){m.close();film.bmp.delete(q)}
 for(let k=0;k<=12;k++)for(const q of[c+k*s,c-k*s])if(film.blob[q]&&!film.bmp.has(q)&&!film.busy.has(q)&&film.busy.size<6){film.busy.add(q);createImageBitmap(film.blob[q]).then(m=>{film.busy.delete(q);film.bmp.set(q,m);film.shown=-1;kick()},()=>film.busy.delete(q))}};
const run=()=>{film.raf=0;const d=film.want-film.at;film.at=Math.abs(d)<.02?film.want:film.at+d*.2;stock();paint();
 let n=0;while(film.at>=CAP[n])n++;words.forEach((w,i)=>w.classList.toggle('on',i===n));if(film.at!==film.want)kick()};
const kick=()=>{if(!film.raf&&!isFlat())film.raf=requestAnimationFrame(run)};
const draw=()=>{if(isFlat())return;film.want=Math.min(film.N-film.step,Math.round(frameAt(prog($('scene')))/film.step)*film.step);kick()};
const load=async()=>{const s=film.step,q=[],seen=new Set,add=i=>{if(i>=0&&i<film.N&&i%s===0&&!seen.has(i)){seen.add(i);q.push(i)}};for(let i=0;i<20;i++)add(i);for(const g of[16,8,4,2,1])for(let i=0;i<film.N;i+=g)add(i);
 const get=async i=>{for(let t=0;t<3;t++)try{const r=await fetch(`img/${film.dir}/${String(i).padStart(3,'0')}.webp`);if(!r.ok)throw r.status;film.blob[i]=await r.blob();return true}catch{await new Promise(r=>setTimeout(r,400))}};
 if(!await get(0))return flat();draw();q.shift();const go=async()=>{while(q.length){const c=film.want,b=q.findIndex(i=>Math.abs(i-c)<8);const i=q.splice(b<0?0:b,1)[0];await get(i);if(Math.abs(i-film.want)<16)kick()}};await Promise.all([...Array(6)].map(go))};
/* harmonies: four strings that move and sound. The strings are a picture, bent slice by slice */
const hst=$('hstage'),hs=[...document.querySelectorAll('.hs')],FR=[.14,.38,.62,.86],HZ=[146.83,196,246.94,329.63],SP=.122/.0458,RAD=[.00078,.00062,.00046,.00034].map(r=>r/.0458);
const amp=[0,0,0,0],t0=[0,0,0,0],off=[0,0,0,0],glow=[0,0,0,0],aim=[0,0,0,0];let sy=[],sx=0,sw=0,sh=0,lit=0,loop=0,ac=null,tint=null;const buf=[],sim=new Image;
sim.onload=()=>{tint=document.createElement('canvas');tint.width=sim.width;tint.height=sim.height;const x=tint.getContext('2d');if(!x){tint=null;return}x.drawImage(sim,0,0);x.globalCompositeOperation='source-atop';x.fillStyle='rgba(140,240,165,.62)';x.fillRect(0,0,tint.width,tint.height);strings()};
const strings=()=>{const c=$('ssvg');if(!sw||!c.getContext)return;const d=fit(c,sw,hst.clientHeight),x=c.getContext('2d');if(!x)return;x.setTransform(d,0,0,d,0,0);x.clearRect(0,0,sw,c.height);if(!tint)return;
 const W=SP*sh,ih=W*sim.height/sim.width,L=sw+40-sx,k=sim.width/W;
 FR.forEach((_,i)=>{const cy=.5-(.006-.004*i)/(.122*sim.height/sim.width),bh=Math.max(6,RAD[i]*sh*3.2),y0=cy*ih-bh/2,o=off[i],top=q=>sy[i]-bh/2+o*Math.sin(Math.PI*cl(q/L)),r=RAD[i]*sh;
  const sg=x.createLinearGradient(sx+sh*.03,0,sx+L*.75,0);sg.addColorStop(0,'rgba(0,0,0,0)');sg.addColorStop(.09,'rgba(0,0,0,.13)');sg.addColorStop(1,'rgba(0,0,0,0)');x.strokeStyle=sg;x.lineCap='butt';
  for(let w=1.4;w<5;w+=.7){x.lineWidth=r*w;x.beginPath();x.moveTo(sx,sy[i]+r*2.6);x.quadraticCurveTo(sx+L/2,sy[i]+r*4+o*2,sx+L,sy[i]+r*5);x.stroke()}
  const g=glow[i],un=isFlat()?1:mix(.55,1,cl(g));const ramp=sh*.16;for(let q=0,st;q<L;q+=st){st=q<ramp&&g>1||Math.abs(o)>=.2?5:L;if(q<ramp&&q+st>ramp&&st===L)st=ramp-q;const w=Math.min(st+(st<L?.6:0),L-q),tg=cl(g-1)*cl(q/ramp);let u=q%W;const parts=u+w>W?[[q,W-u,u],[q+W-u,w-W+u,0]]:[[q,w,u]];
   for(let[px,pw,pu]of parts)while(pw>.01){const cw=Math.min(pw,W-pu);for(const[im,al]of[[sim,un],[tint,tg]])if(al>.01){x.globalAlpha=al;x.drawImage(im,pu*k,y0*k,cw*k,bh*k,sx+px,top(px+cw/2),cw,bh)}px+=cw;pw-=cw;pu=0}}x.globalAlpha=1})};
const hsize=()=>{sw=hst.clientWidth;const H=$('strs').clientHeight;sh=small()?H-92:H;const iw=1.5*sh,x=small()?Math.max(sw*.13,sh*.0):Math.min(sw*.36,.63*sh);sx=x;$('bridge').style.left=x-.42*iw+'px';sy=FR.map(f=>(.5+(f-.5)*1.0142)*sh);hs.forEach((e,i)=>{e.style.top=sy[i]+'px';e.style.left=x+(small()?16:Math.max(44,sh*.17))+'px';e.style.setProperty('--th',RAD[i]*sh+'px')});strings()};
const line=(i,o)=>{off[i]=o};
const tick=t=>{loop=0;let go=false;amp.forEach((a,i)=>{if(a){const s=(t-t0[i])/1000,k=a*Math.exp(-2.4*s);if(k<.3){amp[i]=0;line(i,0)}else{line(i,k*Math.sin(s*(70+i*14)));go=true}}const d=aim[i]-glow[i];if(Math.abs(d)>.01){glow[i]+=d*.12;go=true}else glow[i]=aim[i]});strings();if(go)loop=requestAnimationFrame(tick)};
const tone=i=>{if(!ac||ac.state!=='running')return;if(!buf[i]){const r=ac.sampleRate,n=r*3|0,N=Math.round(r/HZ[i]),b=ac.createBuffer(1,n,r),d=b.getChannelData(0);let q=0;for(let j=0;j<n;j++){if(j<N){q=.5*q+.5*(Math.random()*2-1);d[j]=q}else d[j]=.9965*.5*(d[j-N]+d[j-N+1<j?j-N+1:j-N])}for(let j=0;j<n;j++)d[j]*=1-j/n;buf[i]=b}
 const s=ac.createBufferSource(),g=ac.createGain();s.buffer=buf[i];g.gain.value=.55;s.connect(g).connect(ac.destination);s.start()};
const pluck=(i,a=15,loud=true)=>{if(loud)tone(i);if(still.matches)return;amp[i]=a;t0[i]=performance.now();if(!loop)loop=requestAnimationFrame(tick)};
const strum=loud=>[0,1,2,3].forEach(i=>setTimeout(()=>pluck(i,20,loud),i*85));
$('play').addEventListener('click',async()=>{ac=ac||new AudioContext();await ac.resume();strum(true);$('play').textContent='Play them again'});
let py=null;hst.addEventListener('pointermove',e=>{const y=e.clientY-hst.getBoundingClientRect().top;if(e.pointerType==='mouse'&&py!==null&&lit&&e.clientX>sx)sy.forEach((v,i)=>{if((py-v)*(y-v)<0)pluck(i,Math.min(24,8+Math.abs(y-py)*.5))});py=y});hst.addEventListener('pointerleave',()=>py=null);
hst.addEventListener('pointerdown',e=>{if(e.target.closest('button')||!lit)return;const y=e.clientY-hst.getBoundingClientRect().top;sy.forEach((v,i)=>{if(Math.abs(v-y)<34)pluck(i,18)})});
const shine=a=>{let c=false;a.forEach((v,i)=>{if(aim[i]!==v){aim[i]=v;c=true}});if(c&&!loop)loop=requestAnimationFrame(tick)};
const harm=()=>{if(isFlat()){lit=4;hs.forEach(e=>e.classList.add('on'));$('play').classList.add('on');shine([1,1,1,1]);return}
 const p=prog($('about')),w=p>.13?1:0,out=ph(p,.27,.33),n=p<.4?0:p<.52?1:p<.64?2:p<.76?3:4;
 $('bnew').style.clipPath=`inset(0 ${100-w*100}% 0 0)`;document.querySelector('.big.old').style.clipPath=`inset(0 0 0 ${w*100}%)`;
 $('turnw').style.opacity=1-out;$('turnw').style.transform=`scale(${1+out*.1})`;$('strs').style.visibility=p>.27?'visible':'hidden';$('strs').style.opacity=ph(p,.29,.36);
 if(n>lit)for(let i=lit;i<n;i++)pluck(i,15,false);const all=p>.87;if(all&&!$('play').classList.contains('on')&&lit)strum(false);lit=n;
 hs.forEach((e,i)=>{e.classList.toggle('on',i<n);e.classList.toggle('now',all||i===n-1)});shine(hs.map((_,i)=>all||i===n-1?2:i<n?1:0));$('play').classList.toggle('on',all)};
/* instruments: one slider. Each piece stands on the same floor and turns as it moves; k = height of its picture, f = where its floor is */
const PC=[{n:'guitar',a:620/1100,k:1.1,f:.955},{n:'cajon',a:1,k:.8,f:.885},{n:'stand',a:760/613,k:.74,f:.835},{n:'speaker',a:760/595,k:.66,f:.76}],pcs=[...document.querySelectorAll('.pc')],nms=[...document.querySelectorAll('.nm')],tabs=[...$('tabs').children],
 info=[['Every guitar carries its own grain, knots, and marks.','Tell me when the guitar is ready','ig'],['Hand-built for deep resonance and rhythm.','Tell me when the cajón is ready','ic'],['Made from the same reclaimed wood as our instruments.','Tell me when the stand is ready','is'],['Put your phone in the slot and the wood makes it louder.','Tell me when the speaker is ready','ip']];
let pos=0,goal=0,cur=-1,sl=0,drag=null;
const turnTo=(i,f)=>{const o=PC[i],m=o.im,c=pcs[i].firstElementChild;if(!m||!m.complete||!m.naturalWidth)return;const x=c.getContext&&c.getContext('2d');if(!x)return;const key=c.width+'/'+f.toFixed(1);if(o.key===key)return;o.key=key;
 const a=Math.floor(f),t=f-a,w=m.naturalWidth/5,h=m.naturalHeight/3,put=(q,al)=>{x.globalAlpha=al;x.drawImage(m,q%5*w,Math.floor(q/5)*h,w,h,0,0,c.width,c.height)};x.globalAlpha=1;x.clearRect(0,0,c.width,c.height);const q=cl(Math.round(f),0,14);put(q,1)};
const psz=()=>{const H=$('floor').clientHeight,W=innerWidth,s=small(),base=s?Math.min(H*.97,W*1.25):H*1.02;PC.forEach((o,i)=>{let h=base*o.k/1.1*(s&&i?1.02:1),w=h*o.a;const y=H*(s?.96:.945)-h*o.f;pcs[i].style.cssText+=`;width:${w}px;height:${h}px;margin-left:${-w/2}px;top:${y}px`;fit(pcs[i].firstElementChild,w,h);o.key=0;o.w=w;o.ny=s&&i>1?H*.085:0})};
const place=()=>{const w=innerWidth,sp=small()?.78:.385,bk=$('floor').clientHeight*(small()?.1:.24);pcs.forEach((e,i)=>{let d=((i-pos)%4+4)%4;if(d>2)d-=4;const a=Math.abs(d),k=Math.min(a,1);
  e.style.transform=`translate3d(${d*sp*w}px,${-k*bk}px,0) scale(${1-k*.4})`;e.style.transformOrigin=`50% ${PC[i].f*100}%`;e.style.opacity=a>1.45?0:a>1?1-(a-1)/.45:1;e.style.zIndex=a<.5?2:1;if(a<1.5)turnTo(i,cl(7+d*7,0,14));
  nms[i].style.transform=`translate3d(${d*1.06*w}px,${PC[i].ny||0}px,0)`;nms[i].style.visibility=a<1?'visible':'hidden'});
 const c=((Math.round(pos)%4)+4)%4;if(c!==cur){cur=c;tabs.forEach((t,i)=>{t.classList.toggle('on',i===c);t.setAttribute('aria-pressed',i===c)});pcs.forEach((e,i)=>e.setAttribute('aria-hidden',i!==c));const x=$('tx');x.children[0].textContent=tabs[c].dataset.t;x.children[1].textContent=info[c][0];x.lastElementChild.textContent=info[c][1];x.lastElementChild.dataset.pick=info[c][2]}};
const slide=()=>{sl=0;const d=goal-pos;if(still.matches||Math.abs(d)<.0008&&!drag){pos=goal;place();return}pos+=d*(drag?.35:.105);place();sl=requestAnimationFrame(slide)};
const go=g=>{goal=g;if(!sl)sl=requestAnimationFrame(slide)},fl=$('floor');
$('next').onclick=()=>go(Math.round(goal)+1);$('prev').onclick=()=>go(Math.round(goal)-1);
tabs.forEach((t,i)=>t.onclick=()=>{let d=((i-Math.round(goal))%4+4)%4;if(d>2)d-=4;go(Math.round(goal)+d)});
fl.addEventListener('pointerdown',e=>{if(e.button)return;drag={x:e.clientX,g:goal,t:performance.now()};try{fl.setPointerCapture(e.pointerId)}catch{}});
fl.addEventListener('pointermove',e=>{if(drag)go(drag.g-(e.clientX-drag.x)/(innerWidth*(mob()?.7:.4)));});
const drop=e=>{if(!drag)return;const dx=e.clientX-drag.x,q=performance.now()-drag.t,g=drag.g;drag=null;if(Math.abs(dx)<8){const s=e.type==='pointerup'?(e.clientX<innerWidth*.3?-1:e.clientX>innerWidth*.7?1:0):0;go(Math.round(g)+s)}else go(Math.abs(dx)>30&&q<350?Math.round(g)-Math.sign(dx):Math.round(goal))};
fl.addEventListener('pointerup',drop);fl.addEventListener('pointercancel',drop);
$('instruments').addEventListener('keydown',e=>{if(e.key==='ArrowRight')$('next').click();if(e.key==='ArrowLeft')$('prev').click()});
$('tx').addEventListener('click',e=>{const k=e.target.dataset.pick;if(k)$(k).checked=true});
document.querySelectorAll('[data-go]').forEach(a=>a.addEventListener('click',()=>tabs[+a.dataset.go].click()));
/* process: one frame in the logo's shape. The next photo opens from the sharp corner, and that corner walks round the frame */
const pw=[...$('pw').children],steps=[...$('steps').children],figs=[...$('beams').children];let pv=0;
const proc=()=>{if(isFlat())return;const n=Math.min(3,Math.floor(prog($('process'))*4));if(n===pv)return;figs.forEach((f,i)=>{f.className=i===pv?'was':''});void figs[n].offsetWidth;figs[n].className='on';pv=n;$('pstage').dataset.n=n;[pw,steps].forEach(l=>l.forEach((e,i)=>e.classList.toggle('on',i===n)))};
steps[0].classList.add('on');steps.forEach((b,i)=>b.onclick=()=>{const e=$('process');scrollTo({top:e.getBoundingClientRect().top+scrollY-65+(e.offsetHeight-innerHeight+65)*(i+.4)/4,behavior:still.matches?'auto':'smooth'})});
const soon=(id,f)=>new IntersectionObserver((e,o)=>{if(e.some(x=>x.isIntersecting)){o.disconnect();f()}},{rootMargin:'2500px'}).observe($(id));
soon('about',()=>sim.src='img/strings.webp');soon('process',()=>figs.forEach(f=>f.firstElementChild.loading='eager'));
soon('instruments',()=>PC.forEach(o=>{o.im=new Image;o.im.onload=()=>{o.key=0;place()};o.im.src=`img/t-${o.n}${mob()?'-m':''}.webp`}));
const size=()=>{if(!isFlat()){const f=$('film');fit($('gl'),f.clientWidth,f.clientHeight);film.shown=-1}hsize();psz();draw();harm();place();proc()};let rq=0;
addEventListener('scroll',()=>{if(!rq)rq=requestAnimationFrame(()=>{rq=0;draw();harm();proc()})},{passive:true});addEventListener('resize',size);
const email=$('email'),msg=$('msg');email.addEventListener('input',()=>{email.removeAttribute('aria-invalid');msg.textContent=''});
/* signup: data-endpoint on the form is the address of signup/Code.gs. While it is empty nothing is sent, and the page says so */
const SAY={added:'Thank you. You are on the list.',duplicate:'This email is already on the list.',invalid:'Please check your email address.',offline:'You are offline, so your email was not saved. Connect and try again.',error:'We could not save your email. Please try again, or write to hola@instrumentproject.co.'};let busy=false;
$('form').addEventListener('submit',async e=>{e.preventDefault();if(busy)return;const f=e.target,b=f.querySelector('.btn'),to=f.dataset.endpoint,bad=()=>{email.setAttribute('aria-invalid',true);msg.textContent=SAY.invalid;email.focus()};
 if(!/^\S+@\S+\.\S+$/.test(email.value.trim()))return bad();email.setAttribute('aria-invalid',false);
 if(!to){msg.textContent='Thank you. This is a preview, so your email was not saved.';f.reset();return}
 if(navigator.onLine===false){msg.textContent=SAY.offline;return}
 busy=true;b.setAttribute('aria-disabled',true);email.readOnly=true;msg.textContent='Saving your email...';const stop=new AbortController,t=setTimeout(()=>stop.abort(),30000);let r={};
 try{r=await(await fetch(to,{method:'POST',body:new URLSearchParams(new FormData(f)),signal:stop.signal})).json()}catch{r={code:navigator.onLine===false?'offline':'error'}}
 clearTimeout(t);busy=false;b.removeAttribute('aria-disabled');email.readOnly=false;
 if(r.code==='invalid')return bad();msg.textContent=(SAY[r.code]||SAY.error)+(r.mail?' We sent you a welcome email.':'');if(r.ok)f.reset()});
/* reduced motion, or no canvas: still pictures in place of the film */
const flat=()=>{if(isFlat())return;root.classList.add('flat');words.slice(1).forEach(e=>e.remove());
 const d=document.createElement('div');d.innerHTML='<h2>Our artisans take shipping pallets apart by hand. The wood becomes a guitar, a cajón, a guitar stand and a phone speaker.</h2>';$('words').append(d);
 const m=document.createElement('div');m.className='fam';m.innerHTML=[['128','A guitar'],['154','A cajón'],['175','A guitar stand'],['203','A phone speaker']].map(([n,a])=>`<img src="img/f/${n}.webp" alt="${a}" loading="lazy" width="1200" height="900">`).join('');$('stage').append(m);
 pw.forEach((e,i)=>e.prepend(figs[i].firstElementChild.cloneNode()));size()};
const c2=(()=>{try{return!!$('gl').getContext('2d')&&'createImageBitmap'in window}catch{return false}})();
if(small()){film.step=2;film.dir='m'}
if(still.matches||!c2||location.search==='?flat')flat();else{size();load()}
}
