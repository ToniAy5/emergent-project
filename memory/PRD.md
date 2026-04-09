# TKS Kurier-Service GmbH - Product Requirements Document

## Original Problem Statement
Erstelle eine moderne, professionelle Website für TKS Kurier-Service GmbH, ein Kurier- und Transportdienstleister mit Sitz in Neumünster (Schleswig-Holstein). Die Website soll SEO-optimiert, Mobile-First, zweisprachig (DE/EN) und mit Leadgenerierungs-Formularen ausgestattet sein.

## Corporate Design
- Farben: Gelb (#FFD400), Schwarz (#111111), Weiß
- Fonts: Barlow Condensed (Überschriften) + Manrope (Fließtext)
- Design: Modern, offen, pill-shaped Buttons, großzügige Abstände, rounded-3xl Bilder
- Logo: Vom Kunden bereitgestelltes SVG (weiß auf dunklem Hintergrund)

## Firmendaten (verifiziert mit Inhaber)
- **Erfahrung**: 25+ Jahre
- **Fahrzeuge**: 18+
- **Gefahrgut**: Nur GERINGFÜGIGES Gefahrgut (NICHT alle Klassen)
- **ADR**: Kein ADR-Führerschein, KEINE ADR-zertifizierten Fahrer
- **ADR-Schulung**: Bietet ADR-Unterweisungen nach ADR 1.3 an
- **Sondertransporte**: KEINE Übergrößen & Schwergut
- **Gründungsjahr**: ca. 2000

## Implementierte Features

### Seiten
- Homepage (Hero, USPs, Services, Stats, Testimonials, Kontakt, CTA)
- Leistungen-Übersicht (/services) - Neues Layout mit alternierenden Bild/Text-Zeilen
- 5 Service-Detailseiten (/services/kurierdienste, same-day, gefahrgut, sondertransporte, verteilertouren)
- Über uns (/about) - Meilensteine ab 2000
- Kontakt (/contact) - Google Maps Embed
- Angebot anfordern (/quote)
- Impressum & Datenschutz

### Backend API
- POST /api/contact - Kontaktformular
- POST /api/quote - Angebotsanfrage
- GET /api/services - Dienstleistungen
- GET /api/health - Health Check

### SEO
- Dynamische Seitentitel via useEffect
- Meta-Beschreibungen, OG-Tags, Canonical-URLs
- Schema.org: LocalBusiness + Service-Typ
- HTML lang-Attribut (de/en)

### Design
- Pill-Buttons (rounded-full) mit gelbem Glow-Schatten
- Services-Seite: Alternierende Zeilen mit gap-20, rounded-3xl Bilder
- Service-Cards auf Homepage: rounded-3xl mit Hover-Effekten
- Inputs: rounded-xl
- Google Maps statt OpenStreetMap
- Kunden-Logo als SVG integriert (weiß, ohne CSS-Filter)
- Favicon aus Kunden-Assets generiert
- ScrollToTop-Komponente: Seite scrollt bei Seitenwechsel nach oben

### DSGVO / Datenschutz (Feb 9, 2026)
- Cookie-Consent-Banner implementiert
- "Alle akzeptieren" und "Nur notwendige" Optionen
- localStorage-basierte Persistierung
- Link zur Datenschutzerklärung
- Zweisprachig (DE/EN)

### Übersetzungen (Feb 9, 2026)
- Alle hardcodierten deutschen Texte übersetzt (Hero-Tag, Platzhalter)
- Englische Übersetzungen geprüft und aktualisiert
- Quote-Formular Platzhalter sprachabhängig (z.B./e.g.)

## Prioritized Backlog

### P0 - Erledigt
- [x] Alle Seiten und Navigation
- [x] Kontakt-/Angebotsformulare mit Backend
- [x] Mehrsprachigkeit (DE/EN)
- [x] Mobile responsive Design
- [x] Hochwertige Stockfotos
- [x] SEO Meta-Tags und Schema.org
- [x] Google Maps auf Kontaktseite
- [x] Inhaltliche Korrekturen (ADR, Gefahrgut, Stats)
- [x] Design-Modernisierung (Buttons, Services-Layout, Abstände)
- [x] Kunden-Logo und Favicon integriert
- [x] Cookie-Consent-Banner (DSGVO)
- [x] Englische Übersetzungen geprüft & aktualisiert

### P1 - Ausstehend
- [ ] E-Mail-Benachrichtigungen für Formulare
- [ ] Flotte mit Fahrzeugmaßen anzeigen
- [ ] Echte Kundenbewertungen

### P2 - Backlog
- [ ] Blog/News-Bereich für SEO
- [ ] WhatsApp-Integration
- [ ] Kundenportal / Tracking
- [ ] Preisrechner

## Technische Hinweise
- react-helmet-async crasht mit `<title>` Children → useEffect in Layout.jsx verwenden
- Schema.org: script[data-schema="tks"] Element
- Gelb/Schwarz-Farbschema NICHT ändern (Corporate Identity)
- Logo-SVG hat eingebaute Weiß-Konvertierung (kein CSS `invert` nötig)
- Cookie-Consent: localStorage Key `tks-cookie-consent` (accepted/declined)
