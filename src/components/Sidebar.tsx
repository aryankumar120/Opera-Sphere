import React from 'react';
import {
  LayoutGrid,
  TrendingUp,
  AlertCircle,
  FileText,
  Users,
  Settings
} from 'lucide-react';

interface SidebarNavItem {
  icon: React.ReactNode;
  label: string;
  id: string;
  badge?: string;
}

interface SidebarProps {
  activeItem?: string;
  onItemClick?: (id: string) => void;
  isOpen?: boolean;
  onClose?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ 
  activeItem = 'dashboard', 
  onItemClick,
  isOpen = true,
  onClose
}) => {
  const navItems: SidebarNavItem[] = [
    { icon: <LayoutGrid className="w-5 h-5" />, label: 'Dashboard', id: 'dashboard' },
    { icon: <TrendingUp className="w-5 h-5" />, label: 'Portfolio', id: 'portfolio' },
    { icon: <AlertCircle className="w-5 h-5" />, label: 'Alerts', id: 'alerts', badge: '3' },
    { icon: <FileText className="w-5 h-5" />, label: 'Reports', id: 'reports' },
    { icon: <Users className="w-5 h-5" />, label: 'Clients', id: 'clients' },
  ];

  const handleItemClick = (id: string) => {
    onItemClick?.(id);
  };

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 lg:hidden z-30"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside className="hidden lg:flex lg:flex-col w-64 bg-gradient-to-b from-slate-100 to-slate-50 dark:from-slate-950 dark:to-slate-900 border-r border-slate-200 dark:border-slate-800/50 h-screen sticky top-0">
        {/* Premium Logo Section */}
        <div className="p-6 flex items-center gap-3 border-b border-slate-200 dark:border-slate-800/30">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-xl blur-lg opacity-75"></div>
            <div className="relative bg-gradient-to-br from-cyan-500 to-blue-600 rounded-xl p-2 w-10 h-10 flex items-center justify-center">
              <span className="text-white font-bold text-lg">O</span>
            </div>
          </div>
          <div>
            <h1 className="text-slate-900 dark:text-white font-bold text-lg tracking-tight">Opera</h1>
            <p className="text-cyan-600 dark:text-cyan-400 text-xs font-semibold">Sphere</p>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleItemClick(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all text-sm font-medium relative group ${
                activeItem === item.id
                  ? 'bg-cyan-100 dark:bg-slate-800/60 text-cyan-700 dark:text-cyan-400 border-l-2 border-cyan-500'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              {activeItem === item.id && (
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-transparent rounded-lg"></div>
              )}
              <span className="flex-shrink-0 relative z-10">{item.icon}</span>
              <span className="flex-1 text-left relative z-10">{item.label}</span>
              {item.badge && (
                <span className="bg-red-500/90 text-white text-xs font-bold px-2.5 py-1 rounded-full relative z-10">
                  {item.badge}
                </span>
              )}
            </button>
          ))}
        </nav>

        {/* Bottom Section with Settings & Profile */}
        <div className="border-t border-slate-200 dark:border-slate-800/30 p-4 space-y-3">
          <button className="w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-800/40 transition-all text-sm font-medium">
            <Settings className="w-5 h-5" />
            <span>Settings</span>
          </button>

          {/* Profile card removed per request (keeps Settings only) */}
        </div>
      </aside>
    </>
  );
};
