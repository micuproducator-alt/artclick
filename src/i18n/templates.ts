// Landing pages for the Webflow templates. Each one is prerendered as its own URL in both
// languages, so Google can index them on artcllick.ro (the *.webflow.io demos are not indexable).
import type { Lang } from '../types'

export type TemplateId = 'kensington' | 'kindcare' | 'ardenstone'

export interface TemplateContent {
  slug: string
  title: string // <title>
  description: string // meta description
  breadcrumb: string
  eyebrow: string
  h1: string
  lead: string
  image: string
  imageAlt: string
  demoUrl: string
  demoLabel: string
  marketplaceUrl?: string
  marketplaceLabel?: string
  ctaCustom: string
  forH: string
  forItems: string[]
  sectionsH: string
  sections: { h: string; p: string }[]
  featuresH: string
  features: string[]
  customH: string
  customP: string
  customItems: string[]
  faq: { q: string; a: string }[]
  keywords: string[]
}

export const TEMPLATE_IDS: TemplateId[] = ['kensington', 'kindcare', 'ardenstone']

const common = {
  en: {
    hub: 'Website templates',
    others: 'More templates',
    faqH: 'Questions about this template',
    seePricing: 'See package prices',
  },
  ro: {
    hub: 'Șabloane de site',
    others: 'Alte șabloane',
    faqH: 'Întrebări despre acest șablon',
    seePricing: 'Vezi prețurile pachetelor',
  },
}
export const templateCommon = (lang: Lang) => common[lang]

const T: Record<Lang, Record<TemplateId, TemplateContent>> = {
  en: {
    kensington: {
      slug: 'templates/kensington-real-estate-website-template',
      title: 'Kensington | Real Estate Agency Website Template for Webflow · Artcllick',
      description: 'Kensington is a premium Webflow template for real estate agencies: CMS property listings with sale/rent filter, property pages, agents, testimonials and enquiry forms. Available on the Webflow Marketplace.',
      breadcrumb: 'Kensington: real estate template',
      eyebrow: 'Webflow template · Real estate',
      h1: 'Kensington: a real estate agency website template for Webflow',
      lead: 'A calm, premium website for estate agents and property developers. Listings live in the Webflow CMS, so your team adds a new property in minutes, with its own page, photos and enquiry form.',
      image: '/projects/kensington.webp',
      imageAlt: 'Kensington real estate website template: home page with a London townhouse and property listings',
      demoUrl: 'https://webflow.com/templates/html/kensington-website-template',
      demoLabel: 'View on Webflow Marketplace',
      marketplaceUrl: 'https://webflow.com/templates/html/kensington-website-template',
      marketplaceLabel: 'Available on the Webflow Marketplace · $49',
      ctaCustom: 'Get it customised for your agency',
      forH: 'Who it is for',
      forItems: [
        'Real estate agencies and independent estate agents',
        'Property developers presenting a new residential project',
        'Letting agents who manage properties for sale and for rent',
        'Property managers and boutique real estate brands',
      ],
      sectionsH: 'Pages and sections included',
      sections: [
        { h: 'Property listings with a sale / rent filter', p: 'Every property is a CMS item: price, address, bedrooms, area, gallery and status. Visitors switch between properties for sale and for rent in one click.' },
        { h: 'Dedicated property pages', p: 'Each listing gets its own URL with a large photo gallery, key facts, description and an enquiry form, ready to be shared and indexed by Google.' },
        { h: 'Agents and team', p: 'Introduce the people behind the agency, with photos, roles and contact details that build trust before the first call.' },
        { h: 'Our approach and testimonials', p: 'A clear explanation of how you work, with real client reviews and the numbers that matter: years of experience, satisfaction and properties sold.' },
        { h: 'Enquiry and contact forms', p: 'Simple forms on every key page, so a visitor can ask about a property or book a viewing without searching for your phone number.' },
      ],
      featuresH: 'Built properly',
      features: [
        'Webflow CMS for listings, agents and testimonials',
        'Client-First naming system: easy for any Webflow developer to maintain',
        'Webflow Variables for colours, fonts and spacing',
        'Fully responsive: desktop, tablet and phone',
        'SEO-ready structure: one H1 per page, clean URLs, editable titles and descriptions',
      ],
      customH: 'Want it ready for your agency?',
      customP: 'We take Kensington and adapt it to your brand, your listings and your city, then connect your domain and launch it. Most agencies start with the Essential package; the Professional package adds a new visual identity and a blog.',
      customItems: ['Your logo, colours and fonts', 'Your first listings imported into the CMS', 'Domain, forms and Google set up', 'Training so your team can add properties'],
      faq: [
        { q: 'Can I buy Kensington and build it myself?', a: 'Yes. Kensington is available on the Webflow Marketplace. If you prefer, we can customise and launch it for you.' },
        { q: 'Can I add properties without a developer?', a: 'Yes. Properties are CMS items. You fill in a form in Webflow, upload photos and publish. Each property gets its own page automatically.' },
        { q: 'Does it work for properties outside the UK?', a: 'Yes. The London content is only demo text. Prices, currency, addresses and language can all be changed, including a Romanian version.' },
      ],
      keywords: ['real estate website template', 'estate agency website', 'webflow real estate template', 'property listing website'],
    },
    kindcare: {
      slug: 'templates/kindcare-clinic-website-template',
      title: 'Kindcare | Clinic & Medical Practice Website Template for Webflow · Artcllick',
      description: 'Kindcare is a modern Webflow template for private clinics and medical practices: specialties, doctor profiles, check-up packages, patient reviews, FAQ and online appointment booking.',
      breadcrumb: 'Kindcare: clinic template',
      eyebrow: 'Webflow template · Healthcare',
      h1: 'Kindcare: a clinic and medical practice website template for Webflow',
      lead: 'A warm, trustworthy website for private clinics, medical centres and specialist practices. Patients see your specialties, meet your doctors, compare check-up packages and book a visit in under two minutes.',
      image: '/projects/kindcare.webp',
      imageAlt: 'Kindcare clinic website template: hero with a doctor and patient and an appointment booking card',
      demoUrl: 'https://real-estate-81fe95-5988a4-4625864f07071.webflow.io/',
      demoLabel: 'View live demo',
      ctaCustom: 'Get it customised for your clinic',
      forH: 'Who it is for',
      forItems: [
        'Private clinics and multi-specialty medical centres',
        'Specialist practices: cardiology, paediatrics, neurology, ophthalmology',
        'Dental clinics, laboratories and diagnostic centres',
        'Physiotherapy, wellness and preventive care clinics',
      ],
      sectionsH: 'Pages and sections included',
      sections: [
        { h: 'Specialties and services', p: 'Cards for each specialty, such as cardiology, paediatrics, neurology, ophthalmology, laboratory tests and preventive check-ups, each with a short explanation and a link.' },
        { h: 'Doctors and specialists', p: 'Profiles with photo, specialty and availability, so patients know who they will see before they book.' },
        { h: 'Check-up packages with prices', p: 'Transparent packages that patients can compare, one of the strongest reasons people choose a private clinic.' },
        { h: 'Patient reviews and trust signals', p: 'Average rating, reviews, accepted insurers and key numbers: years of practice, doctors and patients per year.' },
        { h: 'FAQ and three-step visit', p: 'Clear answers to common questions and a simple explanation of what happens from booking to results.' },
        { h: 'Online appointment form', p: 'A booking form and a "next available" card in the hero, so visitors can request an appointment straight away.' },
      ],
      featuresH: 'Built properly',
      features: [
        'Webflow Variables and reusable components',
        'Fully responsive, designed mobile-first for patients searching on their phone',
        'Clear, accessible typography and contrast for all ages',
        'SEO-ready structure for local searches such as "clinic in [city]"',
        'Ready for a second language, for example English and Romanian',
      ],
      customH: 'Want it ready for your clinic?',
      customP: 'We adapt Kindcare to your clinic: your specialties, your doctors, your real prices and your booking process. We set up your Google Business Profile so you appear on Google Maps, and we launch it on your domain.',
      customItems: ['Your specialties, doctors and packages', 'Appointment form connected to your email or booking system', 'Google Business Profile and local SEO', 'Romanian and English versions on request'],
      faq: [
        { q: 'Can patients book appointments online?', a: 'Yes. The template includes an appointment form. We can connect it to your email, or to an online booking tool your clinic already uses.' },
        { q: 'Is it suitable for a dental clinic or a laboratory?', a: 'Yes. The specialties, packages and doctor profiles can be renamed for dentistry, diagnostics, physiotherapy or any medical service.' },
        { q: 'Does it follow the rules for medical advertising?', a: 'The structure is neutral and informative. When we customise it, we write the copy without promises of cures and you check it against the rules of your professional body.' },
      ],
      keywords: ['clinic website template', 'medical practice website', 'healthcare webflow template', 'doctor website template'],
    },
    ardenstone: {
      slug: 'templates/ardenstone-construction-website-template',
      title: 'Ardenstone | Construction & Home Builder Website Template for Webflow · Artcllick',
      description: 'Ardenstone is a premium Webflow template for construction companies, home builders and renovation firms: services, project portfolio with before/after, build process, reviews, journal and quote requests.',
      breadcrumb: 'Ardenstone: construction template',
      eyebrow: 'Webflow template · Construction',
      h1: 'Ardenstone: a construction company and home builder website template for Webflow',
      lead: 'A confident, architectural website for builders who want to win bigger projects. Your best work leads the page, the process is explained step by step, and every page ends with a clear way to request a quote.',
      image: '/projects/ardenstone.webp',
      imageAlt: 'Ardenstone construction website template: hero with a modern concrete house at dusk',
      demoUrl: 'https://real-estate-81fe95-5988a4b4487de2355394.webflow.io/',
      demoLabel: 'View live demo',
      ctaCustom: 'Get it customised for your company',
      forH: 'Who it is for',
      forItems: [
        'Construction companies and general contractors',
        'Custom home builders and design & build studios',
        'Renovation, extension and interior fit-out teams',
        'Architects who also manage the build',
      ],
      sectionsH: 'Pages and sections included',
      sections: [
        { h: 'What we build', p: 'Your services, such as new homes, renovations, extensions and design & build, each explained in plain language.' },
        { h: 'Selected projects', p: 'A portfolio built in the CMS, with photos, location and scope for every project, ready to grow as you finish new builds.' },
        { h: 'Before and after', p: 'An interactive comparison that shows the transformation, the most convincing proof for renovation clients.' },
        { h: 'How we work', p: 'Your build process step by step, from first meeting to handover, so clients know what to expect and when.' },
        { h: 'Reviews, numbers and guarantees', p: 'Years of experience, homes built, reviews and your warranty, the trust signals homeowners look for.' },
        { h: 'Journal and quote request', p: 'Articles that answer what clients search for, plus a quote form at the end of the page.' },
      ],
      featuresH: 'Built properly',
      features: [
        'Webflow CMS for projects and journal articles',
        'Before/after comparison and smooth Webflow interactions',
        'Fully responsive, with a phone number always one tap away on mobile',
        'SEO-ready structure for searches such as "home builder in [city]"',
        'Easy to translate into Romanian or any other language',
      ],
      customH: 'Want it ready for your company?',
      customP: 'We adapt Ardenstone to your company: your services, your real projects and photos, your area and your quote process. We connect your domain, set up your Google Business Profile and launch it.',
      customItems: ['Your services and real projects', 'Before/after for your best renovations', 'Quote form sent straight to your email', 'Google Business Profile and local SEO'],
      faq: [
        { q: 'Can I add new projects myself?', a: 'Yes. Projects are CMS items: you add photos, a description and the location, and the project page is created automatically.' },
        { q: 'Is it only for new homes?', a: 'No. It works just as well for renovation firms, extensions, interior fit-outs or commercial builders. We rename the services to match what you do.' },
        { q: 'Will it help me get more quote requests?', a: 'Every page ends with a clear call to action and a short quote form. Combined with local SEO and a Google Business Profile, that is what brings enquiries.' },
      ],
      keywords: ['construction company website template', 'home builder website', 'renovation company website', 'webflow construction template'],
    },
  },
  ro: {
    kensington: {
      slug: 'ro/sabloane/sablon-site-agentie-imobiliara-kensington',
      title: 'Kensington | Șablon de site pentru agenții imobiliare (Webflow) · Artcllick',
      description: 'Kensington este un șablon Webflow premium pentru agenții imobiliare: anunțuri CMS cu filtru vânzare/închiriere, pagini de proprietăți, agenți, recenzii și formulare de contact. Disponibil pe Webflow Marketplace.',
      breadcrumb: 'Kensington: șablon imobiliare',
      eyebrow: 'Șablon Webflow · Imobiliare',
      h1: 'Kensington: șablon de site pentru agenții imobiliare, în Webflow',
      lead: 'Un site elegant pentru agenți imobiliari și dezvoltatori. Anunțurile stau în CMS-ul Webflow, așa că echipa ta adaugă o proprietate nouă în câteva minute, cu pagina ei, poze și formular de contact.',
      image: '/projects/kensington.webp',
      imageAlt: 'Șablonul de site imobiliar Kensington: pagina principală cu o casă și anunțuri de proprietăți',
      demoUrl: 'https://webflow.com/templates/html/kensington-website-template',
      demoLabel: 'Vezi pe Webflow Marketplace',
      marketplaceUrl: 'https://webflow.com/templates/html/kensington-website-template',
      marketplaceLabel: 'Disponibil pe Webflow Marketplace · 49 $',
      ctaCustom: 'Vreau site-ul pentru agenția mea',
      forH: 'Pentru cine este',
      forItems: [
        'Agenții imobiliare și agenți independenți',
        'Dezvoltatori care prezintă un ansamblu rezidențial nou',
        'Agenții care gestionează atât vânzări, cât și închirieri',
        'Administratori de proprietăți și branduri imobiliare boutique',
      ],
      sectionsH: 'Pagini și secțiuni incluse',
      sections: [
        { h: 'Anunțuri cu filtru vânzare / închiriere', p: 'Fiecare proprietate e un element în CMS: preț, adresă, camere, suprafață, galerie și status. Vizitatorul trece dintr-un click între vânzări și închirieri.' },
        { h: 'Pagină dedicată pentru fiecare proprietate', p: 'Fiecare anunț are adresa lui, cu galerie mare de poze, detalii, descriere și formular de contact, gata de trimis pe WhatsApp și de indexat în Google.' },
        { h: 'Agenți și echipă', p: 'Prezinți oamenii din agenție, cu poze, roluri și date de contact, ca să câștigi încrederea clientului înainte de primul telefon.' },
        { h: 'Cum lucrăm și recenzii', p: 'O explicație clară a modului în care lucrezi, cu recenzii reale și cifrele care contează: ani de experiență, clienți mulțumiți, proprietăți vândute.' },
        { h: 'Formulare de contact și vizionare', p: 'Formulare simple pe paginile importante, ca vizitatorul să ceară detalii sau o vizionare fără să-ți caute numărul de telefon.' },
      ],
      featuresH: 'Construit ca la carte',
      features: [
        'CMS Webflow pentru anunțuri, agenți și recenzii',
        'Sistem de denumire Client-First: ușor de întreținut de orice developer Webflow',
        'Webflow Variables pentru culori, fonturi și spațieri',
        'Adaptat complet pentru telefon, tabletă și calculator',
        'Structură pregătită pentru SEO: un H1 pe pagină, adrese curate, titluri și descrieri editabile',
      ],
      customH: 'Îl vrei gata pentru agenția ta?',
      customP: 'Adaptăm Kensington la brandul tău, la anunțurile tale și la orașul tău, conectăm domeniul și îl lansăm. Majoritatea agențiilor încep cu pachetul Esențial; pachetul Profesional adaugă identitate vizuală nouă și blog.',
      customItems: ['Logo-ul, culorile și fonturile tale', 'Primele anunțuri importate în CMS', 'Domeniu, formulare și Google configurate', 'Instruire, ca echipa să adauge singură proprietăți'],
      faq: [
        { q: 'Pot cumpăra Kensington și să-l fac singur?', a: 'Da. Kensington este disponibil pe Webflow Marketplace. Dacă preferi, îl personalizăm și îl lansăm noi pentru tine.' },
        { q: 'Pot adăuga proprietăți fără un programator?', a: 'Da. Proprietățile sunt elemente în CMS. Completezi un formular în Webflow, încarci pozele și publici. Pagina proprietății se creează automat.' },
        { q: 'Merge pentru proprietăți din România?', a: 'Da. Textele din demo sunt doar exemple. Prețurile, moneda, adresele și limba se schimbă, inclusiv o versiune completă în română.' },
      ],
      keywords: ['site agenție imobiliară', 'șablon site imobiliare', 'creare site imobiliar', 'site anunțuri imobiliare'],
    },
    kindcare: {
      slug: 'ro/sabloane/sablon-site-clinica-medicala-kindcare',
      title: 'Kindcare | Șablon de site pentru clinici și cabinete medicale (Webflow) · Artcllick',
      description: 'Kindcare este un șablon Webflow modern pentru clinici private și cabinete medicale: specialități, medici, pachete de analize, recenzii, întrebări frecvente și programări online.',
      breadcrumb: 'Kindcare: șablon clinici',
      eyebrow: 'Șablon Webflow · Medical',
      h1: 'Kindcare: șablon de site pentru clinici și cabinete medicale, în Webflow',
      lead: 'Un site cald și de încredere pentru clinici private, centre medicale și cabinete de specialitate. Pacienții îți văd specialitățile, îi cunosc pe medici, compară pachetele de analize și își fac programare în mai puțin de două minute.',
      image: '/projects/kindcare.webp',
      imageAlt: 'Șablonul de site medical Kindcare: un medic și o pacientă, plus un card de programare online',
      demoUrl: 'https://real-estate-81fe95-5988a4-4625864f07071.webflow.io/',
      demoLabel: 'Vezi demo live',
      ctaCustom: 'Vreau site-ul pentru clinica mea',
      forH: 'Pentru cine este',
      forItems: [
        'Clinici private și centre medicale cu mai multe specialități',
        'Cabinete de specialitate: cardiologie, pediatrie, neurologie, oftalmologie',
        'Clinici stomatologice, laboratoare și centre de diagnostic',
        'Clinici de recuperare, kinetoterapie și prevenție',
      ],
      sectionsH: 'Pagini și secțiuni incluse',
      sections: [
        { h: 'Specialități și servicii', p: 'Câte un card pentru fiecare specialitate, de la cardiologie, pediatrie, neurologie și oftalmologie la analize de laborator și controale preventive, cu o explicație scurtă și link.' },
        { h: 'Medici și specialiști', p: 'Profiluri cu poză, specialitate și disponibilitate, ca pacientul să știe la cine ajunge înainte să-și facă programare.' },
        { h: 'Pachete de analize cu prețuri', p: 'Pachete transparente, ușor de comparat. Prețurile clare sunt unul dintre cele mai puternice motive pentru care oamenii aleg o clinică privată.' },
        { h: 'Recenzii și semne de încredere', p: 'Nota medie, recenziile pacienților, asigurătorii acceptați și cifrele importante: ani de activitate, medici, pacienți pe an.' },
        { h: 'Întrebări frecvente și vizita în trei pași', p: 'Răspunsuri clare la întrebările obișnuite și o explicație simplă a drumului de la programare la rezultate.' },
        { h: 'Formular de programare online', p: 'Un formular de programare și un card „următorul loc liber” chiar în prima secțiune, ca vizitatorul să ceară o programare imediat.' },
      ],
      featuresH: 'Construit ca la carte',
      features: [
        'Webflow Variables și componente reutilizabile',
        'Adaptat complet pentru telefon, gândit pentru pacienții care caută de pe mobil',
        'Text ușor de citit și contrast bun, pentru pacienți de toate vârstele',
        'Structură pregătită pentru căutări locale, de tipul „clinică [oraș]”',
        'Pregătit pentru a doua limbă, de exemplu română și engleză',
      ],
      customH: 'Îl vrei gata pentru clinica ta?',
      customP: 'Adaptăm Kindcare la clinica ta: specialitățile, medicii, prețurile reale și modul tău de programare. Configurăm profilul Google Business, ca să apari pe Google Maps, și lansăm site-ul pe domeniul tău.',
      customItems: ['Specialitățile, medicii și pachetele tale', 'Formular de programare legat de emailul sau sistemul tău de programări', 'Profil Google Business și SEO local', 'Versiune în română și engleză, la cerere'],
      faq: [
        { q: 'Pacienții își pot face programări online?', a: 'Da. Șablonul are formular de programare. Îl putem lega de emailul tău sau de aplicația de programări pe care o folosește deja clinica.' },
        { q: 'Se potrivește pentru o clinică stomatologică sau un laborator?', a: 'Da. Specialitățile, pachetele și profilurile medicilor se redenumesc pentru stomatologie, diagnostic, recuperare sau orice alt serviciu medical.' },
        { q: 'Respectă regulile de publicitate medicală?', a: 'Structura e neutră și informativă. Când îl personalizăm, scriem textele fără promisiuni de vindecare, iar tu le verifici după regulile colegiului profesional.' },
      ],
      keywords: ['site clinică medicală', 'creare site cabinet medical', 'șablon site medical', 'site clinică privată'],
    },
    ardenstone: {
      slug: 'ro/sabloane/sablon-site-firma-constructii-ardenstone',
      title: 'Ardenstone | Șablon de site pentru firme de construcții (Webflow) · Artcllick',
      description: 'Ardenstone este un șablon Webflow premium pentru firme de construcții, constructori de case și firme de renovări: servicii, portofoliu înainte/după, proces, recenzii, blog și cerere de ofertă.',
      breadcrumb: 'Ardenstone: șablon construcții',
      eyebrow: 'Șablon Webflow · Construcții',
      h1: 'Ardenstone: șablon de site pentru firme de construcții și constructori de case, în Webflow',
      lead: 'Un site sigur pe el, cu aer de arhitectură, pentru constructorii care vor proiecte mai mari. Lucrările tale cele mai bune deschid pagina, procesul e explicat pas cu pas, iar fiecare pagină se termină cu o cerere de ofertă.',
      image: '/projects/ardenstone.webp',
      imageAlt: 'Șablonul de site pentru construcții Ardenstone: o casă modernă din beton, la apus',
      demoUrl: 'https://real-estate-81fe95-5988a4b4487de2355394.webflow.io/',
      demoLabel: 'Vezi demo live',
      ctaCustom: 'Vreau site-ul pentru firma mea',
      forH: 'Pentru cine este',
      forItems: [
        'Firme de construcții și antreprenori generali',
        'Constructori de case la cheie și firme de proiectare și execuție',
        'Echipe de renovări, extinderi și amenajări interioare',
        'Arhitecți care se ocupă și de execuție',
      ],
      sectionsH: 'Pagini și secțiuni incluse',
      sections: [
        { h: 'Ce construim', p: 'Serviciile tale (case noi, renovări, extinderi, proiectare și execuție), explicate pe înțelesul clientului.' },
        { h: 'Proiecte alese', p: 'Un portofoliu în CMS, cu poze, localitate și ce s-a lucrat la fiecare proiect, care crește odată cu lucrările tale.' },
        { h: 'Înainte și după', p: 'O comparație interactivă care arată transformarea, cea mai convingătoare dovadă pentru clienții de renovări.' },
        { h: 'Cum lucrăm', p: 'Procesul tău pas cu pas, de la prima întâlnire la predarea cheilor, ca clientul să știe ce urmează și când.' },
        { h: 'Recenzii, cifre și garanții', p: 'Ani de experiență, case construite, recenzii și garanția oferită: semnele de încredere pe care le caută proprietarii.' },
        { h: 'Blog și cerere de ofertă', p: 'Articole care răspund la ce caută clienții pe Google, plus un formular de ofertă la finalul paginii.' },
      ],
      featuresH: 'Construit ca la carte',
      features: [
        'CMS Webflow pentru proiecte și articole',
        'Comparație înainte/după și interacțiuni fine în Webflow',
        'Adaptat complet pentru telefon, cu numărul de telefon mereu la un click distanță',
        'Structură pregătită pentru căutări de tipul „firmă construcții [oraș]”',
        'Ușor de tradus în română sau în orice altă limbă',
      ],
      customH: 'Îl vrei gata pentru firma ta?',
      customP: 'Adaptăm Ardenstone la firma ta: serviciile, proiectele și pozele reale, zona în care lucrezi și modul în care faci oferte. Conectăm domeniul, configurăm profilul Google Business și lansăm site-ul.',
      customItems: ['Serviciile și proiectele tale reale', 'Înainte/după pentru cele mai bune renovări', 'Formular de ofertă trimis direct pe emailul tău', 'Profil Google Business și SEO local'],
      faq: [
        { q: 'Pot adăuga singur proiecte noi?', a: 'Da. Proiectele sunt elemente în CMS: adaugi poze, descriere și localitatea, iar pagina proiectului se creează automat.' },
        { q: 'E doar pentru case noi?', a: 'Nu. Merge la fel de bine pentru firme de renovări, extinderi, amenajări interioare sau construcții comerciale. Redenumim serviciile după ce faci tu.' },
        { q: 'Mă ajută să primesc mai multe cereri de ofertă?', a: 'Fiecare pagină se termină cu un îndemn clar și un formular scurt de ofertă. Împreună cu SEO local și profilul Google Business, asta aduce cereri.' },
      ],
      keywords: ['site firmă construcții', 'creare site construcții', 'șablon site construcții', 'site firmă renovări'],
    },
  },
}

export function template(lang: Lang, id: TemplateId): TemplateContent {
  return T[lang][id]
}

/** URL path ("/templates/x/") of a template page */
export const templatePath = (lang: Lang, id: TemplateId) => `/${T[lang][id].slug}/`

/** Finds which template a URL path belongs to */
export function templateFromPath(path: string): { lang: Lang; id: TemplateId } | null {
  const clean = path.replace(/\/+$/, '')
  for (const lang of ['en', 'ro'] as Lang[]) {
    for (const id of TEMPLATE_IDS) {
      if (clean === `/${T[lang][id].slug}`) return { lang, id }
    }
  }
  return null
}
