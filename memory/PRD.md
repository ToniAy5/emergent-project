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

## What's Been Implemented

### Backend (FastAPI)
- Contact form API (POST /api/contact)
- Quote request API (POST /api/quote)
- Services info API (GET /api/services)
- Health check endpoint (GET /api/health)
- MongoDB integration for data persistence

### Frontend (React)
- Homepage with Hero, USPs, Services, Stats, Testimonials, Contact sections
- Service overview page (/services)
- Individual service detail pages (5 services)
- About page (/about)
- Contact page (/contact) with OpenStreetMap embed
- Quote request page (/quote)
- Impressum & Datenschutz pages
- Language switcher (DE/EN)
- Mobile responsive design

### SEO (Feb 8, 2026)
- Dynamic page titles via useEffect
- Meta descriptions per page
- Open Graph tags (og:title, og:description, og:url, og:site_name, og:locale)
- Twitter card meta tags
- Canonical URLs per page
- Schema.org LocalBusiness structured data
- Schema.org Service type on ServiceDetail pages
- HTML lang attribute (de/en)
- Geo meta tags (DE-SH, Neumünster)

### Images (Feb 8, 2026)
- Replaced all placeholder Pexels images with high-quality Unsplash stock photos
- Hero: Delivery van in motion (night shot)
- Services: Van on road, truck motion blur, hazmat tanker, warehouse, highway sunset
- About: Logistics team, cargo van

### Design
- Corporate Colors: Yellow (#FFD400), Black (#111111), White
- Dark header, light content sections
- Barlow Condensed + Manrope fonts
- Industrial, tactical aesthetic

## Architecture
```
/app/
├── backend/
│   └── server.py (FastAPI CRUD for contacts and quotes)
├── frontend/src/
│   ├── App.js (React Router setup)
│   ├── index.css (Global styles & fonts)
│   ├── context/LanguageContext.js (State for DE/EN switching)
│   ├── components/
│   │   ├── Layout/ (Header, Footer, Layout with SEO)
│   │   └── ContactForm.jsx
│   └── pages/ (Home, Services, ServiceDetail, About, Contact, Quote, Impressum, Datenschutz)
└── memory/PRD.md
```

## Prioritized Backlog

### P0 - Critical (Done)
- [x] Core pages and navigation
- [x] Contact/Quote forms with backend integration
- [x] Multi-language support
- [x] Mobile responsive design
- [x] High-quality stock photos
- [x] SEO meta tags and Schema.org markup
- [x] OpenStreetMap on Contact page

### P1 - High Priority
- [ ] Cookie consent banner (GDPR)
- [ ] Email notification for form submissions
- [ ] Real testimonials from customers

### P2 - Medium Priority
- [ ] Blog/News section for SEO
- [ ] Live chat integration
- [ ] Tracking portal for customers
- [ ] Customer login area

### P3 - Nice to Have
- [ ] WhatsApp integration
- [ ] Price calculator
- [ ] Route optimization display
- [ ] Carbon footprint calculator

## Technical Notes
- react-helmet-async has bugs with title children in this environment. SEO tags are managed via useEffect in Layout.jsx.
- Schema.org data injected as script[data-schema="tks"] element.
- Do not alter the yellow/black color scheme (corporate identity).
