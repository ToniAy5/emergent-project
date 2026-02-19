import { Helmet } from 'react-helmet-async';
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
  const schemaData = {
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
      {
        "@type": "Country",
        "name": "Germany"
      },
      {
        "@type": "Country", 
        "name": "Europe"
      }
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
  };

  return (
    <>
      <Helmet>
        <html lang={language} />
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href={fullUrl} />
        
        {/* Open Graph */}
        <meta property="og:type" content="website" />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta property="og:url" content={fullUrl} />
        <meta property="og:site_name" content="TKS Kurier-Service GmbH" />
        <meta property="og:locale" content={language === 'de' ? 'de_DE' : 'en_US'} />
        
        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={pageDescription} />
        
        {/* Geo tags */}
        <meta name="geo.region" content="DE-SH" />
        <meta name="geo.placename" content="Neumünster" />
        <meta name="geo.position" content="54.0712;9.9747" />
        <meta name="ICBM" content="54.0712, 9.9747" />
        
        {/* Schema.org structured data */}
        <script type="application/ld+json">
          {JSON.stringify(schemaData)}
        </script>
      </Helmet>
      
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
      </div>
    </>
  );
}
