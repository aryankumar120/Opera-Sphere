import React from 'react';
import { PortfolioData } from '../../data/types';
import { exportToCSV } from '../../utils/formatters';
import { Download, FileText, TrendingUp, Calendar } from 'lucide-react';

interface ReportsPageProps {
  portfolioData: PortfolioData;
}

export const ReportsPage: React.FC<ReportsPageProps> = ({ portfolioData }) => {
  const handleExportAllClients = () => {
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

    exportToCSV(exportData, `all_clients_${new Date().toISOString().split('T')[0]}.csv`);
  };

  const handleExportHealthy = () => {
    const healthyClients = portfolioData.clients.filter(c => c.status === 'healthy');
    const exportData = healthyClients.map(client => ({
      'Client Name': client.client_name,
      'Client ID': client.client_id,
      'Industry': client.industry,
      'MRR': client.mrr,
      'Growth Rate (%)': client.growth_rate,
    }));

    exportToCSV(exportData, `healthy_clients_${new Date().toISOString().split('T')[0]}.csv`);
  };

  const handleExportAtRisk = () => {
    const atRiskClients = portfolioData.clients.filter(c => c.status === 'at-risk' || c.status === 'critical');
    const exportData = atRiskClients.map(client => ({
      'Client Name': client.client_name,
      'Client ID': client.client_id,
      'Industry': client.industry,
      'MRR': client.mrr,
      'Growth Rate (%)': client.growth_rate,
      'Status': client.status,
    }));

    exportToCSV(exportData, `at_risk_clients_${new Date().toISOString().split('T')[0]}.csv`);
  };

  const handleExportSummary = () => {
    const totalMRR = portfolioData.clients.reduce((sum, client) => sum + client.mrr, 0);
    const totalPipeline = portfolioData.clients.reduce((sum, client) => sum + client.pipeline_value, 0);
    const avgGrowth = portfolioData.clients.reduce((sum, client) => sum + client.growth_rate, 0) / portfolioData.clients.length;

    const exportData = [{
      'Report Date': new Date().toISOString().split('T')[0],
      'Total Clients': portfolioData.clients.length,
      'Total MRR': totalMRR,
      'Total Pipeline': totalPipeline,
      'Average Growth Rate': avgGrowth,
      'Healthy Clients': portfolioData.clients.filter(c => c.status === 'healthy').length,
      'At Risk Clients': portfolioData.clients.filter(c => c.status === 'at-risk').length,
      'Critical Clients': portfolioData.clients.filter(c => c.status === 'critical').length,
    }];

    exportToCSV(exportData, `portfolio_summary_${new Date().toISOString().split('T')[0]}.csv`);
  };

  return (
    <div>
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">Reports</h1>
        <p className="text-slate-500 dark:text-slate-400">Generate and export portfolio reports</p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-6">
          <div className="flex items-center gap-3 mb-2">
            <FileText className="w-5 h-5 text-blue-500" />
            <h3 className="text-sm font-semibold text-slate-600 dark:text-slate-400">Total Reports</h3>
          </div>
          <p className="text-3xl font-bold text-slate-900 dark:text-white">4</p>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Available exports</p>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-6">
          <div className="flex items-center gap-3 mb-2">
            <Calendar className="w-5 h-5 text-green-500" />
            <h3 className="text-sm font-semibold text-slate-600 dark:text-slate-400">Last Updated</h3>
          </div>
          <p className="text-xl font-bold text-slate-900 dark:text-white">Today</p>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{new Date().toLocaleDateString()}</p>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-6">
          <div className="flex items-center gap-3 mb-2">
            <TrendingUp className="w-5 h-5 text-purple-500" />
            <h3 className="text-sm font-semibold text-slate-600 dark:text-slate-400">Data Points</h3>
          </div>
          <p className="text-3xl font-bold text-slate-900 dark:text-white">{portfolioData.clients.length}</p>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Active clients</p>
        </div>
      </div>

      {/* Export Options */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4">Available Reports</h2>

        {/* All Clients Report */}
        <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-6">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">All Clients Report</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
                Complete export of all client data including MRR, pipeline, conversion rates, and more.
              </p>
              <div className="flex items-center gap-4 text-xs text-slate-500 dark:text-slate-400">
                <span>{portfolioData.clients.length} clients</span>
                <span>•</span>
                <span>11 columns</span>
              </div>
            </div>
            <button
              onClick={handleExportAllClients}
              className="flex items-center gap-2 px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-medium transition-all"
            >
              <Download className="w-4 h-4" />
              Export CSV
            </button>
          </div>
        </div>

        {/* Portfolio Summary Report */}
        <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-6">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Portfolio Summary</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
                High-level summary with total MRR, pipeline, growth rates, and client health distribution.
              </p>
              <div className="flex items-center gap-4 text-xs text-slate-500 dark:text-slate-400">
                <span>1 summary row</span>
                <span>•</span>
                <span>8 metrics</span>
              </div>
            </div>
            <button
              onClick={handleExportSummary}
              className="flex items-center gap-2 px-4 py-2 bg-purple-500 hover:bg-purple-600 text-white rounded-lg font-medium transition-all"
            >
              <Download className="w-4 h-4" />
              Export CSV
            </button>
          </div>
        </div>

        {/* Healthy Clients Report */}
        <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-6">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Healthy Clients Report</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
                Export only clients marked as healthy with positive growth metrics.
              </p>
              <div className="flex items-center gap-4 text-xs text-slate-500 dark:text-slate-400">
                <span>{portfolioData.clients.filter(c => c.status === 'healthy').length} clients</span>
                <span>•</span>
                <span>5 columns</span>
              </div>
            </div>
            <button
              onClick={handleExportHealthy}
              className="flex items-center gap-2 px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg font-medium transition-all"
            >
              <Download className="w-4 h-4" />
              Export CSV
            </button>
          </div>
        </div>

        {/* At Risk Clients Report */}
        <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-6">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">At Risk Clients Report</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
                Export clients marked as at-risk or critical that require immediate attention.
              </p>
              <div className="flex items-center gap-4 text-xs text-slate-500 dark:text-slate-400">
                <span>{portfolioData.clients.filter(c => c.status === 'at-risk' || c.status === 'critical').length} clients</span>
                <span>•</span>
                <span>6 columns</span>
              </div>
            </div>
            <button
              onClick={handleExportAtRisk}
              className="flex items-center gap-2 px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white rounded-lg font-medium transition-all"
            >
              <Download className="w-4 h-4" />
              Export CSV
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
