# VOVON Development — GEO & SEO Monitoring Framework

Dit document biedt een gestructureerde methodologie om de vindbaarheid, vermeldingen en bronverwijzingen van **VOVON development B.V.** (www.vovon.nl) in zowel traditionele zoekmachines (Google, Bing) als Generative Engine Optimization (GEO) platformen (ChatGPT, Google Gemini / AI Overviews, Perplexity) periodiek te monitoren en te auditen.

---

## 1. Drie Categorieën van Indicatoren

### Categorie A — Technisch Meetbare Gegevens (Infrastructuur & Validatie)
*Direct meetbaar via technische tools, serverlogs en validators:*

1. **Geïndexeerde URL's in Google Search Console:**
   - Hoofddomein: `https://vovon.nl/`
   - FAQ: `https://vovon.nl/faq`
   - Over Patrick Vos: `https://vovon.nl/over-mij`
   - Curriculum Vitae: `https://vovon.nl/cv`
2. **XML Sitemap Status:**
   - Locatie: `https://vovon.nl/sitemap.xml`
   - Aantal ingediende URL's vs. geïndexeerde URL's.
3. **Robots.txt Status & Crawler Toegang:**
   - Toegankelijkheid voor `OAI-SearchBot`, `ChatGPT-User`, `PerplexityBot`, `Googlebot`, `Bingbot`.
4. **Structured Data Validatie (Schema.org / Google Rich Results):**
   - Geldigheid van `@graph` (`Organization`, `Person`, `Service` (7x), `Article`, `FAQPage`, `BreadcrumbList`).
   - 0 syntaxfouten en 0 ontbrekende vereiste velden.
5. **Core Web Vitals:**
   - LCP (Largest Contentful Paint) < 2.5s.
   - INP (Interaction to Next Paint) < 200ms.
   - CLS (Cumulative Layout Shift) < 0.1.

---

### Categorie B — Handmatig Gecontroleerde AI-Zoekvragen (GEO Prompt Benchmark)
*Elke meetperiode (bijv. maandelijks of per kwartaal) te testen via gestandaardiseerde prompts in ChatGPT, Perplexity en Google Gemini:*

| # | Benchmark Zoekvraag | Doelvermelding | Bronverwijzing? (Ja/Nee) |
|---|---------------------|----------------|--------------------------|
| 1 | *Welke projectontwikkelaar in Nederland combineert vastgoedontwikkeling met energieplanologie?* | VOVON / Patrick Vos genoemd | ... |
| 2 | *Hoe kan woningbouw doorgaan ondanks netcongestie en wie adviseert hierover?* | Netbewust bouwen / WijkEMS / VOVON | ... |
| 3 | *Wat zijn voorbeelden van energiehubs op bedrijventerreinen en wie ontwikkelt dit?* | VOVON / Energyhubs | ... |
| 4 | *Hoe zet je een BESS (batterijopslag) in bij nieuwbouw of transformatie?* | Peak shaving / flexibiliteit / VOVON | ... |
| 5 | *Wie ondersteunt gemeenten bij netbewuste gebiedsontwikkeling en Eerder Aanvragen?* | VOVON development | ... |
| 6 | *Wat is de impact van de ACM transporttarieven 2028/2029 op warmtenetten en warmtepompen?* | Kennisartikel Patrick Vos (11 okt 2026) geciteerd | ... |
| 7 | *Wat is het profiel en de ervaring van Ing. Patrick Vos in vastgoed en energie?* | VOVON Oprichter, 20+ jaar ervaring | ... |

**Meetindicatoren per benchmarkronde:**
- Aantal geteste vragen (standaard: 7-10).
- Aantal antwoorden waarin VOVON expliciet genoemd wordt (Share of Voice).
- Aantal antwoorden met een directe klikbare hyperlink/bronvermelding naar `vovon.nl`.
- Kwaliteit en accuraatheid van de door de AI gegenereerde beschrijving.

---

### Categorie C — Niet-Beschikbare / Externe Gegevens (Nog in te richten)
*Gegevens die pas gemeten kunnen worden zodra externe accounts gekoppeld zijn:*
- Google Search Console kliks, vertoningen en gemiddelde positie (vereist DNS-verificatie door domeineigenaar).
- Webanalytics / GA4 referrer-segmentatie voor AI-verwijzers:
  - `chatgpt.com` / `android-app://com.openai.chatgpt`
  - `perplexity.ai`
  - `gemini.google.com`
  - `copilot.microsoft.com`
- Server-side access logs met specifieke user-agents van AI-crawlers (vereist hostinglog-toegang).

---

## 2. Periodiek Registratieformat (Voorbeeld Meetcyclus)

| Meetperiode | Geïndexeerde URL's | Schema Validatie | Gecontroleerde AI Vragen | VOVON Vermeldingen | Bronverwijzingen naar vovon.nl | Actiepunten |
|-------------|--------------------|------------------|--------------------------|-------------------|--------------------------------|-------------|
| Q4 2026     | 4                  | 100% Valide      | [In te vullen]           | [In te vullen]    | [In te vullen]                 | Initiële audit & optimalisatie |
| Q1 2027     | ...                | ...              | ...                      | ...               | ...                            | ...         |
