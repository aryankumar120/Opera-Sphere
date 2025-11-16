import React from 'react';

interface MetricCardProps {
  label: string;
  value: string | number;
  icon?: React.ReactNode;
  subtext?: string;
  trend?: 'up' | 'down' | 'neutral';
  trendValue?: string;
  gradient?: 'blue' | 'purple' | 'green' | 'orange' | 'red';
}

const gradients = {
  blue: 'from-blue-500/10 to-blue-600/10 border-blue-200 dark:border-blue-900',
  purple: 'from-purple-500/10 to-purple-600/10 border-purple-200 dark:border-purple-900',
  green: 'from-green-500/10 to-green-600/10 border-green-200 dark:border-green-900',
  orange: 'from-orange-500/10 to-orange-600/10 border-orange-200 dark:border-orange-900',
  red: 'from-red-500/10 to-red-600/10 border-red-200 dark:border-red-900',
};

const iconGradients = {
  blue: 'from-blue-500 to-blue-600',
  purple: 'from-purple-500 to-purple-600',
  green: 'from-green-500 to-green-600',
  orange: 'from-orange-500 to-orange-600',
  red: 'from-red-500 to-red-600',
};

export const MetricCard: React.FC<MetricCardProps> = ({
  label,
  value,
  icon,
  subtext,
  trend,
  trendValue,
  gradient = 'blue'
}) => {
  return (
    <div className={`bg-gradient-to-br ${gradients[gradient]} border rounded-2xl p-6 backdrop-blur-sm hover:shadow-lg transition-all duration-300`}>
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <p className="text-sm font-medium text-slate-600 dark:text-slate-400 mb-2">{label}</p>
          <p className="text-2xl font-bold text-slate-900 dark:text-white">{value}</p>
          {subtext && <p className="text-xs text-slate-500 dark:text-slate-500 mt-1">{subtext}</p>}
        </div>
        {icon && (
          <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${iconGradients[gradient]} flex items-center justify-center text-white/80`}>
            {icon}
          </div>
        )}
      </div>
      {trendValue && (
        <div className="flex items-center gap-2">
          <span className={`text-xs font-semibold ${
            trend === 'up' ? 'text-green-600 dark:text-green-400' :
            trend === 'down' ? 'text-red-600 dark:text-red-400' :
            'text-slate-600 dark:text-slate-400'
          }`}>
            {trendValue}
          </span>
          <span className="text-xs text-slate-500">vs last month</span>
        </div>
      )}
    </div>
  );
};

interface StatBoxProps {
  icon?: React.ReactNode;
  label: string;
  value: string | number;
  color: 'blue' | 'purple' | 'green' | 'orange' | 'red';
}

export const StatBox: React.FC<StatBoxProps> = ({ icon, label, value, color }) => {
  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl p-4 border border-slate-200 dark:border-slate-700 hover:shadow-md transition-all">
      <div className="flex items-center gap-3 mb-2">
        {icon && (
          <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${iconGradients[color]} flex items-center justify-center text-white/70`}>
            {icon}
          </div>
        )}
        <p className="text-xs font-medium text-slate-600 dark:text-slate-400">{label}</p>
      </div>
      <p className="text-xl font-bold text-slate-900 dark:text-white">{value}</p>
    </div>
  );
};

interface SectionTitleProps {
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
}

export const SectionTitle: React.FC<SectionTitleProps> = ({ title, subtitle, action }) => {
  return (
    <div className="flex items-center justify-between mb-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">{title}</h2>
        {subtitle && <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
};
