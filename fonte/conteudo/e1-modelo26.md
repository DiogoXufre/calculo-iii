O exame modelo de 2025-26. Tenta cada questão numa folha antes de abrires os passos.

:::nota Uma alínea tem um problema
Em I.4(c) a curva passa exatamente por cima de um polo. Lido à letra, o integral não existe. Os passos explicam o que responder. Vale a pena perguntar ao professor qual era a curva pretendida.
:::

## Parte I

:::ex I.1 | 1 | regioes | r26a
Desenha a região $-\frac{3\pi}4<\arg(z)<\frac{3\pi}4$ **ou** $1<\lvert z\rvert\le2$.
>>> Setor
$\frac{3\pi}4$ são 135°. O setor é o plano todo menos uma cunha de 90° à esquerda. As semirretas não pertencem.
>>> Anel
Centro na origem. Raio 1 excluído, raio 2 incluído.
>>> Juntar
«ou» é união. Ao setor junta-se só o pedaço de anel que cai na cunha que faltava.
@regiao r26
>>> resposta
O setor todo (aberto e ilimitado) mais a parte do anel na cunha da esquerda. Dentro do setor não se desenham circunferências, porque aí tudo pertence. As semirretas pertencem entre os raios 1 (excluído) e 2 (incluído). A origem não pertence.
:::
:::ex I.2 | 1 | funcoes
Escreve $(2i)^i$ na forma $a+ib$.
>>> Módulo e argumento
$\lvert2i\rvert=2$ e $\arg(2i)=\frac\pi2$.
>>> Logaritmo
$\ln(2i)=\ln2+i\frac\pi2$
>>> Multiplicar por $i$
$i\ln2+i^2\frac\pi2=-\frac\pi2+i\ln2$
>>> resposta
$$(2i)^i=e^{-\pi/2}\cos(\ln2)+i\,e^{-\pi/2}\sin(\ln2)\approx0.160+0.133\,i$$
:::
:::ex I.3 | 2 | derivada | cr26
Seja $f(x+iy)=\left(\frac{x^2}2-y\right)+i(x+y)$. (a) Onde existe $f'(z)$? (b) Quanto vale nesses pontos?
>>> Parciais
$u_x=x$, $u_y=-1$, $v_x=1$, $v_y=1$.
>>> Cauchy–Riemann
Primeira: $x=1$. Segunda: $-1=-1$, sempre verdade.
>>> resposta
(a) $\{x+iy: x=1\}$, a reta vertical $\operatorname{Re}z=1$.
(b) $f'(z)=u_x+iv_x=1+i$ em todos esses pontos.
:::
:::ex I.4 | 2 | integrais
Seja $f(z)=\dfrac{z^2}{z^2-1}$. (a) Com $\varepsilon>0$ pequeno, calcula $\int_{C_\varepsilon(-1)}f\,dz$. (c) Calcula $\int_{C_2(1)}f\,dz$.
>>> Resíduos
Polos simples em $1$ e $-1$.
$\operatorname{Res}(f,-1)=\frac{1}{-1-1}=-\frac12$
$\operatorname{Res}(f,1)=\frac1{1+1}=\frac12$
>>> Alínea (a)
Só $-1$ está dentro: $2\pi i\cdot\left(-\frac12\right)=-\pi i$.
>>> Alínea (c): ver a curva
Centro $1$, raio $2$. A distância de $-1$ ao centro é $\lvert-1-1\rvert=2$, **igual ao raio**. O polo está em cima da curva.
>>> resposta
(a) $-\pi i$
(c) O integral não existe, porque o polo $z=-1$ pertence a $C_2(1)$. Só existe em valor principal, em que um polo sobre a curva conta metade: $2\pi i\cdot\frac12+\pi i\cdot\left(-\frac12\right)=\frac{\pi i}2$.
>>> Se a curva fosse outra
$C_r(1)$ com $r<2$ dá $\pi i$ (só o $1$ dentro). Com $r>2$ dá $0$ (os dois dentro, com resíduos simétricos).
:::
:::ex I.5 | 2 | series | laurent26
Seja $f(z)=\dfrac{z^2}{z^2+1}$. (a) Calcula $\operatorname{Res}(f,-i)$ e $\operatorname{Res}(f,i)$. (b) Primeiros três termos da série de Laurent em $0<\lvert z-i\rvert<2$.
>>> Resíduos
$z^2+1=(z-i)(z+i)$ e $(\pm i)^2=-1$.
$\operatorname{Res}(f,-i)=\frac{-1}{-2i}=\frac1{2i}=-\frac i2$
$\operatorname{Res}(f,i)=\frac{-1}{2i}=\frac i2$
>>> Mudar de variável
$w=z-i$, logo $z+i=w+2i$. Numerador e denominador têm o mesmo grau, por isso separa:
$$f=\frac{z^2+1-1}{z^2+1}=1-\frac1{w(w+2i)}$$
>>> Série geométrica
$$\frac1{w+2i}=-\frac i2\cdot\frac1{1-\frac{iw}2}=-\frac i2+\frac w4+\frac{i\,w^2}8-\cdots$$
>>> Dividir por $w$, trocar o sinal, somar 1
$$f=1+\frac i{2w}-\frac14-\frac{iw}8+\cdots$$
>>> resposta
(a) $-\frac i2$ e $\frac i2$.
(b) $\displaystyle f(z)=\frac{i/2}{z-i}+\frac34-\frac i8(z-i)+\cdots$ O coeficiente de $\frac1{z-i}$ é o resíduo, como tinha de ser.
:::
:::ex I.6 | 2 | harmonicas | harm26
Determina o harmónico conjugado de $u(x,y)=\frac{x^2}2-\frac{y^2}2$.
>>> É harmónica?
$u_{xx}+u_{yy}=1-1=0$. Existe em todo o plano.
>>> Integrar em $y$
$v_y=u_x=x$, logo $v=xy+g(x)$.
>>> Descobrir $g$
$v_x=y+g'(x)$ tem de ser $-u_y=y$. Logo $g'(x)=0$.
>>> resposta
$v(x,y)=xy+c$, com $c\in\mathbb R$. Confirmação: $u+iv=\frac{z^2}2+ic$.
:::

## Parte II

:::ex II.1 | 1 | autonomas
Considera $\frac{dx}{dt}=x^2-3x+2$. Sem resolver: (a) Existem populações com $x(0.5)=0.5$ e $x(1.5)=1.5$? (b) Existe um equilíbrio estável? Justifica.
>>> Equilíbrios
$(x-1)(x-2)=0$: $x=1$ e $x=2$.
>>> Sinais
$F(0)=2>0$, $F(1.5)=-0.25<0$, $F(3)=2>0$. As setas apontam para $1$ e fogem de $2$.
>>> resposta
(a) Não. $x$ é contínua e, para ir de $0.5$ a $1.5$, teria de valer $1$ nalgum instante. Mas por aí já passa a solução constante $x(t)=1$, e $F$ é de classe $C^1$, logo há unicidade.
(b) Sim, $x(t)=1$: $F(1)=0$ e $F'(1)=2-3=-1<0$. O outro, $x=2$, é instável porque $F'(2)=1>0$.
:::
:::ex II.2 | 2 | primeira | sep26
Resolve $x'=-2t\,x(1-x)$.
>>> Constantes
$x(t)=0$ e $x(t)=1$.
>>> Separar e primitivar
$$\int\frac{dx}{x(1-x)}=\int-2t\,dt\ \Rightarrow\ \ln\left\lvert\frac x{1-x}\right\rvert=-t^2+C$$
>>> Isolar $x$
$\frac x{1-x}=Ke^{-t^2}$, logo $x=\dfrac{Ke^{-t^2}}{1+Ke^{-t^2}}$. Divide por $Ke^{-t^2}$, com $A=\frac1K$.
>>> resposta
$$x(t)=\frac1{1+A\,e^{t^2}},\ A\in\mathbb R,\quad\text{e ainda }x(t)=0$$
$A=0$ dá a constante $x=1$.
:::
:::ex II.3 | 2 | sistemas | sis26
Seja $x'=\begin{bmatrix}0&1\\16&0\end{bmatrix}x$. (a) Solução geral. (b) Solução com $x_1(0)=1$ e $x_2(0)=1$.
>>> Valores próprios
$\lambda^2-16=0$: $\lambda=4$ e $\lambda=-4$.
>>> Vetores próprios
A primeira linha dá $v_2=\lambda v_1$: $\begin{bmatrix}1\\4\end{bmatrix}$ e $\begin{bmatrix}1\\-4\end{bmatrix}$.
>>> Condições iniciais
$c_1+c_2=1$ e $4c_1-4c_2=1$, logo $c_1-c_2=\frac14$. Então $c_1=\frac58$ e $c_2=\frac38$.
>>> resposta
(a) $x(t)=c_1e^{4t}\begin{bmatrix}1\\4\end{bmatrix}+c_2e^{-4t}\begin{bmatrix}1\\-4\end{bmatrix}$
(b) $x_1=\frac58e^{4t}+\frac38e^{-4t}$ e $x_2=\frac52e^{4t}-\frac32e^{-4t}$
:::
:::ex II.4 | 3 | segunda
Considera $x''+2x'-3x=0$. (a) Solução geral. (b) Solução geral de $x''+2x'-3x=t\cos t$ por coeficientes indeterminados. (c) Solução geral de $x''+2x'-3x=t$ por variação das constantes.
>>> Alínea (a)
$r^2+2r-3=(r-1)(r+3)$: $x_h=c_1e^t+c_2e^{-3t}$.
>>> (b) Proposta
$x_p=(At+B)\cos t+(Ct+D)\sin t$. Não há coincidência.
>>> (b) Derivadas
$x_p'=(Ct+A+D)\cos t+(-At-B+C)\sin t$
$x_p''=(-At-B+2C)\cos t+(-Ct-2A-D)\sin t$
>>> (b) Igualar
$t\cos t$: $-4A+2C=1$
$t\sin t$: $-2A-4C=0$
$\cos t$: $2A-4B+2C+2D=0$
$\sin t$: $-2A-2B+2C-4D=0$
>>> (b) Resolver
As duas primeiras só têm $A$ e $C$: $A=-2C$, logo $10C=1$, $C=\frac1{10}$ e $A=-\frac15$.
As outras: $-2B+D=\frac1{10}$ e $B+2D=\frac3{10}$. Daí $B=\frac1{50}$ e $D=\frac7{50}$.
>>> (c) Sistema
$c_1'e^t+c_2'e^{-3t}=0$ e $c_1'e^t-3c_2'e^{-3t}=t$.
Subtraindo: $c_2'=-\frac t4e^{3t}$ e $c_1'=\frac t4e^{-t}$.
>>> (c) Primitivar e juntar
$c_1=-\frac{t+1}4e^{-t}+k_1$ e $c_2=-\frac14\left(\frac t3-\frac19\right)e^{3t}+k_2$.
$x_p=-\frac{t+1}4-\frac t{12}+\frac1{36}=-\frac t3-\frac29$
>>> resposta
(a) $c_1e^t+c_2e^{-3t}$
(b) $c_1e^t+c_2e^{-3t}+\left(-\frac t5+\frac1{50}\right)\cos t+\left(\frac t{10}+\frac7{50}\right)\sin t$
(c) $k_1e^t+k_2e^{-3t}-\frac t3-\frac29$
:::
:::ex II.5 | 2 | fourier
Primeiros cinco termos da série de Fourier dos cossenos de $f(x)=1-x^2$ em $[0,1]$. Sugestão:
$$\int(1-x^2)\cos(n\pi x)dx=\tfrac{(2-n^2\pi^2(x^2-1))\sin(n\pi x)-2n\pi x\cos(n\pi x)}{n^3\pi^3}$$
>>> Termo constante
$a_0=2\left(1-\frac13\right)=\frac43$, logo $\frac{a_0}2=\frac23$.
>>> Coeficientes
Em $x=1$ o seno anula-se e fica $\frac{-2(-1)^n}{n^2\pi^2}$. Em $x=0$ dá $0$. Multiplica por 2:
$$a_n=\frac{4(-1)^{n+1}}{n^2\pi^2}$$
>>> resposta
$$\frac23+\frac4{\pi^2}\cos\pi x-\frac1{\pi^2}\cos2\pi x+\frac4{9\pi^2}\cos3\pi x-\frac1{4\pi^2}\cos4\pi x+\cdots$$
:::
