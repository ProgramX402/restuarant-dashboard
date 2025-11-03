import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  ShoppingCart,
  Bell,
  Menu as MenuIcon,
  History,
  Users,
  Settings,
  User,
  ChevronLeft,
  ChevronRight,
  Truck,
  X
} from 'lucide-react';

const Sidebar = ({ isCollapsed, setIsCollapsed, isMobileOpen, setIsMobileOpen }) => {
  const location = useLocation();
  const [activeLink, setActiveLink] = useState(location.pathname.replace('/', '') || 'dashboard');

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
    { id: 'orders', label: 'Orders', icon: ShoppingCart, path: '/orders' },
    { id: 'menu', label: 'Menu', icon: MenuIcon, path: '/menu' },
    { id: 'notifications', label: 'Notifications', icon: Bell, path: '/notifications' },
    { id: 'settings', label: 'Settings', icon: Settings, path: '/settings' },
  ];

  const handleLinkClick = (itemId) => {
    setActiveLink(itemId);
    if (window.innerWidth < 1024) {
      setIsMobileOpen(false);
    }
  };

  const handleCloseMobile = () => {
    setIsMobileOpen(false);
  };

  return (
    <>
      {/* Mobile Overlay */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={handleCloseMobile}
        />
      )}

      {/* Sidebar */}
      <div
        className={`
          fixed top-0 left-0 z-50
          transition-transform duration-300 ease-in-out
          lg:sticky lg:top-0 lg:left-0 lg:translate-y-0
          ${isMobileOpen ? 'translate-y-0' : '-translate-y-full lg:translate-y-0'}
          lg:h-screen
          ${isMobileOpen ? 'h-[60vh]' : 'h-0 lg:h-auto'}
          lg:w-auto
          ${isCollapsed ? 'lg:w-20' : 'lg:w-64'}
          w-full
          bg-white
          ${isMobileOpen ? 'border-b border-gray-200 lg:border-r lg:border-b-0' : ''}
          shadow-lg lg:shadow-none
          flex flex-col
          overflow-hidden
        `}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          {!isCollapsed && (
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-gradient-to-r from-primary-600 to-primary-700 rounded-lg flex items-center justify-center shadow-md">
                <span className="text-white font-bold text-sm">L</span>
              </div>
              <h1 className="text-xl font-bold text-gray-800">Logo</h1>
            </div>
          )}
          {isCollapsed && (
            <div className="w-8 h-8 bg-gradient-to-r from-primary-600 to-primary-700 rounded-lg flex items-center justify-center mx-auto shadow-md">
              <span className="text-white font-bold text-sm">L</span>
            </div>
          )}

          {/* Close button for mobile */}
          <button
            onClick={handleCloseMobile}
            className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <X className="w-5 h-5 text-gray-600" />
          </button>

          {/* Collapse button for desktop */}
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="hidden lg:block p-2 rounded-lg hover:bg-gray-100 transition-colors"
          >
            {isCollapsed ? (
              <ChevronRight className="w-4 h-4 text-gray-600" />
            ) : (
              <ChevronLeft className="w-4 h-4 text-gray-600" />
            )}
          </button>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
          {menuItems.map((item) => {
            const IconComponent = item.icon;
            const isActive = activeLink === item.id;

            return (
              <Link
                key={item.id}
                to={item.path}
                onClick={() => handleLinkClick(item.id)}
                className={`w-full flex items-center rounded-lg px-3 py-3 transition-all duration-200 group relative
                  ${isActive
                    ? 'bg-primary-50 text-primary-700 border-r-2 border-primary-700'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'}
                  ${isCollapsed ? 'lg:justify-center' : ''}
                `}
              >
                <IconComponent className={`w-5 h-5 ${isCollapsed ? 'lg:mx-auto' : 'mr-3'}`} />
                {!isCollapsed && (
                  <span className="font-medium">{item.label}</span>
                )}
                {isCollapsed && (
                  <div className="absolute left-full ml-2 px-2 py-1 bg-gray-900 text-white text-sm rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap z-50 shadow-lg hidden lg:block">
                    {item.label}
                  </div>
                )}
              </Link>
            );
          })}
        </nav>

        {/* User Profile Section */}
        <div className="p-4 border-t border-gray-200">
          <div className={`flex items-center ${isCollapsed ? 'lg:justify-center' : 'space-x-3'}`}>
            <div className="w-10 h-10 bg-gradient-to-r from-primary-500 to-primary-600 rounded-full flex items-center justify-center shadow-md">
              <span className="text-white font-semibold text-sm">JD</span>
            </div>
            {!isCollapsed && (
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate">John Doe</p>
                <p className="text-xs text-gray-500 truncate">admin@example.com</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
