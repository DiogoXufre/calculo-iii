O exame modelo de 2026-27, o mais próximo do que vais ter. Sete das onze questões são iguais ou quase iguais às do modelo anterior, por isso presta atenção às que mudaram: I.2, I.4, II.1 e II.4(b).

## Parte I

:::ex I.1 | 1 | regioes
@copia r26a
:::
:::ex I.2 | 1 | funcoes
Mostra que $\overline{\sin(z)}=\sin(\bar z)$.
>>> Conjugado da exponencial
Com $w=a+ib$: $\overline{e^w}=e^a(\cos b-i\sin b)=e^{a-ib}=e^{\bar w}$.
>>> Conjugar os expoentes
$\overline{iz}=-i\bar z$ e $\overline{-iz}=i\bar z$.
>>> Conjugar tudo
O denominador também: $\overline{2i}=-2i$.
>>> resposta
$$\overline{\sin z}=\overline{\left(\frac{e^{iz}-e^{-iz}}{2i}\right)}=\frac{e^{-i\bar z}-e^{i\bar z}}{-2i}=\frac{e^{i\bar z}-e^{-i\bar z}}{2i}=\sin(\bar z)$$
Vale para todo o $z\in\mathbb C$. Testar com um número não serve de demonstração.
:::
:::ex I.3 | 2 | derivada
@copia cr26
:::
:::ex I.4 | 2 | integrais
Seja $f(z)=\dfrac{\sin(z^2)}{z^2(z^2-1)}$. (a) Usando o teorema da deformação e a fórmula integral de Cauchy, determina $\int_{C_3(1)}f\,dz$. (b) Calcula $\operatorname{Res}(f,0)$ e $\operatorname{Res}(f,1)$.
>>> Quem está dentro
Singularidades $0$, $1$ e $-1$. Distâncias ao centro $1$: $1$, $0$ e $2$. Todas menores que $3$: estão as três dentro.
>>> Deformar
$$\int_{C_3(1)}f=\int_{C_\varepsilon(0)}f+\int_{C_\varepsilon(1)}f+\int_{C_\varepsilon(-1)}f$$
>>> À volta de $1$
$g(z)=\frac{\sin(z^2)}{z^2(z+1)}$, e $2\pi i\,g(1)=2\pi i\cdot\frac{\sin1}2=\pi i\sin1$.
>>> À volta de $-1$
$g(z)=\frac{\sin(z^2)}{z^2(z-1)}$, e $2\pi i\,g(-1)=2\pi i\cdot\frac{\sin1}{-2}=-\pi i\sin1$.
>>> À volta de $0$
Em baixo fica $z^2$, por isso usa-se $g'$. Com $g(z)=\frac{\sin(z^2)}{z^2-1}$,
$$g'(z)=\frac{2z\cos(z^2)(z^2-1)-2z\sin(z^2)}{(z^2-1)^2}$$
Os dois termos de cima têm o fator $z$, logo $g'(0)=0$.
>>> resposta
(a) $0+\pi i\sin1-\pi i\sin1=0$
(b) Divide cada integral por $2\pi i$: $\operatorname{Res}(f,0)=0$ e $\operatorname{Res}(f,1)=\frac{\sin1}2$.
Na folha têm de aparecer as três parcelas, porque o método é imposto.
:::
:::ex I.5 | 2 | series
Seja $f(z)=\dfrac{z^2}{z^2+1}$. Primeiros três termos da série de Laurent em $0<\lvert z-i\rvert<2$.
>>> Mudar de variável
$w=z-i$ e $z+i=w+2i$. Separa: $f=1-\frac1{w(w+2i)}$.
>>> Série geométrica
$$\frac1{w+2i}=-\frac i2\cdot\frac1{1-\frac{iw}2}=-\frac i2+\frac w4+\frac{i\,w^2}8-\cdots$$
>>> Dividir por $w$, trocar o sinal, somar 1
$$f=1+\frac i{2w}-\frac14-\frac{iw}8+\cdots$$
>>> resposta
$$f(z)=\frac{i/2}{z-i}+\frac34-\frac i8(z-i)+\cdots$$
Confirmação: $\operatorname{Res}(f,i)=\frac{i^2}{2i}=\frac i2$.
:::
:::ex I.6 | 2 | harmonicas
@copia harm26
:::

## Parte II

:::ex II.1 | 1 | autonomas
Considera $\frac{dx}{dt}=x^2-3x+2$. (a) Desenha a linha de fases com os sinais das derivadas. (b) Existe um equilíbrio estável? Existem populações com $x(\frac12)=\frac13$ e $x(\frac32)=\frac32$? Justifica.
>>> Equilíbrios
$(x-1)(x-2)=0$: $x=1$ e $x=2$.
>>> Sinais
$F(0)=2>0$, $F(\frac32)=-\frac14<0$, $F(3)=2>0$.
>>> (a) A linha
@linha
>>> resposta
(b) Sim, $x(t)=1$: $F(1)=0$ e $F'(1)=-1<0$.
Não. Para ir de $\frac13$ a $\frac32$, a solução contínua teria de cruzar o equilíbrio $x(t)=1$, o que contradiz a unicidade ($F$ é $C^1$).
:::
:::ex II.2 | 2 | primeira
@copia sep26
:::
:::ex II.3 | 2 | sistemas
@copia sis26
:::
:::ex II.4 | 3 | segunda
Considera $x''+2x'-3x=0$. (a) Solução geral. (b) Solução geral de $x''+2x'-3x=\cos t$ por coeficientes indeterminados. (c) Solução geral de $x''+2x'-3x=t$ por variação das constantes.
>>> Alínea (a)
$r^2+2r-3=(r-1)(r+3)$: $x_h=c_1e^t+c_2e^{-3t}$.
>>> (b) Proposta
$x_p=A\cos t+B\sin t$, sem coincidência.
>>> (b) Igualar
$\cos t$: $-A+2B-3A=1$, isto é, $-4A+2B=1$.
$\sin t$: $-B-2A-3B=0$, isto é, $A=-2B$.
Logo $10B=1$: $B=\frac1{10}$ e $A=-\frac15$.
>>> (c) Sistema
$c_1'e^t+c_2'e^{-3t}=0$ e $c_1'e^t-3c_2'e^{-3t}=t$.
Subtraindo: $c_2'=-\frac t4e^{3t}$ e $c_1'=\frac t4e^{-t}$.
>>> (c) Primitivar e juntar
$c_1=-\frac{t+1}4e^{-t}+k_1$ e $c_2=-\frac14\left(\frac t3-\frac19\right)e^{3t}+k_2$.
$x_p=-\frac{t+1}4-\frac t{12}+\frac1{36}=-\frac t3-\frac29$
>>> resposta
(a) $c_1e^t+c_2e^{-3t}$
(b) $c_1e^t+c_2e^{-3t}-\frac15\cos t+\frac1{10}\sin t$
(c) $k_1e^t+k_2e^{-3t}-\frac t3-\frac29$
:::
:::ex II.5 | 2 | fourier
Primeiros cinco termos da série de Fourier dos cossenos de $f(x)=1-x^2$ em $[0,1]$. Sugestão, para $a\ne0$:
$$\int x^2\cos(ax)dx=\tfrac{x^2\sin(ax)}a+\tfrac{2x\cos(ax)}{a^2}-\tfrac{2\sin(ax)}{a^3}+C$$
>>> Termo constante
$a_0=2\left(1-\frac13\right)=\frac43$, logo $\frac{a_0}2=\frac23$.
>>> Separar em dois integrais
$a_n=2\int_0^1\cos(n\pi x)dx-2\int_0^1x^2\cos(n\pi x)dx$. O primeiro é $0$. O segundo, com $a=n\pi$, vale $\frac{2(-1)^n}{n^2\pi^2}$.
>>> Coeficientes
$$a_n=-2\cdot\frac{2(-1)^n}{n^2\pi^2}=\frac{4(-1)^{n+1}}{n^2\pi^2}$$
>>> resposta
$$\frac23+\frac4{\pi^2}\cos\pi x-\frac1{\pi^2}\cos2\pi x+\frac4{9\pi^2}\cos3\pi x-\frac1{4\pi^2}\cos4\pi x+\cdots$$
:::
