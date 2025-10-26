import React from 'react';
import type { AnalysisResult } from '../types';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, Legend, ResponsiveContainer, Cell
} from 'recharts';

const MetricCard: React.FC<{ label: string; value: string | number }> = ({ label, value }) => (
  <div className="bg-gray-700/50 p-4 rounded-lg">
    <p className="text-sm text-gray-400">{label}</p>
    <p className="text-2xl font-bold text-white">{value}</p>
  </div>
);

const ImpactBadge: React.FC<{ impact: 'High' | 'Normal' | 'Low' }> = ({ impact }) => {
  const color = {
    High: 'bg-red-500/20 text-red-400',
    Normal: 'bg-yellow-500/20 text-yellow-400',
    Low: 'bg-green-500/20 text-green-400',
  }[impact];
  return <span className={`px-2 py-1 text-xs font-medium rounded-full ${color}`}>{impact}</span>;
};

const ActionBadge: React.FC<{ action: 'Sell' | 'Hold' | 'Buy' }> = ({ action }) => {
  const color = {
    Sell: 'bg-red-500/20 text-red-400',
    Hold: 'bg-gray-500/20 text-gray-400',
    Buy: 'bg-green-500/20 text-green-400',
  }[action];
  return <span className={`px-2 py-1 text-xs font-medium rounded-full ${color}`}>{action}</span>;
};

export const AnalysisResults: React.FC<{ result: AnalysisResult }> = ({ result }) => {
  const data = result?.results?.results;

  if (!data) {
    return (
      <div className="text-gray-300 bg-gray-800 p-6 rounded-lg">
        No analysis data available.
      </div>
    );
  }

  const metrics = data.quantitative_metrics || {};
  const confidence = data.confidence || {};
  const assetImpacts = data.asset_impacts || [];
  const allocationActions = data.portfolio_allocation_actions || [];
  const hedging = data.hedging_strategies || [];
  const longTerm = data.long_term_outlook || '';

  return (
    <div className="bg-gray-800 rounded-lg p-6 shadow-lg h-full overflow-y-auto space-y-8">
      <div>
        <h3 className="text-2xl font-bold mb-2 text-primary">
          Stress Test Analysis: <span className="text-white">{result?.results?.scenario_analyzed}</span>
        </h3>
        <div className="bg-gray-700 p-4 rounded-lg">
          <h4 className="font-semibold text-lg text-white mb-2">Summary</h4>
          <p className="text-gray-300">{data.summary}</p>
        </div>
      </div>

      {/* Quantitative Metrics */}
      <div>
        <h4 className="font-semibold text-lg text-white mb-2">Quantitative Metrics</h4>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <MetricCard label="Expected Drawdown" value={`${metrics.expected_drawdown ?? '-'}%`} />
          <MetricCard label="Volatility Change" value={`${metrics.expected_volatility_change ?? '-'}%`} />
          <MetricCard label="Sharpe Ratio Change" value={metrics.sharpe_ratio_change ?? '-'} />
          <MetricCard label="Alpha Estimate" value={`${metrics.alpha_estimate ?? '-'}%`} />
        </div>
      </div>

      {/* Confidence */}
      <div className="bg-gray-700 p-4 rounded-lg">
        <h4 className="font-semibold text-lg text-white mb-2">
          Confidence: <span className="text-primary">{confidence.level ?? 'N/A'}</span>
        </h4>
        <p className="text-gray-300">{confidence.rationale ?? 'No confidence rationale available.'}</p>
      </div>

      {/* Asset Impacts */}
      <div>
        <h4 className="font-semibold text-lg text-white mb-2">Asset Impacts & Rebalancing</h4>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-600">
            <thead className="bg-gray-700/50">
              <tr>
                <th className="py-3 px-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Ticker</th>
                <th className="py-3 px-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Impact</th>
                <th className="py-3 px-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Action</th>
                <th className="py-3 px-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Change</th>
                <th className="py-3 px-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Comment</th>
              </tr>
            </thead>
            <tbody className="bg-gray-800 divide-y divide-gray-700">
              {assetImpacts.map((asset) => (
                <tr key={asset._id}>
                  <td className="py-4 px-4 text-sm font-medium text-white">{asset.ticker}</td>
                  <td className="py-4 px-4 text-sm"><ImpactBadge impact={asset.impact} /></td>
                  <td className="py-4 px-4 text-sm"><ActionBadge action={asset.rebalancing.action} /></td>
                  <td className="py-4 px-4 text-sm text-gray-300">
                    {asset.rebalancing.percentage ? `${asset.rebalancing.percentage}%` : '-'}
                  </td>
                  <td className="py-4 px-4 text-sm text-gray-400 min-w-[300px]">
                    {asset.rebalancing.comment}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Portfolio Allocation Actions */}
      <div>
        <h4 className="font-semibold text-lg text-white mb-2">Portfolio Allocation Actions</h4>
        <div className="flex flex-col lg:flex-row gap-8">
          <div className="w-full lg:w-1/2 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={allocationActions}
                layout="vertical"
                margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis type="number" stroke="#9CA3AF" />
                <YAxis type="category" dataKey="category" width={80} stroke="#9CA3AF" />
                <Tooltip contentStyle={{ backgroundColor: '#1F2937', border: '1px solid #4B5563' }} />
                <Legend />
                <Bar dataKey="suggested_allocation_change_pct" name="Allocation Change %" fill="#8884d8">
                  {allocationActions.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={entry.suggested_allocation_change_pct > 0 ? '#22c55e' : '#ef4444'}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="w-full lg:w-1/2 space-y-2">
            {allocationActions.map(action => (
              <div key={action._id} className="bg-gray-700/50 p-3 rounded-md">
                <p className="font-semibold text-white">{action.category}</p>
                <p className="text-sm text-gray-400">{action.rationale}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Hedging + Long Term */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-gray-700 p-4 rounded-lg">
          <h4 className="font-semibold text-lg text-white mb-2">Hedging Strategies</h4>
          <ul className="list-disc list-inside space-y-2 text-gray-300">
            {hedging.map((strategy, i) => <li key={i}>{strategy}</li>)}
          </ul>
        </div>
        <div className="bg-gray-700 p-4 rounded-lg">
          <h4 className="font-semibold text-lg text-white mb-2">Long Term Outlook</h4>
          <p className="text-gray-300">{longTerm}</p>
        </div>
      </div>
    </div>
  );
};
