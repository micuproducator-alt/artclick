# SEO pentru șabloanele Kindcare și Ardenstone

Ce am verificat pe 23 decembrie 2026, direct pe paginile publicate:

| | Kindcare | Ardenstone |
|---|---|---|
| Titlu (`<title>`) | „Kindcare - Webflow HTML website template” | „Ardenstone - Webflow HTML website template” |
| Meta description | există, descrie șablonul | există, descrie șablonul |
| H1 | unul singur, corect | unul singur, corect |
| Imagini fără `alt` | 1 din 9 | **32 din 56** |
| Date structurate (JSON-LD) | lipsesc | lipsesc |
| Limbă | `en` | `en` |
| Indexare | **blocată**: subdomeniul `.webflow.io` nu permite roboții | **blocată**, la fel |

**Cel mai important lucru:** cât timp șabloanele stau doar pe `*.webflow.io`, Google nu le indexează. Webflow blochează intenționat subdomeniile de test. Ca să apară în căutări, ai două variante, care merg și împreună:

1. **Publici șablonul pe Webflow Marketplace.** Pagina din Marketplace se indexează, iar oamenii caută „clinic webflow template” sau „construction website template” direct acolo și pe Google.
2. **Pui fiecare demo pe un domeniu propriu sau un subdomeniu al tău**, de exemplu `kindcare.artcllick.ro` și `ardenstone.artcllick.ro`. Apoi, în Webflow: Site settings → SEO → *Indexing* activat doar pentru domeniul propriu.

Pe Artcllick am adăugat deja ambele proiecte, cu texte în engleză și română (vezi `src/i18n/en.ts` și `ro.ts`).

---

## Kindcare: clinici și cabinete medicale

### Cuvinte cheie țintă

- **EN:** clinic website template, medical practice website, healthcare webflow template, doctor website template, private clinic website, medical appointment website
- **RO:** site clinică medicală, creare site cabinet medical, site pentru clinică privată, șablon site medical, site cu programări online medic

### Setări de pagină în Webflow (Page settings → SEO și Open Graph)

**Versiunea în engleză**
- Title: `Kindcare | Clinic & Medical Practice Website Template for Webflow`
- Meta description: `Modern Webflow template for private clinics and medical practices: specialties, doctor profiles, check-up packages, FAQ and online appointment booking. Fast, responsive and SEO-ready.`
- OG title: `Kindcare — Clinic Website Template`
- OG description: `Specialties, doctors, packages and online appointments in one modern, responsive Webflow template.`

**Versiunea în română** (dacă activezi Webflow Localization cu `/ro`)
- Title: `Kindcare | Șablon de site pentru clinici și cabinete medicale`
- Meta description: `Șablon Webflow modern pentru clinici private și cabinete medicale: specialități, medici, pachete de analize, întrebări frecvente și programări online. Rapid, adaptat pentru telefon și pregătit pentru SEO.`

### Texte alternative (alt) pentru imagini

Folosește descrieri reale, nu cuvinte cheie înghesuite:
- Imaginea din hero: `Doctor discussing results with a patient in a bright clinic waiting area` / `Medic care discută rezultatele cu o pacientă în sala de așteptare`
- Pozele medicilor: `Dr. [Nume], [specialitatea]`
- Iconițe decorative: alt gol (`alt=""`), ca să fie ignorate de cititoarele de ecran

### Date structurate (Page settings → Custom code → Before `</head>`)

Înlocuiește valorile dintre paranteze drepte când clientul își pune datele reale.

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "MedicalClinic",
  "name": "[Numele clinicii]",
  "url": "[https://www.domeniu-clinica.ro/]",
  "image": "[URL imagine principală]",
  "telephone": "[+40 ...]",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "[Strada, nr.]",
    "addressLocality": "[Oraș]",
    "addressCountry": "RO"
  },
  "openingHours": "Mo-Fr 08:00-20:00",
  "medicalSpecialty": ["Cardiovascular", "Pediatric", "Neurologic"],
  "availableService": [
    { "@type": "MedicalProcedure", "name": "[Consultație cardiologie]" }
  ]
}
</script>
```

Pentru secțiunea de întrebări frecvente, adaugă și un bloc `FAQPage` cu întrebările exact cum apar pe pagină.

---

## Ardenstone: firme de construcții și renovări

### Cuvinte cheie țintă

- **EN:** construction company website template, home builder website, renovation company website, contractor webflow template, design and build website
- **RO:** site firmă de construcții, creare site construcții, site pentru constructori, site firmă renovări, șablon site construcții case

### Setări de pagină în Webflow

**Versiunea în engleză**
- Title: `Ardenstone | Construction & Home Builder Website Template for Webflow`
- Meta description: `Premium Webflow template for construction companies, home builders and renovation firms: services, project portfolio with before/after, build process, reviews, journal and quote requests.`
- OG title: `Ardenstone — Construction Company Website Template`
- OG description: `Projects, services, process and quote requests in a premium, responsive Webflow template for builders.`

**Versiunea în română**
- Title: `Ardenstone | Șablon de site pentru firme de construcții și renovări`
- Meta description: `Șablon Webflow premium pentru firme de construcții, constructori de case și echipe de renovări: servicii, portofoliu înainte/după, proces de lucru, recenzii, blog și cerere de ofertă.`

### Texte alternative: aici e cea mai mare problemă

32 de imagini nu au `alt`. În Webflow le completezi din panoul imaginii (Settings → Alt text) sau, pentru cele din CMS, din câmpul de alt al colecției. Exemple:
- `Modern concrete family home with floor-to-ceiling windows at dusk` / `Casă modernă din beton cu ferestre mari, la apus`
- Before/after: `Kitchen before renovation` și `Kitchen after renovation, with oak cabinets` / `Bucătărie înainte de renovare`, `Bucătărie după renovare, cu dulapuri din stejar`
- Logo-uri și elemente decorative: `alt=""`

### Date structurate

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "GeneralContractor",
  "name": "[Numele firmei]",
  "url": "[https://www.domeniu-firma.ro/]",
  "image": "[URL imagine principală]",
  "telephone": "[+40 ...]",
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "[Oraș]",
    "addressCountry": "RO"
  },
  "areaServed": "[Județul / zona]",
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Servicii",
    "itemListElement": [
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Construcție case la cheie" } },
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Renovări și extinderi" } }
    ]
  }
}
</script>
```

Ratingul (`aggregateRating`) pune-l doar când are recenzii reale, verificabile. Cifrele demonstrative din șablon („4.9 · 250 reviews”) nu se pun în schema.

---

## Pentru ambele, înainte de publicare

- [ ] Webflow → Site settings → SEO: indexare activată doar pe domeniul propriu.
- [ ] Sitemap automat activat (Site settings → SEO → Auto-generate sitemap).
- [ ] Imagini încărcate în format WebP, cu „Lazy load” pe cele de sub prima secțiune.
- [ ] Un singur H1 pe pagină (e deja corect).
- [ ] Pentru clienți din România: Webflow Localization cu limba română la `/ro`, ca să ai `hreflang` automat.
- [ ] Linkurile `#about`, `#team` etc. din meniu sunt bune pentru o pagină; pentru SEO mai puternic, fiecare serviciu important merită pagina lui (de exemplu „Cardiologie”, „Renovări bucătării”).
