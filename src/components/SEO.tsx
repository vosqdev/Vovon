import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { faqData } from '../data/faq';
import { Language } from '../translations';

interface SEOProps {
  language?: Language;
}

const BASE_URL = 'https://vovon.nl';

export default function SEO({ language = 'nl' }: SEOProps) {
  const location = useLocation();

  useEffect(() => {
    const pathname = location.pathname;
    let title = 'VOVON — Vastgoedontwikkeling, gebiedsontwikkeling en energieplanologie';
    let description =
      'VOVON verbindt vastgoed, gebiedsontwikkeling en energie. Onafhankelijk ontwikkeling, vastgoedadvies, procesregie en concrete oplossingen voor netcongestie, energiehubs en BESS. Activating energy, space and innovation.';
    let canonicalUrl = `${BASE_URL}${pathname === '/' ? '' : pathname}`;
    let schemaJson: object | null = null;

    if (pathname === '/faq') {
      title =
        language === 'nl'
          ? 'Veelgestelde Vragen (FAQ) | VOVON — Vastgoed, Gebiedsontwikkeling & Energie'
          : 'Frequently Asked Questions (FAQ) | VOVON Development';
      description =
        language === 'nl'
          ? 'Antwoorden op veelgestelde vragen over vastgoedontwikkeling, gebiedsontwikkeling, energieplanologie, netcongestie, BESS en samenwerking met VOVON.'
          : 'Answers to frequently asked questions about real estate, area development, energy spatial planning, grid congestion, and working with VOVON.';

      // Generate Schema.org FAQPage from visible FAQ data
      const qas = faqData[language]?.qas || faqData.nl.qas;
      schemaJson = {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: qas.map((qa) => ({
          '@type': 'Question',
          name: qa.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: qa.a.replace(/\n\n/g, ' ').replace(/\* /g, ''),
          },
        })),
      };
    } else if (pathname === '/over-mij') {
      title =
        language === 'nl'
          ? 'Ing. Patrick Vos — Oprichter & Directeur | VOVON Development'
          : 'Ing. Patrick Vos — Founder & Director | VOVON Development';
      description =
        language === 'nl'
          ? 'Maak kennis met Patrick Vos, oprichter van VOVON. 20+ jaar ervaring in vastgoedontwikkeling, gebiedsontwikkeling, energieplanologie en netbewust bouwen.'
          : 'Meet Patrick Vos, founder of VOVON. 20+ years of track record in real estate development, spatial planning, and grid-conscious energy systems.';

      schemaJson = {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              {
                '@type': 'ListItem',
                position: 1,
                name: 'Home',
                item: `${BASE_URL}/`,
              },
              {
                '@type': 'ListItem',
                position: 2,
                name: language === 'nl' ? 'Over Patrick Vos' : 'About Patrick Vos',
                item: `${BASE_URL}/over-mij`,
              },
            ],
          },
          {
            '@type': 'ProfilePage',
            '@id': `${BASE_URL}/over-mij`,
            url: `${BASE_URL}/over-mij`,
            name: title,
            description: description,
            mainEntity: {
              '@type': 'Person',
              name: 'Ing. Patrick Vos',
              jobTitle: 'Oprichter & Directeur',
              worksFor: {
                '@type': 'Organization',
                name: 'VOVON development B.V.',
                url: BASE_URL,
              },
              sameAs: ['https://www.linkedin.com/in/patrick-vos-49527726/'],
            },
          },
        ],
      };
    } else if (pathname === '/cv') {
      title =
        language === 'nl'
          ? 'Curriculum Vitae — Ing. Patrick Vos | VOVON Development'
          : 'Curriculum Vitae — Ing. Patrick Vos | VOVON Development';
      description =
        language === 'nl'
          ? 'Volledig Curriculum Vitae van Ing. Patrick Vos: 20 jaar track record aan publieke en private zijde, van gebiedsontwikkeling tot energietransitie.'
          : 'Full Curriculum Vitae of Ing. Patrick Vos: 20 years track record across public and private sectors in area and energy development.';

      schemaJson = {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: `${BASE_URL}/`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: language === 'nl' ? 'Over Patrick Vos' : 'About Patrick Vos',
            item: `${BASE_URL}/over-mij`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'CV',
            item: `${BASE_URL}/cv`,
          },
        ],
      };
    }

    // Update document title
    document.title = title;

    // Update or create meta description
    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute('content', description);

    // Update or create canonical link
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);

    // Update OpenGraph
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', title);
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', description);
    const ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) ogUrl.setAttribute('content', canonicalUrl);

    // Update Twitter
    const twTitle = document.querySelector('meta[name="twitter:title"]');
    if (twTitle) twTitle.setAttribute('content', title);
    const twDesc = document.querySelector('meta[name="twitter:description"]');
    if (twDesc) twDesc.setAttribute('content', description);

    // Inject dynamic page-specific Schema.org
    const existingDynamicScript = document.getElementById('dynamic-page-schema');
    if (existingDynamicScript) {
      existingDynamicScript.remove();
    }

    if (schemaJson) {
      const script = document.createElement('script');
      script.id = 'dynamic-page-schema';
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify(schemaJson);
      document.head.appendChild(script);
    }

    return () => {
      const script = document.getElementById('dynamic-page-schema');
      if (script) script.remove();
    };
  }, [location.pathname, language]);

  return null;
}
