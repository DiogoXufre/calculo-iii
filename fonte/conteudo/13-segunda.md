A questão II.4 é a que vale mais: **3 valores**. Tem sempre três partes: a homogénea, os coeficientes indeterminados e um segundo pedido (variação das constantes ou condição inicial).

## Homogénea: $x''+bx'+cx=0$

Procura-se uma função que seja parecida com as suas derivadas. A exponencial $e^{rt}$ serve: derivar só a multiplica por $r$. Substituindo, sobra a **equação característica**

$$r^2+br+c=0$$

| raízes | solução geral |
| reais $r_1\ne r_2$ | $c_1e^{r_1t}+c_2e^{r_2t}$ |
| dupla $r$ | $(c_1+c_2t)e^{rt}$ |
| $\alpha\pm i\beta$ | $e^{\alpha t}(c_1\cos\beta t+c_2\sin\beta t)$ |

Pensa numa mola: $b$ é o atrito e $c$ a rigidez. Mexe nos dois e vê as raízes mudarem no plano complexo ao mesmo tempo que o movimento.

@viz mola

:::ex Resolve $x''-5x'+6x=0$ com $x(0)=1$ e $x'(0)=0$
>>> Característica
$r^2-5r+6=(r-2)(r-3)$: $r=2$ e $r=3$.
>>> Geral
$x=c_1e^{2t}+c_2e^{3t}$ e $x'=2c_1e^{2t}+3c_2e^{3t}$.
>>> Condições
$c_1+c_2=1$ e $2c_1+3c_2=0$. Daí $c_2=-2$ e $c_1=3$.
>>> resposta
$x(t)=3e^{2t}-2e^{3t}$
:::
:::ex Resolve $x''+4x'+4x=0$ e $x''+2x'+5x=0$
>>> Primeira
$(r+2)^2=0$: raiz dupla $-2$. $x=(c_1+c_2t)e^{-2t}$.
>>> Segunda
$r=\frac{-2\pm\sqrt{4-20}}2=-1\pm2i$.
>>> resposta
$x=(c_1+c_2t)e^{-2t}$ e $x=e^{-t}(c_1\cos2t+c_2\sin2t)$.
:::

## Completa: $x''+bx'+cx=g(t)$

$$\text{solução geral}=\underbrace{x_h}_{\text{homogénea}}+\underbrace{x_p}_{\text{uma particular}}$$

Só falta descobrir **uma** solução particular. Há dois métodos e o enunciado diz qual tens de usar.

## Método 1: coeficientes indeterminados

Propões para $x_p$ uma função da mesma família de $g$, com letras por descobrir, e substituis.

| $g(t)$ | proposta $x_p$ |
| $t$ | $At+B$ |
| $t^2$ | $At^2+Bt+C$ |
| $e^{at}$ | $Ae^{at}$ |
| $t\,e^{at}$ | $(At+B)e^{at}$ |
| $\cos bt$ ou $\sin bt$ | $A\cos bt+B\sin bt$ |
| $t\cos bt$ | $(At+B)\cos bt+(Ct+D)\sin bt$ |

:::cuidado Regra da coincidência
Resolve **sempre** a homogénea primeiro. Se algum termo da proposta já é solução da homogénea, multiplica a proposta toda por $t$. Se ainda coincidir, por $t$ outra vez. Saiu na 1.ª fase.
:::

:::receita Coeficientes indeterminados
1. Resolve a homogénea.
2. Escreve a proposta pela tabela e verifica a coincidência.
3. Deriva duas vezes e arruma por tipo de termo.
4. Substitui e iguala os coeficientes de cada tipo ($t$, $1$, $\cos$, $\sin$…).
5. Resolve o sistema e escreve $x=x_h+x_p$.
:::

:::ex Resolve $x''+3x'+2x=10\cos t$
>>> Homogénea
$r^2+3r+2=(r+1)(r+2)$: $x_h=c_1e^{-t}+c_2e^{-2t}$. Não há coincidência com $\cos t$ nem $\sin t$.
>>> Proposta e derivadas
$x_p=A\cos t+B\sin t$
$x_p'=B\cos t-A\sin t$
$x_p''=-A\cos t-B\sin t$
>>> Igualar
$\cos t$: $-A+3B+2A=10$, isto é, $A+3B=10$.
$\sin t$: $-B-3A+2B=0$, isto é, $B=3A$.
>>> resposta
$A=1$, $B=3$: $x(t)=c_1e^{-t}+c_2e^{-2t}+\cos t+3\sin t$.
:::
:::ex Coincidência: resolve $x''-5x'+6x=e^{2t}$
>>> Homogénea
$x_h=c_1e^{2t}+c_2e^{3t}$. A proposta $Ae^{2t}$ **já é** solução da homogénea.
>>> Multiplicar por $t$
$x_p=Ate^{2t}$, $x_p'=A(2t+1)e^{2t}$, $x_p''=A(4t+4)e^{2t}$.
>>> Substituir
$A\,(4t+4-10t-5+6t)\,e^{2t}=-A\,e^{2t}$. Tem de ser $e^{2t}$, logo $A=-1$. Os termos em $t$ cancelaram-se, que é o sinal de que está certo.
>>> resposta
$x(t)=c_1e^{2t}+c_2e^{3t}-t\,e^{2t}$
:::

:::ideia Atalho para $g=p(t)e^{at}$
Escreve $x_p=q(t)e^{at}$. Em $x''+bx'+cx$, os cálculos reduzem-se a
$$q''+(2a+b)\,q'+(a^2+ab+c)\,q=p$$
Se $a$ é raiz da característica, o coeficiente de $q$ é zero. É por isso que é preciso subir um grau.
:::

## Método 2: variação das constantes

Funciona para qualquer $g$. Deixas $c_1$ e $c_2$ serem funções de $t$ e resolves

$$\begin{cases}c_1'x_1+c_2'x_2=0\\c_1'x_1'+c_2'x_2'=g(t)\end{cases}$$

onde $x_1$ e $x_2$ são as duas soluções da homogénea. O coeficiente de $x''$ tem de ser 1.

:::porque De onde vem o sistema?
É o mesmo $\Phi c'=g$ da lição de sistemas. Com $x_1=x$ e $x_2=x'$, a EDO de 2.ª ordem é um sistema, e o vetor independente é $(0,g)$.
:::

:::receita Variação das constantes (2.ª ordem)
1. Resolve a homogénea e identifica $x_1$ e $x_2$.
2. Monta o sistema das duas equações.
3. Soma ou subtrai para isolar $c_1'$ e $c_2'$.
4. Primitiva cada uma. Usa $\int te^{at}dt=\left(\frac ta-\frac1{a^2}\right)e^{at}$.
5. Substitui em $x=c_1(t)x_1+c_2(t)x_2$. As exponenciais da parte particular cancelam.
:::

:::ex Resolve $x''+x'-2x=t$ por variação das constantes
>>> Homogénea
$r^2+r-2=(r-1)(r+2)$: $x_1=e^t$ e $x_2=e^{-2t}$.
>>> Sistema
$$\begin{cases}c_1'e^t+c_2'e^{-2t}=0\\c_1'e^t-2c_2'e^{-2t}=t\end{cases}$$
>>> Isolar
Primeira menos segunda: $3c_2'e^{-2t}=-t$, logo $c_2'=-\frac t3e^{2t}$. Então $c_1'=\frac t3e^{-t}$.
>>> Primitivar
$c_1=-\frac{t+1}3e^{-t}+k_1$ e $c_2=-\frac13\left(\frac t2-\frac14\right)e^{2t}+k_2$.
>>> Juntar
$x_p=-\frac{t+1}3-\frac t6+\frac1{12}=-\frac t2-\frac14$
>>> resposta
$x(t)=k_1e^t+k_2e^{-2t}-\frac t2-\frac14$
:::
:::ex Resolve $x''-x=e^{2t}$ por variação das constantes
>>> Sistema
$x_1=e^t$, $x_2=e^{-t}$: $c_1'e^t+c_2'e^{-t}=0$ e $c_1'e^t-c_2'e^{-t}=e^{2t}$.
>>> Isolar e primitivar
Somando: $c_1'=\frac12e^t$, $c_1=\frac12e^t$. Subtraindo: $c_2'=-\frac12e^{3t}$, $c_2=-\frac16e^{3t}$.
>>> resposta
$x_p=\frac12e^{2t}-\frac16e^{2t}=\frac13e^{2t}$, logo $x=k_1e^t+k_2e^{-t}+\frac13e^{2t}$.
:::
:::cuidado Usa o método pedido
Quando $g(t)=t$, os coeficientes indeterminados são muito mais rápidos ($At+B$). Usa-os no rascunho para confirmar, mas na folha escreve o método que o enunciado impõe.
:::
:::quiz
$x''-x=e^{-t}$. Que proposta fazes?
- $Ae^{-t}$
* $At\,e^{-t}$
- $At^2e^{-t}$
> A homogénea é $c_1e^t+c_2e^{-t}$: há coincidência. $-1$ é raiz simples, por isso basta multiplicar uma vez por $t$.
:::
:::quiz
$x''+x'+x=\sin2t$. Que proposta fazes?
- $A\sin2t$
* $A\cos2t+B\sin2t$
- $(At+B)\sin2t$
> Derivar o seno faz aparecer o cosseno, por isso são sempre precisos os dois.
:::
