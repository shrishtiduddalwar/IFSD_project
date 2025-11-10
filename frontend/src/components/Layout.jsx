import { useState, useEffect, memo } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  FiHome,
  FiBox,
  FiShoppingCart,
  FiTrendingUp,
  FiFileText,
  FiBell,
  FiSettings,
  FiMenu,
  FiX,
  FiLogOut,
  FiActivity,
  FiPackage,
  FiUsers,
  FiBarChart2,
} from 'react-icons/fi';

const MenuItem = memo(({ item, isActive, onClick }) => (
  <button
    onClick={onClick}
    className={`w-full flex items-center px-4 py-2.5 rounded-lg transition-all duration-200 ${
      isActive
        ? 'bg-gradient-to-r from-primary to-secondary text-white'
        : 'text-gray-400 hover:bg-white/5 hover:text-white'
    }`}
  >
    <item.icon className="w-5 h-5 mr-3" />
    <span className="font-medium">{item.label}</span>
  </button>
));

const MenuSection = memo(({ section, items, currentPath, onNavigate }) => (
  <div className="mb-6">
    <h3 className="px-4 mb-2 text-xs font-semibold text-gray-400 uppercase tracking-wider">
      {section}
    </h3>
    <div className="space-y-1">
      {items.map((item) => (
        <MenuItem
          key={item.path}
          item={item}
          isActive={currentPath === item.path}
          onClick={() => onNavigate(item.path)}
        />
      ))}
    </div>
  </div>
));

const Layout = memo(({ children }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(window.innerWidth >= 1024);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 1024);
  const [notifications] = useState([]);

  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;
      setIsMobile(width < 1024);
      if (width >= 1024) setSidebarOpen(true);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const menuItems = [
    {
      section: 'Main',
      items: [
        { path: '/dashboard', label: 'Dashboard', icon: FiHome },
        { path: '/inventory', label: 'Inventory', icon: FiBox },
        { path: '/orders', label: 'Orders', icon: FiShoppingCart },
      ]
    },
    {
      section: 'Analytics',
      items: [
        { path: '/analytics', label: 'Analytics', icon: FiBarChart2 },
        { path: '/reports', label: 'Reports', icon: FiFileText }
      ]
    },
    {
      section: 'Management',
      items: [
        { path: '/products', label: 'Products', icon: FiPackage },
        { path: '/users', label: 'Users', icon: FiUsers },
        { path: '/settings', label: 'Settings', icon: FiSettings },
      ]
    },
  ];

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/login');
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  const handleNavigate = (path) => {
    navigate(path);
    if (isMobile) setSidebarOpen(false);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 z-40 h-screen w-64 transition-transform duration-300 transform ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } bg-background-surface border-r border-gray-800`}
      >
        {/* Logo */}
        <div className="h-16 flex items-center justify-between px-4 border-b border-gray-800">
          <h1 className="text-xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Inventory Pro
          </h1>
          {isMobile && (
            <button
              onClick={() => setSidebarOpen(false)}
              className="p-2 rounded-lg text-gray-400 hover:bg-white/5"
            >
              <FiX className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Navigation */}
        <nav className="p-4 space-y-4">
          {menuItems.map((section) => (
            <MenuSection
              key={section.section}
              section={section.section}
              items={section.items}
              currentPath={location.pathname}
              onNavigate={handleNavigate}
            />
          ))}
        </nav>

        {/* User Section */}
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-800">
          <div className="flex items-center mb-4">
            <div className="w-8 h-8 rounded-full bg-gradient-to-r from-primary to-secondary flex items-center justify-center text-white font-medium">
              {user?.name?.[0] || 'U'}
            </div>
            <div className="ml-3">
              <p className="text-sm font-medium text-white">{user?.name}</p>
              <p className="text-xs text-gray-400">{user?.email}</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="w-full flex items-center px-4 py-2 rounded-lg text-red-400 hover:bg-red-400/10 transition-colors"
          >
            <FiLogOut className="w-5 h-5 mr-3" />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Mobile Overlay */}
      {isMobile && sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main Content */}
      <main
        className={`min-h-screen transition-all duration-300 ${
          sidebarOpen ? 'lg:ml-64' : ''
        }`}
      >
        {/* Header */}
        <header className="h-16 bg-background-surface border-b border-gray-800">
          <div className="h-full px-4 flex items-center justify-between">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 rounded-lg text-gray-400 hover:bg-white/5 lg:hidden"
            >
              <FiMenu className="w-5 h-5" />
            </button>
            
            <div className="flex items-center space-x-4">
              <button className="p-2 rounded-lg text-gray-400 hover:bg-white/5 relative">
                <FiBell className="w-5 h-5" />
                {notifications?.length > 0 && (
                  <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
                )}
              </button>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="p-4 sm:p-6 lg:p-8">{children}</div>
      </main>
    </div>
  );
});

Layout.displayName = 'Layout';
MenuItem.displayName = 'MenuItem';
MenuSection.displayName = 'MenuSection';

export default Layout;