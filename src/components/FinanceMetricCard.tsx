import { formatMetricValue } from '../lib/format';
import type { GoodDirection } from '../config/financeGovernance';

export type FinanceMetricTone = 'good' | 'warn' | 'bad' | 'neutral';

export interface FinanceMetricCardModel {
  key: string;
  label: string;
  unit: string;
  valueNumeric: number;
  comparisonValue?: number | null;
  benchmarkLabel?: string;
  varianceValue?: number | null;
  variancePercent?: number | null;
  historyPoints?: number[];
  goodDirection?: GoodDirection;
  stateBadge?: string;
  compact?: boolean;
  supportingNote?: string;
}

function stateBadgeTone(stateBadge?: string): FinanceMetricTone | null {
  const normalized = String(stateBadge || '').toLowerCase();
  if (!normalized) return null;
  if (normalized.includes('bad') || normalized.includes('fail') || normalized.includes('critical') || normalized.includes('breach') || normalized.includes('red')) return 'bad';
  if (normalized.includes('warn') || normalized.includes('amber') || normalized.includes('review')) return 'warn';
  if (normalized.includes('good') || normalized.includes('published') || normalized.includes('ready') || normalized.includes('green')) return 'good';
  return 'neutral';
}

function toneFromDirection(direction: GoodDirection | undefined, varianceValue: number | null | undefined): FinanceMetricTone {
  if (varianceValue == null || Number.isNaN(varianceValue)) return 'neutral';
  if (direction === 'lower_is_better') return varianceValue <= 0 ? 'good' : 'bad';
  if (direction === 'range_based' || direction === 'neutral') return 'neutral';
  return varianceValue >= 0 ? 'good' : 'bad';
}

function toTone(metric: FinanceMetricCardModel): FinanceMetricTone {
  return stateBadgeTone(metric.stateBadge) || toneFromDirection(metric.goodDirection, metric.varianceValue);
}

function formatVariancePercent(value?: number | null) {
  if (value == null || Number.isNaN(value)) return '—';
  const sign = value > 0 ? '+' : value < 0 ? '−' : '';
  return `${sign}${Math.abs(value).toFixed(1)}%`;
}

function formatVarianceValue(metric: FinanceMetricCardModel) {
  if (metric.varianceValue == null || Number.isNaN(metric.varianceValue)) return '—';
  const sign = metric.varianceValue > 0 ? '+' : metric.varianceValue < 0 ? '−' : '';
  return `${sign}${formatMetricValue(Math.abs(metric.varianceValue), metric.unit)}`;
}

function SparklineBars({ values, tone }: { values?: number[]; tone: FinanceMetricTone }) {
  if (!values?.length) {
    return <div className="finance-sparkline finance-sparkline-empty">Trend pending</div>;
  }

  const max = Math.max(...values);
  const min = Math.min(...values);
  const span = Math.max(1, max - min);

  return (
    <div className="finance-sparkline" aria-hidden="true">
      {values.slice(-12).map((value, index) => {
        const height = Math.max(12, Math.round(((value - min) / span) * 100));
        return <span key={`${index}-${value}`} className={`finance-sparkline-bar ${tone}`} style={{ height: `${height}%` }} />;
      })}
    </div>
  );
}

export function FinanceMetricCard({ metric, variant = 'hero' }: { metric: FinanceMetricCardModel; variant?: 'hero' | 'standard' }) {
  const tone = toTone(metric);
  const comparisonText = metric.comparisonValue != null ? formatMetricValue(metric.comparisonValue, metric.unit) : '—';
  const toneLabel = tone === 'good' ? 'On track' : tone === 'bad' ? 'Outside target' : tone === 'warn' ? 'Needs review' : 'Neutral';

  return (
    <article className={`finance-metric-card finance-metric-card--${variant} finance-metric-card--${tone}`}>
      <div className="finance-metric-card__head">
        <div>
          <p className="finance-metric-card__label">{metric.label}</p>
          {metric.benchmarkLabel ? <p className="finance-metric-card__benchmark">Benchmark: {metric.benchmarkLabel}</p> : null}
        </div>
        <span className={`finance-metric-card__tone finance-metric-card__tone--${tone}`}>{toneLabel}</span>
      </div>

      <div className="finance-metric-card__value-row">
        <strong className="finance-metric-card__value fin-number">{formatMetricValue(metric.valueNumeric, metric.unit)}</strong>
        <div className="finance-metric-card__variance-cluster">
          <span className={`delta-chip ${tone === 'good' ? 'good' : tone === 'bad' ? 'bad' : 'neutral'}`}>{formatVariancePercent(metric.variancePercent)}</span>
          <span className="delta-chip neutral">Δ {formatVarianceValue(metric)}</span>
        </div>
      </div>

      <div className="finance-metric-card__support-row">
        <span className="finance-metric-card__comparison">Base {comparisonText}</span>
        {metric.supportingNote ? <span className="finance-metric-card__note">{metric.supportingNote}</span> : null}
      </div>

      <SparklineBars values={metric.historyPoints} tone={tone} />
    </article>
  );
}
