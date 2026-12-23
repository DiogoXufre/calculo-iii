Esta lição não é matéria do exame. É a caixa de ferramentas que as outras lições usam. Se já sabes derivar, primitivar e resolver um sistema, passa à frente e volta aqui quando encalhares.

## Ângulos em radianos

Em Cálculo os ângulos medem-se em radianos. Uma volta inteira são $2\pi$, meia volta é $\pi$, um ângulo reto é $\frac{\pi}{2}$.

| ângulo | graus | cos | sin |
| $0$ | 0° | $1$ | $0$ |
| $\frac{\pi}{6}$ | 30° | $\frac{\sqrt3}{2}$ | $\frac12$ |
| $\frac{\pi}{4}$ | 45° | $\frac{\sqrt2}{2}$ | $\frac{\sqrt2}{2}$ |
| $\frac{\pi}{3}$ | 60° | $\frac12$ | $\frac{\sqrt3}{2}$ |
| $\frac{\pi}{2}$ | 90° | $0$ | $1$ |
| $\pi$ | 180° | $-1$ | $0$ |

Dois factos que voltam sempre: $\sin(n\pi)=0$ e $\cos(n\pi)=(-1)^n$ para $n$ inteiro. Também $\cos(-t)=\cos t$ e $\sin(-t)=-\sin t$.

## Exponencial e logaritmo

$$e^{a}e^{b}=e^{a+b}\qquad \frac{1}{e^{a}}=e^{-a}\qquad e^0=1$$

$$\ln(ab)=\ln a+\ln b\qquad \ln 1=0\qquad e^{\ln a}=a$$

O logaritmo responde à pergunta «a que expoente tenho de elevar $e$ para obter este número?».

## Derivar

A derivada $f'(t)$ é o declive do gráfico: a velocidade a que $f$ muda.

| função | derivada |
| $t^n$ | $n\,t^{n-1}$ |
| $e^{at}$ | $a\,e^{at}$ |
| $\ln t$ | $\frac1t$ |
| $\sin(at)$ | $a\cos(at)$ |
| $\cos(at)$ | $-a\sin(at)$ |

- **Produto:** $(fg)'=f'g+fg'$
- **Quociente:** $\left(\frac fg\right)'=\frac{f'g-fg'}{g^2}$
- **Composta:** $\big(f(g(t))\big)'=f'(g(t))\,g'(t)$. Exemplo: $(e^{t^2})'=2t\,e^{t^2}$.

## Derivadas parciais

Quando uma função tem duas variáveis, $u(x,y)$, derivas numa de cada vez e tratas a outra como se fosse um número.

$$u=x^2y+3y\quad\Rightarrow\quad \frac{\partial u}{\partial x}=2xy,\qquad \frac{\partial u}{\partial y}=x^2+3$$

## Primitivar

Primitivar é derivar ao contrário. Junta sempre uma constante $C$, porque a derivada de uma constante é zero.

| função | primitiva |
| $t^n\;(n\neq-1)$ | $\frac{t^{n+1}}{n+1}$ |
| $\frac1t$ | $\ln\lvert t\rvert$ |
| $e^{at}$ | $\frac1a e^{at}$ |
| $\cos(at)$ | $\frac1a\sin(at)$ |
| $\sin(at)$ | $-\frac1a\cos(at)$ |

**Integral definido:** $\int_a^b f=F(b)-F(a)$, com $F$ uma primitiva de $f$.

:::receita Primitivar por partes
$$\int f\,g'\,dt=f\,g-\int f'\,g\,dt$$
1. Escolhe para $f$ o fator que fica mais simples ao derivar (quase sempre o $t$).
2. Escolhe para $g'$ o que sabes primitivar (a exponencial, o cosseno).
3. Aplica a fórmula.
:::

O caso que sai em todos os exames é $t$ vezes uma exponencial. Vale a pena decorar o resultado:

$$\int t\,e^{at}\,dt=\left(\frac ta-\frac1{a^2}\right)e^{at}+C$$

:::ex Primitiva $t\,e^{-2t}$
Faz por partes e confirma com a fórmula acima.
>>> Escolher
$f=t$, logo $f'=1$. E $g'=e^{-2t}$, logo $g=-\frac12e^{-2t}$.
>>> Aplicar
$$-\frac t2e^{-2t}+\frac12\int e^{-2t}dt$$
>>> resposta
$-\left(\frac t2+\frac14\right)e^{-2t}+C$. A fórmula com $a=-2$ dá o mesmo.
:::

## Frações simples

Serve para partir uma fração difícil em duas fáceis de primitivar.

$$\frac{1}{x(1-x)}=\frac Ax+\frac B{1-x}\quad\Rightarrow\quad 1=A(1-x)+Bx$$

Agora escolhe valores de $x$ que anulam parcelas. Com $x=0$ vem $A=1$. Com $x=1$ vem $B=1$. Logo

$$\int\frac{dx}{x(1-x)}=\ln\lvert x\rvert-\ln\lvert1-x\rvert=\ln\left\lvert\frac{x}{1-x}\right\rvert+C$$

O menos aparece porque a derivada de $1-x$ é $-1$.

## Equação do 2.º grau

$$ar^2+br+c=0\quad\Rightarrow\quad r=\frac{-b\pm\sqrt{b^2-4ac}}{2a}$$

## Matrizes 2×2

Uma matriz transforma vetores. Multiplica-se linha por coluna:

$$\begin{bmatrix}a&b\\c&d\end{bmatrix}\begin{bmatrix}x\\y\end{bmatrix}=\begin{bmatrix}ax+by\\cx+dy\end{bmatrix}\qquad \det=ad-bc$$

Se $\det M=0$, então $Mv=0$ tem soluções $v$ diferentes de zero. É esta ideia que dá os valores próprios na lição de sistemas.

:::quiz
Qual é a derivada de $e^{-t^2}$?
* $-2t\,e^{-t^2}$
- $e^{-2t}$
- $-t^2e^{-t^2-1}$
> É uma função composta: a exponencial fica igual e multiplica-se pela derivada do expoente, $-2t$.
:::
:::quiz
Quanto vale $\cos(5\pi)$?
- $1$
* $-1$
- $0$
> $\cos(n\pi)=(-1)^n$ e 5 é ímpar.
:::
