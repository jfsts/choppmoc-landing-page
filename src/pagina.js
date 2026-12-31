const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const ZAP='https://wa.me/5538998606066?text=',PADRAO='Olá, gostaria de um orçamento para Chopp!';
$$('.zap').forEach(a=>{a.href=ZAP+encodeURIComponent(PADRAO);a.target='_blank';a.rel='noopener'});
/* Google Ads + Analytics: todo clique em link do WhatsApp conta como conversão, com a origem (id do bloco onde está o botão) */
const gt=(...a)=>{if(typeof window.gtag==='function')window.gtag(...a)};
document.addEventListener('click',e=>{const a=e.target.closest('a[href]');if(!a)return;const origem=a.id||a.closest('[id]')?.id||'pagina';
 if(a.href.includes('wa.me/')){gt('event','conversion',{send_to:'AW-811654947/bUeUCOyU05IcEKO-g4MD'});gt('event','whatsapp_click',{event_category:'contato',event_label:origem,value:1})}
 else if(/google\.com\/maps|instagram\.com/.test(a.href))gt('event','click',{event_category:'link_click',event_label:origem+(a.href.includes('maps')?'_maps':'_instagram'),link_url:a.href})},true);
const sabor=()=>$('[name=sabor]:checked').value;
$$('[data-zap]').forEach(a=>{a.href=ZAP+encodeURIComponent(a.dataset.zap);a.target='_blank';a.rel='noopener'});
const gelo=()=>{$('#gel').dataset.s=sabor()==='limão'?'limao':'morango';$$('#gel .precos a').forEach(a=>{a.href=ZAP+encodeURIComponent(`Olá, quero encomendar 1 barril de ${a.dataset.l} L do Ice Jazz sabor ${sabor()} (R$ ${a.dataset.v}).`);a.target='_blank';a.rel='noopener'})};$$('[name=sabor]').forEach(i=>i.addEventListener('change',gelo));gelo();
/* se o celular usa letra maior, os títulos mantêm a medida e só o texto cresce */
const sd=document.body.appendChild(Object.assign(document.createElement('span'),{className:'sonda',textContent:'M'}));sd.ariaHidden='true';const ajusta=()=>{const k=sd.offsetHeight/100;document.documentElement.style.setProperty('--k',k>1.01?1/k:1)};ajusta();new ResizeObserver(ajusta).observe(sd);
const calmo=matchMedia('(prefers-reduced-motion:reduce)').matches;
const alto=matchMedia('(max-width:860px),(max-aspect-ratio:1/1)');

/* idade */
const gate=$('#idade'),fundo=['#topo','#menu','#barra','#volta','#mapa','main'].map($);
let passou=false;try{passou=sessionStorage.getItem('cm18')==='1'}catch(e){}
const trava=v=>{fundo.forEach(e=>e.inert=v);document.documentElement.style.overflow=v?'hidden':''};
if(passou)gate.hidden=true;else{trava(true);$('#sim').focus({preventScroll:true})}
$('#sim').onclick=()=>{try{sessionStorage.setItem('cm18','1')}catch(e){}trava(false);gate.classList.add('sai');setTimeout(()=>gate.hidden=true,calmo?0:950)};
$('#nao').onclick=()=>{$('#idt').textContent='Este site é só para maiores de 18 anos';$('#idm').textContent='Volte quando completar 18. Obrigado pela sinceridade!';$('.bts').hidden=true;$('.bts').style.display='none'};

/* menu */
const ab=$('#abre'),mn=$('#menu');
const men=v=>{mn.classList.toggle('on',v);ab.setAttribute('aria-expanded',v);ab.setAttribute('aria-label',v?'Fechar menu':'Abrir menu');document.documentElement.style.overflow=v?'hidden':''};
ab.onclick=()=>men(!mn.classList.contains('on'));mn.onclick=e=>{if(e.target.closest('a'))men(false)};
addEventListener('keydown',e=>{if(e.key==='Escape')men(false)});

/* ir para um item: o título para logo abaixo da barra do topo, medida no próprio aparelho, e o ponto é conferido de novo depois que a página assenta */
let viagem=0;
const ponto=h=>{if(h==='#inicio')return 0;const s=$(h),lg=!alto.matches&&s.querySelector('[data-alvo-largo]'),a=lg||s.querySelector('[data-alvo]')||s.querySelector('h2'),b=$('#topo').getBoundingClientRect().bottom,f=lg?0:Math.min(48,Math.max(20,innerWidth*.025));return Math.max(0,Math.min(document.documentElement.scrollHeight-document.documentElement.clientHeight,Math.round(a.getBoundingClientRect().top+scrollY-b-f)))};
const ir=(h,modo)=>{const v=++viagem;let y=-1,quieto=0,fim=0;const inicio=performance.now();requestAnimationFrame(()=>{if(v!==viagem)return;scrollTo({top:ponto(h),behavior:modo||(calmo?'instant':'smooth')});
 const vigia=t=>{if(v!==viagem)return;quieto=Math.abs(scrollY-y)<1?quieto+1:0;y=scrollY;if(quieto>7&&t-inicio>250){const q=ponto(h);if(Math.abs(q-scrollY)>1){scrollTo({top:q,behavior:'instant'});quieto=0;fim=0}else if(!fim)fim=t;else if(t-fim>1500)return}if(t-inicio<9000)requestAnimationFrame(vigia)};requestAnimationFrame(vigia)});
 acorda(h);[1600,3200].forEach(ms=>setTimeout(()=>{if(v!==viagem)return;const q=ponto(h);if(Math.abs(q-scrollY)>1&&Math.abs(y-scrollY)<2)scrollTo({top:q,behavior:'instant'});acorda(h);pede();cutuca(v)},ms))};
/* imagens: a secao de destino e as vizinhas carregam na hora; o resto, logo depois da abertura */
const jaVai=i=>{i.decoding='sync';if(i.loading==='lazy')i.loading='eager'};
/* alguns navegadores embutidos so pintam depois de uma rolagem: um passo de 1 px e volta, sem ninguem ver */
const cutuca=v=>{const y=scrollY;if(v!==viagem)return;scrollTo({top:y+1,behavior:'instant'});setTimeout(()=>{if(v===viagem&&Math.abs(scrollY-y-1)<1)scrollTo({top:y,behavior:'instant'})},60)};
let pausa=null;/* enquanto a secao pedida carrega, os quadros da abertura esperam */
const acorda=h=>{const s=$(h);if(!s)return;if(h!=='#inicio'){const f=[...s.querySelectorAll('img')].slice(0,6).filter(i=>!i.complete||i.loading==='lazy');if(f.length){const q=pausa=Promise.race([Promise.all(f.map(i=>new Promise(k=>{i.addEventListener('load',k,{once:true});i.addEventListener('error',k,{once:true})}))),new Promise(k=>setTimeout(k,6000))]).then(()=>{if(pausa===q)pausa=null})}}[s,s.nextElementSibling,s.previousElementSibling].forEach(x=>x&&x.querySelectorAll('img').forEach(i=>{i.fetchPriority=x===s?'high':'auto';jaVai(i)}))};
const acordaTudo=()=>$$('main img').forEach(jaVai);addEventListener('load',()=>setTimeout(acordaTudo,1500));setTimeout(acordaTudo,6000);
/* so uma rolagem de verdade passa o comando para a pessoa: toque parado ou tremido nao conta */
let dedo=null;const op={passive:true,capture:true},larga=()=>viagem++;
addEventListener('touchstart',e=>{dedo=[e.touches[0].clientX,e.touches[0].clientY]},op);
addEventListener('touchmove',e=>{if(dedo&&Math.hypot(e.touches[0].clientX-dedo[0],e.touches[0].clientY-dedo[1])>14){dedo=null;larga()}},op);
addEventListener('wheel',e=>{if(Math.abs(e.deltaY)>2)larga()},op);
addEventListener('keydown',e=>{if(['ArrowUp','ArrowDown','PageUp','PageDown','Home','End'].includes(e.key)&&!e.target.closest?.('input'))larga()},op);
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a||a.hash.length<2||e.ctrlKey||e.metaKey||e.shiftKey)return;const s=$(a.hash);if(!s)return;e.preventDefault();men(false);try{history.pushState(null,'',a.hash)}catch(x){}ir(a.hash);const f=s.querySelector('h2,h1');if(f){f.tabIndex=-1;f.focus({preventScroll:true})}});
/* âncoras da página antiga (sitelinks do Google Ads, links salvos) levam para a seção equivalente */
const ANTIGA={'#hero':'#inicio','#features':'#chopps','#calculator':'#calculadora','#gallery':'#industria','#testimonials':'#depoimentos','#contact':'#contato'};
const velha=()=>{const n=ANTIGA[location.hash];if(n)try{history.replaceState(null,'',n)}catch(x){location.hash=n}};velha();
const chega=()=>{velha();if(location.hash.length>1&&/^#[a-z]+$/.test(location.hash)&&$(location.hash))ir(location.hash,'instant')};addEventListener('load',chega);addEventListener('hashchange',chega);$('#sim').addEventListener('click',chega);

/* quadros do barril */
const N=61,pasta=innerWidth*Math.min(devicePixelRatio||1,2)<=900?'m':'g',qd=Array(N),tela=$('#tela'),cx=tela.getContext('2d');
[tela.width,tela.height]=pasta==='m'?[640,800]:[800,1000];
const ordem=[];for(const p of[60,30,10,5,2,1])for(let i=0;i<N;i+=p)if(!ordem.includes(i))ordem.push(i);
let prox=0,feito=-1;
const carrega=()=>{if(prox>=ordem.length)return;if(pausa){pausa.then(carrega);return}const i=ordem[prox++],im=new Image;if(prox===14)$$('#chopps img').forEach(jaVai);im.src=`/quadros/${pasta}/${String(i).padStart(2,'0')}.webp`;
 const ok=()=>{qd[i]=im;feito=-1;pede()};im.decode().then(ok).catch(()=>{if(im.complete&&im.naturalWidth)ok();else setTimeout(()=>{const j=new Image;j.onload=()=>{qd[i]=j;feito=-1;pede()};j.src=im.src+'?r'},1200)}).finally(()=>{if(i===ordem[6])nitida();carrega()})};
/* tela de alta definicao: os quadros em que o barril para ganham uma versao de 1280 px */
const HI={},nitida=()=>{if(HI.on||$('#cena').offsetWidth*Math.min(devicePixelRatio||1,3)<=900)return;HI.on=1;(async()=>{for(const i of[36,0,60]){const im=new Image;im.src=`/quadros/x/${String(i).padStart(2,'0')}.webp`;try{await im.decode()}catch(e){continue}if(tela.width<1280){tela.width=1280;tela.height=1600}HI[i]=im;feito=-1;pede()}})()};
for(let k=0;k<6;k++)carrega();
const pinta=f=>{f=Math.round(f);let b=-1;for(let d=0;d<N&&b<0;d++){if(qd[f-d])b=f-d;else if(qd[f+d])b=f+d}
 if(b<0||b===feito)return;feito=b;cx.clearRect(0,0,tela.width,tela.height);cx.imageSmoothingQuality='high';cx.drawImage(HI[b]||qd[b],0,0,tela.width,tela.height)};

/* peças: altura no quadro (0 a 1), meia largura, destino */
const PECAS=[['Pedir','#contato',.110,.028,'d'],['Entrega','#entrega',.187,.164,'e'],['Calculadora','#calculadora',.374,.163,'d'],['Chopps','#chopps',.468,.092,'e'],['Depoimentos','#depoimentos',.750,.161,'d'],['Indústria','#industria',.891,.160,'e']];
$('#pecas').innerHTML=PECAS.map(p=>`<a class="${p[4]}" href="${p[1]}"><span>${p[0]}</span></a>`).join('');
const pal=$('#palco'),ini=$('#inicio'),cena=$('#cena'),pe=$('#pe'),den=$('#dentro'),can=$('#caneca'),pcs=$('#pecas'),frio=$('#frio'),quente=$('#quente');
const abrir=$('#abrir');
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)};
const tem=(el,v)=>el.classList.toggle('vis',v);[$('h1'),pe,den,can,pcs,$('#abrir')].forEach(e=>e.classList.add('q'));
const ESPUMA=.15;let W=0,H=0,alvo=0,s=-1,mx=0,mxa=0,gira=0;
/* no celular a caneca desce (e, se preciso, encolhe) para a espuma ficar abaixo do título */
let foge=[0,0];const mede=()=>{document.documentElement.style.setProperty('--ht',$('#topo').offsetHeight+'px');W=pal.clientWidth;H=pal.clientHeight;posPecas();if(alto.matches){const h=cena.offsetHeight,t=can.offsetTop+$('#caneca h2').offsetHeight+16,pre=t-(cena.offsetTop+ESPUMA*h),d=Math.max(H*.02,Math.min(pre,.15*h));foge=[d,Math.max(-.3,Math.min(0,-(pre-d)/((1-ESPUMA)*h)))]}s=-1;pede()};
const posPecas=()=>{const h=cena.offsetHeight,w=cena.offsetWidth,topo=cena.offsetTop,em=alto.matches;
 [...pcs.children].forEach((a,i)=>{const[,,y,m,l]=PECAS[i],fio=em?10:Math.max(50,W*.06),x=m*w;a.style.setProperty('--fio',fio+'px');a.style.top=topo+y*h+'px';
  const ponta=em?Math.max(0,x-10):x;if(l==='e'){a.style.right=Math.min(W/2+ponta-6,W-a.offsetWidth-20)+'px';a.style.left='auto'}else{a.style.left=Math.min(W/2+ponta-6,W-a.offsetWidth-20)+'px';a.style.right='auto'}})};
const quadro=s=>s<.03?0:s<.42?ss2((s-.03)/.39)*36:s<.60?36:s<.90?36+ss2((s-.60)/.30)*24:60;
const ss2=x=>{x=cl(x);return x*.55+x*x*(3-2*x)*.45};
const compoe=s=>{
 const em=alto.matches;
 pinta(quadro(s));
 tem($('h1'),s<.05);tem(pe,s<.05);tem(abrir,s<.04);tem(den,s>.36&&s<.64);tem(pcs,s>.38&&s<.62);tem(can,s>.80);
 const kx=em?0:ss(.66,.88,s)*Math.min(W*.21,W/2-cena.offsetWidth*.42);
 pal.style.setProperty('--kx',kx+mx*(em?0:1)+'px');
 const f=em?ss(.62,.84,s):0;
 pal.style.setProperty('--ky',(em?(1-ss(.03,.3,s))*H*.035+f*foge[0]:0)+'px');
 pal.style.setProperty('--ks',em?1+(1-ss(.05,.3,s))*.03+f*foge[1]:1);
 frio.style.opacity=ss(.60,.86,s)*.85;quente.style.opacity=ss(.66,.9,s)*(em?.3:.55);
};
let raf=0;const pede=()=>{if(!raf)raf=requestAnimationFrame(passo)};
const passo=()=>{raf=0;const r=ini.getBoundingClientRect();alvo=cl(-r.top/(r.height-H));
 if(calmo)alvo=alvo<.3?0:alvo<.68?.5:1;
 const ant=s;s=s<0||calmo?alvo:s+(alvo-s)*.16;if(Math.abs(alvo-s)<.0004)s=alvo;
 mxa+=(mx0-mxa)*.08;mx=mxa;
 if(r.bottom>-50)compoe(s);
 if(s!==alvo||Math.abs(mx0-mxa)>.2)pede();
 paralaxe()};
let mx0=0;if(!calmo&&matchMedia('(hover:hover)').matches)addEventListener('pointermove',e=>{mx0=(e.clientX/innerWidth-.5)*-26;pede()},{passive:true});
const par=$$('[data-p]').map(e=>[e,...e.dataset.p.split(',').map(Number)]);
const paralaxe=()=>{if(calmo)return;const h=innerHeight;for(const[e,y,g]of par){const r=e.parentElement.getBoundingClientRect();if(r.bottom<-300||r.top>h+300)continue;const t=cl((r.top+r.height/2-h/2)/(h/2+r.height/2),-1,1);e.style.setProperty('--py',(t*y-(e.closest('.ceu')?y*1.1:0)).toFixed(1)+'px');e.style.setProperty('--pr',(t*g).toFixed(2)+'deg')}};
const topo=$('#topo'),mapa=$('#mapa'),volta=$('#volta'),barra=$('#barra'),secs=$$('main>section'),lk=$$('#mapa a');
const rola=()=>{pede();const r=ini.getBoundingClientRect(),fora=r.bottom<90;topo.classList.toggle('cheio',fora);mapa.classList.toggle('on',r.bottom<innerHeight*.4);volta.classList.toggle('on',r.bottom<innerHeight*.4);
 const meio=innerHeight*.5,at=secs.find(x=>{const q=x.getBoundingClientRect();return q.top<=meio&&q.bottom>meio}),pb=innerHeight-50,ab_=secs.find(x=>{const q=x.getBoundingClientRect();return q.top<=pb&&q.bottom>pb});
 lk.forEach(a=>a.classList.toggle('on',!!at&&a.hash==='#'+at.id));barra.dataset.b=ab_?.dataset.b||''};
addEventListener('scroll',rola,{passive:true});const ro=new ResizeObserver(mede);ro.observe(pal);ro.observe(cena);alto.addEventListener('change',mede);addEventListener('resize',mede);document.fonts?.ready.then(mede);mede();rola();

/* toque no barril: abre tudo num movimento so e para nas opcoes; qualquer toque interrompe */
const ABERTO=.49;
let abrindo=0;
abrir.onclick=()=>{if(abrindo&&abrindo===viagem)return;const v=abrindo=++viagem,y1=()=>Math.round(ini.offsetTop+ABERTO*(ini.offsetHeight-H));
 const fim=()=>{if(v!==viagem)return;abrindo=0;if(Math.abs(scrollY-y1())>1)scrollTo({top:y1(),behavior:'instant'});pede();cutuca(v);const a=pcs.querySelector('a');if(a)a.focus({preventScroll:true,focusVisible:false})};
 if(calmo){scrollTo({top:y1(),behavior:'instant'});setTimeout(fim,60);return}
 const pronto=()=>{for(let i=0;i<=36;i+=3)if(!qd[i])return false;return true},t0=performance.now(),y0=scrollY;let ini0=0,ult=t0;
 const passoA=t=>{ult=t;if(!ini0){if(pronto()||t-t0>1500)ini0=t;else return}const x=cl((t-ini0)/3000),e=x<.5?2*x*x:1-(2-2*x)**2/2;scrollTo({top:y0+(y1()-y0)*e,behavior:'instant'});return x>=1};
 const anda=t=>{if(v!==viagem)return;if(passoA(t))setTimeout(fim,400);else requestAnimationFrame(anda)};requestAnimationFrame(anda);
 const guarda=()=>{if(v!==viagem||!abrindo)return;const t=performance.now();if(t-t0>6500)return fim();if(t-ult>400)passoA(t);setTimeout(guarda,250)};setTimeout(guarda,400)};
['pageshow','focus'].forEach(e=>addEventListener(e,()=>{raf=0;feito=-1;pede()}));document.addEventListener('visibilitychange',()=>{if(!document.hidden){raf=0;feito=-1;pede()}});

/* bolhas subindo */
if(!calmo){const c=$('#bolhas'),g=c.getContext('2d'),B=Array.from({length:34},()=>({x:Math.random(),y:Math.random(),r:1.500+Math.random()**3*9,v:.0006+Math.random()*.0016,f:Math.random()*6}));let on=false;
 const loop=()=>{if(!on)return;const w=c.width,h=c.height;g.clearRect(0,0,w,h);g.strokeStyle='#EAF7F0';g.lineWidth=1.300;
  for(const b of B){b.y-=b.v;if(b.y<-.03){b.y=1.03;b.x=Math.random()}const x=(b.x+Math.sin(b.y*9+b.f)*.008)*w,y=b.y*h;g.globalAlpha=.34;g.beginPath();g.arc(x,y,b.r,0,7);g.stroke();g.globalAlpha=.6;g.beginPath();g.arc(x-b.r*.35,y-b.r*.35,b.r*.22,0,7);g.fillStyle='#fff';g.fill()}
  requestAnimationFrame(loop)};
 const tam=()=>{c.width=pal.clientWidth;c.height=pal.clientHeight};const ro2=new ResizeObserver(tam);ro2.observe(pal);tam();
 const io=new IntersectionObserver(e=>{const v=e[0].isIntersecting;if(v&&!on){on=true;loop()}else if(!v)on=false});io.observe(pal)}

/* calculadora. Ecobier: mesma conta do site atual. Vinho e Ice Jazz: 20% menos por pessoa. */
const TX={curta:1,media:1.5,longa:2.5},NM={curta:'curta (até 4h)',media:'média (4 a 6h)',longa:'longa (6h ou mais)'};
const FT={eco:100,vinho:80,morango:80,limao:80},NB={eco:'Chopp Ecobier',vinho:'Chopp de vinho Haller',morango:'Ice Jazz morango',limao:'Ice Jazz limão'},PR={eco:[645,438],ice:[710,490],vinho:[890,549]};
const barris=l=>{let a=Math.floor(l/50),r=l-a*50,b=0;if(r>0){if(r<=30)b=1;else a++}return[a,b]};
/* Ecobier, vinho e Ice Jazz: a combinação de 50 L e 30 L que cobre os litros pelo menor valor; no empate, a que sobra menos */
const barrisValor=(l,P)=>{let m;for(let a=0;a<=Math.ceil(l/50);a++){const b=Math.max(0,Math.ceil((l-a*50)/30)),v=a*P[0]+b*P[1],q=a*50+b*30;if(!m||v<m.v||v===m.v&&q<m.q)m={a,b,v,q}}return[m.a,m.b]};
const pl=(n,t)=>`${n} ${n===1?'barril':'barris'} de\u00a0${t}\u00a0L`,nf=x=>x.toLocaleString('pt-BR',{maximumFractionDigits:2});
const calcula=(g,d,m,t)=>{const base=g*TX[d]*FT[t]/100,bruto=m?base*1.15:base,l=t==='eco'?bruto:Math.round(bruto*1e6)/1e6,ice=t==='morango'||t==='limao',L=t==='eco'?Math.round(l):Math.ceil(l),P=ice?PR.ice:PR[t],[a,b]=P?barrisValor(L,P):barris(l);return{base,l,L,a,b,ice,vin:t==='vinho',cop:Math.floor((a*50+b*30)*1000/400),val:P?a*P[0]+b*P[1]:0}};
const conta=()=>{const g=+$('#gente').value,d=$('#form').elements.dur.value,m=$('#margem').checked,t=$('#form').elements.tipo.value,nome=NB[t],{base,l,L,a,b,ice,vin,cop,val}=calcula(g,d,m,t);
 $('#nGente').textContent=g;$('#gente').style.setProperty('--v',(g-5)/195*100+'%');$('#litros').textContent=L;
 $('#inclui').textContent=m?`com ${Math.round(l-base)} L de margem`:'sem margem';
 const lista=[a&&pl(a,50),b&&pl(b,30)].filter(Boolean).join(' e '),reais=val.toLocaleString('pt-BR',{minimumFractionDigits:2});
 $('#frase').innerHTML=`<b>${lista}.</b> Rende aproximadamente ${cop} copos de 400\u00a0ml.${ice?` <b>R$\u00a0${reais} à vista.</b> O preço é o mesmo no morango e no limão.`:val?` <b>R$\u00a0${reais} à vista.</b>`:''}`;
 $('#obs').textContent=`Os litros por pessoa são calculados para cada tipo de bebida. Nesta escolha: ${nf(TX[d]*FT[t]/100)}\u00a0L por pessoa${m?', mais a margem':''}.`;
 $('.res').style.setProperty('--nivel',18+Math.min(1,l/575)*32+'%');$('.res').dataset.t=t;$('.calc').dataset.t=t;
 const k=$('#kegs'),chave=t+a+'-'+b;if(k.dataset.k!==chave){k.dataset.k=chave;const f=(s,c)=>`<img${c?` class="${c}"`:''} src="/img/${s}.webp" alt="">`;
  k.lista=vin?[...Array(a).fill(f('barril-haller-c')),...Array(b).fill(f('barril-haller-c','i'))]:ice?[...Array(a).fill(f('barril-'+t)),...Array(b).fill(f('barril-'+t,'i'))]:[...Array(a).fill(f('barril50')),...Array(b).fill(f('barril30','p'))];k.dataset.r='';enc()}
 if($('#ex').dataset.t!==t){$('#ex').dataset.t=t;const q=x=>nf(x*FT[t]/100);$('#exn').textContent=`${nome}: ${q(1.5)} a ${q(2)} L por pessoa.`;
  $('#ex').innerHTML=[10,20,30,50].map(p=>`<li><span>${p} pessoas</span><span class="bar"><i style="width:${2*p*FT[t]/100}%"></i></span><b>${q(1.5*p)} a ${q(2*p)} L</b></li>`).join('')}
 $('#pedir').href=ZAP+encodeURIComponent(`Olá, gostaria de um orçamento para ${nome}! São ${g} pessoas, festa ${NM[d]}. A calculadora indicou ${L} L: ${lista}.`)};
/* barris do resultado: um só pode cobrir 14% do vizinho, para a marca aparecer inteira; se não couber, abre outra fileira */
const enc=()=>{const k=$('#kegs'),n=k.lista.length,w=k.clientWidth,cap=Math.min(250,Math.max(170,innerWidth*.17)),ov=.14,pr={eco:.729,vin:1.158}[k.dataset.k.slice(0,3)]||.669;let m={h:0};
 for(let r=1;r<=3&&r<=n;r++){const c=Math.ceil(n/r),h=Math.min(cap,(cap*1.24-10*(r-1))/r,w/(pr*(c-ov*(c-1))));if(h>m.h+1)m={h,r,c}}
 k.style.setProperty('--h',m.h+'px');k.style.setProperty('--ov',Math.max(-ov*pr*m.h,Math.min(8,(w-pr*m.h*m.c)/Math.max(1,m.c-1)))+'px');
 if(k.dataset.r!==''+m.r){k.dataset.r=m.r;const q=k.lista.slice(),o=[];for(let i=m.r;i;i--)o.push(`<div>${q.splice(0,Math.floor(q.length/i)).join('')}</div>`);k.innerHTML=o.join('')}};
const io3=new IntersectionObserver(e=>e.forEach(x=>{x.target.dataset.v=x.isIntersecting?1:'';barra.classList.toggle('some',$$('.pn .btn,.precos,.calc').some(y=>y.dataset.v))}));$$('.pn .btn,.precos,.calc').forEach(x=>io3.observe(x));$('#form').addEventListener('input',conta);$('#form').addEventListener('submit',e=>e.preventDefault());addEventListener('resize',enc);conta();
$('#fotos').innerHTML=[1,2,3,4,5,6].map(i=>`<img src="/img/fabrica${i}.webp" alt="Estrutura Ecobier, vista aérea ${i}" width="1280" height="960" loading="lazy">`).join('');
const anda=(id,d)=>{const r=$('#'+id),p=r.children[0].getBoundingClientRect().width+14;r.scrollBy({left:d*p,behavior:calmo?'auto':'smooth'})};
$$('.setas button').forEach(b=>b.onclick=()=>anda(b.dataset.r,+b.dataset.d));
$$('.rolo').forEach(r=>r.addEventListener('keydown',e=>{const d={ArrowLeft:-1,ArrowRight:1}[e.key];if(d){e.preventDefault();anda(r.id,d)}}));
