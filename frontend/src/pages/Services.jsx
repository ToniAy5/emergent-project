import { Link } from 'react-router-dom';
import { Truck, Zap, AlertTriangle, Package, Route, ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import Layout from '../components/Layout/Layout';

export default function Services() {
  const { t, language } = useLanguage();

  const services = [
    { 
      icon: Truck, 
      title: t('service_courier'), 
      desc: t('service_courier_desc'),
      path: '/services/kurierdienste',
      image: 'https://images.unsplash.com/photo-1694802180731-1ee2ea37692a?auto=format&fit=crop&w=800&q=80',
      features: language === 'de' 
        ? ['Dokumenten- & Paketversand', 'Express- & Standardlieferung', 'Deutschlandweit & Europa']
        : ['Document & parcel shipping', 'Express & standard delivery', 'Nationwide & Europe']
    },
    { 
      icon: Zap, 
      title: t('service_sameday'), 
      desc: t('service_sameday_desc'),
      path: '/services/same-day',
      image: 'https://images.unsplash.com/photo-1569153689628-df82366aa3bb?auto=format&fit=crop&w=800&q=80',
      features: language === 'de' 
        ? ['Lieferung am selben Tag', 'Abholung innerhalb 1h möglich', 'Tracking in Echtzeit']
        : ['Same-day delivery', 'Pickup within 1h possible', 'Real-time tracking']
    },
    { 
      icon: AlertTriangle, 
      title: t('service_hazmat'), 
      desc: t('service_hazmat_desc'),
      path: '/services/gefahrgut',
      image: 'https://images.unsplash.com/photo-1757191377281-fe41107bc9bc?auto=format&fit=crop&w=800&q=80',
      features: language === 'de' 
        ? ['Geringfügige Gefahrgüter', 'ADR-Unterweisungen nach 1.3', 'Kompetente Beratung']
        : ['Minor hazardous goods', 'ADR training acc. to 1.3', 'Expert consulting']
    },
    { 
      icon: Package, 
      title: t('service_special'), 
      desc: t('service_special_desc'),
      path: '/services/sondertransporte',
      image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80',
      features: language === 'de' 
        ? ['Empfindliche Waren', 'Individuelle Lösungen', 'Flexible Abwicklung']
        : ['Sensitive goods', 'Individual solutions', 'Flexible handling']
    },
    { 
      icon: Route, 
      title: t('service_distribution'), 
      desc: t('service_distribution_desc'),
      path: '/services/verteilertouren',
      image: 'https://images.unsplash.com/photo-1773871614094-ddd11df362ed?auto=format&fit=crop&w=800&q=80',
      features: language === 'de' 
        ? ['Optimierte Routen', 'Regelmäßige Touren', 'Flexible Zeitfenster']
        : ['Optimized routes', 'Regular tours', 'Flexible time windows']
    },
  ];

  return (
    <Layout 
      title={language === 'de' ? 'Leistungen | TKS Kurier-Service GmbH' : 'Services | TKS Courier Service GmbH'}
      description={language === 'de' ? 'Unsere Leistungen: Express-Kurierdienste, Same-Day Delivery, Gefahrgut-Schulungen, Sondertransporte und Verteilertouren.' : 'Our services: Express courier, same-day delivery, hazmat training, special transport and distribution routes.'}
      canonicalPath="/services"
    >
      {/* Hero */}
      <section className="bg-tks-black py-24 md:py-32" data-testid="services-hero">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <p className="text-tks-yellow font-heading uppercase tracking-[0.2em] text-sm mb-4">
            {language === 'de' ? 'Was wir bieten' : 'What we offer'}
          </p>
          <h1 className="font-heading font-extrabold text-4xl sm:text-5xl lg:text-6xl text-white uppercase tracking-tight">
            {t('services_title')}
          </h1>
          <p className="mt-6 text-zinc-400 text-lg max-w-2xl leading-relaxed">
            {t('services_subtitle')}
          </p>
        </div>
      </section>

      {/* Service Rows */}
      <section className="py-24 md:py-32 bg-white" data-testid="services-list">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="space-y-32">
            {services.map((service, idx) => {
              const Icon = service.icon;
              const isReversed = idx % 2 === 1;
              
              return (
                <div 
                  key={service.path}
                  className={`grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center ${isReversed ? 'lg:direction-rtl' : ''}`}
                  data-testid={`service-row-${idx}`}
                >
                  {/* Image */}
                  <div className={`lg:col-span-6 ${isReversed ? 'lg:order-2' : 'lg:order-1'}`}>
                    <div className="overflow-hidden rounded-3xl group">
                      <img 
                        src={service.image}
                        alt={service.title}
                        className="w-full h-[320px] lg:h-[420px] object-cover transition-transform duration-700 group-hover:scale-105"
                        loading="lazy"
                      />
                    </div>
                  </div>

                  {/* Content */}
                  <div className={`lg:col-span-6 ${isReversed ? 'lg:order-1' : 'lg:order-2'}`}>
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-14 h-14 bg-tks-yellow/10 rounded-2xl flex items-center justify-center">
                        <Icon className="w-7 h-7 text-tks-yellow" />
                      </div>
                      <h2 className="font-heading font-extrabold text-2xl sm:text-3xl lg:text-4xl text-tks-black uppercase tracking-tight">
                        {service.title}
                      </h2>
                    </div>
                    
                    <p className="text-zinc-600 text-base lg:text-lg leading-relaxed mb-8">
                      {service.desc}
                    </p>

                    <ul className="space-y-3 mb-10">
                      {service.features.map((feature, fIdx) => (
                        <li key={fIdx} className="flex items-center gap-3 text-tks-black">
                          <span className="w-2 h-2 bg-tks-yellow rounded-full flex-shrink-0" />
                          <span className="text-sm lg:text-base">{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <Link to={service.path}>
                      <button 
                        className="inline-flex items-center gap-3 px-8 py-4 bg-tks-yellow text-tks-black font-bold rounded-full hover:bg-[#FFEA66] transition-all duration-300 transform hover:-translate-y-1 shadow-[0_8px_30px_rgba(255,212,0,0.25)] hover:shadow-[0_12px_40px_rgba(255,212,0,0.35)]"
                        data-testid={`service-cta-${idx}`}
                      >
                        {t('learn_more')}
                        <ArrowRight className="w-5 h-5" />
                      </button>
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-tks-black py-24" data-testid="services-cta">
        <div className="max-w-4xl mx-auto px-6 md:px-12 text-center">
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white uppercase tracking-tight mb-6">
            {t('cta_title')}
          </h2>
          <p className="text-zinc-400 text-lg mb-10 max-w-xl mx-auto leading-relaxed">
            {t('cta_subtitle')}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="tel:+4943218522304">
              <button 
                className="inline-flex items-center gap-3 px-8 py-4 bg-tks-yellow text-tks-black font-bold rounded-full hover:bg-[#FFEA66] transition-all duration-300 transform hover:-translate-y-1 shadow-[0_8px_30px_rgba(255,212,0,0.3)]"
                data-testid="services-cta-phone"
              >
                {t('cta_phone')}
              </button>
            </a>
            <Link to="/quote">
              <button 
                className="inline-flex items-center gap-3 px-8 py-4 bg-transparent text-white font-bold rounded-full border-2 border-white/30 hover:border-white hover:bg-white/10 transition-all duration-300 transform hover:-translate-y-1"
                data-testid="services-cta-quote"
              >
                {t('cta_quote')}
              </button>
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
