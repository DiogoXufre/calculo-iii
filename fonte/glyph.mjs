// desenhos das lições, 160x100, origem ao centro
const P=(f,a,b,n=60)=>{let s='';for(let i=0;i<=n;i++){const t=a+(b-a)*i/n,[x,y]=f(t);s+=(i?'L':'M')+(80+x).toFixed(1)+' '+(50-y).toFixed(1)}return s};
const l=(c,d)=>`<path class="${c}" d="${d}"/>`,o=(x,y,r=5,c='d')=>`<circle class="${c}" cx="${80+x}" cy="${50-y}" r="${r}"/>`,ci=(x,y,r,c)=>`<circle class="${c}" cx="${80+x}" cy="${50-y}" r="${r}"/>`;
const ax=l('x','M0 50H160M80 0V100'),{sin,cos,exp,PI,cosh,sinh,sqrt}=Math;
const ar=(x,y,X,Y,c='m')=>{const t=Math.atan2(Y-y,X-x),h=9;return l(c,`M${80+x} ${50-y}L${80+X} ${50-Y}M${(80+X-h*cos(t-.5)).toFixed(1)} ${(50-Y+h*sin(t-.5)).toFixed(1)}L${80+X} ${50-Y}L${(80+X-h*cos(t+.5)).toFixed(1)} ${(50-Y+h*sin(t+.5)).toFixed(1)}`)};
const R=r=>Math.asinh(90/r);
const G={
ferramentas:l('x','M0 82H160M24 0V100')+`<path class="f" d="${P(t=>[t,.012*(t+45)**2-25],-30,40)}L120 82L50 82Z"/>`+l('m',P(t=>[t,.012*(t+45)**2-25],-56,48))+l('s',P(t=>[t,1.2*(t-5)+5],-22,46))+o(5,5),
complexos:ax+l('t','M80 50L124 18V50')+l('m','M80 50L124 18')+l('s',P(t=>[22*cos(t),22*sin(t)],0,.628))+o(44,32,6),
regioes:ax+`<path class="f" d="${P(t=>[42*cos(t),42*sin(t)],-.785,2.2)}${P(t=>[18*cos(t),18*sin(t)],2.2,-.785).replace('M','L')}Z"/>`+l('m',P(t=>[42*cos(t),42*sin(t)],-.785,2.2))+l('m h',P(t=>[18*cos(t),18*sin(t)],2.2,-.785)),
funcoes:ax+l('m',P(t=>[2.2*exp(.17*t)*cos(t)*1.15,2.2*exp(.17*t)*sin(t)],0,17.4,240))+o(0,0,4),
derivada:l('g',[20,40,60,100,120,140].map(x=>`M${x} 0V100`).join('')+[20,35,65,80].map(y=>`M0 ${y}H160`).join(''))+ar(-52,0,-9,0)+ar(0,-42,0,-9,'s')+ar(0,0,38,30)+o(0,0,6),
harmonicas:[8,20,34,50].map(r=>l('m',P(t=>[r*cosh(t),r*sinh(t)],-R(r),R(r)))+l('m',P(t=>[-r*cosh(t),r*sinh(t)],-R(r),R(r)))+l('s',P(t=>[r*sinh(t),r*cosh(t)],-R(r),R(r)))+l('s',P(t=>[r*sinh(t),-r*cosh(t)],-R(r),R(r)))).join(''),
integrais:ax+`<ellipse class="f" cx="80" cy="50" rx="50" ry="34"/><ellipse class="m" cx="80" cy="50" rx="50" ry="34"/>`+l('m','M87 8L77 16L87 24')+o(-24,0)+o(24,0)+ci(66,28,4,'e'),
series:[44,33,22,11].map((r,i)=>ci(0,0,r,i?'s':'m h')).join('')+ci(0,0,44,'f')+o(0,0,5)+o(44,0,5,'e'),
improprios:l('x','M0 74H160M80 0V100')+`<path class="f" d="M28 74A52 52 0 0 1 132 74Z"/>`+l('s','M28 74A52 52 0 0 1 132 74')+l('m','M28 74H132M84 67L92 74L84 81')+o(0,4),
autonomas:l('x','M0 50H160')+ar(-72,0,-46,0)+ar(24,0,-6,0,'s')+ar(48,0,74,0)+o(-28,0,7)+ci(36,0,6,'e'),
primeira:l('x','M0 84H160M0 16H160')+[-70,-44,8,34].map(k=>l('s',P(t=>[t,68/(1+exp(-(t-k)/11))-34],-80,80))).join('')+l('m',P(t=>[t,68/(1+exp(-(t+18)/11))-34],-80,80))+o(-18,0),
sistemas:l('x','M30 0L130 100M130 0L30 100')+[10,24,42].map(r=>[1,-1].map(k=>l(r===24?'m':'s',P(t=>[r*sinh(t),k*r*cosh(t)],-2.4,2.4))+l(r===24?'m':'s',P(t=>[k*r*cosh(t),r*sinh(t)],-2.4,2.4))).join('')).join('')+o(0,0,5),
segunda:l('x','M0 50H160M10 0V100')+l('t h',P(t=>[t-70,40*exp(-t/60)],0,150))+l('t h',P(t=>[t-70,-40*exp(-t/60)],0,150))+l('m',P(t=>[t-70,40*exp(-t/60)*cos(t/6.4)],0,150,140))+o(-70,40,5),
fourier:l('x','M0 50H160')+l('s',P(t=>[t,26*sin(t/12.7)],-80,80))+l('s',P(t=>[t,9*sin(t/4.23)],-80,80,140))+l('m',P(t=>[t,34*(sin(t/12.7)+sin(t/4.23)/3+sin(t/2.54)/5)],-80,80,200))};
export default k=>`<svg class="gl" viewBox="0 0 160 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${G[k]}</svg>`;
