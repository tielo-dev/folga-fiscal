/** Educational simulation of Brazil's tax reform (IBS + CBS). Not legal advice. */

export type Regime = "lucro_real" | "lucro_presumido" | "simples";
export type Activity = "comercio" | "industria" | "servicos" | "misto";

export interface SimulationInput {
  revenueMonthly: number;
  regime: Regime;
  activity: Activity;
  /** Current ICMS effective rate on revenue (comercio/industria). */
  icmsRate: number;
  /** Current ISS effective rate on revenue (servicos). */
  issRate: number;
  year: number;
}

export interface TaxLine {
  label: string;
  rate: number;
  amount: number;
}

export interface SimulationResult {
  year: number;
  revenueAnnual: number;
  current: {
    lines: TaxLine[];
    total: number;
    effectiveRate: number;
  };
  reform: {
    lines: TaxLine[];
    total: number;
    effectiveRate: number;
    cbsRate: number;
    ibsRate: number;
  };
  delta: {
    amount: number;
    percentPoints: number;
    relativePercent: number;
  };
}

/** Approximate dual-VAT path used for education (CBS + IBS). */
const TRANSITION: Record<number, { cbs: number; ibs: number }> = {
  2026: { cbs: 0.009, ibs: 0.001 },
  2027: { cbs: 0.035, ibs: 0.01 },
  2028: { cbs: 0.055, ibs: 0.025 },
  2029: { cbs: 0.075, ibs: 0.05 },
  2030: { cbs: 0.095, ibs: 0.08 },
  2031: { cbs: 0.11, ibs: 0.11 },
  2032: { cbs: 0.12, ibs: 0.135 },
  2033: { cbs: 0.088, ibs: 0.177 },
};

export const SIMULATION_YEARS = Object.keys(TRANSITION).map(Number);

export function defaultRatesForActivity(activity: Activity): {
  icmsRate: number;
  issRate: number;
} {
  switch (activity) {
    case "comercio":
      return { icmsRate: 0.12, issRate: 0 };
    case "industria":
      return { icmsRate: 0.18, issRate: 0 };
    case "servicos":
      return { icmsRate: 0, issRate: 0.05 };
    case "misto":
      return { icmsRate: 0.08, issRate: 0.025 };
  }
}

function currentPisCofins(regime: Regime): { pis: number; cofins: number } {
  if (regime === "lucro_real") return { pis: 0.0165, cofins: 0.076 };
  if (regime === "lucro_presumido") return { pis: 0.0065, cofins: 0.03 };
  // Simples: approximate effective federal consumption share
  return { pis: 0.012, cofins: 0.038 };
}

function activityWeights(activity: Activity): { goods: number; services: number } {
  switch (activity) {
    case "comercio":
    case "industria":
      return { goods: 1, services: 0 };
    case "servicos":
      return { goods: 0, services: 1 };
    case "misto":
      return { goods: 0.6, services: 0.4 };
  }
}

export function simulate(input: SimulationInput): SimulationResult {
  const year = Math.min(2033, Math.max(2026, input.year));
  const rates = TRANSITION[year] ?? TRANSITION[2033];
  const revenueAnnual = input.revenueMonthly * 12;
  const { pis, cofins } = currentPisCofins(input.regime);
  const weights = activityWeights(input.activity);

  const icmsAmount = revenueAnnual * input.icmsRate * weights.goods;
  const issAmount = revenueAnnual * input.issRate * weights.services;
  const pisAmount = revenueAnnual * pis;
  const cofinsAmount = revenueAnnual * cofins;

  const currentLines: TaxLine[] = [
    { label: "PIS", rate: pis, amount: pisAmount },
    { label: "COFINS", rate: cofins, amount: cofinsAmount },
  ];
  if (weights.goods > 0) {
    currentLines.push({
      label: "ICMS (efetivo)",
      rate: input.icmsRate * weights.goods,
      amount: icmsAmount,
    });
  }
  if (weights.services > 0) {
    currentLines.push({
      label: "ISS (efetivo)",
      rate: input.issRate * weights.services,
      amount: issAmount,
    });
  }

  const currentTotal = currentLines.reduce((s, l) => s + l.amount, 0);

  // During transition, old taxes phase out while IBS/CBS phase in.
  // Simplified: blend = (2033-year)/7 of current + full dual VAT share for the year.
  const progress = (year - 2026) / 7; // 0 in 2026 → 1 in 2033
  const remainingOld = Math.max(0, 1 - progress);
  const blendedOld = currentTotal * remainingOld * (year === 2026 ? 0.95 : 1);

  const cbsAmount = revenueAnnual * rates.cbs;
  const ibsAmount = revenueAnnual * rates.ibs;
  const reformBase = cbsAmount + ibsAmount;
  const reformTotal = reformBase + (year < 2033 ? blendedOld * 0.55 : 0);

  const reformLines: TaxLine[] = [
    { label: "CBS", rate: rates.cbs, amount: cbsAmount },
    { label: "IBS", rate: rates.ibs, amount: ibsAmount },
  ];
  if (year < 2033 && blendedOld > 0) {
    reformLines.push({
      label: "Tributos residuais (transição)",
      rate: blendedOld / revenueAnnual,
      amount: blendedOld * 0.55,
    });
  }

  const deltaAmount = reformTotal - currentTotal;
  const currentRate = revenueAnnual > 0 ? currentTotal / revenueAnnual : 0;
  const reformRate = revenueAnnual > 0 ? reformTotal / revenueAnnual : 0;

  return {
    year,
    revenueAnnual,
    current: {
      lines: currentLines,
      total: currentTotal,
      effectiveRate: currentRate,
    },
    reform: {
      lines: reformLines,
      total: reformTotal,
      effectiveRate: reformRate,
      cbsRate: rates.cbs,
      ibsRate: rates.ibs,
    },
    delta: {
      amount: deltaAmount,
      percentPoints: (reformRate - currentRate) * 100,
      relativePercent: currentTotal > 0 ? (deltaAmount / currentTotal) * 100 : 0,
    },
  };
}

export function formatBRL(value: number): string {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatPct(rate: number, digits = 1): string {
  return `${(rate * 100).toFixed(digits)}%`;
}

export function formatSignedPct(value: number, digits = 1): string {
  const sign = value > 0 ? "+" : "";
  return `${sign}${value.toFixed(digits)}%`;
}
