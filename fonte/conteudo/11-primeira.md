Questão II.2, 2 valores. Nos três exames saiu sempre a mesma forma, $x'=g(t)\,x(1-x)$. Aprende-a de cor e depois vê as variantes.

## Variáveis separáveis

Se consegues escrever $x'=g(t)\,h(x)$, pões tudo o que tem $x$ de um lado, tudo o que tem $t$ do outro, e primitivas os dois lados.

:::receita Separáveis
1. Procura as soluções constantes: $h(x)=0$. **Escreve-as já.**
2. Separa: $\int\frac{dx}{h(x)}=\int g(t)\,dt$.
3. Primitiva os dois lados. Um só $C$ chega.
4. Resolve em ordem a $x$.
:::

:::ex Aquecimento: $x'=2t\,x$
>>> Constante
$x=0$.
>>> Separar e primitivar
$\int\frac{dx}x=\int2t\,dt$ dá $\ln\lvert x\rvert=t^2+C$.
>>> resposta
$x(t)=Ke^{t^2}$, com $K\in\mathbb R$. O $K=0$ já inclui a constante.
:::

## A do exame: $x'=g(t)\,x(1-x)$

Descreve uma ação que se propaga por imitação. $x$ é a fração da população que já a pratica, entre 0 e 1. A velocidade é proporcional a quem pratica ($x$) vezes quem falta ($1-x$).

@viz campo

:::ex Resolve $x'=\cos(t)\,x(1-x)$
>>> Constantes
$x=0$ e $x=1$.
>>> Separar
$$\int\frac{dx}{x(1-x)}=\int\cos t\,dt$$
>>> Primitivar
À esquerda, frações simples: $\frac1x+\frac1{1-x}$. Fica
$$\ln\left\lvert\frac x{1-x}\right\rvert=\sin t+C$$
>>> Isolar $x$
$\frac x{1-x}=Ke^{\sin t}$. Então $x=Ke^{\sin t}(1-x)$, logo $x\,(1+Ke^{\sin t})=Ke^{\sin t}$. Divide em cima e em baixo por $Ke^{\sin t}$ e chama $A=\frac1K$.
>>> resposta
$$x(t)=\frac1{1+A\,e^{-\sin t}},\ A\in\mathbb R,\quad\text{e ainda } x(t)=0$$
:::

:::ideia O padrão, para confirmares
Se $G$ é uma primitiva de $g$, a solução de $x'=g(t)\,x(1-x)$ é sempre
$$x(t)=\frac{1}{1+A\,e^{-G(t)}}\quad\text{e}\quad x(t)=0$$
Usa-o para verificar. Na folha, mostra os passos.
:::

:::cuidado Dividir por $x(1-x)$ apaga soluções
Ao dividir supões $x\neq0$ e $x\ne1$. Por isso essas soluções registam-se antes. O $A=0$ recupera $x=1$, mas $x=0$ tem de ser escrita à parte.
:::

:::ex Resolve $x'=3t^2x(1-x)$ com $x(0)=\frac12$
>>> Solução geral
$G(t)=t^3$, logo $x=\frac1{1+Ae^{-t^3}}$.
>>> Condição inicial
Em $t=0$: $\frac1{1+A}=\frac12$, logo $A=1$.
>>> resposta
$x(t)=\dfrac1{1+e^{-t^3}}$
:::

## Lineares de 1.ª ordem

O enunciado diz que tens de identificar «os diferentes tipos de EDO's de 1.ª ordem». O outro tipo essencial é a linear:

$$x'+a(t)\,x=b(t)$$

:::receita Fator integrante
1. Deixa a equação na forma $x'+a(t)x=b(t)$.
2. Calcula $\mu(t)=e^{\int a(t)dt}$.
3. Multiplica tudo por $\mu$. O lado esquerdo passa a ser $(\mu x)'$.
4. Primitiva: $\mu x=\int\mu\,b\,dt+C$. Divide por $\mu$.
:::

:::ex Resolve $x'+2x=e^{-t}$
>>> Fator integrante
$\mu=e^{2t}$
>>> Multiplicar
$(e^{2t}x)'=e^{2t}e^{-t}=e^t$
>>> Primitivar
$e^{2t}x=e^t+C$
>>> resposta
$x(t)=e^{-t}+Ce^{-2t}$
:::

:::ex Estímulo externo sem imitação: $x'=e^{-t}(1-x)$
O enunciado fala em «estímulo externo nulo». Num modelo habitual, com estímulo externo $a(t)$ e sem imitação, fica $x'=a(t)(1-x)$.
>>> Constante
$x=1$.
>>> Separar e primitivar
$-\ln\lvert1-x\rvert=-e^{-t}+C$
>>> resposta
$x(t)=1-K\,e^{e^{-t}}$, com $K\in\mathbb R$.
:::

:::porque E com estímulo e imitação ao mesmo tempo?
$x'=(a(t)+b(t)x)(1-x)$. Tem a solução $x=1$. Para as outras, a mudança $y=\frac1{1-x}$ transforma-a numa linear: $y'=(a+b)\,y-b$. Não saiu em nenhum dos três exames. Confirma no programa da cadeira se foi dado.
:::
:::quiz
De que tipo é $x'=t-3x$?
- Separável
* Linear
- Autónoma
> $x'+3x=t$. Não se consegue escrever como produto $g(t)h(x)$, e tem $t$ explícito.
:::
:::quiz
Solução de $x'=-2t\,x(1-x)$ diferente das constantes:
* $\frac1{1+Ae^{t^2}}$
- $\frac1{1+Ae^{-t^2}}$
- $Ae^{-t^2}$
> $G(t)=-t^2$, e no resultado entra $e^{-G}=e^{t^2}$.
:::
