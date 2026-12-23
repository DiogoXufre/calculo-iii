Vale 1 valor e é dos mais rápidos de ganhar: dão-te condições sobre $z$ e tu desenhas a região. Só há quatro peças para conhecer.

## As peças

| condição | o que é |
| $\alpha<\arg z<\beta$ | setor: fatia com vértice na origem |
| $\lvert z-a\rvert\le r$ | disco de centro $a$ e raio $r$ |
| $r<\lvert z-a\rvert\le R$ | anel de centro $a$ |
| $\operatorname{Re}z>k$ ou $\operatorname{Im}z>k$ | meio plano |

## Juntar as peças

- **«e»** é interseção: o ponto tem de cumprir **as duas** condições.
- **«ou»** é união: basta cumprir **uma**.

## Fronteiras

- Com $<$ ou $>$ a linha **não pertence**: desenha-a a tracejado.
- Com $\le$ ou $\ge$ a linha **pertence**: desenha-a a cheio.
- Um ponto isolado que não pertence marca-se com uma bolinha branca.

Experimenta: troca «e» por «ou» e repara em que linhas desaparecem.

@viz regiao

:::receita Desenhar uma região
1. Desenha os eixos e cada condição em separado, a lápis.
2. Confirma o centro: $\lvert z-1\rvert$ tem centro em $1$, não em $0$.
3. Se é «e», pinta só o que é comum. Se é «ou», pinta tudo.
4. Passa por cada linha de fronteira: cheia ou tracejada? Está mesmo na fronteira, ou ficou no meio da região?
5. Marca os pontos excluídos.
:::

:::cuidado Os dois pontos que se esquecem
$0<\lvert z-1\rvert$ parece não dizer nada, mas exclui o ponto $z=1$. E $\arg 0$ não existe, por isso a origem nunca pertence a um setor.
:::

:::ex Desenha $0\le\arg z\le\frac\pi2$ e $1<\lvert z\rvert<2$
>>> Setor
De 0° a 90°: o 1.º quadrante, com os dois semieixos incluídos.
>>> Anel
Entre os raios 1 e 2, centrado na origem, sem as circunferências.
>>> resposta
O quarto de anel do 1.º quadrante. Os dois segmentos retos (sobre os eixos, entre 1 e 2) são a cheio. Os dois arcos são a tracejado. Os quatro cantos não pertencem.
:::
:::ex Desenha $\operatorname{Re}z>0$ e $1\le\lvert z-1\rvert<2$
>>> Anel
Centro em $1$. A circunferência de raio 1 pertence, a de raio 2 não.
>>> Meio plano
$\operatorname{Re}z>0$ corta tudo o que está à esquerda do eixo imaginário. O eixo não pertence.
>>> resposta
A parte do anel à direita do eixo imaginário. A circunferência interior é a cheio, menos o ponto $0$, que está sobre o eixo. O arco exterior e os dois pedaços do eixo são a tracejado.
:::
:::quiz
$\lvert\arg z\rvert<\frac\pi4$ **ou** $\lvert z\rvert\le1$. O ponto $z=-1$ pertence?
* Sim
- Não
> $\arg(-1)=\pi$ falha a primeira, mas $\lvert-1\rvert=1$ cumpre a segunda. Com «ou» chega uma.
:::
