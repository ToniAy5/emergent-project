import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Shield, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const COOKIE_KEY = 'tks-cookie-consent';

export default function CookieConsent() {
  const { language } = useLanguage();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem(COOKIE_KEY);
    if (!consent) {
      const timer = setTimeout(() => setVisible(true), 1000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem(COOKIE_KEY, 'accepted');
    setVisible(false);
  };

  const handleDecline = () => {
    localStorage.setItem(COOKIE_KEY, 'declined');
    setVisible(false);
  };

  if (!visible) return null;

  const text = language === 'de' ? {
    title: 'Cookie-Einstellungen',
    body: 'Wir verwenden Cookies, um Ihnen die bestmögliche Erfahrung auf unserer Website zu bieten. Einige Cookies sind technisch notwendig, andere helfen uns, die Website zu verbessern.',
    accept: 'Alle akzeptieren',
    decline: 'Nur notwendige',
    privacy: 'Datenschutzerklärung',
  } : {
    title: 'Cookie Settings',
    body: 'We use cookies to provide you with the best possible experience on our website. Some cookies are technically necessary, others help us improve the website.',
    accept: 'Accept All',
    decline: 'Essential Only',
    privacy: 'Privacy Policy',
  };

  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-[9998] animate-fade-in-up"
      data-testid="cookie-consent-banner"
    >
      <div className="max-w-4xl mx-auto px-4 pb-4">
        <div className="bg-tks-black border border-zinc-700 rounded-2xl p-6 shadow-2xl">
          <div className="flex items-start gap-4">
            <div className="hidden sm:flex bg-tks-yellow p-2.5 rounded-xl flex-shrink-0">
              <Shield className="w-5 h-5 text-black" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-heading font-bold text-white text-base uppercase tracking-wide">
                  {text.title}
                </h3>
                <button
                  onClick={handleDecline}
                  className="text-zinc-500 hover:text-white transition-colors p-1"
                  data-testid="cookie-close-btn"
                  aria-label="Close"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <p className="text-zinc-400 text-sm leading-relaxed mb-4">
                {text.body}{' '}
                <Link
                  to="/datenschutz"
                  className="text-tks-yellow hover:underline"
                  data-testid="cookie-privacy-link"
                >
                  {text.privacy}
                </Link>
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={handleAccept}
                  className="px-6 py-2.5 bg-tks-yellow text-black font-heading font-bold text-sm uppercase tracking-wide rounded-full hover:bg-tks-yellow-hover transition-all duration-300"
                  data-testid="cookie-accept-btn"
                >
                  {text.accept}
                </button>
                <button
                  onClick={handleDecline}
                  className="px-6 py-2.5 border border-zinc-600 text-zinc-300 font-heading font-bold text-sm uppercase tracking-wide rounded-full hover:border-white hover:text-white transition-all duration-300"
                  data-testid="cookie-decline-btn"
                >
                  {text.decline}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
