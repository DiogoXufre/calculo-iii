# Cálculo III do zero

App de estudo de Cálculo Diferencial e Integral III, em português: análise complexa, equações diferenciais e séries de Fourier.
Tem 14 lições com visuais interativos e 3D, exames resolvidos passo a passo, um exame de treino e um formulário.
Funciona no telemóvel e no computador e, depois da primeira visita, sem internet.

## Alterar

O conteúdo está em `fonte/conteudo/`. O `index.html` é gerado, por isso não se edita à mão:

```
cd fonte
npm install
npm run build
```

`fonte/verificar_contas.py` confirma as contas dos exercícios (precisa de `sympy`).
