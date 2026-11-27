import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="mx-auto mt-20 w-full max-w-6xl border-t border-border/70 px-5 py-10 md:px-8">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-heading text-xl text-ink">Folga Fiscal</p>
          <p className="mt-2 max-w-md text-sm text-muted-foreground">
            Simulação educativa da reforma tributária (IBS + CBS). Não substitui
            parecer contábil ou jurídico.
          </p>
        </div>
        <div className="flex gap-5 text-sm text-muted-foreground">
          <Link href="/precos" className="hover:text-foreground">
            Preços
          </Link>
          <Link href="/#calculadora" className="hover:text-foreground">
            Calculadora
          </Link>
        </div>
      </div>
    </footer>
  );
}
