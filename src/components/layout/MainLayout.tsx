import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import {
  CalendarDays,
  CalendarRange,
  FileText,
  TrendingUp,
  Settings,
  Users,
  UserCircle,
  AlertTriangle,
  Home
} from 'lucide-react';

interface NavItem {
  name: string;
  path: string;
  icon: React.ComponentType<{ className?: string }>;
}

const navigation: NavItem[] = [
  { name: 'Översikt', path: '/', icon: Home },
  { name: 'Schema', path: '/schedule', icon: CalendarDays },
  { name: 'Grundschema', path: '/grundschema', icon: CalendarRange },
  { name: 'Beslut', path: '/beslut', icon: FileText },
  { name: 'Budget', path: '/budget', icon: TrendingUp },
  { name: 'Brukare', path: '/brukare', icon: Users },
  { name: 'Assistenter', path: '/assistenter', icon: UserCircle },
  { name: 'Efterlevnad', path: '/compliance', icon: AlertTriangle },
];

const settingsNav: NavItem[] = [
  { name: 'Inställningar', path: '/organization/rate-tables', icon: Settings },
];

export const MainLayout: React.FC = () => {
  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-200 flex flex-col">
        <div className="p-6 border-b border-gray-200">
          <h1 className="text-2xl font-bold text-primary-600">
            FK Rapportering
          </h1>
          <p className="text-sm text-gray-500 mt-1">Assistanskompaniet</p>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          {navigation.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-primary-50 text-primary-700'
                    : 'text-gray-700 hover:bg-gray-100'
                }`
              }
            >
              <item.icon className="w-5 h-5" />
              {item.name}
            </NavLink>
          ))}
        </nav>

        <div className="p-4 border-t border-gray-200 space-y-1">
          {settingsNav.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-primary-50 text-primary-700'
                    : 'text-gray-700 hover:bg-gray-100'
                }`
              }
            >
              <item.icon className="w-5 h-5" />
              {item.name}
            </NavLink>
          ))}
        </div>

        <div className="p-4 border-t border-gray-200">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center">
              <span className="text-sm font-medium text-primary-700">MN</span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 truncate">
                Maria Nilsson
              </p>
              <p className="text-xs text-gray-500">Koordinator</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 overflow-auto">
        <Outlet />
      </main>
    </div>
  );
};
