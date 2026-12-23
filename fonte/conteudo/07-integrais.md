Questão I.4, 2 valores. Parece a parte mais assustadora e é das mais mecânicas: descobres que pontos «maus» estão dentro da curva e somas os contributos deles.

## O que é um integral de caminho

Em vez de somar $f(x)\,dx$ ao longo de um segmento, somas $f(z)\,dz$ ao longo de uma curva no plano. Nas curvas do exame, que são circunferências fechadas, quase nunca precisas de o calcular à mão. Há três factos que fazem o trabalho.

:::def Facto 1. Teorema de Cauchy
Se $f$ é holomorfa sobre a curva fechada $C$ e em todo o interior, então $\int_Cf\,dz=0$.
:::

:::def Facto 2. O único integral que conta
$$\int_{C_r(a)}\frac{dz}{z-a}=2\pi i$$
para qualquer raio $r$. As outras potências, $(z-a)^n$ com $n\ne-1$, dão $0$.
:::

:::def Facto 3. Deformação
Podes encolher ou esticar a curva à vontade, desde que não passes por cima de uma singularidade. O integral não muda. Por isso uma curva grande equivale a circunferências pequenas à volta de cada singularidade interior.
:::

## Singularidades e polos

Uma **singularidade** é um ponto onde $f$ não está definida. Nas questões do exame, são os zeros do denominador. Um **polo** é uma singularidade onde $\lvert f\rvert$ explode para infinito.

Esta é a paisagem de $\lvert f(z)\rvert$. O chão é o plano complexo e a altura é o tamanho de $f$. Cada polo é uma torre infinita, aqui cortada. A cor é o ângulo de $f(z)$.

@viz paisagem

## Resíduo

O **resíduo** de $f$ em $a$ é o número que mede quanto essa torre contribui para o integral.

:::def Teorema dos resíduos
O integral é $2\pi i$ vezes a soma dos resíduos que estão **dentro** de $C$:
$$\int_Cf(z)\,dz=2\pi i\sum_{\text{dentro}}\operatorname{Res}(f,a)$$
:::

Arrasta o centro da curva e muda o raio. O integral só muda quando a curva passa por um polo.

@viz residuos

:::receita Calcular um resíduo em $a$
**Polo simples** (o fator $(z-a)$ aparece uma vez): tapa o fator $(z-a)$ e substitui $z=a$ no que sobra.
$$\operatorname{Res}(f,a)=\lim_{z\to a}(z-a)f(z)$$
**Polo duplo** (aparece $(z-a)^2$): tapa o fator, **deriva** o que sobra, e só depois substitui.
$$\operatorname{Res}(f,a)=\frac{d}{dz}\Big[(z-a)^2f(z)\Big]_{z=a}$$
**O numerador também se anula em $a$:** pode ser uma singularidade removível, e então o resíduo é $0$.
:::

:::ex Seja $f(z)=\dfrac{z+2}{z(z-1)}$. Calcula o integral em $C_{1/2}(0)$ e em $C_2(0)$
>>> Singularidades
$z=0$ e $z=1$, ambos polos simples.
>>> Resíduos
Em $0$, tapa $z$: $\frac{0+2}{0-1}=-2$. Em $1$, tapa $(z-1)$: $\frac{1+2}{1}=3$.
>>> Curva $C_{1/2}(0)$
Só o $0$ está dentro: $2\pi i\cdot(-2)=-4\pi i$.
>>> Curva $C_2(0)$
Estão os dois dentro: $2\pi i\,(-2+3)=2\pi i$.
>>> resposta
$-4\pi i$ e $2\pi i$.
:::

:::receita Integral sobre $C_r(a)$, do princípio ao fim
1. Fatoriza o denominador e lista as singularidades.
2. Para cada uma, calcula a **distância ao centro** da curva e compara com o raio: menor está dentro, maior está fora, igual está em cima.
3. Calcula os resíduos das que estão dentro.
4. Soma e multiplica por $2\pi i$.
5. Simplifica com $i^2=-1$ e $\frac1i=-i$.
:::

:::cuidado Polo em cima da curva
Se a distância é **igual** ao raio, o teorema não se aplica e o integral não existe. Foi o que aconteceu na alínea I.4(c) do modelo 2025-26. Escreve isso mesmo e justifica com a distância.
:::

«Raio suficientemente pequeno», $C_\varepsilon(a)$, quer dizer: só o próprio $a$ está dentro.

## Fórmula integral de Cauchy

O modelo 2026-27 **obriga** a usar este método. É a mesma conta, arrumada de outra maneira. Se $g$ é holomorfa dentro de $C$ e $a$ está dentro:

$$\int_C\frac{g(z)}{z-a}dz=2\pi i\,g(a)\qquad \int_C\frac{g(z)}{(z-a)^2}dz=2\pi i\,g'(a)$$

:::receita Deformação + fórmula de Cauchy
1. Lista as singularidades que estão dentro de $C$.
2. Pela deformação, escreve $\int_Cf=\int_{C_\varepsilon(a_1)}f+\int_{C_\varepsilon(a_2)}f+\cdots$
3. Em cada uma, deixa em baixo só $(z-a)$ ou $(z-a)^2$ e chama $g$ a **tudo o resto**.
4. Aplica a fórmula com $g(a)$ ou $g'(a)$.
:::

:::ex Calcula $\displaystyle\int_{C_1(0)}\frac{e^{2z}}{z^2}\,dz$ pela fórmula de Cauchy
>>> Identificar $g$
Em baixo fica $z^2=(z-0)^2$, logo $g(z)=e^{2z}$ e usa-se a versão com derivada.
>>> Derivar
$g'(z)=2e^{2z}$ e $g'(0)=2$.
>>> resposta
$2\pi i\cdot2=4\pi i$
:::
:::ex Calcula $\displaystyle\int_{C_2(0)}\frac{\cos z}{z(z-\pi)}\,dz$
>>> Quem está dentro?
$0$ está. $\pi\approx3.14>2$ está fora.
>>> Resíduo em $0$
$\frac{\cos0}{0-\pi}=-\frac1\pi$
>>> resposta
$2\pi i\cdot\left(-\frac1\pi\right)=-2i$
:::
:::ex Calcula $\displaystyle\int_{C_1(2i)}\frac{dz}{z^2+4}$
>>> Fatorizar
$z^2+4=(z-2i)(z+2i)$. A distância de $-2i$ ao centro $2i$ é $4>1$: fora.
>>> Resíduo em $2i$
$\frac1{2i+2i}=\frac1{4i}$
>>> resposta
$2\pi i\cdot\frac1{4i}=\frac\pi2$
:::
:::ex Resíduos de $f(z)=\dfrac{z}{(z-1)^2(z+1)}$
>>> Em $z=-1$ (simples)
$\frac{-1}{(-2)^2}=-\frac14$
>>> Em $z=1$ (duplo)
Tapa $(z-1)^2$ e deriva: $\left(\frac z{z+1}\right)'=\frac1{(z+1)^2}$. Em $z=1$ dá $\frac14$.
>>> resposta
$\operatorname{Res}(f,-1)=-\frac14$ e $\operatorname{Res}(f,1)=\frac14$.
:::
:::quiz
$f$ tem polos em $0$ e $3$. A curva é $C_1(2)$. Quais estão dentro?
- O $3$, porque $3>1$
* Nenhum
- Os dois
> A distância de $0$ a $2$ é $2$ (fora). A de $3$ a $2$ é $1$, igual ao raio: está em cima da curva, não dentro, e o integral nem existe.
:::
