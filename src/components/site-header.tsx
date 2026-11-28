import Link from "next/link";
import { Button } from "@/components/ui/button";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-chalk/90 backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-4 md:px-8">
        <Link
          href="/"
          className="font-heading text-lg font-semibold tracking-tight text-ink md:text-xl"
        >
          Folga Fiscal
        </Link>
        <nav className="flex items-center gap-3 md:gap-5">
          <Link
            href="/#calculadora"
            className="hidden text-sm text-muted-foreground transition-colors hover:text-ink sm:inline"
          >
            Calculadora
          </Link>
          <Link
            href="/precos"
            className="text-sm text-muted-foreground transition-colors hover:text-ink"
          >
            Preços
          </Link>
          <Button
            nativeButton={false}
            render={<Link href="/#calculadora" />}
            size="sm"
            className="ff-btn bg-indigo text-white hover:bg-indigo/90"
          >
            Simular agora
          </Button>
        </nav>
      </div>
    </header>
  );
}
