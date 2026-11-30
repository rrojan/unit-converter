import "server-only";
import type { RateInfo, RateName } from "./conversions/types";

// Some conversions never change (1 ropani is always 5,476 sq ft).
// Others do: the dollar rate moves every day, gold every few hours.
// Those values are all kept here, in one place. To update them, change
// the numbers below (and RATES_UPDATED_ON), then redeploy.
//
// Sources for the values below:
//   • USD:    Nepal Rastra Bank buying rate
//   • INR:    pegged at 1.60 since 1993
//   • Gold:   fine (hallmark) gold, Federation of Nepal Gold and Silver Dealers' Association
//   • Silver: same federation
//   • Petrol: Nepal Oil Corporation, Kathmandu price

const RATES: Record<RateName, { label: string; value: number }> = {
  USD_TO_NPR: { label: "1 US dollar in rupees", value: 148.49 },
  INR_TO_NPR: { label: "1 Indian rupee in Nepali rupees", value: 1.6 },
  GOLD_PRICE_PER_TOLA_NPR: { label: "Gold, per tola", value: 248100 },
  SILVER_PRICE_PER_TOLA_NPR: { label: "Silver, per tola", value: 3215 },
  PETROL_PRICE_PER_LITRE_NPR: { label: "Petrol, per litre", value: 200 },
};

/** When the numbers above were last checked (shown on the home page). */
const RATES_UPDATED_ON = "2026-11-30";

export function getRate(name: RateName): RateInfo {
  return { name, ...RATES[name] };
}

export function getAllRates(): RateInfo[] {
  return (Object.keys(RATES) as RateName[]).map(getRate);
}

export function getRatesUpdatedOn(): string {
  return RATES_UPDATED_ON;
}
