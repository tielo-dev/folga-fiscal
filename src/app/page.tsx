import Link from "next/link";
import { Calculator } from "@/components/calculator";
import { HeroPlayer } from "@/components/hero-player";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-5 md:px-8">
      {/* Hero — one screen, brand first, Remotion visual */}
      <section className="relative grid items-center gap-8 py-10 lg:min-h-[calc(100svh-5.5rem)] lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 lg:py-8">
        <div className="folga-rise relative max-w-xl">
          <p className="font-heading text-[clamp(2.5rem,7vw,4.75rem)] leading-[0.92] tracking-tight text-ink">
            Folga Fiscal
          </p>
          <h1 className="mt-5 max-w-md text-lg leading-snug text-ink/85 md:text-xl">
            Veja quanto de caixa sobra — ou some — com a reforma.
          </h1>
          <p className="mt-3 max-w-md text-sm text-muted-foreground md:text-base">
            Simule IBS, CBS e o efeito no giro. Resposta em reais, sem planilha
            frágil.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button
              size="lg"
              className="btn-step h-11 px-5"
              nativeButton={false}
              render={<Link href="/#calculadora" />}
            >
              Abrir calculadora
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="btn-step h-11 px-5"
              nativeButton={false}
              render={<Link href="/precos" />}
            >
              Ver planos
            </Button>
          </div>
        </div>

        <div className="folga-rise folga-rise-delay-1 w-full self-center">
          <HeroPlayer />
        </div>
      </section>

      {/* Product UI — calculator as the real thing */}
      <section className="scroll-mt-8 border-t border-border/80 pt-16 md:pt-20">
        <div className="mb-8 max-w-xl">
          <h2 className="font-heading text-3xl tracking-tight text-ink md:text-4xl">
            A conta que o sócio quer ouvir
          </h2>
          <p className="mt-3 text-muted-foreground">
            Compare a carga de hoje com IBS + CBS no ano que você escolher.
          </p>
        </div>
        <div className="overflow-hidden rounded-[1.25rem] bg-paper p-1 ring-1 ring-border/80 md:p-2">
          <div className="rounded-[1rem] bg-background/80 p-4 md:p-6">
            <Calculator />
          </div>
        </div>
      </section>

      {/* Dealt moment — type-led cash fact */}
      <section className="mt-24 grid min-h-[70vh] items-center gap-10 border-t border-border/80 py-20 md:grid-cols-[1fr_1fr]">
        <div>
          <h2 className="font-heading text-4xl leading-none tracking-tight text-ink md:text-5xl">
            O split corta a folga
            <span className="text-signal"> antes</span> da guia.
          </h2>
          <p className="mt-5 max-w-md text-muted-foreground">
            A reforma não muda só a alíquota. Muda quando o dinheiro deixa de
            ser seu. A Folga Fiscal mostra os dois efeitos juntos.
          </p>
        </div>
        <div className="font-heading text-[clamp(3.5rem,10vw,7rem)] leading-none tracking-tight text-ink">
          −R$ 26 mil
          <p className="mt-4 font-sans text-base font-normal text-muted-foreground">
            Exemplo ilustrativo de folga mensal perdida no cenário do hero —
            rode a calculadora com os seus números.
          </p>
        </div>
      </section>

      <section className="mb-8 border-t border-border/80 py-16">
        <h2 className="font-heading text-3xl text-ink md:text-4xl">
          Para quem decide preço e regime
        </h2>
        <p className="mt-4 max-w-lg text-muted-foreground">
          Dono de PME e contador usam a Folga Fiscal para traduzir a reforma em
          reais — e escolher o próximo passo com o caixa à vista.
        </p>
        <ul className="mt-8 grid gap-4 text-sm md:grid-cols-3">
          {[
            "Carga atual vs IBS + CBS, lado a lado",
            "2026–2027 livres; Pro até 2033 com PDF",
            "Linguagem de caixa, não de jargão normativo",
          ].map((item) => (
            <li key={item} className="border-l-2 border-signal pl-4 text-ink/90">
              {item}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
