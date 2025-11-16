import React, { useState } from 'react';
import { PortfolioData } from '../data/types';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { DashboardPage } from './pages/DashboardPage';
import { ClientsPage } from './pages/ClientsPage';
import { PortfolioPage } from './pages/PortfolioPage';
import { AlertsPage } from './pages/AlertsPage';
import { ReportsPage } from './pages/ReportsPage';
import { useTheme } from '../contexts/ThemeContext';

interface DashboardProps {
  portfolioData: PortfolioData;
  onFileUpload?: (file: File) => void;
  isLoadingData?: boolean;
}

export const Dashboard: React.FC<DashboardProps> = ({ portfolioData, onFileUpload, isLoadingData = false }) => {
  const { theme, toggleTheme } = useTheme();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeNav, setActiveNav] = useState('dashboard');

  // Render the appropriate page based on active navigation
  const renderPage = () => {
    switch (activeNav) {
      case 'dashboard':
        return <DashboardPage portfolioData={portfolioData} isLoadingData={isLoadingData} onFileUpload={onFileUpload} />;
      case 'portfolio':
        return <PortfolioPage portfolioData={portfolioData} />;
      case 'alerts':
        return <AlertsPage portfolioData={portfolioData} />;
      case 'reports':
        return <ReportsPage portfolioData={portfolioData} />;
      case 'clients':
        return <ClientsPage portfolioData={portfolioData} />;
      default:
        return <DashboardPage portfolioData={portfolioData} isLoadingData={isLoadingData} onFileUpload={onFileUpload} />;
    }
  };

  return (
    <div className="flex h-screen bg-white dark:bg-slate-950">
      {/* Sidebar */}
      <Sidebar 
        activeItem={activeNav}
        onItemClick={setActiveNav}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <Header
          theme={theme}
          onThemeToggle={toggleTheme}
        />

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto">
          <div className="p-6 lg:p-8 max-w-7xl mx-auto w-full">
            {/* Render Active Page */}
            {renderPage()}
          </div>
        </main>
      </div>
    </div>
  );
};
