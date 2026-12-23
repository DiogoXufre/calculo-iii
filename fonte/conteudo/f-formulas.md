Tudo o que convém saber de cor, por ordem das questões. Lê-o na véspera e outra vez à porta do exame.

## I.1 Regiões
- $\lvert z-a\rvert$ é a distância a $a$. Setor: vértice na origem.
- «e» é interseção, «ou» é união. $<$ tracejado, $\le$ cheio.

## I.2 Funções elementares
$$e^{x+iy}=e^x(\cos y+i\sin y)$$
$$\ln z=\ln\lvert z\rvert+i\arg z,\quad\arg z\in\left]-\pi,\pi\right]$$
$$z^w=e^{w\ln z}\qquad \tfrac1i=-i\qquad\overline{e^w}=e^{\bar w}$$
$$\sin z=\tfrac{e^{iz}-e^{-iz}}{2i}\qquad\cos z=\tfrac{e^{iz}+e^{-iz}}2$$

## I.3 Derivada
$$u_x=v_y\quad\text{e}\quad u_y=-v_x\qquad f'=u_x+iv_x$$

## I.4 Integrais e resíduos
$$\int_Cf\,dz=2\pi i\sum_{\text{dentro}}\operatorname{Res}$$
$$\text{simples: }\big[(z-a)f\big]_{z=a}\qquad\text{duplo: }\big[(z-a)^2f\big]'_{z=a}$$
$$\int_C\tfrac{g}{z-a}dz=2\pi i\,g(a)\qquad\int_C\tfrac{g}{(z-a)^2}dz=2\pi i\,g'(a)$$

## I.5 Séries
$$\tfrac1{1-q}=1+q+q^2+\cdots\qquad\tfrac1{1+q}=1-q+q^2-\cdots$$
$$\ln(1+w)=w-\tfrac{w^2}2+\tfrac{w^3}3-\cdots$$
$$e^w=1+w+\tfrac{w^2}2+\cdots\qquad\sin w=w-\tfrac{w^3}6+\cdots$$
O resíduo é o coeficiente de $\frac1{z-a}$.

## I.6 Harmónicas e impróprios
$$u_{xx}+u_{yy}=0\qquad v_y=u_x\qquad v_x=-u_y$$
$$\int_{-\infty}^{+\infty}\tfrac PQ\,dx=2\pi i\sum_{\operatorname{Im}z>0}\operatorname{Res}\qquad\int_{-\infty}^{+\infty}\tfrac{dx}{x^2+a^2}=\tfrac\pi a$$

## II.1 Autónomas
- Equilíbrio: $F(x^*)=0$. Estável se $F'(x^*)<0$, instável se $F'(x^*)>0$.
- Soluções diferentes nunca se cruzam (unicidade, $F$ de classe $C^1$).

## II.2 Primeira ordem
$$x'=g(t)\,x(1-x)\ \Rightarrow\ x=\tfrac1{1+Ae^{-G(t)}}\ \text{ e }\ x=0$$
$$x'+a(t)x=b(t)\ \Rightarrow\ (\mu x)'=\mu b,\quad\mu=e^{\int a}$$

## II.3 Sistemas
$$\det(A-\lambda I)=0\qquad x=c_1e^{\lambda_1t}v_1+c_2e^{\lambda_2t}v_2$$
$$\lambda\text{ duplo: }e^{\lambda t}v\ \text{ e }\ e^{\lambda t}(tv+u),\quad(A-\lambda I)u=v$$
$$x'=Ax+g:\quad\Phi c'=g$$

## II.4 Segunda ordem
$$r^2+br+c=0$$
$$c_1e^{r_1t}+c_2e^{r_2t}\qquad(c_1+c_2t)e^{rt}\qquad e^{\alpha t}(c_1\cos\beta t+c_2\sin\beta t)$$
$$\begin{cases}c_1'x_1+c_2'x_2=0\\c_1'x_1'+c_2'x_2'=g\end{cases}$$
$$\int te^{at}dt=\left(\tfrac ta-\tfrac1{a^2}\right)e^{at}$$
Coincidência com a homogénea: multiplica a proposta por $t$.

## II.5 Fourier em $[0,1]$
$$f=\tfrac{a_0}2+\sum a_n\cos(n\pi x)\qquad a_n=2\int_0^1f\cos(n\pi x)dx$$
$$\sin(n\pi)=0\qquad\cos(n\pi)=(-1)^n$$
