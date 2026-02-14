import { useState } from 'react';
import { useAuth } from '../utils/AuthContext';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { Menu, X, LogOut } from 'lucide-react';

export default function DashboardLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: '📊' },
    { name: 'Users', path: '/users', icon: '👥' },
    { name: 'Settings', path: '/settings', icon: '⚙️' },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <div className="flex h-screen bg-[#18181C] overflow-hidden">
      {/* Backdrop for mobile */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-30 md:hidden"
          onClick={() => setSidebarOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`bg-[#222228] border-r border-[#3B3B42] w-64 min-h-screen flex flex-col transition-transform duration-300 fixed md:static z-40 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
        aria-label="Sidebar navigation"
      >
        {/* Logo */}
        <div className="p-6 border-b border-[#3B3B42]">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
              <span className="text-white font-bold" aria-hidden="true">✦</span>
            </div>
            <span className="text-white font-bold text-lg">Squid</span>
          </div>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 p-4 space-y-2" aria-label="Main navigation">
          {navItems.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              onClick={() => setSidebarOpen(false)}
              className={`flex items-center gap-3 px-4 py-3 min-h-[44px] rounded-lg transition focus:outline-none focus:ring-2 focus:ring-[#FF9898] ${
                isActive(item.path)
                  ? 'bg-gradient-primary text-white font-semibold'
                  : 'text-[#9E9E9E] hover:text-white hover:bg-[#2D2D33]'
              }`}
              aria-current={isActive(item.path) ? 'page' : undefined}
            >
              <span aria-hidden="true">{item.icon}</span>
              {item.name}
            </Link>
          ))}
        </nav>

        {/* Logout Button */}
        <div className="p-4 border-t border-[#3B3B42]">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 min-h-[44px] rounded-lg text-[#9E9E9E] hover:text-white hover:bg-[#2D2D33] transition focus:outline-none focus:ring-2 focus:ring-[#FF9898]"
            aria-label="Logout"
          >
            <LogOut size={20} aria-hidden="true" />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-[#222228] border-b border-[#3B3B42] px-4 md:px-6 py-4 flex items-center justify-between sticky top-0 z-30">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="md:hidden text-white focus:outline-none focus:ring-2 focus:ring-[#FF9898] rounded p-2 min-h-[44px] min-w-[44px]"
            aria-label={sidebarOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={sidebarOpen}
            aria-controls="sidebar"
          >
            {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          <div className="flex-1 hidden md:block"></div>

          {/* User Profile */}
          <div className="flex items-center gap-2 md:gap-4">
            <span className="text-[#9E9E9E] text-sm md:text-base truncate max-w-[120px] md:max-w-none">
              {user?.email || user?.name}
            </span>
            <div 
              className="w-10 h-10 bg-gradient-primary rounded-full flex items-center justify-center flex-shrink-0"
              role="img"
              aria-label="User avatar"
            >
              <span className="text-white font-bold text-sm">
                {user?.name?.charAt(0) || user?.email?.charAt(0)}
              </span>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-auto bg-[#18181C]" role="main">
          {children}
        </main>
      </div>
    </div>
  );
}
