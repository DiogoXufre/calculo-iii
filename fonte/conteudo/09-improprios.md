A outra versão da questão I.6, 2 valores: calcular $\int_{-\infty}^{+\infty}$ de uma fração. Usas resíduos para resolver um integral que é todo real.

## A ideia

A reta real não é uma curva fechada, e o teorema dos resíduos pede uma. Fecha-se o caminho com uma semicircunferência enorme por cima. Dentro ficam os polos do semiplano superior. Quando o raio $R$ cresce, a semicircunferência deixa de contribuir e sobra só o integral que queres.

@viz semicirculo

:::def O resultado que vais usar
Se $Q$ não tem zeros reais e grau de $Q\ge$ grau de $P+2$, então
$$\int_{-\infty}^{+\infty}\frac{P(x)}{Q(x)}dx=2\pi i\sum_{\operatorname{Im}a>0}\operatorname{Res}\left(\tfrac PQ,a\right)$$
Somam-se só os resíduos dos polos acima do eixo real.
:::

:::receita Integral impróprio por resíduos
1. Troca $x$ por $z$ e fatoriza o denominador.
2. Fica só com os polos **acima** do eixo real.
3. Calcula os resíduos deles e soma.
4. Multiplica por $2\pi i$. O $i$ tem de desaparecer: o resultado é real.
5. Escreve porque é que a semicircunferência não conta: comprimento $\pi R$ vezes o máximo de $\lvert f\rvert$, que é da ordem de $\frac1{R^2}$, tende para $0$.
:::

:::ex Calcula $\displaystyle\int_{-\infty}^{+\infty}\frac{dx}{x^2+4}$
>>> Polos
$z^2+4=(z-2i)(z+2i)$. Acima do eixo só está $2i$.
>>> Resíduo
$\frac1{2i+2i}=\frac1{4i}$
>>> A semicircunferência
Nela $\lvert z\rvert=R$ e $\lvert z^2+4\rvert\ge R^2-4$, logo $\left\lvert\int\right\rvert\le\frac{\pi R}{R^2-4}\to0$.
>>> resposta
$2\pi i\cdot\frac1{4i}=\frac\pi2$
:::
:::ex Calcula $\displaystyle\int_{-\infty}^{+\infty}\frac{dx}{(x^2+1)(x^2+4)}$
>>> Polos
Acima do eixo: $i$ e $2i$.
>>> Resíduo em $i$
$\frac1{(i+i)(i^2+4)}=\frac1{2i\cdot3}=\frac1{6i}$
>>> Resíduo em $2i$
$\frac1{((2i)^2+1)(2i+2i)}=\frac1{-3\cdot4i}=-\frac1{12i}$
>>> resposta
$2\pi i\left(\frac1{6i}-\frac1{12i}\right)=2\pi\cdot\frac1{12}=\frac\pi6$
:::
:::ex Calcula $\displaystyle\int_{-\infty}^{+\infty}\frac{x^2}{(x^2+1)^2}dx$ (polo duplo)
>>> Polo
$(z^2+1)^2=(z-i)^2(z+i)^2$. Em $i$ o polo é duplo, por isso é preciso derivar.
>>> Derivar o que sobra
$\left(\frac{z^2}{(z+i)^2}\right)'=\frac{2iz}{(z+i)^3}$
>>> Substituir
Em $z=i$: $\frac{2i\cdot i}{(2i)^3}=\frac{-2}{-8i}=\frac1{4i}$
>>> resposta
$2\pi i\cdot\frac1{4i}=\frac\pi2$
:::

:::porque E se aparecer um cosseno?
Para $\int_{-\infty}^{+\infty}\frac{\cos(ax)}{Q(x)}dx$ com $a>0$, usa $\frac{e^{iaz}}{Q(z)}$ e fica com a parte real. Exemplo: $\int_{-\infty}^{+\infty}\frac{\cos x}{x^2+1}dx=\operatorname{Re}\left(2\pi i\cdot\frac{e^{-1}}{2i}\right)=\frac\pi e$. Não saiu em nenhum dos três exames.
:::
:::cuidado Não somes os de baixo
Se somares também os polos de baixo, dá $0$. Uma função sempre positiva não pode ter integral zero, por isso é um bom alarme.
:::
:::ideia Confirma com o arctan
$\int_{-\infty}^{+\infty}\frac{dx}{x^2+a^2}=\frac\pi a$. Com $a=2$ dá $\frac\pi2$, como acima.
:::
:::quiz
Que polos usas em $\int_{-\infty}^{+\infty}\frac{dx}{x^2+2x+5}$?
- $1+2i$
* $-1+2i$
- $-1+2i$ e $-1-2i$
> As raízes são $-1\pm2i$ e só interessa a que tem parte imaginária positiva.
:::
