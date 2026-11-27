// Spørsmålsbank – Militær brovakt og fartøyskontroll (MBF)
// type 'mc' = flervalg (o = alternativer, c = indeks til riktig svar, eller liste hvis flere godtas)
// type 'tx' = tekstoppgave (a = fasit, kw = nøkkelord; "a|b" = alternativer, "=ord" = helt ord)
// sup: true = ikke besvart i øvingsarket, svaret er lagt til (sjekk mot PP)

const TOPICS = {
  krefter:  { name: 'Krefter og skipperskjønn',        w: 'Tema 1 · 22–47/110' },
  rorprop:  { name: 'Ror og propell',                  w: 'Tema 1 · 22–47/110' },
  grunt:    { name: 'Gruntvann, squat og interaksjon', w: 'Tema 1 · 22–47/110' },
  pivot:    { name: 'Pivotpunkt',                      w: 'Tema 1 · 22–47/110' },
  vts:      { name: 'Regelverk: VTS, brovakt, SHK',    w: 'Tema 2 · 5–11/110' },
  ankring:  { name: 'Ankring',                         w: 'Tema 3 · 7–18/110' },
  fort:     { name: 'Fortøyning',                      w: 'Tema 4 · 6–12/110' },
  sjovei:   { name: 'Sjøveisreglene',                  w: 'Tema 5 · 11–13/110' },
  iala:     { name: 'IALA-merkesystem',                w: 'Tema 6 · 3–5/110' },
  tidevann: { name: 'Tidevann',                        w: 'Tema 7 · 2–4/110' },
  smcp:     { name: 'SMCP',                            w: 'Går igjen i flere tema' },
  sar:      { name: 'Søk og redning (SAR)',            w: 'Eldre eksamener 2019–2023' },
  los:      { name: 'Los og farledsbevis',             w: 'Eldre eksamener 2022–2023' },
  vaer:     { name: 'Hardt vær og ytre påvirkninger',  w: 'Eldre eksamener 2020–2023' },
};

const Q = [];
const add = o => (Q.push(o), o);
const mc = (t, q, o, c, ex, x = {}) => add({ type: 'mc', t, q, o, c, ex, ...x });
const tx = (t, q, a, kw, x = {}) => add({ type: 'tx', t, q, a, kw, ...x });

/* ───────────── KREFTER OG SKIPPERSKJØNN ───────────── */

tx('krefter', 'Hvordan kan håndtering av skip forklares?',
  'Å utnytte krefter under kontroll for å overvinne krefter som ikke er under kontroll.',
  ['utnytte|bruke|benytte', 'overvinne|motvirke|kompensere', 'ikke under kontroll|ikke er under kontroll|ukontroll|ytre krefter']);

tx('krefter', 'Hvilke krefter har du under DIREKTE kontroll når du manøvrerer et fartøy?',
  'Fremdriftsmaskineri, propeller, ror, anker, fortøyninger, taubåter og thrustere.',
  ['maskineri|maskin|fremdrift', 'propell', '=ror|=roret|rorkraft', 'anker', 'fortøyning|trosse', 'taubåt|slepebåt|tug', 'thruster']);

tx('krefter', 'Hvilke krefter har du under INDIREKTE kontroll når du manøvrerer et fartøy?',
  'Skipets treghetskrefter og -momenter.\nHydrodynamiske faktorer: squat, bank-/kanaleffekt og interaksjon med andre fartøy.',
  ['treghet', 'squat', 'bank|kanal', 'interaksjon|andre fartøy']);

tx('krefter', 'Hvilke krefter har du IKKE kontroll over når du manøvrerer et fartøy?',
  'Vind, strøm og bølger.',
  ['vind', 'strøm', 'bølge|=sjø']);

tx('krefter', 'List opp de seks frihetsgradene til et fartøy på både norsk og engelsk.',
  'Jaging – surge\nSvaiing – sway\nHiving – heave\nRulling – roll\nStamp – pitch\nGiring – yaw',
  ['jaging', 'surge', 'svaiing|svai', 'sway', 'hiving', 'heave', 'rulling', '=roll', 'stamp', 'pitch', 'giring', 'yaw'],
  { ansImg: 'frihet' });

tx('krefter', 'Hvilke elementer inngår i det som omtales som skipperskjønn?',
  '• Visuell observasjon\n• Instrumentell observasjon\n• Kjenne manøveregenskapene\n• Kjenne/anslå ytre krefter\n• Kjenne lokale forhold\nSamt: OODA-loopen – at man faktisk handler.',
  ['visuell', 'instrument', 'manøveregenskap|manøvreringsegenskap|manøvrerings', 'ytre krefter', 'lokale forhold|lokalkunnskap|lokal']);

tx('krefter', 'Forklar manøvrering av et skip med utgangspunkt i OODA-loopen og skipperskjønn.',
  'Skipshåndtering handler i praksis om å observere, orientere/estimere, bestemme (decide) og deretter handle (act).\nMan skaffer seg oversikt over hele situasjonen, vurderer ulike fremgangsmåter, bestemmer seg for hva som er best og utfører det – og så starter loopen på nytt.\n\nSkipperskjønnet gir grunnlaget:\n1. Visuell observasjon\n2. Instrumentell observasjon\n3. Kjenne manøveregenskaper\n4. Kjenne/anslå ytre krefter\n5. Kjenne lokale forhold',
  ['observe|observ', 'orient|estimer', 'decide|bestem|beslut', '=act|handle|utføre', 'ytre krefter|manøveregenskap|lokale forhold'],
  { ansImg: 'ooda' });

tx('krefter', 'Hva må til for å utvikle et godt skipperskjønn?',
  'Mye øvelse og erfaring på det aktuelle fartøyet. Manøverdiagram er et nyttig hjelpemiddel. Skipperskjønn bygges opp over tid etter hvert som man får flere erfaringer.',
  ['øvelse|øving|trening|praksis', 'erfaring', 'manøverdiagram', 'aktuelle fartøy|samme fartøy|over tid|tid']);

mc('krefter', 'Hvilken av disse kreftene har du under DIREKTE kontroll?',
  ['Thrustere', 'Squat', 'Vind', 'Interaksjon med andre fartøy'], 0,
  'Direkte kontroll: maskineri, propell, ror, anker, fortøyninger, taubåter og thrustere.');
mc('krefter', 'Squat og bank-/kanaleffekt er krefter du har …',
  ['Indirekte kontroll over', 'Direkte kontroll over', 'Ingen kontroll over', 'Kun kontroll over ved hjelp av taubåt'], 0,
  'Hydrodynamiske faktorer (squat, bank-/kanaleffekt, interaksjon) og skipets treghet er under indirekte kontroll – du påvirker dem f.eks. gjennom fart og avstand.');
mc('krefter', 'Vind, strøm og bølger er krefter du har …',
  ['Ingen kontroll over', 'Indirekte kontroll over', 'Direkte kontroll over', 'Kontroll over kun ved lav fart'], 0,
  'Vind, strøm og bølger kontrollerer du ikke – de må overvinnes med kreftene du kontrollerer.');
mc('krefter', 'Hvilken kategori hører skipets treghetskrefter til?',
  ['Indirekte kontroll', 'Direkte kontroll', 'Ingen kontroll', 'Ytre krefter'], 0,
  'Treghetskrefter og -momenter er under indirekte kontroll, sammen med squat, bank-/kanaleffekt og interaksjon.');
mc('krefter', 'Hva heter frihetsgraden «giring» på engelsk?',
  ['Yaw', 'Roll', 'Pitch', 'Sway'], 0,
  'Giring = yaw (dreining rundt den vertikale aksen).', { ansImg: 'frihet' });
mc('krefter', 'Hva heter frihetsgraden «jaging» på engelsk?',
  ['Surge', 'Sway', 'Heave', 'Yaw'], 0,
  'Jaging = surge (bevegelse langskips, forover/akterover).', { ansImg: 'frihet' });
mc('krefter', 'Hva er «heave» på norsk?',
  ['Hiving', 'Stamp', 'Svaiing', 'Rulling'], 0,
  'Heave = hiving (bevegelse opp og ned).', { ansImg: 'frihet' });
mc('krefter', 'Hva er «pitch» på norsk?',
  ['Stamp', 'Rulling', 'Giring', 'Jaging'], 0,
  'Pitch = stamp (rotasjon rundt tverrskipsaksen – baugen opp og ned).', { ansImg: 'frihet' });
mc('krefter', 'Hva er «sway» på norsk?',
  ['Svaiing', 'Hiving', 'Giring', 'Jaging'], 0,
  'Sway = svaiing (bevegelse sideveis/tverrskips).', { ansImg: 'frihet' });
mc('krefter', 'Hva er «roll» på norsk?',
  ['Rulling', 'Stamp', 'Svaiing', 'Giring'], 0,
  'Roll = rulling (rotasjon rundt langskipsaksen).', { ansImg: 'frihet' });
mc('krefter', 'Hvor mange frihetsgrader har et fartøy?',
  ['6', '3', '4', '8'], 0,
  'Tre translasjoner (jaging, svaiing, hiving) og tre rotasjoner (rulling, stamp, giring).', { ansImg: 'frihet' });
mc('krefter', 'Hva står OODA for?',
  ['Observe – Orient – Decide – Act', 'Observe – Operate – Direct – Assess', 'Orient – Observe – Decide – Adjust', 'Order – Observe – Do – Analyse'], 0,
  'OODA-loopen: observere, orientere/estimere, bestemme og handle – og så starte på nytt.', { ansImg: 'ooda' });
mc('krefter', 'Hvilket av disse er IKKE et av elementene i skipperskjønn?',
  ['Kjenne rederiets seilingsplan', 'Visuell observasjon', 'Kjenne/anslå ytre krefter', 'Kjenne lokale forhold'], 0,
  'Elementene er visuell observasjon, instrumentell observasjon, kjenne manøveregenskapene, kjenne/anslå ytre krefter og kjenne lokale forhold.');
mc('krefter', 'Hvilket hjelpemiddel trekkes fram for å utvikle et godt skipperskjønn?',
  ['Manøverdiagram', 'Stabilitetsbok', 'Tidevannstabell', 'Fyrliste'], 0,
  'Manøverdiagrammet viser fartøyets manøveregenskaper – men det viktigste er mye øvelse og erfaring på det aktuelle fartøyet.');

/* ───────────── ROR OG PROPELL ───────────── */

tx('rorprop', 'Hva avhenger rorkraften av?',
  '• Rorets tverrsnittsform\n• Rorets areal\n• Rorets aspekt (forholdet mellom høyde og bredde)\n• Kvadratet av vannhastigheten over roret\n• Vannets tetthet\n• Rorvinkelen',
  ['tverrsnitt|form|profil', 'areal', 'aspekt', 'vannhastighet|hastighet|=fart|kvadrat', 'tetthet', 'rorvinkel|vinkel']);

tx('rorprop', 'Forklar forskjellen på fast og vribar propell.',
  'Fast propell: faste blader med uendret stigning (pitch). Enkel, robust og rimelig, men gir optimal ytelse kun ved én bestemt hastighet/belastning. Brukes ofte på mindre båter.\n\nVribar propell: bladene kan vris for å endre stigningen. Gir bedre effektivitet og manøvrering under varierende forhold, men er dyrere, mer kompleks og krever mer vedlikehold. Brukes i større og mer fleksible fartøy.',
  ['faste blader|fast vinkel|uendret|fast stigning', 'stigning|pitch|bladvinkel|vinkel', 'én hastighet|en hastighet|bestemt|belastning', 'justere|endre|vri', 'dyr|kompleks|vedlikehold', 'enkel|robust|rimelig|billig']);

tx('rorprop', 'Hva er forskjellen på å bakke med vribar propell kontra propell med faste blader?',
  'Vribar propell: bladene vris slik at skyveretningen endres uten å stoppe eller reversere maskinen. Raskere og mer presis manøvrering, og effektiv i revers.\n\nFast propell: maskinen må stoppes og rotasjonsretningen endres for å bakke. Tregere og mindre effektivt i revers.',
  ['vri|justere|stigning|bladene', 'uten å stoppe|ikke stoppe|samme rotasjonsretning|samme retning', 'stoppe|reversere|rotasjonsretning', 'raskere|tregere|presis|effektiv']);

tx('rorprop', 'Hvorfor mister en baugthruster effekt etter hvert som fartøyets fart øker?',
  'Vannstrømmen langs skroget forstyrrer thrusterens virkning. Coanda-effekten gjør at thrusterstrålen følger skroget i stedet for å skyve baugen sideveis. Thrustere er laget for lave hastigheter.',
  ['vannstrøm|strømning|strømmen', 'skroget|skrog', 'coanda', 'lav hastighet|lave hastigheter|lav fart|lave farter']);

tx('rorprop', 'Forklar fenomenet kavitasjon i forbindelse med propeller.',
  'Kavitasjon er dannelse og kollaps av dampbobler ved propellbladene (der trykket blir svært lavt). Det gir effekttap, støy, vibrasjoner og skader på propellen.',
  ['dampbobler|bobler|damp', 'kollaps|implo|sprekker', 'effekttap|tap av effekt|virkningsgrad|effekt', 'støy', 'vibrasjon', 'skade|erosjon|slitasje']);

tx('rorprop', 'Hva vil det si at en propell er «right handed»? Hvilken side bør du legge til kai med for å utnytte dette?',
  'En høyregjenget («right handed») propell roterer med klokka sett akterfra når den går forover. Når du bakker, roterer den mot klokka og trekker hekken mot babord (baugen dreier mot styrbord).\n\nLegg derfor til kai med BABORD side: når du bakker for å stoppe, trekkes hekken inn mot kaien.',
  ['med klokka|med klokken|høyre', 'bakk|revers|akterover', 'hekken mot babord|hekk mot babord|hekken til babord|baugen mot styrbord|dreie mot styrbord|dreier mot styrbord', 'babord']);

tx('rorprop', 'Hvilken kraftkilde – ror eller propell – har størst påvirkning på styringen når fartøyet går forover, og hvilken når det går akterover?',
  'Forover: ROR – propellstrømmen går rett på roret og gir stor styrende kraft.\n\nAkterover: PROPELL – roret får lite vannstrøm og er lite effektivt, mens propellens rotasjonseffekt dominerer (f.eks. trekker en høyregjenget propell hekken mot babord når man bakker).',
  ['forover|fremover', '=ror|=roret', 'akterover|bakk', 'propell', 'propellstrøm|vannstrøm|strømmen']);

tx('rorprop', 'Hvor i SMCP finner du ror- og maskinordrer?',
  'Del A2 «On-board communication phrases» (s. 59):\n• A2/1 – Standard wheel orders\n• A2/2 – Standard engine orders',
  ['a2/1|wheel order', 'a2/2|engine order', '=a2|on-board|on board']);

mc('rorprop', 'Rorkraften øker med …',
  ['Kvadratet av vannhastigheten over roret', 'Skipets lengde', 'Skipets dypgang', 'Kvadratroten av rorarealet'], 0,
  'Rorkraften er proporsjonal med kvadratet av vannhastigheten over roret – dobbel hastighet gir omtrent fire ganger så stor kraft.');
mc('rorprop', 'Hva er rorets «aspekt»?',
  ['Forholdet mellom rorets høyde og bredde', 'Vinkelen roret står i', 'Rorets areal i forhold til skipets lateralplan', 'Tykkelsen på rorprofilen'], 0,
  'Aspekt = forholdet mellom rorets høyde og bredde. Tverrsnittsform, areal, aspekt, vannhastighet, vannets tetthet og rorvinkel bestemmer rorkraften.');
mc('rorprop', 'Hvilket av disse påvirker IKKE rorkraften direkte?',
  ['Skipets fribord', 'Rorets areal', 'Vannets tetthet', 'Rorvinkelen'], 0,
  'Rorkraften avhenger av tverrsnittsform, areal, aspekt, kvadratet av vannhastigheten, vannets tetthet og rorvinkel.');
mc('rorprop', 'Hva er en fordel med vribar propell?',
  ['Kan endre skyveretning uten å endre maskinens rotasjonsretning', 'Den er billigere og enklere å vedlikeholde', 'Den gir optimal ytelse ved alle hastigheter fordi stigningen er fast', 'Den kan ikke kavitere'], 0,
  'Vribar propell justerer bladvinkelen – raskere og mer presis manøvrering, men dyrere og mer vedlikeholdskrevende.');
mc('rorprop', 'Hva er en ulempe med fast propell?',
  ['Optimal ytelse kun ved én bestemt hastighet/belastning', 'Den krever mye vedlikehold', 'Den kan ikke brukes til å bakke', 'Den er svært kostbar'], 0,
  'Fast propell er enkel, robust og rimelig, men gir optimal ytelse kun ved én hastighet/belastning. For å bakke må maskinen stoppes og reverseres.');
mc('rorprop', 'Hva er kavitasjon?',
  ['Dannelse og kollaps av dampbobler ved propellbladene', 'At propellen trekker luft fra overflaten', 'Begroing på propellbladene', 'At propellstrømmen følger skroget'], 0,
  'Kavitasjon gir effekttap, støy, vibrasjoner og skader på propellen. (At strømmen følger skroget er Coanda-effekten.)');
mc('rorprop', 'Hvorfor mister baugthrusteren effekt når farten øker?',
  ['Vannstrømmen langs skroget (Coanda-effekten) forstyrrer thrusterstrålen', 'Thrusteren får for lite strøm fra generatoren', 'Baugen løftes ut av vannet', 'Kavitasjon stopper thrusteren helt'], 0,
  'Thrusterstrålen bøyes langs skroget av vannstrømmen når fartøyet har fart – thrustere er laget for lave hastigheter.');
mc('rorprop', 'Et fartøy med høyregjenget fast propell bakker. Hva skjer med hekken?',
  ['Hekken trekkes mot babord', 'Hekken trekkes mot styrbord', 'Hekken går rett akterover', 'Hekken løftes'], 0,
  'I revers roterer en høyregjenget propell mot klokka og trekker hekken mot babord (baugen dreier mot styrbord).');
mc('rorprop', 'Du har høyregjenget propell. Hvilken side bør du helst legge til kai med?',
  ['Babord side', 'Styrbord side', 'Det spiller ingen rolle', 'Alltid med baugen først mot kaien'], 0,
  'Når du bakker for å stoppe, trekkes hekken mot babord – altså inn mot kaien når du ligger babord side til.');
mc('rorprop', 'Hva har størst påvirkning på styringen når fartøyet går FOROVER?',
  ['Roret', 'Propellens rotasjonseffekt', 'Baugthrusteren', 'Vinden'], 0,
  'Forover får roret propellstrømmen rett på seg og gir stor styrende kraft.');
mc('rorprop', 'Hva har størst påvirkning på styringen når fartøyet går AKTEROVER?',
  ['Propellen', 'Roret', 'Ankeret', 'Pivotpunktet'], 0,
  'Akterover får roret lite vannstrøm og er lite effektivt – propellens effekt dominerer.');
mc('rorprop', 'Hvor i SMCP finner du standard ror- og maskinordrer?',
  ['A2/1 og A2/2', 'A1/6', 'B1/1', 'A1/1.1'], 0,
  'A2 = On-board communication phrases (s. 59): A2/1 Standard wheel orders, A2/2 Standard engine orders.');

/* ───────────── GRUNTVANN, SQUAT OG INTERAKSJON ───────────── */

tx('grunt', 'Forklar Bernoullis lov, og hvordan den forklarer squat.',
  'Bernoullis lov beskriver trykk og hastighet i en innsnevring (f.eks. i et rør): når strømningsarealet minker, øker hastigheten og trykket reduseres.\n\nUnder et skip på grunt vann blir arealet mellom skrog og bunn lite. Vannet får høyere hastighet, trykket faller, og skipet trekkes ned mot bunnen – squat.',
  ['areal|innsnevring|trang', 'hastighet|=fart', 'trykk', 'ned|synker|nedsynkning|bunnen']);

tx('grunt', 'Hva er squat, og hvilke to komponenter består det av?',
  'Squat er «reduksjon i bunnklarering forårsaket av den relative bevegelsen mellom skip og vann».\n\nKomponenter:\n1. Skrogets parallelle nedsynkning\n2. Trimendring',
  ['bunnklarering|klaring|under-keel|klarering', 'relativ|bevegelse|=fart', 'parallell|nedsynkning', 'trim']);

tx('grunt', 'Ved squat synker enten baugen eller hekken. Hvorfor er dette ulikt fra fartøystype til fartøystype?',
  'Skipets blokkoeffisient (CB) avgjør hvordan skipet trimmer på grunt vann:\n• Fyldige skip (CB > 0,8): trimmer forover – bow squat – fordi trykkfallet er størst under baugen.\n• Slanke skip (CB < 0,8): trimmer akterover – stern squat – fordi trykkfallet er størst under hekken.',
  ['blokkoeffisient|=cb|blokk', 'fyldig', 'slank', 'baug|forover', 'hekk|akter']);

tx('grunt', 'Når er gruntvannseffekten merkbar, og når er den betydelig?',
  'Det avhenger av forholdet mellom vanndybden (H) og skipets dypgående (T):\n• Merkbar når H/T < 2\n• Betydelig når H/T < 1,5\n\n(Merk: øvingsarket skriver «H/T > 1,5», men lysbildet viser H/T < 1,5.)',
  ['h/t|dybde|dypgående', '< 2|<2|under 2|mindre enn 2', '1,5|1.5'],
  { ansImg: 'squat' });

tx('grunt', 'Hvilke parametere påvirker gruntvannseffekten? Hvilke kan du som vaktsjef på bro påvirke?',
  'Parametere:\n• Vanndybden i forhold til dypgående (H/T)\n• Sideveis restriksjoner (f.eks. kanalbank)\n• Tverrsnittets strømningsareal\n• Fartøyets blokkoeffisient\n• Fartøyets hastighet\n\nDu kan påvirke:\n• Hastigheten\n• H/T – ved å velge tidspunkt (flo/fjære) eller alternativ rute',
  ['dybde|h/t|dypgående', 'sideveis|kanal|bank', 'strømningsareal|tverrsnitt|areal', 'blokkoeffisient|=cb', 'hastighet|=fart|farten', 'flo|fjære|tidevann|rute']);

tx('grunt', 'Hvorfor er interaksjonen mellom to fartøy mer kritisk ved innhenting enn mellom fartøy som styrer motsatte kurser?',
  '• Sugekreftene mellom fartøyene virker mye lenger (lav relativ fart)\n• Vannstrømmen forstyrrer rorresponsen og manøvreringen\n• Turbulens og bølger fra det innhentende fartøyet påvirker det innhentede fartøyet\n• Langvarig nærhet øker risikoen for kollisjon',
  ['lenger|langvarig|lang tid|lengre', 'sug', 'ror|manøvrer', 'turbulens|bølge', 'nærhet|kollisjon|relativ']);

tx('grunt', 'Hvilket uttrykk i SMCP beskriver hvor mye vann det er under fartøyet?',
  '«Under-keel clearance» (SMCP s. 28).',
  ['under-keel|under keel|=ukc']);

mc('grunt', 'Hvordan defineres squat?',
  ['Reduksjon i bunnklarering forårsaket av relativ bevegelse mellom skip og vann', 'Krengning forårsaket av sidevind', 'Økt dypgang på grunn av last', 'Skipets tendens til å gire mot nærmeste kanalbank'], 0,
  'Squat = parallell nedsynkning + trimendring som følge av fart gjennom vannet.');
mc('grunt', 'Ifølge Bernoullis lov: Når strømningsarealet under skipet minker …',
  ['øker vannhastigheten og trykket synker', 'synker vannhastigheten og trykket øker', 'øker både hastighet og trykk', 'er hastighet og trykk uendret'], 0,
  'Lavere trykk under skroget trekker skipet ned mot bunnen.');
mc('grunt', 'Et fyldig skip (CB > 0,8), f.eks. en tanker, vil typisk få …',
  ['Bow squat – trimmer forover', 'Stern squat – trimmer akterover', 'Ingen trimendring', 'Krengning'], 0,
  'Fyldige skip får størst trykkfall under baugen.');
mc('grunt', 'Et slankt skip (CB < 0,8), f.eks. en fregatt, vil typisk få …',
  ['Stern squat – trimmer akterover', 'Bow squat – trimmer forover', 'Ingen squat', 'Kun parallell nedsynkning'], 0,
  'Slanke skip får størst trykkfall under hekken.');
mc('grunt', 'Når blir gruntvannseffekten MERKBAR?',
  ['H/T < 2', 'H/T < 1,2', 'H/T > 2', 'H/T < 4'], 0,
  'H = vanndybde, T = dypgående. Merkbar ved H/T < 2, betydelig ved H/T < 1,5.', { ansImg: 'squat' });
mc('grunt', 'Når blir gruntvannseffekten BETYDELIG?',
  ['H/T < 1,5', 'H/T < 2', 'H/T < 3', 'H/T > 1,5'], 0,
  'Merkbar ved H/T < 2, betydelig ved H/T < 1,5.', { ansImg: 'squat' });
mc('grunt', 'Vanndybden er 12 m og fartøyets dypgående er 7 m. Hvordan er gruntvannseffekten?',
  ['Merkbar (H/T ≈ 1,7)', 'Betydelig (H/T < 1,5)', 'Ingen effekt (H/T > 2)', 'Kan ikke avgjøres uten fart'], 0,
  '12 / 7 ≈ 1,71. Det er under 2 (merkbar), men over 1,5 (ikke betydelig).', { ansImg: 'squat' });
mc('grunt', 'Hvilken parameter kan vaktsjefen enklest påvirke for å redusere squat?',
  ['Fartøyets hastighet', 'Blokkoeffisienten', 'Kanalens bredde', 'Skipets lengde'], 0,
  'Farten er det viktigste du kan styre. I tillegg kan H/T påvirkes ved valg av tidspunkt (flo) eller rute.');
mc('grunt', 'Hvilke to komponenter består squat av?',
  ['Parallell nedsynkning og trimendring', 'Krengning og giring', 'Rulling og stamp', 'Avdrift og strømsetting'], 0,
  'Skroget synker parallelt og får i tillegg en trimendring.');
mc('grunt', 'Hvorfor er interaksjon farligere ved innhenting enn ved møtende kurser?',
  ['Kreftene virker over lengre tid på grunn av lav relativ fart', 'Fartøyene har høyere fart ved innhenting', 'Det er bare ved innhenting at det oppstår squat', 'Rorene virker bedre ved møtende kurser'], 0,
  'Lang tid nær hverandre gir langvarige sugekrefter og forstyrret rorrespons.');
mc('grunt', 'Hva heter uttrykket i SMCP for vannet under kjølen?',
  ['Under-keel clearance', 'Keel depth margin', 'Bottom gap', 'Draft reserve'], 0,
  'Under-keel clearance (UKC), SMCP s. 28.');

/* ───────────── PIVOTPUNKT ───────────── */

tx('pivot', 'Forklar hvorfor et fartøys pivotpunkt ikke er fast på samme sted til enhver tid.',
  'Pivotpunktets plassering bestemmes av kreftene som virker på fartøyet – og disse varierer hele tiden:\n• Propell, ror, thrustere, taubåter (direkte kontroll)\n• Treghetskrefter, squat, bank-/kanaleffekt, interaksjon (indirekte kontroll)\n• Vind, strøm, bølger (ingen kontroll)\nNår fart, retning eller ytre krefter endres, flytter pivotpunktet seg.',
  ['krefter|kraft', 'varier|endre|flytt', 'propell|=ror|thruster|taubåt', 'vind|strøm|bølge', '=fart|retning|forover|akterover|treghet']);

tx('pivot', 'Hvor er pivotpunktet normalt plassert under vanlig transittfart?',
  'Foran midtskips – typisk ca. 1/3 av skipets lengde fra baugen.',
  ['1/3|tredjedel|en tredel|tredel', 'baug|forut|foran midtskips|forover|foran']);

tx('pivot', 'Hva vil det si at hekken «slenger» i en tørn? Hvorfor er det viktig å være klar over i trange områder som et havnebasseng?',
  'Når skipet dreier rundt pivotpunktet (langt forut), beveger hekken seg utover – motsatt vei av svingen.\nI trange områder kan hekken treffe kai, andre fartøy eller grunner. Det krever presis planlegging, lav fart og effektiv bruk av manøvreringsmidlene.',
  ['hekk|akter', 'utover|motsatt', 'trang|havn', 'skade|treffe|kollisjon|=kai', 'lav fart|langsom|sakte|planlegg'],
  { ansImg: 'pivot' });

mc('pivot', 'Hvor ligger pivotpunktet normalt når fartøyet går forover i transittfart?',
  ['Ca. 1/3 av lengden fra baugen', 'Midtskips', 'Ca. 1/3 av lengden fra hekken', 'Ved roret'], 0,
  'Under fart forover ligger pivotpunktet foran midtskips, ca. 1/3 L fra baugen.', { ansImg: 'pivot' });
mc('pivot', 'Hva skjer med hekken når et skip i fart forover legger roret over for å svinge?',
  ['Den slenger utover – motsatt vei av svingen', 'Den følger baugen inn i svingen', 'Den står helt i ro', 'Den løftes'], 0,
  'Skipet dreier rundt pivotpunktet langt forut, så hekken sveiper utover. Viktig i trange farvann og havnebasseng.', { ansImg: 'pivot' });
mc('pivot', 'Hvorfor flytter pivotpunktet seg?',
  ['Fordi kreftene som virker på fartøyet endrer seg', 'Fordi lasten flytter seg hele tiden', 'Det flytter seg ikke – det er fast', 'Kun på grunn av tidevannet'], 0,
  'Propell, ror, thrustere, treghet, vind og strøm endres – og dermed flytter pivotpunktet seg.');
mc('pivot', 'Når et fartøy går akterover, flytter pivotpunktet seg …',
  ['Akterover, nær hekken', 'Forover, nær baugen', 'Til midtskips', 'Det flytter seg ikke'], 0,
  'Når fartøyet går akterover, ligger pivotpunktet nær hekken (ca. 1/4 L fra akterenden).', { sup: true });

/* ───────────── VTS OG REGELVERK ───────────── */

tx('vts', 'Hva står forkortelsen VTS for?',
  'Vessel Traffic Service (sjøtrafikksentral).',
  ['vessel', 'traffic', 'service']);

tx('vts', 'Hvor mange VTS-er er det i norske farvann, og hvilke?',
  'Seks:\n• NOR VTS\n• Kinn VTS\n• Fedje VTS\n• Kvitsøy VTS\n• Brevik VTS\n• Horten VTS',
  ['=6|seks', '=nor|vardø', 'kinn', 'fedje', 'kvitsøy', 'brevik', 'horten']);

tx('vts', 'Hvilken forskrift regulerer hva en VTS skal gjøre, og hvordan brukerne av VTS-området skal forholde seg?',
  'Sjøtrafikkforskriften.',
  ['sjøtrafikkforskrift']);

tx('vts', 'Hvordan er sjøtrafikkforskriften bygd opp, og hvilket virkeområde har de ulike kapitlene?',
  '• Kapittel 1 – Innledende bestemmelser → gjelder i alle VTS-områder\n• Kapittel 2 – Bruk av farvann i sjøtrafikksentralenes tjenesteområde → gjelder i alle VTS-områder\n• Kapittel 3 – Seilingsregler i bestemte farvann → gjelder i det aktuelle VTS-området\n\nKapittel 1 og 2 må kunnes; kapittel 3 setter du deg inn i for området du skal seile i.',
  ['innledende', 'bruk av farvann|tjenesteområde', 'seilingsregler|bestemte farvann', 'alle', 'aktuelle|bestemt|spesifikk|det området']);

tx('vts', 'Hvorfor skal kommunikasjonen mellom fartøy (over 24 m) inne i et VTS-område foregå på VTS-ens arbeidskanal?',
  'Da har alle fartøy i området og VTS-sentralen en felles forståelse av trafikkbildet. Det reduserer risikoen for ulykker, fremmer effektiv navigasjon og gir VTS-en nødvendig kontroll til å håndtere trafikken. I tillegg blir det mindre støy på nødkanalen VHF 16.',
  ['felles|alle', 'trafikkbilde|situasjonsbilde|oversikt', 'ulykke|risiko|sikker', '=16']);

tx('vts', 'Når «bruker» et fartøy et VTS-område?',
  'Fartøy over 24 m bruker området når de seiler i det. Man skal melde seg til VTS-en før man seiler inn i området.\nLigger man til kai eller anker, bruker man det teknisk sett ikke – men så fort man skal gå fra kai eller anker, er man igjen aktiv og må melde seg inn.',
  ['=24', 'seiler|underveis', 'melde|søknad|søke', '=kai|anker']);

tx('vts', 'Når og hvordan skal et fartøy søke om bruk av et VTS-område, og hva skal søknaden inneholde?',
  'Søknaden fremsettes på sjøtrafikksentralens VHF-kanaler eller via SafeSeaNet Norway – før innseiling i tjenesteområdet eller før avgang fra kai/ankringsplass.\n\nInnhold: fartøyets internasjonale kjennesignal, navn og planlagt seilingsrute.',
  ['vhf', 'safeseanet|safe sea net', 'før|innseiling', '=kai|ankr', 'kjennesignal|kallesignal', 'navn', 'rute']);

tx('vts', 'Hvilke vilkår kan du bli stilt i forbindelse med klarering for bruk av et VTS-område (§ 11)?',
  'Når det er nødvendig for trygg ferdsel og forsvarlig bruk av farvannet, kan det stilles vilkår, bl.a.:\na) seilas skal gjennomføres på angitt tidspunkt\nb) spesifikk rute skal følges\nc) andre fartøy skal passeres i angitt rekkefølge\nd) angitt avstand til andre fartøy skal holdes\ne) taubåt skal brukes\nf) maskineri skal være klargjort ved ankring\ng) ankerplass skal forlates ved varsel om sterk vind',
  ['tidspunkt|=tid', 'rute', 'rekkefølge', 'avstand', 'taubåt|slepebåt', 'maskin', 'vind']);

tx('vts', 'Hva menes med at en har opplysningsplikt inne i et VTS-område?',
  'Fartøy som bruker tjenesteområdet skal gi sjøtrafikksentralen opplysninger om forhold som kan ha betydning for trygg ferdsel og effektiv trafikkavvikling – f.eks. at fartøyet går fra kai eller ankerplass, eller foretar endringer i planlagt seilas.',
  ['opplysning|informer|melde|gi beskjed|rapport', 'trygg|sikker', '=kai|ankerplass|anker', 'endring|endrer']);

tx('vts', 'Hvilke tre tjenester leverer en VTS-sentral til fartøyene?',
  '1. Informasjonstjeneste (INS) – trafikksituasjon, vær, tidevann, navigasjonsvarsler.\n2. Navigasjonsassistanse (NAS) – navigasjonsveiledning i vanskelige situasjoner (dårlig sikt, tekniske problemer, høyrisikofarvann).\n3. Trafikkorganiseringstjeneste (TOS) – instrukser om rutevalg, seilingsrekkefølge og fart for å unngå konflikter.',
  ['informasjon|=ins', 'navigasjonsassistanse|navigasjonsassist|=nas', 'trafikkorganisering|=tos']);

tx('vts', 'Hvor i SMCP finner du VTS-kommunikasjon?',
  'A1/6 – Vessel Traffic Service (VTS) Standard Phrases (s. 45).',
  ['a1/6']);

tx('vts', 'Sjøforsvaret og Kystverket har en egen avtale om seilas i VTS-områder. Hva er hovedpunktene?',
  'Bruk av telefon: Brobesetningen skal kunne nås direkte. «Anonymt» kallesignal kan brukes. I tidskritiske situasjoner brukes ikke telefon – da brukes VHF, i tillegg til fartøysnavn.\n\nAIS: Ved søknad om tillatelse skal man opplyse om at AIS er avslått eller at WAIS brukes. Sentralen kan stille vilkår om posisjonsrapporter ved ulike punkter. Ved stor trafikktetthet eller nedsatt sikt kan sentralen stille vilkår, f.eks. at man må vente til andre fartøy har passert.\n\nRapportering: Endringer i seilasen gjennom tjenesteområdet skal meldes, så sentralen har oppdatert situasjonsbilde – f.eks. mann over bord-øvelser og andre uanmeldte manøvrer.',
  ['telefon', 'anonym|kallesignal', 'ais|wais', 'posisjonsrapport|rapport', 'endring|øvelse|=mob|mann over bord|manøver']);

mc('vts', 'Hva står VTS for?',
  ['Vessel Traffic Service', 'Vessel Tracking System', 'Voyage Traffic Supervision', 'Vessel Transit Signal'], 0,
  'VTS = Vessel Traffic Service, på norsk sjøtrafikksentral.');
mc('vts', 'Hvor mange VTS-er er det i Norge?',
  ['6', '4', '5', '8'], 0,
  'NOR, Kinn, Fedje, Kvitsøy, Brevik og Horten VTS.');
mc('vts', 'Hvilken av disse er IKKE en norsk VTS?',
  ['Tromsø VTS', 'Kvitsøy VTS', 'Brevik VTS', 'Fedje VTS'], 0,
  'De seks er NOR, Kinn, Fedje, Kvitsøy, Brevik og Horten VTS.');
mc('vts', 'Hvilken forskrift regulerer bruk av VTS-områder?',
  ['Sjøtrafikkforskriften', 'Sjøveisreglene', 'Losforskriften', 'Skipssikkerhetsloven'], 0,
  'Sjøtrafikkforskriften – kap. 1 og 2 gjelder alle VTS-områder, kap. 3 det aktuelle området.');
mc('vts', 'Hvilket kapittel i sjøtrafikkforskriften gjelder kun i et bestemt VTS-område?',
  ['Kapittel 3 – Seilingsregler i bestemte farvann', 'Kapittel 1 – Innledende bestemmelser', 'Kapittel 2 – Bruk av farvann i tjenesteområdet', 'Alle kapitlene gjelder overalt'], 0,
  'Kap. 1 og 2 gjelder i alle VTS-områder og må kunnes. Kap. 3 leser du for området du skal seile i.');
mc('vts', 'Fartøy over hvilken lengde skal kommunisere på VTS-ens arbeidskanal?',
  ['24 meter', '15 meter', '50 meter', '70 meter'], 0,
  'Fartøy over 24 m. Felles kanal gir felles trafikkbilde og avlaster VHF kanal 16.');
mc('vts', 'Hvorfor skal fartøy i et VTS-område bruke VTS-ens arbeidskanal og ikke kanal 16?',
  ['Felles trafikkbilde for alle, og mindre støy på nødkanalen', 'Kanal 16 er forbudt i Norge', 'VTS-kanalen har lengre rekkevidde', 'For å unngå at andre fartøy hører samtalen'], 0,
  'Alle fartøy og VTS-en får samme situasjonsforståelse, og nødkanalen VHF 16 holdes fri.');
mc('vts', 'Hvordan søker du om å bruke et VTS-område?',
  ['På sjøtrafikksentralens VHF-kanal eller via SafeSeaNet Norway', 'Kun per e-post til Kystverket dagen før', 'På VHF kanal 16', 'Det trengs ingen søknad'], 0,
  'Søknaden sendes før innseiling eller før avgang fra kai/ankringsplass.');
mc('vts', 'Hva skal søknaden om bruk av et VTS-område inneholde?',
  ['Internasjonalt kjennesignal, navn og planlagt seilingsrute', 'Lasteliste og mannskapsliste', 'Kun fartøyets MMSI-nummer', 'Dypgang og ETA til neste havn'], 0,
  'Kjennesignal, navn og planlagt seilingsrute.');
mc('vts', 'Hvilket av disse er IKKE et vilkår VTS kan stille etter § 11?',
  ['At fartøyet skal holde minst 15 knop', 'At taubåt skal brukes', 'At angitt avstand til andre fartøy skal holdes', 'At ankerplass skal forlates ved varsel om sterk vind'], 0,
  '§ 11: angitt tidspunkt, spesifikk rute, passeringsrekkefølge, avstand, taubåt, maskineri klart ved ankring, forlate ankerplass ved sterk vind.');
mc('vts', 'Hvilken VTS-tjeneste gir instrukser om rutevalg, seilingsrekkefølge og fart?',
  ['Trafikkorganiseringstjeneste (TOS)', 'Informasjonstjeneste (INS)', 'Navigasjonsassistanse (NAS)', 'Søk og redning (SAR)'], 0,
  'TOS koordinerer trafikkflyten for å unngå konflikter.');
mc('vts', 'Hvilken VTS-tjeneste tilbyr navigasjonsveiledning ved f.eks. dårlig sikt eller tekniske problemer?',
  ['Navigasjonsassistanse (NAS)', 'Informasjonstjeneste (INS)', 'Trafikkorganiseringstjeneste (TOS)', 'Losformidling'], 0,
  'NAS = navigasjonsassistanse.');
mc('vts', 'Hvilken VTS-tjeneste gir informasjon om trafikk, vær, tidevann og navigasjonsvarsler?',
  ['Informasjonstjeneste (INS)', 'Navigasjonsassistanse (NAS)', 'Trafikkorganiseringstjeneste (TOS)', 'Kystradio'], 0,
  'INS = informasjonstjeneste.');
mc('vts', 'Hvor i SMCP finner du VTS Standard Phrases?',
  ['A1/6', 'A2/1', 'B1/1', 'A1/4'], 0,
  'A1/6 – Vessel Traffic Service (VTS) Standard Phrases, s. 45.');
mc('vts', 'Du skal gjennomføre en uanmeldt MOB-øvelse inne i et VTS-område. Hva gjelder?',
  ['Du skal melde endringen til VTS så de har oppdatert situasjonsbilde', 'Militære fartøy trenger ikke melde noe', 'Du melder kun hvis det er tåke', 'Du melder først etter at øvelsen er ferdig'], 0,
  'Opplysningsplikten og avtalen mellom Sjøforsvaret og Kystverket: endringer i seilasen skal meldes.');
mc('vts', 'Ligger du til kai i et VTS-område, «bruker» du teknisk sett området?',
  ['Nei – men du må melde deg inn før du går fra kai', 'Ja, hele tiden', 'Kun om natten', 'Kun hvis fartøyet er over 70 m'], 0,
  'Til kai eller anker bruker man ikke området. Så fort man skal gå fra kai/anker er man igjen aktiv og må melde seg.');

/* ───────────── ANKRING ───────────── */

tx('ankring', 'List opp de ulike grunnene til å benytte ankeret.',
  '• Nødsituasjoner – f.eks. tapt fremdrift (Viking Sky ved Hustadvika)\n• Påvente av kaiplass / kai ikke tilgjengelig (mest brukt)\n• Taktisk ankring – gir en operativ fordel\n• Offshoreankring – oppankring av konstruksjoner på oljefelt',
  ['nød', 'kaiplass|=kai|vente|venter', 'taktisk', 'offshore|oljefelt']);

tx('ankring', 'Ulike ankre har ulik effektivitet. Hva er definisjonen på et ankers effektivitet?',
  'Effektivitet = holdekraft / vekt.\nUtforming, størrelse og vekt spiller inn. Ankre klassifiseres A–F. Eksempler: stokkanker, patentanker, HHP-anker (High Holding Power).',
  ['holdekraft', 'vekt', 'a-f|a–f|klass', 'stokkanker|patentanker|=hhp|high holding']);

tx('ankring', 'Hvilke hovedtyper ankerliner finnes på fartøy, og hva er fordelene/ulempene?',
  'Kjetting, wire eller en kombinasjon av disse (tauverk på fritidsbåter).\nViktige faktorer for valg: vekt per lengdeenhet, håndteringsegenskaper og vedlikeholdsegenskaper. Kjetting er ca. 4–5 ganger tyngre enn wire (ved 60 mm dimensjon).',
  ['kjetting', 'wire', 'vekt|tung', 'håndter', 'vedlikehold']);

tx('ankring', 'Hvor lang er en sjakkel / ett lås?',
  '27,5 meter (15 favner à 1,83 m).',
  ['27,5|27.5'], { ansImg: 'sjakkel' });

tx('ankring', 'Hva avhenger et ankers holdekraft av?',
  'Utforming, ankervekt, klo-areal og klovinkel, bunnforhold og ankerline (lengde og vekt).',
  ['utforming|design|form', 'vekt', 'klo', 'bunn', 'lengde|ankerline|kjetting']);

tx('ankring', 'Hvilke av faktorene for holdekraft kan du som vaktsjef påvirke? Hvor mye kjetting bør man ha ute?',
  '• Bunnforhold – gjennom valg av ankringsposisjon (leire, sand, mudder, stein, fjell)\n• Lengde på ankerline\n\nMengden kjetting har ikke ett fasitsvar – det avhenger av værforhold, bunntype og hvor stor svai som kan aksepteres.\nTommelfingerregel (Kjerstad): kortidsankring i godt vær 2–3 × dybden, vanlig ankring på red 5 × dybden, lang tid/dårlig vær 6–10 × dybden.',
  ['bunn', 'posisjon|plass|sted', 'lengde|kjetting|ankerline', 'vær|vind', 'svai'],
  { ansImg: 'kjerstad' });

tx('ankring', 'Ankeroperasjoner deles i tre faser. Hva gjøres i fase 1 – før ankring?',
  'Sjekk av:\n• Meteorologiske forhold, strøm og tidevann\n• Rom til å svaie rundt ankeret i valgt posisjon (ved strøm-/vindendring)\n• Øvrig trafikk i området\n• Fare for skade på undersjøiske installasjoner\n• Bruk helst anvist ankringsplass i kartet\n\nFør ankring:\n• Informer myndigheter ved ankring innenfor havnegrenser\n• Brief mannskap på dekk og i maskin i god tid (risikovurdering og SJA)\n• Informer om antall sjakler du planlegger å ha i vannet\n• Opprett samband med dekk (ofte UHF)\n• Reduser farten inn mot ankringsposisjonen\n• Bruk radar/ECDIS og ekkolodd aktivt for posisjonen\n• Låre ankeret til ca. 1 m over vannet, klart for dropp',
  ['vær|meteorolog|strøm|tidevann', 'svai|rom|dreie|plass', 'trafikk', 'undersjøisk|kabel|installasjon', 'myndighet|havnegrense', 'brief|=sja|risikovurdering', 'sjakl', 'samband|=uhf', 'reduser|=fart|hastighet', 'radar|ecdis|ekkolodd', 'låre|1 m|en meter']);

tx('ankring', 'Hva gjøres i fase 2 – under ankring?',
  '• Fartøyet bør sige sakte akterover når ankeret droppes, så kjettingen legger seg fint utover bunnen og det ikke blir «knute i kjettingen».\n• Bruk helst ankeret på lo side, så kjettingen ikke havner under skroget.\n• Skift signalføring når ankeret er droppet, og hiss dagsignal for ankring.',
  ['akterover|bakover|sige|bakke', 'knute|haug|utover', '=lo|lo side', 'signal|kule|lanterne']);

tx('ankring', 'Hva gjøres i fase 3 – etter ankring?',
  '• Sett ankringsvakt\n• Plott posisjonen på radar/ECDIS for å sjekke om ankeret dregger\n• Sett alarmgrense på ECDIS/radar\n• Sørg for utkikk og vaktrutiner\n• Følg med på værmeldingen og tidevannsvariasjoner',
  ['ankringsvakt|ankervakt|vakt', 'plott|posisjon', 'dregg', 'alarm', 'utkikk', 'vær', 'tidevann']);

tx('ankring', 'Du har los om bord som skal veilede under en ankringsoperasjon. Hvor i SMCP finner du standard kommunikasjon for dette?',
  'A2/3.5 – Anchoring (s. 62).',
  ['a2/3.5|a2/3']);

tx('ankring', 'Sett navn på de 12 punktene i figuren.',
  '1. Brems\n2. Bremsesko\n3. Kablar\n4. Nokk\n5. Stopper\n6. Kjettingsaks\n7. Ankerklyss\n8. Lyre/pipe\n9. Lederør\n10. Kjettingkasse\n11. Dekksplate\n12. Dekksforsterkning',
  ['brems', 'bremsesko', 'kablar', 'nokk', 'stopper', 'kjettingsaks', 'klyss', 'lyre|pipe', 'lederør', 'kjettingkasse', 'dekksplate', 'dekksforsterkning'],
  { img: 'anker' });

mc('ankring', 'Hva er den mest brukte grunnen til å ankre?',
  ['Påvente av kaiplass', 'Nødsituasjoner', 'Taktisk ankring', 'Offshoreankring'], 0,
  'Venting på kaiplass er mest brukt. Nødankring, taktisk ankring og offshoreankring er de andre grunnene.');
mc('ankring', 'Viking Sky ved Hustadvika er et eksempel på …',
  ['Nødankring etter tapt fremdrift', 'Taktisk ankring', 'Offshoreankring', 'Ankring i påvente av kaiplass'], 0,
  'Viking Sky mistet fremdriften og brukte ankrene i en nødsituasjon.');
mc('ankring', 'Hvordan defineres et ankers effektivitet?',
  ['Holdekraft / vekt', 'Vekt / holdekraft', 'Holdekraft × kjettinglengde', 'Klo-areal / vekt'], 0,
  'Effektivitet = holdekraft delt på ankerets vekt.');
mc('ankring', 'Hvilke klasser deles ankre inn i?',
  ['A–F', '1–5', 'I–IV', 'A–C'], 0,
  'Ankre klassifiseres A–F. Eksempler: stokkanker, patentanker, HHP (High Holding Power).');
mc('ankring', 'Omtrent hvor mye tyngre er kjetting enn wire (ved 60 mm)?',
  ['Ca. 4–5 ganger', 'Ca. 2 ganger', 'Like tung', 'Ca. 10 ganger'], 0,
  'Vekt per lengdeenhet, håndtering og vedlikehold er viktige faktorer ved valg av ankerline.');
mc('ankring', 'Hvor lang er en sjakkel / ett lås?',
  ['27,5 m', '15 m', '18,3 m', '30 m'], 0,
  '1 sjakkel = 15 favner à 1,83 m ≈ 27,5 m.', { ansImg: 'sjakkel' });
mc('ankring', 'Dybden er 31 m, og du vil ha ute kjetting tilsvarende 8 × dybden. Hvor mange sjakler skal i vannet?',
  ['9', '8', '7', '11'], 0,
  '8 × 31 m = 248 m. 248 / 27,5 ≈ 9 sjakler. Den 9. sjakkelen skal ende i vannoverflaten.', { ansImg: 'sjakkel' });
mc('ankring', 'Du skal ankre på red på 22 m dyp i normale forhold (5 × dybden). Omtrent hvor mange sjakler?',
  ['4', '2', '6', '8'], 0,
  '5 × 22 m = 110 m. 110 / 27,5 = 4 sjakler.', { ansImg: 'kjerstad' });
mc('ankring', 'Hvor mye kjetting anbefales (Kjerstad) ved ankring over lang tid eller i dårlig vær?',
  ['6–10 × dybden', '2–3 × dybden', '5 × dybden', '1 × dybden'], 0,
  'Kortidsankring i godt vær: 2–3 ×. Vanlig ankring på red: 5 ×. Lang tid/dårlig vær: 6–10 ×.', { ansImg: 'kjerstad' });
mc('ankring', 'Hvilke faktorer for holdekraften kan vaktsjefen påvirke?',
  ['Bunnforhold (valg av posisjon) og lengde på ankerline', 'Ankerets vekt og klovinkel', 'Ankerets klasse og utforming', 'Ingen – alt er gitt av ankeret'], 0,
  'Ankerets utforming og vekt er gitt. Du velger posisjon (bunnforhold) og hvor mye kjetting du stikker ut.');
mc('ankring', 'Hvilket anker bør du helst bruke?',
  ['Ankeret på lo side', 'Ankeret på le side', 'Alltid styrbord anker', 'Alltid babord anker'], 0,
  'Med ankeret på lo side havner ikke kjettingen under skroget.');
mc('ankring', 'Hvorfor bør fartøyet sige sakte akterover når ankeret droppes?',
  ['Så kjettingen legger seg utover bunnen og ikke i en haug', 'For at ankeret skal grave seg ned med høy fart', 'For å holde baugen opp mot vinden', 'For å unngå squat'], 0,
  'Man vil unngå «knute i kjettingen» – kjettingen skal legge seg utover havbunnen.');
mc('ankring', 'Like før ankring – hvor langt låres ankeret?',
  ['Til ca. 1 m over vannflaten', 'Helt ned til bunnen', 'Halvveis ned mot bunnen', 'Det låres ikke før dropp'], 0,
  'Ankeret låres til ca. 1 m over vannet, klart for dropp.');
mc('ankring', 'Hvilket sambandsmiddel brukes ofte mellom bro og dekk under ankring?',
  ['UHF', 'VHF kanal 16', 'MF/HF', 'Satellittelefon'], 0,
  'Opprett samband med dekk – UHF er ofte brukt.');
mc('ankring', 'I hvilken fase setter du ankringsvakt og alarmgrense på ECDIS/radar?',
  ['Fase 3 – etter ankring', 'Fase 1 – før ankring', 'Fase 2 – under ankring', 'Når ankeret hives'], 0,
  'Etter ankring: ankringsvakt, plott posisjon, alarmgrenser, utkikk og følge med på vær og tidevann.');
mc('ankring', 'I hvilken fase briefer du mannskapet og gjennomgår SJA?',
  ['Fase 1 – før ankring', 'Fase 2 – under ankring', 'Fase 3 – etter ankring', 'Det gjøres ikke ved ankring'], 0,
  'Før ankring: brief dekk og maskin i god tid, risikovurdering og SJA, og informer om antall sjakler.');
mc('ankring', 'Hvordan oppdager du at ankeret dregger?',
  ['Ved å plotte posisjonen jevnlig og sette alarmgrense på radar/ECDIS', 'Ved å se på ekkoloddet', 'Ved å måle strømmen', 'Det merkes kun ved at kjettingen ryker'], 0,
  'Følg posisjonen mot ankringsposisjonen – flytter du deg utenfor svairadiusen, dregger ankeret.');
mc('ankring', 'Hva skal skiftes når ankeret er droppet?',
  ['Signalføringen – ankerlanterner / dagsignal for ankring', 'Kursen på autopiloten', 'VHF-kanal til 16', 'Ingenting'], 0,
  'Når ankeret er droppet: skift signalføring og hiss dagsignal for ankring.');
mc('ankring', 'Hvor i SMCP finner du standardfraser for ankring?',
  ['A2/3.5', 'A1/6', 'B2/3', 'A1/1.2'], 0,
  'A2/3.5 – Anchoring (s. 62).');
mc('ankring', 'Hvordan er en anvist ankringsplass markert i sjøkartet?',
  ['Med et rosa (magenta) anker', 'Med et rødt kryss', 'Med en grønn sirkel', 'Den er ikke markert'], 0,
  'Bruk helst anvist ankringsplass i kartet.');

/* ───────────── FORTØYNING ───────────── */

tx('fort', 'List opp navnene på alle de 6 fortøyningstrossene til et fartøy på både norsk og engelsk.',
  'Forfra og akterover:\n• Baugtrosse – head line\n• Brest (forre) – breast line\n• Forspring – fore (forward) spring\n• Akterspring – aft spring\n• Brest (aktre) – breast line\n• Aktertrosse – stern line',
  ['baugtrosse', 'head line|headline', 'brest', 'breast', 'forspring', 'fore spring|forward spring', 'akterspring', 'aft spring|after spring|back spring', 'aktertrosse', 'stern line|sternline'],
  { ansImg: 'trosser' });

tx('fort', 'Hva vil det si å «sy» en trosse under fortøyning, og hva er hensikten?',
  'Man trer trossen (øyet) gjennom løkken på de andre trossene som allerede ligger på pullerten, før man legger den rundt pullerten. Da kan alle trossene tas av uavhengig av hverandre – spesielt viktig når flere fartøy fortøyer på samme pullert.',
  ['gjennom|tre|trer', 'øye|løkke', 'pullert', 'ta av|tas av|løsne|uavhengig', 'flere|samme pullert|andre fartøy']);

tx('fort', 'Hva vil det si å doble trosser? Hvorfor og når gjøres dette?',
  'Man legger ut to trosser i stedet for én. Det gjøres for å sikre at skipet er forsvarlig fortøyd – når man skal ligge lenge til kai, eller ved mye vind/uvær.',
  ['to trosser|=to|dobbel|ekstra', 'sikker|sikre|forsvarlig', 'lenge|lengre tid|lang tid', 'vind|uvær|vær']);

tx('fort', 'Hvorfor må du være klar over tidevannsforskjellen der du fortøyer fartøyet?',
  'Man må være forberedt på å justere trossene så fartøyet ligger sikkert fortøyd til enhver tid. Har du stramme trosser ved flo og det blir fjære, kan skipet bli hengende i trossene – farlig. Motsatt blir trossene for slakke, skipet ligger dårlig fortøyd og slår mot kaien.',
  ['juster|slakk|stram', '=flo|høyvann', 'fjære|lavvann', 'heng', 'slå|=kai|kaien']);

tx('fort', 'Hva kan du gjøre for å unngå at trossene tar skade eller får slitasje mens fartøyet ligger til kai?',
  '• Sjekke tidevannet og justere trossene\n• Samme elastisitet på trosser i samme retning\n• Optimale vinkler\n• Ca. lik lengde på trosser i samme retning\n• Inspisere regelmessig\n• Kle opp gatt ved gnag (smerting)\n• Sjekke at automatisk tension er tilpasset trosser og miljøkrefter',
  ['tidevann', 'elastisitet', 'vinkel', 'lengde', 'inspiser|sjekk|kontroll', 'smerting|gnag|kle', 'tension|vinsj|automatisk']);

tx('fort', 'Hva er fendring, og hvorfor er det viktig å fendre?',
  'Fendring er det som ligger mellom kaien og fartøyet. Fendrene fungerer som støtdempere – de absorberer kreftene når fartøyet ligger og slår mot kaien, og beskytter mot skader.',
  ['mellom|=kai|kaien', 'støtdemp|absorber|demp', 'beskytt|skade']);

tx('fort', 'Hva er et gatt? Hva er en pullert?',
  'Gatt: en åpning eller gjennomføring i skroget eller rekkverket der trosser, ankertau eller kabler føres gjennom.\n\nPullert: en solid, vertikal, sylinderformet konstruksjon som brukes til å feste fortøyningstrosser på skip og kaier.',
  ['åpning|gjennomføring|hull', 'skrog|rekkverk|skansekledning', 'vertikal|sylinder|stolpe', 'feste|fortøy|trosse']);

tx('fort', 'Trossene skal ta opp kreftene som påvirker fartøyet slik at det ligger i ro langs kaien. Hvilke krefter tar de ulike trossene opp?',
  '• Brestene tar opp tverrskipskrefter\n• Springene tar opp langskipskrefter\n• Trossene vil i praksis aldri ha rett vinkel mot kreftene\n• De har både en horisontal og en vertikal vinkel',
  ['brest', 'tverrskip|sideveis', 'spring', 'langskip|forover|akterover', 'vinkel|horisontal|vertikal'],
  { ansImg: 'trosser' });

tx('fort', 'Hva gjør du dersom du oppdager en tydelig slitt trosse?',
  'Gir beskjed til ansvarlig person slik at trossen blir byttet – skadde trosser skal ikke brukes. Et umiddelbart tiltak er å doble trossen.',
  ['beskjed|melde|ansvarlig|varsle|si fra', 'bytt|skift|erstatt', 'ikke brukes|ikke bruke', 'doble']);

tx('fort', 'Sett navn på utstyret i bildene (nr. 1–5).',
  '1. Rullegatt\n2. Rullhalegatt\n3. Pullert\n4. Panamagatt\n5. Konge\n\n(Øvingsarket har satt «?» bak panamagatt.)',
  ['rullegatt', 'rullhalegatt|rullhale', 'pullert', 'panama', 'konge'],
  { img: 'utstyr' });

mc('fort', 'Hva heter «akterspring» på engelsk?',
  ['Aft spring', 'Stern line', 'Breast line', 'Head line'], 0, '', { ansImg: 'trosser' });
mc('fort', 'Hva heter «baugtrosse» på engelsk?',
  ['Head line', 'Fore spring', 'Breast line', 'Stern line'], 0, '', { ansImg: 'trosser' });
mc('fort', 'Hva er «stern line» på norsk?',
  ['Aktertrosse', 'Akterspring', 'Brest', 'Baugtrosse'], 0, '', { ansImg: 'trosser' });
mc('fort', 'Hva er «breast line» på norsk?',
  ['Brest', 'Spring', 'Baugtrosse', 'Aktertrosse'], 0, '', { ansImg: 'trosser' });
mc('fort', 'Hva er «fore spring» på norsk?',
  ['Forspring', 'Baugtrosse', 'Brest', 'Akterspring'], 0, '', { ansImg: 'trosser' });
mc('fort', 'Hvilke krefter tar brestene først og fremst opp?',
  ['Tverrskipskrefter', 'Langskipskrefter', 'Vertikale krefter fra tidevannet', 'Ingen – de er bare reserve'], 0,
  'Brest = tverrskipskrefter, spring = langskipskrefter.');
mc('fort', 'Hvilke krefter tar springene først og fremst opp?',
  ['Langskipskrefter', 'Tverrskipskrefter', 'Rullekrefter', 'Krefter fra fendrene'], 0,
  'Spring = langskipskrefter, brest = tverrskipskrefter.');
mc('fort', 'Hvor mange fortøyningstrosser har et fartøy normalt?',
  ['6', '4', '8', '2'], 0,
  'Baugtrosse, brest, forspring, akterspring, brest og aktertrosse.', { ansImg: 'trosser' });
mc('fort', 'Hva er hensikten med å «sy» en trosse på pullerten?',
  ['At alle trossene kan tas av uavhengig av hverandre', 'At trossen blir dobbelt så sterk', 'At trossen ikke gnager mot gattet', 'At trossen strammes automatisk ved fjære'], 0,
  'Trossen føres gjennom løkken på de som allerede ligger der – viktig når flere fartøy bruker samme pullert.');
mc('fort', 'Når er det vanlig å doble trossene?',
  ['Ved lang liggetid til kai eller mye vind/uvær', 'Alltid ved korte stopp', 'Kun når fartøyet ligger utenpå et annet fartøy', 'Kun ved fjære'], 0,
  'Doble trosser gir ekstra sikkerhet.');
mc('fort', 'Du fortøyer med stramme trosser ved flo. Hva er faren når det blir fjære?',
  ['Fartøyet kan bli hengende i trossene', 'Fartøyet driver fra kaien', 'Fendrene blir klemt flate', 'Ingen fare'], 0,
  'Trossene må justeres med tidevannet. Motsatt: for slakke trosser gir et fartøy som slår mot kaien.');
mc('fort', 'Hva vil det si å kle opp et gatt ved gnag (smerting)?',
  ['Å beskytte trossen der den gnager mot gatt eller kant', 'Å smøre vinsjene', 'Å skjøte to trosser', 'Å legge trossen over pullerten i åttetall'], 0,
  'Smerting beskytter trossen mot gnag og slitasje.');
mc('fort', 'Hva gjør du umiddelbart hvis en trosse er tydelig slitt?',
  ['Dobler trossen og melder fra så den blir byttet', 'Ingenting så lenge den holder', 'Strammer den hardere', 'Kutter den løs'], 0,
  'Skadde trosser skal ikke brukes.');
mc('fort', 'Hva er et gatt?',
  ['En åpning/gjennomføring i skroget eller rekkverket der trosser føres gjennom', 'En pullert på kaien', 'En type fender', 'En vinsj for fortøyning'], 0, '');
mc('fort', 'Hva er hensikten med fendring?',
  ['Støtdemping mellom fartøy og kai – beskytter mot skader', 'Holde fartøyet i ro langskips', 'Hindre at trossene gnager', 'Merke fartøyets side om natten'], 0,
  'Fendrene absorberer kreftene når fartøyet ligger og slår mot kaien.');

/* ───────────── SJØVEISREGLENE ───────────── */

// Flervalg fra øvingsarket (rekkefølgen beholdes, ns = ikke stokk)
mc('sjovei', 'Hvilke farvann gjelder sjøveisreglene for?',
  ['Kun i internasjonalt farvann', 'Kun i nasjonalt farvann', 'I rom sjø og alle tilstøtende farvann som kan befares av sjøgående fartøy', 'Kun i havner og kanaler'], 2,
  'Regel 1(a).', { ns: true });
mc('sjovei', 'Gjelder sjøveisreglene for små fritidsbåter?',
  ['Nei, kun for store kommersielle fartøy', 'Ja, reglene gjelder for alle fartøy', 'Kun hvis båten er over en viss størrelse', 'Bare i internasjonalt farvann'], 1,
  'Regel 1: reglene gjelder for alle fartøy.', { ns: true });
mc('sjovei', 'Hva er hovedpoenget med sjøveisregel 2?',
  ['Å definere god sjømannsskikk', 'Å fastsette straffer for brudd på reglene', 'Å understreke at alle har ansvar for å følge reglene og utvise godt sjømannskap', 'Å beskrive spesifikke navigasjonsteknikker'], 2,
  'Regel 2 – Ansvar.', { ns: true });
mc('sjovei', 'Hvem gjelder ansvaret i sjøveisregel 2 for?',
  ['Kun kapteinen', 'Kun mannskapet', 'Fartøyet, reder, fører og mannskap', 'Kun rederi og kaptein'], 2,
  'Regel 2(a): fartøyet, reder, fører og mannskap.', { ns: true });
mc('sjovei', 'Hva defineres som et «fartøy» ifølge sjøveisregel 3?',
  ['Kun motordrevne båter', 'Enhver farkost, inkludert farkoster uten deplasement, sjøfly og WIG-fartøy', 'Kun seilbåter og større skip', 'Bare fartøy over en viss størrelse'], 1,
  'Regel 3(a).', { ns: true });
mc('sjovei', 'Hva menes med et «fartøy ikke under kommando»?',
  ['Et fartøy som har mistet motorkraft', 'Et fartøy som på grunn av en eller annen spesiell omstendighet er ute av stand til å manøvrere slik som foreskrevet i disse regler', 'Et fartøy uten kaptein', 'Et fartøy som har gått på grunn'], 1,
  'Regel 3(f).', { ns: true });
mc('sjovei', 'Hvilket fartøy har vikeplikt når et maskindrevet fartøy og et seilfartøy møtes?',
  ['Seilfartøyet', 'Det maskindrevne fartøyet', 'Det største fartøyet', 'Fartøyet med høyest fart'], 1,
  'Regel 18(a): et maskindrevet fartøy underveis skal holde av veien for et seilfartøy (unntatt ved innhenting, trange farvann og trafikkseparering).', { ns: true });
mc('sjovei', 'I hvilken situasjon gjelder IKKE regel 18 om ansvar mellom fartøy?',
  ['Ved innhenting (regel 13)', 'I trange farvann (regel 9)', 'Ved kryssende kurser', 'Både a og b er korrekte'], [3, 0],
  'Regel 18 starter med «Unntatt der hvor reglene 9, 10 og 13 krever noe annet». Derfor er d (både a og b) mest korrekt. Øvingsarket markerer a – begge godtas her.', { ns: true });
mc('sjovei', 'Et fartøy som fisker har vikeplikt for:',
  ['Et seilfartøy', 'Et fartøy som ikke er under kommando', 'Et fartøy med begrenset evne til å manøvrere', 'Et maskindrevet fartøy'], [1, 2],
  'Regel 18(c): et fartøy som fisker skal holde av veien for både fartøy ikke under kommando og fartøy med begrenset evne til å manøvrere. Øvingsarket markerer b – både b og c godtas.', { ns: true });

// Ekstra flervalg
mc('sjovei', 'Når regnes et fartøy som innhentende (regel 13)?',
  ['Når det kommer fra en retning mer enn 22,5° aktenfor tvers av det andre', 'Når det kommer rett akterfra (±5°)', 'Når det har høyere fart enn det andre', 'Når det kommer fra mer enn 45° aktenfor tvers'], 0,
  'Regel 13(b): mer enn 22,5° aktenfor tvers. Om natten ser man da bare akterlanternen til det andre fartøyet.');
mc('sjovei', 'Om natten innhenter du et fartøy. Hvilken lanterne ser du på det?',
  ['Bare akterlanternen', 'Begge sidelanternene', 'Topplanternen og grønn sidelanterne', 'Ingen lanterner'], 0,
  'Fra mer enn 22,5° aktenfor tvers ser man ingen av sidelanternene – kun akterlanternen (regel 13 b).', { sup: true });
mc('sjovei', 'Et seilfartøy innhenter et maskindrevet fartøy. Hvem har vikeplikt?',
  ['Seilfartøyet', 'Det maskindrevne fartøyet', 'Begge skal vike til styrbord', 'Det største fartøyet'], 0,
  'Regel 13 går foran regel 18: det innhentende fartøyet skal alltid holde av veien.');
mc('sjovei', 'Du er i tvil om du innhenter et annet fartøy. Hva skal du gjøre?',
  ['Gå ut fra at du innhenter og handle deretter', 'Gå ut fra at det er en kryssende situasjon', 'Holde kurs og fart', 'Kalle opp VTS og vente på svar'], 0,
  'Regel 13(c).');
mc('sjovei', 'Når opphører plikten til å holde av veien for et fartøy du innhenter?',
  ['Når det er endelig passert og klaret', 'Når peilingen endrer seg slik at det blir en kryssende situasjon', 'Når du er på høyde med det', 'Etter 10 minutter'], 0,
  'Regel 13(d): en senere peilingsendring gjør ikke det innhentende fartøyet til et kryssende fartøy.');
mc('sjovei', 'To maskindrevne fartøy møtes på motsatte kurser. Hva skal de gjøre?',
  ['Begge vike til styrbord og passere babord mot babord', 'Begge vike til babord', 'Det minste fartøyet viker', 'Det som har den andre på styrbord side viker'], 0,
  'Regel 14(a).');
mc('sjovei', 'Hva ser du om natten når et fartøy kommer rett mot deg på motsatt kurs?',
  ['Topplanternene overett og/eller begge sidelanternene', 'Kun grønn sidelanterne', 'Kun akterlanternen', 'To røde rundtlysende lanterner'], 0,
  'Regel 14(b).');
mc('sjovei', 'To maskindrevne fartøy har kryssende kurser. Hvem viker (regel 15)?',
  ['Fartøyet som har det andre på sin styrbord side', 'Fartøyet som har det andre på sin babord side', 'Det største fartøyet', 'Begge skal vike til styrbord'], 0,
  'Den som har det andre på styrbord side viker – og skal om mulig unngå å gå forenom det andre.');
mc('sjovei', 'Som vikepliktig fartøy i en kryssende situasjon skal du om mulig unngå å …',
  ['Gå forenom (foran) det andre fartøyet', 'Gå aktenom det andre fartøyet', 'Redusere farten', 'Endre kurs til styrbord'], 0,
  'Regel 15: unngå å gå forenom. Regel 16: handle tidlig og tydelig.');
mc('sjovei', 'Du ser den RØDE sidelanternen til et maskindrevet fartøy på din styrbord baug, med konstant peiling. Hva gjelder?',
  ['Du har vikeplikt – vik tidlig og tydelig, helst til styrbord og aktenom', 'Det andre fartøyet har vikeplikt', 'Begge skal vike til babord', 'Du skal holde kurs og fart'], 0,
  'Fartøyet er på din styrbord side og du ser babord side av det – kryssende situasjon der du skal holde av veien (regel 15/16).');
mc('sjovei', 'Hva betyr konstant peiling og minkende avstand til et annet fartøy?',
  ['Fare for sammenstøt', 'At fartøyene vil passere klar av hverandre', 'At det andre fartøyet innhenter deg', 'At det andre fartøyet ligger for anker'], 0,
  'Regel 7: fare for sammenstøt foreligger hvis kompasspeilingen ikke endrer seg merkbart.', { sup: true });
mc('sjovei', 'Hvordan skal utkikk holdes ifølge regel 5?',
  ['Ved syn og hørsel og alle tilgjengelige midler', 'Kun ved radar og AIS', 'Kun visuelt', 'Ved syn om dagen og radar om natten'], 0,
  'Regel 5: syn, hørsel og alle tilgjengelige midler som er brukbare under rådende omstendigheter.');
mc('sjovei', 'Når gjelder regel 5 om utkikk?',
  ['Under alle siktforhold', 'Kun ved nedsatt sikt', 'Kun om natten', 'Kun i trange farvann'], 0,
  'Regel 4: reglene i avsnitt I gjelder under alle siktforhold.');
mc('sjovei', 'Et fartøy bruker kun radar som utkikk. Er det tilstrekkelig etter regel 5?',
  ['Nei – radar må kombineres med visuell utkikk og hørsel', 'Ja, radar er bedre enn øyne', 'Ja, om natten', 'Ja, hvis radaren har ARPA'], 0,
  'Radar er et viktig hjelpemiddel, men alene er det ikke tilstrekkelig.');
mc('sjovei', 'Hvilken av disse er IKKE en faktor ved fastsettelse av sikker fart (regel 6)?',
  ['Planlagt ankomsttid (ETA)', 'Siktforholdene', 'Trafikktettheten', 'Dypgående i forhold til tilgjengelig dybde'], 0,
  'Regel 6: sikt, trafikktetthet, manøveregenskaper, bakgrunnsbelysning om natten, vind/sjø/strøm og dypgående i forhold til dybden.');
mc('sjovei', 'Hvordan påvirker sterk bakgrunnsbelysning om natten (f.eks. lys på land) sikker fart?',
  ['Den gjør det vanskeligere å se lanterner – farten bør reduseres', 'Den gjør det lettere å se – farten kan økes', 'Den har ingen betydning', 'Den gjelder kun fartøy uten radar'], 0,
  'Bakgrunnsbelysning kan skjule lanterner og gjøre det vanskelig å anslå avstand og fart.');
mc('sjovei', 'En seilbåt går for seil og motor samtidig. Hva regnes den som?',
  ['Maskindrevet fartøy', 'Seilfartøy', 'Fartøy med begrenset evne til å manøvrere', 'Fartøy ikke under kommando'], 0,
  'Regel 3(c): et seilfartøy som bruker maskineri er et maskindrevet fartøy.');
mc('sjovei', 'Et fartøy driver med undervannsarbeid og kan ikke manøvrere fritt. Hva er det etter regel 3?',
  ['Fartøy med begrenset evne til å manøvrere', 'Fartøy ikke under kommando', 'Fartøy som holder på med å fiske', 'Fartøy hemmet av sin dypgang'], 0,
  'Andre fartøy må være ekstra oppmerksomme og holde av veien.');
mc('sjovei', 'Hvilke signaler viser et fartøy ikke under kommando?',
  ['To røde rundtlysende lanterner / to svarte kuler loddrett', 'Rød–hvit–rød lanterner', 'Tre røde lanterner loddrett', 'Grønn over hvit lanterne'], 0,
  'Fartøy ikke under kommando: to røde lanterner (natt) eller to svarte kuler (dag).');
mc('sjovei', 'Hvilke lanterner viser et fartøy med begrenset evne til å manøvrere?',
  ['Rød–hvit–rød loddrett', 'To røde loddrett', 'Grønn over hvit', 'Rød over hvit'], 0,
  'Begrenset evne til å manøvrere: rød–hvit–rød (eller tilsvarende dagsignal).');
mc('sjovei', 'Hva er den viktigste forskjellen mellom «ikke under kommando» og «begrenset evne til å manøvrere»?',
  ['Årsaken: akutt havari/teknisk feil vs. pågående arbeid eller aktivitet', 'Fartøyets størrelse', 'Om fartøyet har los om bord', 'Det er ingen forskjell'], 0,
  'NUC: uforutsett (maskinstopp, rorfeil). RAM: planlagt arbeid (kabellegging, sleping, minerydding).');
mc('sjovei', 'Et fartøy fisker med liner på slep (dorging). Regnes det som et «fartøy som holder på med å fiske»?',
  ['Nei – redskapet begrenser ikke manøvreringsevnen', 'Ja, alltid', 'Ja, hvis det er over 20 m', 'Kun om natten'], 0,
  'Regel 3(d): omfatter ikke fartøy som fisker med liner på slep eller redskap som ikke begrenser manøvreringsevnen.');
mc('sjovei', 'Hvilken regel gir rom for å avvike fra reglene for å unngå umiddelbar fare?',
  ['Regel 2(b)', 'Regel 5', 'Regel 13(c)', 'Regel 20(a)'], 0,
  'Regel 2(b): særlige omstendigheter kan gjøre det nødvendig å avvike fra reglene for å unngå umiddelbar fare.');
mc('sjovei', 'Under hvilke forhold gjelder regel 20 om lanterner og signalfigurer?',
  ['I all slags vær', 'Kun om natten', 'Kun ved nedsatt sikt', 'Kun i internasjonalt farvann'], 0,
  'Regel 20(a).');
mc('sjovei', 'Du seiler om dagen og kommer inn i tett tåke. Hva sier regel 20 om lanternene?',
  ['De skal vises også fra soloppgang til solnedgang ved nedsatt sikt', 'De skal ikke vises før solnedgang', 'Kun topplanternen skal tennes', 'Lanterner er bare påbudt for fartøy over 50 m'], 0,
  'Regel 20(c).');
mc('sjovei', 'Sant eller usant: Regel 20 krever lanterner KUN mellom solnedgang og soloppgang.',
  ['Usant', 'Sant'], 0,
  'Lanterner skal også vises ved nedsatt sikt, og kan vises ellers når det anses nødvendig.', { ns: true });
mc('sjovei', 'Du fører et maskindrevet fartøy og møter et fartøy som holder på med å fiske. Hvem viker?',
  ['Du – det maskindrevne fartøyet', 'Fiskefartøyet', 'Det minste fartøyet', 'Den som har den andre på babord side'], 0,
  'Regel 18(a).');
mc('sjovei', 'Hvilket fartøy må et seilfartøy underveis holde av veien for (regel 18 b)?',
  ['Et fartøy som holder på med å fiske', 'Et maskindrevet fartøy underveis', 'Et sjøfly på vannet', 'Et mindre seilfartøy'], 0,
  'Seilfartøy viker for fartøy ikke under kommando, med begrenset evne til å manøvrere og fartøy som fisker.');
mc('sjovei', 'I et trangt farvann (regel 9): hvilket fartøy skal et seilfartøy ikke hindre?',
  ['Et fartøy som bare kan navigere trygt innenfor leden', 'Alltid det største fartøyet', 'Fartøy med los om bord', 'Ingen – seilfartøyet har alltid prioritet'], 0,
  'Regel 9: seilfartøy og fartøy under 20 m skal ikke hindre fartøy som bare kan navigere trygt i leden.', { sup: true });

// Tekstoppgaver, kap. 1 del A
tx('sjovei', 'Forklar kort hva som menes med «tilstøtende farvann» i sjøveisregel 1.',
  'Farvann som henger sammen med rom sjø og kan befares av sjøgående fartøy – f.eks. fjorder, sund, havner og elver med forbindelse til havet. Sjøveisreglene gjelder også der (i tillegg kan lokale særregler gjelde, jf. regel 1 b).\n\n(Øvingsarket: «områder utenfor territorialfarvannet der nasjonale regler fortsatt kan gjelde, men internasjonale sjøveisregler er også relevante».)',
  ['forbindelse|henger sammen|tilknyttet|tilstøt', 'sjøgående|befares', 'fjord|havn|elv|sund|kanal']);
tx('sjovei', 'Nevn tre typer fartøy som må følge sjøveisreglene.',
  '• Fritidsbåter\n• Kommersielle skip\n• Fiskefartøy\n(Alle fartøy – også krigsskip, seilbåter, sjøfly og WIG-fartøy.)',
  ['fritid', 'kommersiell|lasteskip|handelsskip|passasjer', 'fisk']);
tx('sjovei', 'Du seiler en liten seilbåt i en fjord. Er du pliktig til å følge sjøveisreglene? Begrunn svaret.',
  'Ja. Sjøveisreglene gjelder for alle fartøy (regel 1), uansett størrelse. En fjord er tilstøtende farvann som kan befares av sjøgående fartøy, så reglene gjelder også der. Du har dermed ansvar for vikeplikt, lanterner og godt sjømannskap.',
  ['=ja', 'alle fartøy|alle', 'regel 1|=1', 'tilstøtende|fjord']);
tx('sjovei', 'Et fartøy følger alle sjøveisreglene til punkt og prikke, men tar ikke hensyn til tett tåke som krever ekstra forsiktighet. Har mannskapet oppfylt forpliktelsene sine etter regel 2? Begrunn.',
  'Nei. Regel 2 krever at man i tillegg til reglene utviser godt sjømannskap og tar hensyn til de særlige omstendighetene. I tett tåke må mannskapet redusere farten, bruke lydsignaler og forsterke utkikken. Å unnlate dette er mangel på aktsomhet.',
  ['=nei', 'regel 2|sjømannskap|sjømannsskikk|aktsom', 'reduser|=fart|farten', 'lydsignal|utkikk|radar']);
tx('sjovei', 'En kaptein bryter en spesifikk regel for å unngå en kollisjon i en nødsituasjon. Kan dette forsvares under regel 2? Forklar.',
  'Ja, etter regel 2(b): ved tolking og etterlevelse av reglene skal det tas hensyn til alle farer for navigeringen og sammenstøt, og til særlige omstendigheter (bl.a. fartøyets manøvreringsbegrensninger) som kan gjøre det nødvendig å avvike fra reglene for å unngå umiddelbar fare.',
  ['=ja', '2(b)|2 b|2b|regel 2', 'umiddelbar fare|unngå|fare', 'særlige omstendigheter|omstendighet|avvik']);
tx('sjovei', 'Forklar kort forskjellen mellom et «fartøy med begrenset evne til å manøvrere» og et «fartøy ikke under kommando».',
  'Begrenset evne til å manøvrere: begrensningen skyldes pågående arbeid/aktivitet, kan være planlagt og vedvarende (kabellegging, sleping, minerydding). Signal: rød–hvit–rød lanterner / tilsvarende dagsignal.\n\nIkke under kommando: akutt havari eller teknisk feil, midlertidig og uforutsett (maskinstopp, rorfeil). Signal: to røde lanterner / to svarte kuler.\n\nBegge har prioritet over fartøy som kan manøvrere normalt.',
  ['arbeid|aktivitet|planlagt', 'havari|teknisk|maskinstopp|rorfeil|uforutsett', 'rød-hvit-rød|rød–hvit–rød|rød hvit rød', 'to røde|svarte kuler|to kuler']);
tx('sjovei', 'Gi to eksempler på hva som kan regnes som et «fartøy som holder på med å fiske» etter regel 3.',
  'Regel 3(d): ethvert fartøy som fisker med garn, liner, trål eller andre fiskeredskaper som begrenser manøvreringsevnen (men ikke liner på slep/dorg).\n• En tråler som sleper trål\n• Et fartøy som setter eller trekker garn',
  ['trål', 'garn', 'redskap|line|not', 'begrenser|manøvrer']);
tx('sjovei', 'Et fartøy driver med undervannsarbeid og kan ikke manøvrere fritt. Hvilken kategori faller det inn under etter regel 3, og hva betyr det for andre fartøy?',
  'Fartøy med begrenset evne til å manøvrere. Andre fartøy må være ekstra oppmerksomme og har vikeplikt for å unngå sammenstøt.',
  ['begrenset evne|begrenset', 'vikeplikt|holde av veien|vike', 'oppmerksom|avstand']);
tx('sjovei', 'En seilbåt bruker motoren i tillegg til seilene. Hvordan skal den kategoriseres etter regel 3, og hvorfor er dette viktig?',
  'Den regnes som et maskindrevet fartøy. Det er viktig fordi det endrer hvilke vikepliktsregler som gjelder – den mister «seilfartøyets» rettigheter og må følge reglene for maskindrevne fartøy (og føre riktige signaler).',
  ['maskindrevet|motorfartøy|motordrevet', 'vikeplikt|regler']);

// Tekstoppgaver, kap. 1 del B
tx('sjovei', 'Hvilke metoder skal et fartøy bruke for å holde utkikk ifølge regel 5?',
  'Ordentlig utkikk ved syn og hørsel, så vel som ved alle tilgjengelige midler som er brukbare under de rådende omstendigheter og forhold, for å kunne foreta en fullstendig vurdering av situasjonen og faren for sammenstøt.',
  ['=syn', 'hørsel', 'alle tilgjengelige|tilgjengelige midler', 'vurdering|sammenstøt']);
tx('sjovei', 'Under hvilke omstendigheter gjelder regel 5 om utkikk?',
  'Alltid. Etter regel 4 gjelder reglene i dette avsnittet under alle siktforhold.',
  ['alltid|alle siktforhold', 'regel 4|siktforhold']);
tx('sjovei', 'Hva er hovedformålet med å holde utkikk ifølge regel 5?',
  'Å kunne foreta en fullstendig vurdering av situasjonen og faren for sammenstøt – og dermed unngå sammenstøt.',
  ['vurdering|oversikt', 'sammenstøt|kollisjon']);
tx('sjovei', 'Drøft hvordan «alle tilgjengelige midler» for utkikk kan tolkes i moderne navigasjon.',
  'Mannskapet skal kombinere tradisjonell visuell (og auditiv) utkikk med teknologiske hjelpemidler som radar, AIS, ECDIS og annet navigasjonsutstyr for å ha full oversikt og unngå kollisjoner. Teknologi gir store fordeler, men krever opplæring og må ikke føre til at visuell observasjon utelates.',
  ['radar', '=ais', 'ecdis|elektronisk|kartplotter', 'visuell|=syn|øyne', 'kombin|i tillegg|sammen', 'opplær|ikke utelat|ikke erstatt']);
tx('sjovei', 'Et fartøy bruker kun radar for utkikk. Er dette tilstrekkelig etter regel 5? Begrunn.',
  'Nei. Radar er et viktig verktøy, men må kombineres med visuell utkikk (og hørsel) for at alle potensielle farer skal oppdages og håndteres riktig. Radar alene er ikke tilstrekkelig.',
  ['=nei', 'visuell|=syn|hørsel', 'kombin|i tillegg|alene']);
tx('sjovei', 'Definer begrepet «sikker fart» etter sjøveisregel 6.',
  'Ethvert fartøy skal alltid gå med sikker fart slik at det kan manøvreres riktig og effektivt for å unngå sammenstøt, og kan stoppes på en distanse som passer til de rådende omstendigheter og forhold.',
  ['alltid', 'manøvrer|unngå sammenstøt', 'stopp', 'distanse|avstand', 'rådende|omstendighet|forhold']);
tx('sjovei', 'Nevn og forklar minst fem faktorer som skal tas hensyn til ved fastsettelse av sikker fart.',
  '• Siktforholdene – tilpass farten ved f.eks. tåke\n• Trafikktettheten – mye trafikk i trangt farvann krever lavere fart\n• Fartøyets manøveregenskaper – stoppedistanse og svingeevne under rådende forhold\n• Vind-, sjø- og strømforhold, og nærliggende farer\n• Dypgående i forhold til tilgjengelig dybde\n• Bakgrunnsbelysning om natten (lys på land, refleks fra egne lanterner)',
  ['sikt', 'trafikk', 'manøver|stopp|sving', 'vind|sjø|strøm', 'dypgående|dybde', 'bakgrunnsbelysning|lys']);
tx('sjovei', 'Forklar sammenhengen mellom et fartøys manøvreringsevne og valg av sikker fart.',
  'Jo bedre fartøyet kan manøvrere (kort stoppedistanse, god svingeevne), desto høyere kan farten være. Ved redusert manøvreringsevne eller ugunstige forhold må farten senkes for å ha nok tid og avstand til å reagere og unngå farer.',
  ['manøvrer', 'redusert|senke|lavere|ned', 'tid|reager', 'stopp|sving']);
tx('sjovei', 'Hvordan kan bakgrunnsbelysning om natten påvirke vurderingen av sikker fart?',
  'Sterk bakgrunnsbelysning kan gjøre det vanskelig å se andre fartøys lanterner, vurdere avstander og hastigheter, og kan gi blending. For å kompensere bør farten senkes, så man får nok tid til å vurdere og reagere.',
  ['vanskelig|synlighet|=se', 'lantern|lys', 'avstand|vurdere|blend', 'reduser|senke|lavere|=fart']);
tx('sjovei', 'Du er kaptein på et lasteskip som nærmer seg en travel havn i tett tåke. Hvilke faktorer vil du vurdere for å bestemme sikker fart, og hvordan justerer du farten?',
  'Jeg senker farten betydelig så jeg har tid og plass til å oppdage og reagere på farer. Jeg bruker radar, AIS og navigasjonsutstyret aktivt, forsterker utkikken (syn og hørsel) og gir lydsignaler. Jeg tar hensyn til fartøyets manøvreringsevne/stoppedistanse, trafikktettheten i havnen og vær-/strømforholdene.',
  ['senke|reduser|lav', 'radar', '=ais', 'utkikk|lydsignal', 'manøvrer|stopp', 'trafikk']);
tx('sjovei', 'Et fartøy nærmer seg et annet aktenfra. Ved hvilken vinkel regnes det som innhenting etter regel 13?',
  'Når det kommer fra en retning mer enn 22,5° aktenfor tvers av det andre fartøyet.',
  ['22,5|22.5', 'aktenfor tvers|akterut for tvers|aktenfor']);
tx('sjovei', 'Et seilfartøy innhenter et maskindrevet fartøy. Hvem har vikeplikt, og hvorfor?',
  'Seilfartøyet. Regel 13(a): ethvert fartøy som innhenter et annet skal holde av veien for det som innhentes. Regel 13 går foran regel 18.',
  ['seilfartøy|seilbåt', '13', 'innhent', '18|foran|uansett']);
tx('sjovei', 'Når opphører et fartøys status som «innhentende fartøy» etter regel 13?',
  'Først når det er endelig passert og klaret. Regel 13(d): en senere peilingsendring gjør ikke det innhentende fartøyet til et kryssende fartøy, og fritar det ikke fra plikten til å holde seg klar.',
  ['passert', 'klar', 'peiling']);
tx('sjovei', 'Et fartøy innhenter et annet på styrbord side. Etter passering ønsker det å krysse kursen til det innhentede fartøyet. Hvilke regler gjelder nå?',
  'Fartøyet er fortsatt innhentende etter regel 13(d) – peilingsendringen gjør det ikke til et kryssende fartøy (regel 15). Det har vikeplikt til det innhentede fartøyet er endelig passert og klaret, og må derfor ikke krysse kursen før det er godt klar. Regel 8 (tidlig og tydelig manøver, god avstand) gjelder også.\n\n(Øvingsarket viser til regel 13 og 9/15.)',
  ['13', 'innhent|vikeplikt|holde av veien', 'passert|klar', 'peiling|kryss']);
tx('sjovei', 'Hvordan skal et fartøy manøvrere for å unngå kollisjon når det innhenter et annet?',
  'Det innhentende fartøyet har hele ansvaret. Det må justere kurs og/eller fart for å passere trygt og på god avstand – på babord eller styrbord side. Lydsignaler kan brukes for å varsle intensjoner. Det innhentede fartøyet skal holde kurs og fart.',
  ['ansvar|vikeplikt', 'kurs', '=fart|farten', 'avstand', 'lydsignal|signal|vhf', 'holde kurs|innhentede']);
tx('sjovei', 'Et fartøy er i tvil om det er innhentende eller ikke. Hva skal det gjøre ifølge regel 13?',
  'Regel 13(c): gå ut fra at det innhenter, og handle i samsvar med det.',
  ['gå ut fra|anta|går ut fra', 'innhent']);
tx('sjovei', 'To maskindrevne fartøy styrer mot hverandre på motsatte kurser. Hva skal fartøyene gjøre?',
  'Regel 14(a): begge skal vike til styrbord, slik at de passerer hverandre på babord side (babord mot babord).',
  ['begge', 'styrbord', 'babord']);
tx('sjovei', 'Når anses to fartøy å styre «nesten motsatte kurser» etter regel 14?',
  'Regel 14(b): når et fartøy ser det andre forut eller nesten forut – om natten med topplanternene overett eller nesten overett og/eller begge sidelanternene, og om dagen under tilsvarende synsvinkel.\nRegel 14(c): er man i tvil, skal man gå ut fra at situasjonen er oppstått.',
  ['forut', 'topplantern|toplantern|topplys', 'overett|over ett', 'sidelantern|begge']);
tx('sjovei', 'Du observerer et annet maskindrevet fartøy rett forut. Hvilke visuelle indikasjoner om natten bekrefter at dere er på motsatte kurser?',
  'Topplanternene overett eller nesten overett og/eller begge sidelanternene (rød og grønn) synlige.',
  ['topplantern|toplantern|topplys', 'overett|over ett|på linje', 'begge sidelantern|rød og grønn|begge']);
tx('sjovei', 'To fartøy møtes på motsatte kurser. Hva gjør du hvis du er i tvil om det faktisk er en slik situasjon?',
  'Regel 14(c): gå ut fra at situasjonen er oppstått og handle deretter – vik til styrbord.',
  ['gå ut fra|anta|går ut fra', 'styrbord']);
tx('sjovei', 'Forklar hvorfor kursendringen etter regel 14 må gjøres «tydelig».',
  'En tydelig kursendring viser klart hva fartøyet gjør, gir det andre fartøyet trygghet til å utføre sin manøver, og minimerer risikoen for misforståelser som kan føre til kollisjon. Små, gradvise endringer er vanskelige å oppfatte visuelt og på radar.',
  ['tydelig|klar|stor', 'forstå|misforståelse|oppfatte|se', 'intensjon|trygghet|andre fartøy']);
tx('sjovei', 'To maskindrevne fartøy nærmer seg hverandre på kryssende kurser. Hvilket fartøy skal vike etter regel 15?',
  'Fartøyet som har det andre på sin styrbord side skal holde av veien, og skal – såfremt omstendighetene tillater det – unngå å gå forenom det andre fartøyet.',
  ['styrbord side|på sin styrbord|styrbord', 'holde av veien|vike|viker', 'forenom|foran']);
tx('sjovei', 'I en kryssende situasjon – hvilken handling bør det vikepliktige fartøyet foreta?',
  'Regel 16: handle tidlig og tydelig ved å endre kurs og/eller fart – helst ved å vike til styrbord og passere aktenom det andre fartøyet. Om nødvendig kan man kalle opp og kommunisere med det andre fartøyet.',
  ['tidlig|raskt', 'tydelig|vesentlig', 'styrbord', 'aktenom|bak|akterut', '=fart|farten']);
tx('sjovei', 'Du er vakthavende på et maskindrevet fartøy og ser et annet maskindrevet fartøy på din styrbord side med konstant peiling og minkende avstand. Hva er ditt ansvar etter regel 15?',
  'Det er fare for sammenstøt, og jeg har det andre fartøyet på min styrbord side – jeg skal holde av veien og om mulig ikke gå forenom det. Jeg handler tidlig og tydelig: reduserer farten og/eller legger til styrbord, slik at jeg går aktenom det andre fartøyet.',
  ['vikeplikt|holde av veien|vike|viker', 'styrbord', '=fart|farten|reduser', 'aktenom|bak|akterut', 'tidlig|tydelig']);
tx('sjovei', 'Du navigerer et maskindrevet fartøy og observerer et annet maskindrevet fartøy som krysser fra babord til styrbord. Hvilken handling bør du foreta?',
  'Det andre fartøyet har meg på sin styrbord side og har vikeplikt; jeg er kursholder (regel 17) og skal holde kurs og fart og følge nøye med. Ser det ikke ut til å vike, gir jeg minst fem korte støt og kaller det opp på VHF for å få intensjonene. Blir det nødvendig, manøvrerer jeg selv for å unngå sammenstøt (unngå å gå til babord for et fartøy på min babord side).\n\n(Øvingsarket: «Gitt at fartøyet bryter regel 15 og passerer foran meg, vil jeg avpasse farten og endre kurs … kalle opp det andre fartøyet … ved behov lydhorn.»)',
  ['kursholder|holde kurs|vikeplikt', '=fart|farten', 'fem korte|lydsignal|lydhorn|signal', '=vhf|kalle opp|kaller opp', 'manøvrer|unngå sammenstøt|endre kurs']);
tx('sjovei', 'Nevn to situasjoner der regel 18 ikke gjelder, og forklar hvorfor.',
  '• Regel 9 – trange farvann: fartøy som bare kan navigere trygt i leden har prioritet, så et seilfartøy må f.eks. ikke hindre et maskindrevet fartøy der.\n• Regel 13 – innhenting: et seilfartøy som innhenter et maskindrevet fartøy har vikeplikt; regel 13 trumfer regel 18.\n(Regel 10 – trafikkseparering – er også unntatt.)',
  ['regel 9|=9|trange farvann|trangt', 'regel 13|=13|innhent', 'trumfer|går foran|unntatt|prioritet']);
tx('sjovei', 'Du fører et maskindrevet fartøy og ser et fartøy som fisker på din styrbord side. Beskriv forpliktelsene dine etter regel 18.',
  'Regel 18(a): et maskindrevet fartøy underveis skal holde av veien for et fartøy som holder på med å fiske. Jeg holder god avstand, tar hensyn til redskapene (garn/trål) og går eventuelt rundt.',
  ['holde av veien|vike|vikeplikt', 'avstand|klar', 'redskap|garn|trål|rundt']);
tx('sjovei', 'Under hvilke forhold gjelder sjøveisregel 20?',
  'Regel 20(a): reglene i denne delen skal følges i all slags vær.',
  ['all slags vær|alt vær|alle værforhold|alle vær']);
tx('sjovei', 'Du seiler om dagen i klart vær og møter plutselig tett tåke. Hva gjør du med fartøyets lys etter regel 20?',
  'Tenner lanternene. Regel 20(c): lanterner som er foreskrevet skal også vises fra soloppgang til solnedgang under nedsatt sikt, og kan vises ellers når det anses nødvendig.',
  ['tenne|tenner|slå på|skru på', 'lantern|lys', 'nedsatt sikt|soloppgang|dagtid|dag']);
tx('sjovei', 'Sant eller usant: Regel 20 krever at fartøy viser lysene i regel 23–31 kun mellom solnedgang og soloppgang. Begrunn.',
  'Usant. Lanterner kreves også ved nedsatt sikt (fra soloppgang til solnedgang), og kan vises i andre situasjoner når det anses nødvendig.',
  ['usant', 'nedsatt sikt|tåke']);

/* ───────────── SMCP ───────────── */

tx('smcp', 'Hva står forkortelsen SMCP for?',
  'Standard Marine Communication Phrases.',
  ['standard', 'marine', 'communication', 'phrases']);
tx('smcp', 'Hva er hensikten med SMCP?',
  'SMCP ble laget for å forbedre sikkerheten til sjøs ved å fremme presis, klar og entydig kommunikasjon mellom mannskap, fartøy og landbaserte tjenester (f.eks. havnekontroll og redningstjenester).',
  ['sikkerhet', 'presis|klar|entydig|standard', 'kommunikasjon|misforståelse', 'land|mannskap|fartøy']);
tx('smcp', 'SMCP skal dekke tre hovedbehov for sikkerhetsrelatert kommunikasjon. Mellom hvem foregår kommunikasjonen?',
  '• Skip – land (navigasjon, anløp, nødsituasjoner)\n• Skip – skip (unngå kollisjoner, samarbeid ved farer)\n• Om bord på skipet (daglige operasjoner og nødsituasjoner)',
  ['land|shore', 'skip-skip|skip til skip|mellom skip|ship-to-ship|skip–skip', 'om bord|intern|on-board|ombord']);
tx('smcp', 'List opp alle message markers i SMCP. Hvor i setningen skal markøren plasseres?',
  'Åtte message markers:\n(i) Instruction\n(ii) Advice\n(iii) Warning\n(iv) Information\n(v) Question\n(vi) Answer\n(vii) Request\n(viii) Intention\n\nMarkøren skal alltid plasseres i starten av setningen.',
  ['instruction', 'advice', 'warning', 'information', 'question', 'answer', 'request', 'intention', 'start|begynnelse|først|foran']);
tx('smcp', 'Hvor brukes kommunikasjonen i del A2 av SMCP? Hvem kommuniserer under A2/1 og A2/3?',
  'A2 omhandler kommunikasjon om bord (On-board communication phrases).\n• A2/1 – Standard wheel orders: navigatør og rormann\n• A2/3 – Pilot on the bridge: navigatør og los',
  ['om bord|on-board|ombord', 'rormann|helmsman', '=los|pilot']);
tx('smcp', 'Hva omhandler del B i SMCP, når brukes B1/1, og hvilke punkter er det under B1/1.1?',
  'Del B: standard sikkerhetsrelaterte fraser om bord.\nB1/1 brukes ved vaktoverlevering.\nB1/1.1 har tre punkter: Position, Movements og Draft.',
  ['vaktoverlevering|handing over|overlevering', 'position', 'movement', 'draft']);
tx('smcp', 'Hva inneholder «Appendix to A1» eksempler på?',
  'Eksempler på bl.a. MAYDAY- og PAN-meldinger.',
  ['mayday', '=pan|pan-pan|pan-melding']);

mc('smcp', 'Hva står SMCP for?',
  ['Standard Marine Communication Phrases', 'Standard Maritime Control Procedures', 'Ship Message Communication Protocol', 'Safety Marine Communication Plan'], 0, '');
mc('smcp', 'Hvor mange message markers finnes i SMCP?',
  ['8', '4', '6', '10'], 0,
  'Instruction, Advice, Warning, Information, Question, Answer, Request, Intention.');
mc('smcp', 'Hvor i setningen skal en message marker plasseres?',
  ['I starten av setningen', 'På slutten av setningen', 'Hvor som helst', 'Den skal ikke uttales, bare tenkes'], 0, '');
mc('smcp', 'Hvilken av disse er IKKE en message marker i SMCP?',
  ['Order', 'Advice', 'Intention', 'Request'], 0,
  'De åtte er Instruction, Advice, Warning, Information, Question, Answer, Request og Intention.');
mc('smcp', 'Hva står under A1/1.2.2.4?',
  ['Received your MAYDAY', 'I will act as On-scene Co-ordinator', 'MAYDAY position is not correct', 'What is the condition of person(s)?'], 0,
  'A1/1.2 Search and Rescue communication.');
mc('smcp', 'Hva står under A1/1.2.3.1?',
  ['I will act as On-scene Co-ordinator', 'Received your MAYDAY', 'MAYDAY position is not correct', 'Go to your lifeboat stations'], 0, '');
mc('smcp', 'Hva står under A1/1.2.3.4?',
  ['MAYDAY position is not correct', 'Received your MAYDAY', 'I will act as On-scene Co-ordinator', 'Anchoring is prohibited'], 0, '');
mc('smcp', 'Hva står under A1/1.1.8.1?',
  ['I am / MV … under attack by pirates', 'Fishing gear has fouled my propeller(s)', 'Embarkation is not possible', 'What is the condition of person(s)?'], 0,
  'A1/1.1 Distress communication.');
mc('smcp', 'Hva står under A1/1.1.11.13?',
  ['What is the condition of person(s)?', 'I am under attack by pirates', 'Received your MAYDAY', 'Wait for the tug(s) in position …'], 0, '');
mc('smcp', 'Hva står under A1/3.2.5.7.3?',
  ['Fishing gear has fouled my propeller(s)', 'Difficult tow from … to … Wide berth requested', 'Gunnery / rocket firing exercises in area …', 'Ice / iceberg(s) in position …'], 0,
  'A1/3.2 Navigational warnings.');
mc('smcp', 'Hva står under A1/3.2.5.2.2?',
  ['Difficult tow from … to … Wide berth requested', 'Fishing gear has fouled my propeller(s)', 'Your place in convoy is number …', 'Anchoring is prohibited'], 0, '');
mc('smcp', 'Hva handler A1/3.2.5.6.1 om?',
  ['Skyte-/rakett-/missil-/torpedoøvelser i et område – wide berth requested', 'Is og isfjell', 'Vanskelig slep', 'Piratangrep'], 0,
  '«Gunnery / rocket firing / missile / torpedo / underwater ordnance exercises in area bounded by … Wide berth requested».');
mc('smcp', 'Hva står under A1/4.2.23 (Pilotage)?',
  ['Embarkation is not possible', 'Keep the sea on your port quarter / starboard quarter', 'Wait for the tug(s) in position …', 'Anchoring is prohibited'], 0, '');
mc('smcp', 'Hva står under A1/4.2.17 (Pilotage)?',
  ['Keep the sea on your port quarter / starboard quarter', 'Embarkation is not possible', 'Wait for the tug(s) in position …', 'Received your MAYDAY'], 0, '');
mc('smcp', 'Hva står under A1/4.3.4.2?',
  ['Wait for the tug(s) in position …', 'Embarkation is not possible', 'Your place in convoy is number …', 'Go to your lifeboat stations'], 0, '');
mc('smcp', 'Hva står under A1/6.2.3.2.3?',
  ['Anchoring is prohibited', 'Your place in convoy is number …', 'Ice / iceberg(s) in position …', 'MAYDAY position is not correct'], 0,
  'A1/6.2 Phrases for providing VTS services.');
mc('smcp', 'Hva står under A1/6.2.3.6.5?',
  ['Your place in convoy is number …', 'Anchoring is prohibited', 'Ice / iceberg(s) in position …', 'Wait for the tug(s) in position …'], 0, '');
mc('smcp', 'Hva står under A1/6.2.1.1.2?',
  ['Ice / iceberg(s) in position … / area around …', 'Anchoring is prohibited', 'Difficult tow from …', 'Fishing gear has fouled my propeller(s)'], 0, '');
mc('smcp', 'Hva omhandler B2/3?',
  ['Fire protection and fire fighting', 'Evacuation and boat drill', 'Handing over the watch', 'Anchoring'], 0, '');
mc('smcp', 'Hva står under B2/3.2.1.5.2?',
  ['No, fire (in …) not under control (yet)', 'Cool down … with water and report', 'Go to your lifeboat stations', 'Fire is under control'], 0, '');
mc('smcp', 'Hva står under B2/3.2.3.10?',
  ['Cool down … with water and report', 'No, fire not under control (yet)', 'Go to your lifeboat stations', 'Received your MAYDAY'], 0, '');
mc('smcp', 'Hva står under B4/1.2.4.2.6?',
  ['Go to your lifeboat stations', 'Cool down … with water and report', 'Embarkation is not possible', 'Abandon vessel'], 0, '');
mc('smcp', 'Hva omhandler B4/2?',
  ['Evacuation and boat drill', 'Fire protection and fire fighting', 'Standard wheel orders', 'VTS Standard Phrases'], 0, '');
mc('smcp', 'Når brukes kommunikasjonen under B1/1?',
  ['Ved vaktoverlevering', 'Ved ankring', 'Ved brannøvelse', 'Ved kommunikasjon med VTS'], 0,
  'B1/1.1 har tre punkter: Position, Movements og Draft.');
mc('smcp', 'Hvilke tre punkter finnes under B1/1.1?',
  ['Position, Movements, Draft', 'Course, Speed, Heading', 'Weather, Traffic, Pilot', 'Engine, Rudder, Anchor'], 0, '');
mc('smcp', 'Hvem kommuniserer under A2/1 – Standard wheel orders?',
  ['Navigatør og rormann', 'Navigatør og los', 'Skip og VTS', 'Bro og maskin'], 0, '');
mc('smcp', 'Hvem kommuniserer under A2/3 – Pilot on the bridge?',
  ['Navigatør og los', 'Navigatør og rormann', 'Skip og VTS', 'Skip og skip'], 0, '');
mc('smcp', 'Hva inneholder «Appendix to A1» eksempler på?',
  ['MAYDAY- og PAN-meldinger', 'Ror- og maskinordrer', 'Vaktoverlevering', 'Ankringsprosedyrer'], 0, '');
mc('smcp', 'Hvilke tre kommunikasjonsbehov dekker SMCP?',
  ['Skip–land, skip–skip og om bord', 'Skip–fly, skip–land og skip–satellitt', 'Kun nødkommunikasjon', 'Kun kommunikasjon med los'], 0, '');

/* ───────────── IALA (ikke besvart i arket – se PP) ───────────── */

mc('iala', 'Hvilken IALA-region tilhører Norge?',
  ['Region A', 'Region B', 'Region C', 'Norge har egen ordning'], 0,
  'Europa, Afrika, store deler av Asia og Oseania bruker region A. Amerika, Japan, Korea og Filippinene bruker region B.', { sup: true });
mc('iala', 'Region A: hvilken farge har et babord sidemerke (i lateralsystemets hovedretning)?',
  ['Rødt', 'Grønt', 'Gult', 'Svart og gult'], 0,
  'Region A: rødt til babord, grønt til styrbord når du følger lateralsystemets hovedretning.', { sup: true });
mc('iala', 'Hvilket toppmerke har et styrbord sidemerke i region A?',
  ['Grønn kjegle med spissen opp', 'Rød sylinder', 'To svarte kuler', 'Gult kryss'], 0,
  'Styrbord: grønt, kjegle med spissen opp. Babord: rødt, sylinder.', { sup: true });
mc('iala', 'Et nord-kardinalmerke har toppmerke …',
  ['To svarte kjegler med spissene opp', 'To svarte kjegler med spissene ned', 'To kjegler med basisene mot hverandre', 'To kjegler med spissene mot hverandre'], 0,
  'Nord: spisser opp (svart over gult). Sør: spisser ned (gult over svart). Øst: basis mot basis (svart-gult-svart). Vest: spiss mot spiss (gult-svart-gult).', { sup: true });
mc('iala', 'Et vest-kardinalmerke har toppmerke …',
  ['To kjegler med spissene mot hverandre', 'To kjegler med basisene mot hverandre', 'To kjegler med spissene opp', 'To kjegler med spissene ned'], 0,
  'Vest: spiss mot spiss («timeglass»), gult-svart-gult.', { sup: true });
mc('iala', 'Du ser et nord-kardinalmerke. Hvor er farvannet trygt?',
  ['Nord for merket', 'Sør for merket', 'Øst for merket', 'På begge sider'], 0,
  'Kardinalmerket viser på hvilken side du skal passere – nord-merke: passer nord for det.', { sup: true });
mc('iala', 'Hvilken lyskarakter har et øst-kardinalmerke?',
  ['Hvitt, 3 (hurtig)blink', 'Hvitt, 9 blink', 'Hvitt, 6 blink + ett langt', 'Kontinuerlig hvitt hurtigblink'], 0,
  'Tenk klokka: Ø = 3, S = 6 (+ ett langt), V = 9, N = kontinuerlig.', { sup: true });
mc('iala', 'Hvordan ser et merke for isolert fare ut?',
  ['Svart med rødt bånd, toppmerke to svarte kuler', 'Rødt og hvitt loddrett stripet, én rød kule', 'Gult med gult kryss', 'Svart og gult med to kjegler'], 0,
  'Isolert fare: liten fare med farbart vann rundt. Lys: hvitt, gruppe 2 blink.', { sup: true });
mc('iala', 'Hva betyr et merke med røde og hvite loddrette striper og én rød kule som toppmerke?',
  ['Sikkert vann (farbart vann rundt merket)', 'Isolert fare', 'Spesialmerke', 'Ny fare'], 0,
  'Sikkert vann-merke – f.eks. midt i leia eller ansteiningsmerke.', { sup: true });
mc('iala', 'Hva kjennetegner et spesialmerke?',
  ['Gult, med gult kryss som toppmerke', 'Svart med rødt bånd', 'Rødt med rød sylinder', 'Grønt med grønn kjegle'], 0,
  'Spesialmerker markerer f.eks. skytefelt, kabler eller oppdrett – ikke primært for navigasjon.', { sup: true });

/* ───────────── TIDEVANN (ikke besvart i arket – se PP) ───────────── */

tx('tidevann', 'Hvilke faktorer er det som gir oss tidevann?',
  'Hovedsakelig månens (og i mindre grad solens) tiltrekningskraft på havet, kombinert med jordas rotasjon og sentrifugalkraften i jord–måne-systemet.',
  ['måne', '=sol|solen|solens', 'tiltrekning|gravitasjon', 'rotasjon|sentrifugal'], { sup: true });
tx('tidevann', 'Hvorfor har vi to «tidevannsbølger» (to høyvann i døgnet)?',
  'Det dannes en vannbule på siden av jorda som vender mot månen (tiltrekning) og en på motsatt side (sentrifugal-/treghetseffekt). Når jorda roterer gjennom begge bulene, får vi to høyvann og to lavvann per månedøgn (ca. 24 t 50 min) – altså høyvann ca. hver 12 t 25 min.',
  ['måne', 'motsatt', 'bule|bølge', 'roter|rotasjon', '12']);
tx('tidevann', 'Hvilken betydning har månens perigeum og apogeum for tidevannet?',
  'Perigeum: månen er nærmest jorda → sterkere tiltrekning og større tidevannsforskjell.\nApogeum: månen er lengst unna → mindre tidevannsforskjell.',
  ['perigeum|perigee|nærmest', 'apogeum|apogee|lengst', 'større', 'mindre'], { sup: true });
tx('tidevann', 'Kan meteorologiske forhold påvirke tidevannet? Hvilken effekt kan de ha?',
  'Ja. Lavtrykk gir høyere vannstand og høytrykk lavere (ca. 1 cm per hPa – omvendt barometereffekt). Pålandsvind presser vann inn mot kysten og gir høyere vannstand; fralandsvind gir lavere. Stormflo oppstår når lavtrykk og pålandsvind faller sammen med springflo.',
  ['lavtrykk|lufttrykk|høytrykk', 'vind', 'høyere|heve', 'lavere|senke', 'stormflo|1 cm'], { sup: true });
tx('tidevann', 'Hva er middelvann, gjennomsnittlig høyvann, høyeste astronomiske tidevann (HAT), laveste astronomiske tidevann (LAT) og kartnull?',
  '• Middelvann: gjennomsnittlig vannstand over en lang periode – referanse for høyder på land.\n• Gjennomsnittlig høyvann (MHW): middel av alle høyvann – brukes bl.a. for seilingshøyder/klaring.\n• HAT: høyeste vannstand som kan forekomme av astronomiske årsaker alene – referanse for frie seilingshøyder under bruer/kabler.\n• LAT: laveste vannstand som kan forekomme av astronomiske årsaker alene.\n• Kartnull (chart datum): referansenivå for dybder i sjøkartet – i Norge = LAT. Faktisk dybde = kartdybde + tidevannshøyde.',
  ['middelvann|gjennomsnitt', 'høyvann', '=hat|høyeste', '=lat|laveste', 'kartnull|chart datum|dybde'], { sup: true });
tx('tidevann', 'Hvorfor er tidevann viktig for fartøy til kai og for fartøy underveis?',
  'Til kai: trossene og landgangen må justeres – stramme trosser ved flo kan gjøre at skipet henger i trossene ved fjære, slakke trosser gir et skip som slår mot kaien.\n\nUnderveis: tidevannet bestemmer faktisk dybde (kartdybde + tidevann) og dermed under-keel clearance, seilingshøyde under bruer/kabler, og gir tidevannsstrøm i trange sund som påvirker fart og manøvrering.',
  ['trosse|fortøy', 'dybde|under-keel|grunn', 'seilingshøyde|bru|kabel|høyde', 'strøm'], { sup: true });
tx('tidevann', 'Hva er forskjellen på beregnet tidevann, vannstandsvarsel og vannstand i Kartverkets tidevannsgrafer?',
  '• Beregnet tidevann: astronomisk tidevann beregnet fra sol og måne – uten værets påvirkning.\n• Vannstandsvarsel: prognose som også tar hensyn til værets effekt (lufttrykk, vind).\n• Vannstand (observert): faktisk målt vannstand ved vannstandsmåler.',
  ['astronomisk|beregnet|sol|måne', 'vær|lufttrykk|vind|prognose', 'målt|observert|faktisk'], { sup: true });

mc('tidevann', 'Når inntreffer springflo (størst tidevannsforskjell)?',
  ['Ved nymåne og fullmåne', 'Ved halvmåne', 'Kun ved jevndøgn', 'Når månen er i apogeum'], 0,
  'Sol og måne ligger på linje og forsterker hverandre. Ved halvmåne motvirker de hverandre → nippflo.', { sup: true });
mc('tidevann', 'Når inntreffer nippflo (minst tidevannsforskjell)?',
  ['Ved halvmåne (første og siste kvarter)', 'Ved fullmåne', 'Ved nymåne', 'Når månen er i perigeum'], 0,
  'Sol og måne står vinkelrett på hverandre sett fra jorda og motvirker hverandre.', { sup: true });
mc('tidevann', 'Månen er i perigeum. Hva betyr det for tidevannet?',
  ['Større tidevannsforskjell – månen er nærmest jorda', 'Mindre tidevannsforskjell – månen er lengst unna', 'Ingen betydning', 'Tidevannet uteblir'], 0, '', { sup: true });
mc('tidevann', 'Omtrent hvor lang tid er det mellom to høyvann (halvdaglig tidevann)?',
  ['Ca. 12 t 25 min', 'Nøyaktig 12 t', 'Ca. 6 t', 'Ca. 24 t'], 0,
  'Månedøgnet er ca. 24 t 50 min, med to høyvann.', { sup: true });
mc('tidevann', 'Det er kraftig høytrykk over området. Hva skjer med vannstanden i forhold til beregnet tidevann?',
  ['Den blir lavere (ca. 1 cm per hPa)', 'Den blir høyere', 'Ingen endring', 'Tidevannet snur'], 0,
  'Omvendt barometereffekt: høytrykk presser vannflaten ned, lavtrykk løfter den.', { sup: true });
mc('tidevann', 'Hva gir sterk pålandsvind over tid?',
  ['Høyere vannstand enn beregnet', 'Lavere vannstand enn beregnet', 'Ingen endring', 'Raskere tidevannssyklus'], 0, '', { sup: true });
mc('tidevann', 'Hvilket nivå brukes som sjøkartnull (chart datum) i Norge?',
  ['LAT – laveste astronomiske tidevann', 'Middelvann', 'Gjennomsnittlig lavvann', 'HAT – høyeste astronomiske tidevann'], 0,
  'Dybdene i kartet er angitt fra LAT, så faktisk dybde er nesten alltid større enn kartdybden.', { sup: true });
mc('tidevann', 'Kartdybden er 5,2 m og tidevannshøyden er +1,3 m. Hva er faktisk dybde (uten værpåvirkning)?',
  ['6,5 m', '3,9 m', '5,2 m', '1,3 m'], 0, 'Faktisk dybde = kartdybde + tidevannshøyde.', { sup: true });
mc('tidevann', 'Hva er referansen for frie seilingshøyder under bruer og luftspenn i norske kart?',
  ['HAT – høyeste astronomiske tidevann', 'LAT', 'Middelvann', 'Kartnull'], 0,
  'Høyden regnes fra HAT, slik at klaringen normalt er minst den oppgitte.', { sup: true });

/* ───────────── FIGUROPPGAVER (genereres) ───────────── */

const ANKER = ['Brems', 'Bremsesko', 'Kablar', 'Nokk', 'Stopper', 'Kjettingsaks', 'Ankerklyss', 'Lyre/pipe', 'Lederør', 'Kjettingkasse', 'Dekksplate', 'Dekksforsterkning'];
ANKER.forEach((name, i) => {
  const o = [name, ANKER[(i + 3) % 12], ANKER[(i + 5) % 12], ANKER[(i + 8) % 12]];
  mc('ankring', `Hva heter del nr. ${i + 1} i figuren?`, o, 0, `Nr. ${i + 1} = ${name}.`, { img: 'anker' });
});
const UTSTYR = ['Rullegatt', 'Rullhalegatt', 'Pullert', 'Panamagatt', 'Konge'];
UTSTYR.forEach((name, i) => {
  const o = [name, UTSTYR[(i + 1) % 5], UTSTYR[(i + 2) % 5], UTSTYR[(i + 4) % 5]];
  mc('fort', `Hva heter utstyret på bilde nr. ${i + 1}?`, o, 0, `Nr. ${i + 1} = ${name}.`, { img: 'utstyr' });
});
