import { ClientMetrics } from '../data/types';

/**
 * Search clients by name, industry, or ID
 */
export function searchClients(clients: ClientMetrics[], query: string): ClientMetrics[] {
  if (!query.trim()) return clients;

  const searchTerm = query.toLowerCase();
  
  return clients.filter(client =>
    client.client_name.toLowerCase().includes(searchTerm) ||
    client.industry.toLowerCase().includes(searchTerm) ||
    client.client_id.toLowerCase().includes(searchTerm)
  );
}

/**
 * Filter clients by multiple criteria
 */
export function filterClients(
  clients: ClientMetrics[],
  filters: {
    status?: string[];
    minMRR?: number;
    maxMRR?: number;
    industry?: string[];
    searchQuery?: string;
  }
): ClientMetrics[] {
  let filtered = clients;

  // Status filter
  if (filters.status && filters.status.length > 0) {
    filtered = filtered.filter(c => filters.status!.includes(c.status));
  }

  // MRR range filter
  if (filters.minMRR !== undefined) {
    filtered = filtered.filter(c => c.mrr >= filters.minMRR!);
  }
  if (filters.maxMRR !== undefined) {
    filtered = filtered.filter(c => c.mrr <= filters.maxMRR!);
  }

  // Industry filter
  if (filters.industry && filters.industry.length > 0) {
    filtered = filtered.filter(c => filters.industry!.includes(c.industry));
  }

  // Search query
  if (filters.searchQuery) {
    filtered = searchClients(filtered, filters.searchQuery);
  }

  return filtered;
}

/**
 * Get unique industries from clients
 */
export function getUniqueIndustries(clients: ClientMetrics[]): string[] {
  return Array.from(new Set(clients.map(c => c.industry))).sort();
}
