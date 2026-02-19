import { useEffect, useMemo } from 'react';
import Header from './Header';
import Footer from './Footer';
import { useLanguage } from '../../context/LanguageContext';

export default function Layout({ children, title, description, canonicalPath = '' }) {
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

  // Schema.org LocalBusiness structured data
  const schemaData = useMemo(() => ({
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

  useEffect(() => {
    // Update document title
    document.title = pageTitle;
    
    // Update meta description
    let metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) {
      metaDescription = document.createElement('meta');
      metaDescription.name = 'description';
      document.head.appendChild(metaDescription);
    }
    metaDescription.content = pageDescription;

    // Update canonical link
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = fullUrl;

    // Update language
    document.documentElement.lang = language;

    // Add/update schema.org data
    let schemaScript = document.querySelector('script[type="application/ld+json"]');
    if (!schemaScript) {
      schemaScript = document.createElement('script');
      schemaScript.type = 'application/ld+json';
      document.head.appendChild(schemaScript);
    }
    schemaScript.textContent = JSON.stringify(schemaData);

    // Update OG tags
    const updateMeta = (property, content, isProperty = true) => {
      const selector = isProperty ? `meta[property="${property}"]` : `meta[name="${property}"]`;
      let meta = document.querySelector(selector);
      if (!meta) {
        meta = document.createElement('meta');
        if (isProperty) {
          meta.setAttribute('property', property);
        } else {
          meta.name = property;
        }
        document.head.appendChild(meta);
      }
      meta.content = content;
    };

    updateMeta('og:type', 'website');
    updateMeta('og:title', pageTitle);
    updateMeta('og:description', pageDescription);
    updateMeta('og:url', fullUrl);
    updateMeta('og:site_name', 'TKS Kurier-Service GmbH');
    updateMeta('og:locale', language === 'de' ? 'de_DE' : 'en_US');
    updateMeta('twitter:card', 'summary_large_image', false);
    updateMeta('twitter:title', pageTitle, false);
    updateMeta('twitter:description', pageDescription, false);
    updateMeta('geo.region', 'DE-SH', false);
    updateMeta('geo.placename', 'Neumünster', false);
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
