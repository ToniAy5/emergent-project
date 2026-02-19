import { useLanguage } from '../context/LanguageContext';
import Layout from '../components/Layout/Layout';

export default function Impressum() {
  const { language } = useLanguage();

  return (
    <Layout 
      title={language === 'de' 
        ? 'Impressum | TKS Kurier-Service GmbH'
        : 'Imprint | TKS Courier Service GmbH'}
      canonicalPath="/impressum"
    >
      <section className="py-24 bg-white" data-testid="impressum-content">
        <div className="max-w-4xl mx-auto px-4 md:px-8">
          <h1 className="font-heading font-extrabold text-4xl sm:text-5xl text-tks-black uppercase mb-12" data-testid="impressum-title">
            {language === 'de' ? 'IMPRESSUM' : 'IMPRINT'}
          </h1>
          
          <div className="prose prose-lg max-w-none">
            <h2 className="font-heading font-bold text-2xl text-tks-black uppercase mt-8 mb-4">
              {language === 'de' ? 'Angaben gemäß § 5 TMG' : 'Information according to § 5 TMG'}
            </h2>
            
            <p className="text-zinc-700 mb-6">
              <strong>TKS Kurier-Service GmbH</strong><br />
              Störwiesen 1–3<br />
              24539 Neumünster<br />
              Deutschland
            </p>
            
            <h2 className="font-heading font-bold text-2xl text-tks-black uppercase mt-8 mb-4">
              {language === 'de' ? 'Kontakt' : 'Contact'}
            </h2>
            
            <p className="text-zinc-700 mb-6">
              {language === 'de' ? 'Telefon' : 'Phone'}: +49 4321 85 22 304<br />
              {language === 'de' ? 'Mobil' : 'Mobile'}: +49 179 3270270<br />
              E-Mail: info@tks-kurierservice.de
            </p>
            
            <h2 className="font-heading font-bold text-2xl text-tks-black uppercase mt-8 mb-4">
              {language === 'de' ? 'Vertreten durch' : 'Represented by'}
            </h2>
            
            <p className="text-zinc-700 mb-6">
              {language === 'de' ? 'Geschäftsführer' : 'Managing Director'}: [Name des Geschäftsführers]
            </p>
            
            <h2 className="font-heading font-bold text-2xl text-tks-black uppercase mt-8 mb-4">
              {language === 'de' ? 'Registereintrag' : 'Registration'}
            </h2>
            
            <p className="text-zinc-700 mb-6">
              {language === 'de' ? 'Eintragung im Handelsregister' : 'Entry in the commercial register'}.<br />
              {language === 'de' ? 'Registergericht' : 'Register court'}: Amtsgericht Kiel<br />
              {language === 'de' ? 'Registernummer' : 'Register number'}: HRB [Nummer]
            </p>
            
            <h2 className="font-heading font-bold text-2xl text-tks-black uppercase mt-8 mb-4">
              {language === 'de' ? 'Umsatzsteuer-ID' : 'VAT ID'}
            </h2>
            
            <p className="text-zinc-700 mb-6">
              {language === 'de' 
                ? 'Umsatzsteuer-Identifikationsnummer gemäß §27 a Umsatzsteuergesetz' 
                : 'VAT identification number according to §27 a of the German VAT Act'}:<br />
              DE [Nummer]
            </p>
            
            <h2 className="font-heading font-bold text-2xl text-tks-black uppercase mt-8 mb-4">
              {language === 'de' ? 'Streitschlichtung' : 'Dispute Resolution'}
            </h2>
            
            <p className="text-zinc-700 mb-6">
              {language === 'de' 
                ? 'Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung (OS) bereit: https://ec.europa.eu/consumers/odr. Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.'
                : 'The European Commission provides a platform for online dispute resolution (OS): https://ec.europa.eu/consumers/odr. We are not willing or obliged to participate in dispute resolution proceedings before a consumer arbitration board.'}
            </p>
            
            <h2 className="font-heading font-bold text-2xl text-tks-black uppercase mt-8 mb-4">
              {language === 'de' ? 'Haftung für Inhalte' : 'Liability for Content'}
            </h2>
            
            <p className="text-zinc-700 mb-6">
              {language === 'de' 
                ? 'Als Diensteanbieter sind wir gemäß § 7 Abs.1 TMG für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich. Nach §§ 8 bis 10 TMG sind wir als Diensteanbieter jedoch nicht verpflichtet, übermittelte oder gespeicherte fremde Informationen zu überwachen oder nach Umständen zu forschen, die auf eine rechtswidrige Tätigkeit hinweisen.'
                : 'As a service provider, we are responsible for our own content on these pages in accordance with § 7 Abs.1 TMG under general law. However, according to §§ 8 to 10 TMG, we are not obliged as a service provider to monitor transmitted or stored third-party information or to investigate circumstances that indicate illegal activity.'}
            </p>
          </div>
        </div>
      </section>
    </Layout>
  );
}
