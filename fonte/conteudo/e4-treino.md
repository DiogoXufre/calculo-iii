Este não é um exame do professor. Foi escrito para esta app com a mesma estrutura e a mesma cotação, para teres um que nunca viste. Guarda-o para o fim: 2 horas, sem consulta, e só depois abres os passos.

## Parte I

:::ex I.1 | 1 | regioes
Desenha a região $0<\arg(z)<\frac\pi2$ **ou** $\lvert z\rvert<1$.
>>> As peças
O 1.º quadrante sem os semieixos. O disco de centro $0$ e raio $1$ sem a circunferência.
>>> União
@regiao treino
>>> resposta
O 1.º quadrante aberto junto com o disco aberto. A tracejado: os semieixos positivos a partir de $1$ e de $i$, e os três quartos de circunferência fora do 1.º quadrante. A origem **pertence**, porque está no disco.
:::
:::ex I.2 | 1 | funcoes
Escreve $(-i)^{2i}$ na forma $a+ib$.
>>> Logaritmo
$\ln(-i)=-i\frac\pi2$
>>> Multiplicar por $2i$
$2i\cdot\left(-i\frac\pi2\right)=-i^2\pi=\pi$
>>> resposta
$e^\pi$, isto é, $a=e^\pi$ e $b=0$.
:::
:::ex I.3 | 2 | derivada
Seja $f(x+iy)=xy+i\left(\frac{y^2}2-x\right)$. (a) Onde existe $f'(z)$? (b) Quanto vale nesses pontos?
>>> Parciais
$u_x=y$, $u_y=x$, $v_x=-1$, $v_y=y$.
>>> Cauchy–Riemann
Primeira: $y=y$, sempre. Segunda: $x=1$.
>>> resposta
(a) A reta $\operatorname{Re}z=1$. (b) $f'(1+iy)=y-i$. Aqui o valor muda de ponto para ponto.
:::
:::ex I.4 | 2 | integrais
Seja $f(z)=\dfrac{e^z}{z(z-2)}$. (a) Com $\varepsilon>0$ pequeno, calcula $\int_{C_\varepsilon(0)}f\,dz$. (b) Calcula $\int_{C_3(1)}f\,dz$.
>>> Resíduos
$\operatorname{Res}(f,0)=\frac{1}{-2}=-\frac12$ e $\operatorname{Res}(f,2)=\frac{e^2}2$.
>>> Quem está dentro
Em (a) só o $0$. Em (b), $0$ e $2$ estão ambos à distância $1$ do centro: os dois dentro.
>>> resposta
(a) $-\pi i$. (b) $2\pi i\cdot\frac{e^2-1}2=\pi i\,(e^2-1)$.
:::
:::ex I.5 | 2 | series
Seja $f(z)=\dfrac z{z^2-1}$. (a) Calcula $\operatorname{Res}(f,1)$. (b) Primeiros três termos da série de Laurent em $0<\lvert z-1\rvert<2$.
>>> Resíduo
$\frac1{1+1}=\frac12$
>>> Mudar de variável
$w=z-1$: $f=\frac{1+w}{w(w+2)}=\left(\frac1w+1\right)\frac1{2+w}$
>>> Série geométrica
$\frac1{2+w}=\frac12-\frac w4+\frac{w^2}8-\cdots$
>>> Juntar potências
$\frac1w$: $\frac12$. Constante: $\frac12-\frac14=\frac14$. Em $w$: $-\frac14+\frac18=-\frac18$.
>>> resposta
(a) $\frac12$. (b) $\displaystyle\frac{1/2}{z-1}+\frac14-\frac18(z-1)+\cdots$
:::
:::ex I.6 | 2 | improprios
Calcula $\displaystyle\int_{-\infty}^{+\infty}\frac{dx}{x^2+2x+5}$.
>>> Polos
$z=\frac{-2\pm\sqrt{4-20}}2=-1\pm2i$. Acima do eixo: $-1+2i$.
>>> Resíduo
$\frac1{(-1+2i)-(-1-2i)}=\frac1{4i}$
>>> resposta
$2\pi i\cdot\frac1{4i}=\frac\pi2$. A semicircunferência não conta, porque o denominador tem grau 2 a mais.
:::

## Parte II

:::ex II.1 | 1 | autonomas
Considera $\frac{dx}{dt}=x^2-5x+4$. (a) Descreve a linha de fases. (b) Existe um equilíbrio estável? Existem populações com $x(0)=3$ e $x(1)=5$? Justifica.
>>> Equilíbrios e sinais
$(x-1)(x-4)=0$. $F(0)=4>0$, $F(2)=-2<0$, $F(5)=4>0$.
>>> resposta
(a) Setas para a direita até $1$, para a esquerda entre $1$ e $4$, para a direita depois de $4$.
(b) Sim, $x=1$: $F'(1)=2-5=-3<0$. Não: para ir de $3$ a $5$ teria de cruzar o equilíbrio $x=4$, o que contradiz a unicidade.
:::
:::ex II.2 | 2 | primeira
Resolve $x'=\dfrac{x(1-x)}{1+t}$, para $t>-1$.
>>> Constantes
$x=0$ e $x=1$.
>>> Separar e primitivar
$\ln\left\lvert\frac x{1-x}\right\rvert=\ln(1+t)+C$
>>> Isolar $x$
$\frac x{1-x}=K(1+t)$, logo $x=\frac{K(1+t)}{1+K(1+t)}$. Com $A=\frac1K$, divide por $K$.
>>> resposta
$x(t)=\dfrac{1+t}{1+t+A}$, com $A\in\mathbb R$, e ainda $x(t)=0$.
:::
:::ex II.3 | 2 | sistemas
Seja $x'=\begin{bmatrix}2&1\\1&2\end{bmatrix}x$. (a) Solução geral. (b) Solução com $x_1(0)=2$ e $x_2(0)=0$.
>>> Valores próprios
$(2-\lambda)^2-1=0$: $\lambda=3$ e $\lambda=1$.
>>> Vetores próprios
Para $3$: $\begin{bmatrix}1\\1\end{bmatrix}$. Para $1$: $\begin{bmatrix}1\\-1\end{bmatrix}$.
>>> Condições
$c_1+c_2=2$ e $c_1-c_2=0$: $c_1=c_2=1$.
>>> resposta
(a) $c_1e^{3t}\begin{bmatrix}1\\1\end{bmatrix}+c_2e^t\begin{bmatrix}1\\-1\end{bmatrix}$
(b) $x_1=e^{3t}+e^t$ e $x_2=e^{3t}-e^t$
:::
:::ex II.4 | 3 | segunda
Considera $x''-4x=0$. (a) Solução geral. (b) Solução geral de $x''-4x=te^{2t}$ por coeficientes indeterminados. (c) Solução geral de $x''-4x=t$ por variação das constantes.
>>> Alínea (a)
$r=\pm2$: $x_h=c_1e^{2t}+c_2e^{-2t}$.
>>> (b) Proposta
$(At+B)e^{2t}$ coincide com a homogénea. Usa $x_p=(At^2+Bt)e^{2t}$.
>>> (b) Igualar
$x_p''-4x_p=(8At+2A+4B)e^{2t}$. Logo $A=\frac18$ e $B=-\frac A2=-\frac1{16}$.
>>> (c) Sistema
$c_1'e^{2t}+c_2'e^{-2t}=0$ e $2c_1'e^{2t}-2c_2'e^{-2t}=t$.
Daí $c_1'=\frac t4e^{-2t}$ e $c_2'=-\frac t4e^{2t}$.
>>> (c) Primitivar e juntar
$c_1=-\frac14\left(\frac t2+\frac14\right)e^{-2t}+k_1$ e $c_2=-\frac14\left(\frac t2-\frac14\right)e^{2t}+k_2$. A soma dá $x_p=-\frac t4$.
>>> resposta
(a) $c_1e^{2t}+c_2e^{-2t}$
(b) $c_1e^{2t}+c_2e^{-2t}+\left(\frac{t^2}8-\frac t{16}\right)e^{2t}$
(c) $k_1e^{2t}+k_2e^{-2t}-\frac t4$
:::
:::ex II.5 | 2 | fourier
Primeiros cinco termos da série de Fourier dos cossenos de $f(x)=2-x$ em $[0,1]$. Sugestão:
$$\int(2-x)\cos(n\pi x)dx=\tfrac{n\pi(2-x)\sin(n\pi x)-\cos(n\pi x)}{n^2\pi^2}$$
>>> Termo constante
$a_0=2\left(2-\frac12\right)=3$, logo $\frac{a_0}2=\frac32$.
>>> Coeficientes
$a_n=\frac{2\,(1-(-1)^n)}{n^2\pi^2}$: pares $0$, ímpares $\frac4{n^2\pi^2}$.
>>> resposta
$$\frac32+\frac4{\pi^2}\cos\pi x+\frac4{9\pi^2}\cos3\pi x+\frac4{25\pi^2}\cos5\pi x+\frac4{49\pi^2}\cos7\pi x+\cdots$$
:::
