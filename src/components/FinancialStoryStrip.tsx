import { FinanceMetricCard, type FinanceMetricCardModel } from './FinanceMetricCard';
import { formatMetricValue } from '../lib/format';

export interface FinancialStoryStripProps {
  performanceMetrics: FinanceMetricCardModel[];
  performanceContext?: FinanceMetricCardModel[];
  resilienceMetrics: FinanceMetricCardModel[];
}

export function FinancialStoryStrip({ performanceMetrics, performanceContext = [], resilienceMetrics }: FinancialStoryStripProps) {
  return (
    <section className="financial-story-strip" aria-label="Financial Story Strip">
      <div className="financial-story-strip__cluster">
        <div className="financial-story-strip__cluster-head">
          <p className="section-eyebrow">Performance</p>
          <h3>How growth becomes profit</h3>
        </div>
        <div className="financial-story-strip__metric-row">
          {performanceMetrics.map((metric) => (
            <FinanceMetricCard key={metric.key} metric={metric} variant="hero" />
          ))}
        </div>
        {performanceContext.length ? (
          <div className="financial-story-strip__context-row" role="list" aria-label="Performance context metrics">
            {performanceContext.map((metric) => (
              <span key={metric.key} role="listitem" className="story-context-pill">
                <strong>{metric.label}</strong>
                <span className="fin-number">{formatMetricValue(metric.valueNumeric, metric.unit)}</span>
              </span>
            ))}
          </div>
        ) : null}
      </div>

      <div className="financial-story-strip__cluster financial-story-strip__cluster--resilience">
        <div className="financial-story-strip__cluster-head">
          <p className="section-eyebrow">Resilience</p>
          <h3>How much room the business has</h3>
        </div>
        <div className="financial-story-strip__metric-row financial-story-strip__metric-row--two">
          {resilienceMetrics.map((metric) => (
            <FinanceMetricCard key={metric.key} metric={metric} variant="hero" />
          ))}
        </div>
      </div>
    </section>
  );
}
