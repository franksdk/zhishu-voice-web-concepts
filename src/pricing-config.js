// Pricing configuration (batch 1, 2026-12-13).
// AI_RATE is the public SaaS AI price. lineRate is the public per-market
// telephony list price; null = not yet published, calculator shows
// "line pricing on request" and never invents a number.
export const AI_RATE = 0.03

export const COUNTRIES = [
  { code: 'BD', name: 'Bangladesh', lineRate: 0.02 },
  { code: 'PH', name: 'Philippines', lineRate: null },
  { code: 'VN', name: 'Vietnam', lineRate: null },
  { code: 'MX', name: 'Mexico', lineRate: null },
  { code: 'BR', name: 'Brazil', lineRate: null },
]

// Public comparison anchor. Source: Retell public pricing, checked Dec 2026.
export const COMPARISON = {
  name: 'Retell',
  allInLow: 0.105,
  allInHigh: 0.125,
  note: 'Retell public pricing, checked Dec 2026',
}

export function allInRate(country) {
  if (!country || country.lineRate == null) return null
  return AI_RATE + country.lineRate
}

export function monthlyTotal(country, minutes) {
  const rate = allInRate(country)
  if (rate == null) return null
  return rate * minutes
}
