import { useState } from 'react';
import { Send, Loader2, Phone } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import Layout from '../components/Layout/Layout';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Label } from '../components/ui/label';
import { Checkbox } from '../components/ui/checkbox';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../components/ui/select';
import axios from 'axios';

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

export default function Quote() {
  const { t, language } = useLanguage();
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState('');
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    pickup_address: '',
    delivery_address: '',
    service_type: '',
    weight: '',
    dimensions: '',
    date_needed: '',
    is_hazardous: false,
    additional_info: '',
  });

  const serviceTypes = language === 'de' ? [
    { value: 'kurierdienste', label: 'Kurierdienste' },
    { value: 'same-day', label: 'Same-Day & Eiltransporte' },
    { value: 'gefahrgut', label: 'Gefahrguttransporte' },
    { value: 'sondertransporte', label: 'Paket- & Sondertransporte' },
    { value: 'verteilertouren', label: 'Verteilertouren' },
  ] : [
    { value: 'kurierdienste', label: 'Courier Services' },
    { value: 'same-day', label: 'Same-Day & Express Transport' },
    { value: 'gefahrgut', label: 'Hazardous Goods Transport' },
    { value: 'sondertransporte', label: 'Parcel & Special Transport' },
    { value: 'verteilertouren', label: 'Distribution Routes' },
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleServiceChange = (value) => {
    setFormData(prev => ({ ...prev, service_type: value }));
  };

  const handleHazardousChange = (checked) => {
    setFormData(prev => ({ ...prev, is_hazardous: checked }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    
    try {
      await axios.post(`${API}/quote`, {
        ...formData,
        language,
      });
      setIsSuccess(true);
    } catch (err) {
      setError(t('error_occurred'));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Layout 
      title={language === 'de' 
        ? 'Angebot anfordern | TKS Kurier-Service GmbH – Kostenlos & Unverbindlich'
        : 'Request a Quote | TKS Courier Service GmbH – Free & Non-binding'}
      description={language === 'de'
        ? 'Fordern Sie ein kostenloses Angebot für Express-Kurierdienste, Same-Day Delivery oder Gefahrguttransporte an. TKS Kurier-Service GmbH – Ihr Partner in Schleswig-Holstein.'
        : 'Request a free quote for express courier services, same-day delivery or hazardous goods transport. TKS Courier Service GmbH – Your partner in Schleswig-Holstein.'}
      canonicalPath="/quote"
    >
      {/* Hero */}
      <section className="bg-tks-black py-20 noise-overlay" data-testid="quote-hero">
        <div className="relative max-w-7xl mx-auto px-4 md:px-8">
          <h1 className="font-heading font-extrabold text-4xl sm:text-5xl lg:text-6xl text-white uppercase mb-6" data-testid="quote-page-title">
            {t('quote_title')}
          </h1>
          <p className="text-xl text-zinc-300 max-w-3xl">
            {t('quote_subtitle')}
          </p>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-24 bg-zinc-50" data-testid="quote-form-section">
        <div className="max-w-4xl mx-auto px-4 md:px-8">
          {isSuccess ? (
            <div className="bg-white border border-zinc-200 p-12 text-center" data-testid="quote-success">
              <div className="bg-tks-yellow w-20 h-20 mx-auto flex items-center justify-center mb-6">
                <Send className="w-10 h-10 text-black" />
              </div>
              <h2 className="font-heading font-bold text-2xl text-tks-black uppercase mb-4">
                {language === 'de' ? 'ANFRAGE GESENDET!' : 'REQUEST SENT!'}
              </h2>
              <p className="text-lg text-zinc-600 mb-8">{t('quote_success')}</p>
              <a href="tel:+4943218522304">
                <Button className="bg-tks-yellow text-black hover:bg-tks-yellow-hover font-heading font-bold uppercase tracking-wide px-8 py-4">
                  <Phone className="w-5 h-5 mr-2" />
                  {t('cta_phone')}: +49 4321 85 22 304
                </Button>
              </a>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="bg-white border border-zinc-200 p-8 md:p-12" data-testid="quote-form">
              {/* Personal Info */}
              <div className="mb-10">
                <h2 className="font-heading font-bold text-xl text-tks-black uppercase mb-6 pb-2 border-b-2 border-tks-yellow">
                  {language === 'de' ? 'IHRE KONTAKTDATEN' : 'YOUR CONTACT DETAILS'}
                </h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="font-heading font-semibold uppercase text-xs tracking-wide">
                      {t('contact_name')} *
                    </Label>
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="rounded-xl border-zinc-300 focus:border-tks-yellow focus:ring-tks-yellow h-12"
                      data-testid="quote-input-name"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="company" className="font-heading font-semibold uppercase text-xs tracking-wide">
                      {t('contact_company')}
                    </Label>
                    <Input
                      id="company"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      className="rounded-xl border-zinc-300 focus:border-tks-yellow focus:ring-tks-yellow h-12"
                      data-testid="quote-input-company"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="email" className="font-heading font-semibold uppercase text-xs tracking-wide">
                      {t('contact_email')} *
                    </Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="rounded-xl border-zinc-300 focus:border-tks-yellow focus:ring-tks-yellow h-12"
                      data-testid="quote-input-email"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="phone" className="font-heading font-semibold uppercase text-xs tracking-wide">
                      {t('contact_phone')} *
                    </Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="rounded-xl border-zinc-300 focus:border-tks-yellow focus:ring-tks-yellow h-12"
                      data-testid="quote-input-phone"
                    />
                  </div>
                </div>
              </div>

              {/* Transport Details */}
              <div className="mb-10">
                <h2 className="font-heading font-bold text-xl text-tks-black uppercase mb-6 pb-2 border-b-2 border-tks-yellow">
                  {language === 'de' ? 'TRANSPORTDETAILS' : 'TRANSPORT DETAILS'}
                </h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2 md:col-span-2">
                    <Label className="font-heading font-semibold uppercase text-xs tracking-wide">
                      {t('quote_service_type')} *
                    </Label>
                    <Select value={formData.service_type} onValueChange={handleServiceChange} required>
                      <SelectTrigger className="rounded-xl border-zinc-300 focus:border-tks-yellow focus:ring-tks-yellow h-12" data-testid="quote-select-service">
                        <SelectValue placeholder={t('select_service')} />
                      </SelectTrigger>
                      <SelectContent>
                        {serviceTypes.map((type) => (
                          <SelectItem key={type.value} value={type.value}>
                            {type.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="pickup_address" className="font-heading font-semibold uppercase text-xs tracking-wide">
                      {t('quote_pickup')} *
                    </Label>
                    <Input
                      id="pickup_address"
                      name="pickup_address"
                      value={formData.pickup_address}
                      onChange={handleChange}
                      required
                      placeholder={language === 'de' ? 'Straße, PLZ, Ort' : 'Street, ZIP, City'}
                      className="rounded-xl border-zinc-300 focus:border-tks-yellow focus:ring-tks-yellow h-12"
                      data-testid="quote-input-pickup"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="delivery_address" className="font-heading font-semibold uppercase text-xs tracking-wide">
                      {t('quote_delivery')} *
                    </Label>
                    <Input
                      id="delivery_address"
                      name="delivery_address"
                      value={formData.delivery_address}
                      onChange={handleChange}
                      required
                      placeholder={language === 'de' ? 'Straße, PLZ, Ort' : 'Street, ZIP, City'}
                      className="rounded-xl border-zinc-300 focus:border-tks-yellow focus:ring-tks-yellow h-12"
                      data-testid="quote-input-delivery"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="weight" className="font-heading font-semibold uppercase text-xs tracking-wide">
                      {t('quote_weight')}
                    </Label>
                    <Input
                      id="weight"
                      name="weight"
                      value={formData.weight}
                      onChange={handleChange}
                      placeholder={language === 'de' ? 'z.B. 25 kg' : 'e.g. 25 kg'}
                      className="rounded-xl border-zinc-300 focus:border-tks-yellow focus:ring-tks-yellow h-12"
                      data-testid="quote-input-weight"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="dimensions" className="font-heading font-semibold uppercase text-xs tracking-wide">
                      {t('quote_dimensions')}
                    </Label>
                    <Input
                      id="dimensions"
                      name="dimensions"
                      value={formData.dimensions}
                      onChange={handleChange}
                      placeholder={language === 'de' ? 'z.B. 50×40×30 cm' : 'e.g. 50×40×30 cm'}
                      className="rounded-xl border-zinc-300 focus:border-tks-yellow focus:ring-tks-yellow h-12"
                      data-testid="quote-input-dimensions"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="date_needed" className="font-heading font-semibold uppercase text-xs tracking-wide">
                      {t('quote_date')}
                    </Label>
                    <Input
                      id="date_needed"
                      name="date_needed"
                      type="date"
                      value={formData.date_needed}
                      onChange={handleChange}
                      className="rounded-xl border-zinc-300 focus:border-tks-yellow focus:ring-tks-yellow h-12"
                      data-testid="quote-input-date"
                    />
                  </div>
                  
                  <div className="space-y-2 flex items-end">
                    <div className="flex items-center space-x-3">
                      <Checkbox
                        id="is_hazardous"
                        checked={formData.is_hazardous}
                        onCheckedChange={handleHazardousChange}
                        className="border-zinc-300 data-[state=checked]:bg-tks-yellow data-[state=checked]:border-tks-yellow"
                        data-testid="quote-checkbox-hazardous"
                      />
                      <Label 
                        htmlFor="is_hazardous" 
                        className="font-heading font-semibold uppercase text-xs tracking-wide cursor-pointer"
                      >
                        {t('quote_hazardous')}
                      </Label>
                    </div>
                  </div>
                </div>
              </div>

              {/* Additional Info */}
              <div className="mb-10">
                <div className="space-y-2">
                  <Label htmlFor="additional_info" className="font-heading font-semibold uppercase text-xs tracking-wide">
                    {t('quote_additional')}
                  </Label>
                  <Textarea
                    id="additional_info"
                    name="additional_info"
                    value={formData.additional_info}
                    onChange={handleChange}
                    rows={4}
                    placeholder={language === 'de' ? 'Besondere Anforderungen, Hinweise...' : 'Special requirements, notes...'}
                    className="rounded-xl border-zinc-300 focus:border-tks-yellow focus:ring-tks-yellow resize-none"
                    data-testid="quote-input-additional"
                  />
                </div>
              </div>

              {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 text-sm mb-6" data-testid="quote-error">
                  {error}
                </div>
              )}

              <Button
                type="submit"
                disabled={isLoading}
                className="w-full bg-tks-yellow text-black hover:bg-tks-yellow-hover font-heading font-bold uppercase tracking-wide py-6 text-lg btn-shadow"
                data-testid="quote-submit-btn"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    {t('loading')}
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5 mr-2" />
                    {t('quote_submit')}
                  </>
                )}
              </Button>
            </form>
          )}
        </div>
      </section>
    </Layout>
  );
}
