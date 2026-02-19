import { useLanguage } from '../context/LanguageContext';
import Layout from '../components/Layout/Layout';

export default function Datenschutz() {
  const { language } = useLanguage();

  return (
    <Layout 
      title={language === 'de' 
        ? 'Datenschutz | TKS Kurier-Service GmbH'
        : 'Privacy Policy | TKS Courier Service GmbH'}
      canonicalPath="/datenschutz"
    >
      <section className="py-24 bg-white" data-testid="datenschutz-content">
        <div className="max-w-4xl mx-auto px-4 md:px-8">
          <h1 className="font-heading font-extrabold text-4xl sm:text-5xl text-tks-black uppercase mb-12" data-testid="datenschutz-title">
            {language === 'de' ? 'DATENSCHUTZERKLÄRUNG' : 'PRIVACY POLICY'}
          </h1>
          
          <div className="prose prose-lg max-w-none">
            <h2 className="font-heading font-bold text-2xl text-tks-black uppercase mt-8 mb-4">
              {language === 'de' ? '1. Datenschutz auf einen Blick' : '1. Privacy at a Glance'}
            </h2>
            
            <h3 className="font-heading font-bold text-xl text-tks-black mt-6 mb-3">
              {language === 'de' ? 'Allgemeine Hinweise' : 'General Information'}
            </h3>
            
            <p className="text-zinc-700 mb-6">
              {language === 'de' 
                ? 'Die folgenden Hinweise geben einen einfachen Überblick darüber, was mit Ihren personenbezogenen Daten passiert, wenn Sie diese Website besuchen. Personenbezogene Daten sind alle Daten, mit denen Sie persönlich identifiziert werden können.'
                : 'The following information provides a simple overview of what happens to your personal data when you visit this website. Personal data is any data that can be used to personally identify you.'}
            </p>
            
            <h2 className="font-heading font-bold text-2xl text-tks-black uppercase mt-8 mb-4">
              {language === 'de' ? '2. Verantwortliche Stelle' : '2. Responsible Party'}
            </h2>
            
            <p className="text-zinc-700 mb-6">
              TKS Kurier-Service GmbH<br />
              Störwiesen 1–3<br />
              24539 Neumünster<br />
              Deutschland<br /><br />
              {language === 'de' ? 'Telefon' : 'Phone'}: +49 4321 85 22 304<br />
              E-Mail: info@tks-kurierservice.de
            </p>
            
            <h2 className="font-heading font-bold text-2xl text-tks-black uppercase mt-8 mb-4">
              {language === 'de' ? '3. Datenerfassung auf dieser Website' : '3. Data Collection on this Website'}
            </h2>
            
            <h3 className="font-heading font-bold text-xl text-tks-black mt-6 mb-3">
              {language === 'de' ? 'Kontaktformular' : 'Contact Form'}
            </h3>
            
            <p className="text-zinc-700 mb-6">
              {language === 'de' 
                ? 'Wenn Sie uns per Kontaktformular Anfragen zukommen lassen, werden Ihre Angaben aus dem Anfrageformular inklusive der von Ihnen dort angegebenen Kontaktdaten zwecks Bearbeitung der Anfrage und für den Fall von Anschlussfragen bei uns gespeichert. Diese Daten geben wir nicht ohne Ihre Einwilligung weiter.'
                : 'If you send us inquiries via the contact form, your information from the inquiry form, including the contact details you provided there, will be stored by us for the purpose of processing the inquiry and in case of follow-up questions. We do not share this data without your consent.'}
            </p>
            
            <h2 className="font-heading font-bold text-2xl text-tks-black uppercase mt-8 mb-4">
              {language === 'de' ? '4. Ihre Rechte' : '4. Your Rights'}
            </h2>
            
            <p className="text-zinc-700 mb-6">
              {language === 'de' 
                ? 'Sie haben jederzeit das Recht, unentgeltlich Auskunft über Herkunft, Empfänger und Zweck Ihrer gespeicherten personenbezogenen Daten zu erhalten. Sie haben außerdem ein Recht, die Berichtigung oder Löschung dieser Daten zu verlangen. Hierzu sowie zu weiteren Fragen zum Thema Datenschutz können Sie sich jederzeit an uns wenden.'
                : 'You have the right at any time to receive free information about the origin, recipient and purpose of your stored personal data. You also have the right to request the correction or deletion of this data. You can contact us at any time regarding this and other questions on the subject of data protection.'}
            </p>
            
            <h2 className="font-heading font-bold text-2xl text-tks-black uppercase mt-8 mb-4">
              {language === 'de' ? '5. Cookies' : '5. Cookies'}
            </h2>
            
            <p className="text-zinc-700 mb-6">
              {language === 'de' 
                ? 'Diese Website verwendet nur technisch notwendige Cookies, die für den Betrieb der Website erforderlich sind. Es werden keine Tracking- oder Marketing-Cookies verwendet.'
                : 'This website only uses technically necessary cookies that are required for the operation of the website. No tracking or marketing cookies are used.'}
            </p>
            
            <h2 className="font-heading font-bold text-2xl text-tks-black uppercase mt-8 mb-4">
              {language === 'de' ? '6. Hosting' : '6. Hosting'}
            </h2>
            
            <p className="text-zinc-700 mb-6">
              {language === 'de' 
                ? 'Diese Website wird extern gehostet. Die personenbezogenen Daten, die auf dieser Website erfasst werden, werden auf den Servern des Hosters gespeichert. Hierbei kann es sich v. a. um IP-Adressen, Kontaktanfragen, Meta- und Kommunikationsdaten, Vertragsdaten, Kontaktdaten, Namen, Websitezugriffe und sonstige Daten, die über eine Website generiert werden, handeln.'
                : 'This website is hosted externally. The personal data collected on this website is stored on the servers of the host. This may include IP addresses, contact requests, meta and communication data, contract data, contact details, names, website access and other data generated via a website.'}
            </p>
          </div>
        </div>
      </section>
    </Layout>
  );
}
