import Link from "next/link";
import { Button } from "@/components/ui/button";

export function SiteHeader() {
  return (
    <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-5 md:px-8">
      <Link href="/" className="group flex items-baseline gap-2">
        <span className="font-heading text-2xl tracking-tight text-ink md:text-3xl">
          Folga Fiscal
        </span>
        <span className="hidden text-xs tracking-[0.18em] text-muted-foreground uppercase sm:inline">
          reforma
        </span>
      </Link>
      <nav className="flex items-center gap-2 md:gap-3">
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
        <Button nativeButton={false} render={<Link href="/#calculadora" />} size="sm">
          Simular agora
        </Button>
      </nav>
    </header>
  );
}
