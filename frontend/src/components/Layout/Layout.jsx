import { useMemo, useEffect } from 'react';
import Header from './Header';
import Footer from './Footer';
import { useLanguage } from '../../context/LanguageContext';

export default function Layout({ children, title, description, canonicalPath = '', schemaOverride }) {
  const { language } = useLanguage();
  
  const baseUrl = 'https://tks-kurierservice.de';
  const fullUrl = `${baseUrl}${canonicalPath}`;
  
  const defaultTitle = language === 'de' 
    ? 'TKS Kurier-Service GmbH | Express-Kurierdienste Neumünster' 
    : 'TKS Courier Service GmbH | Express Courier Services Neumünster';
  
  const defaultDescription = language === 'de'
    ? 'TKS Kurier-Service GmbH - Ihr zuverlässiger Partner für Express-Kurierdienste, Same-Day Delivery und Gefahrguttransporte in Neumünster, Schleswig-Holstein und deutschlandweit. 24/7 erreichbar.'
    : 'TKS Courier Service GmbH - Your reliable partner for express courier services, same-day delivery and hazardous goods transport in Neumünster, Schleswig-Holstein and throughout Germany. Available 24/7.';

  const pageTitle = title || defaultTitle;
  const pageDescription = description || defaultDescription;

  const localBusinessSchema = useMemo(() => ({
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": baseUrl,
    "name": "TKS Kurier-Service GmbH",
    "image": `${baseUrl}/logo.png`,
    "description": language === 'de' 
      ? "Kurier- und Expressdienstleister für Deutschland und Europa. Same-Day Delivery, Gefahrguttransporte, Verteilertouren."
      : "Courier and express service provider for Germany and Europe. Same-day delivery, hazardous goods transport, distribution routes.",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Störwiesen 1-3",
      "addressLocality": "Neumünster",
      "postalCode": "24539",
      "addressRegion": "Schleswig-Holstein",
      "addressCountry": "DE"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 54.0712,
      "longitude": 9.9747
    },
    "url": baseUrl,
    "telephone": "+49-4321-8522304",
    "email": "info@tks-kurierservice.de",
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      "opens": "00:00",
      "closes": "23:59"
    },
    "priceRange": "$$",
    "areaServed": [
      { "@type": "Country", "name": "Germany" },
      { "@type": "Country", "name": "Europe" }
    ],
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Kurier- und Transportdienstleistungen",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Express-Kurierdienste",
            "description": "Schnelle und zuverlässige Kurierlieferungen"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Same-Day Delivery",
            "description": "Lieferung noch am selben Tag"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Gefahrguttransporte",
            "description": "ADR-konforme Transporte von Gefahrgütern"
          }
        }
      ]
    }
  }), [language, baseUrl]);

  const schemaData = schemaOverride || localBusinessSchema;

  useEffect(() => {
    document.title = pageTitle;
    document.documentElement.lang = language;

    const setMeta = (selector, attr, value) => {
      let el = document.querySelector(selector);
      if (!el) {
        el = document.createElement('meta');
        const isProperty = attr === 'property';
        el.setAttribute(isProperty ? 'property' : 'name', selector.match(/["']([^"']+)["']/)?.[1] || '');
        document.head.appendChild(el);
      }
      el.content = value;
    };

    setMeta('meta[name="description"]', 'name', pageDescription);
    setMeta('meta[property="og:type"]', 'property', 'website');
    setMeta('meta[property="og:title"]', 'property', pageTitle);
    setMeta('meta[property="og:description"]', 'property', pageDescription);
    setMeta('meta[property="og:url"]', 'property', fullUrl);
    setMeta('meta[property="og:site_name"]', 'property', 'TKS Kurier-Service GmbH');
    setMeta('meta[property="og:locale"]', 'property', language === 'de' ? 'de_DE' : 'en_US');
    setMeta('meta[name="twitter:card"]', 'name', 'summary_large_image');
    setMeta('meta[name="twitter:title"]', 'name', pageTitle);
    setMeta('meta[name="twitter:description"]', 'name', pageDescription);
    setMeta('meta[name="geo.region"]', 'name', 'DE-SH');
    setMeta('meta[name="geo.placename"]', 'name', 'Neumünster');

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = fullUrl;

    let schemaScript = document.querySelector('script[data-schema="tks"]');
    if (!schemaScript) {
      schemaScript = document.createElement('script');
      schemaScript.type = 'application/ld+json';
      schemaScript.setAttribute('data-schema', 'tks');
      document.head.appendChild(schemaScript);
    }
    schemaScript.textContent = JSON.stringify(schemaData);
  }, [pageTitle, pageDescription, fullUrl, language, schemaData]);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        {children}
      </main>
      <Footer />
    </div>
  );
}
