import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Clock, Truck } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export default function Footer() {
  const { t } = useLanguage();
  const currentYear = new Date().getFullYear();

  const services = [
    { path: '/services/kurierdienste', label: t('service_courier') },
    { path: '/services/same-day', label: t('service_sameday') },
    { path: '/services/gefahrgut', label: t('service_hazmat') },
    { path: '/services/sondertransporte', label: t('service_special') },
    { path: '/services/verteilertouren', label: t('service_distribution') },
  ];

  return (
    <footer className="bg-tks-black text-white noise-overlay" data-testid="footer">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-tks-yellow w-12 h-12 flex items-center justify-center">
                <Truck className="w-6 h-6 text-black" />
              </div>
              <div>
                <span className="font-heading font-bold text-lg tracking-wide block">TKS</span>
                <span className="text-xs text-zinc-400 tracking-widest">KURIER-SERVICE GMBH</span>
              </div>
            </div>
            <p className="text-zinc-400 text-sm leading-relaxed mb-6">
              {t('about_intro')}
            </p>
            <div className="flex items-center gap-2 text-tks-yellow font-heading font-bold">
              <Clock className="w-5 h-5" />
              <span>24/7 {t('usp_24_7_desc')}</span>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-heading font-bold text-lg uppercase tracking-wide mb-6 text-tks-yellow">
              {t('footer_services')}
            </h3>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service.path}>
                  <Link
                    to={service.path}
                    className="text-zinc-400 hover:text-tks-yellow transition-colors text-sm"
                    data-testid={`footer-service-${service.path.split('/').pop()}`}
                  >
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading font-bold text-lg uppercase tracking-wide mb-6 text-tks-yellow">
              {t('footer_quick_links')}
            </h3>
            <ul className="space-y-3">
              <li>
                <Link to="/" className="text-zinc-400 hover:text-tks-yellow transition-colors text-sm" data-testid="footer-home">
                  {t('nav_home')}
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-zinc-400 hover:text-tks-yellow transition-colors text-sm" data-testid="footer-about">
                  {t('nav_about')}
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-zinc-400 hover:text-tks-yellow transition-colors text-sm" data-testid="footer-contact">
                  {t('nav_contact')}
                </Link>
              </li>
              <li>
                <Link to="/quote" className="text-zinc-400 hover:text-tks-yellow transition-colors text-sm" data-testid="footer-quote">
                  {t('nav_quote')}
                </Link>
              </li>
              <li>
                <Link to="/impressum" className="text-zinc-400 hover:text-tks-yellow transition-colors text-sm" data-testid="footer-impressum">
                  {t('footer_imprint')}
                </Link>
              </li>
              <li>
                <Link to="/datenschutz" className="text-zinc-400 hover:text-tks-yellow transition-colors text-sm" data-testid="footer-privacy">
                  {t('footer_privacy')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-heading font-bold text-lg uppercase tracking-wide mb-6 text-tks-yellow">
              {t('footer_contact')}
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-tks-yellow flex-shrink-0 mt-0.5" />
                <span className="text-zinc-400 text-sm">
                  Störwiesen 1–3<br />
                  24539 Neumünster
                </span>
              </li>
              <li>
                <a href="tel:+4943218522304" className="flex items-center gap-3 text-zinc-400 hover:text-tks-yellow transition-colors" data-testid="footer-phone">
                  <Phone className="w-5 h-5 text-tks-yellow" />
                  <span className="text-sm">+49 4321 85 22 304</span>
                </a>
              </li>
              <li>
                <a href="tel:+491793270270" className="flex items-center gap-3 text-zinc-400 hover:text-tks-yellow transition-colors" data-testid="footer-mobile">
                  <Phone className="w-5 h-5 text-tks-yellow" />
                  <span className="text-sm">+49 179 3270270</span>
                </a>
              </li>
              <li>
                <a href="mailto:info@tks-kurierservice.de" className="flex items-center gap-3 text-zinc-400 hover:text-tks-yellow transition-colors" data-testid="footer-email">
                  <Mail className="w-5 h-5 text-tks-yellow" />
                  <span className="text-sm">info@tks-kurierservice.de</span>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-zinc-500">
            <p>
              © {currentYear} {t('footer_company')}. {t('footer_rights')}.
            </p>
            <div className="flex items-center gap-6">
              <Link to="/impressum" className="hover:text-tks-yellow transition-colors">
                {t('footer_imprint')}
              </Link>
              <Link to="/datenschutz" className="hover:text-tks-yellow transition-colors">
                {t('footer_privacy')}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
