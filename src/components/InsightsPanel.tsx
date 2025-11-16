import React from 'react';
import { Insight } from '../data/types';
import { AlertCircle, AlertTriangle, CheckCircle, Lightbulb } from 'lucide-react';

interface InsightsPanelProps {
  insights: Insight[];
  loading?: boolean;
}

export const InsightsPanel: React.FC<InsightsPanelProps> = ({ insights, loading }) => {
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
        return 'bg-muted border-l-4 border-l-red-500 border-r border-t border-b border-border text-foreground';
      case 'warning':
        return 'bg-muted border-l-4 border-l-amber-500 border-r border-t border-b border-border text-foreground';
      case 'success':
        return 'bg-muted border-l-4 border-l-emerald-500 border-r border-t border-b border-border text-foreground';
      default:
        return 'bg-muted border-l-4 border-l-blue-500 border-r border-t border-b border-border text-foreground';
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

  if (loading) {
    return (
      <div className="bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 p-4">
        <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-3 flex items-center gap-2">
          <Lightbulb className="w-4 h-4" />
          AI Insights & Alerts
        </h3>
        <div className="space-y-2">
          {[1, 2, 3].map((i) => (
            <div key={i} className="animate-pulse">
              <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-3/4 mb-2"></div>
              <div className="h-2 bg-slate-200 dark:bg-slate-700 rounded w-full mb-1"></div>
              <div className="h-2 bg-slate-200 dark:bg-slate-700 rounded w-5/6"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 p-4">
      <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-3 flex items-center gap-2">
        <Lightbulb className="w-4 h-4" />
        AI Insights & Alerts
      </h3>

      {insights.length === 0 ? (
        <div className="text-center py-4 text-slate-500 dark:text-slate-400">
          <p className="text-xs">No insights available</p>
        </div>
      ) : (
        <div className="space-y-2 max-h-48 overflow-y-auto">
          {insights.slice(0, 3).map((insight, index) => (
            <div
              key={index}
              className={`border-l-2 rounded px-3 py-2 text-xs bg-slate-50 dark:bg-slate-900/50 ${
                insight.severity === 'critical' ? 'border-l-red-500' :
                insight.severity === 'warning' ? 'border-l-amber-500' :
                'border-l-emerald-500'
              }`}
            >
              <div className="flex items-start gap-2">
                <div className={`flex-shrink-0 mt-0.5 ${getIconColor(insight.severity)}`}>
                  {getInsightIcon(insight.severity)}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-slate-900 dark:text-white">{insight.title}</p>
                  <p className="text-slate-600 dark:text-slate-400 mt-0.5">{insight.message}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
