Nos números reais, $x^2=-1$ não tem solução. Inventa-se um número novo, $i$, que cumpre

$$i^2=-1$$

e tudo o resto se faz com as regras de sempre. Um **número complexo** escreve-se $z=x+iy$. O $x$ é a parte real ($\operatorname{Re}z$) e o $y$ é a parte imaginária ($\operatorname{Im}z$).

## Um complexo é um ponto do plano

A melhor maneira de pensar em $z=x+iy$ é como o ponto $(x,y)$. Há duas maneiras de dizer onde ele está:

- **Cartesiana:** quanto ando para o lado ($x$) e quanto subo ($y$).
- **Polar:** a que distância estou da origem ($\lvert z\rvert$) e em que direção ($\arg z$).

@viz complexo

:::def Módulo, argumento e conjugado
- **Módulo:** $\lvert z\rvert=\sqrt{x^2+y^2}$, a distância à origem.
- **Argumento:** $\arg z$, o ângulo com o semieixo real positivo. Usamos o **valor principal**, em $\left]-\pi,\pi\right]$: positivo acima do eixo real, negativo abaixo. O $0$ não tem argumento.
- **Conjugado:** $\bar z=x-iy$, o reflexo no eixo real.
:::

:::cuidado O ângulo no 2.º e 3.º quadrantes
$\arctan\frac yx$ só acerta quando $x>0$. Para $z=-1+i$ a calculadora dá $-\frac\pi4$, mas o ponto está no 2.º quadrante e o ângulo é $\frac{3\pi}4$. Desenha sempre o ponto antes de escrever o argumento.
:::

## Contas

- **Somar:** parte real com parte real, imaginária com imaginária.
- **Multiplicar:** distribui e troca $i^2$ por $-1$. Exemplo: $(1+2i)(3-i)=3-i+6i-2i^2=5+5i$.
- **Dividir:** multiplica em cima e em baixo pelo conjugado do denominador.

$$\frac{1}{1+i}=\frac{1-i}{(1+i)(1-i)}=\frac{1-i}{2}$$

:::ideia Decora isto: $\frac1i=-i$
Porque $i\cdot(-i)=-i^2=1$. Vai aparecer em quase todos os resíduos.
:::

## Fórmula de Euler

$$e^{i\theta}=\cos\theta+i\sin\theta$$

$e^{i\theta}$ é o ponto da circunferência de raio 1 que está no ângulo $\theta$. Por isso qualquer complexo se escreve

$$z=\lvert z\rvert\,e^{i\arg z}$$

Lê-se: «anda $\lvert z\rvert$ na direção $\arg z$».

## Multiplicar é rodar e esticar

Com a forma polar, o produto fica transparente:

$$r_1e^{i\theta_1}\cdot r_2e^{i\theta_2}=r_1r_2\,e^{i(\theta_1+\theta_2)}$$

Os módulos multiplicam-se e os ângulos somam-se. Multiplicar por $i$ é só rodar 90°.

@viz multiplicar

:::ex Escreve $-1+i$ na forma polar
>>> Módulo
$\sqrt{(-1)^2+1^2}=\sqrt2$.
>>> Argumento
O ponto está um para a esquerda e um para cima: 2.º quadrante, a 135°. Logo $\arg=\frac{3\pi}4$.
>>> resposta
$-1+i=\sqrt2\,e^{i3\pi/4}$
:::
:::ex Calcula $\dfrac{1+i}{1-i}$
>>> Conjugado do denominador
Multiplica em cima e em baixo por $1+i$. Em baixo fica $1^2+1^2=2$.
>>> Numerador
$(1+i)^2=1+2i+i^2=2i$.
>>> resposta
$\frac{2i}2=i$
:::

## Circunferências

$\lvert z-a\rvert$ é a **distância de $z$ a $a$**. Por isso $\lvert z-a\rvert=r$ é a circunferência de centro $a$ e raio $r$. O professor chama-lhe $C_r(a)$ e percorre-a no sentido contrário ao dos ponteiros do relógio.

:::quiz
Onde está o centro de $\lvert z+2i\rvert=3$?
- Em $2i$
* Em $-2i$
- Na origem
> $z+2i=z-(-2i)$. O centro é o que se subtrai a $z$.
:::
:::quiz
Qual é o argumento principal de $-i$?
- $\frac{3\pi}2$
* $-\frac\pi2$
- $\pi$
> $\frac{3\pi}2$ aponta para o mesmo sítio, mas está fora de $\left]-\pi,\pi\right]$.
:::
