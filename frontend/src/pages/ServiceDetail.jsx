import { useParams, Link, Navigate } from 'react-router-dom';
import { Truck, Zap, AlertTriangle, Package, Route, ArrowRight, Phone, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import Layout from '../components/Layout/Layout';
import { Button } from '../components/ui/button';
import ContactForm from '../components/ContactForm';
import { useMemo } from 'react';

const servicesData = {
  kurierdienste: {
    icon: Truck,
    image: 'https://images.unsplash.com/photo-1694802180731-1ee2ea37692a?auto=format&fit=crop&w=1920&q=80',
    de: {
      title: 'Kurierdienste',
      subtitle: 'Express- und Standard-Kurierdienste für schnelle, zuverlässige Lieferungen',
      metaTitle: 'Kurierdienste Neumünster | Express-Kurier Schleswig-Holstein | TKS',
      metaDesc: 'Professionelle Kurierdienste in Neumünster und Schleswig-Holstein. Express- und Standardversand für Dokumente und Pakete. Deutschlandweit und europaweit. Jetzt anfragen!',
      intro: 'Ob Dokumente, Pakete oder wichtige Unterlagen – unser Kurierdienst bringt Ihre Sendungen schnell und sicher ans Ziel. Mit unserer Erfahrung und unserem engagierten Team garantieren wir zuverlässige Lieferungen.',
      features: [
        'Dokumentenversand mit Priorität',
        'Paketlieferung bis 50 kg',
        'Express- und Standardtarife',
        'Deutschlandweite Zustellung',
        'Europaweite Lieferung möglich',
        'Sendungsverfolgung in Echtzeit'
      ],
      benefits: [
        { title: 'Schnell', desc: 'Express-Zustellung innerhalb weniger Stunden' },
        { title: 'Sicher', desc: 'Versicherte Sendungen und professionelle Handhabung' },
        { title: 'Flexibel', desc: 'Abholung und Zustellung nach Ihren Wünschen' }
      ]
    },
    en: {
      title: 'Courier Services',
      subtitle: 'Express and standard courier services for fast, reliable deliveries',
      metaTitle: 'Courier Services Neumünster | Express Courier Schleswig-Holstein | TKS',
      metaDesc: 'Professional courier services in Neumünster and Schleswig-Holstein. Express and standard shipping for documents and parcels. Nationwide and Europe-wide. Request now!',
      intro: 'Whether documents, packages, or important papers – our courier service delivers your shipments quickly and safely. With our experience and dedicated team, we guarantee reliable deliveries.',
      features: [
        'Priority document shipping',
        'Parcel delivery up to 50 kg',
        'Express and standard rates',
        'Nationwide delivery',
        'Europe-wide delivery possible',
        'Real-time shipment tracking'
      ],
      benefits: [
        { title: 'Fast', desc: 'Express delivery within hours' },
        { title: 'Safe', desc: 'Insured shipments and professional handling' },
        { title: 'Flexible', desc: 'Pickup and delivery according to your wishes' }
      ]
    }
  },
  'same-day': {
    icon: Zap,
    image: 'https://images.unsplash.com/photo-1569153689628-df82366aa3bb?auto=format&fit=crop&w=1920&q=80',
    de: {
      title: 'Same-Day & Eiltransporte',
      subtitle: 'Ihre Sendung noch heute – garantiert und zuverlässig',
      metaTitle: 'Same-Day Delivery Neumünster | Eiltransporte Schleswig-Holstein | TKS',
      metaDesc: 'Same-Day Delivery in Neumünster und Schleswig-Holstein. Eilige Sendungen am selben Tag zugestellt. 24/7 erreichbar. Deutschlandweit. Jetzt anrufen!',
      intro: 'Wenn es schnell gehen muss: Unser Same-Day-Service garantiert die Zustellung am selben Tag. Ideal für zeitkritische Sendungen, dringende Ersatzteile oder wichtige Dokumente.',
      features: [
        'Zustellung am selben Tag',
        'Abholung innerhalb von 60 Minuten',
        'Direktfahrt ohne Umwege',
        '24/7 verfügbar',
        'GPS-Tracking in Echtzeit',
        'Sofortige Zustellbestätigung'
      ],
      benefits: [
        { title: 'Sofort', desc: 'Abholung innerhalb einer Stunde möglich' },
        { title: 'Direkt', desc: 'Keine Umwege – Ihre Sendung hat Priorität' },
        { title: 'Transparent', desc: 'Verfolgen Sie Ihre Sendung live' }
      ]
    },
    en: {
      title: 'Same-Day & Express Transport',
      subtitle: 'Your shipment today – guaranteed and reliable',
      metaTitle: 'Same-Day Delivery Neumünster | Express Transport Schleswig-Holstein | TKS',
      metaDesc: 'Same-day delivery in Neumünster and Schleswig-Holstein. Urgent shipments delivered the same day. Available 24/7. Nationwide. Call now!',
      intro: 'When speed matters: Our same-day service guarantees delivery on the same day. Ideal for time-critical shipments, urgent spare parts, or important documents.',
      features: [
        'Same-day delivery',
        'Pickup within 60 minutes',
        'Direct route without detours',
        'Available 24/7',
        'Real-time GPS tracking',
        'Immediate delivery confirmation'
      ],
      benefits: [
        { title: 'Immediate', desc: 'Pickup within one hour possible' },
        { title: 'Direct', desc: 'No detours – your shipment has priority' },
        { title: 'Transparent', desc: 'Track your shipment live' }
      ]
    }
  },
  gefahrgut: {
    icon: AlertTriangle,
    image: 'https://images.unsplash.com/photo-1757191377281-fe41107bc9bc?auto=format&fit=crop&w=1920&q=80',
    de: {
      title: 'Gefahrgut & ADR-Schulung',
      subtitle: 'Geringfügige Gefahrguttransporte und professionelle ADR-Unterweisungen',
      metaTitle: 'Gefahrgut & ADR-Schulung Neumünster | ADR 1.3 Unterweisung | TKS',
      metaDesc: 'Geringfügige Gefahrguttransporte und ADR-Unterweisungen nach 1.3 in Neumünster und Schleswig-Holstein. Kompetente Beratung. Jetzt Angebot anfordern!',
      intro: 'Wir transportieren geringfügige Gefahrgüter sicher und zuverlässig. Zusätzlich bieten wir professionelle ADR-Unterweisungen nach ADR 1.3 an – für Unternehmen, die ihre Mitarbeiter schulen möchten.',
      features: [
        'Geringfügige Gefahrguttransporte',
        'ADR-Unterweisungen nach ADR 1.3',
        'Professionelle Schulungen für Ihr Personal',
        'Vollständige Dokumentation',
        'Kompetente Beratung zu Vorschriften',
        'Versicherter Transport'
      ],
      benefits: [
        { title: 'Kompetent', desc: 'Langjährige Erfahrung im Umgang mit Gefahrgütern' },
        { title: 'Schulung', desc: 'Professionelle ADR 1.3 Unterweisungen für Ihr Team' },
        { title: 'Sicher', desc: 'Strenge Sicherheitsprotokolle und vollständige Dokumentation' }
      ]
    },
    en: {
      title: 'Hazardous Goods & ADR Training',
      subtitle: 'Minor hazardous goods transport and professional ADR training',
      metaTitle: 'Hazardous Goods & ADR Training Neumünster | ADR 1.3 Training | TKS',
      metaDesc: 'Minor hazardous goods transport and ADR training according to 1.3 in Neumünster and Schleswig-Holstein. Expert consulting. Request a quote now!',
      intro: 'We transport minor hazardous goods safely and reliably. Additionally, we offer professional ADR training according to ADR 1.3 – for companies looking to train their employees.',
      features: [
        'Minor hazardous goods transport',
        'ADR training according to ADR 1.3',
        'Professional training for your staff',
        'Complete documentation',
        'Expert consulting on regulations',
        'Insured transport'
      ],
      benefits: [
        { title: 'Competent', desc: 'Years of experience handling hazardous goods' },
        { title: 'Training', desc: 'Professional ADR 1.3 training for your team' },
        { title: 'Safe', desc: 'Strict safety protocols and complete documentation' }
      ]
    }
  },
  sondertransporte: {
    icon: Package,
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1920&q=80',
    de: {
      title: 'Paket- & Sondertransporte',
      subtitle: 'Flexible Lösungen für außergewöhnliche Transportanforderungen',
      metaTitle: 'Sondertransporte Neumünster | Spezialtransporte Schleswig-Holstein | TKS',
      metaDesc: 'Sondertransporte und Spezialtransporte in Neumünster und Schleswig-Holstein. Übergrößen, empfindliche Waren, individuelle Lösungen. Jetzt beraten lassen!',
      intro: 'Nicht jede Sendung passt in die Norm. Für empfindliche oder besonders wertvolle Güter entwickeln wir individuelle Transportlösungen.',
      features: [
        'Empfindliche und fragile Waren',
        'Wertvolle Güter mit Spezialversicherung',
        'Klimatisierte Transporte',
        'Individuelle Verpackungslösungen',
        'Flexible Abwicklung',
        'White-Glove-Service'
      ],
      benefits: [
        { title: 'Individuell', desc: 'Maßgeschneiderte Lösungen für jede Anforderung' },
        { title: 'Sorgfältig', desc: 'Höchste Sorgfalt bei empfindlichen Gütern' },
        { title: 'Versichert', desc: 'Umfassender Versicherungsschutz' }
      ]
    },
    en: {
      title: 'Parcel & Special Transport',
      subtitle: 'Flexible solutions for exceptional transport requirements',
      metaTitle: 'Special Transport Neumünster | Specialized Transport Schleswig-Holstein | TKS',
      metaDesc: 'Special transport and specialized transport in Neumünster and Schleswig-Holstein. Sensitive items, individual solutions. Get advice now!',
      intro: 'Not every shipment fits the norm. For sensitive or particularly valuable goods, we develop individual transport solutions.',
      features: [
        'Sensitive and fragile items',
        'Valuable goods with special insurance',
        'Climate-controlled transport',
        'Individual packaging solutions',
        'Flexible handling',
        'White-glove service'
      ],
      benefits: [
        { title: 'Individual', desc: 'Tailored solutions for every requirement' },
        { title: 'Careful', desc: 'Highest care for sensitive goods' },
        { title: 'Insured', desc: 'Comprehensive insurance coverage' }
      ]
    }
  },
  verteilertouren: {
    icon: Route,
    image: 'https://images.unsplash.com/photo-1773871614094-ddd11df362ed?auto=format&fit=crop&w=1920&q=80',
    de: {
      title: 'Verteilertouren',
      subtitle: 'Effiziente und planbare Lieferungen für Ihr Unternehmen',
      metaTitle: 'Verteilertouren Neumünster | Logistik Schleswig-Holstein | TKS',
      metaDesc: 'Verteilertouren und regelmäßige Lieferungen in Neumünster und Schleswig-Holstein. Optimierte Routen, flexible Zeitfenster. Jetzt Angebot anfordern!',
      intro: 'Für regelmäßige Lieferungen an mehrere Standorte bieten wir optimierte Verteilertouren. Sparen Sie Zeit und Kosten durch effiziente Routenplanung.',
      features: [
        'Regelmäßige Touren nach Fahrplan',
        'Optimierte Routenplanung',
        'Mehrere Stopps pro Tour',
        'Flexible Zeitfenster',
        'Festpreise möglich',
        'Elektronische Liefernachweise'
      ],
      benefits: [
        { title: 'Planbar', desc: 'Feste Touren für zuverlässige Abläufe' },
        { title: 'Effizient', desc: 'Optimierte Routen für niedrige Kosten' },
        { title: 'Transparent', desc: 'Elektronische Nachweise für jede Lieferung' }
      ]
    },
    en: {
      title: 'Distribution Routes',
      subtitle: 'Efficient and plannable deliveries for your business',
      metaTitle: 'Distribution Routes Neumünster | Logistics Schleswig-Holstein | TKS',
      metaDesc: 'Distribution routes and regular deliveries in Neumünster and Schleswig-Holstein. Optimized routes, flexible time windows. Request a quote now!',
      intro: 'For regular deliveries to multiple locations, we offer optimized distribution routes. Save time and costs through efficient route planning.',
      features: [
        'Regular scheduled routes',
        'Optimized route planning',
        'Multiple stops per route',
        'Flexible time windows',
        'Fixed prices possible',
        'Electronic proof of delivery'
      ],
      benefits: [
        { title: 'Plannable', desc: 'Fixed routes for reliable operations' },
        { title: 'Efficient', desc: 'Optimized routes for low costs' },
        { title: 'Transparent', desc: 'Electronic proof for every delivery' }
      ]
    }
  }
};

export default function ServiceDetail() {
  const { serviceId } = useParams();
  const { t, language } = useLanguage();

  const service = servicesData[serviceId];
  const content = service ? service[language] : null;

  const serviceSchema = useMemo(() => {
    if (!content) return null;
    return {
      "@context": "https://schema.org",
      "@type": "Service",
      "name": content.title,
      "description": content.intro,
      "provider": {
        "@type": "LocalBusiness",
        "name": "TKS Kurier-Service GmbH",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Störwiesen 1-3",
          "addressLocality": "Neumünster",
          "postalCode": "24539",
          "addressRegion": "Schleswig-Holstein",
          "addressCountry": "DE"
        },
        "telephone": "+49-4321-8522304"
      },
      "areaServed": {
        "@type": "Country",
        "name": "Germany"
      },
      "url": `https://tks-kurierservice.de/services/${serviceId}`
    };
  }, [content, serviceId]);

  if (!service) {
    return <Navigate to="/services" replace />;
  }

  const Icon = service.icon;

  return (
    <Layout 
      title={content.metaTitle}
      description={content.metaDesc}
      canonicalPath={`/services/${serviceId}`}
      schemaOverride={serviceSchema}
    >
      {/* Hero */}
      <section className="relative bg-tks-black py-24 noise-overlay" data-testid="service-detail-hero">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: `url(${service.image})` }}
        />
        <div className="relative max-w-7xl mx-auto px-4 md:px-8">
          <div className="max-w-3xl">
            <div className="bg-tks-yellow w-16 h-16 flex items-center justify-center mb-6">
              <Icon className="w-8 h-8 text-black" />
            </div>
            <h1 className="font-heading font-extrabold text-4xl sm:text-5xl lg:text-6xl text-white uppercase mb-4" data-testid="service-detail-title">
              {content.title}
            </h1>
            <p className="text-xl text-zinc-300">
              {content.subtitle}
            </p>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-24 bg-white" data-testid="service-detail-content">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Left Column */}
            <div>
              <p className="text-lg text-zinc-700 mb-8 leading-relaxed">
                {content.intro}
              </p>

              <h2 className="font-heading font-bold text-2xl text-tks-black uppercase mb-6">
                {language === 'de' ? 'Unsere Leistungen' : 'Our Services'}
              </h2>
              <ul className="space-y-4 mb-12">
                {content.features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-tks-yellow flex-shrink-0 mt-0.5" />
                    <span className="text-zinc-700">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* Benefits */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {content.benefits.map((benefit, index) => (
                  <div key={index} className="bg-zinc-50 border-l-4 border-tks-yellow p-4">
                    <h3 className="font-heading font-bold text-lg text-tks-black uppercase mb-2">
                      {benefit.title}
                    </h3>
                    <p className="text-sm text-zinc-600">{benefit.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column - Contact Form */}
            <div className="bg-zinc-50 border border-zinc-200 p-8">
              <h2 className="font-heading font-bold text-2xl text-tks-black uppercase mb-6">
                {t('contact_title')}
              </h2>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-tks-yellow" data-testid="service-detail-cta">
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
                data-testid="service-detail-cta-phone"
              >
                <Phone className="w-5 h-5 mr-2" />
                {t('cta_phone')}
              </Button>
            </a>
            <Link to="/quote">
              <Button 
                variant="outline"
                className="border-2 border-black text-black hover:bg-black hover:text-white font-heading font-bold uppercase tracking-wide px-8 py-5 text-lg rounded-full w-full sm:w-auto transition-all duration-300 hover:-translate-y-0.5"
                data-testid="service-detail-cta-quote"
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
