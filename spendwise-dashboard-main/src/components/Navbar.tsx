// components/Navbar.tsx
import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { Menu, X, ChevronDown, LogOut } from "lucide-react";
import { useState, useEffect } from "react";
import { useAuth } from "@/lib/auth";
import { ThemeToggle } from "./ThemeToggle";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { isAuthenticated, logout } = useAuth();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  // Check if link is active
  const isActive = (path: string) => {
    return location.pathname === path;
  };

  // Don't show navbar on dashboard (since dashboard has its own header)
  if (location.pathname === '/dashboard') {
    return null;
  }

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border-b border-gray-200 dark:border-gray-800 shadow-sm"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <Link 
            to="/" 
            className="flex items-center gap-2 group"
            aria-label="SpendWise Home"
          >
            <div className="h-8 w-8 rounded-xl bg-gradient-to-br from-blue-600 to-cyan-400 flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all group-hover:scale-110">
              <span className="text-white font-bold text-sm">S</span>
            </div>
            <span className="font-semibold text-gray-900 dark:text-white text-lg">
              Spend<span className="text-blue-600 dark:text-blue-400">Wise</span>
            </span>
          </Link>

          {/* Desktop Navigation - Only show on non-dashboard pages */}
          {location.pathname !== '/dashboard' && (
            <div className="hidden md:flex items-center gap-1 lg:gap-2">
              <Link
                to="/features"
                className={`px-4 py-2 text-sm font-medium rounded-full transition-all ${
                  isActive('/features')
                    ? 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20'
                    : 'text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-gray-100 dark:hover:bg-gray-800'
                }`}
              >
                Features
              </Link>
              <Link
                to="/pricing"
                className={`px-4 py-2 text-sm font-medium rounded-full transition-all ${
                  isActive('/pricing')
                    ? 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20'
                    : 'text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-gray-100 dark:hover:bg-gray-800'
                }`}
              >
                Pricing
              </Link>
              <Link
                to="/about"
                className={`px-4 py-2 text-sm font-medium rounded-full transition-all ${
                  isActive('/about')
                    ? 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20'
                    : 'text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-gray-100 dark:hover:bg-gray-800'
                }`}
              >
                About
              </Link>
            </div>
          )}

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-3">
            <ThemeToggle />
            
            {isAuthenticated ? (
              <Link
                to="/dashboard"
                className="bg-gradient-to-r from-blue-600 to-cyan-500 text-white px-6 py-2.5 rounded-full text-sm font-medium hover:from-blue-700 hover:to-cyan-600 transition-all hover:scale-105 shadow-lg shadow-blue-600/30 flex items-center gap-2"
              >
                <span>Dashboard</span>
                <ChevronDown className="h-4 w-4 rotate-90" />
              </Link>
            ) : (
              <>
                <Link
                  to="/login"
                  className="px-5 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  Sign in
                </Link>
                <Link
                  to="/register"
                  className="bg-gradient-to-r from-blue-600 to-cyan-500 text-white px-6 py-2.5 rounded-full text-sm font-medium hover:from-blue-700 hover:to-cyan-600 transition-all hover:scale-105 shadow-lg shadow-blue-600/30"
                >
                  Get started free
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-gray-900 dark:text-white relative z-50"
            aria-label={isOpen ? "Close menu" : "Open menu"}
          >
            {isOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>

        {/* Mobile Menu Overlay */}
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/20 dark:bg-black/40 backdrop-blur-sm md:hidden z-40"
            onClick={() => setIsOpen(false)}
          />
        )}

        {/* Mobile Menu */}
        <motion.div
          initial={false}
          animate={isOpen ? "open" : "closed"}
          variants={{
            open: { 
              opacity: 1, 
              height: "auto",
              transition: { duration: 0.3 }
            },
            closed: { 
              opacity: 0, 
              height: 0,
              transition: { duration: 0.2 }
            },
          }}
          className="md:hidden overflow-hidden relative z-50"
        >
          <div className="py-4 space-y-2 bg-white dark:bg-gray-900 rounded-2xl shadow-xl mt-2 border border-gray-200 dark:border-gray-800">
            {/* Navigation Links - Only show on non-dashboard pages */}
            {location.pathname !== '/dashboard' && (
              <>
                <Link
                  to="/features"
                  className={`block px-4 py-3 text-base font-medium transition-colors ${
                    isActive('/features')
                      ? 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20'
                      : 'text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-gray-50 dark:hover:bg-gray-800'
                  }`}
                  onClick={() => setIsOpen(false)}
                >
                  Features
                </Link>
                <Link
                  to="/pricing"
                  className={`block px-4 py-3 text-base font-medium transition-colors ${
                    isActive('/pricing')
                      ? 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20'
                      : 'text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-gray-50 dark:hover:bg-gray-800'
                  }`}
                  onClick={() => setIsOpen(false)}
                >
                  Pricing
                </Link>
                <Link
                  to="/about"
                  className={`block px-4 py-3 text-base font-medium transition-colors ${
                    isActive('/about')
                      ? 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20'
                      : 'text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-gray-50 dark:hover:bg-gray-800'
                  }`}
                  onClick={() => setIsOpen(false)}
                >
                  About
                </Link>
                <div className="border-t border-gray-200 dark:border-gray-800 my-2" />
              </>
            )}

            {/* Theme Toggle and Auth Actions */}
            <div className="px-4 py-2">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm text-gray-600 dark:text-gray-400">Theme</span>
                <ThemeToggle />
              </div>

              {isAuthenticated ? (
                <>
                  <Link
                    to="/dashboard"
                    className="block w-full bg-gradient-to-r from-blue-600 to-cyan-500 text-white px-4 py-3 rounded-xl text-center font-medium hover:from-blue-700 hover:to-cyan-600 transition-colors mb-2"
                    onClick={() => setIsOpen(false)}
                  >
                    Go to Dashboard
                  </Link>
                  <button
                    onClick={() => {
                      logout();
                      setIsOpen(false);
                    }}
                    className="block w-full bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white px-4 py-3 rounded-xl text-center font-medium hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors flex items-center justify-center gap-2"
                  >
                    <LogOut className="h-4 w-4" />
                    Logout
                  </button>
                </>
              ) : (
                <div className="space-y-2">
                  <Link
                    to="/login"
                    className="block w-full bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white px-4 py-3 rounded-xl text-center font-medium hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                    onClick={() => setIsOpen(false)}
                  >
                    Sign in
                  </Link>
                  <Link
                    to="/register"
                    className="block w-full bg-gradient-to-r from-blue-600 to-cyan-500 text-white px-4 py-3 rounded-xl text-center font-medium hover:from-blue-700 hover:to-cyan-600 transition-colors"
                    onClick={() => setIsOpen(false)}
                  >
                    Get started free
                  </Link>
                </div>
              )}
            </div>

            {/* Footer Note */}
            <div className="px-4 pt-2 pb-1">
              <p className="text-xs text-center text-gray-500 dark:text-gray-400">
                Free forever • No credit card required
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </nav>
  );
}