import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { QrCode, LayoutDashboard, LogOut, User, Menu, X, Sun, Moon } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

function Header() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    setMobileOpen(false);
    navigate('/login');
  };

  const handleGenerateClick = (e) => {
    setMobileOpen(false);
    if (location.pathname === '/') {
      e.preventDefault();
      const el = document.getElementById('generator');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  const handleFeaturesClick = (e) => {
    setMobileOpen(false);
    if (location.pathname === '/') {
      e.preventDefault();
      const el = document.getElementById('features');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  const isActive = (path) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  const navLinks = [
    { to: '/features', label: 'Features', onClick: handleFeaturesClick },
    { to: '/#generator', label: 'Generate QR', onClick: handleGenerateClick, match: '/' },
    { to: '/pricing', label: 'Pricing' },
    { to: '/faq', label: 'FAQ' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-[#FAFAFA]/85 dark:bg-[#09090B]/85 backdrop-blur-xl border-b border-[#E4E4E7] dark:border-white/[0.08] transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-8 h-8 rounded-[9px] bg-[#09090B] dark:bg-[#FAFAFA] flex items-center justify-center text-white dark:text-[#09090B] transition-transform duration-150 group-hover:scale-[1.03]">
              <QrCode size={17} strokeWidth={2.2} />
            </div>
            <span className="font-display font-bold text-[16px] tracking-tight text-[#09090B] dark:text-[#FAFAFA]">
              QR Gen
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1" aria-label="Main navigation">
            {navLinks.map(({ to, label, onClick, match }) => {
              const active = match ? isActive(match) : isActive(to);
              return (
                <Link
                  key={label}
                  to={to}
                  onClick={onClick}
                  className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors duration-150 ${
                    active
                      ? 'text-[#09090B] dark:text-[#FAFAFA] bg-[#F4F4F5] dark:bg-white/[0.07]'
                      : 'text-[#52525B] dark:text-[#A1A1AA] hover:text-[#09090B] dark:hover:text-[#FAFAFA] hover:bg-[#F4F4F5]/70 dark:hover:bg-white/[0.04]'
                  }`}
                >
                  {label}
                </Link>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2.5">
            {/* Theme Switcher */}
            <button
              type="button"
              onClick={toggleTheme}
              className="p-2 rounded-lg text-[#52525B] dark:text-[#A1A1AA] hover:text-[#09090B] dark:hover:text-[#FAFAFA] hover:bg-[#F4F4F5] dark:hover:bg-white/[0.06] transition-colors"
              aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
              title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            >
              {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
            </button>

            {user ? (
              <div className="hidden md:flex items-center gap-2">
                <Link
                  to="/dashboard"
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                    isActive('/dashboard')
                      ? 'text-[#09090B] dark:text-[#FAFAFA] bg-[#F4F4F5] dark:bg-white/[0.08]'
                      : 'text-[#52525B] dark:text-[#A1A1AA] hover:text-[#09090B] dark:hover:text-[#FAFAFA] hover:bg-[#F4F4F5] dark:hover:bg-white/[0.04]'
                  }`}
                >
                  <LayoutDashboard size={15} />
                  Dashboard
                </Link>
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white dark:bg-[#111113] border border-[#E4E4E7] dark:border-white/[0.08] text-xs text-[#52525B] dark:text-[#A1A1AA]">
                  <User size={13} />
                  <span className="max-w-[100px] truncate">{user?.name || user?.email}</span>
                </div>
                <button
                  onClick={handleLogout}
                  className="p-2 rounded-lg text-[#52525B] dark:text-[#A1A1AA] hover:text-[#09090B] dark:hover:text-[#FAFAFA] hover:bg-[#F4F4F5] dark:hover:bg-white/[0.05] transition-colors"
                  title="Log out"
                  aria-label="Log out"
                >
                  <LogOut size={15} />
                </button>
              </div>
            ) : (
              <div className="hidden md:flex items-center gap-1">
                <Link
                  to="/login"
                  className="px-3.5 py-2 rounded-lg text-sm font-medium text-[#52525B] dark:text-[#A1A1AA] hover:text-[#09090B] dark:hover:text-[#FAFAFA] transition-colors"
                >
                  Log in
                </Link>
              </div>
            )}

            <Link
              to="/#generator"
              onClick={handleGenerateClick}
              className="hidden sm:inline-flex items-center justify-center px-4 py-2 rounded-[10px] bg-[#09090B] dark:bg-[#FAFAFA] hover:bg-[#27272A] dark:hover:bg-[#E4E4E7] text-white dark:text-[#09090B] text-sm font-semibold transition-all duration-150"
            >
              Generate QR
            </Link>

            {/* Mobile menu toggle */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="md:hidden p-2 rounded-lg text-[#52525B] dark:text-[#A1A1AA] hover:text-[#09090B] dark:hover:text-[#FAFAFA] hover:bg-[#F4F4F5] dark:hover:bg-white/[0.05] transition-colors"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#E4E4E7] dark:border-white/[0.08] bg-[#FAFAFA] dark:bg-[#09090B] px-4 py-4 space-y-1 animate-fadeInUp">
          {[
            { to: '/features', label: 'Features', onClick: handleFeaturesClick },
            { to: '/#generator', label: 'Generate QR', onClick: handleGenerateClick },
            { to: '/qr-scanner', label: 'QR Scanner' },
            { to: '/pricing', label: 'Pricing' },
            { to: '/faq', label: 'FAQ' },
            { to: '/templates', label: 'Templates' },
            { to: '/bulk', label: 'Bulk CSV' },
            { to: '/developers', label: 'Developers' },
            ...(user ? [{ to: '/dashboard', label: 'Dashboard' }] : []),
          ].map(({ to, label, onClick }) => (
            <Link
              key={label}
              to={to}
              onClick={(e) => {
                setMobileOpen(false);
                onClick?.(e);
              }}
              className="block px-3 py-2.5 rounded-lg text-sm font-medium text-[#52525B] dark:text-[#A1A1AA] hover:text-[#09090B] dark:hover:text-[#FAFAFA] hover:bg-[#F4F4F5] dark:hover:bg-white/[0.04] transition-colors"
            >
              {label}
            </Link>
          ))}

          <div className="pt-3 mt-3 border-t border-[#E4E4E7] dark:border-white/[0.08] flex items-center gap-2">
            {user ? (
              <button onClick={handleLogout} className="btn-secondary w-full text-sm">
                Log out
              </button>
            ) : (
              <>
                <Link
                  to="/login"
                  onClick={() => setMobileOpen(false)}
                  className="btn-secondary flex-1 text-sm"
                >
                  Log in
                </Link>
                <Link
                  to="/#generator"
                  onClick={handleGenerateClick}
                  className="btn-primary flex-1 text-sm"
                >
                  Generate QR
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}

export default Header;
