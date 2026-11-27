import Link from "next/link";
import { Button } from "@/components/ui/button";

const PLANS = [
  {
    name: "Livre",
    price: "R$ 0",
    period: "para sempre",
    blurb: "Para validar o impacto em uma simulação rápida.",
    features: [
      "Simulação 2026 e 2027",
      "Comparação antigo vs IBS/CBS",
      "Sem PDF e sem histórico",
    ],
    cta: "Usar calculadora",
    href: "/#calculadora",
    highlight: false,
  },
  {
    name: "Pro",
    price: "R$ 79",
    period: "/mês",
    blurb: "Para quem precisa de cenários e relatório para o sócio ou cliente.",
    features: [
      "Cenários 2026–2033",
      "PDF com premissas",
      "Histórico de simulações",
      "Até 3 CNPJs",
    ],
    cta: "Começar Pro",
    href: "/#calculadora",
    highlight: true,
  },
  {
    name: "Escritório",
    price: "R$ 299",
    period: "/mês",
    blurb: "Para contabilidades que atendem vários clientes na reforma.",
    features: [
      "Tudo do Pro",
      "Clientes ilimitados",
      "Marca no PDF",
      "5 usuários",
    ],
    cta: "Falar sobre Escritório",
    href: "/#calculadora",
    highlight: false,
  },
];

export default function PricingPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-5 pb-16 pt-8 md:px-8">
      <div className="folga-rise max-w-2xl">
        <p className="text-xs tracking-[0.2em] text-moss uppercase">Preços</p>
        <h1 className="font-heading mt-3 text-4xl text-ink md:text-5xl">
          Planos da Folga Fiscal
        </h1>
        <p className="mt-4 text-muted-foreground">
          Comece grátis na janela crítica da reforma. Escalone para Pro quando
          precisar de PDF, anos longos ou multi-cliente.
        </p>
      </div>

      <div className="folga-rise folga-rise-delay-1 mt-12 grid gap-5 lg:grid-cols-3">
        {PLANS.map((plan) => (
          <article
            key={plan.name}
            className={[
              "flex flex-col rounded-2xl p-6 ring-1",
              plan.highlight
                ? "bg-ink text-paper ring-ink"
                : "bg-paper/80 text-ink ring-border/80",
            ].join(" ")}
          >
            <div className="flex items-baseline justify-between gap-3">
              <h2 className="font-heading text-2xl">{plan.name}</h2>
              {plan.highlight && (
                <span className="rounded-md bg-[#1f6f5b] px-2 py-1 text-xs text-[#f4faf7]">
                  foco
                </span>
              )}
            </div>
            <p
              className={[
                "mt-3 text-sm",
                plan.highlight ? "text-paper/65" : "text-muted-foreground",
              ].join(" ")}
            >
              {plan.blurb}
            </p>
            <p className="mt-6 flex items-end gap-1">
              <span className="font-heading text-4xl">{plan.price}</span>
              <span
                className={[
                  "pb-1 text-sm",
                  plan.highlight ? "text-paper/55" : "text-muted-foreground",
                ].join(" ")}
              >
                {plan.period}
              </span>
            </p>
            <ul className="mt-6 flex-1 space-y-2.5 text-sm">
              {plan.features.map((f) => (
                <li key={f} className="flex gap-2">
                  <span
                    className={
                      plan.highlight ? "text-[#9fd9c4]" : "text-moss"
                    }
                  >
                    —
                  </span>
                  <span>{f}</span>
                </li>
              ))}
            </ul>
            <Button
              className="mt-8 w-full"
              variant={plan.highlight ? "secondary" : "default"}
              nativeButton={false}
              render={<Link href={plan.href} />}
            >
              {plan.cta}
            </Button>
          </article>
        ))}
      </div>

      <section className="folga-rise folga-rise-delay-2 mt-16 max-w-3xl">
        <h2 className="font-heading text-2xl text-ink md:text-3xl">
          Outras formas de monetização (roadmap)
        </h2>
        <ul className="mt-5 space-y-3 text-sm text-muted-foreground">
          <li>
            <strong className="text-foreground">API / ERP</strong> — cobrança
            por chamada depois do product-market fit com contabilidades.
          </li>
          <li>
            <strong className="text-foreground">Parceria com contadores</strong>{" "}
            — rev share em leads de quem pede ajuda humana após a simulação.
          </li>
          <li>
            <strong className="text-foreground">White-label anual</strong> —
            pacote fechado para redes de escritórios na janela 2026–2028.
          </li>
        </ul>
      </section>
    </div>
  );
}
