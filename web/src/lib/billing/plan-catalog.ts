export const PLAN_CODES = ["free", "starter", "growth", "enterprise"] as const;

export type PlanCode = (typeof PLAN_CODES)[number];

export type PaidSku = "starter_month" | "starter_year" | "growth_month" | "growth_year";

export type SkuDefinition = {
  sku: PaidSku;
  plan: "starter" | "growth";
  interval: "month" | "year";
  price: string;
  cadence: string;
  stripePriceNote: string;
};

// Published 2026-08-17 matrix. Quota values come from the cost model in
// docs/schedule-2026-08-17-pilot-fixes.md (infra ~$1.0-1.4 per 1k memory writes;
// monthly write allowances are published plan terms, rate limits are enforced
// burst controls on the key channel).
export const PAID_SKUS: readonly SkuDefinition[] = [
  {
    sku: "starter_month",
    plan: "starter",
    interval: "month",
    price: "$29",
    cadence: "per month",
    stripePriceNote: "Stripe Checkout or instant switch",
  },
  {
    sku: "starter_year",
    plan: "starter",
    interval: "year",
    price: "$290",
    cadence: "per year",
    stripePriceNote: "Two months free vs monthly",
  },
  {
    sku: "growth_month",
    plan: "growth",
    interval: "month",
    price: "$99",
    cadence: "per month",
    stripePriceNote: "Stripe Checkout or instant switch",
  },
  {
    sku: "growth_year",
    plan: "growth",
    interval: "year",
    price: "$990",
    cadence: "per year",
    stripePriceNote: "Two months free vs monthly",
  },
] as const;

export function skuByCode(sku: PaidSku): SkuDefinition {
  return PAID_SKUS.find((item) => item.sku === sku) ?? PAID_SKUS[0];
}

export type PlanDefinition = {
  code: PlanCode;
  name: string;
  priceLabel: string;
  description: string;
  featured: boolean;
  rateLimit: string;
  monthlyWrites: string;
  storedMemories: string;
  storedMemoriesLimit: number | null;
  providerChannels: string;
  support: string;
  cta: string;
};

export const PLAN_CATALOG: readonly PlanDefinition[] = [
  {
    code: "free",
    name: "Free",
    priceLabel: "$0",
    description: "For trying governed memory on a real provider.",
    featured: false,
    rateLimit: "10 API requests / minute",
    monthlyWrites: "500 memory writes / month allowance",
    storedMemories: "1,000 stored memories",
    storedMemoriesLimit: 1000,
    providerChannels: "1 provider channel",
    support: "Community support",
    cta: "Start free",
  },
  {
    code: "starter",
    name: "Starter",
    priceLabel: "$29/mo · $290/yr",
    description: "The default plan for an individual agent workspace.",
    featured: true,
    rateLimit: "30 API requests / minute",
    monthlyWrites: "3,000 memory writes / month allowance",
    storedMemories: "10,000 stored memories",
    storedMemoriesLimit: 10000,
    providerChannels: "3 provider channels",
    support: "Email support",
    cta: "Choose Starter",
  },
  {
    code: "growth",
    name: "Growth",
    priceLabel: "$99/mo · $990/yr",
    description: "For heavy individual use and small shared workflows.",
    featured: false,
    rateLimit: "100 API requests / minute",
    monthlyWrites: "8,000 memory writes / month allowance",
    storedMemories: "50,000 stored memories",
    storedMemoriesLimit: 50000,
    providerChannels: "10 provider channels",
    support: "Priority support",
    cta: "Choose Growth",
  },
  {
    code: "enterprise",
    name: "Enterprise",
    priceLabel: "Custom",
    description: "For reviewed capacity, support, and contractual requirements.",
    featured: false,
    rateLimit: "Capacity reviewed before activation",
    monthlyWrites: "Capacity reviewed before activation",
    storedMemories: "Capacity reviewed before activation",
    storedMemoriesLimit: null,
    providerChannels: "Capacity reviewed before activation",
    support: "Dedicated support",
    cta: "Contact us",
  },
] as const;

export function isPlanCode(value: unknown): value is PlanCode {
  return typeof value === "string" && PLAN_CODES.includes(value as PlanCode);
}

export function planByCode(code: PlanCode): PlanDefinition {
  return PLAN_CATALOG.find((plan) => plan.code === code) ?? PLAN_CATALOG[0];
}
