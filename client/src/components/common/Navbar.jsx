import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { MessageSquare, ArrowLeft, LogIn, UserPlus, Sparkles } from 'lucide-react';
import ThemeToggle from './ThemeToggle';
import { useAuth } from '../../context/AuthContext';

const Navbar = ({ showBack = false, backTo = '/', backLabel = 'Back to Home' }) => {
  const { isAuthenticated } = useAuth();
  const location = useLocation();

  return (
    <header className="sticky top-0 z-40 w-full bg-[#008069] dark:bg-[#1f2c34] text-white shadow-md transition-colors">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Brand or Back Button */}
        <div className="flex items-center gap-3">
          {showBack && (
            <Link
              to={backTo}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition-colors mr-2"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{backLabel}</span>
            </Link>
          )}

          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-full bg-white text-[#008069] dark:bg-[#00a884] dark:text-white flex items-center justify-center shadow-sm font-bold group-hover:scale-105 transition-transform">
              <MessageSquare className="w-5 h-5 fill-current" />
            </div>
            <div className="flex flex-col">
              <span className="font-heading font-extrabold text-lg tracking-tight text-white flex items-center gap-1.5">
                CHATTRIX
                <span className="text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.2 bg-white/20 rounded">
                  Web
                </span>
              </span>
            </div>
          </Link>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          <ThemeToggle className="text-white hover:bg-white/15 dark:hover:bg-white/10" />

          {isAuthenticated ? (
            <Link
              to="/app"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold bg-[#25d366] hover:bg-[#20ba59] text-[#111b21] shadow-sm transition-all"
            >
              <span>Open Chattrix</span>
            </Link>
          ) : (
            <div className="flex items-center gap-2">
              {location.pathname !== '/login' && (
                <Link
                  to="/login"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-semibold bg-white/15 hover:bg-white/25 text-white transition-colors"
                >
                  <LogIn className="w-3.5 h-3.5" />
                  <span>Log in</span>
                </Link>
              )}
              {location.pathname !== '/signup' && (
                <Link
                  to="/signup"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-bold bg-[#25d366] hover:bg-[#20ba59] text-[#111b21] transition-all"
                >
                  <UserPlus className="w-3.5 h-3.5" />
                  <span>Register</span>
                </Link>
              )}
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
