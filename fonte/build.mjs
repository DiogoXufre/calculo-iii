import fs from 'fs'; import katex from 'katex'; import gl from './glyph.mjs';
const L=[['ferramentas','Ferramentas de base','Derivar, primitivar, matrizes',0,''],['complexos','Números complexos','Módulo, ângulo, Euler',1,''],['regioes','Regiões do plano','Setores, discos e anéis',1,'I.1'],['funcoes','Exponencial, logaritmo e seno','Funções de variável complexa',1,'I.2'],['derivada','Derivada complexa','Cauchy–Riemann',1,'I.3'],['harmonicas','Funções harmónicas','O harmónico conjugado',1,'I.6'],['integrais','Integrais de caminho','Polos, resíduos e Cauchy',1,'I.4'],['series','Taylor e Laurent','Tudo com a série geométrica',1,'I.5'],['improprios','Integrais impróprios','Resíduos na reta real',1,'I.6'],['autonomas','EDO autónomas','Linha de fases e unicidade',2,'II.1'],['primeira','EDO de 1.ª ordem','Separáveis e lineares',2,'II.2'],['sistemas','Sistemas de EDO','Valores e vetores próprios',2,'II.3'],['segunda','EDO de 2.ª ordem','A questão que vale mais',2,'II.4'],['fourier','Séries de Fourier','Somar ondas',2,'II.5']];
const PTS={'I.1':1,'I.2':1,'I.3':2,'I.4':2,'I.5':2,'I.6':2,'II.1':1,'II.2':2,'II.3':2,'II.4':3,'II.5':2};
const E=[['modelo26','Exame modelo 2025-26','e1-modelo26','Enunciado de base, com tudo o que costuma sair'],['fase1','Exame da 1.ª fase 2025-26','e2-fase1','O das armadilhas'],['modelo27','Exame modelo 2026-27','e3-modelo27','O mais recente'],['treino','Exame de treino','e4-treino','Inédito, escrito para esta app']];
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
let nm=0,ne=0,nq=0; const store={}, refs={}; const macros={};
function tex(s,d){nm++;try{katex.renderToString(s,{displayMode:d,throwOnError:true,strict:(c)=>c==='unicodeTextInMathMode'?'ignore':'warn'})}catch(e){console.log('TEX',s,e.message)}
  return d?`<div class="k" data-t="${esc(s).replace(/"/g,'&quot;')}"></div>`:`<span class="k" data-t="${esc(s).replace(/"/g,'&quot;')}"></span>`}
function inl(s){const st=[];s=s.replace(/([(«]?)\$([^$]+)\$([.,;:)»?]*)/g,(_,b,a,p)=>{st.push((p||b)&&a.length<18?`<span class="nb">${b}${tex(a,false)}${p}</span>`:b+tex(a,false)+p);return `\u0001${st.length-1}\u0001`});
  s=esc(s).replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>');return s.replace(/\u0001(\d+)\u0001/g,(_,i)=>st[i])}
function cells(l){const st=[];l=l.replace(/\$[^$]+\$/g,m=>{st.push(m);return `\u0002${st.length-1}\u0002`});return l.trim().replace(/^\||\|$/g,'').split('|').map(c=>inl(c.trim().replace(/\u0002(\d+)\u0002/g,(_,i)=>st[i])))}
function blocks(ls,ctx){let o='',i=0;while(i<ls.length){let l=ls[i];
  if(!l.trim()){i++;continue}
  if(l.startsWith('$$')){let b=l;while(!(b.length>2&&b.trimEnd().endsWith('$$'))){b+='\n'+ls[++i]}i++;o+=tex(b.trim().slice(2,-2).trim(),true);continue}
  if(l.startsWith('## ')){o+=`<h2>${inl(l.slice(3))}</h2>`;i++;continue}
  if(l.startsWith('- ')||/^\d+\. /.test(l)){const ol=!l.startsWith('- ');o+=ol?'<ol>':'<ul>';while(i<ls.length&&(ol?/^\d+\. /:/^- /).test(ls[i])){o+=`<li>${inl(ls[i].replace(/^(- |\d+\. )/,''))}</li>`;i++}o+=ol?'</ol>':'</ul>';continue}
  if(l.startsWith('| ')){let r=[];while(i<ls.length&&ls[i].startsWith('|'))r.push(cells(ls[i++]));o+=`<div class="scroll"><table><thead><tr>${r[0].map(c=>`<th>${c}</th>`).join('')}</tr></thead><tbody>${r.slice(1).map(x=>`<tr>${x.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;continue}
  if(l.startsWith('@viz ')){o+=`<figure class="viz" data-viz="${l.slice(5).trim()}"></figure>`;i++;continue}
  if(l.startsWith('@regiao ')){o+=`<figure class="viz mini" data-viz="regiaofixa" data-arg="${l.slice(8).trim()}"></figure>`;i++;continue}
  if(l==='@linha'){o+=`<figure class="viz mini" data-viz="linhafases"></figure>`;i++;continue}
  if(l==='@tabela'){o+=`<table class="tab"><thead><tr><th>Questão</th><th>Tema</th><th>Valores</th></tr></thead><tbody>${Object.entries(PTS).map(([q,p])=>`<tr><td>${q}</td><td>${L.filter(x=>x[4]===q).map(x=>`<a href="#l-${x[0]}">${x[1]}</a>`).join(' ou ')}</td><td>${p}</td></tr>`).join('')}</tbody></table>`;i++;continue}
  if(l.startsWith(':::')){const m=l.match(/^:::(\w+) ?(.*)$/);const b=[];i++;while(ls[i]!==':::'){if(i>=ls.length)throw 'bloco aberto '+l;b.push(ls[i++])}i++;o+=box(m[1],m[2],b,ctx);continue}
  let p=[];while(i<ls.length&&ls[i].trim()&&!/^(\$\$|## |- |\d+\. |\| |@|:::)/.test(ls[i]))p.push(inl(ls[i++]));
  if(!p.length)throw 'linha? '+l; o+=`<p>${p.join('<br>')}</p>`}
  return o}
const NAME={ideia:'Ideia',cuidado:'Cuidado',receita:'Receita',def:'A saber',porque:'Para perceber melhor',nota:'Nota'};
function box(t,title,b,ctx){
  if(t==='quiz'){nq++;const q=[];let i=0;while(!/^[*-] /.test(b[i]))q.push(b[i++]);const op=[];while(/^[*-] /.test(b[i]||''))op.push(b[i++]);const ex=b.slice(i).map(x=>x.replace(/^> /,'')).join(' ');
    return `<div class="quiz"><div class="lab">Pergunta rápida</div>${blocks(q)}<div class="ops">${op.map(o=>`<button type="button" data-ok="${o[0]==='*'?1:0}">${inl(o.slice(2))}</button>`).join('')}</div><div class="exp" hidden aria-live="polite"><b></b> ${inl(ex)}</div></div>`}
  if(t==='ex'){ne++;let [ti,pt,les,id]=title.split(' | ').map(s=>s&&s.trim());
    if(b[0].startsWith('@copia'))b=store[b[0].slice(7)]; if(id)store[id]=b;
    const parts=[[]],labs=[];for(const x of b){if(x.startsWith('>>> ')){labs.push(x.slice(4));parts.push([])}else parts[parts.length-1].push(x)}
    const q=blocks(parts[0]);const st=labs.map((s,i)=>`<div class="st${s==='resposta'?' res':''}" hidden><h4>${s==='resposta'?'Resposta':inl(s)}</h4>${blocks(parts[i+1])}</div>`).join('');
    const qid=pt?`q-${ctx.id}-${ti.replace('.','').toLowerCase()}`:'';
    if(pt)(refs[les]??=[]).push([qid,ctx.name,ti]);
    const lt=pt&&L.find(x=>x[0]===les);if(pt&&!lt)throw 'lição '+les;
    return `<section class="ex"${pt?` id="${qid}" data-p="${pt}" data-part="${ti.startsWith('II')?2:1}"`:''}><header>${pt?`<h3>${ti}</h3><span>${pt} ${pt==1?'valor':'valores'}</span>`:`<div class="lab">Exercício</div><h3>${inl(ti)}</h3>`}</header>${q}${st}<div class="bt"><button type="button" class="nx">Ver passo</button><button type="button" class="al">Ver tudo</button>${lt?`<a href="#l-${les}">Rever a lição</a>`:''}</div>${pt?`<div class="self" hidden><span>Como correu?</span><button type="button" data-v="1">Acertei</button><button type="button" data-v="0.5">Metade</button><button type="button" data-v="0">Falhei</button></div>`:''}</section>`}
  return `<aside class="${t}"><div class="lab">${NAME[t]}</div>${title?`<h3>${inl(title)}</h3>`:''}${blocks(b,ctx)}</aside>`}
const rd=f=>fs.readFileSync('conteudo/'+f+'.md','utf8').split('\n');
const ex=E.map(e=>`<article id="v-e-${e[0]}" class="view exam" hidden><h1>${e[1]}</h1><div class="pain"><div><b class="nota">0</b> de 20</div><div>Parte I <b class="p1">0</b> · Parte II <b class="p2">0</b></div><button type="button" class="rel">Iniciar 2 horas</button></div>${blocks(rd(e[2]),{id:e[0],name:e[1]})}</article>`);
const files=fs.readdirSync('conteudo').filter(f=>/^\d\d-/.test(f)).sort();
const les=L.map((l,i)=>{const r=refs[l[0]]||[];const p=L[i-1],n=L[i+1];
 return `<article id="v-l-${l[0]}" class="view p${l[3]}" hidden><header class="lh">${gl(l[0])}<p>Lição ${i+1}${l[4]?`, questão ${l[4]} (${PTS[l[4]]} ${PTS[l[4]]==1?'valor':'valores'})`:''}</p><h1>${l[1]}</h1></header>${blocks(rd(files[i].slice(0,-3)))}
 ${r.length?`<h2>Agora no exame</h2><div class="refs">${r.map(x=>`<a href="#${x[0]}"><b>${x[2]}</b> ${x[1]}</a>`).join('')}</div>`:''}
 <div class="fim"><button type="button" class="sabe" data-l="${l[0]}">Marcar como sabida</button><nav>${p?`<a href="#l-${p[0]}">Anterior: ${p[1]}</a>`:'<span></span>'}${n?`<a href="#l-${n[0]}">Seguinte: ${n[1]}</a>`:`<a href="#exames">Seguinte: exames</a>`}</nav></div></article>`}).join('\n');
const val=q=>`${PTS[q]} ${PTS[q]==1?'valor':'valores'}`;
const row=(l,i)=>`<li><a href="#l-${l[0]}" data-l="${l[0]}">${gl(l[0])}<span><b>${l[1]}</b><small>${l[2]}</small><em>${l[4]?`Questão ${l[4]}, ${val(l[4])}`:'Base para tudo o resto'}</em></span><i>${i+1}</i></a></li>`;
const list=p=>L.map((l,i)=>l[3]===p?row(l,i):'').join('');
const b64=f=>fs.readFileSync(f).toString('base64');
let kc=fs.readFileSync('node_modules/katex/dist/katex.min.css','utf8');
kc=kc.replace(/@font-face\{[^}]*\}/g,m=>{const f=m.match(/fonts\/(KaTeX_[\w-]+)\.woff2/)[1];if(/Fraktur|SansSerif|Script|Typewriter|Caligraphic|BoldItalic/.test(f))return'';return m.replace(/src:[^}]*/,`src:url(data:font/woff2;base64,${b64(`node_modules/katex/dist/fonts/${f}.woff2`)}) format("woff2")`)});
const ff=(n,w,s,f)=>`@font-face{font-family:"${n}";font-weight:${w};font-style:${s};font-display:swap;src:url(data:font/woff2;base64,${b64(f)}) format("woff2")}`;
const S='node_modules/@fontsource/stix-two-text/files/stix-two-text-latin-';
const fonts=ff('Stix','600','normal',S+'600-normal.woff2')+ff('Stix','500','italic',S+'500-italic.woff2')+ff('Atk','200 800','normal','node_modules/@fontsource-variable/atkinson-hyperlegible-next/files/atkinson-hyperlegible-next-latin-wght-normal.woff2');
let h=fs.readFileSync('page.html','utf8');
const rep={FONTS:fonts,KCSS:kc,CSS:fs.readFileSync('style.css','utf8'),KJS:fs.readFileSync('node_modules/katex/dist/katex.min.js','utf8').replace(/<\/script/g,'<\\/script'),VIZ:fs.readFileSync('viz.js','utf8'),APP:fs.readFileSync('app.js','utf8'),L0:list(0),L1:list(1),L2:list(2),LES:les,EXS:ex.join('\n'),EXL:E.map(e=>`<li><a href="#e-${e[0]}" data-e="${e[0]}"><span><b>${e[1]}</b><small>${e[3]}</small></span><div class="bar"><i></i></div><em></em></a></li>`).join(''),FORM:blocks(rd('f-formulas')).replace(/<h2>/g,'</section><section><h2>').replace('</section>','')+'</section>',GUIA:blocks(rd('g-exame')),ICON:fs.existsSync('icon.png')?b64('icon.png'):''};
h=h.replace(/\{\{(\w+)\}\}/g,(_,k)=>{if(!(k in rep))throw k;return rep[k]});
// versão num só ficheiro, para descarregar
fs.writeFileSync('Calculo-III.html',h);
// versão instalável, para o GitHub Pages
const pwa=h.replace(/<link rel="icon"[^>]*>/,'<link rel="manifest" href="manifest.webmanifest">\n<link rel="icon" type="image/png" href="icon-192.png">').replace(/<link rel="apple-touch-icon"[^>]*>/,'<link rel="apple-touch-icon" href="icon-180.png">').replace(/<\/body>\s*<\/html>\s*$/,()=>"<script>if('serviceWorker' in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('sw.js').catch(()=>{})</script>\n</body>\n</html>\n");
fs.writeFileSync('../index.html',pwa);console.log('fórmulas',nm,'exercícios',ne,'perguntas',nq,'KB',h.length>>10);
