import { Link } from 'react-router-dom';
import { Truck, Zap, AlertTriangle, Package, Route, ArrowRight, Phone } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import Layout from '../components/Layout/Layout';
import { Button } from '../components/ui/button';

export default function Services() {
  const { t, language } = useLanguage();

  const services = [
    { 
      icon: Truck, 
      title: t('service_courier'), 
      desc: t('service_courier_desc'),
      path: '/services/kurierdienste',
      image: 'https://images.pexels.com/photos/4246120/pexels-photo-4246120.jpeg?auto=compress&cs=tinysrgb&w=800',
      features: language === 'de' 
        ? ['Dokumenten- & Paketversand', 'Express- & Standardlieferung', 'Deutschlandweit & Europa']
        : ['Document & parcel shipping', 'Express & standard delivery', 'Nationwide & Europe']
    },
    { 
      icon: Zap, 
      title: t('service_sameday'), 
      desc: t('service_sameday_desc'),
      path: '/services/same-day',
      image: 'https://images.pexels.com/photos/6169668/pexels-photo-6169668.jpeg?auto=compress&cs=tinysrgb&w=800',
      features: language === 'de' 
        ? ['Lieferung am selben Tag', 'Abholung innerhalb 1h möglich', 'Tracking in Echtzeit']
        : ['Same-day delivery', 'Pickup within 1h possible', 'Real-time tracking']
    },
    { 
      icon: AlertTriangle, 
      title: t('service_hazmat'), 
      desc: t('service_hazmat_desc'),
      path: '/services/gefahrgut',
      image: 'https://images.pexels.com/photos/4483608/pexels-photo-4483608.jpeg?auto=compress&cs=tinysrgb&w=800',
      features: language === 'de' 
        ? ['ADR-zertifizierte Fahrer', 'Alle Gefahrgutklassen', 'Dokumentation & Beratung']
        : ['ADR-certified drivers', 'All hazmat classes', 'Documentation & consulting']
    },
    { 
      icon: Package, 
      title: t('service_special'), 
      desc: t('service_special_desc'),
      path: '/services/sondertransporte',
      image: 'https://images.pexels.com/photos/4483610/pexels-photo-4483610.jpeg?auto=compress&cs=tinysrgb&w=800',
      features: language === 'de' 
        ? ['Übergrößen & Schwergut', 'Empfindliche Waren', 'Individuelle Lösungen']
        : ['Oversized & heavy goods', 'Sensitive goods', 'Individual solutions']
    },
    { 
      icon: Route, 
      title: t('service_distribution'), 
      desc: t('service_distribution_desc'),
      path: '/services/verteilertouren',
      image: 'https://images.pexels.com/photos/4391470/pexels-photo-4391470.jpeg?auto=compress&cs=tinysrgb&w=800',
      features: language === 'de' 
        ? ['Regelmäßige Touren', 'Optimierte Routen', 'Flexible Zeitfenster']
        : ['Regular routes', 'Optimized routes', 'Flexible time windows']
    },
  ];

  return (
    <Layout 
      title={language === 'de' 
        ? 'Unsere Leistungen | TKS Kurier-Service GmbH – Express-Transport Schleswig-Holstein'
        : 'Our Services | TKS Courier Service GmbH – Express Transport Schleswig-Holstein'}
      description={language === 'de'
        ? 'TKS Kurier-Service bietet Express-Kurierdienste, Same-Day Delivery, Gefahrguttransporte, Sondertransporte und Verteilertouren. Jetzt informieren!'
        : 'TKS Courier Service offers express courier services, same-day delivery, hazardous goods transport, special transport and distribution routes. Learn more!'}
      canonicalPath="/services"
    >
      {/* Hero */}
      <section className="bg-tks-black py-20 noise-overlay" data-testid="services-hero">
        <div className="relative max-w-7xl mx-auto px-4 md:px-8 text-center">
          <h1 className="font-heading font-extrabold text-4xl sm:text-5xl lg:text-6xl text-white uppercase mb-6" data-testid="services-page-title">
            {t('services_title')}
          </h1>
          <p className="text-lg md:text-xl text-zinc-300 max-w-3xl mx-auto">
            {t('services_subtitle')}
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 bg-white" data-testid="services-grid">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="space-y-16">
            {services.map((service, index) => (
              <div 
                key={index}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center ${
                  index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                }`}
                data-testid={`service-section-${index}`}
              >
                <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                  <div className="relative overflow-hidden">
                    <img 
                      src={service.image} 
                      alt={service.title}
                      className="w-full h-64 md:h-80 object-cover"
                    />
                    <div className="absolute top-4 left-4 bg-tks-yellow p-3">
                      <service.icon className="w-8 h-8 text-black" />
                    </div>
                  </div>
                </div>
                
                <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                  <h2 className="font-heading font-extrabold text-2xl sm:text-3xl lg:text-4xl text-tks-black uppercase mb-4">
                    {service.title}
                  </h2>
                  <p className="text-zinc-600 text-lg mb-6">
                    {service.desc}
                  </p>
                  <ul className="space-y-3 mb-8">
                    {service.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-3">
                        <div className="w-2 h-2 bg-tks-yellow" />
                        <span className="text-zinc-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Link to={service.path}>
                    <Button 
                      className="bg-tks-yellow text-black hover:bg-tks-yellow-hover font-heading font-bold uppercase tracking-wide px-8 py-4 btn-shadow"
                      data-testid={`service-cta-${index}`}
                    >
                      {t('learn_more')}
                      <ArrowRight className="w-5 h-5 ml-2" />
                    </Button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-tks-yellow" data-testid="services-cta">
        <div className="max-w-7xl mx-auto px-4 md:px-8 text-center">
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-black uppercase mb-4">
            {t('cta_title')}
          </h2>
          <p className="text-lg text-black/80 mb-8">
            {t('cta_subtitle')}
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a href="tel:+4943218522304">
              <Button 
                className="bg-black text-white hover:bg-zinc-800 font-heading font-bold uppercase tracking-wide px-8 py-6 text-lg w-full sm:w-auto"
                data-testid="services-cta-phone"
              >
                <Phone className="w-5 h-5 mr-2" />
                {t('cta_phone')}
              </Button>
            </a>
            <Link to="/quote">
              <Button 
                variant="outline"
                className="border-2 border-black text-black hover:bg-black hover:text-white font-heading font-bold uppercase tracking-wide px-8 py-6 text-lg w-full sm:w-auto"
                data-testid="services-cta-quote"
              >
                {t('cta_quote')}
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
