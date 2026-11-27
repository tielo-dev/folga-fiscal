import Link from "next/link";
import { Calculator } from "@/components/calculator";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-5 md:px-8">
      <section className="relative overflow-hidden pb-14 pt-6 md:pb-20 md:pt-10">
        <div
          aria-hidden
          className="folga-glow pointer-events-none absolute -right-16 top-8 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(31,111,91,0.28),transparent_70%)] md:h-96 md:w-96"
        />
        <div className="folga-rise relative max-w-3xl">
          <p className="font-heading text-5xl leading-[0.95] tracking-tight text-ink sm:text-6xl md:text-7xl">
            Folga Fiscal
          </p>
          <h1 className="mt-5 max-w-2xl text-xl leading-snug text-ink/90 md:text-2xl">
            Veja quanto de caixa sobra — ou some — com a reforma.
          </h1>
          <p className="mt-4 max-w-xl text-base text-muted-foreground md:text-lg">
            Simule IBS, CBS e o efeito no giro em minutos. Sem planilha frágil
            e sem jargão que atrasa a decisão.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button
              size="lg"
              className="h-11 px-5"
              nativeButton={false}
              render={<Link href="/#calculadora" />}
            >
              Abrir calculadora
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="h-11 px-5"
              nativeButton={false}
              render={<Link href="/precos" />}
            >
              Ver planos
            </Button>
          </div>
        </div>

        <div
          aria-hidden
          className="folga-rise folga-rise-delay-2 relative mt-12 h-40 overflow-hidden rounded-2xl md:h-52"
        >
          <div className="absolute inset-0 bg-[linear-gradient(135deg,#0b1f1a_0%,#145c4a_45%,#3a8f72_100%)]" />
          <div className="absolute inset-0 opacity-40 [background-image:repeating-linear-gradient(-18deg,transparent,transparent_18px,rgba(255,255,255,0.06)_18px,rgba(255,255,255,0.06)_19px)]" />
          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 px-5 pb-5 md:px-8 md:pb-7">
            <p className="max-w-xs text-sm text-white/80 md:text-base">
              Folga de caixa na transição · PIS, COFINS, ICMS e ISS → CBS + IBS
            </p>
            <div className="hidden items-end gap-2 sm:flex">
              {[28, 44, 36, 58, 72, 64, 88].map((h, i) => (
                <span
                  key={i}
                  className="folga-rise w-3 rounded-sm bg-[#9fd9c4]/80 md:w-4"
                  style={{
                    height: `${h}px`,
                    animationDelay: `${0.15 + i * 0.06}s`,
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="folga-rise folga-rise-delay-1">
        <Calculator />
      </div>

      <section className="mt-20 grid gap-10 md:grid-cols-[1.1fr_0.9fr] md:items-center">
        <div>
          <h2 className="font-heading text-3xl text-ink md:text-4xl">
            Feito para quem precisa responder rápido.
          </h2>
          <p className="mt-4 max-w-lg text-muted-foreground">
            Dono de PME e contador usam a Folga Fiscal para traduzir a reforma em reais
            — e decidir se o próximo passo é ajustar preço, regime ou só
            acompanhar a transição.
          </p>
        </div>
        <ul className="space-y-4 text-sm">
          {[
            "Comparação lado a lado: carga atual vs IBS + CBS",
            "Anos de transição com freemium claro (2026–2027 livres)",
            "Upsell Pro no PDF e nos cenários longos — sem paywall na conta básica",
          ].map((item) => (
            <li
              key={item}
              className="rounded-xl bg-paper/70 px-4 py-3 ring-1 ring-border/70"
            >
              {item}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
