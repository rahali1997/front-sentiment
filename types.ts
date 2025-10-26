
export interface Holding {
  instrument: string;
  type: string;
  quantity: number;
  current_price: number;
}

export interface Portfolio {
  _id: string;
  name: string;
  manager: string;
  holdings: Holding[];
  createdAt: string;
}

export interface QuantitativeMetrics {
  expected_volatility_change: number;
  expected_drawdown: number;
  correlation_shift: string;
  sharpe_ratio_change: number;
  alpha_estimate: number;
}

export interface Confidence {
  level: string;
  rationale: string;
}

export interface Rebalancing {
  action: 'Sell' | 'Hold' | 'Buy';
  percentage: number;
  comment: string;
}

export interface AssetImpact {
  _id: string;
  ticker: string;
  impact: 'High' | 'Normal' | 'Low';
  rebalancing: Rebalancing;
}

export interface PortfolioAllocationAction {
  _id: string;
  category: string;
  suggested_allocation_change_pct: number;
  rationale: string;
}

export interface AnalysisData {
  summary: string;
  quantitative_metrics: QuantitativeMetrics;
  confidence: Confidence;
  asset_impacts: AssetImpact[];
  portfolio_allocation_actions: PortfolioAllocationAction[];
  hedging_strategies: string[];
  long_term_outlook: string;
}

export interface AnalysisResult {
  success: boolean;
  scenario_analyzed: string;
  portfolios_analyzed: string[];
  results: AnalysisData;
}
