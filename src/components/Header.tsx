import { Moon, Sun, CircleUser as UserCircle, Shield } from 'lucide-react';
import { useApp } from '../context/AppContext';

export function Header() {
  const { role, setRole, darkMode, toggleDarkMode } = useApp();

  return (
    <header className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl flex items-center justify-center">
              <span className="text-white font-bold text-xl">$</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900 dark:text-white">Finance Dashboard</h1>
              <p className="text-xs text-gray-500 dark:text-gray-400">Track your financial activity</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 px-3 py-2 bg-gray-100 dark:bg-gray-700 rounded-lg">
              <span className="text-sm text-gray-600 dark:text-gray-400">Role:</span>
              <button
                onClick={() => setRole(role === 'admin' ? 'viewer' : 'admin')}
                className="flex items-center gap-2 px-3 py-1 rounded-md bg-white dark:bg-gray-600 text-gray-900 dark:text-white font-medium text-sm hover:bg-gray-50 dark:hover:bg-gray-500 transition-colors"
              >
                {role === 'admin' ? (
                  <>
                    <Shield className="w-4 h-4" />
                    Admin
                  </>
                ) : (
                  <>
                    <UserCircle className="w-4 h-4" />
                    Viewer
                  </>
                )}
              </button>
            </div>

            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
              aria-label="Toggle dark mode"
            >
              {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
