{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
let S={done:{},score:{},last:'',open:{}};
try{Object.assign(S,JSON.parse(localStorage.getItem('calc3')||'{}'))}catch(e){}
const save=()=>{try{localStorage.setItem('calc3',JSON.stringify(S))}catch(e){}};
const LS=$$('#v-inicio a[data-l]').map(a=>({id:a.dataset.l,t:$('b',a).textContent,a}));
const parts=t=>{if(/\\begin|\\underbrace/.test(t))return[t];const o=[];let d=0,b=0;for(let i=0;i<t.length;i++){if(t[i]==='{')d++;else if(t[i]==='}')d--;else if(!d&&t.startsWith('\\qquad',i)){o.push(t.slice(b,i));b=i+=6}}o.push(t.slice(b));return o.filter(x=>x.trim())};
const O={displayMode:false,throwOnError:false,strict:false,output:'htmlAndMathml'};
const math=r=>$$('.k:not([data-r])',r).forEach(e=>{e.dataset.r=1;if(e.tagName!=='DIV')return katex.render(e.dataset.t,e,O);
  for(const t of parts(e.dataset.t)){const s=document.createElement('span');s.className='seg';katex.render('\\displaystyle '+t.replace(/\\quad/g,'$&\\allowbreak '),s,O);e.append(s)}});
const num=n=>String(Math.round(n*10)/10);
function home(){const n=LS.filter(l=>S.done[l.id]).length;
  LS.forEach(l=>{l.a.classList.toggle('done',!!S.done[l.id]);$('i',l.a).textContent=S.done[l.id]?'✓':LS.indexOf(l)+1});
  $('#pbar').style.width=n/LS.length*100+'%';$('#ptx').textContent=n+' de '+LS.length+' lições sabidas';
  const nx=LS.find(l=>l.id===S.last&&!S.done[l.id])||LS.find(l=>!S.done[l.id]);
  const c=$('#cont');if(nx){c.href='#l-'+nx.id;c.textContent=(S.last||n?'Continuar: ':'Começar: ')+nx.t}else{c.href='#exames';c.textContent='Fazer os exames'}
  $$('a[data-e]').forEach(a=>{const s=sum(a.dataset.e);$('em',a).textContent=s.n?num(s.t)+' de 20 valores':'Por fazer';$('.bar i',a).style.width=s.t*5+'%'})}
function sum(e){const r={1:0,2:0,t:0,n:0};$$('#v-e-'+e+' .ex').forEach(x=>{const v=S.score[x.id];if(v!=null){const p=v*x.dataset.p;r[x.dataset.part]+=p;r.t+=p;r.n++}});return r}
function exam(v){const s=sum(v.id.slice(4));$('.nota',v).textContent=num(s.t);$('.p1',v).textContent=num(s[1]);$('.p2',v).textContent=num(s[2])}
const toc=v=>{const T=$('#toc'),hs=v.id.startsWith('v-l-')?$$('h2',v):[];T.hidden=hs.length<3;T.replaceChildren(...hs.map(h=>{const b=document.createElement('button');b.type='button';b.append(...[...h.childNodes].map(n=>n.cloneNode(true)));b.onclick=()=>h.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});return b}));T.className=v.classList.contains('p2')?'p2':'';spy()};
const spy=()=>{const T=$('#toc');if(T.hidden)return;const v=$('.view:not([hidden])');let k=-1;$$('h2',v).forEach((h,i)=>{if(h.getBoundingClientRect().top<140)k=i});$$('button',T).forEach((b,i)=>i===k?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current'))};
addEventListener('scroll',spy,{passive:true});
const pos={};let cur='';
function go(){let h=location.hash.slice(1)||'inicio',v=$('#v-'+CSS.escape(h)),t=null;
  if(!v){t=document.getElementById(h);v=t&&t.closest('.view')}
  if(!v){v=$('#v-inicio');h='inicio'}
  $$('.view').forEach(x=>x.hidden=x!==v);math(v);
  if(h.startsWith('l-')){S.last=h.slice(2);save()}
  if(v.classList.contains('exam'))exam(v);
  home();
  const tab=v.id.startsWith('v-e')?'#exames':v.id==='v-formulas'?'#formulas':v.id==='v-guia'?'#guia':'#inicio';
  $$('#nav a').forEach(a=>a.getAttribute('href')===tab?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
  mountViz(v);toc(v);
  if(v.id!==cur||t){if(t)t.scrollIntoView();else scrollTo(0,pos[h]||0)}cur=v.id;
  document.title=v.id==='v-inicio'?'Cálculo III do zero':$('h1',v).textContent}
addEventListener('scroll',()=>{if(cur)pos[cur.slice(2)]=scrollY},{passive:true});
$$('.ex').forEach(x=>{const st=$$('.st',x),nx=$('.nx',x),al=$('.al',x),sf=$('.self',x);let n=0;
  const up=()=>{st.forEach((s,i)=>s.hidden=i>=n);const f=n>=st.length;nx.textContent=f?'Esconder passos':n===st.length-1&&st[n].classList.contains('res')?'Ver resposta':'Ver passo '+(n+1)+' de '+st.length;al.hidden=f;if(sf){sf.hidden=!f;const v=S.score[x.id];$$('button',sf).forEach(b=>b.setAttribute('aria-pressed',v!=null&&+b.dataset.v===v))}mountViz(x)};
  nx.onclick=()=>{n=n>=st.length?0:n+1;up()};al.onclick=()=>{n=st.length;up()};
  if(sf)$$('button',sf).forEach(b=>b.onclick=()=>{const v=+b.dataset.v;if(S.score[x.id]===v)delete S.score[x.id];else S.score[x.id]=v;save();up();exam(x.closest('.view'))});
  up()});
$$('.quiz').forEach(q=>$$('.ops button',q).forEach(b=>b.onclick=()=>{const ok=b.dataset.ok==='1';b.classList.add(ok?'ok':'no');const e=$('.exp',q);if(ok){e.hidden=false;$('b',e).textContent='Certo.'}else{b.disabled=true;if(!e.hidden)return;const r=$$('.ops button:not([disabled])',q);if(r.length===1){r[0].classList.add('ok');e.hidden=false;$('b',e).textContent='A certa era a outra.'}}}));
$$('.sabe').forEach(b=>{const id=b.dataset.l,up=()=>{const d=!!S.done[id];b.setAttribute('aria-pressed',d);b.textContent=d?'Lição sabida':'Marcar como sabida'};b.onclick=()=>{S.done[id]=!S.done[id];save();up();home()};up()});
$$('.rel').forEach(b=>{let end=0,tm;b.onclick=()=>{if(tm){clearInterval(tm);tm=0;b.textContent='Iniciar 2 horas';return}end=Date.now()+72e5;const f=()=>{const s=Math.max(0,Math.round((end-Date.now())/1000));b.textContent=s?`${s/3600|0}:${String((s/60|0)%60).padStart(2,'0')}:${String(s%60).padStart(2,'0')} parar`:'Tempo esgotado'};f();tm=setInterval(f,1000)}});
addEventListener('hashchange',go);go();hero($('#hero'));
document.fonts&&document.fonts.ready.then(()=>redrawAll());
}
