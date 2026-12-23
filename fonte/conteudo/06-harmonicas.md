A questão I.6 vale 2 valores e alterna entre dois temas: harmónico conjugado (esta lição) e integrais impróprios (lição 9). Tens de saber os dois.

## Função harmónica

$$\frac{\partial^2u}{\partial x^2}+\frac{\partial^2u}{\partial y^2}=0$$

Lê-se assim: o que a superfície curva para cima numa direção, curva para baixo na outra. Por isso uma função harmónica não tem picos nem covas, só selas. Roda a superfície com o dedo.

@viz sela

:::ideia A ligação com a lição anterior
Se $f=u+iv$ é holomorfa, então $u$ e $v$ são harmónicas. O **harmónico conjugado** de $u$ é o $v$ que falta para $u+iv$ ser holomorfa.
:::

## Encontrar $v$

Usas Cauchy–Riemann ao contrário: conheces $u$ e queres $v$.

$$\frac{\partial v}{\partial y}=\frac{\partial u}{\partial x}\qquad\qquad\frac{\partial v}{\partial x}=-\frac{\partial u}{\partial y}$$

:::receita Harmónico conjugado
1. Calcula $u_{xx}+u_{yy}$. Se não der $0$, **não existe** conjugado e acabou.
2. Integra $u_x$ em ordem a $y$: $v=\int u_x\,dy+g(x)$. A «constante» é uma função de $x$, porque desaparece ao derivar em $y$.
3. Deriva esse $v$ em ordem a $x$ e iguala a $-u_y$. Daí sai $g'(x)$.
4. Primitiva $g'$ e junta $c\in\mathbb R$.
:::

:::ex Conjugado de $u=x^3-3xy^2$
>>> É harmónica?
$u_{xx}=6x$ e $u_{yy}=-6x$. A soma é $0$. Existe.
>>> Integrar em $y$
$u_x=3x^2-3y^2$, logo $v=3x^2y-y^3+g(x)$.
>>> Descobrir $g$
$v_x=6xy+g'(x)$ tem de ser $-u_y=6xy$. Logo $g'(x)=0$.
>>> resposta
$v=3x^2y-y^3+c$, com $c\in\mathbb R$. Confirmação: $u+iv=z^3+ic$.
:::
:::ex Conjugado de $u=xy$
>>> É harmónica?
$u_{xx}=0$ e $u_{yy}=0$. Sim.
>>> Integrar em $y$
$u_x=y$, logo $v=\frac{y^2}2+g(x)$.
>>> Descobrir $g$
$v_x=g'(x)$ tem de ser $-u_y=-x$. Logo $g(x)=-\frac{x^2}2+c$.
>>> resposta
$v=\frac{y^2-x^2}2+c$
:::
:::ex Conjugado de $u=e^x\cos y$
>>> É harmónica?
$u_{xx}=e^x\cos y$ e $u_{yy}=-e^x\cos y$. Sim.
>>> Integrar e comparar
$v=\int e^x\cos y\,dy=e^x\sin y+g(x)$. Depois $v_x=e^x\sin y+g'$ e $-u_y=e^x\sin y$, logo $g'=0$.
>>> resposta
$v=e^x\sin y+c$. Faz sentido: $u+iv=e^z+ic$.
:::
:::quiz
Existe harmónico conjugado de $u=x^2+y^2$?
- Sim, $v=2xy$
* Não
> $u_{xx}+u_{yy}=2+2=4\neq0$. Não é harmónica.
:::
:::cuidado Não te esqueças do $c$
«O» harmónico conjugado é uma família: qualquer constante real serve. E mostra sempre a verificação $u_{xx}+u_{yy}=0$. No modelo 2026-27 a pergunta diz «se existir», e é essa conta que responde.
:::
