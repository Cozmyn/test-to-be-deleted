export interface ComplianceStripItem {
  key: string;
  label: string;
  value: string | number;
  severity: 'good' | 'warn' | 'bad' | 'neutral';
}

export function ComplianceStrip({
  title,
  status,
  items,
  actionLabel
}: {
  title: string;
  status: string;
  items: ComplianceStripItem[];
  actionLabel?: string;
}) {
  return (
    <section className="compliance-strip" aria-label={title}>
      <div className="compliance-strip__head">
        <div>
          <p className="section-eyebrow">Control</p>
          <h3>{title}</h3>
        </div>
        <span className={`compliance-strip__status compliance-strip__status--${status.toLowerCase().includes('ready') ? 'good' : status.toLowerCase().includes('review') ? 'warn' : 'neutral'}`}>{status}</span>
      </div>

      <div className="compliance-strip__items" role="list">
        {items.map((item) => (
          <article key={item.key} role="listitem" className={`compliance-strip__item compliance-strip__item--${item.severity}`}>
            <span className="compliance-strip__label">{item.label}</span>
            <strong className="fin-number">{item.value}</strong>
          </article>
        ))}
      </div>

      {actionLabel ? <button className="btn btn-secondary compliance-strip__action" type="button">{actionLabel}</button> : null}
    </section>
  );
}
