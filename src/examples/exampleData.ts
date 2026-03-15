import type { FinanceMetricCardModel } from '../components/FinanceMetricCard';
import type { ComplianceStripItem } from '../components/ComplianceStrip';

export const performanceMetrics: FinanceMetricCardModel[] = [
  {
    key: 'revenue',
    label: 'Revenue',
    unit: 'ron',
    valueNumeric: 15240000,
    comparisonValue: 14780000,
    benchmarkLabel: 'Budget',
    varianceValue: 460000,
    variancePercent: 3.1,
    historyPoints: [11.2, 12.1, 12.8, 13.5, 13.9, 14.1, 14.6, 15.2],
    goodDirection: 'higher_is_better'
  },
  {
    key: 'ebitda',
    label: 'EBITDA',
    unit: 'ron',
    valueNumeric: 3280000,
    comparisonValue: 3050000,
    benchmarkLabel: 'Budget',
    varianceValue: 230000,
    variancePercent: 7.5,
    historyPoints: [2.2, 2.4, 2.5, 2.7, 2.8, 2.95, 3.1, 3.28],
    goodDirection: 'higher_is_better'
  },
  {
    key: 'net-profit',
    label: 'Net Profit',
    unit: 'ron',
    valueNumeric: 1840000,
    comparisonValue: 1765000,
    benchmarkLabel: 'Budget',
    varianceValue: 75000,
    variancePercent: 4.2,
    historyPoints: [1.0, 1.1, 1.22, 1.34, 1.4, 1.56, 1.7, 1.84],
    goodDirection: 'higher_is_better'
  }
];

export const performanceContext: FinanceMetricCardModel[] = [
  { key: 'gross-margin', label: 'Gross Margin %', unit: 'pct', valueNumeric: 42.8 },
  { key: 'ebitda-margin', label: 'EBITDA Margin %', unit: 'pct', valueNumeric: 21.5 }
];

export const resilienceMetrics: FinanceMetricCardModel[] = [
  {
    key: 'cash',
    label: 'Cash and Equivalents',
    unit: 'ron',
    valueNumeric: 5120000,
    comparisonValue: 4800000,
    benchmarkLabel: 'Liquidity floor',
    varianceValue: 320000,
    variancePercent: 6.7,
    historyPoints: [4.2, 4.5, 4.4, 4.6, 4.8, 4.9, 5.0, 5.12],
    goodDirection: 'higher_is_better'
  },
  {
    key: 'net-debt',
    label: 'Net Debt',
    unit: 'ron',
    valueNumeric: 7480000,
    comparisonValue: 7900000,
    benchmarkLabel: 'Covenant',
    varianceValue: -420000,
    variancePercent: -5.3,
    historyPoints: [8.7, 8.5, 8.3, 8.1, 8.0, 7.9, 7.7, 7.48],
    goodDirection: 'lower_is_better'
  }
];

export const workingCapitalMetrics: FinanceMetricCardModel[] = [
  {
    key: 'dso',
    label: 'DSO',
    unit: 'days',
    valueNumeric: 54,
    comparisonValue: 50,
    benchmarkLabel: 'Target',
    varianceValue: 4,
    variancePercent: 8.0,
    historyPoints: [49, 50, 48, 51, 52, 53, 55, 54],
    goodDirection: 'lower_is_better',
    stateBadge: 'needs review'
  },
  {
    key: 'dpo',
    label: 'DPO',
    unit: 'days',
    valueNumeric: 41,
    comparisonValue: 42,
    benchmarkLabel: 'Target range',
    varianceValue: -1,
    variancePercent: -2.4,
    historyPoints: [40, 41, 42, 43, 41, 42, 41, 41],
    goodDirection: 'range_based'
  },
  {
    key: 'inventory-doh',
    label: 'Inventory DOH',
    unit: 'days',
    valueNumeric: 68,
    comparisonValue: 62,
    benchmarkLabel: 'Coverage band',
    varianceValue: 6,
    variancePercent: 9.7,
    historyPoints: [60, 61, 62, 63, 64, 66, 67, 68],
    goodDirection: 'range_based'
  },
  {
    key: 'cash-conversion',
    label: 'Cash Conversion Ratio',
    unit: 'pct',
    valueNumeric: 87.0,
    comparisonValue: 90.0,
    benchmarkLabel: 'Budget',
    varianceValue: -3,
    variancePercent: -3.3,
    historyPoints: [82, 84, 85, 86, 88, 89, 88, 87],
    goodDirection: 'higher_is_better'
  }
];

export const riskMetrics: FinanceMetricCardModel[] = [
  {
    key: 'ar-overdue',
    label: 'AR Overdue %',
    unit: 'pct',
    valueNumeric: 12.4,
    comparisonValue: 9.0,
    benchmarkLabel: 'Policy',
    varianceValue: 3.4,
    variancePercent: 37.8,
    historyPoints: [9.1, 9.3, 9.5, 10.2, 10.8, 11.4, 11.9, 12.4],
    goodDirection: 'lower_is_better',
    stateBadge: 'warn'
  },
  {
    key: 'obsolete-inventory',
    label: 'Obsolete Inventory Value',
    unit: 'ron',
    valueNumeric: 410000,
    comparisonValue: 320000,
    benchmarkLabel: 'Tolerance',
    varianceValue: 90000,
    variancePercent: 28.1,
    historyPoints: [0.2, 0.22, 0.25, 0.28, 0.31, 0.35, 0.38, 0.41],
    goodDirection: 'lower_is_better',
    stateBadge: 'warn'
  },
  {
    key: 'vat-risk',
    label: 'VAT At Risk Value',
    unit: 'ron',
    valueNumeric: 145000,
    comparisonValue: 100000,
    benchmarkLabel: 'Escalation threshold',
    varianceValue: 45000,
    variancePercent: 45.0,
    historyPoints: [0.04, 0.06, 0.08, 0.07, 0.09, 0.11, 0.13, 0.145],
    goodDirection: 'lower_is_better',
    stateBadge: 'bad'
  }
];

export const complianceItems: ComplianceStripItem[] = [
  { key: 'exceptions', label: 'Material exceptions', value: 3, severity: 'warn' },
  { key: 'late-filings', label: 'Late filings', value: 1, severity: 'bad' },
  { key: 'recon-alerts', label: 'Recon alerts', value: 4, severity: 'warn' }
];
