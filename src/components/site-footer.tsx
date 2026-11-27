import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-ink/10 bg-ink text-paper">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-5 py-12 md:flex-row md:items-end md:justify-between md:px-8">
        <div>
          <p className="font-heading text-2xl tracking-tight">Folga Fiscal</p>
          <p className="mt-3 max-w-md text-sm text-paper/60">
            Simulação educativa da reforma tributária (IBS + CBS). Não substitui
            parecer contábil ou jurídico.
          </p>
        </div>
        <div className="flex gap-6 text-sm text-paper/55">
          <Link href="/precos" className="hover:text-paper">
            Preços
          </Link>
          <Link href="/#calculadora" className="hover:text-paper">
            Calculadora
          </Link>
        </div>
      </div>
    </footer>
  );
}
