import { useState } from 'react';
import { Send, Loader2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import axios from 'axios';

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

export default function ContactForm() {
  const { t, language } = useLanguage();
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState('');
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: '',
    message: '',
  });

  const services = [
    { value: 'kurierdienste', label: t('service_courier') },
    { value: 'same-day', label: t('service_sameday') },
    { value: 'gefahrgut', label: t('service_hazmat') },
    { value: 'sondertransporte', label: t('service_special') },
    { value: 'verteilertouren', label: t('service_distribution') },
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleServiceChange = (value) => {
    setFormData(prev => ({ ...prev, service: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    
    try {
      await axios.post(`${API}/contact`, {
        ...formData,
        language,
      });
      setIsSuccess(true);
      setFormData({
        name: '',
        email: '',
        phone: '',
        company: '',
        service: '',
        message: '',
      });
    } catch (err) {
      setError(t('error_occurred'));
    } finally {
      setIsLoading(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="text-center py-8" data-testid="contact-success">
        <div className="bg-tks-yellow w-16 h-16 mx-auto flex items-center justify-center mb-4">
          <Send className="w-8 h-8 text-black" />
        </div>
        <p className="text-lg text-tks-black font-medium">{t('contact_success')}</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6" data-testid="contact-form">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
            data-testid="contact-input-name"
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
            data-testid="contact-input-email"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="phone" className="font-heading font-semibold uppercase text-xs tracking-wide">
            {t('contact_phone')}
          </Label>
          <Input
            id="phone"
            name="phone"
            type="tel"
            value={formData.phone}
            onChange={handleChange}
            className="rounded-xl border-zinc-300 focus:border-tks-yellow focus:ring-tks-yellow h-12"
            data-testid="contact-input-phone"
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
            data-testid="contact-input-company"
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label className="font-heading font-semibold uppercase text-xs tracking-wide">
          {t('contact_service')}
        </Label>
        <Select value={formData.service} onValueChange={handleServiceChange}>
          <SelectTrigger className="rounded-xl border-zinc-300 focus:border-tks-yellow focus:ring-tks-yellow h-12" data-testid="contact-select-service">
            <SelectValue placeholder={t('select_service')} />
          </SelectTrigger>
          <SelectContent>
            {services.map((service) => (
              <SelectItem key={service.value} value={service.value}>
                {service.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="message" className="font-heading font-semibold uppercase text-xs tracking-wide">
          {t('contact_message')} *
        </Label>
        <Textarea
          id="message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          required
          rows={5}
          className="rounded-xl border-zinc-300 focus:border-tks-yellow focus:ring-tks-yellow resize-none"
          data-testid="contact-input-message"
        />
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 text-sm" data-testid="contact-error">
          {error}
        </div>
      )}

      <Button
        type="submit"
        disabled={isLoading}
        className="w-full bg-tks-yellow text-black hover:bg-tks-yellow-hover font-heading font-bold uppercase tracking-wide py-5 rounded-full btn-shadow"
        data-testid="contact-submit-btn"
      >
        {isLoading ? (
          <>
            <Loader2 className="w-5 h-5 mr-2 animate-spin" />
            {t('loading')}
          </>
        ) : (
          <>
            <Send className="w-5 h-5 mr-2" />
            {t('contact_submit')}
          </>
        )}
      </Button>
    </form>
  );
}
