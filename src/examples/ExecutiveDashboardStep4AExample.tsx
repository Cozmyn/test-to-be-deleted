import { FinancialStoryStrip } from '../components/FinancialStoryStrip';
import { FinanceMetricCard } from '../components/FinanceMetricCard';
import { ComplianceStrip } from '../components/ComplianceStrip';
import {
  performanceMetrics,
  performanceContext,
  resilienceMetrics,
  workingCapitalMetrics,
  riskMetrics,
  complianceItems
} from './exampleData';

export function ExecutiveDashboardStep4AExample() {
  return (
    <div style={{ display: 'grid', gap: 24, padding: 24 }}>
      <section>
        <p className="section-eyebrow">Executive opening</p>
        <h2 style={{ marginTop: 4 }}>Financial Story Strip</h2>
        <FinancialStoryStrip
          performanceMetrics={performanceMetrics}
          performanceContext={performanceContext}
          resilienceMetrics={resilienceMetrics}
        />
      </section>

      <section>
        <p className="section-eyebrow">Performance tiles</p>
        <div className="finance-standard-grid" role="list" aria-label="Performance tiles">
          {performanceMetrics.map((metric) => (
            <div key={metric.key} role="listitem">
              <FinanceMetricCard metric={metric} variant="standard" />
            </div>
          ))}
        </div>
      </section>

      <section style={{ display: 'grid', gap: 16 }}>
        <p className="section-eyebrow">Working capital block</p>
        <div className="finance-standard-grid finance-standard-grid--compact" role="list" aria-label="Working capital block">
          {workingCapitalMetrics.map((metric) => (
            <div key={metric.key} role="listitem">
              <FinanceMetricCard metric={metric} variant="standard" />
            </div>
          ))}
        </div>
      </section>

      <section>
        <p className="section-eyebrow">Compliance strip</p>
        <ComplianceStrip
          title="Executive control status"
          status="Review required"
          items={complianceItems}
          actionLabel="Open evidence"
        />
      </section>

      <section>
        <p className="section-eyebrow">Risk block</p>
        <div className="finance-standard-grid" role="list" aria-label="Risk block">
          {riskMetrics.map((metric) => (
            <div key={metric.key} role="listitem">
              <FinanceMetricCard metric={metric} variant="standard" />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
