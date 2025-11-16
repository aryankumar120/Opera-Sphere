import React from 'react';
import { Bell, Settings, Sun, Moon } from 'lucide-react';

interface HeaderProps {
  theme?: string;
  onThemeToggle?: () => void;
  searchValue?: string;
  onSearchChange?: (value: string) => void;
  userInitials?: string;
  userName?: string;
}

export const Header: React.FC<HeaderProps> = ({
  theme = 'light',
  onThemeToggle,
  searchValue = '',
  onSearchChange,
  userInitials = 'AR',
  userName = 'Aryan Kumar'
}) => {
  return (
    <header className="sticky top-0 z-20 bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800">
      <div className="px-6 py-4 flex items-center justify-between gap-4">
        {/* Title (replaced search) */}
        <div className="flex-1">
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-3">
          {/* Notifications */}
          <button className="relative p-2.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-all">
            <Bell className="w-5 h-5 text-slate-600 dark:text-slate-400" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>

          {/* Theme Toggle */}
          <button
            onClick={onThemeToggle}
            className="p-2.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-all"
          >
            {theme === 'light' ? (
              <Moon className="w-5 h-5 text-slate-600" />
            ) : (
              <Sun className="w-5 h-5 text-slate-400" />
            )}
          </button>

          {/* Settings */}
          <button className="p-2.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-all">
            <Settings className="w-5 h-5 text-slate-600 dark:text-slate-400" />
          </button>

          {/* User Profile */}
          <div className="flex items-center gap-3 pl-3 border-l border-slate-200 dark:border-slate-700">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-semibold text-slate-900 dark:text-white">{userName}</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">Portfolio Manager</p>
            </div>
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-semibold text-sm">
              {userInitials}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
