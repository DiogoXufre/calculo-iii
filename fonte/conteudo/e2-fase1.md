O exame da 1.ª fase de 2025-26. É o mais cheio de armadilhas dos três.

:::nota Três respostas que surpreendem
Em I.3 a derivada não existe em ponto nenhum. Em I.5 o resíduo é 0. Em II.4(c) a proposta habitual falha. Não são enganos nas contas.
:::

## Parte I

:::ex I.1 | 1 | regioes
Desenha a região $-\frac\pi4<\arg(z)<\frac\pi4$ **e** $0<\lvert z-1\rvert\le2$.
>>> Setor
Entre as semirretas $y=x$ e $y=-x$, do lado direito. As semirretas não pertencem.
>>> Disco
Centro em $1$, raio $2$: corta o eixo real em $-1$ e $3$. A circunferência pertence. O centro não, por causa do $0<\lvert z-1\rvert$.
>>> Interseção
@regiao f1
>>> resposta
A parte do disco que fica dentro do setor. O arco é a cheio, as semirretas são a tracejado. Marcam-se como excluídos o ponto $z=1$, a origem e os dois cantos.
:::
:::ex I.2 | 1 | funcoes
Escreve $\ln(-i)$ na forma $a+ib$.
>>> Módulo e argumento
$\lvert-i\rvert=1$ e $\arg(-i)=-\frac\pi2$. O $\frac{3\pi}2$ está fora de $\left]-\pi,\pi\right]$.
>>> resposta
$\ln(-i)=\ln1-i\frac\pi2=0-\frac\pi2\,i$
:::
:::ex I.3 | 2 | derivada
Seja $f(x+iy)=(x-y^2)+i(x^2-y)$. (a) Onde existe $f'(z)$? (b) Quanto vale nesses pontos?
>>> Parciais
$u_x=1$, $u_y=-2y$, $v_x=2x$, $v_y=-1$.
>>> Cauchy–Riemann
Primeira: $1=-1$, **impossível**. Segunda: $y=x$. São precisas as duas.
>>> resposta
(a) $\varnothing$. (b) Não há derivada em nenhum ponto.
>>> Será uma gralha?
É possível. Se a parte imaginária fosse $x^2+y$, a resposta seria a reta $y=x$ com $f'(z)=1+2xi$. Mas para a função que está escrita, o conjunto é vazio.
:::
:::ex I.4 | 2 | integrais
Seja $f(z)=\dfrac{e^z}{z^2+1}$. (a) Com $\varepsilon>0$ pequeno, calcula $\int_{C_\varepsilon(-i)}f\,dz$. (c) Calcula $\int_{C_1(-i)}f\,dz$.
>>> Quem está dentro
Polos em $i$ e $-i$. A distância de $i$ ao centro $-i$ é $2$, maior que os dois raios. Nos dois casos só conta $-i$.
>>> Resíduo em $-i$
$\frac{e^{-i}}{-i-i}=\frac{e^{-i}}{-2i}=\frac i2e^{-i}$
>>> resposta
(a) e (c) $2\pi i\cdot\frac i2e^{-i}=-\pi e^{-i}=-\pi\cos1+i\,\pi\sin1$, com 1 em radianos.
:::
:::ex I.5 | 2 | series
Seja $f(z)=\dfrac{5\ln z}{z^2-1}$. (a) Calcula $\operatorname{Res}(f,1)$. (b) Primeiros três termos da série de Laurent em $0<\lvert z-1\rvert<1$.
>>> Resíduo
$\ln1=0$: o numerador também se anula. $\operatorname{Res}(f,1)=\frac{5\ln1}{1+1}=0$. A singularidade é removível.
>>> Mudar de variável
$w=z-1$. Então $\ln z=\ln(1+w)$ e $z^2-1=w(2+w)$.
>>> Cancelar $w$
$$f=5\left(1-\frac w2+\frac{w^2}3-\cdots\right)\cdot\frac1{2+w}$$
>>> Série geométrica
$$\frac1{2+w}=\frac12\left(1-\frac w2+\frac{w^2}4-\cdots\right)$$
>>> Multiplicar as duas
Constante: $1$. Em $w$: $-\frac12-\frac12=-1$. Em $w^2$: $\frac14+\frac14+\frac13=\frac56$. Tudo vezes $\frac52$.
>>> resposta
(a) $0$
(b) $\displaystyle f(z)=\frac52-\frac52(z-1)+\frac{25}{12}(z-1)^2-\cdots$
:::
:::ex I.6 | 2 | improprios
Calcula $\displaystyle\int_{-\infty}^{+\infty}\frac{dx}{9+x^2}$.
>>> Polos
$z^2+9=(z-3i)(z+3i)$. Acima do eixo só $3i$.
>>> Resíduo
$\frac1{3i+3i}=\frac1{6i}$
>>> Semicircunferência
$\left\lvert\int_{S_R}\right\rvert\le\frac{\pi R}{R^2-9}\to0$ quando $R\to+\infty$.
>>> resposta
$2\pi i\cdot\frac1{6i}=\frac\pi3$. Confirmação com o arctan: $\frac\pi a$ com $a=3$.
:::

## Parte II

:::ex II.1 | 1 | autonomas
Considera $\frac{dx}{dt}=-x^2+3x-2$. Sem resolver: (a) Existem populações com $x(1.5)=1$ e $\lim_{t\to+\infty}x(t)>1$? (b) Existe um equilíbrio instável? Justifica.
>>> Equilíbrios e sinais
$-(x-1)(x-2)=0$: $x=1$ e $x=2$. O sinal é $-$, $+$, $-$. As setas fogem de $1$ e apontam para $2$.
>>> resposta
(a) Não. $x(t)=1$ é solução de equilíbrio e, por unicidade ($F$ é $C^1$), é a única com $x(1.5)=1$. O limite é $1$, que não é $>1$.
(b) Sim, $x(t)=1$: $F(1)=0$ e $F'(1)=-2+3=1>0$.
:::
:::ex II.2 | 2 | primeira
Resolve $x'=e^{-t}x(1-x)$.
>>> Constantes
$x(t)=0$ e $x(t)=1$.
>>> Separar e primitivar
$$\ln\left\lvert\frac x{1-x}\right\rvert=-e^{-t}+C$$
>>> Isolar $x$
$\frac x{1-x}=Ke^{-e^{-t}}$. Divide por $Ke^{-e^{-t}}$, com $A=\frac1K$.
>>> resposta
$$x(t)=\frac1{1+A\,e^{e^{-t}}},\ A\in\mathbb R,\quad\text{e ainda }x(t)=0$$
É uma exponencial de uma exponencial e não se simplifica.
:::
:::ex II.3 | 2 | sistemas
Seja $A=\begin{bmatrix}3&0\\-1&3\end{bmatrix}$. (a) Solução geral de $x'=Ax$. (b) Solução geral de $x'=Ax+\begin{bmatrix}0\\t\end{bmatrix}$ por variação das constantes.
>>> Valores próprios
$(3-\lambda)^2=0$: $\lambda=3$, duplo.
>>> Vetores
$(A-3I)v=0$ dá $-v_1=0$: $v=\begin{bmatrix}0\\1\end{bmatrix}$, a única direção.
$(A-3I)u=v$ dá $-u_1=1$: $u=\begin{bmatrix}-1\\0\end{bmatrix}$.
>>> (b) Sistema $\Phi c'=g$
$$e^{3t}\begin{bmatrix}0&-1\\1&t\end{bmatrix}\begin{bmatrix}c_1'\\c_2'\end{bmatrix}=\begin{bmatrix}0\\t\end{bmatrix}$$
1.ª linha: $c_2'=0$. 2.ª linha: $c_1'=te^{-3t}$.
>>> (b) Primitivar
$c_2=k_2$ e $c_1=-\left(\frac t3+\frac19\right)e^{-3t}+k_1$.
>>> resposta
(a) $x(t)=c_1e^{3t}\begin{bmatrix}0\\1\end{bmatrix}+c_2e^{3t}\begin{bmatrix}-1\\t\end{bmatrix}$
(b) $x(t)=k_1e^{3t}\begin{bmatrix}0\\1\end{bmatrix}+k_2e^{3t}\begin{bmatrix}-1\\t\end{bmatrix}+\begin{bmatrix}0\\-\frac t3-\frac19\end{bmatrix}$
:::
:::ex II.4 | 3 | segunda
Considera $x''-x=0$. (a) Solução geral. (b) Solução com $x(0)=1$ e $x'(0)=1$. (c) Solução geral de $x''-x=te^{-t}$ por coeficientes indeterminados.
>>> Alínea (a)
$r^2-1=0$: $x_h=c_1e^t+c_2e^{-t}$.
>>> Alínea (b)
$c_1+c_2=1$ e $c_1-c_2=1$: $c_1=1$, $c_2=0$.
>>> (c) Proposta
$(At+B)e^{-t}$ tem o termo $Be^{-t}$, que é solução da homogénea. Multiplica por $t$: $x_p=(At^2+Bt)e^{-t}$.
>>> (c) Derivar
$x_p'=\big(-At^2+(2A-B)t+B\big)e^{-t}$
$x_p''=\big(At^2+(B-4A)t+2A-2B\big)e^{-t}$
>>> (c) Igualar
$x_p''-x_p=(-4At+2A-2B)e^{-t}=te^{-t}$. Logo $A=-\frac14$ e $B=A=-\frac14$.
>>> resposta
(a) $c_1e^t+c_2e^{-t}$
(b) $x(t)=e^t$
(c) $x(t)=c_1e^t+c_2e^{-t}-\frac{t^2+t}4e^{-t}$
:::
:::ex II.5 | 2 | fourier
Primeiros cinco termos da série de Fourier dos cossenos de $f(x)=1+x$ em $[0,1]$. Sugestão:
$$\int(1+x)\cos(n\pi x)dx=\tfrac{n\pi(x+1)\sin(n\pi x)+\cos(n\pi x)}{n^2\pi^2}$$
>>> Termo constante
$a_0=2\left(1+\frac12\right)=3$, logo $\frac{a_0}2=\frac32$.
>>> Coeficientes
Em $x=1$: $\frac{(-1)^n}{n^2\pi^2}$. Em $x=0$: $\frac1{n^2\pi^2}$, porque $\cos0=1$. Logo $a_n=\frac{2((-1)^n-1)}{n^2\pi^2}$.
Pares: $0$. Ímpares: $-\frac4{n^2\pi^2}$.
>>> resposta
$$\frac32-\frac4{\pi^2}\cos\pi x-\frac4{9\pi^2}\cos3\pi x-\frac4{25\pi^2}\cos5\pi x-\frac4{49\pi^2}\cos7\pi x-\cdots$$
Os termos com $n$ par são todos nulos.
:::
