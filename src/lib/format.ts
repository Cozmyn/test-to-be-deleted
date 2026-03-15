const integerFormatter = new Intl.NumberFormat('ro-RO', {
  maximumFractionDigits: 0
});

const moneyFormatter = new Intl.NumberFormat('ro-RO', {
  minimumFractionDigits: 0,
  maximumFractionDigits: 0
});

const preciseMoneyFormatter = new Intl.NumberFormat('ro-RO', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2
});

const percentFormatter = new Intl.NumberFormat('ro-RO', {
  minimumFractionDigits: 1,
  maximumFractionDigits: 1
});

export type NumericPresentation = 'signed' | 'absolute';
export type CurrencyCode = 'RON' | 'EUR' | 'USD';

function formatterForCurrency(currency: CurrencyCode = 'RON', fractionDigits = 0) {
  return new Intl.NumberFormat('ro-RO', {
    style: 'currency',
    currency,
    minimumFractionDigits: fractionDigits,
    maximumFractionDigits: fractionDigits
  });
}

export function formatMoney(value: number | null | undefined, precision = 0, presentation: NumericPresentation = 'signed'): string {
  if (value == null || Number.isNaN(value)) return '—';

  const normalized = presentation === 'absolute' ? Math.abs(value) : value;
  const formatter = precision === 0 ? moneyFormatter : preciseMoneyFormatter;
  return formatter.format(normalized);
}

export function formatPercent(value: number | null | undefined): string {
  if (value == null || Number.isNaN(value)) return '—';
  return `${percentFormatter.format(value)}%`;
}

export function formatCurrency(value: number | null | undefined, currency: CurrencyCode = 'RON', fractionDigits = 0): string {
  if (value == null || Number.isNaN(value)) return '—';
  return formatterForCurrency(currency, fractionDigits).format(value);
}

export function formatCompactCurrency(value: number | null | undefined, currency: CurrencyCode = 'RON'): string {
  if (value == null || Number.isNaN(value)) return '—';

  const abs = Math.abs(value);
  const suffix = currency;

  if (abs >= 1_000_000_000) {
    return `${(value / 1_000_000_000).toFixed(1)}B ${suffix}`;
  }

  if (abs >= 1_000_000) {
    return `${(value / 1_000_000).toFixed(1)}M ${suffix}`;
  }

  if (abs >= 1_000) {
    return `${(value / 1_000).toFixed(1)}K ${suffix}`;
  }

  return `${moneyFormatter.format(value)} ${suffix}`;
}

export function formatSignedDelta(value: number | null | undefined, unit = 'ron'): string {
  if (value == null || Number.isNaN(value)) return '—';

  if (unit === 'pct') return `${value > 0 ? '+' : value < 0 ? '-' : ''}${percentFormatter.format(Math.abs(value))}%`;
  if (unit === 'days') return `${value > 0 ? '+' : value < 0 ? '-' : ''}${integerFormatter.format(Math.abs(value))} zile`;
  if (unit === 'count') return `${value > 0 ? '+' : value < 0 ? '-' : ''}${integerFormatter.format(Math.abs(value))}`;

  return `${value > 0 ? '+' : value < 0 ? '-' : ''}${formatCompactCurrency(Math.abs(value), 'RON')}`;
}

export function deltaClass(value: number | null | undefined): string {
  if (value == null || Number.isNaN(value) || value === 0) return 'fin-delta fin-delta--flat';
  return value > 0 ? 'fin-delta fin-delta--up' : 'fin-delta fin-delta--down';
}

export function formatMetricValue(value: number | null | undefined, unit = 'ron') {
  if (value == null || Number.isNaN(value)) return '—';

  const normalizedUnit = String(unit || 'ron').toLowerCase();
  if (normalizedUnit === 'pct' || normalizedUnit === 'percent' || normalizedUnit === '%') return formatPercent(value);
  if (normalizedUnit === 'days' || normalizedUnit === 'day') return `${integerFormatter.format(Math.round(value))} zile`;
  if (normalizedUnit === 'count' || normalizedUnit === 'items') return integerFormatter.format(value);
  if (normalizedUnit === 'eur') return formatCompactCurrency(value, 'EUR');
  if (normalizedUnit === 'usd') return formatCompactCurrency(value, 'USD');
  if (normalizedUnit === 'ron' || normalizedUnit === 'currency' || normalizedUnit === 'amount') return formatCompactCurrency(value, 'RON');
  return moneyFormatter.format(value);
}

export function formatValue(value: number, unit = 'ron') {
  return formatMetricValue(value, unit);
}

export function formatShortDate(value?: string | null) {
  if (!value) return '—';
  return value.slice(0, 10);
}
