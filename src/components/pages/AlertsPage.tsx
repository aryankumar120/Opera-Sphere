import React from 'react';
import { PortfolioData } from '../../data/types';
import { generateRuleBasedInsights } from '../../utils/insightGenerator';
import { AlertCircle, AlertTriangle, CheckCircle, Lightbulb } from 'lucide-react';

interface AlertsPageProps {
  portfolioData: PortfolioData;
}

export const AlertsPage: React.FC<AlertsPageProps> = ({ portfolioData }) => {
  const insights = generateRuleBasedInsights(portfolioData.clients);

  const criticalAlerts = insights.filter(i => i.severity === 'critical');
  const warningAlerts = insights.filter(i => i.severity === 'warning');
  const successAlerts = insights.filter(i => i.severity === 'success');

  const getInsightIcon = (severity: string) => {
    switch (severity) {
      case 'critical':
        return <AlertCircle className="w-5 h-5" />;
      case 'warning':
        return <AlertTriangle className="w-5 h-5" />;
      case 'success':
        return <CheckCircle className="w-5 h-5" />;
      default:
        return <Lightbulb className="w-5 h-5" />;
    }
  };

  const getInsightColor = (severity: string) => {
    switch (severity) {
      case 'critical':
        return 'border-l-red-500 bg-red-50 dark:bg-red-900/10';
      case 'warning':
        return 'border-l-amber-500 bg-amber-50 dark:bg-amber-900/10';
      case 'success':
        return 'border-l-emerald-500 bg-emerald-50 dark:bg-emerald-900/10';
      default:
        return 'border-l-blue-500 bg-blue-50 dark:bg-blue-900/10';
    }
  };

  const getIconColor = (severity: string) => {
    switch (severity) {
      case 'critical':
        return 'text-red-500';
      case 'warning':
        return 'text-amber-500';
      case 'success':
        return 'text-emerald-500';
      default:
        return 'text-blue-500';
    }
  };

  return (
    <div>
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">Alerts & Insights</h1>
        <p className="text-slate-500 dark:text-slate-400">AI-powered insights and alerts for your portfolio</p>
      </div>

      {/* Alert Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-red-100 dark:bg-red-900/20 rounded-lg">
              <AlertCircle className="w-5 h-5 text-red-500" />
            </div>
            <h3 className="text-sm font-semibold text-slate-600 dark:text-slate-400">Critical</h3>
          </div>
          <p className="text-3xl font-bold text-slate-900 dark:text-white">{criticalAlerts.length}</p>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-amber-100 dark:bg-amber-900/20 rounded-lg">
              <AlertTriangle className="w-5 h-5 text-amber-500" />
            </div>
            <h3 className="text-sm font-semibold text-slate-600 dark:text-slate-400">Warnings</h3>
          </div>
          <p className="text-3xl font-bold text-slate-900 dark:text-white">{warningAlerts.length}</p>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-emerald-100 dark:bg-emerald-900/20 rounded-lg">
              <CheckCircle className="w-5 h-5 text-emerald-500" />
            </div>
            <h3 className="text-sm font-semibold text-slate-600 dark:text-slate-400">Success</h3>
          </div>
          <p className="text-3xl font-bold text-slate-900 dark:text-white">{successAlerts.length}</p>
        </div>
      </div>

      {/* All Alerts */}
      <div className="space-y-6">
        {criticalAlerts.length > 0 && (
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Critical Alerts</h2>
            <div className="space-y-3">
              {criticalAlerts.map((insight, index) => (
                <div
                  key={index}
                  className={`border-l-4 rounded-lg p-4 ${getInsightColor(insight.severity)} border border-slate-200 dark:border-slate-700`}
                >
                  <div className="flex items-start gap-3">
                    <div className={`flex-shrink-0 ${getIconColor(insight.severity)}`}>
                      {getInsightIcon(insight.severity)}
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
                        <Lightbulb className="w-4 h-4 flex-shrink-0 mt-0.5 text-slate-600 dark:text-slate-400" />
                        <p className="text-xs font-medium text-slate-600 dark:text-slate-400">{insight.recommendation}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {warningAlerts.length > 0 && (
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Warnings</h2>
            <div className="space-y-3">
              {warningAlerts.map((insight, index) => (
                <div
                  key={index}
                  className={`border-l-4 rounded-lg p-4 ${getInsightColor(insight.severity)} border border-slate-200 dark:border-slate-700`}
                >
                  <div className="flex items-start gap-3">
                    <div className={`flex-shrink-0 ${getIconColor(insight.severity)}`}>
                      {getInsightIcon(insight.severity)}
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
                        <Lightbulb className="w-4 h-4 flex-shrink-0 mt-0.5 text-slate-600 dark:text-slate-400" />
                        <p className="text-xs font-medium text-slate-600 dark:text-slate-400">{insight.recommendation}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {successAlerts.length > 0 && (
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Success Stories</h2>
            <div className="space-y-3">
              {successAlerts.map((insight, index) => (
                <div
                  key={index}
                  className={`border-l-4 rounded-lg p-4 ${getInsightColor(insight.severity)} border border-slate-200 dark:border-slate-700`}
                >
                  <div className="flex items-start gap-3">
                    <div className={`flex-shrink-0 ${getIconColor(insight.severity)}`}>
                      {getInsightIcon(insight.severity)}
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
                        <Lightbulb className="w-4 h-4 flex-shrink-0 mt-0.5 text-slate-600 dark:text-slate-400" />
                        <p className="text-xs font-medium text-slate-600 dark:text-slate-400">{insight.recommendation}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
