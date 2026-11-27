# Folga Fiscal

Micro SaaS para simular o impacto da **reforma tributária brasileira** (IBS + CBS) no caixa da empresa — e quanto de folga some ou sobra na transição 2026–2033.

## O que faz

- Compara a carga atual (PIS, COFINS, ICMS, ISS) com o IVA dual
- Hero com filme HyperFrames (HTML → MP4) da folga de caixa caindo
- Freemium: 2026–2027 livres; Pro até 2033 + PDF
- Planos Livre / Pro / Escritório

## Como rodar

```bash
npm install
npm run dev
```

Abra [http://localhost:4317](http://localhost:4317).

## Filme HyperFrames

A composição fica em `video/`. Para editar e re-renderizar:

```bash
cd video
# via skill launcher, no projeto:
# node ../.agents/skills/hyperframes/scripts/plugin-cli.mjs preview --background
# node ../.agents/skills/hyperframes/scripts/plugin-cli.mjs render --output ../public/folga-waterline.mp4
```

## Aviso

O motor tributário é **educativo** e usa alíquotas de transição ilustrativas. Não substitui parecer contábil ou jurídico.

## Stack

Next.js, TypeScript, Tailwind CSS, shadcn/ui, HyperFrames.
