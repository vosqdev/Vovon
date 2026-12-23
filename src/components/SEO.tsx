import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { faqData } from '../data/faq';
import { Language } from '../translations';
import { findArticleMetaBySlug } from '../utils/newsSlugs';

interface SEOProps {
  language?: Language;
}

const BASE_URL = 'https://vovon.nl';
const DEFAULT_OG_IMAGE =
  'https://image2url.com/r2/default/images/1774706970301-eb9e8263-2b6a-407b-a700-13cdc2a1210d.jpg';

export default function SEO({ language = 'nl' }: SEOProps) {
  const location = useLocation();

  useEffect(() => {
    const pathname = location.pathname;
    let title = 'VOVON — Vastgoedontwikkeling, gebiedsontwikkeling en energieplanologie';
    let description =
      'VOVON verbindt vastgoed, gebiedsontwikkeling en energie. Onafhankelijk ontwikkeling, vastgoedadvies, procesregie en concrete oplossingen voor netcongestie, energiehubs en BESS. Activating energy, space and innovation.';
    let canonicalUrl = `${BASE_URL}${pathname === '/' ? '/' : pathname}`;
    let ogImage = DEFAULT_OG_IMAGE;
    let ogType = 'website';
    let schemaJson: object | null = null;

    if (pathname.startsWith('/nieuws/')) {
      const slug = pathname.replace('/nieuws/', '').replace(/\/$/, '');
      const articleMeta = findArticleMetaBySlug(slug);
      if (articleMeta) {
        title = `${articleMeta.title} | VOVON`;
        description = articleMeta.description;
        canonicalUrl = `${BASE_URL}/nieuws/${articleMeta.slug}`;
        ogImage = articleMeta.image || DEFAULT_OG_IMAGE;
        ogType = 'article';
        schemaJson = {
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
                { '@type': 'ListItem', position: 2, name: 'Nieuws & Inzichten', item: `${BASE_URL}/#news` },
                { '@type': 'ListItem', position: 3, name: articleMeta.title, item: canonicalUrl },
              ],
            },
            {
              '@type': 'Article',
              '@id': `${canonicalUrl}#article`,
              mainEntityOfPage: canonicalUrl,
              headline: articleMeta.title,
              description: articleMeta.description,
              image: ogImage,
              datePublished: articleMeta.datePublished,
              dateModified: articleMeta.datePublished,
              author: {
                '@type': 'Person',
                name: articleMeta.author || 'Ing. Patrick Vos — VOVON development',
              },
              publisher: {
                '@type': 'Organization',
                name: 'VOVON development B.V.',
                url: `${BASE_URL}/`,
              },
            },
          ],
        };
      }
    } else if (pathname === '/faq') {
      title =
        language === 'nl'
          ? 'Veelgestelde Vragen (FAQ) | VOVON — Vastgoed, Gebiedsontwikkeling & Energie'
          : 'Frequently Asked Questions (FAQ) | VOVON Development';
      description =
        language === 'nl'
          ? 'Antwoorden op veelgestelde vragen over vastgoedontwikkeling, gebiedsontwikkeling, energieplanologie, netcongestie, BESS en samenwerking met VOVON.'
          : 'Answers to frequently asked questions about real estate, area development, energy spatial planning, grid congestion, and working with VOVON.';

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
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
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
            description,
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
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
          {
            '@type': 'ListItem',
            position: 2,
            name: language === 'nl' ? 'Over Patrick Vos' : 'About Patrick Vos',
            item: `${BASE_URL}/over-mij`,
          },
          { '@type': 'ListItem', position: 3, name: 'CV', item: `${BASE_URL}/cv` },
        ],
      };
    } else if (pathname !== '/') {
      title =
        language === 'nl'
          ? 'Pagina niet gevonden | VOVON Development'
          : 'Page not found | VOVON Development';
    }

    document.title = title;

    const setMeta = (selector: string, attrName: 'name' | 'property', key: string, content: string) => {
      let el = document.querySelector(selector);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attrName, key);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    setMeta('meta[name="description"]', 'name', 'description', description);
    setMeta('meta[property="og:type"]', 'property', 'og:type', ogType);
    setMeta('meta[property="og:title"]', 'property', 'og:title', title);
    setMeta('meta[property="og:description"]', 'property', 'og:description', description);
    setMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    setMeta('meta[property="og:image"]', 'property', 'og:image', ogImage);
    setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', title);
    setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description);
    setMeta('meta[name="twitter:image"]', 'name', 'twitter:image', ogImage);

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);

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
