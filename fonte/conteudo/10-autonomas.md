Começa a Parte II. Uma **equação diferencial ordinária** (EDO) é uma equação cuja incógnita é uma função $x(t)$ e onde aparecem derivadas dela. $x'=2x$ lê-se: «que função cresce a uma velocidade igual ao dobro do seu valor?».

A questão II.1 vale 1 valor e diz «sem resolver a EDO». Não há integrais, só sinais.

## EDO autónoma

É da forma $x'=F(x)$: a velocidade depende só de onde estás, não de que horas são. O sinal de $F$ diz tudo:

- $F(x)>0$: $x$ cresce.
- $F(x)<0$: $x$ decresce.
- $F(x)=0$: $x$ fica parado. É um **equilíbrio**, e a função constante é solução.

## Linha de fases

É o eixo dos $x$ com os equilíbrios marcados e setas a dizer para onde se anda. Escolhe uma equação e arrasta o ponto de partida.

@viz fases

:::def Estável ou instável
- **Estável:** as setas dos dois lados apontam para o equilíbrio. Acontece se $F'(x^*)<0$.
- **Instável:** as setas fogem dele. Acontece se $F'(x^*)>0$.
- Se $F'(x^*)=0$, o critério não decide: olha para as setas.
:::

:::receita Linha de fases
1. Resolve $F(x)=0$. São os equilíbrios.
2. Testa um valor de $x$ em cada intervalo e aponta o sinal de $F$.
3. Desenha a linha: $+$ com seta para a direita, $-$ com seta para a esquerda.
4. Classifica cada equilíbrio pelas setas e confirma com $F'$.
:::

:::ex Estuda $x'=3x-x^2$
>>> Equilíbrios
$x(3-x)=0$: $x=0$ e $x=3$.
>>> Sinais
$F(-1)=-4<0$, $F(1)=2>0$, $F(4)=-4<0$.
>>> Classificar
Entre 0 e 3 anda-se para a direita. As setas fogem de $0$ e apontam para $3$. Confirma: $F'(x)=3-2x$, $F'(0)=3>0$, $F'(3)=-3<0$.
>>> resposta
$x=0$ é instável e $x=3$ é estável.
:::

## «Existe uma população tal que…?»

:::def Unicidade
Se $F$ tem derivada contínua (qualquer polinómio tem), por cada ponto $(t_0,x_0)$ passa **uma única** solução. Duas soluções diferentes nunca se cruzam nem se tocam.
:::

Os equilíbrios são retas horizontais no gráfico, e as outras soluções não as podem atravessar. Funcionam como paredes.

:::ex Em $x'=x^2-4$, há solução com $x(0)=0$ e $x(2)=3$?
>>> Equilíbrios
$x=-2$ e $x=2$. O $2$ está entre $0$ e $3$.
>>> O argumento
$x$ é contínua. Para passar de $0$ a $3$ teria de valer $2$ nalgum instante (teorema do valor intermédio). Mas por esse ponto já passa a solução constante $x=2$.
>>> resposta
Não. Pela unicidade, a solução não pode cruzar o equilíbrio $x(t)=2$.
:::
:::ideia Frase-modelo para a justificação
«$F$ é de classe $C^1$, logo há unicidade de soluções. Para ir de … a …, $x(t)$ teria de cruzar a solução de equilíbrio $x(t)=$ …, o que contradiz a unicidade.»
:::
:::ex Se $x'=3x-x^2$ e $x(1)=3$, quanto é $\lim_{t\to+\infty}x(t)$?
>>> resposta
$x=3$ é equilíbrio. Pela unicidade a solução é a constante $x(t)=3$, logo o limite é $3$. Começar **exatamente** no equilíbrio é ficar lá.
:::
:::quiz
$x'=(x-1)^2$. O equilíbrio $x=1$ é estável?
- Sim
* Não
> $F\ge0$ dos dois lados: as setas vão sempre para a direita. Quem começa abaixo aproxima-se, quem começa acima foge. Não é estável.
:::
