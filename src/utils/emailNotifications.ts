import { ClientMetrics, Insight } from '../data/types';
import { formatCurrency, formatPercentage } from './formatters';

interface EmailNotificationOptions {
  email: string;
  subject?: string;
  body?: string;
}

/**
 * Send email notification about critical alerts
 * In production, this would call a backend API
 */
export async function sendCriticalAlertEmail(
  email: string,
  criticalClients: ClientMetrics[],
  insights: Insight[]
): Promise<boolean> {
  try {
    const criticalInsights = insights.filter(i => i.severity === 'critical');
    
    if (criticalInsights.length === 0 && criticalClients.length === 0) {
      return true;
    }

    const emailBody = generateAlertEmailBody(criticalClients, criticalInsights);
    
    // In production, this would call your backend email service
    console.log(`[Email Notification] Sending to ${email}`, {
      subject: `🚨 Critical Portfolio Alerts - ${new Date().toLocaleDateString()}`,
      body: emailBody,
    });

    // For now, simulate successful send
    return true;
  } catch (error) {
    console.error('Failed to send email notification:', error);
    return false;
  }
}

/**
 * Send daily portfolio summary email
 */
export async function sendDailySummaryEmail(
  email: string,
  portfolioData: {
    totalMRR: number;
    totalPipeline: number;
    avgGrowthRate: number;
    healthyCount: number;
    atRiskCount: number;
    criticalCount: number;
  }
): Promise<boolean> {
  try {
    const emailBody = `
Daily Portfolio Summary - ${new Date().toLocaleDateString()}

📊 Key Metrics:
- Total MRR: ${formatCurrency(portfolioData.totalMRR)}
- Total Pipeline: ${formatCurrency(portfolioData.totalPipeline)}
- Avg Growth Rate: ${formatPercentage(portfolioData.avgGrowthRate)}

🎯 Client Status:
- Healthy: ${portfolioData.healthyCount}
- At Risk: ${portfolioData.atRiskCount}
- Critical: ${portfolioData.criticalCount}

Login to Opera Sphere to view detailed insights.
    `;

    console.log(`[Email Notification] Daily summary sent to ${email}`, { body: emailBody });
    return true;
  } catch (error) {
    console.error('Failed to send daily summary email:', error);
    return false;
  }
}

/**
 * Generate formatted email body for critical alerts
 */
function generateAlertEmailBody(criticalClients: ClientMetrics[], insights: Insight[]): string {
  let body = `Critical Portfolio Alerts - ${new Date().toLocaleDateString()}\n\n`;

  if (criticalClients.length > 0) {
    body += `⚠️ CRITICAL CLIENTS (${criticalClients.length}):\n`;
    criticalClients.forEach(client => {
      body += `\n- ${client.client_name}\n`;
      body += `  MRR: ${formatCurrency(client.mrr)} (${formatPercentage(client.growth_rate)} growth)\n`;
      body += `  Status: ${client.status.toUpperCase()}\n`;
    });
  }

  if (insights.length > 0) {
    body += `\n\n📋 CRITICAL INSIGHTS (${insights.length}):\n`;
    insights.forEach(insight => {
      body += `\n- ${insight.title} (${insight.client})\n`;
      body += `  Message: ${insight.message}\n`;
      body += `  Recommendation: ${insight.recommendation}\n`;
    });
  }

  body += `\n\nLog in to Opera Sphere to take action on these alerts.`;
  return body;
}

/**
 * Show in-app notification toast
 */
export function showNotification(
  message: string,
  type: 'success' | 'error' | 'warning' | 'info' = 'info'
): void {
  // This would be implemented with a toast library like react-toastify
  console.log(`[${type.toUpperCase()}] ${message}`);
}

/**
 * Store notification preference
 */
export function setNotificationPreference(
  key: string,
  value: boolean
): void {
  try {
    const preferences = JSON.parse(localStorage.getItem('notificationPreferences') || '{}');
    preferences[key] = value;
    localStorage.setItem('notificationPreferences', JSON.stringify(preferences));
  } catch (error) {
    console.error('Failed to save notification preference:', error);
  }
}

/**
 * Get notification preference
 */
export function getNotificationPreference(key: string, defaultValue: boolean = true): boolean {
  try {
    const preferences = JSON.parse(localStorage.getItem('notificationPreferences') || '{}');
    return preferences[key] !== undefined ? preferences[key] : defaultValue;
  } catch (error) {
    console.error('Failed to get notification preference:', error);
    return defaultValue;
  }
}
