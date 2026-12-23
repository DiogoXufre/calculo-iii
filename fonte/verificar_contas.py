from sympy import *
t,x,y,A,B=symbols('t x y A B',real=True); z,w=symbols('z w'); c1,c2,K=symbols('c1 c2 K')
bad=0
def ok(n,e):
    global bad
    e=simplify(e) if not isinstance(e,bool) else (0 if e else 1)
    if hasattr(e,'is_Matrix') and getattr(e,'is_Matrix',False): r=e==zeros(*e.shape)
    else: r=(e==0) or abs(complex(N(e.subs({t:.37,x:.41,y:.23,A:.7,B:.3,c1:1.3,c2:.6,K:.8}) if hasattr(e,'subs') else e)))<1e-9
    if not r: bad+=1; print('FAIL',n,e)
# laurent
def lau(n,f,a,co,ks=(-1,0,1)):
    s=series(f.subs(z,a+w),w,0,max(ks)+1).removeO()
    s=expand(s)
    for k,c in zip(ks,co): ok(n+str(k),s.coeff(w,k)-c)
H=Rational
lau('m26',z**2/(z**2+1),I,(I/2,H(3,4),-I/8)); lau('f1',5*log(z)/(z**2-1),1,(H(5,2),-H(5,2),H(25,12)),(0,1,2))
lau('l1',1/(z*(z-2)),0,(-H(1,2),-H(1,4),-H(1,8))); lau('l2',1/(z**2-1),1,(H(1,2),-H(1,4),H(1,8)))
lau('l3',z/(z**2+4),2*I,(H(1,2),-I/8,H(1,32))); lau('l4',log(z)/(z-1),1,(1,-H(1,2),H(1,3)),(0,1,2))
lau('tr',z/(z**2-1),1,(H(1,2),H(1,4),-H(1,8)))
# residues
R=lambda n,f,a,v: ok('res '+n,residue(f,z,a)-v)
R('a',(z+2)/(z*(z-1)),0,-2);R('b',(z+2)/(z*(z-1)),1,3);R('c',exp(2*z)/z**2,0,2);R('d',cos(z)/(z*(z-pi)),0,-1/pi)
R('e',1/(z**2+4),2*I,1/(4*I));R('f',z/((z-1)**2*(z+1)),1,H(1,4));R('g',z/((z-1)**2*(z+1)),-1,-H(1,4))
R('h',z**2/(z**2-1),-1,-H(1,2));R('i',exp(z)/(z**2+1),-I,I/2*exp(-I))
R('j',sin(z**2)/(z**2*(z**2-1)),0,0);R('k',sin(z**2)/(z**2*(z**2-1)),1,sin(1)/2);R('l',sin(z**2)/(z**2*(z**2-1)),-1,-sin(1)/2)
R('m',exp(z)/(z*(z-2)),0,-H(1,2));R('n',exp(z)/(z*(z-2)),2,exp(2)/2);R('o',z**2/(z**2+1)**2,I,1/(4*I))
ok('dq',diff(z**2/(z+I)**2,z)-2*I*z/(z+I)**3)
X=symbols('X',real=True)
for f,v in ((1/(X**2+4),pi/2),(1/((X**2+1)*(X**2+4)),pi/6),(X**2/(X**2+1)**2,pi/2),(1/(9+X**2),pi/3),(1/(X**2+2*X+5),pi/2)): ok('imp',integrate(f,(X,-oo,oo))-v)
import mpmath as mp
ok('cosint',bool(abs(mp.quadosc(lambda s:mp.cos(s)/(s*s+1),[0,mp.inf],omega=1)*2-mp.pi/mp.e)<1e-8))
# values
ok('p1',(2*I)**I-exp(-pi/2)*(cos(log(2))+I*sin(log(2))));ok('p2',(1+I)**I-exp(-pi/4)*(cos(log(sqrt(2)))+I*sin(log(sqrt(2)))));ok('p3',(-I)**(2*I)-exp(pi))
print(N((2*I)**I))
# CR
def cr(u,v): return simplify(diff(u,x)-diff(v,y)),simplify(diff(u,y)+diff(v,x)),simplify(diff(u,x)+I*diff(v,x))
print(cr(x**2+y,y**2-x),cr(x**2/2-y,x+y),cr(x-y**2,x**2-y),cr(x*y,y**2/2-x))
for u,v in ((x**3-3*x*y**2,3*x**2*y-y**3),(x*y,(y**2-x**2)/2),(exp(x)*cos(y),exp(x)*sin(y)),(x**2/2-y**2/2,x*y)):
    a=cr(u,v); ok('h',a[0]);ok('h',a[1])
# first-order
def ode1(n,s,F): ok('o1 '+n,diff(s,t)-F(s))
lo=lambda g:(lambda s:g*s*(1-s))
ode1('a',K*exp(t**2),lambda s:2*t*s);ode1('b',1/(1+A*exp(-sin(t))),lo(cos(t)));ode1('c',1/(1+exp(-t**3)),lo(3*t**2))
ode1('d',exp(-t)+K*exp(-2*t),lambda s:exp(-t)-2*s);ode1('e',1-K*exp(exp(-t)),lambda s:exp(-t)*(1-s))
ode1('f',1/(1+A*exp(t**2)),lo(-2*t));ode1('g',1/(1+A*exp(exp(-t))),lo(exp(-t)));ode1('h',(1+t)/(1+t+A),lo(1/(1+t)))
# systems
def sy(n,M,s,g=Matrix([0,0])): 
    for e in (diff(s,t)-Matrix(M)*s-g): ok('sys '+n,e)
V=lambda a,b:Matrix([a,b]); e=exp
sy('a',[[1,2],[2,1]],2*e(3*t)*V(1,1)+e(-t)*V(1,-1));sy('b',[[2,1],[0,2]],c1*e(2*t)*V(1,0)+c2*e(2*t)*V(t,1))
sy('c',[[0,-1],[1,0]],c1*V(cos(t),sin(t))+c2*V(sin(t),-cos(t)));sy('d',[[0,1],[1,0]],c1*e(t)*V(1,1)+c2*e(-t)*V(1,-1)+V(-1,-t),V(t,0))
sy('e',[[1,0],[1,1]],c1*e(t)*V(0,1)+c2*e(t)*V(1,t))
s=V(H(5,8)*e(4*t)+H(3,8)*e(-4*t),H(5,2)*e(4*t)-H(3,2)*e(-4*t));sy('f',[[0,1],[16,0]],s);ok('f0',s.subs(t,0)[0]-1);ok('f1',s.subs(t,0)[1]-1)
sy('g',[[3,0],[-1,3]],c1*e(3*t)*V(0,1)+c2*e(3*t)*V(-1,t)+V(0,-t/3-H(1,9)),V(0,t));sy('h',[[2,1],[1,2]],V(e(3*t)+e(t),e(3*t)-e(t)))
# second order
def o2(n,b,c,s,g=0): ok('o2 '+n,diff(s,t,2)+b*diff(s,t)+c*s-g)
o2('a',-5,6,3*e(2*t)-2*e(3*t));o2('b',4,4,(c1+c2*t)*e(-2*t));o2('c',2,5,e(-t)*(c1*cos(2*t)+c2*sin(2*t)))
o2('d',3,2,cos(t)+3*sin(t),10*cos(t));o2('e',-5,6,-t*e(2*t),e(2*t));o2('f',1,-2,c1*e(t)+c2*e(-2*t)-t/2-H(1,4),t);o2('g',0,-1,e(2*t)/3,e(2*t))
o2('h',2,-3,(-t/5+H(1,50))*cos(t)+(t/10+H(7,50))*sin(t),t*cos(t));o2('i',2,-3,-t/3-H(2,9),t);o2('j',0,-1,-(t*t+t)/4*e(-t),t*e(-t))
o2('k',2,-3,-cos(t)/5+sin(t)/10,cos(t));o2('l',0,-4,(t*t/8-t/16)*e(2*t),t*e(2*t));o2('m',0,-4,-t/4,t)
# fourier + hints
for n in range(1,8):
    F=lambda f:2*integrate(f*cos(n*pi*x),(x,0,1)); m=(-1)**n; q=n*n*pi**2
    ok('F1',F(x)-2*(m-1)/q);ok('F2',F(x**2)-4*m/q);ok('F3',F(1-x**2)+4*m/q);ok('F4',F(1+x)-2*(m-1)/q);ok('F5',F(2-x)-2*(1-m)/q)
    ok('F6',2*integrate(sin(n*pi*x),(x,0,1))-2*(1-m)/(n*pi))
n=symbols('n',positive=True); s_,c_=sin(n*pi*x),cos(n*pi*x)
ok('S1',diff((n*pi*(2-x)*s_-c_)/(n*n*pi**2),x).subs(n,1.7)-((2-x)*c_).subs(n,1.7))
ok('S2',diff(((2-n**2*pi**2*(x**2-1))*s_-2*n*pi*x*c_)/(n**3*pi**3),x).subs(n,1.7)-((1-x**2)*c_).subs(n,1.7))
ok('S3',diff((t/A-1/A**2)*e(A*t),t)-t*e(A*t))
print('falhas',bad)
