import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import Layout from '../components/Layout/Layout';
import ContactForm from '../components/ContactForm';

export default function Contact() {
  const { t, language } = useLanguage();

  return (
    <Layout 
      title={language === 'de' 
        ? 'Kontakt | TKS Kurier-Service GmbH – Jetzt anfragen'
        : 'Contact | TKS Courier Service GmbH – Request now'}
      description={language === 'de'
        ? 'Kontaktieren Sie TKS Kurier-Service GmbH in Neumünster. 24/7 erreichbar unter +49 4321 85 22 304. Express-Kurierdienste, Same-Day Delivery und Gefahrguttransporte.'
        : 'Contact TKS Courier Service GmbH in Neumünster. Available 24/7 at +49 4321 85 22 304. Express courier services, same-day delivery and hazardous goods transport.'}
      canonicalPath="/contact"
    >
      {/* Hero */}
      <section className="bg-tks-black py-20 noise-overlay" data-testid="contact-hero">
        <div className="relative max-w-7xl mx-auto px-4 md:px-8">
          <h1 className="font-heading font-extrabold text-4xl sm:text-5xl lg:text-6xl text-white uppercase mb-6" data-testid="contact-page-title">
            {t('contact_title')}
          </h1>
          <p className="text-xl text-zinc-300 max-w-3xl">
            {t('contact_subtitle')}
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-24 bg-white" data-testid="contact-content">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Contact Info */}
            <div>
              <h2 className="font-heading font-bold text-2xl text-tks-black uppercase mb-8">
                {language === 'de' ? 'SO ERREICHEN SIE UNS' : 'HOW TO REACH US'}
              </h2>
              
              <div className="space-y-6 mb-12">
                <a 
                  href="tel:+4943218522304" 
                  className="flex items-start gap-4 bg-zinc-50 border border-zinc-200 p-6 hover:border-tks-yellow transition-colors group"
                  data-testid="contact-info-phone"
                >
                  <div className="bg-tks-yellow p-4">
                    <Phone className="w-6 h-6 text-black" />
                  </div>
                  <div>
                    <span className="block text-sm text-zinc-500 uppercase tracking-wide mb-1">
                      {language === 'de' ? 'Telefon' : 'Phone'}
                    </span>
                    <span className="font-heading font-bold text-xl text-tks-black block">+49 4321 85 22 304</span>
                    <span className="font-heading font-bold text-lg text-zinc-600 block">+49 179 3270270</span>
                  </div>
                </a>
                
                <a 
                  href="mailto:info@tks-kurierservice.de"
                  className="flex items-start gap-4 bg-zinc-50 border border-zinc-200 p-6 hover:border-tks-yellow transition-colors group"
                  data-testid="contact-info-email"
                >
                  <div className="bg-tks-yellow p-4">
                    <Mail className="w-6 h-6 text-black" />
                  </div>
                  <div>
                    <span className="block text-sm text-zinc-500 uppercase tracking-wide mb-1">
                      E-Mail
                    </span>
                    <span className="font-heading font-bold text-xl text-tks-black">info@tks-kurierservice.de</span>
                  </div>
                </a>
                
                <div className="flex items-start gap-4 bg-zinc-50 border border-zinc-200 p-6" data-testid="contact-info-address">
                  <div className="bg-tks-yellow p-4">
                    <MapPin className="w-6 h-6 text-black" />
                  </div>
                  <div>
                    <span className="block text-sm text-zinc-500 uppercase tracking-wide mb-1">
                      {language === 'de' ? 'Adresse' : 'Address'}
                    </span>
                    <span className="font-heading font-bold text-xl text-tks-black block">TKS Kurier-Service GmbH</span>
                    <span className="text-zinc-600 block">Störwiesen 1–3</span>
                    <span className="text-zinc-600 block">24539 Neumünster</span>
                    <span className="text-zinc-600">Deutschland</span>
                  </div>
                </div>
                
                <div className="flex items-start gap-4 bg-zinc-50 border border-zinc-200 p-6" data-testid="contact-info-hours">
                  <div className="bg-tks-yellow p-4">
                    <Clock className="w-6 h-6 text-black" />
                  </div>
                  <div>
                    <span className="block text-sm text-zinc-500 uppercase tracking-wide mb-1">
                      {language === 'de' ? 'Erreichbarkeit' : 'Availability'}
                    </span>
                    <span className="font-heading font-bold text-xl text-tks-yellow">24/7</span>
                    <span className="text-zinc-600 block">
                      {language === 'de' ? 'Rund um die Uhr für Sie da' : 'Always there for you'}
                    </span>
                  </div>
                </div>
              </div>

              {/* OpenStreetMap */}
              <div className="border border-zinc-200 overflow-hidden" data-testid="contact-map">
                <iframe
                  title={language === 'de' ? 'Standort TKS Kurier-Service' : 'TKS Courier Service Location'}
                  src="https://www.openstreetmap.org/export/embed.html?bbox=9.960%2C54.065%2C9.990%2C54.078&layer=mapnik&marker=54.0712%2C9.9747"
                  width="100%"
                  height="256"
                  style={{ border: 0 }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
                <a 
                  href="https://www.openstreetmap.org/?mlat=54.0712&mlon=9.9747#map=15/54.0712/9.9747"
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 bg-zinc-50 py-3 text-tks-black font-heading font-bold uppercase text-sm hover:text-tks-yellow transition-colors"
                  data-testid="contact-map-link"
                >
                  <MapPin className="w-4 h-4" />
                  {language === 'de' ? 'Größere Karte anzeigen' : 'View larger map'}
                </a>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-zinc-50 border border-zinc-200 p-8">
              <h2 className="font-heading font-bold text-2xl text-tks-black uppercase mb-6">
                {language === 'de' ? 'NACHRICHT SENDEN' : 'SEND MESSAGE'}
              </h2>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
