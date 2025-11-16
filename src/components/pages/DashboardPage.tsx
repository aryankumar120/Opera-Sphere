import React, { useState } from 'react';
import { PortfolioData } from '../../data/types';
import { MetricCard } from '../MetricCards';
import { generateRuleBasedInsights } from '../../utils/insightGenerator';
import { formatCurrency, formatPercentage, exportToCSV } from '../../utils/formatters';
import { TrendingUp, Users, DollarSign, Target, Download, Info } from 'lucide-react';
import * as XLSX from 'xlsx';

interface DashboardPageProps {
  portfolioData: PortfolioData;
  isLoadingData?: boolean;
  onFileUpload?: (file: File) => void;
}

export const DashboardPage: React.FC<DashboardPageProps> = ({ portfolioData, isLoadingData = false, onFileUpload }) => {
  const insights = generateRuleBasedInsights(portfolioData.clients);
  const [showHealthLegend, setShowHealthLegend] = useState(false);

  // Calculate portfolio-level metrics
  const totalMRR = portfolioData.clients.reduce((sum, client) => sum + client.mrr, 0);
  const totalPipeline = portfolioData.clients.reduce((sum, client) => sum + client.pipeline_value, 0);
  const avgConversionRate = portfolioData.clients.reduce((sum, client) => sum + client.conversion_rate, 0) / portfolioData.clients.length;
  const avgGrowthRate = portfolioData.clients.reduce((sum, client) => sum + client.growth_rate, 0) / portfolioData.clients.length;

  // CSV Export handler
  const handleExportCSV = () => {
    const exportData = portfolioData.clients.map(client => ({
      'Client Name': client.client_name,
      'Client ID': client.client_id,
      'Industry': client.industry,
      'MRR': client.mrr,
      'Pipeline Value': client.pipeline_value,
      'Growth Rate (%)': client.growth_rate,
      'Leads': client.leads_count,
      'Conversions': client.conversions_count,
      'Conversion Rate (%)': client.conversion_rate,
      'CAC': client.cac,
      'Status': client.status,
    }));

    exportToCSV(exportData, `portfolio_export_${new Date().toISOString().split('T')[0]}.csv`);
  };

  return (
    <div>
      {/* Page Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">Portfolio Dashboard</h1>
        <p className="text-slate-500 dark:text-slate-400">Monitor your portfolio performance and client health</p>
      </div>

      {/* File Upload Section - Full Width with Animation */}
      {onFileUpload && (
        <div className="mb-8">
          {/* Upload Box */}
          <div className="relative group">
            <input
              type="file"
              accept=".xlsx,.xls"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) {
                  onFileUpload(file);
                  e.target.value = '';
                }
              }}
              className="hidden"
              id="excel-upload-main"
              disabled={isLoadingData}
            />
            <label
              htmlFor="excel-upload-main"
              className={`flex flex-col items-center justify-center h-64 border-2 border-dashed rounded-xl transition-all cursor-pointer
                ${isLoadingData
                  ? 'border-slate-300 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-900/20 cursor-not-allowed'
                  : 'border-slate-300 dark:border-slate-700 bg-slate-50/30 dark:bg-slate-900/10 hover:bg-slate-100/50 dark:hover:bg-slate-800/30 hover:border-blue-400 dark:hover:border-blue-500 hover:scale-[1.01]'
                }`}
            >
              {isLoadingData ? (
                <>
                  <div className="w-12 h-12 border-4 rounded-full border-blue-500 border-t-transparent animate-spin mb-4"></div>
                  <span className="text-lg font-semibold text-slate-900 dark:text-white">Processing...</span>
                  <span className="text-sm text-slate-500 dark:text-slate-400 mt-2">Please wait while we process your file</span>
                </>
              ) : (
                <>
                  <div className="w-16 h-16 mb-4 text-blue-500 dark:text-blue-400 animate-bounce">
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" className="w-full h-full">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                    </svg>
                  </div>
                  <span className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Upload here</span>
                  <span className="text-sm text-slate-500 dark:text-slate-400">Click to browse or drag and drop your Excel file</span>
                  <span className="text-xs text-slate-400 dark:text-slate-500 mt-2">Supported formats: .xlsx, .xls</span>
                </>
              )}
            </label>
          </div>

          {/* Action Buttons Below Upload Box */}
          <div className="flex justify-center gap-4 mt-6">
            <button
              onClick={() => {
                const templateData = [
                  {
                    client_id: 'client_001',
                    client_name: 'Example Corp',
                    industry: 'SaaS',
                    mrr: 50000,
                    pipeline_value: 150000,
                    leads_count: 120,
                    conversions_count: 8,
                    conversion_rate: 6.67,
                    cac: 800,
                    growth_rate: 15.5,
                    status: 'healthy'
                  },
                  {
                    client_id: 'client_002',
                    client_name: 'Tech Startup Inc',
                    industry: 'AI/ML',
                    mrr: 35000,
                    pipeline_value: 80000,
                    leads_count: 85,
                    conversions_count: 4,
                    conversion_rate: 4.71,
                    cac: 950,
                    growth_rate: -8.3,
                    status: 'at-risk'
                  }
                ];
                const ws = XLSX.utils.json_to_sheet(templateData);
                const wb = XLSX.utils.book_new();
                XLSX.utils.book_append_sheet(wb, ws, 'Clients');
                XLSX.writeFile(wb, 'revops_template.xlsx');
              }}
              className="flex items-center gap-2 px-6 py-3 border-2 border-slate-300 dark:border-slate-700 bg-transparent hover:bg-slate-100/50 dark:hover:bg-slate-800/30 text-slate-900 dark:text-white rounded-lg font-medium transition-all"
            >
              <Download className="w-4 h-4" />
              Template
            </button>

            <button
              onClick={handleExportCSV}
              className="flex items-center gap-2 px-6 py-3 border-2 border-slate-300 dark:border-slate-700 bg-transparent hover:bg-slate-100/50 dark:hover:bg-slate-800/30 text-slate-900 dark:text-white rounded-lg font-medium transition-all"
            >
              <Download className="w-4 h-4" />
              Export CSV
            </button>

            <div className="relative">
              <button
                onClick={() => setShowHealthLegend(!showHealthLegend)}
                className="flex items-center gap-2 px-6 py-3 border-2 border-slate-300 dark:border-slate-700 bg-transparent hover:bg-slate-100/50 dark:hover:bg-slate-800/30 text-slate-900 dark:text-white rounded-lg font-medium transition-all"
              >
                <Info className="w-4 h-4" />
                Legend
              </button>

              {showHealthLegend && (
                <div className="absolute left-0 z-50 mt-2 w-80 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl shadow-xl p-5">
                  <h3 className="font-semibold text-slate-900 dark:text-white mb-4">Client Health Status</h3>

                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <div className="w-3 h-3 rounded-full bg-emerald-500 mt-1.5 flex-shrink-0"></div>
                      <div>
                        <p className="font-medium text-slate-900 dark:text-white text-sm">Excellent</p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">Growth &gt; 20% with healthy pipeline</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-3 h-3 rounded-full bg-blue-500 mt-1.5 flex-shrink-0"></div>
                      <div>
                        <p className="font-medium text-slate-900 dark:text-white text-sm">Strong Growth</p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">Growth 10-20% with good metrics</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-3 h-3 rounded-full bg-slate-500 mt-1.5 flex-shrink-0"></div>
                      <div>
                        <p className="font-medium text-slate-900 dark:text-white text-sm">Healthy</p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">Growth 5-10% or stable</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-3 h-3 rounded-full bg-amber-500 mt-1.5 flex-shrink-0"></div>
                      <div>
                        <p className="font-medium text-slate-900 dark:text-white text-sm">At Risk</p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">Decline -5% to -10% or low pipeline</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-3 h-3 rounded-full bg-red-500 mt-1.5 flex-shrink-0"></div>
                      <div>
                        <p className="font-medium text-slate-900 dark:text-white text-sm">Needs Attention</p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">Severe decline &gt; -10%</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <MetricCard
          label="Total MRR"
          value={formatCurrency(totalMRR)}
          icon={<DollarSign className="w-6 h-6" />}
          gradient="blue"
          trend="up"
          trendValue="+12.5%"
        />
        <MetricCard
          label="Total Pipeline"
          value={formatCurrency(totalPipeline)}
          icon={<Target className="w-6 h-6" />}
          gradient="purple"
          trend="up"
          trendValue="+8.2%"
        />
        <MetricCard
          label="Avg Growth Rate"
          value={formatPercentage(avgGrowthRate)}
          icon={<TrendingUp className="w-6 h-6" />}
          gradient="green"
          trendValue={avgGrowthRate > 0 ? 'Positive' : 'Negative'}
        />
        <MetricCard
          label="Avg Conversion"
          value={formatPercentage(avgConversionRate)}
          icon={<Users className="w-6 h-6" />}
          gradient="orange"
          trendValue="+2.1%"
        />
      </div>

      {/* AI Insights & Alerts - Full Width */}
      <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-6 mb-8">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
          </svg>
          AI Insights & Alerts
        </h2>

        {isLoadingData ? (
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="animate-pulse">
                <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-3/4 mb-2"></div>
                <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-full mb-1"></div>
                <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-5/6"></div>
              </div>
            ))}
          </div>
        ) : insights.length === 0 ? (
          <div className="text-center py-8 text-slate-500 dark:text-slate-400">
            <p>No insights available at the moment.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {insights.map((insight, index) => {
              const getIconColor = (severity: string) => {
                switch (severity) {
                  case 'critical': return 'text-red-500';
                  case 'warning': return 'text-amber-500';
                  case 'success': return 'text-emerald-500';
                  default: return 'text-blue-500';
                }
              };

              return (
                <div
                  key={index}
                  className={`border-l-4 rounded-lg p-4 bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 ${
                    insight.severity === 'critical' ? 'border-l-red-500' :
                    insight.severity === 'warning' ? 'border-l-amber-500' :
                    'border-l-emerald-500'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className={`flex-shrink-0 mt-1 ${getIconColor(insight.severity)}`}>
                      {insight.severity === 'critical' && (
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      )}
                      {insight.severity === 'warning' && (
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                        </svg>
                      )}
                      {insight.severity === 'success' && (
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      )}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <h4 className="font-bold text-slate-900 dark:text-white">{insight.title}</h4>
                        <span className="text-xs font-medium px-2 py-1 rounded bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                          {insight.client}
                        </span>
                      </div>
                      <p className="text-sm text-slate-700 dark:text-slate-300 mb-3">{insight.message}</p>
                      <div className="flex items-start gap-2 p-3 bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700">
                        <svg className="w-4 h-4 flex-shrink-0 mt-0.5 text-slate-600 dark:text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                        </svg>
                        <p className="text-xs font-medium text-slate-600 dark:text-slate-400">{insight.recommendation}</p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
