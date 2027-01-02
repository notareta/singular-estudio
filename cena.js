(()=>{
const $=i=>document.getElementById(i),cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},mix=(a,b,t)=>a+(b-a)*t;
// código do criador (exemplo; os reais entram com o pagamento)
let cod='';const brl=n=>'$'+n.toLocaleString('en-US');
function conta(){const k=document.querySelector('[name=tipo]:checked').value,site=k==='site',c=site&&cod;
 $('val').textContent=cod?'$720':'$800';$('v5').textContent=cod?'$1,350':'$1,500';$('vb').textContent=cod?'720':'800';$('os').textContent=cod?'$720':'$800';
 $('rt').textContent={site:'Website, first five price',video:'Cinematic video','3d':'3D'}[k];$('r1').textContent=site?'Website':'Starting price';$('r2').textContent={site:'$800',video:'$250','3d':'$1,500'}[k];
 $('rd').hidden=!c;$('rk').textContent='Code '+cod;$('r3').textContent='−$80';$('r4').textContent=site?c?'$720':'$800':{video:'From $250','3d':'From $1,500'}[k];
 $('r5').textContent=site?'Nothing to pay now. Paid once before we start, then $99 a month.':'Nothing to pay now. We send you one price in writing first.';$('pg').textContent=site?'Hold my spot':'Ask for my quote'}
$('f').onsubmit=e=>{e.preventDefault();const k=$('cod').value.trim().toUpperCase();cod=k==='AVA10'?k:'';conta();
 $('res').textContent=cod?'AVA10 applied. You save 10%.':k?'We don’t know that code. Check the spelling.':'Type the code your creator gave you.'};
// o nome digitado vai para a cena final e para o pedido
const x0=$('x4').textContent;let letras=0,pulso=0,mexeu=false;$('neg').oninput=()=>{const n=$('neg').value.trim();$('nm').textContent=$('nf').textContent=$('na').textContent=n||'Maple Street Hair';$('prox').textContent=n?n+' is next.':'Your place is next.';$('n4').textContent=n||'You’d book her.';$('x4').textContent=n?'Your name on our concept project. Now picture it with your chairs, your team and your work.':x0;letras=n.length;pulso=1;sujo=true;if(!mexeu){$('p1').value=n;feito()}};
// pedido: cada envio acende mais o disco
const its=[...document.querySelectorAll('[data-i]')],cheio=e=>e.type==='file'?e.files.length>=(e.dataset.min||1):e.value.trim()!=='';let aceso=0;
function feito(){aceso=0;for(const d of its){const e=d.querySelector('[required]'),ok=!e||cheio(e);d.classList.toggle('ok',ok);if(e&&ok)aceso++}sujo=true}
$('ped').oninput=e=>{if(e.target.id==='p1')mexeu=true;feito();conta();$('falta').textContent=''};
$('ped').onsubmit=e=>{e.preventDefault();const f=its.map(d=>d.querySelector('[required]')).find(x=>x&&!cheio(x));
 if(f){$('falta').textContent=f.id==='p1'?'Still missing: your business name.':'Still missing: where we text you.';f.focus();return}
 $('falta').textContent='Preview only. Nothing was sent or charged.' /* ENVIO: ligar aqui o painel antes de publicar */};
let sujo=true;
// letras soltas da frase
const L=[];document.querySelectorAll('#h b').forEach(b=>{const t=b.textContent;b.textContent='';for(const c of t){const i=document.createElement('i');i.textContent=c===' '?'\u00a0':c;b.append(i);L.push({e:i})}});
const parado=()=>{document.documentElement.classList.add('parado');$('s1').classList.remove('frio')};
if(matchMedia('(prefers-reduced-motion:reduce)').matches)return parado();
const cv=$('c'),gl=cv.getContext('webgl2',{antialias:false,alpha:false,powerPreference:'high-performance'});if(!gl)return parado();
const FS=`#version 300 es
precision highp float;uniform vec2 R;uniform sampler2D A,B,H,N,K;uniform vec4 fit,por;uniform vec3 Ls;uniform vec2 cam;
uniform float m,film,ret,pot,bola,T,claro,clarao,borda0,ra,corte;in vec2 p;out vec4 o;
vec3 lin(vec3 c){return pow(c,vec3(2.2));}
float rnd(vec2 q){return fract(sin(dot(q,vec2(12.9898,78.233)))*43758.5453);}
void main(){float asp=R.x/R.y;vec3 c=vec3(0);
 if(film>.001){vec2 u=p*fit.xy+fit.zw;c=lin(mix(texture(A,u).rgb,texture(B,u).rgb,m))*film*smoothstep(1.02,.84,u.y-borda0);}
 vec2 dl=(p-Ls.xy)*vec2(asp,1);float r=length(dl);
 if(ret>.001){
  // mundo do filme atrás, frio e distante
  vec2 nu=(p-.5)*vec2(asp/1.78,1)*.8/max(1.,asp/1.78)+.5+cam*.25;vec3 k=lin(texture(K,nu).rgb);float kl=dot(k,vec3(.3,.6,.1));
  vec3 fundo=mix(vec3(kl)*vec3(.30,.58,1.35),k,.2)*(.07+.30*smoothstep(.02,.5,kl));
  fundo+=vec3(1.,.36,.10)*pot*.0062/(r*r*2.2+.035);
  vec2 u=(p-por.xy)/por.zw;float d0=texture(N,u).b;u+=cam*(d0-.45);
  vec3 pr=fundo;
  if(u.x>0.&&u.x<1.&&u.y>0.&&u.y<1.){
   vec4 h=texture(H,u);vec3 n3=texture(N,u).rgb;float al=smoothstep(.10,.92,h.a);
   float lu=dot(h.rgb,vec3(.3,.59,.11));vec3 al0=mix(lu*vec3(1.1,.82,.6),h.rgb,smoothstep(.55,.99,h.a));vec3 alb=lin(al0);
   vec2 nx=n3.rg*2.-1.;vec3 n=vec3(nx,sqrt(max(.02,1.-dot(nx,nx))));
   vec3 P=vec3(u.x,u.y/ra,n3.b*.30);vec2 lu2=(Ls.xy-por.xy)/por.zw;vec3 Q=vec3(lu2.x,lu2.y/ra,Ls.z);
   vec3 l=Q-P;float d2=dot(l,l);vec3 ld=l/sqrt(d2);
   // sombra: caminha do ponto até a luz dentro do relevo
   float sh=1.;float j=rnd(gl_FragCoord.xy);for(int i=0;i<12;i++){float t=(float(i)+.3+j)/13.*.55;vec3 s=P+l*t;float z=texture(N,vec2(s.x,s.y*ra)).b*.30;float w=texture(H,vec2(s.x,s.y*ra)).a;sh=min(sh,1.-smoothstep(.004,.05,(z-s.z)*w)*.88);}
   float nl=dot(n,ld);vec3 wr=vec3(.30,.14,.07);vec3 dif=max((nl+wr)/(1.+wr),0.);
   float at=pot*.085/(d2+.022);
   vec3 quente=vec3(1.,.60,.31);
   vec3 v=normalize(vec3(.5-u.x,.3-u.y,1.4));vec3 hv=normalize(ld+v);float nh=max(dot(n,hv),0.);
   float sp=(pow(nh,26.)*.10+pow(nh,90.)*.16)*smoothstep(0.,.25,nl)*smoothstep(.12,.5,lu);
   vec3 lit=alb*dif*quente*at*sh+sp*quente*at*sh;
   float borda=max(dot(n,normalize(vec3(.72,-.55,.18))),0.);
   lit+=alb*vec3(.10,.19,.42)*(.28+.5*max(dot(n,normalize(vec3(-.3,-.7,.6))),0.))*claro;
   lit+=(alb*.9+.018)*vec3(.22,.42,1.)*pow(borda,2.4)*.62*claro;
   // luz atravessando os fios soltos
   lit+=vec3(1.,.46,.17)*(1.-al)*at*.16;
   pr=mix(fundo,lit,al);
   if(p.x>corte){vec3 q=mix(vec3(dot(h.rgb,vec3(.33))),h.rgb,.72)*.80+.13;pr=lin(q)*.62*smoothstep(0.,.5,claro);}
  }
  pr*=por.w<.95?smoothstep(por.y+por.w,por.y+por.w*.72,p.y):1.;
  c=mix(c,pr,ret);}
 // ela
 float g=bola;if(g>.001){c+=vec3(1.,.38,.10)*g*(.0007/(r*r+.0006)+.010*exp(-r*8.));c+=vec3(1.,.86,.66)*g*6.*smoothstep(.0080,.0006,r);}
 c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14)*mix(1.,1.,film);
 vec3 f=pow(clamp(c,0.,1.),vec3(1./2.2));
 // o filme já vem graduado: não passa de novo pela curva
 if(film>.001&&ret<.999){vec2 u=p*fit.xy+fit.zw;vec3 cru=mix(texture(A,u).rgb,texture(B,u).rgb,m)*smoothstep(1.02,.84,u.y-borda0);vec3 add=vec3(1.,.58,.26)*g*(.0009/(r*r+.0006));f=mix(min(vec3(1),cru*film+add*.6+vec3(1.,.86,.66)*g*smoothstep(.0085,.002,r)),f,ret);}
 if(clarao>.001){vec3 q=vec3(1.,.70,.42)*clarao*(.05/(r*r+.016)+.9*clarao);f=1.-(1.-f)*exp(-q*1.5);}
 f+=(rnd(gl_FragCoord.xy+T)-.5)*.022;o=vec4(f,1);}`;
const sh=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(x));return x};
let P;try{P=gl.createProgram();gl.attachShader(P,sh(gl.VERTEX_SHADER,`#version 300 es
in vec2 a;out vec2 p;void main(){p=vec2(a.x,-a.y)*.5+.5;gl_Position=vec4(a,0,1);}`));gl.attachShader(P,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(P)}catch(e){console.error(e);return parado()}
gl.useProgram(P);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.bindAttribLocation(P,0,'a');gl.vertexAttribPointer(gl.getAttribLocation(P,'a'),2,gl.FLOAT,false,0,0);
const U={};for(const n of['R','A','B','H','N','K','fit','por','Ls','cam','m','film','ret','pot','bola','T','claro','clarao','borda0','ra','corte'])U[n]=gl.getUniformLocation(P,n);['A','B','H','N','K'].forEach((n,i)=>gl.uniform1i(U[n],i));
const tex=()=>{const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);for(const[k,v]of[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,k,v);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([0,0,0,255]));return t};
const poe=(t,im)=>{gl.activeTexture(gl.TEXTURE7);gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im)};
const usa=(i,t)=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,t)};
const baixa=async u=>{for(let k=0;k<3;k++)try{const r=await fetch(u);if(r.ok)return await r.blob()}catch(e){await new Promise(f=>setTimeout(f,500*(k+1)))}return null};
// quadros do filme: guarda comprimido, abre só os vizinhos
const pe=innerWidth<innerHeight,S={};for(const[k,n]of[['b',65],['n',40],['g',33],['r',24],['z',27]])S[k]={n,d:k+(pe?'m':'d'),f:[],t:new Map,p:[]};
const MAX=pe?10:14;
// abre o texto de um quadro só quando ele vai aparecer: fazer todos de uma vez travava a página
const bloco=t=>{const a=atob(t),u=new Uint8Array(a.length);for(let i=0;i<a.length;i++)u[i]=a.charCodeAt(i);return new Blob([u],{type:'image/webp'})};
function abre(s,i){if(s.t.has(i)||!s.f[i])return;const o={t:null,v:performance.now()};s.t.set(i,o);createImageBitmap(bloco(s.f[i])).then(b=>{if(s.t.get(i)!==o)return b.close();o.t=tex();poe(o.t,b);b.close();sujo=true}).catch(()=>s.t.delete(i))}
function quadro(s,x){const i0=Math.floor(x);for(let k=-2;k<5;k++)if(i0+k>=0&&i0+k<s.n)abre(s,i0+k);
 if(s.t.size>MAX)for(const[k,o]of[...s.t].sort((a,b)=>Math.abs(b[0]-i0)-Math.abs(a[0]-i0)).slice(0,s.t.size-MAX)){if(Math.abs(k-i0)<5)continue;if(o.t)gl.deleteTexture(o.t);s.t.delete(k)}
 const perto=(i,dir)=>{for(let k=0;k<s.n;k++){const o=s.t.get(i+k*dir)||s.t.get(i-k*dir);if(o&&o.t)return[o.t,o.t&&s.t.get(i+k*dir)===o?i+k*dir:i-k*dir]}return null};
 const a=perto(i0,-1),b=perto(Math.min(i0+1,s.n-1),1);if(!a||!b)return null;return[a[0],b[0],b[1]>a[1]?cl((x-a[1])/(b[1]-a[1])):0]}
async function carrega(s,k){if(s.p[k])return;s.p[k]=1;const b=await baixa(`quadros/${s.d}-${k}.json`);if(!b){s.p[k]=0;return}for(const[i,t]of JSON.parse(await b.text()))s.f[i]=t;sujo=true}
const tH=tex(),tN=tex(),tP=tex(),tR=tex(),tK=tex(),tV=tex();let rosto=0,peles=0,rosto2=false;
const fixa=async(t,u)=>{const b=await baixa(u);if(!b)return;const m=await createImageBitmap(b,{premultiplyAlpha:'none',colorSpaceConversion:'none'});gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);poe(t,m);m.close();if(t===tP||t===tR){if(++peles===2)rosto2=true}else rosto++;sujo=true};
// abertura
const v=document.createElement('video');v.muted=true;v.playsInline=true;v.preload='auto';v.src=pe?'media/fogo-m.mp4':'media/fogo.mp4';let vm=0,fim=false,temV=false;
v.onended=v.onerror=()=>{fim=true;sujo=true};v.play().catch(()=>fim=true);setTimeout(()=>{if(!temV)fim=true},9000);
const ORD=['b','n',,'face',,'g','r','z'];let pediu={};
async function traz(i){const k=ORD[i];if(k&&!pediu[k]){pediu[k]=1;if(k==='face')await Promise.all([fixa(tH,'img/halo.webp'),fixa(tN,'img/relevo.webp'),fixa(tK,'img/nebula.webp')]);else{await carrega(S[k],0);await carrega(S[k],1);if(!S[k].p[0]||!S[k].p[1])pediu[k]=0}}
 if(i===4&&!pediu.pele){pediu.pele=1;await Promise.all([fixa(tP,'img/pele.webp'),fixa(tR,'img/pele-relevo.webp')])}
 if(i===2&&!pediu.v){pediu.v=1;document.querySelectorAll('.pain video').forEach(v=>{v.src=v.dataset.src})}}
(async()=>{await carrega(S.b,0);await carrega(S.n,0);for(const i of pe||navigator.connection?.saveData?[0,1]:[0,1,3,2,4,5,6,7])await traz(i)})(); // no celular só baixa o que vem a seguir
// medidas
let W,Hh,tops;const sec=[1,2,3,4,5,6,7,8,9,10].map(i=>$('s'+i)),s1=sec[0],s6=sec[5];
function mede(){W=cv.clientWidth;Hh=cv.clientHeight;const d=Math.min(devicePixelRatio||1,pe?1.6:1.5,1920/W);cv.width=W*d;cv.height=Hh*d;gl.viewport(0,0,cv.width,cv.height);tops=sec.map(e=>e.offsetTop);tops.push(tops[9]+sec[9].offsetHeight);
 for(const l of L)l.e.style.transform='';const r0=s1.querySelector('.q').getBoundingClientRect();for(const l of L){const r=l.e.getBoundingClientRect();l.x=r.left+r.width/2;l.y=r.top+r.height/2-r0.top}sujo=true}
document.fonts.ready.then(mede);mede();let larg=innerWidth;addEventListener('resize',()=>{if(innerWidth!==larg||!pe){larg=innerWidth;mede()}});
new ResizeObserver(()=>{tops=sec.map(e=>e.offsetTop);tops.push(tops[9]+sec[9].offsetHeight)}).observe($('top'));
// a luz segue a mão
let mx=0,my=0,hx=0,hy=0;
addEventListener('pointermove',e=>{hx=(e.clientX/innerWidth-.5);hy=(e.clientY/innerHeight-.5)},{passive:true});
for(const i of[3,4])sec[i].querySelector('.q').addEventListener('touchmove',e=>{const t=e.touches[0];hx=t.clientX/innerWidth-.5;hy=t.clientY/innerHeight-.5},{passive:true});
const fitDe=()=>{const ia=pe?608/1080:16/9,va=W/Hh;let sx=1,sy=1;if(va>ia)sy=ia/va;else sx=va/ia;const fx=pe?.5:.66;return[sx,sy,(1-sx)*fx,(1-sy)*.5]};
const fitS=k=>{const f=fitDe();if(pe&&k!=='b')f[3]+=.17;return f};
const naTela=(f,x,y)=>[(x-f[2])/f[0],(y-f[3])/f[1]];
// corte do antes e depois
let corte=.5,mao5=false;$('corte').oninput=e=>{mao5=true;corte=e.target.value/100;sujo=true};
const ponto=(C,x)=>{let i=0;while(i<C.length-2&&x>C[i+1][0])i++;const a=C[i],b=C[i+1],t=ss(a[0],b[0],x);return a.slice(1).map((v,k)=>mix(v,b[k+1],t))};
let y=scrollY,ant=0;
const mostra=(e,o)=>{e.style.opacity=o;e.style.visibility=o<.02?'hidden':'visible'};
const E={b:[.560,.437,.515,.377],n0:[.50,.55,.50,.50],n1:[.325,.49,.49,.49],g0:[.70,.60,.34,.50],g1:[.665,.56,.42,.50],r0:[.632,.50,.53,.50],r1:[.55,.70,.35,.69],z0:[.31,.53,.50,.53],z1:[.34,.53,.53,.53]};
const anc=(k,f)=>{const a=E[k];return pe?naTela(f,a[2],a[3]):naTela(f,a[0],a[1])};
const P4=pe?[[.20,.13,.36,.34],[.42,.16,.22,.40],[.62,.50,.16,.62],[.78,.80,.30,.62],[1,.30,.24,.55]]:[[.20,.30,.47,.34],[.42,.33,.27,.42],[.62,.55,.22,.64],[.78,.80,.40,.66],[1,.34,.30,.60]];
const liga=(e,on)=>{if(e.classList.contains('on')!==on)e.classList.toggle('on',on)};
const liga2=(e,on)=>{if(e.classList.contains('viva')!==on)e.classList.toggle('viva',on)};const farol=$('farol'),topo=document.querySelector('header'),vids=[...document.querySelectorAll('.pain article')],passos=[...document.querySelectorAll('.c7 li')];let nx=0,ultimo=-1;
function passo(t){requestAnimationFrame(passo);const dt=Math.min(.05,(t-ant)/1000||.016);ant=t;
 const dy=scrollY-y;y=Math.abs(dy)>Hh*6?scrollY:y+dy*(1-Math.exp(-dt*9));if(Math.abs(dy)<.3)y=scrollY;
 let c=0;while(c<9&&y>=tops[c+1])c++;const p=cl((y-tops[c])/(tops[c+1]-tops[c])),P=i=>i<c?1:i>c?0:p;
 if(c!==ultimo){ultimo=c;for(const i of[c,c+1,c+2])traz(i)}
 const p1=P(0),p4=P(3),p5=P(4),p6=P(5),tocando=!fim&&!v.paused,rosto_=c===3||c===4;
 if(!temV&&v.readyState>=2&&v.currentTime>0)temV=true;
 if(c<8&&(fim||y>12)&&vm<1&&S.b.t.get(0)?.t){vm=Math.min(1,vm+dt/.45);sujo=true;if(vm===1){fim=true;v.pause()}}
 if(fim||v.currentTime>1.05||y>12)s1.classList.remove('frio');
 mx+=(hx-mx)*(1-Math.exp(-dt*5));my+=(hy-my)*(1-Math.exp(-dt*5));
 // disco do pedido: avança o filme da abertura conforme os envios
 if(c>=8){const alvo=.35+aceso/2*4.3,d=alvo-v.currentTime;if(Math.abs(d)>.06){if(d>0){if(v.paused||v.ended){v.play().catch(()=>{})}}else if(!v.seeking){v.pause();v.currentTime=alvo}sujo=true}else if(!v.paused)v.pause()}
 const nAlvo=Math.max(mix(0,24,cl(P(1)*1.5)),letras?cl(10+letras*2.2,0,39):0);if(c===1){if(Math.abs(nAlvo-nx)>.02){nx+=(nAlvo-nx)*(1-Math.exp(-dt*3.2));sujo=true}if(pulso>.01){pulso*=Math.exp(-dt*4);sujo=true}}
 const naV=c===2&&p<.92;for(const a of vids){const w=a.firstElementChild;if(naV&&w.paused&&w.src&&a.classList.contains('on'))w.play().catch(()=>{});else if(!w.paused&&(!naV||!a.classList.contains('on')))w.pause()}
 if(!(sujo||dy||tocando||rosto_||p1<.02&&vm<1))return;sujo=false;
 const as=W/Hh,f1=fitS('b');
 // frase puxada para dentro
 const bur=naTela(f1,pe?.52:.74,pe?.43:.5),bx=bur[0]*W,by=bur[1]*Hh;
 if(c<2){const pux=cl((p1-.05)/.42);for(let i=0;i<L.length;i++){const l=L[i],dd=Math.hypot(l.x-bx,l.y-by)/Math.hypot(W,Hh),k=cl((pux-dd*.75)/.42),e=k*k*k,g=e*2.2;
  const rx=l.x-bx,ry=l.y-by,c=Math.cos(g),s=Math.sin(g),n=1-e;l.e.style.transform=k?`translate(${(rx*c-ry*s)*n-rx}px,${(rx*s+ry*c)*n-ry}px) rotate(${g}rad) scale(${Math.max(.01,1-e*.97)})`:'';l.e.style.opacity=k>.97?0:1}}
 mostra($('t1'),1-ss(.02,.14,p1));s1.style.setProperty('--v',1-ss(.06,.3,p1));
 const jan=(i,a,b,d,e)=>{const o=ss(a,b,P(i))*(1-ss(d,e,P(i)));mostra($('t'+(i+1)),o);sec[i].style.setProperty('--v',o);return o};
 liga2($('s2'),jan(1,.10,.22,.60,.69)>.6);jan(2,.0,.10,.64,.72);jan(3,.16,.30,.66,.74);jan(4,.14,.24,.64,.73);jan(5,.06,.20,.62,.70);jan(6,.06,.18,.62,.71);jan(7,.06,.18,.60,.68);mostra($('t9'),ss(.04,.2,P(8)));sec[8].style.setProperty('--d',ss(.27,.31,P(8)));
 if(c===2)vids.forEach((a,i)=>liga(a,Math.min(2,Math.floor(cl((p-.06)/.56)*3))===i));
 if(c===6)passos.forEach((a,i)=>liga(a,Math.min(3,Math.floor(cl((p-.12)/.48)*4))===i));
 liga(topo,c>8||c===8&&p>.75);
 // o que a câmera vê
 const vivo=1+Math.sin(t*.0031)*.03+Math.sin(t*.0083)*.02,ks=['b','n',,,,'g','r','z'],k=ks[c]||'b',f=fitS(c>8?'b':k);
 const sai=ss(.78,.89,p),viaja=ss(.88,1,p);let filme=0,x=0,ret=0,bola=0,clarao=0,pos=[.5,.5,.6],claro=1,pot=vivo,T1=tH,T2=tN;
 const fim_=(a,b)=>[mix(a[0],b[0],viaja),mix(a[1],b[1],viaja),.62];const fN=fitS('n'),fG=fitS('g'),fR=fitS('r'),fZ=fitS('z');
 const ini=naTela(f1,pe?.515:.560,pe?.377:.437),pn=pe?[.5,.17]:[.17,.45],cel=pe?[.5,.84]:[.83,.40];
 if(c===0){x=ss(0,1,cl((p-.02)/.84))*32+cl((p-.02)/.84)*32;filme=1-ss(.80,.90,p);bola=ss(.80,.90,p);pos=fim_(ini,anc('n0',fN))}
 else if(c===1){x=nx;filme=ss(0,.08,p)*(1-sai);bola=(1-ss(.0,.10,p))+ss(.80,.9,p)+pulso*.5;const k1=cl(nx/22),a=anc('n0',fN),b=anc('n1',fN),o=[mix(a[0],b[0],ss(0,1,k1)),mix(a[1],b[1],ss(0,1,k1))];pos=fim_(o,pn)}
 else if(c===2){bola=1;const q=ss(0,.8,p);pos=fim_([mix(pn[0],cel[0],q),mix(pn[1],cel[1],q)],ini)}
 else if(c===3){const C=[[0,...ini,pe?.62:.72],...P4];pos=ponto(C,p);ret=ss(0,.07,p)*(1-ss(.86,.97,p));claro=ss(0,.35,p)*(1-ss(.80,.95,p));pot=vivo*mix(.25,1,ss(0,.2,p))*(1-ss(.84,.96,p)*.9);bola=vivo}
 else if(c===4){const a=P4[4],g0=anc('g0',fG);pos=ponto(pe?[[0,a[1],a[2],.55],[.25,.24,.36,.62],[.5,.42,.28,.66],[.78,.55,.40,.66],[1,...g0,.9]]:[[0,a[1],a[2],.60],[.25,.30,.62,.62],[.5,.52,.30,.66],[.78,.62,.52,.66],[1,...g0,.9]],p);T1=tP;T2=tR;
  const pronto=rosto2?1:0;ret=ss(0,.10,p)*(1-ss(.925,.955,p))*pronto;claro=ss(.02,.25,p);pot=vivo*mix(.2,.80,ss(0,.2,p))*(1+ss(.84,1,p)*3);filme=ss(.925,.955,p);bola=(1-ss(.925,.955,p))*vivo;clarao=ss(.84,.94,p)*(1-ss(.945,1,p))}
 else if(c===5){x=30*cl(p*1.45);filme=ss(0,.09,p)*(1-sai);bola=ss(.80,.9,p);pos=fim_(anc('g1',fG),anc('r0',fR))}
 else if(c===6){x=23*cl(p*1.3);filme=ss(0,.08,p)*(1-sai)*.9;bola=(1-ss(0,.1,p))+ss(.8,.9,p);const q=cl(x/23),a=anc('r0',fR),b=anc('r1',fR);pos=fim_([mix(a[0],b[0],q),mix(a[1],b[1],q)],anc('z0',fZ));
  // a luz visita os passos
  const u=cl((p-.12)/.48)*4,i=Math.min(3,Math.floor(u)),R=passos.map(e=>{const r=e.getBoundingClientRect();return pe?[.88,(r.top+18)/Hh]:[(r.left+14)/W,(r.top-30)/Hh]}),j=Math.max(0,i-1),w=ss(0,.35,u-i),la=[mix(R[j][0],R[i][0],w),mix(R[j][1],R[i][1],w)],on=ss(.06,.16,p),z=anc('z0',fZ),s0=anc('r0',fR);pos=[mix(mix(s0[0],la[0],on),z[0],viaja),mix(mix(s0[1],la[1],on),z[1],viaja),.6];const fa=on*(1-ss(.84,.88,p));bola=Math.max(1-on,ss(.84,.88,p));farol.style.opacity=fa;farol.style.transform=`translate(${pos[0]*W}px,${pos[1]*Hh-sec[6].querySelector('.q').getBoundingClientRect().top}px)`}
 else if(c===7){x=26*cl(p*1.3);filme=ss(0,.08,p)*(1-sai)*.92;bola=(1-ss(0,.1,p))+ss(.8,.9,p);const q=cl(x/26),a=anc('z0',fZ),b=anc('z1',fZ);pos=fim_([mix(a[0],b[0],q),mix(a[1],b[1],q)],[.5,.12])}
 else if(c===8){const r=$('pingo').getBoundingClientRect(),e=ss(.02,.30,p);pos=[mix(.5,(r.left+r.width/2)/W,e),mix(.12,(r.top+r.height*.5-parseFloat(getComputedStyle($('pingo')).fontSize)*.315)/Hh,e),.6];bola=(1-ss(.30,.34,p)*.55)*(1-ss(.8,.95,p));filme=ss(.86,1,p)*.55}
 else filme=.55;
 if(c===4&&p>.9){x=0}
 const kf=c===4?'g':k,ff=c===4?fG:f;
 if(rosto_){const mao=ss(.1,.22,p)*(1-ss(.72,.84,p));pos[0]+=mx*mao*(pe?.5:.42);pos[1]+=my*mao*.5}
 // antes e depois: a linha entra pela direita e fica na mão da pessoa
 let cx=2;if(c===4){if(!mao5)corte=mix(0,pe?.56:.66,ss(.12,.42,p));cx=corte+ss(.66,.80,p)*(1.05-corte);$('linha').style.left=cx*100+'%';if(!mao5)$('corte').value=corte*100}
 mostra($('linha'),ss(.06,.14,p5)*(1-ss(.70,.74,p5)));
 let A,B,m=0;const qd=filme>.001&&c<8?quadro(S[kf],x):null;
 if(c>=8){if(v.readyState>=2){poe(tV,v)}A=B=tV}
 else if(c===0&&vm<1){if(temV){if(v.readyState>=2)poe(tV,v);A=tV;B=qd?qd[0]:tV;m=vm}else if(qd)[A,B,m]=qd}else if(qd)[A,B,m]=qd;
 if(c===6)m=Math.round(m);else if(c===1)m=ss(.25,.75,m);
 if(!A){if(filme>.02)sujo=true;if(c===0&&!cv.classList.contains('on'))return;A=B=tK;m=0;filme=0}
 usa(0,A);usa(1,B);usa(2,T1);usa(3,T2);usa(4,tK);
 gl.uniform2f(U.R,cv.width,cv.height);gl.uniform4f(U.fit,...ff);gl.uniform1f(U.m,m);gl.uniform1f(U.borda0,pe&&kf!=='b'&&c<8?0:.3);
 if(c===4){const ia=1900/1119;let pw=1,ph=as/ia;const z=pe?.68:1.04;if(ph<z){pw*=z/ph;ph=z}pw*=1+.05*p;ph*=1+.05*p;gl.uniform1f(U.ra,ia);gl.uniform4f(U.por,(1-pw)*(pe?.76:.5),(pe?-.02:(1-ph)*.5),pw,ph)}
 else{const ph=pe?.78:1.1,pw=ph*1.5/as,zoom=1+.05*ss(0,1,p4);gl.uniform1f(U.ra,1.5);gl.uniform4f(U.por,pe?.5-.585*pw:1-pw*.90,pe?-.035:-.03,pw*zoom,ph*zoom)}
 gl.uniform1f(U.corte,cx);gl.uniform3f(U.Ls,pos[0],pos[1],pos[2]??.62);gl.uniform2f(U.cam,(mx*.03+((c===4?p5:p4)-.5)*.05),my*.02);
 gl.uniform1f(U.film,filme);gl.uniform1f(U.ret,rosto>=3?ret:0);gl.uniform1f(U.pot,pot);gl.uniform1f(U.claro,claro);gl.uniform1f(U.bola,Math.min(1.1,bola));gl.uniform1f(U.clarao,clarao);gl.uniform1f(U.T,t%997*.01);
 gl.drawArrays(gl.TRIANGLES,0,3);cv.classList.add('on')}
cv.addEventListener('webglcontextlost',e=>{e.preventDefault();parado()});
requestAnimationFrame(passo);window.__c={S,traz,get pronto(){return rosto>=3&&rosto2&&Object.values(S).every(s=>s.f.filter(Boolean).length===s.n)},v,get tops(){return tops}};
})();
