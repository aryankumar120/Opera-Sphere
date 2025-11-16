import React from 'react';
import { PortfolioData } from '../../data/types';
import { formatCurrency, formatPercentage } from '../../utils/formatters';
import { TrendingUp, TrendingDown, DollarSign, Target, Users, BarChart3 } from 'lucide-react';

interface PortfolioPageProps {
  portfolioData: PortfolioData;
}

export const PortfolioPage: React.FC<PortfolioPageProps> = ({ portfolioData }) => {
  // Calculate metrics
  const totalMRR = portfolioData.clients.reduce((sum, client) => sum + client.mrr, 0);
  const totalPipeline = portfolioData.clients.reduce((sum, client) => sum + client.pipeline_value, 0);
  const totalLeads = portfolioData.clients.reduce((sum, client) => sum + client.leads_count, 0);
  const totalConversions = portfolioData.clients.reduce((sum, client) => sum + client.conversions_count, 0);
  const avgConversionRate = (totalConversions / totalLeads) * 100;
  const avgGrowthRate = portfolioData.clients.reduce((sum, client) => sum + client.growth_rate, 0) / portfolioData.clients.length;

  // Industry breakdown
  const industryBreakdown = portfolioData.clients.reduce((acc, client) => {
    if (!acc[client.industry]) {
      acc[client.industry] = { count: 0, mrr: 0 };
    }
    acc[client.industry].count++;
    acc[client.industry].mrr += client.mrr;
    return acc;
  }, {} as Record<string, { count: number; mrr: number }>);

  const sortedIndustries = Object.entries(industryBreakdown)
    .sort(([, a], [, b]) => b.mrr - a.mrr);

  return (
    <div>
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">Portfolio Overview</h1>
        <p className="text-slate-500 dark:text-slate-400">Comprehensive view of your entire portfolio</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-slate-600 dark:text-slate-400">Total Clients</h3>
            <Users className="w-5 h-5 text-blue-500" />
          </div>
          <p className="text-3xl font-bold text-slate-900 dark:text-white">{portfolioData.clients.length}</p>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-slate-600 dark:text-slate-400">Total MRR</h3>
            <DollarSign className="w-5 h-5 text-green-500" />
          </div>
          <p className="text-3xl font-bold text-slate-900 dark:text-white">{formatCurrency(totalMRR)}</p>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-slate-600 dark:text-slate-400">Total Pipeline</h3>
            <Target className="w-5 h-5 text-purple-500" />
          </div>
          <p className="text-3xl font-bold text-slate-900 dark:text-white">{formatCurrency(totalPipeline)}</p>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-slate-600 dark:text-slate-400">Avg Growth Rate</h3>
            {avgGrowthRate >= 0 ? (
              <TrendingUp className="w-5 h-5 text-emerald-500" />
            ) : (
              <TrendingDown className="w-5 h-5 text-red-500" />
            )}
          </div>
          <p className={`text-3xl font-bold ${avgGrowthRate >= 0 ? 'text-emerald-500' : 'text-red-500'}`}>
            {formatPercentage(avgGrowthRate)}
          </p>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-slate-600 dark:text-slate-400">Total Leads</h3>
            <BarChart3 className="w-5 h-5 text-orange-500" />
          </div>
          <p className="text-3xl font-bold text-slate-900 dark:text-white">{totalLeads.toLocaleString()}</p>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-slate-600 dark:text-slate-400">Avg Conversion</h3>
            <Target className="w-5 h-5 text-cyan-500" />
          </div>
          <p className="text-3xl font-bold text-slate-900 dark:text-white">{formatPercentage(avgConversionRate)}</p>
        </div>
      </div>

      {/* Industry Breakdown */}
      <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-6">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6">Industry Breakdown</h2>
        <div className="space-y-4">
          {sortedIndustries.map(([industry, data]) => (
            <div key={industry} className="flex items-center justify-between">
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-semibold text-slate-900 dark:text-white">{industry}</span>
                  <span className="text-sm text-slate-500 dark:text-slate-400">{data.count} clients</span>
                </div>
                <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2">
                  <div
                    className="bg-gradient-to-r from-blue-500 to-purple-600 h-2 rounded-full"
                    style={{ width: `${(data.mrr / totalMRR) * 100}%` }}
                  />
                </div>
              </div>
              <div className="ml-6 text-right">
                <p className="font-bold text-slate-900 dark:text-white">{formatCurrency(data.mrr)}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {formatPercentage((data.mrr / totalMRR) * 100)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
