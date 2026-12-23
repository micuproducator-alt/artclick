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
