import type { Article } from './blogTypes'

const PACKAGES = '/ro/#pricing'

export const ARTICLES_A: Article[] = [
  {
    slug: 'cat-costa-un-site-in-romania-2026',
    title: 'Cât costă un site în România în 2026? Prețuri reale și ce primești',
    description: 'Cât costă în 2026 un site de prezentare, un magazin online sau o aplicație web în România: prețuri, costuri ascunse și cum compari ofertele.',
    h1: 'Cât costă un site în România în 2026? Prețuri, ce primești și cum compari ofertele',
    category: 'Prețuri',
    published: '2026-07-15',
    modified: '2026-12-23',
    readMin: 9,
    intro: 'Răspunsul scurt: un site de prezentare făcut profesionist pornește de la câteva sute de euro, un magazin online de la aproximativ o mie, iar o aplicație web la comandă de la câteva mii. Diferența dintre o ofertă de 300 € și una de 3.000 € nu stă în culori, ci în ce e inclus: textele, SEO, viteza, cine deține site-ul și ce se întâmplă după lansare. Mai jos îți arătăm, concret, pe ce dai banii.',
    sections: [
      {
        h2: 'Prețuri orientative în 2026, pe tipuri de site',
        blocks: [
          { p: 'Intervalele de mai jos sunt orientative și reflectă ofertele obișnuite de pe piața din România. Prețul exact depinde de numărul de pagini, de cine scrie textele și de integrări. Cere mereu ofertă scrisă, cu lista de livrabile.' },
          { table: {
            head: ['Tip de proiect', 'Interval orientativ', 'Termen obișnuit'],
            rows: [
              ['Landing page (o singură pagină, pentru reclame)', '250 – 800 €', '2–7 zile'],
              ['Site de prezentare, 4–8 pagini', '450 – 2.500 €', '1–4 săptămâni'],
              ['Site cu identitate vizuală nouă și blog', '1.500 – 4.000 €', '3–6 săptămâni'],
              ['Magazin online (Shopify sau WooCommerce)', '600 – 6.000 €', '2–8 săptămâni'],
              ['Aplicație web la comandă (portal, rezervări, dashboard)', 'de la 3.000 €', '1–4 luni'],
            ],
          } },
          { note: '<strong>Atenție la ofertele foarte mici.</strong> Un site de 150 € e aproape mereu un șablon gratuit, fără texte, fără SEO și fără cineva care să răspundă după lansare. Nu e neapărat rău, dar compară-l cu ce primești la celelalte oferte.' },
        ],
      },
      {
        h2: 'Ce influențează prețul unui site',
        blocks: [
          { ol: [
            '<strong>Designul.</strong> Un design pornit de la o structură gândită pentru domeniul tău e mai ieftin decât unul creat de la zero. Ambele pot arăta profesionist.',
            '<strong>Textele.</strong> Dacă le ai, plătești mai puțin. Dacă trebuie scrise de la zero, cu cuvinte pe care le caută clienții pe Google, e o muncă separată.',
            '<strong>Numărul de pagini.</strong> Fiecare serviciu important merită pagina lui. Pentru SEO, 6 pagini clare bat o pagină lungă.',
            '<strong>Funcționalități.</strong> Programări online, plăți, filtre, integrări cu facturarea sau cu un CRM cresc prețul.',
            '<strong>Platforma.</strong> Webflow, WordPress, Shopify sau cod la comandă (React). Fiecare are alt cost inițial și alt cost lunar.',
            '<strong>Ce se întâmplă după lansare.</strong> Mentenanță, copii de siguranță, modificări mici, rapoarte.',
          ] },
        ],
      },
      {
        h2: 'Costurile pe care nu le vezi în ofertă',
        blocks: [
          { p: 'Pe lângă prețul site-ului, bugetează și costurile anuale:' },
          { ul: [
            '<strong>Domeniul</strong> (.ro sau .com): în jur de 10–20 € pe an.',
            '<strong>Găzduirea</strong>: de la câțiva euro pe lună pentru un site simplu, până la 15–40 €/lună pentru platforme ca Webflow sau Shopify.',
            '<strong>Mentenanța</strong>: actualizări, copii de siguranță și modificări mici, de obicei între 15 și 100 € pe lună.',
            '<strong>Licențe și pluginuri plătite</strong>, mai ales la WordPress și la magazinele online.',
          ] },
          { p: 'O ofertă corectă îți spune aceste costuri înainte să semnezi, nu după.' },
        ],
      },
      {
        h2: 'Freelancer, studio sau agenție: ce alegi?',
        blocks: [
          { table: {
            head: ['', 'Freelancer', 'Studio mic', 'Agenție mare'],
            rows: [
              ['Preț', 'cel mai mic', 'mediu', 'cel mai mare'],
              ['Comunicare', 'direct cu cel care lucrează', 'direct cu cel care lucrează', 'prin account manager'],
              ['Strategie și SEO', 'variază mult', 'de obicei inclus', 'inclus, separat facturat'],
              ['Risc să dispară după lansare', 'mai mare', 'mic, dacă are contract', 'mic'],
            ],
          } },
          { p: 'Pentru o afacere mică sau mijlocie, un studio sau un freelancer cu experiență și contract scris e de obicei cel mai bun raport între preț și calitate.' },
        ],
      },
      {
        h2: 'Ce trebuie să conțină orice ofertă bună',
        blocks: [
          { ul: [
            'Lista exactă a paginilor și a funcționalităților.',
            'Ce nu e inclus (de exemplu textele, pozele, traducerile).',
            'Termenul de livrare, scris.',
            'Prețul final și cum se plătește.',
            'Cine deține domeniul, codul și conturile. Răspunsul corect: tu.',
            'Ce primești după lansare: garanție, mentenanță, instruire.',
            'Ce optimizare pentru Google e inclusă: titluri, descrieri, viteză, sitemap, Search Console.',
          ] },
        ],
      },
      {
        h2: 'Cât costă un site la Artcllick',
        blocks: [
          { p: 'Avem trei pachete cu preț fix, plătit o singură dată:' },
          { table: {
            head: ['Pachet', 'Preț', 'Gata în', 'Pentru cine'],
            rows: [
              ['Esențial', '459 €', '7–10 zile', 'afaceri mici, la început de drum online'],
              ['Profesional', '1.590 €', '3–4 săptămâni', 'afaceri care vor brand nou, blog și programări'],
              ['Premium', 'de la 2.990 €', '6–10 săptămâni', 'branduri noi sau proiecte făcute cap-coadă'],
            ],
          } },
          { p: `Fiecare pachet include optimizare pentru Google, 1–3 luni de mentenanță gratuită, iar site-ul și domeniul sunt pe numele tău. Vezi <a href="${PACKAGES}">ce include fiecare pachet</a> sau citește despre <a href="/ro/servicii/creare-site-de-prezentare/">crearea unui site de prezentare</a>.` },
        ],
      },
    ],
    faq: [
      { q: 'Cât costă un site de prezentare simplu în 2026?', a: 'Un site de prezentare făcut profesionist, de 4–5 pagini, pornește de obicei de la 450–500 €. La Artcllick, pachetul Esențial costă 459 € și e gata în 7–10 zile.' },
      { q: 'Merită un site făcut cu Wix sau alt constructor gratuit?', a: 'Pentru un test sau un proiect personal, da. Pentru o afacere care vrea clienți din Google, de obicei nu: plătești abonament lunar pe termen nelimitat, controlul asupra SEO e limitat și site-ul nu îți aparține cu adevărat.' },
      { q: 'Cât costă mentenanța unui site pe lună?', a: 'Între 15 și 100 € pe lună, în funcție de ce include: actualizări, copii de siguranță, modificări mici, rapoarte. La Artcllick, mentenanța pornește de la 16 € pe lună, după perioada gratuită.' },
      { q: 'Plătesc o dată sau lunar?', a: 'Site-ul îl plătești de obicei o singură dată. Lunar rămân doar găzduirea, domeniul (anual) și, dacă vrei, mentenanța.' },
    ],
    related: ['wordpress-sau-site-custom-2026', 'seo-pentru-imm-uri-romania', 'google-business-profile-ghid-2026'],
  },

  {
    slug: 'seo-pentru-imm-uri-romania',
    title: 'SEO pentru IMM-uri în 2026: ghid practic ca să apari în Google',
    description: 'Ghid SEO 2026 pentru firme mici din România: cuvinte cheie locale, Google Business Profile, optimizarea paginilor, viteză și AI Overviews.',
    h1: 'SEO pentru IMM-uri în 2026: cum apari în Google fără buget de agenție',
    category: 'SEO',
    published: '2026-07-15',
    modified: '2026-12-23',
    readMin: 10,
    intro: 'În România, Google are în jur de 97% din căutări. Când cineva caută „instalator Cluj” sau „contabil Timișoara”, e deja gata să cumpere. Ghidul de mai jos îți arată ce funcționează în 2026 pentru o firmă mică: ce faci tu, ce faci cu site-ul și ce s-a schimbat odată cu răspunsurile generate de AI în Google.',
    sections: [
      {
        h2: 'Ce s-a schimbat în 2026: AI Overviews și căutările fără click',
        blocks: [
          { p: 'Pentru multe întrebări, Google afișează acum un rezumat generat de AI deasupra rezultatelor. Studiile din 2026 arată că acest rezumat reduce semnificativ click-urile spre site-uri pentru întrebările informative.' },
          { p: 'Vestea bună pentru o afacere locală: rezumatele apar mult mai rar la căutările de tip „vreau să cumpăr” (de exemplu „firmă construcții case Brașov preț”) decât la întrebările generale. Exact căutările care aduc clienți sunt cele mai puțin afectate.' },
          { note: '<strong>Ce înseamnă pentru tine:</strong> pune accent pe paginile de servicii, pe profilul Google Business și pe căutările locale, nu pe articole generale de tipul „ce este un site”.' },
        ],
      },
      {
        h2: 'Pasul 1: alege cuvintele cheie cu intenție clară',
        blocks: [
          { p: 'Nu încerca să apari pentru „construcții” sau „avocat”. Țintește combinații specifice, cu serviciul și orașul:' },
          { table: {
            head: ['Căutare', 'Concurență', 'Șanse pentru o firmă mică'],
            rows: [
              ['instalator', 'foarte mare', 'mici'],
              ['instalator Cluj', 'mare', 'medii'],
              ['instalator urgențe Cluj Mănăștur', 'mică', 'bune'],
              ['cât costă înlocuirea unei centrale Cluj', 'mică', 'foarte bune'],
            ],
          } },
          { p: 'Ca să afli ce caută clienții, folosește Google Keyword Planner (gratuit, cu un cont Google Ads), sugestiile din bara de căutare Google și secțiunea „Oamenii întreabă și”.' },
        ],
      },
      {
        h2: 'Pasul 2: profilul Google Business',
        blocks: [
          { p: 'Pentru o afacere locală, profilul de pe Google Maps contează adesea mai mult decât site-ul. Cel mai recent studiu Whitespark (2026) pune categoria principală pe primul loc între factorii pentru harta Google.' },
          { ul: [
            'Alege cea mai specifică <strong>categorie principală</strong> și adaugă categorii secundare relevante.',
            'Completează programul exact. A fi deschis în momentul căutării contează.',
            'Adaugă poze reale, servicii și o descriere clară.',
            'Cere recenzii constant și răspunde la toate.',
          ] },
          { p: 'Am scris un ghid separat, pas cu pas: <a href="/blog/google-business-profile-ghid-2026.html">cum apari pe Google Maps în 2026</a>.' },
        ],
      },
      {
        h2: 'Pasul 3: o pagină pentru fiecare serviciu',
        blocks: [
          { p: 'Fiecare serviciu important are nevoie de pagina lui, cu un singur scop. Pe fiecare pagină:' },
          { ul: [
            '<strong>Titlu pentru Google</strong> sub 60 de caractere, cu serviciul și orașul: „Renovări apartamente Cluj | Nume firmă”.',
            '<strong>Descriere</strong> de 140–160 de caractere, cu beneficiul principal.',
            '<strong>Un singur H1</strong>, apoi subtitluri H2 și H3 logice.',
            '<strong>Prețuri sau intervale de preț.</strong> Oamenii le caută, iar paginile cu prețuri convertesc mai bine.',
            '<strong>Întrebări frecvente</strong> reale, cu răspunsuri scurte.',
            '<strong>Poze reale</strong>, comprimate, cu text alternativ descriptiv.',
          ] },
        ],
      },
      {
        h2: 'Pasul 4: viteza și partea tehnică',
        blocks: [
          { ul: [
            'Verifică site-ul gratuit pe <a href="https://pagespeed.web.dev/" rel="noopener" target="_blank">PageSpeed Insights</a>, pe mobil.',
            'Folosește imagini WebP sau AVIF și încărcare întârziată pentru pozele de mai jos în pagină.',
            'Evită pluginurile și scripturile de care nu ai nevoie.',
            'Adaugă site-ul în <strong>Google Search Console</strong> și trimite sitemap-ul.',
            'Pune date structurate (Schema.org) pentru firmă, servicii și întrebări frecvente.',
          ] },
        ],
      },
      {
        h2: 'Pasul 5: conținut care răspunde la întrebări reale',
        blocks: [
          { p: 'Scrie despre ce te întreabă clienții la telefon: cât costă, cât durează, ce trebuie pregătit, ce greșeli să evite. Un articol bun răspunde clar în primele rânduri și apoi intră în detalii, exact formatul pe care îl preferă și Google, și asistenții AI.' },
          { p: 'Google spune explicit că nu există trucuri speciale pentru a apărea în rezumatele AI: aceleași reguli de SEO bun se aplică. Am detaliat în <a href="/blog/cum-apari-in-chatgpt-si-ai-overviews-2026.html">cum apari în ChatGPT și în AI Overviews</a>.' },
        ],
      },
      {
        h2: 'Cât durează până vezi rezultate',
        blocks: [
          { p: 'Pentru căutări locale cu concurență mică, primele rezultate apar adesea în 4–8 săptămâni de la indexare. Pentru căutări competitive, 3–6 luni de muncă constantă. Avantajul SEO față de reclame: nu se oprește când oprești bugetul.' },
          { p: `Vrei să ne ocupăm noi? Vezi <a href="/ro/servicii/optimizare-seo-google/">serviciul de optimizare SEO și Google Business</a> sau <a href="${PACKAGES}">pachetele de site cu SEO inclus</a>.` },
        ],
      },
    ],
    faq: [
      { q: 'Pot face SEO singur pentru afacerea mea?', a: 'Da, partea de bază: profilul Google Business, recenzii, titluri și descrieri bune pe paginile site-ului. Partea tehnică (viteză, date structurate, indexare) e mai ușor de făcut cu ajutor.' },
      { q: 'Cât costă SEO pentru o firmă mică?', a: 'La Artcllick, un audit și o optimizare inițială pornesc de la 149 €. Un abonament lunar depinde de cât conținut și câte rapoarte primești. Cere mereu lista exactă a lucrărilor lunare, nu doar un preț.' },
      { q: 'Contează recenziile pentru SEO?', a: 'Da. Numărul, nota și cât de recente sunt recenziile Google sunt printre cei mai importanți factori pentru apariția pe hartă, și influențează direct decizia clientului.' },
    ],
    sources: [
      { label: 'Statcounter: cota motoarelor de căutare în România, 2026', url: 'https://gs.statcounter.com/search-engine-market-share/all/romania' },
      { label: 'Ahrefs: AI Overviews reduc click-urile cu 58% (2026)', url: 'https://ahrefs.com/blog/ai-overviews-reduce-clicks-update/' },
      { label: 'Search Engine Land: studiul Seer despre CTR și AI Overviews (2026)', url: 'https://searchengineland.com/google-ai-overviews-ctr-recovery-study-475566' },
      { label: 'Whitespark: Local Search Ranking Factors 2026', url: 'https://whitespark.ca/local-search-ranking-factors/' },
      { label: 'Google Search Central: funcțiile AI și site-ul tău', url: 'https://developers.google.com/search/docs/appearance/ai-features' },
    ],
    related: ['google-business-profile-ghid-2026', 'cum-apari-in-chatgpt-si-ai-overviews-2026', 'cat-costa-un-site-in-romania-2026'],
  },

  {
    slug: 'wordpress-sau-site-custom-2026',
    title: 'WordPress, Webflow sau site custom în 2026? Ce alegi',
    description: 'Comparație actualizată pentru 2026 între WordPress, Webflow și site-uri custom (React): cost, viteză, securitate, SEO și cât de ușor le editezi singur.',
    h1: 'WordPress, Webflow sau site custom în 2026: ce alegi pentru afacerea ta',
    category: 'Comparație',
    published: '2026-07-15',
    modified: '2026-12-23',
    readMin: 8,
    intro: 'Nu există o platformă „cea mai bună”. Există platforma potrivită pentru ce vrei să faci, cât timp ai să te ocupi de site și cât buget ai pentru întreținere. Îți arătăm diferențele reale în 2026, fără limbaj tehnic.',
    sections: [
      {
        h2: 'Pe scurt: ce sunt cele trei variante',
        blocks: [
          { ul: [
            '<strong>WordPress</strong>: cel mai răspândit sistem de site-uri din lume. Îl instalezi pe o găzduire, alegi o temă și adaugi pluginuri.',
            '<strong>Webflow</strong>: platformă vizuală, găzduită de Webflow. Design la comandă, editare simplă, fără pluginuri de actualizat.',
            '<strong>Site custom</strong> (React, Next.js sau similar): cod scris pentru proiectul tău. Control total, potrivit când ai nevoie de funcții speciale.',
          ] },
          { p: 'WordPress rămâne lider, dar pentru prima dată în istoria lui își pierde cota de piață în 2026, pe măsură ce platforme ca Shopify și Wix cresc.' },
        ],
      },
      {
        h2: 'Comparație directă',
        blocks: [
          { table: {
            head: ['Criteriu', 'WordPress', 'Webflow', 'Custom (React)'],
            rows: [
              ['Cost inițial', 'mic – mediu', 'mediu', 'mediu – mare'],
              ['Cost lunar', 'găzduire + pluginuri', 'abonament Webflow', 'găzduire, adesea mică'],
              ['Viteză', 'depinde de temă și pluginuri', 'bună din start', 'foarte bună'],
              ['Securitate', 'necesită actualizări constante', 'gestionată de Webflow', 'foarte bună, suprafață mică de atac'],
              ['Editare de către tine', 'ușoară', 'foarte ușoară', 'prin panou dedicat sau prin noi'],
              ['Funcții speciale', 'prin pluginuri', 'limitate', 'nelimitate'],
              ['SEO', 'bun, cu pluginuri', 'bun, integrat', 'foarte bun, totul controlat'],
            ],
          } },
        ],
      },
      {
        h2: 'Când alegi WordPress',
        blocks: [
          { ul: [
            'Ai deja un site WordPress și vrei doar o reîmprospătare.',
            'Vrei un blog mare, cu mulți autori.',
            'Ai pe cineva care să facă actualizările lunar.',
          ] },
          { note: '<strong>Atenție la securitate:</strong> numărul de vulnerabilități descoperite în pluginuri WordPress a crescut puternic în 2025. Un WordPress neactualizat e una dintre cele mai frecvente căi prin care sunt sparte site-urile firmelor mici.' },
        ],
      },
      {
        h2: 'Când alegi Webflow',
        blocks: [
          { ul: [
            'Vrei un site de prezentare frumos și rapid, pe care să-l editezi singur.',
            'Nu vrei să te ocupi de actualizări de pluginuri și de securitate.',
            'Ai nevoie de un blog sau de o listă de proiecte (CMS), dar nu de funcții complicate.',
          ] },
          { p: 'Șabloanele noastre pentru <a href="/ro/sabloane/sablon-site-clinica-medicala-kindcare/">clinici</a>, <a href="/ro/sabloane/sablon-site-firma-constructii-ardenstone/">firme de construcții</a> și <a href="/ro/sabloane/sablon-site-agentie-imobiliara-kensington/">agenții imobiliare</a> sunt făcute în Webflow.' },
        ],
      },
      {
        h2: 'Când alegi un site custom',
        blocks: [
          { ul: [
            'Ai nevoie de funcții care nu există gata făcute: rezervări complexe, portal pentru clienți, calculatoare de preț, integrări cu alte sisteme.',
            'Viteza maximă și controlul total asupra SEO sunt prioritare.',
            'Proiectul va crește și vrei să nu fii limitat de o platformă.',
          ] },
        ],
      },
      {
        h2: 'Ghid rapid de decizie',
        blocks: [
          { table: {
            head: ['Situația ta', 'Recomandare'],
            rows: [
              ['Firmă mică, vreau site rapid și ușor de editat', 'Webflow'],
              ['Am deja WordPress și cineva care îl întreține', 'WordPress'],
              ['Vreau magazin online', 'Shopify sau WooCommerce'],
              ['Am nevoie de funcții la comandă', 'Custom (React, Next.js)'],
            ],
          } },
          { p: 'Nu știi ce ți se potrivește? <a href="/ro/#pricing">Vezi pachetele</a> sau cere-ne o recomandare gratuită.' },
        ],
      },
    ],
    faq: [
      { q: 'Webflow e mai bun decât WordPress pentru SEO?', a: 'Nu neapărat. Ambele pot avea SEO foarte bun. Webflow are mai puține riscuri tehnice din start, WordPress are nevoie de pluginuri și de întreținere ca să rămână rapid și sigur.' },
      { q: 'Pot muta un site de pe WordPress pe Webflow?', a: 'Da. Paginile și articolele se mută, iar adresele vechi se redirecționează spre cele noi, ca să nu pierzi pozițiile din Google.' },
      { q: 'Ce platformă e cea mai ieftină pe termen lung?', a: 'Depinde de cât de des modifici site-ul și de cine face întreținerea. Un WordPress ieftin la început poate deveni scump din cauza pluginurilor și a reparațiilor.' },
    ],
    sources: [
      { label: 'Search Engine Journal: scăderea cotei WordPress în 2026', url: 'https://searchenginejournal.com/wordpress-market-share-in-decline/576042/' },
      { label: 'Colorlib: statistici CMS 2026 (date W3Techs și Patchstack)', url: 'https://colorlib.com/wp/cms-market-share/' },
    ],
    related: ['cat-costa-un-site-in-romania-2026', 'seo-pentru-imm-uri-romania'],
  },
]
