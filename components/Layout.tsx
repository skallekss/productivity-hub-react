import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { CheckSquare, Calendar, DollarSign, Moon, Sun, LayoutDashboard } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const Layout: React.FC = () => {
  const { theme, toggleTheme } = useTheme();

  const navItems = [
    { to: '/', label: 'Задачи', icon: <CheckSquare size={20} /> },
    { to: '/habits', label: 'Привычки', icon: <Calendar size={20} /> },
    { to: '/finance', label: 'Финансы', icon: <DollarSign size={20} /> },
  ];

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 transition-colors duration-300 font-sans">
      {/* Боковое меню (скрыто на мобильных, видно на desktop) */}
      <aside className="hidden md:flex flex-col w-64 bg-white dark:bg-slate-800 border-r border-slate-200 dark:border-slate-700 p-6 fixed h-full z-10">
        <div className="flex items-center gap-3 mb-10 text-primary-600 dark:text-primary-500">
          <LayoutDashboard size={28} />
          <span className="text-2xl font-bold tracking-tight">Productivity</span>
        </div>

        <nav className="flex-1 space-y-2">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                  isActive
                    ? 'bg-primary-500 text-white shadow-md shadow-primary-500/20'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700/50'
                }`
              }
            >
              {item.icon}
              <span className="font-medium">{item.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="mt-auto pt-6 border-t border-slate-200 dark:border-slate-700">
          <button
            onClick={toggleTheme}
            className="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700/50 transition-colors"
          >
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            <span className="font-medium">
              {theme === 'dark' ? 'Светлая тема' : 'Тёмная тема'}
            </span>
          </button>
        </div>
      </aside>

      {/* Мобильное верхнее меню */}
      <div className="md:hidden bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 p-4 flex items-center justify-between sticky top-0 z-20 shadow-sm">
        <div className="flex items-center gap-2 text-primary-600 dark:text-primary-500">
          <LayoutDashboard size={24} />
          <span className="text-xl font-bold">Productivity</span>
        </div>
        <button onClick={toggleTheme} className="p-2 text-slate-600 dark:text-slate-400">
           {theme === 'dark' ? <Sun size={24} /> : <Moon size={24} />}
        </button>
      </div>

      {/* Мобильная навигация (снизу) */}
      <nav className="md:hidden fixed bottom-0 w-full bg-white dark:bg-slate-800 border-t border-slate-200 dark:border-slate-700 flex justify-around p-3 z-20 safe-area-bottom">
         {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex flex-col items-center gap-1 p-2 rounded-lg ${
                  isActive ? 'text-primary-600 dark:text-primary-400' : 'text-slate-500 dark:text-slate-500'
                }`
              }
            >
              {item.icon}
              <span className="text-xs font-medium">{item.label}</span>
            </NavLink>
          ))}
      </nav>

      {/* Основной контент */}
      <main className="flex-1 p-4 md:p-8 md:ml-64 pb-24 md:pb-8 overflow-y-auto">
        <div className="max-w-5xl mx-auto">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default Layout;