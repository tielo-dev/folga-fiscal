import Link from "next/link";
import { Button } from "@/components/ui/button";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-paper/10 bg-ink/95 text-paper backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-4 md:px-8">
        <Link
          href="/"
          className="font-heading text-lg tracking-tight md:text-xl"
        >
          Folga Fiscal
        </Link>
        <nav className="flex items-center gap-2 md:gap-4">
          <Link
            href="/#calculadora"
            className="hidden text-sm text-paper/65 transition-colors hover:text-paper sm:inline"
          >
            Calculadora
          </Link>
          <Link
            href="/precos"
            className="text-sm text-paper/65 transition-colors hover:text-paper"
          >
            Preços
          </Link>
          <Button
            nativeButton={false}
            render={<Link href="/#calculadora" />}
            size="sm"
            className="btn-step bg-signal text-ink hover:bg-signal/90"
          >
            Simular agora
          </Button>
        </nav>
      </div>
    </header>
  );
}
