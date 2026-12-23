# Artcllick: două limbi, pachete și SEO

## Cum funcționează limbile

| Adresă | Limbă | Fișier generat la build |
|---|---|---|
| `https://www.artcllick.ro/` | engleză | `dist/index.html` |
| `https://www.artcllick.ro/ro/` | română | `dist/ro/index.html` |

- Ambele pagini sunt randate complet la build (`npm run build`), deci Google vede textul direct.
- Fiecare are titlu, descriere, `canonical`, `hreflang` (en, ro, x-default), Open Graph și date structurate proprii (`src/seo.ts`).
- `public/sitemap.xml` conține ambele adrese, legate între ele.

## Redirect după țară (vercel.json)

- Un vizitator cu IP din România care intră pe `/` e trimis la `/ro/` (redirect temporar 307), folosind headerul `x-vercel-ip-country` pe care îl pune Vercel.
- Redirectul **nu** se aplică dacă:
  - vizitatorul a ales deja o limbă din butonul RO / EN (se salvează cookie-ul `lang` pentru un an);
  - e un robot (Google, Bing, Lighthouse, previzualizări Facebook / WhatsApp), ca fiecare versiune să fie indexată cum trebuie.
- Cine intră direct pe `/ro/` din afara României rămâne pe `/ro/`. Nu forțăm limba după IP.

Testează după deploy: deschide site-ul de pe un IP din România (normal), apoi dintr-o fereastră privată cu VPN din altă țară.

## Unde schimbi textele și prețurile

- Engleză: `src/i18n/en.ts`
- Română: `src/i18n/ro.ts`
- Pachetele sunt în obiectul `pkg`, întrebările frecvente în `faq`, titlul și descrierea pentru Google în `meta`.
- Prețurile sunt în euro în ambele limbi. Le-am convertit din pachetele Pe Bune la aproximativ 5 lei = 1 €:
  - Esențial: 459 €
  - Profesional: 1.590 €
  - Premium: de la 2.990 €
  - Prezență Online Plus: de la 299 €/lună
  - mentenanță: de la 16 € și 20 €/lună
  - găzduire: aproximativ 15–25 €/lună

  Dacă schimbi un preț, schimbă-l în ambele fișiere. Datele structurate se actualizează singure la build.

## Ce s-a mai schimbat

- Secțiuni noi: **Prețuri** (`Packages.tsx`, cu efect de înclinare și spotlight la mouse) și **Întrebări frecvente** (`FAQ.tsx`, acordeon animat). Ambele respectă „reduce motion”.
- Butoanele de pe pachete deschid formularul de ofertă cu pachetul deja ales. Pachetul și limba paginii ajung în emailul tău.
- Emailul de confirmare către client e în limba paginii de pe care a scris.
- Datele din formular sunt „escapate” înainte să intre în email, ca nimeni să nu poată injecta HTML.
- Culoarea `ink-faint` e mai deschisă (#7486AE), ca textele mici să se citească. Contrastul e acum minimum 5:1.
- Proiecte noi: Kindcare și Ardenstone. Vezi `SEO-TEMPLATES-KINDCARE-ARDENSTONE.md`.

## De rămas pentru tine

- Paginile `privacy-policy.html` și `terms-and-conditions.html` sunt doar în engleză. Pentru clienții din România e bine să existe și o variantă în română.
- Blogul din `public/blog/` (în română) e în continuare redirecționat către prima pagină în `vercel.json`. Dacă vrei să-l activezi pentru SEO în România, scoate regula `/blog/:path*`.

## Pagini pentru șabloane (indexabile în Google)

Fiecare șablon Webflow are acum pagina lui pe artcllick.ro, în ambele limbi:

| Șablon | Engleză | Română |
|---|---|---|
| Kensington (imobiliare) | `/templates/kensington-real-estate-website-template/` | `/ro/sabloane/sablon-site-agentie-imobiliara-kensington/` |
| Kindcare (clinici) | `/templates/kindcare-clinic-website-template/` | `/ro/sabloane/sablon-site-clinica-medicala-kindcare/` |
| Ardenstone (construcții) | `/templates/ardenstone-construction-website-template/` | `/ro/sabloane/sablon-site-firma-constructii-ardenstone/` |

- Textele sunt în `src/i18n/templates.ts`. Fiecare pagină are titlu, descriere, `hreflang`, breadcrumb și întrebări frecvente în datele structurate.
- Sunt legate de pe cardurile de proiecte și din footer, pe toate paginile, ca Google să le găsească.
- `sitemap.xml` se generează automat la build, cu toate cele 8 adrese.
- Ca să adaugi un șablon nou: adaugi un obiect în `templates.ts` (en și ro), poza în `public/projects/` și id-ul în `TEMPLATE_IDS`.
- După deploy: trimite sitemap-ul în Google Search Console (`https://www.artcllick.ro/sitemap.xml`) și cere indexarea pentru paginile noi.
