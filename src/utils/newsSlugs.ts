export interface ArticleSlugMeta {
  id: string;
  slug: string;
  title: string;
  description: string;
  datePublished: string;
  author?: string;
  image: string;
}

export const ARTICLE_SLUG_MAP: ArticleSlugMeta[] = [
  {
    id: '13',
    slug: 'warmtetransitie-integraal-energiesysteem',
    title: 'De warmtetransitie vraagt om een nieuwe rekensom: van warmtenet naar integraal energiesysteem',
    description:
      'Nieuwe inzichten van het PBL en recente voorstellen van de ACM maken duidelijk dat de samenhang tussen verwarmen, koelen, elektriciteitsverbruik en netcapaciteit bepalend wordt voor toekomstbestendige gebiedsontwikkeling.',
    datePublished: '2026-10-11',
    author: 'Ing. Patrick Vos — VOVON development',
    image: 'https://www.image2url.com/r2/default/images/1791987396183-f868fa8c-1b3b-43c8-a8ec-3990d18ceea4.png',
  },
  {
    id: '12',
    slug: 'eerder-aanvragen-oktober-2026-tijdsblokkenschema',
    title: 'Werkwijze Eerder Aanvragen oktober 2026 — Tijdsblokkenschema & Procedure',
    description:
      'Vanaf 1 oktober 2026 start de landelijke werkwijze Eerder Aanvragen voor gemeenten via Mijnaansluiting.nl. Lees hoe het tijdsblokkenschema en de procedure werken.',
    datePublished: '2026-08-30',
    author: 'VOVON development',
    image: 'https://www.image2url.com/r2/default/images/1788094970320-07a4e3d3-2c50-4df1-9f24-c0fdef7a72da.jpg',
  },
  {
    id: '11',
    slug: 'voorrang-op-het-stroomnet-netcapaciteit-woningbouw',
    title: 'Voorrang op het stroomnet — Wat er tot 1 januari 2027 gebeurt met netcapaciteit voor woningbouw',
    description:
      'Netcapaciteit is verschoven van een technisch aansluitvraagstuk naar een prioritair verdelingsvraagstuk met juridische en bestuurlijke consequenties voor gemeenten en ontwikkelaars.',
    datePublished: '2026-07-29',
    author: 'Ing. Patrick Vos — VOVON development',
    image: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1400&q=85',
  },
  {
    id: '10',
    slug: 'vakantiesluiting-zomer-2026',
    title: 'Fijne zomer! (Vakantiesluiting 2026)',
    description:
      'Zomersluiting van VOVON Development van 27 juli t/m 14 augustus 2026.',
    datePublished: '2026-07-07',
    author: 'VOVON development',
    image: 'https://www.image2url.com/r2/default/images/1783491443749-d055237e-09ab-4ce4-affb-cbda8c4f3de0.png',
  },
  {
    id: '8',
    slug: 'quickscan-energievraag-capaciteitsbehoefte',
    title: 'Quickscan Energievraag: Breng direct uw capaciteitbehoefte in kaart',
    description:
      'Breng met een gestructureerde quickscan de belangrijkste energie-indicatoren van uw vastgoedontwikkeling of portefeuille inzichtelijk in kaart.',
    datePublished: '2026-06-08',
    author: 'VOVON development',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: '7',
    slug: 'netcongestie-gebiedsontwikkeling-woningbouw-systeembewust',
    title: 'Netcongestie, Gebiedsontwikkeling en Woningbouw: Een Systeembewuste Aanpak',
    description:
      'Waarom netcongestie geen theoretisch risico meer is maar de katalysator moet zijn voor slimmere gebiedsinrichting en ketensamenwerking.',
    datePublished: '2026-06-07',
    author: 'Ing. Patrick Vos — VOVON development',
    image: 'https://cdn.phototourl.com/free/2026-06-07-454225b0-f75d-43bf-8b97-31c2861db649.jpg',
  },
  {
    id: '6',
    slug: 'samenwerken-aan-de-transities-systeembewust',
    title: 'Samenwerken aan de transities — Systeembewust',
    description:
      'Van abstracte transitie naar tastbare gebiedsontwikkeling: hoe integrale data, flexibiliteitsmodellen en ontwerp samenkomen.',
    datePublished: '2026-05-15',
    author: 'VOVON development',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: '5',
    slug: 'slimme-buurtenergie-lelystad-wijkems',
    title: 'Slimme buurtenergie, Lelystad',
    description:
      'Een integrale buurtschapaanpak waarin wonen, mobiliteit en energie worden gekoppeld via een innovatief wijkenergiemanagementsysteem (WijkEMS).',
    datePublished: '2026-05-13',
    author: 'VOVON development',
    image: 'https://images.unsplash.com/photo-1590402494587-44b71d7772f6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: '4',
    slug: 'oprichting-vovon-development',
    title: 'Oprichting van VOVON: We zijn live!',
    description:
      'Vanuit een scherpe visie op ruimte, vastgoed, energie en innovatie richten wij ons op projecten waarin ontwikkeling, uitvoering en toekomstbestendigheid samenkomen.',
    datePublished: '2026-05-01',
    author: 'Ing. Patrick Vos — VOVON development',
    image: 'https://www.image2url.com/r2/default/images/1778854063934-d1d9a761-16ad-4b8c-a9da-70fd5fb942fd.jpg',
  },
];

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);
}

export function getArticleSlug(item: { id?: string; title?: string }): string {
  if (item.id) {
    const known = ARTICLE_SLUG_MAP.find((a) => a.id === item.id);
    if (known) return known.slug;
  }
  if (item.title) return slugify(item.title);
  return item.id || '';
}

export function findArticleMetaBySlug(slug: string): ArticleSlugMeta | undefined {
  return ARTICLE_SLUG_MAP.find((a) => a.slug === slug || a.id === slug);
}

export function getArticleShareUrl(item: { id?: string; title?: string }): string {
  const slug = getArticleSlug(item);
  const origin =
    typeof window !== 'undefined' && window.location.origin
      ? window.location.origin
      : 'https://vovon.nl';
  return `${origin}/nieuws/${slug}`;
}
