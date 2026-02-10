import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Sprout, Menu, X, Bell, User } from 'lucide-react';
import { Button } from './ui/button';
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuPortal,
} from "@/app/components/ui/dropdown-menu";

interface NavbarProps {
  onMenuToggle?: () => void;
  isSidebarOpen?: boolean;
}

export default function Navbar({ onMenuToggle, isSidebarOpen }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [notificationCount] = useState(3);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Dashboard', path: '/dashboard' },
    { name: 'Farms', path: '/farms' },
    { name: 'Market', path: '/marketplace' },
    { name: 'Community', path: '/community' },
    { name: 'About', path: '/about' },
  ];

  const handleLinkClick = (path: string) => {
    setMobileMenuOpen(false);
    if (path.startsWith('/#')) {
      const id = path.substring(2);
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const isDashboardRoute = [
    '/dashboard', '/farms', '/sensors', '/analysis', '/weather', '/community', '/marketplace', '/notifications', '/settings', '/profile'
  ].some(path => location.pathname === path || location.pathname.startsWith(path + '/'));

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || isDashboardRoute ? 'bg-gray-950/95 backdrop-blur-lg shadow-lg shadow-green-500/10' : 'bg-transparent'
      }`}
      style={{ borderBottom: (scrolled || isDashboardRoute) ? '1px solid rgba(34, 197, 94, 0.2)' : 'none' }}
    >
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Left section - Logo & Sidebar Toggle */}
          <div className="flex items-center gap-4">
            {isDashboardRoute && (
              <button
                onClick={onMenuToggle}
                className="lg:hidden text-gray-400 hover:text-green-400 transition-colors"
                aria-label="Toggle Menu"
              >
                {isSidebarOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            )}

            <Link to="/" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-green-400 to-emerald-600 rounded-lg flex items-center justify-center">
                <Sprout className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-green-400 to-emerald-500 bg-clip-text text-transparent hidden sm:inline">
                AgroSmart
              </span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => handleLinkClick(link.path)}
                className={`text-sm font-medium transition-colors relative group ${
                  location.pathname === link.path ? 'text-green-400' : 'text-gray-300 hover:text-green-400'
                }`}
              >
                {link.name}
                <span className={`absolute -bottom-1 left-0 h-0.5 bg-green-400 transition-all ${
                  location.pathname === link.path ? 'w-full' : 'w-0 group-hover:w-full'
                }`}></span>
              </Link>
            ))}
          </div>

          {/* Right section - Actions/Dashboard specific */}
          <div className="flex items-center gap-3">
            {isDashboardRoute ? (
              <>
                {/* Notifications */}
                <DropdownMenu>
                  <DropdownMenuTrigger>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="relative text-gray-400 hover:text-green-400 hover:bg-gray-900 transition-colors"
                    >
                      <Bell className="h-5 w-5" />
                      {notificationCount > 0 && (
                        <span className="absolute -top-1 -right-1 bg-green-500 text-black text-[10px] font-bold rounded-full h-4 w-4 flex items-center justify-center">
                          {notificationCount}
                        </span>
                      )}
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuPortal>
                    <DropdownMenuContent
                      align="end"
                      sideOffset={8}
                      className="w-80 bg-gray-900 border-gray-800 text-white z-[120] shadow-2xl p-0 overflow-hidden"
                    >
                      <div className="px-4 py-3 border-b border-gray-800 bg-gray-950/50">
                        <h3 className="font-semibold text-green-400">Notifications</h3>
                      </div>
                      <div className="max-h-96 overflow-y-auto py-1">
                        <DropdownMenuItem className="px-4 py-3 focus:bg-gray-800 cursor-pointer">
                          <div>
                            <p className="text-sm font-medium">🌡️ High temperature alert</p>
                            <p className="text-gray-400 text-xs mt-1">North Field - 2 hours ago</p>
                          </div>
                        </DropdownMenuItem>
                        <DropdownMenuItem className="px-4 py-3 focus:bg-gray-800 cursor-pointer">
                          <div>
                            <p className="text-sm font-medium">💧 Low soil moisture detected</p>
                            <p className="text-gray-400 text-xs mt-1">East Farm - 4 hours ago</p>
                          </div>
                        </DropdownMenuItem>
                      </div>
                      <DropdownMenuSeparator className="bg-gray-800" />
                      <DropdownMenuItem className="px-4 py-2 focus:bg-gray-800 cursor-pointer text-center">
                        <Link to="/notifications" className="text-green-400 text-sm w-full">View all notifications</Link>
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenuPortal>
                </DropdownMenu>

                {/* Profile Dropdown */}
                <DropdownMenu>
                  <DropdownMenuTrigger >
                    <Button
                      variant="ghost"
                      size="icon"
                      className="text-gray-400 hover:text-green-400 hover:bg-gray-900 transition-colors"
                    >
                      <User className="h-5 w-5" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuPortal>
                    <DropdownMenuContent
                      align="end"
                      sideOffset={8}
                      className="w-56 bg-gray-900 border-gray-800 text-white z-[120] shadow-2xl p-0 overflow-hidden"
                    >
                      <Link to="/profile">
                      <div className="px-4 py-3 border-b border-gray-800 bg-gray-950/50">
                        <p className="text-sm font-medium text-green-400">Ramlal</p>
                        <p className="text-gray-400 text-xs font-medium">ramlal.agriculture@up-farmers.in</p>
                      </div>
                      </Link>
                      <div className="py-1">
                        <DropdownMenuItem className="focus:bg-gray-800 cursor-pointer">
                          <Link to="/settings" className="w-full text-white">Settings</Link>
                        </DropdownMenuItem>
                        <DropdownMenuSeparator className="bg-gray-800" />
                        <DropdownMenuItem className="focus:bg-gray-800 cursor-pointer">
                          <Link to="/login" className="w-full text-red-400">Logout</Link>
                        </DropdownMenuItem>
                      </div>
                    </DropdownMenuContent>
                  </DropdownMenuPortal>
              </DropdownMenu>
              </>
            ) : (
              <div className="hidden lg:flex items-center gap-4">
                <Link 
                  to="/login"
                  className="px-6 py-2 border-2 border-green-500 text-green-400 rounded-lg hover:bg-green-500/10 transition-all text-sm font-medium"
                >
                  Login
                </Link>
                <Link 
                  to="/register"
                  className="px-6 py-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-lg hover:shadow-lg hover:shadow-green-500/50 transition-all text-sm font-medium"
                >
                  Get Started
                </Link>
              </div>
            )}

            {/* Mobile Menu Button */}
            {!isDashboardRoute && (
              <button 
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2 text-green-400"
              >
                {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Menu (Landing Page) */}
      <AnimatePresence>
        {mobileMenuOpen && !isDashboardRoute && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-gray-950 border-t border-green-500/20 overflow-hidden"
          >
            <div className="px-4 py-6 space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => handleLinkClick(link.path)}
                  className="block text-gray-300 hover:text-green-400 py-2 text-lg"
                >
                  {link.name}
                </Link>
              ))}
              <div className="flex flex-col gap-3 pt-4 border-t border-gray-800">
                <Link to="/login" className="w-full px-6 py-3 border-2 border-green-500 text-green-400 rounded-lg text-center font-medium">
                  Login
                </Link>
                <Link to="/register" className="w-full px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-lg text-center font-medium">
                  Get Started
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
