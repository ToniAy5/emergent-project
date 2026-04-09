import { Link } from 'react-router-dom';
import { 
  Clock, MapPin, Zap, Shield, Truck, Package, 
  AlertTriangle, Route, Phone, ArrowRight, CheckCircle2, Star
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import Layout from '../components/Layout/Layout';
import { Button } from '../components/ui/button';
import ContactForm from '../components/ContactForm';

export default function Home() {
  const { t, language } = useLanguage();

  const usps = [
    { icon: Clock, title: t('usp_24_7'), desc: t('usp_24_7_desc') },
    { icon: MapPin, title: t('usp_nationwide'), desc: t('usp_nationwide_desc') },
    { icon: Zap, title: t('usp_same_day'), desc: t('usp_same_day_desc') },
    { icon: Shield, title: t('usp_hazmat'), desc: t('usp_hazmat_desc') },
  ];

  const services = [
    { 
      icon: Truck, 
      title: t('service_courier'), 
      desc: t('service_courier_desc'),
      path: '/services/kurierdienste'
    },
    { 
      icon: Zap, 
      title: t('service_sameday'), 
      desc: t('service_sameday_desc'),
      path: '/services/same-day'
    },
    { 
      icon: AlertTriangle, 
      title: t('service_hazmat'), 
      desc: t('service_hazmat_desc'),
      path: '/services/gefahrgut'
    },
    { 
      icon: Package, 
      title: t('service_special'), 
      desc: t('service_special_desc'),
      path: '/services/sondertransporte'
    },
    { 
      icon: Route, 
      title: t('service_distribution'), 
      desc: t('service_distribution_desc'),
      path: '/services/verteilertouren'
    },
  ];

  const stats = [
    { value: '25+', label: t('trust_years') },
    { value: '50.000+', label: t('trust_deliveries') },
    { value: '500+', label: t('trust_customers') },
    { value: '18+', label: t('trust_vehicles') },
  ];

  const testimonials = [
    {
      name: 'Michael K.',
      company: 'Pharma GmbH',
      text: language === 'de' 
        ? 'TKS liefert unsere zeitkritischen Pharma-Sendungen immer pünktlich und zuverlässig. Absolut empfehlenswert!'
        : 'TKS delivers our time-critical pharma shipments always on time and reliably. Highly recommended!',
      rating: 5
    },
    {
      name: 'Sandra M.',
      company: 'Automotive AG',
      text: language === 'de'
        ? 'Same-Day Lieferungen funktionieren einwandfrei. Der Service ist professionell und die Kommunikation hervorragend.'
        : 'Same-day deliveries work flawlessly. The service is professional and communication is excellent.',
      rating: 5
    },
    {
      name: 'Thomas B.',
      company: 'Tech Solutions',
      text: language === 'de'
        ? '24/7 Erreichbarkeit und flexible Lösungen – genau das brauchen wir für unser Geschäft.'
        : '24/7 availability and flexible solutions – exactly what we need for our business.',
      rating: 5
    },
  ];

  return (
    <Layout 
      title={language === 'de' 
        ? 'TKS Kurier-Service GmbH | Express-Kurierdienste & Same-Day Delivery Neumünster'
        : 'TKS Courier Service GmbH | Express Courier Services & Same-Day Delivery Neumünster'}
      canonicalPath="/"
    >
      {/* Hero Section */}
      <section 
        className="relative bg-tks-black min-h-[90vh] flex items-center noise-overlay"
        data-testid="hero-section"
      >
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1639416943955-c1281e3c2da3?auto=format&fit=crop&w=1920&q=80)' }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-tks-black via-tks-black/90 to-transparent" />
        
        <div className="relative max-w-7xl mx-auto px-4 md:px-8 py-24">
          <div className="max-w-3xl">
            <div className="inline-block bg-tks-yellow text-black px-4 py-1 font-heading font-bold text-sm uppercase tracking-widest mb-6 animate-fade-in-up">
              {language === 'de' ? 'Kurierdienst Neumünster • Schleswig-Holstein' : 'Courier Service Neumünster • Schleswig-Holstein'}
            </div>
            
            <h1 className="font-heading font-extrabold text-4xl sm:text-5xl lg:text-6xl text-white uppercase leading-tight mb-6 animate-fade-in-up animation-delay-100" data-testid="hero-title">
              {t('hero_title')}
            </h1>
            
            <p className="text-lg md:text-xl text-zinc-300 mb-8 animate-fade-in-up animation-delay-200" data-testid="hero-subtitle">
              {t('hero_subtitle')}
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up animation-delay-300">
              <Link to="/quote">
                <Button 
                  className="bg-tks-yellow text-black hover:bg-tks-yellow-hover font-heading font-bold uppercase tracking-wide px-8 py-5 text-lg rounded-full btn-shadow w-full sm:w-auto"
                  data-testid="hero-cta-primary"
                >
                  {t('hero_cta_primary')}
                </Button>
              </Link>
              <Link to="/services">
                <Button 
                  variant="outline"
                  className="border-2 border-white text-white hover:bg-white hover:text-black font-heading font-bold uppercase tracking-wide px-8 py-5 text-lg rounded-full w-full sm:w-auto transition-all duration-300 hover:-translate-y-0.5"
                  data-testid="hero-cta-secondary"
                >
                  {t('hero_cta_secondary')}
                </Button>
              </Link>
            </div>

            {/* Quick Contact */}
            <div className="mt-12 flex flex-col sm:flex-row items-start sm:items-center gap-6 animate-fade-in-up animation-delay-400">
              <a 
                href="tel:+4943218522304" 
                className="flex items-center gap-3 text-white hover:text-tks-yellow transition-colors group"
                data-testid="hero-phone"
              >
                <div className="bg-tks-yellow p-3 group-hover:scale-110 transition-transform">
                  <Phone className="w-6 h-6 text-black" />
                </div>
                <div>
                  <span className="block text-sm text-zinc-400">{t('cta_phone')}</span>
                  <span className="font-heading font-bold text-xl">+49 4321 85 22 304</span>
                </div>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* USP Bar */}
      <section className="bg-tks-yellow py-8" data-testid="usp-section">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {usps.map((usp, index) => (
              <div 
                key={index} 
                className="flex items-center gap-4"
                data-testid={`usp-${index}`}
              >
                <div className="bg-black p-3">
                  <usp.icon className="w-6 h-6 text-tks-yellow" />
                </div>
                <div>
                  <span className="font-heading font-bold text-black uppercase tracking-wide block">{usp.title}</span>
                  <span className="text-sm text-black/70">{usp.desc}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-zinc-50" data-testid="services-section">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center mb-16">
            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl text-tks-black uppercase mb-4" data-testid="services-title">
              {t('services_title')}
            </h2>
            <p className="text-lg text-zinc-600 max-w-2xl mx-auto">
              {t('services_subtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {services.map((service, index) => (
              <Link
                key={index}
                to={service.path}
                className="group relative bg-zinc-50 rounded-3xl p-10 hover:bg-white hover:shadow-xl transition-all duration-500 flex flex-col h-full"
                data-testid={`service-card-${index}`}
              >
                <div className="bg-tks-yellow/10 w-14 h-14 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-tks-yellow group-hover:scale-110 transition-all duration-300">
                  <service.icon className="w-7 h-7 text-tks-yellow group-hover:text-black transition-colors" />
                </div>
                <h3 className="font-heading font-bold text-xl uppercase text-tks-black mb-3">
                  {service.title}
                </h3>
                <p className="text-zinc-600 text-sm leading-relaxed flex-grow mb-6">
                  {service.desc}
                </p>
                <div className="flex items-center gap-2 text-tks-black font-heading font-bold uppercase text-sm group-hover:text-tks-yellow transition-colors">
                  {t('learn_more')}
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Trust / Stats Section */}
      <section className="py-24 bg-tks-black noise-overlay" data-testid="trust-section">
        <div className="relative max-w-7xl mx-auto px-4 md:px-8">
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white uppercase text-center mb-16" data-testid="trust-title">
            {t('trust_title')}
          </h2>
          
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            {stats.map((stat, index) => (
              <div 
                key={index} 
                className="text-center"
                data-testid={`stat-${index}`}
              >
                <div className="font-heading font-extrabold text-5xl lg:text-6xl text-tks-yellow mb-2">
                  {stat.value}
                </div>
                <div className="text-zinc-400 uppercase tracking-wide text-sm">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          {/* Trust Features */}
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { 
                title: language === 'de' ? 'Regionale Expertise' : 'Regional Expertise',
                desc: language === 'de' ? 'Seit über 25 Jahren fest verwurzelt in Schleswig-Holstein und ganz Deutschland.' : 'Firmly rooted in Schleswig-Holstein and throughout Germany for over 25 years.'
              },
              { 
                title: language === 'de' ? 'Geschultes Personal' : 'Trained Staff',
                desc: language === 'de' ? 'Professionelle ADR-Unterweisungen nach 1.3 und erfahrene Fahrer.' : 'Professional ADR training according to 1.3 and experienced drivers.'
              },
              { 
                title: language === 'de' ? 'Moderne Flotte' : 'Modern Fleet',
                desc: language === 'de' ? 'GPS-überwachte Fahrzeuge für maximale Transparenz.' : 'GPS-monitored vehicles for maximum transparency.'
              },
            ].map((feature, index) => (
              <div key={index} className="bg-zinc-900 border border-zinc-800 p-6">
                <CheckCircle2 className="w-8 h-8 text-tks-yellow mb-4" />
                <h3 className="font-heading font-bold text-lg text-white uppercase mb-2">{feature.title}</h3>
                <p className="text-zinc-400 text-sm">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 bg-white" data-testid="testimonials-section">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl text-tks-black uppercase text-center mb-16" data-testid="testimonials-title">
            {t('testimonials_title')}
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div 
                key={index} 
                className="bg-zinc-50 border-l-4 border-tks-yellow p-8"
                data-testid={`testimonial-${index}`}
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-tks-yellow text-tks-yellow" />
                  ))}
                </div>
                <p className="text-zinc-700 mb-6 italic">"{testimonial.text}"</p>
                <div>
                  <div className="font-heading font-bold text-tks-black">{testimonial.name}</div>
                  <div className="text-sm text-zinc-500">{testimonial.company}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-24 bg-zinc-50" data-testid="contact-section">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            <div>
              <h2 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl text-tks-black uppercase mb-6" data-testid="contact-title">
                {t('contact_title')}
              </h2>
              <p className="text-lg text-zinc-600 mb-8">
                {t('contact_subtitle')}
              </p>
              
              {/* Contact Info Cards */}
              <div className="space-y-4">
                <a 
                  href="tel:+4943218522304" 
                  className="flex items-center gap-4 bg-white border border-zinc-200 p-4 hover:border-tks-yellow transition-colors group"
                  data-testid="contact-phone-card"
                >
                  <div className="bg-tks-yellow p-3">
                    <Phone className="w-6 h-6 text-black" />
                  </div>
                  <div>
                    <span className="block text-sm text-zinc-500">{language === 'de' ? 'Telefon' : 'Phone'}</span>
                    <span className="font-heading font-bold text-tks-black">+49 4321 85 22 304</span>
                  </div>
                </a>
                
                <div className="flex items-center gap-4 bg-white border border-zinc-200 p-4">
                  <div className="bg-tks-yellow p-3">
                    <MapPin className="w-6 h-6 text-black" />
                  </div>
                  <div>
                    <span className="block text-sm text-zinc-500">{language === 'de' ? 'Adresse' : 'Address'}</span>
                    <span className="font-heading font-bold text-tks-black">Störwiesen 1–3, 24539 Neumünster</span>
                  </div>
                </div>
                
                <div className="flex items-center gap-4 bg-white border border-zinc-200 p-4">
                  <div className="bg-tks-yellow p-3">
                    <Clock className="w-6 h-6 text-black" />
                  </div>
                  <div>
                    <span className="block text-sm text-zinc-500">{language === 'de' ? 'Erreichbarkeit' : 'Availability'}</span>
                    <span className="font-heading font-bold text-tks-black">24/7 – {t('usp_24_7_desc')}</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-white border border-zinc-200 p-8">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 bg-tks-yellow" data-testid="cta-section">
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
                className="bg-black text-white hover:bg-zinc-800 font-heading font-bold uppercase tracking-wide px-8 py-5 text-lg rounded-full w-full sm:w-auto transition-all duration-300 hover:-translate-y-0.5"
                data-testid="cta-phone-btn"
              >
                <Phone className="w-5 h-5 mr-2" />
                {t('cta_phone')}
              </Button>
            </a>
            <Link to="/quote">
              <Button 
                variant="outline"
                className="border-2 border-black text-black hover:bg-black hover:text-white font-heading font-bold uppercase tracking-wide px-8 py-5 text-lg rounded-full w-full sm:w-auto transition-all duration-300 hover:-translate-y-0.5"
                data-testid="cta-quote-btn"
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
