import { Link } from 'react-router-dom';
import { CheckCircle2, Shield, Clock, Users, Truck, Target, Phone, ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import Layout from '../components/Layout/Layout';
import { Button } from '../components/ui/button';

export default function About() {
  const { t, language } = useLanguage();

  const values = [
    {
      icon: Shield,
      title: t('about_value_1'),
      desc: t('about_value_1_desc')
    },
    {
      icon: Target,
      title: t('about_value_2'),
      desc: t('about_value_2_desc')
    },
    {
      icon: Users,
      title: t('about_value_3'),
      desc: t('about_value_3_desc')
    }
  ];

  const milestones = language === 'de' ? [
    { year: '2000', text: 'Gründung der TKS Kurier-Service GmbH in Neumünster' },
    { year: '2005', text: 'Erweiterung auf deutschlandweite Transporte' },
    { year: '2010', text: 'Einführung von Gefahrgut-Schulungen nach ADR 1.3' },
    { year: '2015', text: 'Aufbau europaweiter Logistikpartnerschaften' },
    { year: '2022', text: 'Modernisierung der gesamten Fahrzeugflotte' },
    { year: '2024', text: 'Einführung von Echtzeit-Tracking-Systemen' }
  ] : [
    { year: '2000', text: 'Foundation of TKS Kurier-Service GmbH in Neumünster' },
    { year: '2005', text: 'Expansion to nationwide transport' },
    { year: '2010', text: 'Introduction of hazardous goods training according to ADR 1.3' },
    { year: '2015', text: 'Establishment of Europe-wide logistics partnerships' },
    { year: '2022', text: 'Modernization of the entire vehicle fleet' },
    { year: '2024', text: 'Introduction of real-time tracking systems' }
  ];

  return (
    <Layout 
      title={language === 'de' 
        ? 'Über uns | TKS Kurier-Service GmbH – Ihr Partner für Express-Transporte'
        : 'About Us | TKS Courier Service GmbH – Your Partner for Express Transport'}
      description={language === 'de'
        ? 'Erfahren Sie mehr über TKS Kurier-Service GmbH aus Neumünster. Seit Jahren Ihr zuverlässiger Partner für Kurier- und Expresstransporte in Schleswig-Holstein und ganz Deutschland.'
        : 'Learn more about TKS Kurier-Service GmbH from Neumünster. For years, your reliable partner for courier and express transport in Schleswig-Holstein and throughout Germany.'}
      canonicalPath="/about"
    >
      {/* Hero */}
      <section className="bg-tks-black py-20 noise-overlay" data-testid="about-hero">
        <div className="relative max-w-7xl mx-auto px-4 md:px-8">
          <h1 className="font-heading font-extrabold text-4xl sm:text-5xl lg:text-6xl text-white uppercase mb-6" data-testid="about-title">
            {t('about_title')}
          </h1>
          <p className="text-xl text-zinc-300 max-w-3xl">
            {t('about_intro')}
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-24 bg-white" data-testid="about-mission">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-tks-black uppercase mb-6">
                {t('about_mission')}
              </h2>
              <p className="text-lg text-zinc-600 leading-relaxed mb-8">
                {t('about_mission_text')}
              </p>
              
              <div className="space-y-4">
                {[
                  language === 'de' ? 'Deutschlandweite Zustellung' : 'Nationwide delivery',
                  language === 'de' ? 'Europaweite Logistikpartner' : 'Europe-wide logistics partners',
                  language === 'de' ? 'Modernste Fahrzeugflotte' : 'State-of-the-art vehicle fleet',
                  language === 'de' ? 'Erfahrenes Team' : 'Experienced team'
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-tks-yellow" />
                    <span className="text-zinc-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1664382953403-fc1ac77073a0?auto=format&fit=crop&w=800&q=80"
                alt={language === 'de' ? 'TKS Kurier-Service Team' : 'TKS Courier Service Team'}
                className="w-full h-[400px] object-cover"
              />
              <div className="absolute -bottom-6 -left-6 bg-tks-yellow p-6">
                <div className="font-heading font-extrabold text-4xl text-black">25+</div>
                <div className="font-heading font-bold text-sm text-black uppercase tracking-wide">
                  {t('trust_years')}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 bg-zinc-50" data-testid="about-values">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-tks-black uppercase text-center mb-16">
            {t('about_values')}
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <div 
                key={index}
                className="bg-white border border-zinc-200 p-8 text-center"
                data-testid={`about-value-${index}`}
              >
                <div className="bg-tks-yellow w-16 h-16 mx-auto flex items-center justify-center mb-6">
                  <value.icon className="w-8 h-8 text-black" />
                </div>
                <h3 className="font-heading font-bold text-xl text-tks-black uppercase mb-3">
                  {value.title}
                </h3>
                <p className="text-zinc-600">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-24 bg-tks-black noise-overlay" data-testid="about-timeline">
        <div className="relative max-w-7xl mx-auto px-4 md:px-8">
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-white uppercase text-center mb-16">
            {language === 'de' ? 'UNSERE GESCHICHTE' : 'OUR HISTORY'}
          </h2>
          
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-0 md:left-1/2 transform md:-translate-x-0.5 w-1 h-full bg-tks-yellow" />
            
            {/* Timeline Items */}
            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <div 
                  key={index}
                  className={`relative flex flex-col md:flex-row items-start md:items-center gap-4 md:gap-8 ${
                    index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  <div className={`w-full md:w-1/2 ${index % 2 === 0 ? 'md:text-right md:pr-12' : 'md:pl-12'}`}>
                    <div className="bg-zinc-900 border border-zinc-800 p-6 ml-8 md:ml-0">
                      <div className="font-heading font-extrabold text-2xl text-tks-yellow mb-2">
                        {milestone.year}
                      </div>
                      <p className="text-zinc-300">{milestone.text}</p>
                    </div>
                  </div>
                  
                  {/* Dot */}
                  <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 w-4 h-4 bg-tks-yellow border-4 border-tks-black" />
                  
                  <div className="hidden md:block w-1/2" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24 bg-white" data-testid="about-team">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <img 
                src="https://images.unsplash.com/photo-1768400554801-2002b63e0591?auto=format&fit=crop&w=800&q=80"
                alt={language === 'de' ? 'TKS Fahrzeugflotte' : 'TKS Vehicle Fleet'}
                className="w-full h-[400px] object-cover"
              />
            </div>
            
            <div className="order-1 lg:order-2">
              <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-tks-black uppercase mb-6">
                {language === 'de' ? 'UNSER TEAM' : 'OUR TEAM'}
              </h2>
              <p className="text-lg text-zinc-600 leading-relaxed mb-8">
                {language === 'de' 
                  ? 'Unser engagiertes Team aus erfahrenen Fahrern und Logistikexperten arbeitet täglich daran, Ihre Sendungen sicher und pünktlich ans Ziel zu bringen. Regelmäßige Schulungen und Weiterbildungen garantieren höchste Qualität.'
                  : 'Our dedicated team of experienced drivers and logistics experts works daily to deliver your shipments safely and on time. Regular training and continuing education guarantee the highest quality.'}
              </p>
              
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-zinc-50 p-4 border-l-4 border-tks-yellow">
                  <div className="font-heading font-extrabold text-3xl text-tks-black">18+</div>
                  <div className="text-sm text-zinc-600">{t('trust_vehicles')}</div>
                </div>
                <div className="bg-zinc-50 p-4 border-l-4 border-tks-yellow">
                  <div className="font-heading font-extrabold text-3xl text-tks-black">25+</div>
                  <div className="text-sm text-zinc-600">{language === 'de' ? 'Mitarbeiter' : 'Employees'}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-tks-yellow" data-testid="about-cta">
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
                data-testid="about-cta-phone"
              >
                <Phone className="w-5 h-5 mr-2" />
                {t('cta_phone')}
              </Button>
            </a>
            <Link to="/quote">
              <Button 
                variant="outline"
                className="border-2 border-black text-black hover:bg-black hover:text-white font-heading font-bold uppercase tracking-wide px-8 py-5 text-lg rounded-full w-full sm:w-auto transition-all duration-300 hover:-translate-y-0.5"
                data-testid="about-cta-quote"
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
