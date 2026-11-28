import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-border/80 bg-white">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-5 py-12 md:flex-row md:items-end md:justify-between md:px-8">
        <div>
          <p className="font-heading text-xl font-semibold text-ink">
            Folga Fiscal
          </p>
          <p className="mt-2 max-w-md text-sm text-muted-foreground">
            Simulação educativa da reforma tributária (IBS + CBS). Não substitui
            parecer contábil ou jurídico.
          </p>
        </div>
        <div className="flex gap-6 text-sm text-muted-foreground">
          <Link href="/precos" className="hover:text-ink">
            Preços
          </Link>
          <Link href="/#calculadora" className="hover:text-ink">
            Calculadora
          </Link>
        </div>
      </div>
    </footer>
  );
}
