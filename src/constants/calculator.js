export const CURRENCIES = {
  INR: { code: 'INR', symbol: '₹', locale: 'en-IN', label: 'INR (₹)' },
  USD: { code: 'USD', symbol: '$', locale: 'en-US', label: 'USD ($)' },
  EUR: { code: 'EUR', symbol: '€', locale: 'en-IE', label: 'EUR (€)' },
  GBP: { code: 'GBP', symbol: '£', locale: 'en-GB', label: 'GBP (£)' },
};

export const DEFAULTS = {
  currency: 'INR',
  amount: '500000',
  rate: '8.5',
  tenure: '5',
  tenureUnit: 'years',
};

export const LIMITS = {
  MIN_AMOUNT: 1,
  MAX_AMOUNT: 100000000,
  MIN_RATE: 0,
  MAX_RATE: 50,
  MIN_MONTHS: 1,
  MAX_MONTHS: 480,
  MAX_YEARS: 40,
};
