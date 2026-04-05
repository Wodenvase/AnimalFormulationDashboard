import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Home,
  FlaskConical,
  Beaker,
  Scale,
  Wheat,
  DollarSign,
  Fish,
  BarChart3,
  BookOpen,
  Settings,
  ChevronLeft,
  ChevronRight,
  Moon,
  Sun
} from 'lucide-react';
import { useSettingsStore } from '../../store/useSettingsStore';

const Sidebar = () => {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();
  const { settings, updateSettings } = useSettingsStore();

  const menuItems = [
    { path: '/', icon: Home, label: 'Dashboard' },
    { path: '/calculator', icon: FlaskConical, label: 'Calculator' },
    { path: '/formulations', icon: Beaker, label: 'Formulations' },
    { path: '/compare', icon: Scale, label: 'Compare' },
    { path: '/composer', icon: Wheat, label: 'Composer' },
    { path: '/prices', icon: DollarSign, label: 'Prices' },
    { path: '/aquaculture', icon: Fish, label: 'Aquaculture' },
    { path: '/analytics', icon: BarChart3, label: 'Analytics' },
    { path: '/reference', icon: BookOpen, label: 'Reference' },
    { path: '/settings', icon: Settings, label: 'Settings' }
  ];

  const toggleTheme = () => {
    const newTheme = settings.theme === 'light' ? 'dark' : 'light';
    updateSettings({ theme: newTheme });
    document.documentElement.classList.toggle('dark', newTheme === 'dark');
  };

  return (
    <aside
      className={`${
        collapsed ? 'w-20' : 'w-64'
      } bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 transition-all duration-300 flex flex-col`}
    >
      <div className="p-4 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between">
        {!collapsed && (
          <h1 className="text-xl font-bold text-gray-900 dark:text-white">Feed Nutrition</h1>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-300"
        >
          {collapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
        </button>
      </div>

      <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path ||
                          (item.path !== '/' && location.pathname.startsWith(item.path));

          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center ${
                collapsed ? 'justify-center' : 'justify-start'
              } gap-3 px-3 py-3 rounded-lg transition-colors ${
                isActive
                  ? 'bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400'
                  : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
              title={collapsed ? item.label : undefined}
            >
              <Icon size={20} />
              {!collapsed && <span className="font-medium">{item.label}</span>}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-gray-200 dark:border-gray-700">
        <button
          onClick={toggleTheme}
          className={`flex items-center ${
            collapsed ? 'justify-center' : 'justify-start'
          } gap-3 px-3 py-3 rounded-lg w-full transition-colors text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700`}
          title={collapsed ? 'Toggle Theme' : undefined}
        >
          {settings.theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
          {!collapsed && <span className="font-medium">
            {settings.theme === 'light' ? 'Dark Mode' : 'Light Mode'}
          </span>}
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
