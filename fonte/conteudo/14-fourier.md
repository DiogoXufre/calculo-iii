Questão II.5, 2 valores. Nos três exames foi sempre «os primeiros cinco termos da série de Fourier dos cossenos em $[0,1]$», com a primitiva dada como sugestão. São pontos muito acessíveis.

## A ideia

Qualquer função razoável se pode construir somando ondas. Um som é uma soma de tons puros, e uma série de Fourier diz **quanto** entra de cada um. Aumenta o número de ondas e vê a soma colar-se à função.

@viz fourier

## Série dos cossenos em $[0,L]$

$$f(x)=\frac{a_0}2+\sum_{n=1}^{\infty}a_n\cos\left(\frac{n\pi x}L\right)$$

$$a_n=\frac2L\int_0^Lf(x)\cos\left(\frac{n\pi x}L\right)dx$$

No exame $L=1$, e fica só $a_n=2\int_0^1f(x)\cos(n\pi x)\,dx$.

:::porque Porquê só cossenos?
O cosseno é uma função par (simétrica em relação ao eixo vertical). Reflete-se $f$ para $[-L,0]$ como num espelho e repete-se. Uma função par não precisa de senos.
:::

:::receita Os cinco termos
1. **Termo constante à parte:** $a_0=2\int_0^1f(x)\,dx$. Na série entra $\frac{a_0}2$.
2. Para $n\ge1$, usa a primitiva da sugestão entre $0$ e $1$.
3. Simplifica com $\sin(n\pi)=0$, $\cos(n\pi)=(-1)^n$, $\sin0=0$, $\cos0=1$.
4. Não te esqueças do $2$ que multiplica o integral.
5. Dá valores a $n$ e escreve a soma.
:::

:::ex Série dos cossenos de $f(x)=x$ em $[0,1]$
Sugestão: $\int x\cos(n\pi x)dx=\frac{x\sin(n\pi x)}{n\pi}+\frac{\cos(n\pi x)}{n^2\pi^2}$.
>>> Termo constante
$a_0=2\int_0^1x\,dx=1$, logo $\frac{a_0}2=\frac12$.
>>> Coeficientes
Em $x=1$: $\frac{(-1)^n}{n^2\pi^2}$. Em $x=0$: $\frac1{n^2\pi^2}$. Então
$$a_n=\frac{2\,\big((-1)^n-1\big)}{n^2\pi^2}$$
>>> Pares e ímpares
$n$ par dá $0$. $n$ ímpar dá $-\frac4{n^2\pi^2}$.
>>> resposta
$$\frac12-\frac4{\pi^2}\cos\pi x-\frac4{9\pi^2}\cos3\pi x-\frac4{25\pi^2}\cos5\pi x-\frac4{49\pi^2}\cos7\pi x-\cdots$$
:::

:::cuidado Quando há termos nulos
Se os pares são zero, «cinco termos» é ambíguo. Escreve cinco termos **não nulos** e diz que os outros são zero. Ficas coberto nas duas leituras.
:::
:::cuidado O $n=0$ faz-se à parte
A sugestão tem $n$ no denominador, por isso não serve para $a_0$. E o que entra na série é $\frac{a_0}2$, não $a_0$.
:::

:::ex Série dos cossenos de $f(x)=x^2$ em $[0,1]$
Sugestão: $\int x^2\cos(ax)dx=\frac{x^2\sin(ax)}a+\frac{2x\cos(ax)}{a^2}-\frac{2\sin(ax)}{a^3}$.
>>> Termo constante
$a_0=2\cdot\frac13$, logo $\frac{a_0}2=\frac13$.
>>> Coeficientes
Com $a=n\pi$, em $x=1$ só sobra $\frac{2(-1)^n}{n^2\pi^2}$. Em $x=0$ é tudo zero. Logo $a_n=\frac{4(-1)^n}{n^2\pi^2}$.
>>> resposta
$$\frac13-\frac4{\pi^2}\cos\pi x+\frac1{\pi^2}\cos2\pi x-\frac4{9\pi^2}\cos3\pi x+\frac1{4\pi^2}\cos4\pi x-\cdots$$
:::

## Série dos senos

O enunciado avisa que também podem pedir senos. Aqui a reflexão é ímpar, e não há termo constante:

$$f(x)=\sum_{n=1}^\infty b_n\sin\left(\frac{n\pi x}L\right)\qquad b_n=\frac2L\int_0^Lf(x)\sin\left(\frac{n\pi x}L\right)dx$$

:::ex Série dos senos de $f(x)=1$ em $[0,1]$
>>> Coeficientes
$b_n=2\left[-\frac{\cos(n\pi x)}{n\pi}\right]_0^1=\frac{2\,(1-(-1)^n)}{n\pi}$
>>> resposta
Pares dão $0$, ímpares dão $\frac4{n\pi}$: $\ \frac4\pi\sin\pi x+\frac4{3\pi}\sin3\pi x+\frac4{5\pi}\sin5\pi x+\cdots$
:::

## Série completa em $[-L,L]$

$$\frac{a_0}2+\sum_{n=1}^\infty\left(a_n\cos\frac{n\pi x}L+b_n\sin\frac{n\pi x}L\right)$$

com $a_n=\frac1L\int_{-L}^Lf\cos\frac{n\pi x}L\,dx$ e $b_n=\frac1L\int_{-L}^Lf\sin\frac{n\pi x}L\,dx$. Se $f$ é par, todos os $b_n$ são zero. Se é ímpar, todos os $a_n$ são zero. Onde $f$ dá um salto, a série converge para o valor a meio do salto.

## Bónus: equação do calor

O modelo 2026-27 fala em «questões simples sobre EDPs». Não há nenhuma nos três exames, mas o exemplo clássico liga-se diretamente a Fourier. Uma barra de comprimento $L$ com as pontas a zero graus:

$$u_t=k\,u_{xx}\qquad u(0,t)=u(L,t)=0\qquad u(x,0)=f(x)$$

Decompões $f$ em senos. Cada onda mantém a forma e apaga-se ao seu ritmo, as mais finas muito mais depressa:

$$u(x,t)=\sum_{n=1}^\infty b_n\,e^{-k\left(\frac{n\pi}L\right)^2t}\sin\left(\frac{n\pi x}L\right)$$

@viz calor

:::ex Resolve $u_t=u_{xx}$ em $[0,1]$, pontas a zero, com $u(x,0)=3\sin\pi x-\sin2\pi x$
>>> Ler os coeficientes
Já está escrito em senos: $b_1=3$, $b_2=-1$, os outros são zero.
>>> resposta
$u(x,t)=3e^{-\pi^2t}\sin\pi x-e^{-4\pi^2t}\sin2\pi x$
:::
:::quiz
$a_0=\frac43$. Qual é o primeiro termo da série?
- $\frac43$
* $\frac23$
- $\frac83$
> Na série entra $\frac{a_0}2$. É o valor médio de $f$.
:::
