import React, { useMemo, useState } from 'react';
import { PortfolioData } from '../../data/types';
import { ClientCard } from '../ClientCard';
import { SectionTitle, StatBox } from '../MetricCards';
import { searchClients } from '../../utils/searchFilters';
import { Search, TrendingUp, Users, Target } from 'lucide-react';

interface ClientsPageProps {
  portfolioData: PortfolioData;
}

export const ClientsPage: React.FC<ClientsPageProps> = ({ portfolioData }) => {
  const [sortBy, setSortBy] = useState<'performance' | 'mrr' | 'growth' | 'name'>('performance');
  const [searchQuery, setSearchQuery] = useState('');

  const criticalClients = portfolioData.clients.filter((c) => c.status === 'critical').length;
  const atRiskClients = portfolioData.clients.filter((c) => c.status === 'at-risk').length;
  const healthyClients = portfolioData.clients.filter((c) => c.status === 'healthy').length;

  // Search and sort clients
  const filteredClients = useMemo(() => searchClients(portfolioData.clients, searchQuery), [portfolioData.clients, searchQuery]);

  // Sort clients based on selected criteria
  const sortedClients = useMemo(() => {
    const clients = [...filteredClients];

    switch (sortBy) {
      case 'performance':
        return clients.sort((a, b) => {
          const scoreA = a.growth_rate + (a.pipeline_value / a.mrr) * 5 + a.conversion_rate;
          const scoreB = b.growth_rate + (b.pipeline_value / b.mrr) * 5 + b.conversion_rate;
          return scoreB - scoreA;
        });
      case 'mrr':
        return clients.sort((a, b) => b.mrr - a.mrr);
      case 'growth':
        return clients.sort((a, b) => b.growth_rate - a.growth_rate);
      case 'name':
        return clients.sort((a, b) => a.client_name.localeCompare(b.client_name));
      default:
        return clients;
    }
  }, [filteredClients, sortBy]);

  return (
    <div>
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">Client Portfolio</h1>
        <p className="text-slate-500 dark:text-slate-400">Manage and monitor all your clients</p>
      </div>

      {/* Client Status Overview */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        <StatBox
          icon={<Users className="w-5 h-5" />}
          label="Healthy Clients"
          value={healthyClients}
          color="green"
        />
        <StatBox
          icon={<TrendingUp className="w-5 h-5" />}
          label="At Risk"
          value={atRiskClients}
          color="orange"
        />
        <StatBox
          icon={<Target className="w-5 h-5" />}
          label="Critical"
          value={criticalClients}
          color="red"
        />
      </div>

      {/* Client Cards Grid */}
      <div className="mb-8">
        <SectionTitle
          title="All Clients"
          subtitle={searchQuery ? `Showing ${sortedClients.length} of ${portfolioData.clients.length} clients` : `${portfolioData.clients.length} active clients`}
        />

        {/* Search and Sort Controls */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-3.5 w-5 h-5 text-slate-400" />
            <input
              type="text"
              placeholder="Search by name, industry, or ID..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white placeholder-slate-500 dark:placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="px-4 py-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium"
          >
            <option value="performance">Performance Score</option>
            <option value="mrr">MRR (High to Low)</option>
            <option value="growth">Growth Rate</option>
            <option value="name">Name (A-Z)</option>
          </select>
        </div>

        {/* Client Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sortedClients.length > 0 ? (
            sortedClients.map((client) => (
              <ClientCard key={client.client_id} client={client} />
            ))
          ) : (
            <div className="col-span-full flex flex-col items-center justify-center py-12">
              <Search className="w-16 h-16 text-slate-300 dark:text-slate-600 mb-3" />
              <p className="text-slate-500 dark:text-slate-400 text-lg font-medium">No clients found</p>
              <p className="text-slate-400 dark:text-slate-500 text-sm">Try adjusting your search criteria</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
