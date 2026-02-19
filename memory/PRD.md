# TKS Kurier-Service GmbH - Product Requirements Document

## Original Problem Statement
Erstelle eine moderne, professionelle Website für einen deutschen Kurier- und Transportdienstleister mit Fokus auf SEO, Conversion und Vertrauen. Die Firma heißt TKS Kurier-Service GmbH mit Sitz in Neumünster (Schleswig-Holstein) und bietet deutschlandweite sowie europaweite Kurier-, Express- und Same-Day-Transport-Leistungen an.

## User Personas
1. **B2B Logistikmanager** - Benötigt zuverlässige Express-Transporte für Produktionsunternehmen
2. **Einkäufer in KMUs** - Sucht flexible Kurierlösungen für regelmäßige Lieferungen
3. **Pharma/Medizin-Branche** - Benötigt zeitkritische und temperaturkontrollierte Transporte
4. **Industrie-Unternehmen** - Gefahrguttransporte mit ADR-Zertifizierung erforderlich

## Core Requirements (Static)
- SEO-optimierte Texte mit lokalen Keywords
- Mobile-First-Design
- Mehrsprachigkeit (DE/EN)
- Kontakt- und Angebotsformulare
- Vertrauenselemente (Testimonials, USPs)
- Schema.org Markup für lokale SEO
- 24/7 Erreichbarkeit hervorheben

## What's Been Implemented (Feb 19, 2026)

### Backend (FastAPI)
- ✅ Contact form API (POST /api/contact)
- ✅ Quote request API (POST /api/quote)
- ✅ Services info API (GET /api/services)
- ✅ Health check endpoint (GET /api/health)
- ✅ MongoDB integration for data persistence

### Frontend (React)
- ✅ Homepage with Hero, USPs, Services, Testimonials, Contact sections
- ✅ Service overview page (/services)
- ✅ Individual service detail pages (5 services)
- ✅ About page (/about)
- ✅ Contact page (/contact)
- ✅ Quote request page (/quote)
- ✅ Impressum & Datenschutz pages
- ✅ Language switcher (DE/EN)
- ✅ Mobile responsive design
- ✅ SEO meta tags and Schema.org markup

### Design
- Corporate Colors: Yellow (#FFD400), Black (#111111), White
- Dark header, light content sections
- Barlow Condensed + Manrope fonts
- Industrial, tactical aesthetic

## Prioritized Backlog

### P0 - Critical (Done)
- [x] Core pages and navigation
- [x] Contact/Quote forms with backend integration
- [x] Multi-language support
- [x] Mobile responsive design

### P1 - High Priority (Next Steps)
- [ ] Google Maps embed on contact page
- [ ] Cookie consent banner (GDPR)
- [ ] Real testimonials from customers
- [ ] Actual vehicle images integration
- [ ] Email notification for form submissions

### P2 - Medium Priority
- [ ] Blog/News section for SEO
- [ ] Live chat integration
- [ ] Tracking portal for customers
- [ ] Customer login area
- [ ] Integration with booking/scheduling system

### P3 - Nice to Have
- [ ] WhatsApp integration
- [ ] Price calculator
- [ ] Route optimization display
- [ ] Carbon footprint calculator

## Next Action Items
1. Add Google Maps embed on contact page
2. Implement cookie consent banner
3. Set up email notifications (SendGrid/SMTP)
4. Replace placeholder testimonials with real ones
5. Add real vehicle/team photos
