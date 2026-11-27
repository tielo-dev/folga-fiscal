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
    <div className="min-h-[100svh] bg-ink text-paper">
      <div className="mx-auto w-full max-w-6xl px-5 py-16 md:px-8 md:py-20">
        <div className="folga-rise max-w-2xl">
          <h1 className="font-heading text-4xl tracking-tight md:text-6xl">
            Planos da Folga Fiscal
          </h1>
          <p className="mt-5 text-paper/65 md:text-lg">
            Comece grátis na janela crítica da reforma. Escalone para Pro quando
            precisar de PDF, anos longos ou multi-cliente.
          </p>
        </div>

        <div className="folga-rise folga-rise-delay-1 mt-14 grid gap-4 lg:grid-cols-3">
          {PLANS.map((plan) => (
            <article
              key={plan.name}
              className={[
                "flex flex-col p-6 ring-1",
                plan.highlight
                  ? "bg-signal text-ink ring-signal"
                  : "bg-paper/5 text-paper ring-paper/15",
              ].join(" ")}
            >
              <div className="flex items-baseline justify-between gap-3">
                <h2 className="font-heading text-2xl">{plan.name}</h2>
                {plan.highlight && (
                  <span className="bg-ink px-2 py-1 font-mono text-[10px] tracking-wider text-paper uppercase">
                    foco
                  </span>
                )}
              </div>
              <p
                className={[
                  "mt-3 text-sm",
                  plan.highlight ? "text-ink/70" : "text-paper/55",
                ].join(" ")}
              >
                {plan.blurb}
              </p>
              <p className="mt-8 flex items-end gap-1">
                <span className="font-heading text-4xl">{plan.price}</span>
                <span
                  className={[
                    "pb-1 text-sm",
                    plan.highlight ? "text-ink/55" : "text-paper/45",
                  ].join(" ")}
                >
                  {plan.period}
                </span>
              </p>
              <ul className="mt-6 flex-1 space-y-2.5 text-sm">
                {plan.features.map((f) => (
                  <li key={f} className="flex gap-2">
                    <span aria-hidden>—</span>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <Button
                className={[
                  "mt-8 w-full btn-step",
                  plan.highlight
                    ? "bg-ink text-paper hover:bg-ink/90"
                    : "bg-paper text-ink hover:bg-paper/90",
                ].join(" ")}
                nativeButton={false}
                render={<Link href={plan.href} />}
              >
                {plan.cta}
              </Button>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
