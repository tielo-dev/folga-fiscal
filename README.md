# Folga Fiscal

Micro SaaS para simular o impacto da **reforma tributária brasileira** (IBS + CBS) no caixa da empresa — e quanto de folga some ou sobra na transição.

## O que faz

- Compara a carga atual (PIS, COFINS, ICMS, ISS) com o IVA dual na transição 2026–2033
- Freemium: anos 2026–2027 livres; cenários longos e PDF no plano Pro
- Página de preços com Livre / Pro / Escritório

## Como rodar

```bash
npm install
npm run dev
```

Abra [http://localhost:4317](http://localhost:4317).

## Aviso

O motor tributário é **educativo** e usa alíquotas de transição ilustrativas. Não substitui parecer contábil ou jurídico.

## Stack

Next.js, TypeScript, Tailwind CSS, shadcn/ui.
