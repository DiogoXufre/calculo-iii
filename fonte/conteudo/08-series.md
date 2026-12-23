Questão I.5, 2 valores: resíduos e «os primeiros três termos da série de Laurent». A ferramenta é uma só, a série geométrica.

## Série geométrica

$$\frac1{1-q}=1+q+q^2+q^3+\cdots\qquad\text{se }\lvert q\rvert<1$$

Quantos mais termos somas, melhor a aproximação, mas só para $\lvert q\rvert<1$. Passa o cursor para lá de 1 e vê a soma descontrolar-se.

@viz geometrica

Com sinal trocado: $\frac1{1+q}=1-q+q^2-\cdots$

## Séries a decorar

$$e^w=1+w+\frac{w^2}2+\frac{w^3}6+\cdots$$

$$\sin w=w-\frac{w^3}6+\cdots\qquad \cos w=1-\frac{w^2}2+\cdots$$

$$\ln(1+w)=w-\frac{w^2}2+\frac{w^3}3-\cdots\qquad(\lvert w\rvert<1)$$

## Taylor e Laurent

- A série de **Taylor** em $a$ usa potências $(z-a)^0,(z-a)^1,(z-a)^2\ldots$ Serve onde $f$ é holomorfa.
- A série de **Laurent** em $a$ admite também potências negativas, como $\frac1{z-a}$. Serve à volta de uma singularidade. São os termos negativos que descrevem a explosão.

:::ideia O resíduo está escondido na série
O coeficiente de $\frac1{z-a}$ **é** o resíduo em $a$. Usa isto para confirmar: calcula o resíduo à parte e compara.
:::

O **anel** $0<\lvert z-a\rvert<R$ é a zona onde a série funciona. $R$ é a distância de $a$ até à singularidade seguinte.

@viz anel

:::receita Série de Laurent em $0<\lvert z-a\rvert<R$
1. Põe $w=z-a$, isto é, $z=a+w$. Reescreve tudo em $w$.
2. Fatoriza o denominador. Um dos fatores é $w$: guarda-o para o fim.
3. No outro fator, põe a constante em evidência até veres $\frac1{1-q}$ ou $\frac1{1+q}$.
4. Escreve três ou quatro termos da série geométrica.
5. Multiplica pelo resto, junta as potências iguais e divide por $w$.
6. Volta a $z-a$ e confirma o resíduo.
:::

:::ex Três primeiros termos de $f(z)=\dfrac1{z(z-2)}$ em $0<\lvert z\rvert<2$
>>> Preparar
O centro é $0$, por isso $w=z$. O fator $\frac1z$ guarda-se. Falta $\frac1{z-2}$.
>>> Série geométrica
$$\frac1{z-2}=-\frac12\cdot\frac1{1-\frac z2}=-\frac12-\frac z4-\frac{z^2}8-\cdots$$
>>> Dividir por $z$
Cada termo desce um grau.
>>> resposta
$$f(z)=-\frac1{2z}-\frac14-\frac z8-\cdots$$
O resíduo em $0$ é $\frac1{0-2}=-\frac12$. Bate certo.
:::
:::ex Três primeiros termos de $f(z)=\dfrac1{z^2-1}$ em $0<\lvert z-1\rvert<2$
>>> Preparar
$w=z-1$ e $z^2-1=(z-1)(z+1)=w(w+2)$.
>>> Série geométrica
$$\frac1{2+w}=\frac12\cdot\frac1{1+\frac w2}=\frac12-\frac w4+\frac{w^2}8-\cdots$$
>>> resposta
$$f(z)=\frac{1/2}{z-1}-\frac14+\frac18(z-1)-\cdots$$
:::
:::ex Com $i$: três primeiros termos de $f(z)=\dfrac z{z^2+4}$ em $0<\lvert z-2i\rvert<4$
>>> Preparar
$w=z-2i$, logo $z=w+2i$ e $z^2+4=w(w+4i)$. Então
$$f=\frac{w+2i}{w(w+4i)}=\left(1+\frac{2i}w\right)\frac1{w+4i}$$
>>> Série geométrica
Como $\frac1{4i}=-\frac i4$,
$$\frac1{w+4i}=-\frac i4\cdot\frac1{1-\frac{iw}4}=-\frac i4+\frac w{16}+\frac{i\,w^2}{64}-\cdots$$
>>> Juntar potências
- $\frac1w$: $2i\cdot\left(-\frac i4\right)=\frac12$
- constante: $-\frac i4+\frac{2i}{16}=-\frac i8$
- $w$: $\frac1{16}+2i\cdot\frac i{64}=\frac1{32}$
>>> resposta
$$f(z)=\frac{1/2}{z-2i}-\frac i8+\frac1{32}(z-2i)+\cdots$$
:::

## Singularidade removível

Se o numerador também se anula em $a$, os zeros podem cancelar-se. A série fica sem potências negativas e o resíduo é $0$. O exame da 1.ª fase usou isto com um logaritmo.

:::ex Três primeiros termos de $f(z)=\dfrac{\ln z}{z-1}$ em $0<\lvert z-1\rvert<1$
>>> Preparar
$w=z-1$, logo $\ln z=\ln(1+w)=w-\frac{w^2}2+\frac{w^3}3-\cdots$
>>> resposta
Divide por $w$: $f(z)=1-\frac12(z-1)+\frac13(z-1)^2-\cdots$ O resíduo é $0$.
:::
:::cuidado Leva termos a mais
Ao dividir por $w$ perdes um grau. Se queres o resultado até $w^2$, desenvolve o numerador até $w^3$.
:::
:::quiz
A série de $f$ em $a$ é $\frac3{(z-a)^2}-\frac5{z-a}+7+\cdots$ Qual é o resíduo?
- $3$
* $-5$
- $7$
> É sempre o coeficiente de $\frac1{z-a}$, mesmo que haja potências mais negativas.
:::
