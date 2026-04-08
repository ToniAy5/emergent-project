import { createContext, useContext, useState, useEffect } from 'react';

const translations = {
  de: {
    // Navigation
    nav_home: "Startseite",
    nav_services: "Leistungen",
    nav_about: "Über uns",
    nav_contact: "Kontakt",
    nav_quote: "Angebot anfordern",
    
    // Hero
    hero_title: "IHR ZUVERLÄSSIGER PARTNER FÜR EXPRESS-TRANSPORTE",
    hero_subtitle: "Deutschlandweite und europaweite Kurier-, Express- und Same-Day-Transporte – 24/7 erreichbar",
    hero_cta_primary: "Jetzt Angebot anfordern",
    hero_cta_secondary: "Unsere Leistungen",
    
    // USPs
    usp_24_7: "24/7 Erreichbar",
    usp_24_7_desc: "Rund um die Uhr für Sie da",
    usp_nationwide: "Deutschlandweit",
    usp_nationwide_desc: "Flächendeckender Service",
    usp_same_day: "Same-Day Delivery",
    usp_same_day_desc: "Lieferung noch am selben Tag",
    usp_hazmat: "Gefahrgut-Kompetenz",
    usp_hazmat_desc: "Schulung & Transport",
    
    // Services
    services_title: "UNSERE LEISTUNGEN",
    services_subtitle: "Von Express-Kurierdiensten bis hin zu Gefahrgut-Schulungen – wir bieten maßgeschneiderte Logistiklösungen",
    
    service_courier: "Kurierdienste",
    service_courier_desc: "Express- und Standard-Kurierdienste für schnelle und zuverlässige Lieferungen. Von Dokumenten bis hin zu Paketen – wir liefern pünktlich.",
    
    service_sameday: "Same-Day & Eiltransporte",
    service_sameday_desc: "Eilige Sendungen noch am selben Tag zugestellt. Deutschlandweit mit garantierter Zustellung innerhalb weniger Stunden.",
    
    service_hazmat: "Gefahrgut & ADR-Schulung",
    service_hazmat_desc: "Geringfügige Gefahrguttransporte und ADR-Unterweisungen nach ADR 1.3. Kompetente Beratung und professionelle Schulungen.",
    
    service_special: "Paket- & Sondertransporte",
    service_special_desc: "Flexible Lösungen für Pakete und Sondersendungen jeder Art. Vom Einzelpaket bis zur kompletten Ladung.",
    
    service_distribution: "Verteilertouren",
    service_distribution_desc: "Effiziente Verteilertouren für regelmäßige Lieferungen. Optimierte Routen für maximale Wirtschaftlichkeit.",
    
    learn_more: "Mehr erfahren",
    
    // Trust Section
    trust_title: "WARUM TKS KURIER-SERVICE?",
    trust_years: "Jahre Erfahrung",
    trust_deliveries: "Erfolgreiche Lieferungen",
    trust_customers: "Zufriedene Kunden",
    trust_vehicles: "Fahrzeuge im Einsatz",
    
    // Testimonials
    testimonials_title: "DAS SAGEN UNSERE KUNDEN",
    
    // Contact
    contact_title: "KONTAKTIEREN SIE UNS",
    contact_subtitle: "Haben Sie Fragen oder benötigen Sie ein individuelles Angebot? Wir sind für Sie da!",
    contact_name: "Name",
    contact_email: "E-Mail",
    contact_phone: "Telefon",
    contact_company: "Firma (optional)",
    contact_service: "Gewünschte Leistung",
    contact_message: "Ihre Nachricht",
    contact_submit: "Nachricht senden",
    contact_success: "Vielen Dank! Ihre Nachricht wurde erfolgreich gesendet. Wir melden uns in Kürze bei Ihnen.",
    
    // Quote Form
    quote_title: "ANGEBOT ANFORDERN",
    quote_subtitle: "Füllen Sie das Formular aus und erhalten Sie innerhalb von 24 Stunden ein unverbindliches Angebot.",
    quote_pickup: "Abholadresse",
    quote_delivery: "Lieferadresse",
    quote_service_type: "Art des Transports",
    quote_weight: "Gewicht (ca.)",
    quote_dimensions: "Maße (L×B×H)",
    quote_date: "Wunschtermin",
    quote_hazardous: "Gefahrgut?",
    quote_additional: "Zusätzliche Informationen",
    quote_submit: "Angebot anfordern",
    quote_success: "Vielen Dank! Ihre Anfrage wurde erfolgreich übermittelt. Wir senden Ihnen schnellstmöglich ein Angebot.",
    
    // Footer
    footer_company: "TKS Kurier-Service GmbH",
    footer_address: "Störwiesen 1–3, 24539 Neumünster",
    footer_rights: "Alle Rechte vorbehalten",
    footer_imprint: "Impressum",
    footer_privacy: "Datenschutz",
    footer_quick_links: "Schnellzugriff",
    footer_services: "Leistungen",
    footer_contact: "Kontakt",
    
    // About
    about_title: "ÜBER TKS KURIER-SERVICE",
    about_intro: "Seit Jahren Ihr zuverlässiger Partner für Kurier- und Expresstransporte in Schleswig-Holstein und ganz Deutschland.",
    about_mission: "Unsere Mission",
    about_mission_text: "Wir bieten schnelle, sichere und zuverlässige Transportlösungen für Unternehmen aller Größen. Mit unserem engagierten Team und unserer modernen Fahrzeugflotte garantieren wir höchste Qualität bei jeder Lieferung.",
    about_values: "Unsere Werte",
    about_value_1: "Zuverlässigkeit",
    about_value_1_desc: "Pünktlichkeit und Verlässlichkeit sind unser Markenzeichen.",
    about_value_2: "Flexibilität",
    about_value_2_desc: "Individuelle Lösungen für Ihre spezifischen Anforderungen.",
    about_value_3: "Transparenz",
    about_value_3_desc: "Klare Kommunikation und faire Preise.",
    
    // CTA
    cta_title: "BEREIT FÜR ZUVERLÄSSIGE TRANSPORTE?",
    cta_subtitle: "Kontaktieren Sie uns jetzt für ein unverbindliches Angebot.",
    cta_phone: "Jetzt anrufen",
    cta_quote: "Angebot anfordern",
    
    // Misc
    select_service: "Leistung auswählen",
    required_field: "Pflichtfeld",
    loading: "Wird geladen...",
    error_occurred: "Ein Fehler ist aufgetreten. Bitte versuchen Sie es erneut.",
    yes: "Ja",
    no: "Nein",
  },
  en: {
    // Navigation
    nav_home: "Home",
    nav_services: "Services",
    nav_about: "About Us",
    nav_contact: "Contact",
    nav_quote: "Get a Quote",
    
    // Hero
    hero_title: "YOUR RELIABLE PARTNER FOR EXPRESS TRANSPORT",
    hero_subtitle: "Nationwide and Europe-wide courier, express, and same-day transport – available 24/7",
    hero_cta_primary: "Get a Quote Now",
    hero_cta_secondary: "Our Services",
    
    // USPs
    usp_24_7: "24/7 Available",
    usp_24_7_desc: "Always there for you",
    usp_nationwide: "Nationwide",
    usp_nationwide_desc: "Comprehensive coverage",
    usp_same_day: "Same-Day Delivery",
    usp_same_day_desc: "Delivery on the same day",
    usp_hazmat: "Hazmat Expertise",
    usp_hazmat_desc: "Training & Transport",
    
    // Services
    services_title: "OUR SERVICES",
    services_subtitle: "From express courier services to hazardous goods training – we offer tailored logistics solutions",
    
    service_courier: "Courier Services",
    service_courier_desc: "Express and standard courier services for fast and reliable deliveries. From documents to packages – we deliver on time.",
    
    service_sameday: "Same-Day & Express Transport",
    service_sameday_desc: "Urgent shipments delivered the same day. Nationwide with guaranteed delivery within hours.",
    
    service_hazmat: "Hazardous Goods & ADR Training",
    service_hazmat_desc: "Minor hazardous goods transport and ADR training according to ADR 1.3. Expert consulting and professional training sessions.",
    
    service_special: "Parcel & Special Transport",
    service_special_desc: "Flexible solutions for parcels and special shipments of all kinds. From single packages to full loads.",
    
    service_distribution: "Distribution Routes",
    service_distribution_desc: "Efficient distribution routes for regular deliveries. Optimized routes for maximum efficiency.",
    
    learn_more: "Learn more",
    
    // Trust Section
    trust_title: "WHY TKS COURIER SERVICE?",
    trust_years: "Years of Experience",
    trust_deliveries: "Successful Deliveries",
    trust_customers: "Satisfied Customers",
    trust_vehicles: "Vehicles in Service",
    
    // Testimonials
    testimonials_title: "WHAT OUR CUSTOMERS SAY",
    
    // Contact
    contact_title: "CONTACT US",
    contact_subtitle: "Have questions or need a custom quote? We're here to help!",
    contact_name: "Name",
    contact_email: "Email",
    contact_phone: "Phone",
    contact_company: "Company (optional)",
    contact_service: "Desired Service",
    contact_message: "Your Message",
    contact_submit: "Send Message",
    contact_success: "Thank you! Your message has been sent successfully. We will get back to you shortly.",
    
    // Quote Form
    quote_title: "REQUEST A QUOTE",
    quote_subtitle: "Fill out the form and receive a non-binding quote within 24 hours.",
    quote_pickup: "Pickup Address",
    quote_delivery: "Delivery Address",
    quote_service_type: "Type of Transport",
    quote_weight: "Weight (approx.)",
    quote_dimensions: "Dimensions (L×W×H)",
    quote_date: "Preferred Date",
    quote_hazardous: "Hazardous Goods?",
    quote_additional: "Additional Information",
    quote_submit: "Request Quote",
    quote_success: "Thank you! Your request has been submitted successfully. We will send you a quote as soon as possible.",
    
    // Footer
    footer_company: "TKS Kurier-Service GmbH",
    footer_address: "Störwiesen 1–3, 24539 Neumünster",
    footer_rights: "All rights reserved",
    footer_imprint: "Imprint",
    footer_privacy: "Privacy Policy",
    footer_quick_links: "Quick Links",
    footer_services: "Services",
    footer_contact: "Contact",
    
    // About
    about_title: "ABOUT TKS COURIER SERVICE",
    about_intro: "For years, your reliable partner for courier and express transport in Schleswig-Holstein and throughout Germany.",
    about_mission: "Our Mission",
    about_mission_text: "We provide fast, safe, and reliable transport solutions for businesses of all sizes. With our dedicated team and modern vehicle fleet, we guarantee the highest quality for every delivery.",
    about_values: "Our Values",
    about_value_1: "Reliability",
    about_value_1_desc: "Punctuality and dependability are our hallmarks.",
    about_value_2: "Flexibility",
    about_value_2_desc: "Individual solutions for your specific requirements.",
    about_value_3: "Transparency",
    about_value_3_desc: "Clear communication and fair prices.",
    
    // CTA
    cta_title: "READY FOR RELIABLE TRANSPORT?",
    cta_subtitle: "Contact us now for a non-binding quote.",
    cta_phone: "Call Now",
    cta_quote: "Get a Quote",
    
    // Misc
    select_service: "Select Service",
    required_field: "Required field",
    loading: "Loading...",
    error_occurred: "An error occurred. Please try again.",
    yes: "Yes",
    no: "No",
  }
};

const LanguageContext = createContext();

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('tks-language');
      return saved || 'de';
    }
    return 'de';
  });

  useEffect(() => {
    localStorage.setItem('tks-language', language);
    document.documentElement.lang = language;
  }, [language]);

  const t = (key) => {
    return translations[language]?.[key] || translations.de[key] || key;
  };

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'de' ? 'en' : 'de');
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
