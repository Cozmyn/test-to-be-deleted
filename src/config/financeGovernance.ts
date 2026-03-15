export type GoodDirection = 'higher_is_better' | 'lower_is_better' | 'range_based' | 'neutral';
export type ReadinessStatus = 'available_now' | 'partially_available_now' | 'not_available_now_as_governed_kpi';
export type ReleasePriority =
  | 'mandatory_first_live_release'
  | 'mandatory_support_page_first_live_release'
  | 'committed_premium_first_production_window'
  | 'conditional_on_data_confirmation'
  | 'later_release_only';

export interface ExecutiveBenchmarkRule {
  kpi: string;
  mainBenchmark: string;
  fallbackBenchmark: string;
  goodDirection: GoodDirection;
}

export interface ThresholdRule {
  kpi: string;
  green: string;
  amber: string;
  red: string;
  source: string;
  evaluationMode?: 'single_threshold' | 'range_based' | 'tolerance_based';
}

export interface DataReadinessRule {
  item: string;
  status: ReadinessStatus;
  sourceSystem: string;
  businessOwner: string;
  fallback: string;
}

export interface KpiDefinitionRule {
  businessDefinition: string;
  formula: string;
  difference: string;
  audience: string[];
}

export interface EvidenceExpectation {
  supportingRecords: string[];
  commentaryRequired: string;
  ownerStatusRequired: string;
  drillTarget: string[];
}

export interface ReleasePriorityRule {
  item: string;
  priority: ReleasePriority;
  notes: string;
}

export interface ProductAreaAccessRule {
  [role: string]: string;
}

export const GOVERNANCE_DEFAULT_RULE = {
  defaultRule:
    'Use finance-approved defaults unless tenant-specific overrides are configured through thresholds/policies, budget, forecast, or covenant settings.',
  missingGovernanceBehavior: 'When governance is missing, show neutral treatment instead of invented severity.'
} as const;

export const EXECUTIVE_BENCHMARK_RULES: ExecutiveBenchmarkRule[] = [
  { kpi: 'Revenue', mainBenchmark: 'Budget', fallbackBenchmark: 'Prior Year', goodDirection: 'higher_is_better' },
  { kpi: 'EBITDA', mainBenchmark: 'Budget', fallbackBenchmark: 'Prior Year', goodDirection: 'higher_is_better' },
  { kpi: 'EBITDA Margin %', mainBenchmark: 'Budget Margin %', fallbackBenchmark: 'Prior Year Margin %', goodDirection: 'higher_is_better' },
  { kpi: 'Net Profit', mainBenchmark: 'Budget', fallbackBenchmark: 'Prior Year', goodDirection: 'higher_is_better' },
  { kpi: 'Cash and Equivalents', mainBenchmark: 'Minimum Liquidity Floor', fallbackBenchmark: 'Prior Period Closing Cash', goodDirection: 'higher_is_better' },
  { kpi: 'Net Debt', mainBenchmark: 'Covenant / Internal Leverage Threshold', fallbackBenchmark: 'Prior Period', goodDirection: 'lower_is_better' }
];

export const EXECUTIVE_BENCHMARK_NOTES = {
  missingBudgetFallback:
    'If Budget is missing, use Prior Year for Revenue, EBITDA, EBITDA Margin %, and Net Profit.',
  cashFallback:
    'If a liquidity floor is not configured, show neutral benchmark treatment against Prior Period only.',
  netDebtFallback:
    'If a covenant or internal leverage threshold is not configured, show neutral benchmark treatment against Prior Period only.',
  heroRequirements: ['actual', 'benchmark_label', 'variance', 'variance_percent', 'good_bad_direction_when_governed']
} as const;

export const THRESHOLD_RULES: ThresholdRule[] = [
  { kpi: 'Current Ratio', green: 'At or above policy floor +10% buffer', amber: 'Within 10% above policy floor', red: 'Below policy floor', source: 'Covenant / policy', evaluationMode: 'tolerance_based' },
  { kpi: 'Net Debt to EBITDA', green: '<= 2.0x', amber: '> 2.0x and <= 3.0x', red: '> 3.0x', source: 'Covenant / board policy / management threshold', evaluationMode: 'single_threshold' },
  { kpi: 'DSO', green: 'At or below target', amber: '1 to 10 days above target', red: 'More than 10 days above target', source: 'Management target / credit policy', evaluationMode: 'tolerance_based' },
  { kpi: 'DPO', green: 'Within approved target range', amber: 'Up to 5 days outside target range', red: 'More than 10 days outside target range', source: 'Management target / supplier payment policy', evaluationMode: 'range_based' },
  { kpi: 'Inventory Days on Hand', green: 'Within approved coverage band', amber: 'Up to 15% outside approved coverage band', red: 'More than 15% outside band or below safety floor', source: 'Inventory policy / finance judgment', evaluationMode: 'range_based' },
  { kpi: 'VAT Recon Difference', green: 'Zero or immaterial', amber: 'Above immaterial threshold but below filing-risk threshold', red: 'At or above filing-risk threshold', source: 'Legal/compliance rule + finance judgment', evaluationMode: 'tolerance_based' },
  { kpi: 'VAT At Risk Value', green: 'At or below materiality floor', amber: 'Above floor but below escalation threshold', red: 'At or above escalation threshold', source: 'Legal/compliance rule + finance judgment', evaluationMode: 'tolerance_based' },
  { kpi: 'Asset Reconciliation Difference', green: 'Zero', amber: 'Above zero but within immaterial tolerance', red: 'Above immaterial tolerance', source: 'Policy / finance judgment', evaluationMode: 'tolerance_based' },
  { kpi: 'Inventory Valuation Difference', green: 'Zero or within tolerance', amber: 'Above tolerance but below material threshold', red: 'At or above material threshold', source: 'Policy / finance judgment', evaluationMode: 'tolerance_based' },
  { kpi: 'Close Cycle Days', green: 'At or below close target', amber: '1 to 2 days above target', red: 'More than 2 days above target', source: 'Management target', evaluationMode: 'tolerance_based' },
  { kpi: 'Post-Close Adjustment Value', green: 'At or below immaterial post-close threshold', amber: 'Above immaterial threshold but below material threshold', red: 'At or above material threshold', source: 'Finance judgment / close policy', evaluationMode: 'tolerance_based' },
  { kpi: 'Post-Close Adjustment Count', green: '0 to 2 adjustments', amber: '3 to 5 adjustments', red: 'More than 5 adjustments', source: 'Finance judgment / close policy', evaluationMode: 'tolerance_based' }
];

export const THRESHOLD_IMPLEMENTATION_NOTES = {
  tenantOverride: 'Tenant-specific thresholds override product defaults.',
  noThreshold: 'If no threshold exists, show the KPI with neutral visual treatment only.',
  noSeverityWithoutGovernance: true,
  rangeBasedJudgement: ['DPO', 'Inventory Days on Hand'],
  complianceOverride:
    'For VAT and reconciliation metrics, legal/compliance exposure overrides purely numeric tolerance when necessary.'
} as const;

export const DATA_READINESS_RULES: DataReadinessRule[] = [
  {
    item: 'Financial Story Strip benchmark inputs',
    status: 'partially_available_now',
    sourceSystem: 'ERP actuals + Budget Upload/Config + policy thresholds',
    businessOwner: 'FP&A + Group Controller + Treasury',
    fallback: 'Temporary six-card row for prototype/UAT only; production requires Story Strip'
  },
  {
    item: 'Dual-mode Income Statement bridge with budget line detail',
    status: 'partially_available_now',
    sourceSystem: 'ERP actuals + Budget Upload/Config',
    businessOwner: 'FP&A',
    fallback: 'Actuals-only bridge'
  },
  {
    item: 'Profit-to-Cash Reconciliation Strip',
    status: 'partially_available_now',
    sourceSystem: 'ERP GL + Balance Sheet movement logic + Treasury mapping',
    businessOwner: 'Group Controller + Treasury',
    fallback: 'Cash Flow waterfall only'
  },
  {
    item: 'Receivables vintage heatmap',
    status: 'partially_available_now',
    sourceSystem: 'SAF-T D406 / AR subledger if invoice-level history is ingested',
    businessOwner: 'AR Lead + Group Controller',
    fallback: 'Rolling aging trend by bucket over time'
  },
  {
    item: 'Payables vintage heatmap',
    status: 'partially_available_now',
    sourceSystem: 'SAF-T D406 / AP subledger if invoice-level history is ingested',
    businessOwner: 'AP Lead + Group Controller',
    fallback: 'Rolling aging trend by bucket over time'
  },
  {
    item: 'Asset Age Distribution histogram',
    status: 'partially_available_now',
    sourceSystem: 'Fixed asset register / SAF-T D406 asset data / depreciation data',
    businessOwner: 'Fixed Assets Lead + Group Controller',
    fallback: 'Depreciation-coverage proxy histogram, then acquisition-year distribution if needed'
  },
  {
    item: 'Forecast Variance %',
    status: 'partially_available_now',
    sourceSystem: 'Forecast / Latest Estimate upload or planning model',
    businessOwner: 'FP&A',
    fallback: "Hide KPI and show 'Forecast not configured' in admin/planning context"
  },
  {
    item: 'Forecast Accuracy %',
    status: 'not_available_now_as_governed_kpi',
    sourceSystem: 'Forecast history / versioned planning model',
    businessOwner: 'FP&A',
    fallback: 'Release 2 only; do not show in Release 1 if history is missing'
  },
  {
    item: 'Close Cycle Days',
    status: 'partially_available_now',
    sourceSystem: 'Close calendar / finance close tracker / workflow log',
    businessOwner: 'Group Controller',
    fallback: 'Hide KPI until close target and timestamps are configured'
  },
  {
    item: 'Post-Close Adjustment Value',
    status: 'partially_available_now',
    sourceSystem: 'Journal log / close adjustment register',
    businessOwner: 'Group Controller',
    fallback: 'Hide KPI until structured adjustment log exists'
  },
  {
    item: 'Post-Close Adjustment Count',
    status: 'partially_available_now',
    sourceSystem: 'Journal log / close adjustment register',
    businessOwner: 'Group Controller',
    fallback: 'Hide KPI until structured adjustment log exists'
  }
];

export const DATA_FIELD_PREREQUISITES = {
  receivablesPayablesVintageHeatmap: ['invoice_id', 'invoice_or_origination_date', 'due_date', 'amount_outstanding_by_reporting_cut', 'aging_status_by_period'],
  assetAgeDistribution: ['asset_id', 'capitalization_or_acquisition_date', 'gross_value', 'accumulated_depreciation', 'useful_life_or_governed_proxy'],
  forecastAccuracy: ['versioned_forecast_history', 'submission_timestamps', 'controlled_forecast_methodology']
} as const;

export const KPI_DEFINITION_RULES: Record<string, KpiDefinitionRule> = {
  'Inventory Days': {
    businessDefinition: 'Historic finance-based holding-days ratio.',
    formula: 'average inventory / average daily COGS over the selected historical period',
    difference: 'Backward-looking, finance-oriented measure of how long inventory is held relative to cost flow.',
    audience: ['finance_management']
  },
  'Inventory Days on Hand': {
    businessDefinition: 'Operational stock-cover measure.',
    formula: 'usable inventory / expected daily demand or issues over the selected operational reference window',
    difference: 'Forward-looking operational sufficiency measure, not historic cost-flow efficiency.',
    audience: ['executive', 'finance_management']
  },
  'Inventory Turn Days': {
    businessDefinition: 'Day-form complement of Inventory Turnover.',
    formula: '365 / Inventory Turnover, or equivalent for the selected period',
    difference: 'Derivative of turnover ratio, used for ratio interpretation.',
    audience: ['finance_management', 'analyst']
  },
  'Inventory Coverage Days': {
    businessDefinition: 'Forward-looking stock sufficiency against forecast or required demand.',
    formula: 'available inventory / projected daily requirement over planning horizon',
    difference: 'Planning-oriented coverage measure; may differ from operational days on hand if forecast horizon differs.',
    audience: ['specialist', 'finance_management']
  },
  'Current Ratio': {
    businessDefinition: 'Raw accounting liquidity ratio.',
    formula: 'Total Current Assets / Total Current Liabilities',
    difference: 'Raw statement ratio with no embedded governance treatment.',
    audience: ['executive', 'finance_management']
  },
  'Current Ratio Governed': {
    businessDefinition: 'Current Ratio displayed against policy/covenant bands.',
    formula: 'same core calculation as Current Ratio unless approved adjustments are configured',
    difference: 'Same base ratio, different governance and display context.',
    audience: ['executive', 'finance_management']
  },
  'Operating Cash Flow': {
    businessDefinition: 'Cash generated or consumed by core operations during the period.',
    formula: 'governed cash flow statement operating section result',
    difference: 'Direct cash KPI, not profit proxy and not a ratio.',
    audience: ['executive', 'finance_management']
  },
  'Free Cash Flow': {
    businessDefinition: 'Cash generated after funding cash capex.',
    formula: 'Operating Cash Flow minus cash Capex paid for PPE and Intangibles',
    difference: 'Investment-aware cash KPI, not just operating cash generation.',
    audience: ['executive', 'finance_management']
  },
  'Cash Conversion Ratio': {
    businessDefinition: 'Relationship between profit generation and operating cash realization.',
    formula: 'Operating Cash Flow / EBITDA unless tenant governance explicitly changes the base',
    difference: 'Ratio linking earnings quality and cash generation; not a cash balance or margin KPI.',
    audience: ['executive', 'finance_management']
  },
  'Operating Cashflow Margin': {
    businessDefinition: 'Operating cash generation relative to revenue.',
    formula: 'Operating Cash Flow / Revenue',
    difference: 'Revenue-efficiency ratio, not profit-to-cash conversion ratio.',
    audience: ['executive', 'finance_management']
  },
  'Net Debt to EBITDA': {
    businessDefinition: 'Leverage ratio showing debt burden relative to earnings capacity.',
    formula: 'Net Debt / EBITDA',
    difference: 'Leverage fitness measure; benchmark is the whole point of the KPI.',
    audience: ['executive', 'finance_management']
  }
};

export const KPI_DEFINITION_NOTES = {
  covenantEbitdaRule:
    'If a tenant uses covenant EBITDA instead of accounting EBITDA, the product must distinguish the basis clearly and threshold logic must use the governed covenant basis where applicable.'
} as const;

export const EVIDENCE_EXPECTATIONS: Record<string, EvidenceExpectation> = {
  'VAT At Risk Value': {
    supportingRecords: ['flagged transaction records', 'tax classification', 'reason/exposure tag', 'related filing period'],
    commentaryRequired: 'yes',
    ownerStatusRequired: 'yes',
    drillTarget: ['transaction-level exposure list', 'tax rule category', 'entity/legal unit', 'remediation status']
  },
  'VAT Recon Difference': {
    supportingRecords: ['filing totals', 'ledger totals', 'reconciliation bridge', 'exception lines'],
    commentaryRequired: 'yes',
    ownerStatusRequired: 'yes',
    drillTarget: ['recon bridge', 'mismatched lines', 'entity/legal unit', 'open resolution items']
  },
  'VAT Late Filings': {
    supportingRecords: ['filing calendar', 'expected submission date', 'actual submission date', 'filing status'],
    commentaryRequired: 'yes',
    ownerStatusRequired: 'yes',
    drillTarget: ['filing-by-period list', 'jurisdiction/entity', 'days overdue', 'current status']
  },
  'AR Disputed Value': {
    supportingRecords: ['invoice-level dispute log', 'dispute reason', 'age', 'amount', 'customer'],
    commentaryRequired: 'yes',
    ownerStatusRequired: 'yes',
    drillTarget: ['disputed invoices', 'customer', 'reason category', 'owner', 'resolution status']
  },
  'AR Overdue %': {
    supportingRecords: ['aged receivables ledger', 'customer balances', 'invoice age details'],
    commentaryRequired: 'recommended_when_threshold_breached',
    ownerStatusRequired: 'recommended_when_threshold_breached',
    drillTarget: ['overdue customer ranking', 'overdue invoices', 'bucket distribution']
  },
  'Inventory Valuation Difference': {
    supportingRecords: ['count vs system valuation reconciliation', 'location/category variance', 'adjustment journal references'],
    commentaryRequired: 'yes',
    ownerStatusRequired: 'yes',
    drillTarget: ['site/location', 'sku/category', 'variance reason', 'adjustment owner/status']
  },
  'Obsolete Inventory Value': {
    supportingRecords: ['aged stock listing', 'sku/category', 'aging logic', 'reserve/provision linkage'],
    commentaryRequired: 'yes',
    ownerStatusRequired: 'yes',
    drillTarget: ['sku/category listing', 'age band', 'reserve status', 'inventory owner']
  },
  'Asset Reconciliation Difference': {
    supportingRecords: ['fixed asset register total', 'GL balance', 'category/entity reconciliation', 'recon differences by class'],
    commentaryRequired: 'yes',
    ownerStatusRequired: 'yes',
    drillTarget: ['asset category', 'entity', 'recon bridge', 'exception owner/status']
  },
  'Idle Assets Value': {
    supportingRecords: ['asset list', 'idle classification', 'last utilization or status update', 'location/business owner'],
    commentaryRequired: 'yes',
    ownerStatusRequired: 'yes',
    drillTarget: ['asset list', 'asset class', 'location', 'owner', 'idle duration']
  },
  'Impairment Value': {
    supportingRecords: ['impairment assessment', 'asset or CGU references', 'approval memo', 'journal references'],
    commentaryRequired: 'yes_when_material',
    ownerStatusRequired: 'yes',
    drillTarget: ['impaired asset/CGU list', 'period', 'approval/evidence documents', 'journal entry link']
  },
  'Post-Close Adjustment Value': {
    supportingRecords: ['post-close journal list', 'amount', 'account', 'reason', 'approval trail'],
    commentaryRequired: 'yes',
    ownerStatusRequired: 'yes',
    drillTarget: ['journal list', 'adjustment type', 'approver', 'posting date', 'close status']
  },
  'Post-Close Adjustment Count': {
    supportingRecords: ['same adjustment register as above'],
    commentaryRequired: 'recommended',
    ownerStatusRequired: 'yes',
    drillTarget: ['adjustment register', 'count by type', 'count by owner', 'count by business unit/entity']
  }
};

export const GENERAL_EVIDENCE_RULE =
  'If a KPI is evidence-heavy, the product must support drill to records or at least drill to an evidence summary panel, not just a static number.';

export const RELEASE_PRIORITY_RULES: ReleasePriorityRule[] = [
  {
    item: 'Financial Story Strip',
    priority: 'committed_premium_first_production_window',
    notes: 'Prototype may use six-card placeholder; production must use Story Strip'
  },
  {
    item: 'Dual-mode Income Statement bridge',
    priority: 'committed_premium_first_production_window',
    notes: 'If budget line detail is missing, Release 1 uses actuals-only bridge'
  },
  {
    item: 'Profit-to-Cash Reconciliation Strip',
    priority: 'committed_premium_first_production_window',
    notes: 'If governed movement logic is missing, Release 1 uses cash waterfall only'
  },
  {
    item: 'Receivables vintage heatmap',
    priority: 'conditional_on_data_confirmation',
    notes: 'Build only with invoice-level history'
  },
  {
    item: 'Payables vintage heatmap',
    priority: 'conditional_on_data_confirmation',
    notes: 'Build only with invoice-level history'
  },
  {
    item: 'Asset Age Distribution',
    priority: 'conditional_on_data_confirmation',
    notes: 'Build only with useful life or governed proxy'
  },
  {
    item: 'Forecast Variance %',
    priority: 'conditional_on_data_confirmation',
    notes: 'Release 1 only if forecast data is governed and loaded'
  },
  {
    item: 'Forecast Accuracy %',
    priority: 'later_release_only',
    notes: 'Release 2 after forecast version history exists'
  },
  {
    item: 'Process Quality page',
    priority: 'mandatory_support_page_first_live_release',
    notes: 'KPI activation conditional on data/log readiness'
  },
  {
    item: 'Evidence Center',
    priority: 'mandatory_first_live_release',
    notes: 'Required for trust and drill support across sensitive KPIs'
  }
];

export const RELEASE_NOTES = {
  baselineMustNotBlock: 'Release 1 baseline must not be blocked by later premium visuals.',
  premiumFallback: 'Premium visuals without data must fall back cleanly.',
  inactiveKpiRule: 'Do not expose inactive KPIs on core pages unless the product can explain why they are unavailable.'
} as const;

export const USER_ROLES = ['Executive', 'Finance Manager / Controller', 'Specialist', 'Admin / Support'] as const;

export const ROLE_ACCESS_RULES: Record<string, string[]> = {
  Executive: ['read_only_core_finance_pages', 'read_only_summary_evidence_where_permitted', 'no_configuration_rights'],
  'Finance Manager / Controller': [
    'full_access_core_finance_pages',
    'access_evidence_center',
    'access_process_quality',
    'access_commentary_and_evidence_workflows',
    'no_unrestricted_system_admin_by_default'
  ],
  Specialist: ['full_access_assigned_specialist_pages', 'access_detail_grids_and_anomaly_views_in_domain', 'limited_access_outside_domain_unless_granted'],
  'Admin / Support': ['configuration', 'user_role_management', 'thresholds_policies', 'schedules', 'audit_trail', 'system_level_support_views']
};

export const RESTRICTED_AREA_RULES: Record<string, ProductAreaAccessRule> = {
  'Evidence Center': {
    Executive: 'summary_only_or_restricted_read_by_policy',
    'Finance Manager / Controller': 'yes',
    Specialist: 'yes_domain_limited_where_needed',
    'Admin / Support': 'yes'
  },
  'Threshold and Policy Configuration': {
    Executive: 'no',
    'Finance Manager / Controller': 'designated_policy_owners_only',
    Specialist: 'no_by_default',
    'Admin / Support': 'yes_with_governance_controls'
  },
  'Budget Upload and Configuration': {
    Executive: 'no',
    'Finance Manager / Controller': 'fpa_or_designated_controllers_only',
    Specialist: 'no_by_default',
    'Admin / Support': 'yes_where_operationally_needed'
  },
  'Audit Trail': {
    Executive: 'no_by_default',
    'Finance Manager / Controller': 'read_only_for_designated_governance_roles',
    Specialist: 'no_by_default',
    'Admin / Support': 'yes'
  },
  'Report Builder / Export Scheduler': {
    Executive: 'curated_exports_only_no_build_rights_by_default',
    'Finance Manager / Controller': 'yes',
    Specialist: 'limited_by_role',
    'Admin / Support': 'yes'
  },
  'Process Quality support page': {
    Executive: 'summary_via_compliance_or_control_signal_direct_page_access_optional_and_usually_read_only',
    'Finance Manager / Controller': 'yes',
    Specialist: 'close_team_or_process_owners_only',
    'Admin / Support': 'yes'
  }
};

export const IMPLEMENTATION_GUARDRAILS = [
  'Do not create new KPI meanings in frontend.',
  'Do not invent thresholds or benchmark logic.',
  'Do not add extra hero cards because space exists.',
  'Do not build advanced visuals without verifying the required grain.',
  'Keep support/admin pages out of the main finance navigation.',
  'Use neutral states where governance is missing.',
  'Evidence-heavy KPIs must support proof, not just display.',
  'The product must look like one premium system, not ten separate dashboards.'
] as const;

export function getExecutiveBenchmarkRule(kpi: string) {
  return EXECUTIVE_BENCHMARK_RULES.find((rule) => rule.kpi === kpi);
}

export function getThresholdRule(kpi: string) {
  return THRESHOLD_RULES.find((rule) => rule.kpi === kpi);
}

export function getDataReadinessRule(item: string) {
  return DATA_READINESS_RULES.find((rule) => rule.item === item);
}

export function getReleasePriority(item: string) {
  return RELEASE_PRIORITY_RULES.find((rule) => rule.item === item);
}

export function getEvidenceExpectation(kpi: string) {
  return EVIDENCE_EXPECTATIONS[kpi];
}
