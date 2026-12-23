Questão I.3, 2 valores. Dão-te $f=u+iv$ e perguntam onde existe $f'(z)$ e quanto vale. É sempre o mesmo procedimento.

## O que muda em relação aos reais

A definição é igual: $f'(z)=\lim_{h\to0}\frac{f(z+h)-f(z)}h$. A diferença é que $h$ é complexo, portanto podes aproximar-te do ponto por **qualquer direção** do plano. Para a derivada existir, o limite tem de ser o mesmo em todas.

Basta comparar duas direções, a horizontal e a vertical. Move o ponto e procura onde as duas setas coincidem.

@viz direcoes

## Equações de Cauchy–Riemann

Escreve $f=u+iv$, com $u$ a parte real e $v$ a imaginária. Igualar as duas direções dá

$$\frac{\partial u}{\partial x}=\frac{\partial v}{\partial y}\qquad\qquad \frac{\partial u}{\partial y}=-\frac{\partial v}{\partial x}$$

:::porque De onde vêm?
Na horizontal, $h$ é real e o quociente tende para $u_x+iv_x$. Na vertical, $h=ik$ e o quociente tende para $\frac1i(u_y+iv_y)=v_y-iu_y$. Iguala as partes reais e as imaginárias e tens as duas equações.
:::

:::receita Onde existe $f'$?
1. Identifica $u$ (o que não tem $i$) e $v$ (o que multiplica $i$).
2. Calcula as quatro derivadas parciais.
3. Escreve as **duas** equações. Cada uma pode ser sempre verdadeira, impossível, ou uma condição sobre $x$ e $y$.
4. Fica com os pontos que cumprem as duas ao mesmo tempo. Como $u$ e $v$ são polinómios, as parciais são contínuas e $f'$ existe exatamente aí.
5. Nesses pontos, $f'(z)=u_x+iv_x$.
:::

:::ex Seja $f=(x^2+y)+i(y^2-x)$. Onde existe $f'$ e quanto vale?
>>> Parciais
$u_x=2x$, $u_y=1$, $v_x=-1$, $v_y=2y$.
>>> Primeira equação
$2x=2y$, ou seja, $y=x$.
>>> Segunda equação
$1=-(-1)$. É sempre verdade.
>>> resposta
Existe só na reta $y=x$. Aí $f'(x+ix)=2x-i$.
:::

## Os três desfechos possíveis

| o que acontece | conjunto |
| as duas sempre verdadeiras | $\mathbb C$ |
| uma dá uma condição | uma reta, uma curva ou um ponto |
| uma é impossível | $\varnothing$ |

O exame da 1.ª fase tinha o caso vazio. Se te der vazio, confirma as contas e responde $\varnothing$ sem medo.

:::cuidado Ter derivada não é ser holomorfa
$f$ é **holomorfa** num ponto se tem derivada em todo um disco à volta dele. Se $f'$ só existe numa reta, $f$ não é holomorfa em lado nenhum, porque uma reta não contém discos.
:::

## Atalho para funções conhecidas

Polinómios em $z$, $e^z$, $\sin z$ e $\cos z$ são holomorfas em todo o $\mathbb C$ e derivam-se com as regras de sempre: $(z^2)'=2z$, $(e^z)'=e^z$. Um quociente é holomorfo onde o denominador não se anula. Já $\bar z$, $\lvert z\rvert$, $\operatorname{Re}z$ e $\operatorname{Im}z$ estragam a holomorfia.

:::ex Seja $f(z)=\bar z$. Onde existe $f'$?
>>> Parciais
$f=x-iy$, logo $u=x$ e $v=-y$. Então $u_x=1$ e $v_y=-1$.
>>> resposta
$1=-1$ é impossível: $f'$ não existe em ponto nenhum, $\varnothing$.
:::
:::ex Seja $f(z)=\lvert z\rvert^2$. Onde existe $f'$?
>>> Parciais
$u=x^2+y^2$ e $v=0$. Então $u_x=2x$, $u_y=2y$, $v_x=v_y=0$.
>>> resposta
$2x=0$ e $2y=0$: só no ponto $z=0$, onde $f'(0)=0$.
:::
:::quiz
Uma equação dá $x=1$ e a outra dá $y=2x$. Onde existe $f'$?
- Nas duas retas
- Só na reta $x=1$
* Só no ponto $1+2i$
> São precisas as duas ao mesmo tempo: $x=1$ e $y=2$.
:::
