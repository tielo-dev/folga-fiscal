"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Activity,
  Regime,
  SIMULATION_YEARS,
  defaultRatesForActivity,
  formatBRL,
  formatPct,
  formatSignedPct,
  simulate,
} from "@/lib/tax-engine";

const FREE_YEARS = new Set([2026, 2027]);
const PRO_STORAGE_KEY = "folga-fiscal-pro-demo";

const REGIME_LABELS: Record<Regime, string> = {
  lucro_presumido: "Lucro presumido",
  lucro_real: "Lucro real",
  simples: "Simples Nacional",
};

const ACTIVITY_LABELS: Record<Activity, string> = {
  comercio: "Comércio",
  industria: "Indústria",
  servicos: "Serviços",
  misto: "Misto",
};

export function Calculator() {
  const [revenue, setRevenue] = useState("85000");
  const [regime, setRegime] = useState<Regime>("lucro_presumido");
  const [activity, setActivity] = useState<Activity>("comercio");
  const [year, setYear] = useState(2027);
  const [icms, setIcms] = useState("12");
  const [iss, setIss] = useState("0");
  const [proUnlocked, setProUnlocked] = useState(false);
  const [pdfOpen, setPdfOpen] = useState(false);

  useEffect(() => {
    try {
      if (window.localStorage.getItem(PRO_STORAGE_KEY) === "1") {
        setProUnlocked(true);
      }
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    try {
      if (proUnlocked) {
        window.localStorage.setItem(PRO_STORAGE_KEY, "1");
      }
    } catch {
      // ignore
    }
  }, [proUnlocked]);

  const yearLocked = !FREE_YEARS.has(year) && !proUnlocked;

  const result = useMemo(() => {
    const revenueMonthly =
      Number(String(revenue).replace(/\./g, "").replace(",", ".")) || 0;
    return simulate({
      revenueMonthly,
      regime,
      activity,
      icmsRate: (Number(icms) || 0) / 100,
      issRate: (Number(iss) || 0) / 100,
      year: yearLocked ? 2027 : year,
    });
  }, [revenue, regime, activity, icms, iss, year, yearLocked]);

  function onActivityChange(next: Activity) {
    setActivity(next);
    const defaults = defaultRatesForActivity(next);
    setIcms(String(Math.round(defaults.icmsRate * 100)));
    setIss(String(Math.round(defaults.issRate * 100)));
  }

  const worse = result.delta.amount > 0;
  const maxBar = Math.max(result.current.total, result.reform.total, 1);

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
      <div className="bg-chalk p-5 md:p-7">
        <h3 className="font-heading text-2xl font-semibold tracking-tight text-ink">
          Quanto de folga a reforma tira do caixa?
        </h3>
        <p className="mt-2 text-sm text-muted-foreground">
          Informe o faturamento e o regime atual. Comparamos a carga de hoje com
          IBS + CBS no ano escolhido.
        </p>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="space-y-2 sm:col-span-2">
            <Label htmlFor="revenue">Faturamento mensal (R$)</Label>
            <Input
              id="revenue"
              inputMode="decimal"
              value={revenue}
              onChange={(e) => setRevenue(e.target.value)}
              className="h-11 bg-white text-base"
            />
          </div>

          <div className="space-y-2">
            <Label>Regime</Label>
            <Select value={regime} onValueChange={(v) => setRegime(v as Regime)}>
              <SelectTrigger className="h-11 w-full bg-white">
                <SelectValue>{REGIME_LABELS[regime]}</SelectValue>
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="lucro_presumido">Lucro presumido</SelectItem>
                <SelectItem value="lucro_real">Lucro real</SelectItem>
                <SelectItem value="simples">Simples Nacional</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>Atividade</Label>
            <Select
              value={activity}
              onValueChange={(v) => onActivityChange(v as Activity)}
            >
              <SelectTrigger className="h-11 w-full bg-white">
                <SelectValue>{ACTIVITY_LABELS[activity]}</SelectValue>
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="comercio">Comércio</SelectItem>
                <SelectItem value="industria">Indústria</SelectItem>
                <SelectItem value="servicos">Serviços</SelectItem>
                <SelectItem value="misto">Misto</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="icms">ICMS efetivo (%)</Label>
            <Input
              id="icms"
              inputMode="decimal"
              value={icms}
              onChange={(e) => setIcms(e.target.value)}
              className="h-11 bg-white"
              disabled={activity === "servicos"}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="iss">ISS efetivo (%)</Label>
            <Input
              id="iss"
              inputMode="decimal"
              value={iss}
              onChange={(e) => setIss(e.target.value)}
              className="h-11 bg-white"
              disabled={activity === "comercio" || activity === "industria"}
            />
          </div>

          <div className="space-y-2 sm:col-span-2">
            <div className="flex items-center justify-between gap-2">
              <Label>Ano da simulação</Label>
              {!proUnlocked && (
                <span className="text-xs text-muted-foreground">
                  Livre: 2026–2027 · Pro: até 2033
                </span>
              )}
            </div>
            <div className="flex flex-wrap gap-2">
              {SIMULATION_YEARS.map((y) => {
                const locked = !FREE_YEARS.has(y) && !proUnlocked;
                const active = year === y;
                return (
                  <button
                    key={y}
                    type="button"
                    onClick={() => setYear(y)}
                    className={[
                      "px-3 py-2 text-sm transition-colors",
                      active && !locked ? "bg-indigo text-white" : "",
                      active && locked
                        ? "bg-indigo/90 text-white ring-1 ring-indigo"
                        : "",
                      !active && locked
                        ? "border border-dashed border-border bg-white text-muted-foreground hover:bg-secondary"
                        : "",
                      !active && !locked
                        ? "bg-white text-ink ring-1 ring-border hover:bg-secondary"
                        : "",
                    ].join(" ")}
                  >
                    {y}
                    {locked ? " · Pro" : ""}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {yearLocked && (
          <div className="mt-4 bg-accent px-4 py-3 text-sm text-accent-foreground ring-1 ring-indigo/20">
            Cenários de {year} fazem parte do <strong>Folga Pro</strong>. Você
            ainda vê o resultado de 2027 ao lado.{" "}
            <button
              type="button"
              className="underline underline-offset-2"
              onClick={() => setProUnlocked(true)}
            >
              Desbloquear Pro (demo)
            </button>{" "}
            ou{" "}
            <Link href="/precos" className="underline underline-offset-2">
              ver preços
            </Link>
            .
          </div>
        )}
      </div>

      <div className="flex flex-col gap-4">
        <div className="bg-indigo px-5 py-6 text-white md:px-7 md:py-8">
          <p className="text-sm text-white/70">
            Resultado · {yearLocked ? 2027 : result.year}
          </p>
          <p className="font-heading mt-3 text-3xl font-bold leading-tight md:text-4xl">
            {worse ? "Carga sobe" : "Carga cai"}{" "}
            <span className="text-white">
              {formatSignedPct(result.delta.relativePercent)}
            </span>
          </p>
          <p className="mt-3 max-w-md text-sm text-white/75">
            Diferença anual estimada de{" "}
            <strong className="text-white">
              {formatBRL(Math.abs(result.delta.amount))}
            </strong>{" "}
            ({formatSignedPct(result.delta.percentPoints)} p.p. na alíquota
            efetiva sobre o faturamento).
          </p>

          <div className="mt-8 space-y-5">
            <BarBlock
              label="Regime atual"
              amount={result.current.total}
              rate={result.current.effectiveRate}
              width={(result.current.total / maxBar) * 100}
              tone="soft"
            />
            <BarBlock
              label="Reforma (IBS + CBS)"
              amount={result.reform.total}
              rate={result.reform.effectiveRate}
              width={(result.reform.total / maxBar) * 100}
              tone="bright"
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Breakdown
            title="Hoje"
            lines={result.current.lines}
            total={result.current.total}
          />
          <Breakdown
            title={`Novo · ${yearLocked ? 2027 : result.year}`}
            lines={result.reform.lines}
            total={result.reform.total}
          />
        </div>

        <div className="flex flex-col gap-3 bg-chalk p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-medium text-ink">Relatório em PDF</p>
            <p className="text-sm text-muted-foreground">
              Exportação com premissas e comparação — recurso Pro.
            </p>
          </div>
          <Dialog open={pdfOpen} onOpenChange={setPdfOpen}>
            <DialogTrigger
              render={
                <Button
                  className={
                    proUnlocked
                      ? "ff-btn bg-indigo text-white hover:bg-indigo/90"
                      : ""
                  }
                  variant={proUnlocked ? "default" : "outline"}
                  onClick={(e) => {
                    if (!proUnlocked) {
                      e.preventDefault();
                      setPdfOpen(true);
                    }
                  }}
                />
              }
            >
              {proUnlocked ? "Gerar PDF" : "Desbloquear PDF"}
            </DialogTrigger>
            <DialogContent className="max-w-md">
              <DialogHeader>
                <DialogTitle>
                  {proUnlocked ? "PDF pronto (demo)" : "Folga Pro"}
                </DialogTitle>
                <DialogDescription>
                  {proUnlocked
                    ? "No produto final, o PDF baixa com o detalhamento da simulação. Nesta demo, o checkout está simulado."
                    : "Pro libera cenários 2028–2033, histórico e PDF com a marca da sua empresa. Checkout real vem na próxima fatia."}
                </DialogDescription>
              </DialogHeader>
              <div className="mt-2 flex flex-col gap-2 sm:flex-row">
                {!proUnlocked ? (
                  <>
                    <Button
                      className="ff-btn flex-1 bg-indigo text-white hover:bg-indigo/90"
                      onClick={() => {
                        setProUnlocked(true);
                        setPdfOpen(false);
                      }}
                    >
                      Ativar Pro (demo) · R$ 79/mês
                    </Button>
                    <Button
                      variant="outline"
                      className="flex-1"
                      nativeButton={false}
                      render={<Link href="/precos" />}
                    >
                      Ver planos
                    </Button>
                  </>
                ) : (
                  <Button className="flex-1" onClick={() => setPdfOpen(false)}>
                    Entendi
                  </Button>
                )}
              </div>
            </DialogContent>
          </Dialog>
        </div>

        <p className="text-xs text-muted-foreground">
          Modelo educativo com alíquotas de transição ilustrativas. Créditos,
          benefícios fiscais e regras setoriais podem alterar o resultado real.
        </p>
      </div>
    </div>
  );
}

function BarBlock({
  label,
  amount,
  rate,
  width,
  tone,
}: {
  label: string;
  amount: number;
  rate: number;
  width: number;
  tone: "soft" | "bright";
}) {
  return (
    <div>
      <div className="mb-2 flex items-end justify-between gap-3">
        <span className="text-sm text-white/70">{label}</span>
        <span className="text-right text-sm">
          <strong className="text-white">{formatBRL(amount)}</strong>
          <span className="ml-2 text-white/55">{formatPct(rate)}</span>
        </span>
      </div>
      <div className="h-2.5 overflow-hidden bg-white/20">
        <div
          className={[
            "ff-bar h-full",
            tone === "bright" ? "bg-white" : "bg-white/50",
          ].join(" ")}
          style={{ width: `${Math.max(width, 4)}%` }}
        />
      </div>
    </div>
  );
}

function Breakdown({
  title,
  lines,
  total,
}: {
  title: string;
  lines: { label: string; rate: number; amount: number }[];
  total: number;
}) {
  return (
    <div className="bg-chalk p-5">
      <p className="text-sm font-medium text-ink">{title}</p>
      <ul className="mt-3 space-y-2">
        {lines.map((line) => (
          <li
            key={line.label}
            className="flex items-center justify-between gap-3 text-sm"
          >
            <span className="text-muted-foreground">
              {line.label}{" "}
              <span className="text-foreground/50">({formatPct(line.rate)})</span>
            </span>
            <span className="font-medium tabular-nums">
              {formatBRL(line.amount)}
            </span>
          </li>
        ))}
      </ul>
      <div className="mt-4 flex items-center justify-between border-t border-border/70 pt-3 text-sm">
        <span className="font-medium">Total anual</span>
        <span className="font-heading text-lg font-semibold tabular-nums">
          {formatBRL(total)}
        </span>
      </div>
    </div>
  );
}
