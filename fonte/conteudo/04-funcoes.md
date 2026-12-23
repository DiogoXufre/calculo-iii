Aqui aprendes a calcular $e^z$, $\ln z$, $z^w$ e $\sin z$ quando $z$ é complexo. No exame vale 1 valor: ou um cálculo direto, ou uma demonstração curta.

## Exponencial

$$e^{x+iy}=e^x\,(\cos y+i\sin y)$$

A parte real de $z$ controla o **tamanho** ($\lvert e^z\rvert=e^x$). A parte imaginária controla o **ângulo** ($y$). Continua a valer $e^{z+w}=e^ze^w$, e $e^z$ nunca é zero.

## Logaritmo

O logaritmo desfaz a exponencial. Como $z=\lvert z\rvert e^{i\arg z}=e^{\ln\lvert z\rvert+i\arg z}$, o expoente é

$$\ln z=\ln\lvert z\rvert+i\arg z$$

O logaritmo guarda as duas informações de $z$: o módulo vai para a parte real e o ângulo para a imaginária. Arrasta o ponto e vê os dois planos ao mesmo tempo.

@viz logaritmo

:::ex Calcula $\ln(-2)$
>>> Módulo e argumento
$\lvert-2\rvert=2$ e $\arg(-2)=\pi$ (semieixo real negativo).
>>> resposta
$\ln(-2)=\ln2+i\pi$. Nos reais não existia, nos complexos existe.
:::

:::porque Porque é que há «valor principal»?
Dar uma volta completa à origem traz-te ao mesmo $z$, mas o ângulo aumentou $2\pi$. O ângulo é como uma escada em caracol: o mesmo ponto do chão tem infinitos andares. Escolher $\arg z\in\left]-\pi,\pi\right]$ é ficar sempre no mesmo andar. Se pedirem **todos** os logaritmos, juntas $2k\pi i$, com $k\in\mathbb Z$.
:::

@viz escada

## Potências com expoente complexo

Não faz sentido multiplicar $2i$ por si próprio $i$ vezes. Uma potência complexa **define-se** pelo logaritmo:

$$z^w=e^{w\ln z}$$

:::receita Calcular $z^w$
1. Calcula $\lvert z\rvert$ e $\arg z$ (desenha o ponto).
2. Escreve $\ln z=\ln\lvert z\rvert+i\arg z$.
3. Multiplica por $w$, usando $i^2=-1$.
4. Separa a exponencial: $e^{a+ib}=e^a(\cos b+i\sin b)$.
:::

:::ex Calcula $(1+i)^i$
>>> Módulo e argumento
$\lvert1+i\rvert=\sqrt2$ e $\arg(1+i)=\frac\pi4$.
>>> Logaritmo
$\ln(1+i)=\ln\sqrt2+i\frac\pi4$
>>> Multiplicar por $i$
$i\ln\sqrt2+i^2\frac\pi4=-\frac\pi4+i\ln\sqrt2$
>>> resposta
$$e^{-\pi/4}\cos(\ln\sqrt2)+i\,e^{-\pi/4}\sin(\ln\sqrt2)$$
:::

:::ideia A troca de papéis
Ao multiplicar por $i$, o ângulo passou a controlar o tamanho e o módulo passou a controlar o ângulo. É por isso que $i^i=e^{-\pi/2}$ é um número real.
:::

## Seno e cosseno

Somando e subtraindo $e^{iz}$ e $e^{-iz}$ na fórmula de Euler obtêm-se as definições:

$$\cos z=\frac{e^{iz}+e^{-iz}}2\qquad \sin z=\frac{e^{iz}-e^{-iz}}{2i}$$

Em termos de $x$ e $y$: $\sin(x+iy)=\sin x\cosh y+i\cos x\sinh y$, com $\cosh y=\frac{e^y+e^{-y}}2$ e $\sinh y=\frac{e^y-e^{-y}}2$.

## Demonstrações com o conjugado

O conjugado entra em somas, produtos e quocientes. E também entra na exponencial:

$$\overline{e^{a+ib}}=e^a(\cos b-i\sin b)=e^{a-ib}$$

ou seja, $\overline{e^w}=e^{\bar w}$. Com isto demonstras tudo o que o professor pode pedir deste género.

:::ex Mostra que $\overline{\cos z}=\cos\bar z$
O exame modelo 2026-27 pede a mesma coisa para o seno.
>>> Conjugar os expoentes
$\overline{iz}=\bar i\,\bar z=-i\bar z$ e $\overline{-iz}=i\bar z$.
>>> Passar o conjugado para dentro
$$\overline{\cos z}=\frac{\overline{e^{iz}}+\overline{e^{-iz}}}{2}=\frac{e^{-i\bar z}+e^{i\bar z}}2$$
>>> resposta
O lado direito é a definição de $\cos\bar z$. Fica demonstrado para todo o $z\in\mathbb C$. No seno o denominador é $2i$ e também se conjuga: $\overline{2i}=-2i$.
:::
:::ex Resolve $e^z=-1$
>>> Usar todos os logaritmos
$z=\ln\lvert-1\rvert+i(\pi+2k\pi)$ e $\ln1=0$.
>>> resposta
$z=i\pi(2k+1)$, com $k\in\mathbb Z$. São infinitas soluções.
:::
:::quiz
Quanto vale $\ln(i)$?
- $1$
* $i\frac\pi2$
- $-i\frac\pi2$
> $\lvert i\rvert=1$, logo $\ln1=0$, e $\arg i=\frac\pi2$.
:::
:::quiz
Quanto vale $\lvert e^{3+4i}\rvert$?
* $e^3$
- $e^5$
- $5$
> Só a parte real mexe no tamanho.
:::
