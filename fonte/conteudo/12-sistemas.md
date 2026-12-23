Questão II.3, 2 valores. Agora há duas funções, $x_1(t)$ e $x_2(t)$, e cada derivada depende das duas. Escreve-se $x'=Ax$, com $x=\begin{bmatrix}x_1\\x_2\end{bmatrix}$ e $A$ uma matriz.

## A ideia: direções que não rodam

Em geral, $Av$ aponta para outro lado. Mas há direções especiais em que $A$ só estica: $Av=\lambda v$. O $v$ é um **vetor próprio** e $\lambda$ o seu **valor próprio**. Roda $v$ até as duas setas ficarem alinhadas.

@viz proprio

Nessas direções o sistema porta-se como $x'=\lambda x$, e a solução é

$$x(t)=e^{\lambda t}v$$

Confirma-se: $(e^{\lambda t}v)'=\lambda e^{\lambda t}v=e^{\lambda t}Av=A(e^{\lambda t}v)$.

:::receita Solução geral de $x'=Ax$
1. Resolve $\det(A-\lambda I)=0$. Dá os valores próprios. Na prática, subtrai $\lambda$ na diagonal e calcula o determinante.
2. Para cada $\lambda$, resolve $(A-\lambda I)v=0$. As duas linhas dizem o mesmo, por isso uma chega. Escolhe um valor simples.
3. Junta: $x(t)=c_1e^{\lambda_1t}v_1+c_2e^{\lambda_2t}v_2$.
:::

:::ex Resolve $x'=\begin{bmatrix}1&2\\2&1\end{bmatrix}x$ com $x(0)=\begin{bmatrix}3\\1\end{bmatrix}$
>>> Valores próprios
$(1-\lambda)^2-4=0$, logo $1-\lambda=\pm2$: $\lambda=3$ e $\lambda=-1$.
>>> Vetor próprio de $3$
$-2v_1+2v_2=0$, logo $v_2=v_1$: $\begin{bmatrix}1\\1\end{bmatrix}$.
>>> Vetor próprio de $-1$
$2v_1+2v_2=0$, logo $v_2=-v_1$: $\begin{bmatrix}1\\-1\end{bmatrix}$.
>>> Condição inicial
Em $t=0$ as exponenciais valem 1: $c_1+c_2=3$ e $c_1-c_2=1$. Somando, $c_1=2$ e $c_2=1$.
>>> resposta
$$x(t)=2e^{3t}\begin{bmatrix}1\\1\end{bmatrix}+e^{-t}\begin{bmatrix}1\\-1\end{bmatrix}$$
:::

## O retrato de fases

Cada solução é um caminho no plano $(x_1,x_2)$. Toca no plano para largar uma solução. As retas são as direções próprias.

@viz retrato

| valores próprios | desenho | origem |
| um $+$ e um $-$ | sela | instável |
| os dois $-$ | nó | estável |
| os dois $+$ | nó | instável |
| $\alpha\pm i\beta$ | espiral | estável se $\alpha<0$ |

## Valor próprio duplo

Se $\lambda$ é duplo e só há uma direção própria $v$, falta uma solução. A segunda é

$$e^{\lambda t}(t\,v+u)\qquad\text{com }(A-\lambda I)u=v$$

O $u$ chama-se **vetor próprio generalizado**. Saiu no exame da 1.ª fase.

:::ex Resolve $x'=\begin{bmatrix}2&1\\0&2\end{bmatrix}x$
>>> Valores próprios
$(2-\lambda)^2=0$: $\lambda=2$, duplo.
>>> Vetor próprio
$(A-2I)v=\begin{bmatrix}v_2\\0\end{bmatrix}=0$, logo $v_2=0$: $v=\begin{bmatrix}1\\0\end{bmatrix}$. Só há esta direção.
>>> Generalizado
$(A-2I)u=v$ dá $u_2=1$. Escolhe $u_1=0$: $u=\begin{bmatrix}0\\1\end{bmatrix}$.
>>> resposta
$$x(t)=c_1e^{2t}\begin{bmatrix}1\\0\end{bmatrix}+c_2e^{2t}\begin{bmatrix}t\\1\end{bmatrix}$$
:::
:::cuidado A mesma solução duas vezes
$c_1e^{2t}v+c_2e^{2t}v$ é só uma solução com outra constante. No caso duplo a segunda precisa sempre do $t$.
:::

## Valores próprios complexos

Se $\lambda=\alpha+i\beta$, calcula um vetor próprio complexo, escreve $e^{\lambda t}v$ e separa a parte real da imaginária. São as duas soluções reais.

:::ex Resolve $x'=\begin{bmatrix}0&-1\\1&0\end{bmatrix}x$
>>> Valores próprios
$\lambda^2+1=0$: $\lambda=\pm i$. Fica com $i$.
>>> Vetor próprio
$-iv_1-v_2=0$: $v=\begin{bmatrix}1\\-i\end{bmatrix}$.
>>> Separar
$e^{it}v=\begin{bmatrix}\cos t+i\sin t\\\sin t-i\cos t\end{bmatrix}$
>>> resposta
$$x(t)=c_1\begin{bmatrix}\cos t\\\sin t\end{bmatrix}+c_2\begin{bmatrix}\sin t\\-\cos t\end{bmatrix}$$
:::

## Variação das constantes em sistemas

Para $x'=Ax+g(t)$. A ideia é pegar na solução homogénea e deixar que $c_1$ e $c_2$ passem a ser **funções** de $t$. Põe as duas soluções como colunas de uma matriz $\Phi(t)$. Tudo se reduz a

$$\Phi(t)\,c'(t)=g(t)$$

:::receita Variação das constantes (sistema)
1. Resolve $x'=Ax$ e monta $\Phi$ com as soluções nas colunas.
2. Escreve o sistema $\Phi c'=g$ e resolve em ordem a $c_1'$ e $c_2'$.
3. Primitiva (quase sempre por partes) e guarda as constantes $k_1$ e $k_2$.
4. Substitui em $x=c_1(t)\,(\text{solução 1})+c_2(t)\,(\text{solução 2})$ e simplifica.
:::

:::ex Resolve $x'=\begin{bmatrix}0&1\\1&0\end{bmatrix}x+\begin{bmatrix}t\\0\end{bmatrix}$
>>> Homogénea
$\lambda^2-1=0$. Com $\lambda=1$, $v=\begin{bmatrix}1\\1\end{bmatrix}$. Com $\lambda=-1$, $v=\begin{bmatrix}1\\-1\end{bmatrix}$.
>>> Sistema $\Phi c'=g$
$$\begin{cases}c_1'e^t+c_2'e^{-t}=t\\c_1'e^t-c_2'e^{-t}=0\end{cases}$$
Somando e subtraindo: $c_1'=\frac t2e^{-t}$ e $c_2'=\frac t2e^{t}$.
>>> Primitivar por partes
$c_1=-\frac{t+1}2e^{-t}+k_1$ e $c_2=\frac{t-1}2e^t+k_2$.
>>> Juntar
Na parte particular as exponenciais cancelam. 1.ª componente: $-\frac{t+1}2+\frac{t-1}2=-1$. 2.ª: $-\frac{t+1}2-\frac{t-1}2=-t$.
>>> resposta
$$x(t)=k_1e^t\begin{bmatrix}1\\1\end{bmatrix}+k_2e^{-t}\begin{bmatrix}1\\-1\end{bmatrix}+\begin{bmatrix}-1\\-t\end{bmatrix}$$
:::
:::ex Resolve $x'=\begin{bmatrix}1&0\\1&1\end{bmatrix}x$
>>> Valores próprios
$(1-\lambda)^2=0$: $\lambda=1$, duplo.
>>> Vetores
$(A-I)v=0$ dá $v_1=0$: $v=\begin{bmatrix}0\\1\end{bmatrix}$. $(A-I)u=v$ dá $u_1=1$: $u=\begin{bmatrix}1\\0\end{bmatrix}$.
>>> resposta
$$x(t)=c_1e^t\begin{bmatrix}0\\1\end{bmatrix}+c_2e^t\begin{bmatrix}1\\t\end{bmatrix}$$
:::
:::quiz
Valores próprios $-1$ e $-5$. O que acontece às soluções quando $t\to+\infty$?
* Vão todas para a origem
- Afastam-se
- Rodam para sempre
> $e^{-t}$ e $e^{-5t}$ tendem os dois para zero.
:::
