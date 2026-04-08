import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, Mail, Globe } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { Button } from '../ui/button';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { t, language, toggleLanguage } = useLanguage();
  const location = useLocation();

  const navItems = [
    { path: '/', label: t('nav_home') },
    { path: '/services', label: t('nav_services') },
    { path: '/about', label: t('nav_about') },
    { path: '/contact', label: t('nav_contact') },
  ];

  const isActive = (path) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <>
      {/* Top Bar */}
      <div className="bg-tks-yellow text-black py-2" data-testid="top-bar">
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-wrap justify-between items-center text-sm font-medium">
          <div className="flex items-center gap-4 md:gap-6">
            <a href="tel:+4943218522304" className="flex items-center gap-2 hover:underline" data-testid="top-phone">
              <Phone className="w-4 h-4" />
              <span className="hidden sm:inline">+49 4321 85 22 304</span>
            </a>
            <a href="mailto:info@tks-kurierservice.de" className="flex items-center gap-2 hover:underline" data-testid="top-email">
              <Mail className="w-4 h-4" />
              <span className="hidden md:inline">info@tks-kurierservice.de</span>
            </a>
          </div>
          <div className="flex items-center gap-2">
            <span className="hidden sm:inline font-bold">24/7 {t('usp_24_7_desc')}</span>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className="bg-tks-black text-white sticky top-0 z-50 noise-overlay" data-testid="main-header">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3" data-testid="logo-link">
              <div className="bg-tks-yellow w-12 h-12 flex items-center justify-center">
                <span className="font-heading font-bold text-black text-2xl">TKS</span>
              </div>
              <div className="hidden sm:block">
                <span className="font-heading font-bold text-lg tracking-wide">KURIER-SERVICE</span>
                <span className="block text-xs text-zinc-400 tracking-widest">GMBH</span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-8" data-testid="desktop-nav">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`font-heading font-semibold text-sm uppercase tracking-wide transition-colors hover:text-tks-yellow ${
                    isActive(item.path) ? 'text-tks-yellow' : 'text-white'
                  }`}
                  data-testid={`nav-${item.path.replace('/', '') || 'home'}`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            {/* Desktop Actions */}
            <div className="hidden lg:flex items-center gap-4">
              <button
                onClick={toggleLanguage}
                className="flex items-center gap-2 text-sm font-medium hover:text-tks-yellow transition-colors"
                data-testid="language-toggle"
              >
                <Globe className="w-4 h-4" />
                <span>{language.toUpperCase()}</span>
              </button>
              <Link to="/quote">
                <Button 
                  className="bg-tks-yellow text-black hover:bg-tks-yellow-hover font-heading font-bold uppercase tracking-wide px-6 py-2.5 rounded-full btn-shadow"
                  data-testid="header-quote-btn"
                >
                  {t('nav_quote')}
                </Button>
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex lg:hidden items-center gap-4">
              <button
                onClick={toggleLanguage}
                className="flex items-center gap-1 text-sm font-medium hover:text-tks-yellow transition-colors"
                data-testid="mobile-language-toggle"
              >
                <Globe className="w-4 h-4" />
                <span>{language.toUpperCase()}</span>
              </button>
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="p-2 hover:text-tks-yellow transition-colors"
                data-testid="mobile-menu-btn"
              >
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden bg-tks-black border-t border-zinc-800" data-testid="mobile-menu">
            <div className="max-w-7xl mx-auto px-4 py-4">
              <nav className="flex flex-col gap-4">
                {navItems.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setIsMenuOpen(false)}
                    className={`font-heading font-semibold text-lg uppercase tracking-wide py-2 border-b border-zinc-800 transition-colors hover:text-tks-yellow ${
                      isActive(item.path) ? 'text-tks-yellow' : 'text-white'
                    }`}
                    data-testid={`mobile-nav-${item.path.replace('/', '') || 'home'}`}
                  >
                    {item.label}
                  </Link>
                ))}
                <Link to="/quote" onClick={() => setIsMenuOpen(false)}>
                  <Button 
                    className="w-full bg-tks-yellow text-black hover:bg-tks-yellow-hover font-heading font-bold uppercase tracking-wide py-4 mt-2 rounded-full"
                    data-testid="mobile-quote-btn"
                  >
                    {t('nav_quote')}
                  </Button>
                </Link>
              </nav>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
