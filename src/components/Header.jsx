import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { LayoutDashboard, LogOut, Menu, X, Sun, Moon, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { Container, Logo, cn } from './ui';

const NAV = [
  { to: '/features', label: 'Features' },
  { to: '/templates', label: 'Templates' },
  { to: '/qr-scanner', label: 'Scanner' },
  { to: '/pricing', label: 'Pricing' },
  { to: '/developers', label: 'Developers' },
];

const MOBILE_EXTRA = [
  { to: '/barcode-generator', label: 'Barcode generator' },
  { to: '/bulk', label: 'Bulk CSV' },
  { to: '/generator/dynamic-qr-generator', label: 'Dynamic QR' },
  { to: '/blog', label: 'Blog' },
  { to: '/faq', label: 'FAQ' },
];

function Header() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close the drawer on navigation and lock body scroll while open.
  useEffect(() => setMobileOpen(false), [location.pathname]);
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleLogout = async () => {
    await logout();
    setMobileOpen(false);
    navigate('/login');
  };

  const handleCreate = (e) => {
    setMobileOpen(false);
    const el = document.getElementById('generator');
    if (el) {
      e.preventDefault();
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const navLinkClass = ({ isActive }) =>
    cn(
      'rounded-lg px-3 py-1.5 text-[14px] transition-colors duration-150',
      isActive ? 'text-fg' : 'text-fg-muted hover:text-fg'
    );

  return (
    <>
    <header
      className={cn(
        'sticky top-0 z-50 w-full transition-[background-color,border-color] duration-200',
        scrolled || mobileOpen
          ? 'border-b border-line bg-canvas/80 backdrop-blur-md supports-[backdrop-filter]:bg-canvas/70'
          : 'border-b border-transparent bg-canvas'
      )}
    >
      <Container className="flex h-16 items-center justify-between gap-6">
        <div className="flex items-center gap-8">
          <Logo />
          <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Main">
            {NAV.map((item) => (
              <NavLink key={item.to} to={item.to} className={navLinkClass}>
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={toggleTheme}
            className="flex h-9 w-9 items-center justify-center rounded-lg text-fg-muted transition-colors hover:bg-subtle hover:text-fg"
            aria-label="Toggle dark mode"
          >
            <Moon size={16} className="dark:hidden" />
            <Sun size={16} className="hidden dark:block" />
          </button>

          {user ? (
            <div className="hidden items-center gap-1 lg:flex">
              <Link to="/dashboard" className="btn-ghost btn-sm">
                <LayoutDashboard size={15} />
                Dashboard
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="flex h-9 w-9 items-center justify-center rounded-lg text-fg-muted transition-colors hover:bg-subtle hover:text-fg"
                aria-label="Log out"
                title={`Log out ${user?.name || user?.email || ''}`}
              >
                <LogOut size={15} />
              </button>
            </div>
          ) : (
            <Link to="/login" className="btn-ghost btn-sm hidden lg:inline-flex">
              Log in
            </Link>
          )}

          <Link to="/#generator" onClick={handleCreate} className="btn-primary btn-sm hidden sm:inline-flex">
            Create QR code
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="flex h-9 w-9 items-center justify-center rounded-lg text-fg transition-colors hover:bg-subtle lg:hidden"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </Container>

    </header>

      {/* Mobile drawer: rendered outside <header> on purpose. The header's
          backdrop-filter makes it the containing block for fixed children,
          which collapsed this panel to 0px when it lived inside. */}
      {mobileOpen && (
        <div id="mobile-nav" className="fixed inset-x-0 bottom-0 top-16 z-40 overflow-y-auto bg-canvas lg:hidden animate-fadeIn">
          <Container className="flex min-h-full flex-col py-4">
            <nav aria-label="Mobile" className="flex flex-col">
              {[...NAV, ...MOBILE_EXTRA, ...(user ? [{ to: '/dashboard', label: 'Dashboard' }] : [])].map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="flex items-center justify-between border-b border-line py-4 text-[17px] font-medium text-fg"
                >
                  {item.label}
                  <ArrowRight size={16} className="text-fg-subtle" />
                </Link>
              ))}
            </nav>
            <div className="mt-auto flex flex-col gap-2 pt-8">
              <Link to="/#generator" onClick={handleCreate} className="btn-primary btn-lg w-full">
                Create QR code
              </Link>
              {user ? (
                <button type="button" onClick={handleLogout} className="btn-secondary btn-lg w-full">
                  Log out
                </button>
              ) : (
                <Link to="/login" className="btn-secondary btn-lg w-full">
                  Log in
                </Link>
              )}
            </div>
          </Container>
        </div>
      )}
    </>
  );
}

export default Header;
