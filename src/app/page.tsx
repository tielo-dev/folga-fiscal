import Link from "next/link";
import { Calculator } from "@/components/calculator";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  return (
    <>
      {/* Hero — full-bleed HyperFrames film + brand */}
      <section className="relative min-h-[100svh] overflow-hidden bg-ink text-paper">
        <div className="absolute inset-0">
          <video
            className="h-full w-full object-cover opacity-90"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster="/folga-waterline-poster.jpg"
            aria-hidden
          >
            <source src="/folga-waterline.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/80 to-ink/25" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/40" />
        </div>

        <div className="relative mx-auto flex min-h-[100svh] w-full max-w-6xl flex-col justify-end px-5 pb-16 pt-28 md:px-8 md:pb-20">
          <div className="folga-hero-enter max-w-xl">
            <p className="font-heading text-[clamp(3rem,9vw,6.5rem)] leading-[0.9] tracking-tight">
              Folga Fiscal
            </p>
            <h1 className="mt-6 max-w-md text-lg leading-snug text-paper/85 md:text-xl">
              Veja quanto de caixa sobra — ou some — com a reforma.
            </h1>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button
                size="lg"
                className="btn-step h-12 bg-signal px-6 text-ink hover:bg-signal/90"
                nativeButton={false}
                render={<Link href="/#calculadora" />}
              >
                Abrir calculadora
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="btn-step h-12 border-paper/25 bg-transparent px-6 text-paper hover:bg-paper/10 hover:text-paper"
                nativeButton={false}
                render={<Link href="/precos" />}
              >
                Ver planos
              </Button>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto w-full max-w-6xl px-5 md:px-8">
        {/* Product UI */}
        <section className="scroll-mt-8 py-16 md:py-24" id="produto">
          <div className="mb-10 max-w-xl">
            <p className="font-mono text-xs tracking-[0.18em] text-muted-foreground uppercase">
              O produto
            </p>
            <h2 className="font-heading mt-3 text-3xl tracking-tight text-ink md:text-5xl">
              A conta que o sócio quer ouvir
            </h2>
            <p className="mt-4 text-muted-foreground md:text-lg">
              Compare a carga de hoje com IBS + CBS no ano que você escolher.
            </p>
          </div>
          <div className="ring-1 ring-ink/10 bg-paper/90 p-4 md:p-6">
            <Calculator />
          </div>
        </section>

        {/* Type moment */}
        <section className="grid min-h-[80svh] items-center gap-10 border-y border-ink/10 py-20 md:grid-cols-[1.1fr_0.9fr]">
          <div>
            <h2 className="font-heading text-4xl leading-[0.95] tracking-tight text-ink md:text-6xl">
              O split corta a folga{" "}
              <span className="text-drain">antes</span> da guia.
            </h2>
            <p className="mt-6 max-w-md text-muted-foreground md:text-lg">
              A reforma não muda só a alíquota. Muda quando o dinheiro deixa de
              ser seu. A Folga Fiscal mostra os dois efeitos juntos.
            </p>
          </div>
          <div className="font-heading text-[clamp(3.5rem,11vw,7.5rem)] leading-none tracking-tight text-ink">
            −R$ 26 mil
            <p className="mt-5 font-sans text-base font-normal text-muted-foreground">
              Exemplo do filme HyperFrames no hero — rode a calculadora com os
              seus números.
            </p>
          </div>
        </section>

        <section className="py-16 md:py-24">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
            <div>
              <h2 className="font-heading text-3xl text-ink md:text-4xl">
                Para quem decide preço e regime
              </h2>
              <p className="mt-4 max-w-md text-muted-foreground">
                Dono de PME e contador usam a Folga Fiscal para traduzir a
                reforma em reais.
              </p>
            </div>
            <ul className="grid gap-5 text-base md:grid-cols-3">
              {[
                "Carga atual vs IBS + CBS, lado a lado",
                "2026–2027 livres; Pro até 2033 com PDF",
                "Linguagem de caixa, não de jargão normativo",
              ].map((item) => (
                <li
                  key={item}
                  className="border-l-2 border-signal pl-4 text-ink/90"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>

        </section>
      </div>
    </>
  );
}
