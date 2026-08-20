import { useState } from 'react';
import { Link, useLocation, useNavigate, Outlet } from 'react-router-dom';
import {
  LayoutDashboard,
  User,
  Settings,
  LogOut,
  Menu,
  X,
  Bell,
  Search,
  ChevronDown,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

const navItems = [
  { label: 'Dashboard', to: '/dashboard', icon: LayoutDashboard },
  { label: 'Profile', to: '/profile', icon: User },
  { label: 'Settings', to: '/settings', icon: Settings },
];

export function AppLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [userMenu, setUserMenu] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const initials = user ? `${user.first_name?.[0] ?? ''}${user.last_name?.[0] ?? ''}`.toUpperCase() : '?';

  return (
    <div className="min-h-screen bg-ink-50 flex">
      {/* Desktop sidebar */}
      <aside className="hidden lg:flex w-64 flex-col fixed inset-y-0 border-r border-ink-200 bg-white">
        <SidebarContent location={location} />
      </aside>

      {/* Mobile sidebar */}
      {sidebarOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div className="absolute inset-0 bg-ink-950/40 backdrop-blur-sm" onClick={() => setSidebarOpen(false)} />
          <aside className="relative w-64 flex flex-col bg-white animate-slide-down">
            <button onClick={() => setSidebarOpen(false)} className="absolute right-3 top-3 p-2 rounded-lg text-ink-400 hover:bg-ink-100">
              <X className="w-5 h-5" />
            </button>
            <SidebarContent location={location} onNavigate={() => setSidebarOpen(false)} />
          </aside>
        </div>
      )}

      {/* Main */}
      <div className="flex-1 lg:pl-64 flex flex-col min-w-0">
        {/* Top bar */}
        <header className="sticky top-0 z-30 glass h-16 flex items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <button className="lg:hidden p-2 rounded-lg text-ink-600 hover:bg-ink-100" onClick={() => setSidebarOpen(true)}>
              <Menu className="w-5 h-5" />
            </button>
            <div className="relative hidden sm:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-400" />
              <input
                placeholder="Search…"
                className="h-9 w-64 rounded-lg border border-ink-200 bg-ink-50 pl-9 pr-3 text-sm text-ink-700 placeholder:text-ink-400 focus:bg-white focus:border-primary-400 focus:ring-2 focus:ring-primary-500/15 transition-all"
              />
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button className="relative p-2 rounded-lg text-ink-500 hover:bg-ink-100 hover:text-ink-700 transition-colors">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-error-500 ring-2 ring-white" />
            </button>

            <div className="relative">
              <button
                onClick={() => setUserMenu((v) => !v)}
                className="flex items-center gap-2 rounded-lg p-1.5 hover:bg-ink-100 transition-colors"
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary-600 text-white text-xs font-semibold">
                  {initials}
                </div>
                <ChevronDown className="w-4 h-4 text-ink-400 hidden sm:block" />
              </button>
              {userMenu && (
                <>
                  <div className="fixed inset-0 z-10" onClick={() => setUserMenu(false)} />
                  <div className="absolute right-0 mt-2 w-56 rounded-xl border border-ink-200 bg-white shadow-elevated py-1.5 z-20 animate-slide-down">
                    <div className="px-3 py-2 border-b border-ink-100">
                      <p className="text-sm font-medium text-ink-900 truncate">{user ? `${user.first_name} ${user.last_name}` : 'Account'}</p>
                      <p className="text-xs text-ink-500 truncate">{user?.email}</p>
                    </div>
                    <Link to="/profile" onClick={() => setUserMenu(false)} className="flex items-center gap-2.5 px-3 py-2 text-sm text-ink-700 hover:bg-ink-50">
                      <User className="w-4 h-4 text-ink-400" /> Profile
                    </Link>
                    <Link to="/settings" onClick={() => setUserMenu(false)} className="flex items-center gap-2.5 px-3 py-2 text-sm text-ink-700 hover:bg-ink-50">
                      <Settings className="w-4 h-4 text-ink-400" /> Settings
                    </Link>
                    <button onClick={handleLogout} className="flex w-full items-center gap-2.5 px-3 py-2 text-sm text-error-600 hover:bg-error-50">
                      <LogOut className="w-4 h-4" /> Sign out
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-x-hidden">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

function SidebarContent({ location, onNavigate }: { location: { pathname: string }; onNavigate?: () => void }) {
  return (
    <>
      <Link to="/" className="flex items-center gap-2.5 h-16 px-6 border-b border-ink-200">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary-600 text-white">
          <LayoutDashboard className="w-5 h-5" />
        </div>
        <span className="text-lg font-semibold text-ink-900">FlowSpace</span>
      </Link>
      <nav className="flex-1 px-3 py-4 space-y-1">
        {navItems.map((item) => {
          const active = location.pathname === item.to || location.pathname.startsWith(item.to + '/');
          return (
            <Link
              key={item.to}
              to={item.to}
              onClick={onNavigate}
              className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${active ? 'bg-primary-50 text-primary-700' : 'text-ink-600 hover:bg-ink-50 hover:text-ink-900'}`}
            >
              <item.icon className="w-5 h-5" />
              {item.label}
            </Link>
          );
        })}
      </nav>
    </>
  );
}
