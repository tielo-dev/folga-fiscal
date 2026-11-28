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
    <div className="bg-chalk">
      <div className="mx-auto w-full max-w-6xl px-5 py-16 md:px-8 md:py-20">
        <div className="ff-enter max-w-2xl">
          <h1 className="font-heading text-4xl font-bold tracking-tight text-ink md:text-5xl">
            Planos da Folga Fiscal
          </h1>
          <p className="mt-4 text-muted-foreground md:text-lg">
            Comece grátis na janela crítica da reforma. Escalone para Pro quando
            precisar de PDF, anos longos ou multi-cliente.
          </p>
        </div>

        <div className="ff-enter ff-enter-delay mt-12 divide-y divide-border overflow-hidden bg-white ring-1 ring-border/70">
          {PLANS.map((plan) => (
            <article
              key={plan.name}
              className={[
                "grid gap-6 p-6 md:grid-cols-[1fr_auto] md:items-center md:gap-10 md:p-8",
                plan.highlight ? "bg-indigo text-white" : "bg-white text-ink",
              ].join(" ")}
            >
              <div>
                <div className="flex flex-wrap items-baseline gap-3">
                  <h2 className="font-heading text-2xl font-semibold">
                    {plan.name}
                  </h2>
                  {plan.highlight && (
                    <span className="bg-white/15 px-2 py-0.5 text-xs text-white">
                      recomendado
                    </span>
                  )}
                </div>
                <p
                  className={[
                    "mt-2 max-w-xl text-sm",
                    plan.highlight ? "text-white/75" : "text-muted-foreground",
                  ].join(" ")}
                >
                  {plan.blurb}
                </p>
                <ul
                  className={[
                    "mt-4 flex flex-wrap gap-x-5 gap-y-1 text-sm",
                    plan.highlight ? "text-white/85" : "text-muted-foreground",
                  ].join(" ")}
                >
                  {plan.features.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-col items-start gap-4 md:items-end">
                <p className="flex items-end gap-1">
                  <span className="font-heading text-4xl font-bold">
                    {plan.price}
                  </span>
                  <span
                    className={[
                      "pb-1 text-sm",
                      plan.highlight ? "text-white/60" : "text-muted-foreground",
                    ].join(" ")}
                  >
                    {plan.period}
                  </span>
                </p>
                <Button
                  className={[
                    "ff-btn min-w-[10rem]",
                    plan.highlight
                      ? "bg-white text-indigo hover:bg-white/90"
                      : "bg-indigo text-white hover:bg-indigo/90",
                  ].join(" ")}
                  nativeButton={false}
                  render={<Link href={plan.href} />}
                >
                  {plan.cta}
                </Button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
