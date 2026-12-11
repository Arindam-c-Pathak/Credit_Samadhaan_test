import { CURRENCIES } from '../constants/calculator';

export function formatCurrency(value, currencyKey, fractionDigits = 0) {
  const config = CURRENCIES[currencyKey] || CURRENCIES.INR;

  if (!Number.isFinite(value)) return `${config.symbol}0`;

  try {
    return new Intl.NumberFormat(config.locale, {
      style: 'currency',
      currency: config.code,
      maximumFractionDigits: fractionDigits,
      minimumFractionDigits: fractionDigits,
    }).format(value);
  } catch {
    return `${config.symbol}${Math.round(value).toLocaleString()}`;
  }
}
