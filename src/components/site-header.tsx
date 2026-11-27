import Link from "next/link";
import { Button } from "@/components/ui/button";

export function SiteHeader() {
  return (
    <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-5 md:px-8">
      <Link href="/" className="font-heading text-xl tracking-tight text-ink md:text-2xl">
        Folga Fiscal
      </Link>
      <nav className="flex items-center gap-2 md:gap-4">
        <Link
          href="/#calculadora"
          className="hidden text-sm text-muted-foreground transition-colors hover:text-foreground sm:inline"
        >
          Calculadora
        </Link>
        <Link
          href="/precos"
          className="text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          Preços
        </Link>
        <Button
          nativeButton={false}
          render={<Link href="/#calculadora" />}
          size="sm"
          className="btn-step"
        >
          Simular agora
        </Button>
      </nav>
    </header>
  );
}
