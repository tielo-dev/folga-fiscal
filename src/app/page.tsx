import Link from "next/link";
import { Calculator } from "@/components/calculator";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_55%_at_85%_-10%,rgba(47,91,234,0.14),transparent_55%)]" />
        <div className="relative mx-auto grid min-h-[calc(100svh-4rem)] w-full max-w-6xl items-center gap-10 px-5 py-12 md:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14 lg:py-8">
          <div className="ff-enter max-w-xl">
            <p className="font-heading text-[clamp(2.75rem,7.5vw,5.25rem)] font-bold leading-[0.95] tracking-tight text-ink">
              Folga Fiscal
            </p>
            <h1 className="mt-5 max-w-md text-lg leading-relaxed text-muted-foreground md:text-xl">
              Descubra quanto de caixa a reforma tributária tira — ou devolve —
              da sua empresa.
            </h1>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button
                size="lg"
                className="ff-btn h-12 bg-indigo px-6 text-white hover:bg-indigo/90"
                nativeButton={false}
                render={<Link href="/#calculadora" />}
              >
                Abrir calculadora
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="ff-btn h-12 border-border bg-white px-6 text-ink hover:bg-secondary"
                nativeButton={false}
                render={<Link href="/precos" />}
              >
                Ver planos
              </Button>
            </div>
          </div>

          <div className="ff-enter ff-enter-delay overflow-hidden bg-white shadow-[0_24px_80px_rgba(26,35,50,0.08)] ring-1 ring-border/60">
            <div className="aspect-video bg-chalk">
              <video
                className="h-full w-full object-cover"
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                poster="/folga-waterline-poster.jpg"
                aria-label="Comparação animada da carga de hoje com a reforma"
              >
                <source src="/folga-waterline.mp4" type="video/mp4" />
              </video>
            </div>
          </div>
        </div>
      </section>

      <section
        id="calculadora"
        className="scroll-mt-8 border-t border-border/70 bg-white"
      >
        <div className="mx-auto w-full max-w-6xl px-5 py-16 md:px-8 md:py-24">
          <div className="mb-10 max-w-2xl">
            <h2 className="font-heading text-3xl font-bold tracking-tight text-ink md:text-4xl">
              Simule com o faturamento da sua empresa
            </h2>
            <p className="mt-3 text-muted-foreground md:text-lg">
              Compare a carga atual com IBS + CBS no ano que você escolher.
            </p>
          </div>
          <Calculator />
        </div>
      </section>

      <section className="border-t border-border/70 bg-chalk">
        <div className="mx-auto grid min-h-[70svh] w-full max-w-6xl items-center gap-10 px-5 py-20 md:grid-cols-2 md:px-8">
          <h2 className="font-heading text-4xl font-bold leading-[1.05] tracking-tight text-ink md:text-5xl">
            O split muda quando o dinheiro deixa de ser seu.
          </h2>
          <div>
            <p className="text-5xl font-bold tracking-tight text-drain md:text-6xl">
              −R$ 26 mil
            </p>
            <p className="mt-4 max-w-md text-muted-foreground md:text-lg">
              Exemplo do filme no hero. Use a calculadora com os seus números
              para ver a folga real.
            </p>
          </div>
        </div>
      </section>

      <section className="border-t border-border/70 bg-white">
        <div className="mx-auto w-full max-w-6xl px-5 py-16 md:px-8 md:py-24">
          <h2 className="font-heading text-3xl font-bold text-ink md:text-4xl">
            Feito para quem decide preço e regime
          </h2>
          <ul className="mt-10 grid gap-8 md:grid-cols-3">
            {[
              {
                t: "Lado a lado",
                d: "Carga atual versus IBS + CBS, em reais.",
              },
              {
                t: "Livre e Pro",
                d: "2026–2027 grátis; Pro até 2033 com PDF.",
              },
              {
                t: "Linguagem de caixa",
                d: "Sem jargão normativo — o sócio entende.",
              },
            ].map((item) => (
              <li key={item.t} className="border-t-2 border-indigo pt-5">
                <p className="font-heading text-xl font-semibold text-ink">
                  {item.t}
                </p>
                <p className="mt-2 text-muted-foreground">{item.d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
