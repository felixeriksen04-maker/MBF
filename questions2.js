// Del 2: oppgaver i eksamensformat (2024/2025), nye oppgavetyper og scenariooppgaver («tenk selv»)
// match: items [{l, a}] + choices  ·  tf: rows [{s, v}]  ·  multi: o + c (flere riktige, feil gir minus)
// case: intro + parts (hver del er tx/mc/match med egen fasit; info = ny informasjon før delen)

const match = (t, q, items, choices, ex, x = {}) => add({ type: 'match', t, q, items: items.map(([l, a]) => ({ l, a })), choices, ex, ...x });
const tf = (t, q, rows, ex, x = {}) => add({ type: 'tf', t, q, rows: rows.map(([s, v, e]) => ({ s, v, e })), ex, ...x });
const multi = (t, q, o, c, ex, x = {}) => add({ type: 'multi', t, q, o, c, ex, ...x });
const kase = (t, title, intro, parts, x = {}) => add({ type: 'case', t, q: title, intro, parts, ...x });
const P_tx = (q, a, kw, pts, x = {}) => ({ type: 'tx', q, a, kw, pts, ...x });
const P_mc = (q, o, c, ex, pts, x = {}) => ({ type: 'mc', q, o, c, ex, pts, ...x });
const E = 'Eksamen 2024/2025';

/* ═════════════ SEKSJON 1 – KREFTER (eksamensformat) ═════════════ */

const e1_1 = tx('krefter', 'Håndtering av skip kan forklares som «å utnytte krefter under kontroll for å overvinne krefter som ikke er under kontroll». 1) krefter under direkte kontroll, 2) under indirekte kontroll, 3) ikke under kontroll. List opp hvilke krefter som hører til punkt 1, 2 og 3.',
  '1. Direkte kontroll: fremdriftsmaskineri/propell(er), ror, thrustere, anker, fortøyninger og taubåter.\n2. Indirekte kontroll: skipets treghetskrefter og -momenter, og hydrodynamiske faktorer – squat, bank-/kanaleffekt og interaksjon med andre fartøy.\n3. Ikke under kontroll: vind, strøm og bølger (sjø).',
  ['propell|maskin', '=ror|roret', 'thruster', 'anker', 'fortøyning|trosse', 'taubåt|slepebåt', 'treghet', 'squat', 'bank|kanal', 'interaksjon', 'vind', 'strøm', 'bølge|=sjø'],
  { pts: 4, src: E });

const e1_2 = match('krefter', 'Et fartøy har 6 frihetsgrader. Sett navn på de tre frihetsgradene som angir BEVEGELSE LANGS X-, Y- og Z-aksen.',
  [['X-aksen (langskips)', 'Jaging (surge)'], ['Y-aksen (tverrskips)', 'Svaiing (sway)'], ['Z-aksen (vertikalt)', 'Hiving (heave)']],
  ['Jaging (surge)', 'Svaiing (sway)', 'Hiving (heave)', 'Rulling (roll)', 'Stamp (pitch)', 'Giring (yaw)'],
  'Translasjon: jaging (X), svaiing (Y), hiving (Z).', { pts: 2, src: E, ansImg: 'frihet' });

const e1_3 = match('krefter', 'Tre av frihetsgradene beskriver ROTASJON rundt X-, Y- og Z-aksen. Sett navnene på riktig akse.',
  [['Rundt X-aksen', 'Rulling (roll)'], ['Rundt Y-aksen', 'Stamp (pitch)'], ['Rundt Z-aksen', 'Giring (yaw)']],
  ['Jaging (surge)', 'Svaiing (sway)', 'Hiving (heave)', 'Rulling (roll)', 'Stamp (pitch)', 'Giring (yaw)'],
  'Rotasjon: rulling (X), stamp (Y), giring (Z).', { pts: 2, src: E, ansImg: 'frihet' });

const e1_4 = tx('krefter', 'For en god manøver trenger vi opplysninger fra visuell og instrumentell observasjon, kjennskap til fartøyets manøveregenskaper, ytre krefter og lokale forhold. Gi en forklaring på hvordan du utfører skipshåndtering med beslutningssløyfen (Observer – Vurder – Beslutt – Iverksett) som utgangspunkt.',
  'Skipshåndtering er en kontinuerlig sløyfe:\n• OBSERVER: Skaff deg et helhetlig bilde – visuelt (merker, overett, avstand, vind på sjøen, strømrips) og instrumentelt (radar, ECDIS, GPS-fart, ROT, ekkolodd, vindmåler).\n• VURDER (orienter): Sammenhold observasjonene med det du vet om fartøyets manøveregenskaper (dreiesirkel, stoppedistanse, propelleffekt), ytre krefter (vind, strøm, grunt vann) og lokale forhold. Hvor er jeg, hvor går jeg, hva påvirker meg?\n• BESLUTT: Velg handling – f.eks. rorvinkel, maskinpådrag, thruster – ut fra alternativer og marginer.\n• IVERKSETT: Gi tydelige ordrer (SMCP-ror-/maskinordrer) og kontroller at de blir utført.\nDeretter observerer du effekten av handlingen og starter sløyfen på nytt. Skipperskjønn er evnen til å gå gjennom sløyfen raskt og riktig, og bygges av erfaring.',
  ['observ', 'vurder|orient', 'beslutt|bestem|decide', 'iverksett|handl|utfør', 'manøveregenskap', 'ytre krefter|vind|strøm', 'lokale forhold', 'på nytt|kontinuerlig|gjenta|igjen'],
  { pts: 4, src: E, img: 'ex_oodano' });

const e1_5 = tx('krefter', 'Roret designes for maksimalt løft og minimalt drag. List opp faktorene som løftet til et ror er avhengig av.',
  '• Rorets tverrsnittsform (profil)\n• Rorets areal\n• Rorets aspektforhold (høyde/bredde)\n• Vannhastigheten over roret (løftet øker med kvadratet av hastigheten)\n• Vannets tetthet\n• Rorvinkelen (angrepsvinkel)',
  ['tverrsnitt|profil|form', 'areal', 'aspekt', 'hastighet|vannhastighet|=fart', 'tetthet', 'rorvinkel|vinkel'], { pts: 3, src: E });

const e1_6 = tx('krefter', 'Noen av faktorene som avgjør løftet fra roret kan du som vaktsjef aktivt påvirke. Hvilke?',
  '• Rorvinkelen – hvor mye ror du gir.\n• Vannhastigheten over roret – gjennom maskinpådrag/propellturtall (propellstrømmen over roret, f.eks. et «kick ahead») og fartøyets fart.\nForm, areal, aspekt og vannets tetthet er gitt.',
  ['rorvinkel|ror', 'vannhastighet|hastighet|propellstrøm|maskin|pådrag|turtall|=fart'], { pts: 2, src: E });

const e1_7 = match('rorprop', 'Sett navn på de to propelltypene på bildet.',
  [['Bilde 1', 'Fast propell (FPP)'], ['Bilde 2', 'Vribar propell (VPP/CPP)']],
  ['Fast propell (FPP)', 'Vribar propell (VPP/CPP)', 'Propell med dyse (Kort-dyse)', 'Azimutpropell'],
  'Bilde 1: store faste blader støpt i ett med navet. Bilde 2: navet har mekanisme som vrir bladene.', { pts: 2, src: E, img: 'ex_propell' });

const e1_8 = tx('rorprop', 'Forklar kort oppbyggingen og virkemåten til 1) Variable pitch propeller (VPP) og 2) Fixed pitch propeller (FPP).',
  '1. VPP: Bladene er dreibart montert i navet. En hydraulisk mekanisme (via hul propellaksel) vrir bladene og endrer stigningen. Maskinen går med (tilnærmet) konstant turtall og samme rotasjonsretning; skyvet forover, null eller akterover styres med stigningen. Rask og presis manøvrering, men dyrere og mer kompleks.\n2. FPP: Bladene er faste (støpt i ett med navet) og har fast stigning. Skyvet reguleres med turtall, og for å gå akterover må maskinen stoppes og reverseres. Enkel, robust og billig, men optimal bare ved én hastighet/belastning.',
  ['navet|nav', 'vri|stigning|pitch', 'konstant turtall|samme rotasjonsretning|samme retning', 'hydraulikk|mekanisme', 'faste blader|fast stigning|støpt', 'turtall', 'revers|reversere|rotasjonsretning'], { pts: 3, src: E });

const e1_9 = tx('rorprop', 'Du er utplassert på et britisk fartøy. Under gjennomgangen før manøvrering til kai får du vite at skipet er «right handed». Hva betyr det?',
  'At propellen er høyregjenget: sett akterfra roterer den med klokka når fartøyet går forover. Propellens sideeffekt (paddlehjulseffekt) gjør at hekken trekkes mot styrbord forover og mot BABORD når man bakker (fast propell). Effekten er tydeligst ved bakking og lav fart.\n(Merk: med vribar propell endres ikke rotasjonsretningen ved bakk, og effekten akterover blir motsatt – sjekk alltid fartøyets egenskaper.)',
  ['høyregjenget|høyre|right', 'med klokka|med klokken', 'akterfra|sett akterfra', 'bakk|akterover|revers', 'babord'], { pts: 2, src: E });

const e1_10 = tx('rorprop', 'Hvordan kan du utnytte til din fordel at et fartøy er «right handed» når du manøvrerer til kai?',
  'Legg til med BABORD side mot kai. Kom inn med liten vinkel (ca. 10–20°) og lav fart mot kaien. Når du bakker for å stoppe, trekker propellens sideeffekt hekken mot babord – altså inn mot kaien – samtidig som baugen svinger ut. Fartøyet legger seg da parallelt med kaien. Med styrbord side til ville bakkingen trukket hekken ut fra kaien.',
  ['babord side|babord', 'vinkel', 'bakk|akterover', 'hekken|hekk', 'inn mot kai|mot kaien|parallell'], { pts: 3, src: E });

const e1_11 = mc('rorprop', 'Du bakker med et fartøy med én propell, ett ror og ingen baugthruster. Du gir 20° styrbord ror. Ingen vind eller strøm, 300 m dybde, 2 nm til land. Hvilken kraftkilde påvirker deg mest i tverrskips retning mens du bakker?',
  ['Propellens sidekraft (paddlehjulseffekten)', 'Roret', 'Squat og bankeffekt', 'Fartøyets treghet'], 0,
  'Akterover får roret lite vannstrøm og gir liten styrekraft. Propellens sidekraft dominerer (høyregjenget fast propell trekker hekken mot babord). Det er ingen vind, strøm eller grunt vann som kan påvirke.',
  { pts: 2, src: E });

const e1_12 = match('krefter', 'Sett navn på de to pilene (1 og 2) på dreiesirkelen.',
  [['Pil 1 (øverst – sideveis forflytning ved 180° kursendring)', 'Taktisk diameter'], ['Pil 2 (venstre – forflytning langs opprinnelig kurs til 90° kursendring)', 'Advance']],
  ['Advance', 'Taktisk diameter', 'Transfer', 'Final diameter', 'Drift angle'],
  'Advance: distansen langs opprinnelig kurs fra roret legges over til kursen er endret 90°. Transfer: sideveis forflytning ved 90°. Taktisk diameter: sideveis forflytning ved 180° kursendring.',
  { pts: 2, src: E, img: 'ex_dreie' });

const e1_13 = tx('pivot', 'Forklar hvordan kreftene som påvirker et skip innvirker på plasseringen av pivotpunktet.',
  'Pivotpunktet er punktet fartøyet ser ut til å dreie rundt, og det bestemmes av resultanten av kreftene på fartøyet:\n• I ro uten fart: omtrent midtskips (ved tyngdepunktet).\n• Fart forover: flytter seg forover, ca. 1/3 L fra baugen – vannmotstanden mot forskipet «holder» baugen.\n• Fart akterover: flytter seg akterover, ca. 1/4 L fra hekken.\n• Ytre krefter (vind, strøm, taubåter, thrustere, fortøyninger, grunt vann) endrer resultantkraften og flytter pivotpunktet. Jo større fart, jo lenger forut (forover).\nDerfor er pivotpunktet aldri fast.',
  ['fart forover|forover', 'baug|1/3', 'akterover|bakk', 'hekk|1/4', 'midtskips|i ro|tyngdepunkt', 'vind|strøm|taubåt|thruster|ytre'], { pts: 3, src: E, ansImg: 'pivot' });

const e1_14 = tx('pivot', 'Hvorfor er det viktig å forstå pivotpunktets plassering når du manøvrerer i et trangt havnebasseng?',
  'Fartøyet dreier rundt pivotpunktet. Med fart forover ligger det langt forut, så hekken sveiper ut til motsatt side av svingen – hekken trenger mye plass og kan treffe kai, andre fartøy eller grunner. Går du akterover, ligger pivotpunktet akter og baugen svinger ut i stedet.\nVed å vite hvor pivotpunktet er kan du:\n• vurdere hvor mye plass hekk og baug trenger\n• velge riktig middel (thruster, ror, taubåt) – en baugthruster virker best når pivotpunktet er langt akter (lang arm)\n• planlegge sving, fart og plassering av taubåter.',
  ['hekk|hekken', 'utover|sveip|slenger|motsatt', 'plass|treffe|kai|skade', 'akterover|bakk', 'thruster|taubåt|arm', 'planlegg|lav fart|=fart'], { pts: 3, src: E, ansImg: 'pivot' });

const e1_15 = match('grunt', 'Gruntvannseffekten: Hva skjer rundt skroget på et fartøy som går i høy fart inn på grunt vann? Plasser to riktige alternativer under fartøyet (A) og to foran fartøyet (B). Alternativer som ikke passer: «Passer ikke».',
  [['Økt vannhastighet', 'A – Under fartøyet'], ['Redusert trykk', 'A – Under fartøyet'], ['Økt trykk', 'B – Foran fartøyet'], ['Vannet stues opp (økt baugbølge)', 'B – Foran fartøyet'], ['Redusert vannhastighet', 'Passer ikke'], ['Fartøyet løftes opp', 'Passer ikke']],
  ['A – Under fartøyet', 'B – Foran fartøyet', 'Passer ikke'],
  'Under skroget blir tverrsnittet lite: vannet strømmer raskere og trykket synker (Bernoulli) – skipet synker ned (squat). Foran baugen stues vannet opp og trykket øker (baugbølge).',
  { pts: 2, src: E, img: 'ex_grunt' });

const e1_16 = tx('grunt', 'Gi en kort forklaring på hva gruntvannseffekten er. Hva kan du som vaktsjef gjøre for å redusere den? (Se bort fra kanaleffekt og interaksjon.)',
  'På grunt vann blir strømningsarealet under skroget lite. Vannet må strømme raskere forbi, trykket under skroget faller (Bernoulli), og skipet synker ned og endrer trim – squat. I tillegg blir fartøyet tregere i responsen og dreiesirkelen større. Effekten merkes ved H/T < 2 og er betydelig ved H/T < 1,5.\nTiltak:\n• Redusere farten (squat øker omtrent med kvadratet av farten)\n• Øke H/T: velge dypere rute eller passere ved høyvann (flo)',
  ['strømningsareal|lite areal|grunt', 'hastighet|raskere', 'trykk', 'synker|nedsynk|squat', 'reduser farten|redusere fart|senke farten|lavere fart|=fart', 'dypere|rute|flo|høyvann|tidevann'], { pts: 2, src: E });

const e1_17 = match('grunt', 'Plasser parameterne: påvirker de SQUAT i grunt farvann, INTERAKSJON med andre fartøy, eller BEGGE?',
  [['Fartøyets hastighet', 'Begge'], ['Forholdet vanndybde/dypgående (H/T)', 'Begge'], ['Blokkoeffisienten (CB)', 'Squat'], ['Blokkeringsfaktor (skipets tverrsnitt / kanalens tverrsnitt)', 'Squat'], ['Passeringsavstand mellom fartøyene', 'Interaksjon'], ['Størrelsesforskjell mellom fartøyene', 'Interaksjon'], ['Hvor lenge fartøyene er nær hverandre (relativ fart)', 'Interaksjon']],
  ['Squat', 'Interaksjon', 'Begge'],
  'Fart og grunt vann forsterker både squat og interaksjon. Fyldig skrog og trange kanaler gir mer squat. Avstand, størrelse og varighet avgjør interaksjonen.',
  { pts: 3, src: E });

const e1_18 = tx('grunt', 'Ved squat synker enten baugen eller hekken. Hvorfor er det ulikt fra fartøystype til fartøystype hva som synker?',
  'Det avhenger av blokkoeffisienten (CB – hvor fyldig skroget er):\n• Fyldige skip (CB > 0,8, f.eks. tankere/bulkskip) får størst trykkfall under forskipet → bow squat.\n• Slanke skip (CB < 0,8, f.eks. fregatter, containerskip) får størst trykkfall under akterskipet → stern squat.',
  ['blokkoeffisient|=cb|fyldig', 'fyldig', 'slank', 'baug|forover', 'hekk|akter'], { pts: 2, src: E });

const e1_19 = tx('grunt', 'Hvorfor er interaksjonen mellom to fartøy mer kritisk ved innhenting enn ved motgående kurser?',
  'Ved innhenting er den relative farten liten, så fartøyene ligger lenge side om side. Sug- og trykkreftene virker derfor mye lenger og rekker å flytte fartøyene: baugen på det innhentende fartøyet kan suges mot hekken av det andre, og det innhentede fartøyet kan gire ut. Rorresponsen forstyrres, og risikoen for kollisjon øker. Ved motgående kurser er passeringen rask, så kreftene virker bare kort tid.',
  ['relativ|lenge|lenger|langvarig', 'sug|trykk', 'ror|gire|manøvrer', 'kollisjon|motgående|kort tid'], { pts: 2, src: E });

/* ═════════════ SEKSJON 2 – REGELVERK ═════════════ */

const e2_1 = tx('vts', 'Under planlegging av seilas i et VTS-område vil du finne informasjon om spesielle regler i et sund du skal seile gjennom. Hvor må du lete?',
  'I sjøtrafikkforskriften kapittel 3 – Seilingsregler i bestemte farvann (særregler for de enkelte områdene). Det samme finnes også omtalt i Den norske los.',
  ['kapittel 3|kap 3|kap. 3', 'sjøtrafikkforskrift', 'den norske los|los'], { pts: 1, src: E });

const e2_2 = multi('vts', 'Du har til hensikt å bruke et VTS-område. Når er det riktig å rapportere til VTS-en? Flere svar kan være riktige – feil svar gir minuspoeng.',
  ['Akkurat når en krysser linjen på vei ut av VTS-området', 'Etter at en har gått fra kai inne i et VTS-område, men før en begynner å sette fart', 'Like før en går fra kai i et VTS-område', 'Like etter at en har gått ut av VTS-området', 'Etter at en har lettet anker inne i et VTS-område, men før en begynner å sette fart', 'Ca. 2 min før en seiler inn i VTS-området', 'Etter at en har seilt inn i et VTS-område', 'Like før en starter med å lette anker i et VTS-område', 'Akkurat når en krysser linjen på vei inn i VTS-området', 'Like før en går ut av VTS-området'],
  [2, 5, 7],
  'Søknad/melding skal gis FØR innseiling i tjenesteområdet, og FØR avgang fra kai eller ankringsplass. Å melde etter at man har gått fra kai/lettet anker eller etter innseiling er for sent. (Fasiten er utledet fra regelen – sjekk mot PP.)',
  { pts: 3, src: E, ns: true });

const e2_3 = tf('vts', 'Sant eller usant om sjøtrafikkforskriften? (Fartøyene er 50 m lange, unntatt i påstand 1 og 4.)',
  [['Et fartøy på 20 m som sleper et fartøy på 25 m må følge sjøtrafikkforskriften.', true, 'Slepet er over 24 m – forskriften omfatter også slep. (Sjekk lengdegrensen for slep i forskriften.)'],
   ['Alle fartøy kan velge å bruke telefon i stedet for VHF i kommunikasjonen med sjøtrafikksentralen.', false, 'VHF er hovedregelen. Telefon er en ordning bl.a. for Forsvarets fartøy etter avtale – og ikke i tidskritiske situasjoner.'],
   ['Endring av seilas inne i et område regulert av en sjøtrafikksentral trenger en ikke å opplyse om.', false, 'Opplysningsplikten: endringer i planlagt seilas skal meldes.'],
   ['Sjøtrafikkforskriften gjelder i sjøtrafikksentralenes tjenesteområder.', true, ''],
   ['Et fartøy kan velge å bruke telefon for å avklare passering med et annet fartøy inne i et VTS-område.', false, 'Kommunikasjon mellom fartøy skal gå på VTS-kanalen, så VTS og alle andre fartøy får samme bilde.'],
   ['Et fartøy til ankers inne i et VTS-område bruker VTS-området.', false, 'Til ankers eller til kai bruker man ikke området – først når man går fra anker/kai.'],
   ['Et fartøy som fisker inne i et VTS-område bruker ikke VTS-området.', false, 'Et fiskende fartøy er underveis og bruker området.'],
   ['Et fartøy som seiler gjennom et VTS-område uten å stoppe, bruker ikke VTS-området.', false, 'Å seile gjennom er å bruke området.'],
   ['Et fartøy som har stoppet opp inne i et VTS-område, bruker VTS-området.', true, 'Det er fortsatt underveis (ikke til ankers eller til kai).'],
   ['Et fartøy til kai inne i et VTS-område bruker ikke VTS-området.', true, '']],
  'Huskeregel: du bruker området når du er underveis i det (også når du fisker, har stoppet eller seiler gjennom). Til kai eller til ankers bruker du det ikke.',
  { pts: 3, src: E });

const e2_4 = tx('vts', 'Du er underveis i et VTS-område og møter fartøyet «Sjarke» (50 m) i et trangt sund. Du ønsker å avklare passeringen. Hvilken VHF-kanal bruker du, og hvorfor?',
  'Sjøtrafikksentralens VHF-kanal (VTS-ens arbeidskanal) for området.\nBegrunnelse: Begge fartøy er over 24 m og skal ha lyttevakt der. Når passeringen avklares på VTS-kanalen, hører VTS-en og alle andre fartøy i området hva som avtales – alle får samme trafikkbilde, VTS kan gripe inn, og man unngår misforståelser. Kanal 16 holdes fri for nød- og anrop.\n(Merk: et fartøy under 24 m – som «Braut» på 22 m i eksamen 2020 – har ikke plikt til å lytte på VTS-kanalen. Det må anropes på kanal 16 og eventuelt flyttes til en arbeidskanal. Sjekk dette mot PP.)',
  ['vts-kanal|vts kanal|arbeidskanal|sjøtrafikksentralens', 'alle|andre fartøy|hører', 'trafikkbilde|situasjonsbilde|oversikt', '24|lyttevakt'], { pts: 2, src: E });

const e2_5 = tx('vts', 'Du er vaktsjef på et av Sjøforsvarets fartøy. Du meldte deg inn til sjøtrafikksentralen på mobiltelefon og ba om videre kommunikasjon på telefon. Likevel kaller sjøtrafikksentralen deg opp på VHF. Hva er de mest sannsynlige grunnene?',
  '• Situasjonen er tidskritisk – da brukes ikke telefon, men VHF (avtalen mellom Sjøforsvaret og Kystverket).\n• Informasjonen angår også andre fartøy (f.eks. trafikk eller passeringsavklaring), så alle skal høre den på VTS-kanalen.\n• Sentralen fikk ikke kontakt med brobesetningen på telefon (telefonen besvares ikke / brobesetningen kan ikke nås direkte).',
  ['tidskritisk|haster|rask|akutt', 'andre fartøy|alle|felles', 'ikke kontakt|ikke svar|nås|telefonen'], { pts: 2, src: E });

const e2_6 = tx('vts', 'Forklar formålet med brovaktsforskriften.',
  'Formålet er å sikre at navigasjonsvakten (brovakten) på fartøyet holdes forsvarlig, slik at fartøyet navigeres sikkert og ulykker unngås. Forskriften stiller krav til organisering og bemanning av brovakten, kompetanse og sertifisering, utkikk, vaktoverlevering, hvile/arbeidstid og prosedyrer, slik at ansvar og oppgaver på bro er tydelige.\n(Etter Helge Ingstad-ulykken er kravene til brovakt i Sjøforsvaret strammet inn – sjekk ordlyden i PP.)',
  ['sikker|forsvarlig|trygg', 'navigasjon|brovakt|vakt', 'kompetanse|sertifi|kvalifik', 'organiser|bemann|ansvar', 'ulykke|forebygg'], { pts: 2, src: 'Eksamen 2025', sup: true });

const e2_7 = tx('vts', 'Hva menes med et fartøys minimumsbemanning?',
  'Det minste antallet personer – med de kvalifikasjonene og sertifikatene som kreves – som må være om bord for at fartøyet skal kunne seiles og opereres sikkert (sikkerhetsbemanning). Den fastsettes for hvert fartøy (bemanningsdokument/«minimum safe manning») ut fra fartøyets størrelse, utstyr og fartsområde, og tar hensyn til vakthold, hviletid og nødsituasjoner.',
  ['minste|minimum', 'kvalifik|sertifikat|kompetanse', 'sikker|sikkert', 'fastsett|dokument|bemanningsoppgave|fartøy'], { pts: 2, src: 'Eksamen 2025' });

const e2_8 = tx('vts', 'Hva er rollen til Statens havarikommisjon (SHK) og Sjøfartsdirektoratet ved en ulykke? Hva skiller dem?',
  'SHK: En uavhengig undersøkelsesmyndighet. Den undersøker ulykken for å finne årsakssammenhenger og forebygge nye ulykker, og gir sikkerhetstilrådninger (f.eks. etter Helge Ingstad-kollisjonen). SHK tar IKKE stilling til skyld eller ansvar.\n\nSjøfartsdirektoratet: Forvaltnings- og tilsynsmyndighet for skipsfarten. Det fører tilsyn med at regelverket følges, kan undersøke ulykker med tanke på regelbrudd, ilegge reaksjoner (f.eks. tilbakekall av sertifikat eller overtredelsesgebyr), anmelde til politiet og endre regelverket.\n\nForskjellen: SHK undersøker for læring og forebygging uten å plassere skyld. Sjødir håndhever regelverket og kan reagere mot de ansvarlige.',
  ['uavhengig', 'årsak|læring|forebygg', 'tilrådning|anbefaling', 'skyld|ansvar', 'tilsyn|myndighet|forvaltning', 'regelverk|reaksjon|sanksjon|sertifikat|anmeld'], { pts: 3, src: 'Eksamen 2025' });

/* ═════════════ SEKSJON 3 – ANKRING ═════════════ */

const e3_1 = match('ankring', 'Sett navn på de nummererte delene på ankerutrustningen.',
  ANKER.map((n, i) => ['Nr. ' + (i + 1), n]), ANKER, '', { pts: 3, src: E, img: 'anker' });

const e3_2 = tx('ankring', 'FØR ANKRING: Sjefen har gitt deg i oppgave å ankre i Ofotfjorden. Hva gjør du som vaktsjef av forberedelser før ankringsoperasjonen og ved valg av ankringsplass?',
  'Valg av ankringsplass:\n• Sjøkart/Den norske los: anvist ankringsplass (rosa anker), dybde (Ofotfjorden er dyp – finn en plass med egnet dybde), bunnforhold (leire/sand/mudder holder best, ikke fjell/stein)\n• Le for vind og sjø ut fra værmeldingen for hele liggetiden, strøm og tidevann\n• Svingrom: svairadius = kjettinglengde + skipslengde + sikkerhetsmargin til grunner, land og annen trafikk\n• Undersjøiske kabler og rørledninger, ankringsforbud, skytefelt, farleder og trafikk\nForberedelser:\n• Ankringsplan: oppløp, ankringsposisjon, antall sjakler (f.eks. 5 × dybden), hjelpelinjer (parallell index, peilinger, overett)\n• Informer sjefen; meld til VTS/havnemyndighet ved behov\n• Brief dekk (ankerlag) og maskin i god tid, risikovurdering/SJA\n• Opprett samband (UHF) bro–bakk; klargjør ankeret, låre til ca. 1 m over vannet\n• Signaler (ankerkule/ankerlanterner) klare',
  ['anvist|kart', 'dybde|dyp', 'bunn|leire|sand', 'le|vind|værmeld', 'svai|svingrom|radius', 'kabel|rørledning|undersjøisk', 'trafikk|farled', 'sjakl|kjetting|5 ×|5x|5 x', 'brief|sja|risikovurdering', 'samband|uhf', 'låre|klargjør'], { pts: 3, src: E });

const e3_3 = tx('ankring', 'UNDER ANKRING: Du har valgt ankringsplass og skal gjennomføre ankringen. Sjefen kommer på bro. Forklar henne hvordan du har tenkt å utføre ankringen, og hvilke vurderinger planen bygger på.',
  'Gjennomføring:\n• Oppløpet legges opp mot vind og/eller strøm (det som påvirker mest), slik at fartøyet har kontroll og driver akterover etter dropp.\n• Farten reduseres gradvis; hjelpelinjer (parallell index, peiling/overett, avstand til droppunkt) og ekkolodd følges.\n• Fartøyet stoppes i ankringsposisjonen og får litt fart akterover.\n• Ankeret på lo side droppes, og kjettingen stikkes ut gradvis i takt med at fartøyet siger akterover, så den legger seg utover bunnen (ikke i haug).\n• Planlagt antall sjakler stikkes; bremsen settes; man bekrefter at ankeret sitter (kjettingen strekker seg og slakker, fartøyet ligger stille i forhold til faste merker).\n• Signalføring skiftes (ankerkule/lanterner), posisjon og tid noteres, ankervakt settes.\nVurderinger: vind, strøm og værmelding (retning på oppløp, mengde kjetting), dybde og bunntype (holdekraft), svingrom/svairadius og marginer til fare, trafikk, og hvilket anker (lo side).',
  ['vind|strøm', 'mot vinden|opp mot|oppløp', 'fart|redus', 'lo side|=lo|lo', 'akterover|sige|bakk', 'gradvis|utover|haug', 'sjakl|kjetting', 'sitter|holder|feste', 'signal|kule|lantern', 'svai|svingrom|margin'], { pts: 3, src: E });

const e3_4 = tx('ankring', 'ETTER ANKRING: Ankeret har fått godt feste. Hvilke tiltak iverksetter du umiddelbart?',
  '• Skift signalføring (ankerkule om dagen, ankerlanterner om natten), evt. lydsignaler ved nedsatt sikt\n• Noter ankringsposisjon og tid; plott ankerposisjonen og svaisirkel på ECDIS/radar\n• Sett alarmgrenser (ankervaktalarm på ECDIS/GPS, radaravstander/VRM, EBL på faste punkter)\n• Sett ankervakt med tydelige instrukser – utkikk og vaktrutiner\n• Meld fra til VTS/havn om at fartøyet er til ankers; informer sjefen\n• Avklar maskinberedskap (hvor raskt maskin skal være klar)\n• Følg med på værmelding og tidevann',
  ['signal|kule|lantern', 'posisjon', 'plott|svaisirkel|ecdis', 'alarm', 'ankervakt|ankringsvakt|vakt', 'utkikk', 'vts|meld', 'maskin|beredskap', 'vær|tidevann'], { pts: 3, src: E });

const e3_5 = tx('ankring', 'Hva er definisjonen av et ankers effektivitet?',
  'Effektivitet = holdekraft / ankerets vekt. Et anker med høy effektivitet (f.eks. HHP – High Holding Power) holder mye i forhold til sin egen vekt.',
  ['holdekraft', 'vekt', 'forhold|delt|/'], { pts: 2, src: E });

const e3_6 = tx('ankring', 'Hvilke faktorer påvirker ankerets holdekraft?',
  '• Ankerets utforming/type\n• Ankerets vekt\n• Klo-arealet og klovinkelen\n• Bunnforholdene (leire, sand, mudder, stein, fjell)\n• Ankerlinen: lengde (mengde kjetting ute) og vekt',
  ['utforming|type|design', 'vekt', 'klo', 'bunn', 'lengde|kjetting|ankerline'], { pts: 2, src: E });

const e3_7 = tx('ankring', 'Hvilke av faktorene i holdekraften kan du som vaktsjef påvirke for å øke den og få fartøyet til å ligge best mulig på ankeret? Hvordan justerer du dem?',
  '• Bunnforhold: velg ankringsposisjon med god holdebunn (leire, sand, mudder – ikke stein/fjell). Bruk sjøkart og Den norske los.\n• Lengde på ankerlinen: stikk mer kjetting – mer kjetting på bunnen gir horisontalt trekk på ankeret og demper rykk. Ca. 5 × dybden normalt og 6–10 × i dårlig vær eller ved lang liggetid.\nSupplerende tiltak: bruk ankeret på lo side, vurder å droppe ankeret nr. 2 (mot giring/i dårlig vær), og bruk maskin for å avlaste ved behov.',
  ['bunn', 'posisjon|plass|velge', 'kjetting|lengde|ankerline', 'mer|stikk|øke', '5|6|10|dybden'], { pts: 2, src: E });

/* ═════════════ SEKSJON 4 – FORTØYNING ═════════════ */

const TROSSER = ['Aktertrosse', 'Brest (aktre)', 'Akterspring', 'Forspring', 'Brest (forre)', 'Baugtrosse'];
const e4_1 = match('fort', 'Sett riktig navn på trossene (felt 1–6, fra hekk til baug).',
  TROSSER.map((n, i) => ['Felt ' + (i + 1), n]), TROSSER,
  'Fra hekk: aktertrosse, brest, akterspring – fra baug: baugtrosse, brest, forspring. Springene går fra fartøyet skrått mot midten.', { pts: 2, src: E, img: 'ex_trosser' });

const e4_2 = match('fort', 'Sett riktig navn på utstyret på bildene (1–5).',
  UTSTYR.map((n, i) => ['Bilde ' + (i + 1), n]), UTSTYR, '', { pts: 2, src: E, img: 'utstyr' });

const e4_3 = tx('fort', 'En trosse har et hvitt parti der den går gjennom gattet. Hvilket ord brukes om det som er gjort med trossen, og hvorfor blir det gjort?',
  'Smerting (trossen er «kledd»/beskyttet). Det gjøres for å hindre gnag og slitasje der trossen ligger an mot gatt, rekke eller kaikant – ellers slites trossen og kan ryke.\n(På eksamen er dette en bildeoppgave – hvis bildet viser noe annet, f.eks. en spleis, må svaret tilpasses.)',
  ['smerting|smerte|kledd|kle', 'gnag|slitasje|slites', 'gatt|kant|rekke'], { pts: 2, src: E, sup: true });

const e4_4 = tx('fort', 'Flere trosser ligger på samme pullert. Den siste trossen er ført opp gjennom øyet på de andre før den er lagt over pullerten. Hvilket uttrykk brukes om dette, og hvorfor bør det alltid gjøres ved fortøyning?',
  '«Å sy» trossene (dippe øyet). Den nye trossen føres opp gjennom øyet på trossen(e) som allerede ligger på pullerten. Da kan hver trosse tas av (eller slakkes) uavhengig av de andre, uten at man må løfte av andres trosser – viktig når flere fartøy bruker samme pullert og ved utgang i en fart/nødsituasjon.',
  ['sy|syr|dippe', 'gjennom|øye|løkke', 'uavhengig|ta av|tas av|løsne', 'flere fartøy|samme pullert|andre'], { pts: 2, src: E });

const e4_5 = tx('fort', 'Etter fortøyning sjekker du trossene på land. En trosse har en tydelig skade (slitt/kuttet). Hva gjør du, og hvorfor?',
  'Melder fra til ansvarlig (vaktsjef/båtsmann) og sørger for at trossen skiftes ut – skadde trosser skal ikke brukes, fordi bruddstyrken er redusert og trossen kan ryke og slå (livsfarlig snapback). Umiddelbart tiltak: legg ut en ekstra trosse/doble trossen før den skadde tas inn. Finn årsaken (gnag → smerting, feil vinkel, tidevann).',
  ['meld|beskjed|varsle|ansvarlig', 'skift|bytt|erstatt', 'ryke|bruddstyrke|svekket|snapback|farlig', 'doble|ekstra trosse', 'årsak|gnag|smerting'], { pts: 2, src: E });

const e4_6 = tx('fort', 'Det er satt en rund skive/kjegle av metall på fortøyningstrossen mellom fartøyet og kaien. Hva er dette, og hvorfor er det gjort?',
  'En rottesperre (rat guard). Den hindrer rotter og andre skadedyr i å klatre langs trossene om bord fra land (eller fra fartøyet i land). Rotter sprer smitte og sykdom, ødelegger proviant og utstyr, og mange havner krever rottesperrer.',
  ['rottesperre|rotte|rat guard', 'klatre|om bord|skadedyr', 'smitte|sykdom|proviant|krav'], { pts: 2, src: E, sup: true });

/* ═════════════ SEKSJON 5 – SJØVEISREGLENE ═════════════ */

const e5_1 = tx('sjovei', 'Hvilke farvann gjelder sjøveisreglene for?',
  'Regel 1(a): for alle fartøy i rom sjø og i alle farvann i forbindelse med rom sjø som kan befares av sjøgående fartøy.',
  ['rom sjø|åpent hav', 'forbindelse|tilstøtende', 'sjøgående'], { pts: 1, src: E });
const e5_2 = tx('sjovei', 'Hva menes med «nedsatt sikt» i sjøveisreglene?',
  'Regel 3(l): enhver tilstand der sikten er begrenset av tåke, skodde, snøfall, kraftige regnskyll, sandstormer eller lignende årsaker.',
  ['tåke|skodde', 'snø', 'regn', 'sandstorm|lignende'], { pts: 1, src: E });
const e5_3 = tx('sjovei', 'Hva menes med «underveis» i sjøveisreglene?',
  'Regel 3(i): at fartøyet ikke er til ankers, fortøyd til land eller står på grunn.',
  ['ankers|anker', 'fortøyd|land', 'grunn'], { pts: 1, src: E });
const e5_4 = tx('sjovei', 'Når anses to fartøy å være «i sikte av hverandre»?',
  'Regel 3(k): bare når det ene fartøyet kan ses visuelt fra det andre (radar- eller AIS-kontakt alene er ikke «i sikte»).',
  ['visuelt|ses|med øyet|se'], { pts: 1, src: E });
const e5_5 = tx('sjovei', 'Hva menes med «fartøy som ikke er under kommando»?',
  'Regel 3(f): et fartøy som på grunn av en eller annen særlig omstendighet er ute av stand til å manøvrere slik reglene krever, og derfor ikke kan holde av veien for et annet fartøy (f.eks. maskinstopp eller rorfeil).',
  ['særlig omstendighet|omstendighet|maskinstopp|rorfeil|havari', 'ikke manøvrere|ute av stand|manøvrere', 'holde av veien|vike'], { pts: 1, src: E });
const e5_6 = tx('sjovei', 'Hva er hensikten med å holde ordentlig utkikk etter regel 5? Nevn minst tre metoder for å opprettholde ordentlig utkikk.',
  'Hensikt: å kunne foreta en fullstendig vurdering av situasjonen og faren for sammenstøt (regel 5).\nMetoder:\n• Visuelt (syn) – egen utkikksmann, kikkert\n• Hørsel – lydsignaler, åpne brovinger/dører i tåke\n• Radar (med ARPA/plotting)\n• AIS\n• ECDIS\n• VHF-lyttevakt',
  ['vurdering|oversikt', 'sammenstøt|kollisjon', '=syn|visuell|kikkert|øyne', 'hørsel|lyd', 'radar', '=ais|ecdis|vhf'], { pts: 3, src: E });
const e5_7 = tx('sjovei', 'Forklar hva som menes med «sikker fart» etter regel 6.',
  'Ethvert fartøy skal alltid gå med sikker fart, slik at det kan foreta riktige og effektive manøvrer for å unngå sammenstøt og kan stoppes på en distanse som passer til de rådende omstendigheter og forhold. Sikker fart er ikke et fast tall – den vurderes hele tiden.',
  ['alltid', 'manøvr|unngå sammenstøt', 'stopp', 'distanse|avstand', 'omstendighet|forhold'], { pts: 2, src: E });
const e5_8 = tx('sjovei', 'Ved fastsettelse av sikker fart skal det tas hensyn til en rekke faktorer. List opp de seks faktorene i regel 6(a) som gjelder for alle fartøy.',
  '1. Siktforholdene\n2. Trafikktettheten, herunder konsentrasjoner av fiskefartøy eller andre fartøy\n3. Fartøyets manøvreringsevne, særlig stoppedistanse og dreieevne under rådende forhold\n4. Om natten: bakgrunnslys, f.eks. fra lys på land eller tilbakekastet lys fra egne lanterner\n5. Vind-, sjø- og strømforhold, og nærhet til navigasjonsfarer\n6. Dypgående i forhold til tilgjengelig vanndybde',
  ['sikt', 'trafikk', 'manøvr|stopp|dreie', 'bakgrunn|lys', 'vind|sjø|strøm', 'dypgående|dybde'], { pts: 3, src: E });
const e5_9 = tx('sjovei', 'Hva skal et fartøy gjøre etter regel 13 hvis det er i tvil om det er innhentende eller ikke?',
  'Regel 13(c): gå ut fra at det innhenter, og handle deretter (holde av veien).',
  ['gå ut fra|anta|går ut fra', 'innhent'], { pts: 1, src: E });
const e5_10 = match('sjovei', 'Sett inn riktig gradetall (horisontal sektor) på lanternene 1–5.',
  [['1 – Babord sidelanterne', '112,5°'], ['2 – Akterlanterne', '135°'], ['3 – Aktre topplanterne', '225°'], ['4 – Fremre topplanterne', '225°'], ['5 – Styrbord sidelanterne', '112,5°']],
  ['112,5°', '135°', '225°', '180°', '360°', '90°'],
  'Regel 21: topplanterne 225° (rett forut til 22,5° aktenfor tvers på hver side), sidelanterner 112,5° hver, akterlanterne 135° (67,5° til hver side av rett akterut).',
  { pts: 1, src: E, img: 'ex_lanterne' });

const e5_11 = tx('sjovei', 'Du er kaptein på lasteskipet «Peak Skorpo», underveis i VTS-området Fedje syd. Et fartøy nærmer seg på motsatt kurs: du ser to topplanterner og begge sidelanternene. AIS: lengde 82 m, bredde 16 m, dypgående 7,5 m. Sikten er noe redusert på grunn av lett tåke, det er moderat trafikk, og det er et grunt område på din styrbord side. Beskriv vurderingen din og hva du gjør. Begrunn med alle relevante sjøveisregler og annet relevant regelverk.',
  'VURDERING\n• Møtende situasjon, regel 14: topplanternene (nesten) overett og begge sidelanternene synlige → motsatte/nesten motsatte kurser. Ved tvil: anta at det er slik (14 c).\n• To topplanterner → fartøyet er 50 m eller mer (regel 23); AIS bekrefter 82 m og 7,5 m dypgang – et stort fartøy som trenger dypt vann og kan være begrenset til leden (regel 9).\n• Vi er i sikte av hverandre (regel 3 k), så reglene i del B avsnitt II gjelder – men sikten er redusert. Det krever sikker fart (regel 6) og forsterket utkikk (regel 5).\n• Fare for sammenstøt vurderes med radar/ARPA (CPA/TCPA) og kompasspeiling (regel 7).\n• Grunt område på min styrbord side begrenser hvor mye jeg kan vike til styrbord (regel 2 b – særlige omstendigheter; squat/UKC ved grunt vann).\n\nHANDLING\n• Redusere farten (regel 6 og 8 e) – gir mer tid, mindre squat og mindre interaksjon ved passering.\n• Vike tidlig og tydelig til styrbord så langt det er trygt mot grunnen (regel 14 a og 8 a–b), slik at vi passerer babord mot babord. Ett kort støt når jeg dreier styrbord (regel 34 a).\n• Holde meg på styrbord side av leden (regel 9 a).\n• Avklare passeringen på VTS-kanalen (sjøtrafikkforskriften) med SMCP-fraser, så VTS og andre fartøy hører. Be VTS om informasjon eller navigasjonsassistanse ved behov.\n• Er jeg i tvil om det andre fartøyets intensjoner: minst fem korte og raske støt (regel 34 d).\n• Ikke vike til babord. Er det ikke plass: stoppe eller bakke (regel 8 e).\n• Ekstra utkikk, maskin klar, kontinuerlig overvåking av CPA til fartøyet er passert og klart (regel 8 d).\n• God sjømannskap gjennom hele situasjonen (regel 2).',
  ['regel 14|=14|møtende|motsatt', 'styrbord', 'grunt|grunne|squat', 'redus|fart|regel 6', 'regel 5|utkikk', 'regel 7|radar|cpa|arpa', 'regel 8|tidlig|tydelig', 'regel 9|trangt|leden', 'regel 34|kort støt|fem korte', 'vts|vhf|sjøtrafikk', '50 m|regel 23|to topplanterner', 'regel 2|særlige omstendigheter|sjømannskap'],
  { pts: 8, src: E });

/* ═════════════ SEKSJON 6 – IALA ═════════════ */

const e6_1 = match('iala', 'Kardinalmerker: sett riktig benevnelse på merkene 1–4.',
  [['Merke 1 (svart-gul-svart, toppmerke basis mot basis)', 'Østmerke'], ['Merke 2 (svart over gul, spisser opp)', 'Nordmerke'], ['Merke 3 (gul over svart, spisser ned)', 'Sørmerke'], ['Merke 4 (gul-svart-gul, spisser mot hverandre)', 'Vestmerke']],
  ['Nordmerke', 'Østmerke', 'Sørmerke', 'Vestmerke'],
  'Toppmerket peker mot den svarte delen: N – begge opp (svart øverst), S – begge ned (svart nederst), Ø – ut fra hverandre (svart øverst og nederst), V – mot hverandre (svart i midten).',
  { pts: 1, src: E, img: 'ex_kardinal' });

const e6_2 = tx('iala', 'Forklar hvordan fartøy skal passere merkene i hver kategori: lateralmerker, kardinalmerker, merker for frittliggende grunner/farer, senterledsmerker og spesialmerker.',
  '• Lateralmerker: I leias retning holdes røde (babord) merker på babord side og grønne (styrbord) merker på styrbord side (IALA region A).\n• Kardinalmerker: Passer på den siden merket er oppkalt etter – nordmerke passeres nord for merket osv. Det sikre vannet ligger mot den angitte himmelretningen.\n• Frittliggende grunne/fare: Merket står på eller ved en liten, avgrenset fare med farbart vann rundt. Det kan passeres på alle sider, men med god avstand.\n• Senterledsmerker (sikkert vann): Angir farbart vann rundt merket – midtleia eller ansteining. Det kan passeres på alle sider (normalt holdes merket på babord side).\n• Spesialmerker: Gule, og markerer spesielle områder (kabler, skytefelt, oppdrett o.l.) – ikke primært navigasjonsmerker. Sjekk sjøkartet; brukes de til å merke en led, følger de lateralsystemets form.',
  ['rød|babord', 'grønn|styrbord', 'leias retning|leia', 'oppkalt|siden|himmelretning', 'alle sider|god avstand|fritt', 'farbart|midt|ansteining|sikkert vann', 'gul|kart|spesielle'], { pts: 2.5, src: E });

const e6_3 = match('iala', 'Merk av hvilken kategori navigasjonsmerkene 1–5 på bildet tilhører.',
  [['1 (røde og grønne merker ved leias retning)', 'Lateralmerker'], ['2 (svart-gul-svart, BYB)', 'Kardinalmerke'], ['3 (svart med rødt bånd, to svarte kuler)', 'Frittliggende grunne/fare'], ['4 (gult med gult kryss)', 'Spesialmerke'], ['5 (rødt og hvitt, rød kule)', 'Senterledsmerke']],
  ['Lateralmerker', 'Kardinalmerke', 'Frittliggende grunne/fare', 'Spesialmerke', 'Senterledsmerke'],
  '', { pts: 2, src: E, img: 'ex_iala' });

/* ═════════════ SEKSJON 7 – TIDEVANN ═════════════ */

const e7_1 = match('tidevann', 'Velg riktig betegnelse for tidevannet i de to situasjonene på bildet.',
  [['1 – Sol og måne står vinkelrett (første/siste kvarter)', 'Nippflo'], ['2 – Sol og måne på linje (ny- og fullmåne)', 'Springflo']],
  ['Springflo', 'Nippflo', 'Stormflo', 'Middelvann'],
  'Når sol og måne ligger på linje, forsterker de hverandre og gir springflo (størst forskjell). Når de står vinkelrett, motvirker de hverandre og gir nippflo (minst forskjell).',
  { pts: 2, src: E, img: 'ex_maane' });

const e7_2 = match('tidevann', 'A) Hva kalles høyden under bruer og luftspenn på tegningen? B) Hvilket referansenivå brukes for denne høyden?',
  [['A – Høyden under brua', 'Seilingshøyde'], ['B – Referansenivå', 'Høyeste astronomiske tidevann (HAT)']],
  ['Seilingshøyde', 'Terrenghøyde', 'Høyeste astronomiske tidevann (HAT)', 'Laveste astronomiske tidevann (LAT)', 'Middelvann', 'Normalnull 1954'],
  'Seilingshøyden regnes fra HAT, slik at den oppgitte klaringen normalt er minimum. Dybder regnes fra sjøkartnull (LAT).',
  { pts: 2, src: E, img: 'ex_bru' });

/* ═════════════ NYE SPØRSMÅL FRA ELDRE EKSAMENER ═════════════ */

mc('krefter', 'Hva er «advance» i en dreiesirkel?',
  ['Distansen langs opprinnelig kurs fra roret legges over til kursen er endret 90°', 'Sideveis forflytning ved 90° kursendring', 'Sideveis forflytning ved 180° kursendring', 'Diameteren når fartøyet har stabilisert seg i svingen'], 0,
  'Transfer = sideveis ved 90°. Taktisk diameter = sideveis ved 180°. Final diameter = diameteren i stabil sving.', { src: 'Eksamen 2018/2020', img: 'ex_dreie' });
mc('krefter', 'Hva er «taktisk diameter»?',
  ['Sideveis forflytning fra opprinnelig kurslinje når kursen er endret 180°', 'Distansen fremover ved 90° kursendring', 'Diameteren i stabil sving', 'Avstanden fartøyet trenger for å stoppe'], 0, '', { src: 'Eksamen 2020', img: 'ex_dreie' });
mc('krefter', 'Hvilke tre standardmanøvrer vises typisk på et fartøys wheelhouse poster (manøverdata)?',
  ['Dreiesirkel, stopptest (crash stop) og zig-zag-test', 'Ankring, fortøyning og slep', 'Man over board, Williamson turn og Anderson turn', 'Squat-test, kavitasjonstest og rulletest'], 0,
  'IMO-manøverstandarder: dreiesirkel (advance, taktisk diameter), stopptest (track reach) og zig-zag (kursstabilitet og respons).', { src: 'Eksamen 2018/2020' });
mc('krefter', 'Etter IMOs manøverstandarder skal stoppelengden ved full akterover (track reach) normalt ikke overstige …',
  ['15 skipslengder', '5 skipslengder', '4,5 skipslengder', '30 skipslengder'], 0,
  'IMO: track reach ≤ 15 L (kan økes for svært store skip). Advance ≤ 4,5 L og taktisk diameter ≤ 5 L.', { src: 'Eksamen 2018', sup: true });
mc('krefter', 'Et fartøy testes for full akterover med roret midtskips, men avviker 0,5 kabellengder fra senterlinjen. Hva er den mest sannsynlige årsaken?',
  ['Propellens sidekraft (paddlehjulseffekten) når propellen går akterover', 'At roret ikke stod midtskips', 'Squat', 'Kavitasjon'], 0,
  'Ved bakking dominerer propellens sidekraft og trekker hekken til én side (høyregjenget fast propell: hekken mot babord). Vind og strøm kan også bidra.', { src: 'Eksamen 2020' });
mc('rorprop', 'Hvilken fartøystype i marinen er spesielt opptatt av å unngå kavitasjon, og hvorfor?',
  ['Ubåter – kavitasjonsstøy avslører dem', 'Landgangsfartøy – kavitasjon gir dårlig styring', 'Logistikkfartøy – kavitasjon øker drivstofforbruket', 'Skolefartøy – kavitasjon er farlig for kadetter'], 0,
  'Kavitasjon gir støy som kan oppdages med sonar. Ubåter (og fartøy for antiubåtkrigføring og minemottiltak) vil være så stille som mulig.', { src: 'Eksamen 2020' });
mc('rorprop', 'Hva er hensikten med en dyse rundt propellen (f.eks. Kort-dyse)?',
  ['Å øke skyvekraften ved lav fart og høy belastning (f.eks. taubåter og trålere)', 'Å redusere drivstofforbruket i høy fart', 'Å hindre at tauverk kommer i propellen', 'Å gjøre det mulig å bakke'], 0, '', { src: 'Eksamen 2018', sup: true });
mc('rorprop', 'Hva kjennetegner et Becker-ror (flapror)?',
  ['Et bevegelig flap på bakkant gir mer løft og bedre manøvrering ved lav fart', 'Det er et ror uten rorstamme', 'Det brukes bare på seilbåter', 'Det har to rorblad side om side'], 0, '', { src: 'Eksamen 2018', sup: true });

mc('sjovei', 'Hvilken horisontal sektor har en topplanterne?',
  ['225°', '112,5°', '135°', '360°'], 0, 'Fra rett forut til 22,5° aktenfor tvers på hver side.', { img: 'ex_lanterne' });
mc('sjovei', 'Hvilken horisontal sektor har akterlanternen?',
  ['135°', '225°', '112,5°', '180°'], 0, '67,5° til hver side fra rett akterut.', { img: 'ex_lanterne' });
mc('sjovei', 'Hvilken horisontal sektor har hver sidelanterne?',
  ['112,5°', '135°', '225°', '90°'], 0, 'Fra rett forut til 22,5° aktenfor tvers på sin side.', { img: 'ex_lanterne' });
mc('sjovei', 'Du ser to topplanterner og begge sidelanternene på et fartøy rett forut. Hva vet du om fartøyets lengde?',
  ['Det er 50 m eller lengre', 'Det er under 50 m', 'Det er under 20 m', 'Det er et seilfartøy'], 0,
  'Regel 23: maskindrevne fartøy på 50 m eller mer skal føre aktre topplanterne i tillegg (den er høyere enn den fremre).');
mc('sjovei', 'To fartøy ser hverandre bare på radar i tett tåke. Er de «i sikte av hverandre»?',
  ['Nei – bare når de kan se hverandre visuelt', 'Ja, radar regnes som sikt', 'Ja, hvis begge har AIS', 'Ja, under 2 nm avstand'], 0,
  'Regel 3(k). Da gjelder regel 19 (nedsatt sikt), ikke regel 11–18.');
mc('sjovei', 'Nedsatt sikt, du oppdager et fartøy forut for tvers bare på radar, med fare for sammenstøt. Hva skal du unngå etter regel 19(d)?',
  ['Kursendring til babord (unntatt for et fartøy som innhentes)', 'Kursendring til styrbord', 'Å redusere farten', 'Å gi lydsignaler'], 0,
  'Regel 19(d): unngå babord for fartøy forut for tvers, og unngå å dreie mot et fartøy tvers eller aktenfor tvers.');
mc('sjovei', 'Hvilket lydsignal gir et maskindrevet fartøy med fart gjennom vannet ved nedsatt sikt?',
  ['Ett langt støt minst hvert 2. minutt', 'To lange støt hvert 2. minutt', 'Ett kort støt hvert minutt', 'Fem korte støt'], 0, 'Regel 35(a). To lange støt = underveis uten fart (35 b).', { sup: true });
mc('sjovei', 'Hva betyr ett kort støt fra et fartøy i sikte?',
  ['Jeg endrer kurs til styrbord', 'Jeg endrer kurs til babord', 'Jeg bakker', 'Jeg forstår ikke dine intensjoner'], 0, 'Regel 34(a): 1 kort = styrbord, 2 korte = babord, 3 korte = maskin bakk. Minst 5 korte = tvil/advarsel (34 d).');
mc('sjovei', 'Hva betyr minst fem korte og raske støt?',
  ['Tvil om det andre fartøyets intensjoner / om det gjør nok for å unngå sammenstøt', 'Jeg bakker', 'Mann over bord', 'Jeg har maskinstopp'], 0, 'Regel 34(d).');

tx('vts', 'Hva er risiko, og hvilke to faktorer består den av? Gi et eksempel.',
  'Risiko = sannsynlighet × konsekvens. En hendelse med lav sannsynlighet kan likevel gi høy risiko hvis konsekvensen er alvorlig (f.eks. grunnstøting i høy fart). Tiltak kan redusere sannsynligheten (ekstra utkikk, lavere fart) eller konsekvensen (vanntette dører lukket, personlig verneutstyr).',
  ['sannsynlighet', 'konsekvens', 'produkt|×|ganger|multipl'], { src: 'Eksamen 2019' });

/* ─── Los ─── */
tx('los', 'Du er vaktsjef og får los om bord. Hvordan er ansvarsfordelingen på bro, og finnes det unntak fra hovedregelen?',
  'Hovedregel: Skipsføreren (sjefen) har fortsatt ansvaret for navigeringen og fartøyet. Losen er rådgiver med lokalkunnskap, og vaktsjefen skal overvåke losens råd og fartøyets posisjon (krysskontroll). Er vaktsjefen i tvil om losens handlinger, skal han si fra og tilkalle sjefen – og gripe inn ved umiddelbar fare.\nUnntak: I enkelte farvann/kanaler (f.eks. Panamakanalen) overtar losen ansvaret for navigeringen.',
  ['skipsfører|sjef|kaptein', 'ansvar', 'rådgiver|råd', 'overvåk|kontroller|krysskontroll', 'tvil|si fra|gripe inn', 'unntak|kanal|panama'], { pts: 2, src: 'Eksamen 2022/2023' });
tx('los', 'Hva er et farledsbevis?',
  'Et sertifikat utstedt av Kystverket som gir en navigatør rett til å navigere et bestemt fartøy (eller en fartøysgruppe) uten los i et bestemt farvann/en bestemt led der det ellers er losplikt. Det krever lokalkunnskap og dokumenterte seilaser.',
  ['kystverket', 'uten los|losplikt|fritak', 'farvann|farled|led|område', 'fartøy|navigatør'], { pts: 2, src: 'Eksamen 2022/2023' });
mc('los', 'Hvem har ansvaret for navigeringen når det er los om bord (normalt)?',
  ['Skipsføreren/sjefen – losen er rådgiver', 'Losen', 'Vaktsjefen alene', 'VTS'], 0, '');
mc('los', 'Hvor i SMCP finner du kommunikasjon med los på broen?',
  ['A2/3 – Pilot on the bridge', 'A1/6', 'B1/1', 'A2/1'], 0, 'Pilotage (bestilling av los osv.) står i A1/4.');

/* ─── SAR ─── */
tx('sar', 'Hvilket ansvar og hvilke oppgaver har OSC (On-Scene Co-ordinator)?',
  '• Koordinere alle enheter på skadestedet, etter oppdrag fra HRS/JRCC (SMC)\n• Motta søkeplan fra HRS – eller lage en søkeplan selv hvis det ikke kommer noen – og tildele søkeområder og søkemønstre\n• Holde oversikt over enhetene (posisjon, kapasitet, utholdenhet) og deres sikkerhet, inkl. separasjon mellom fly og fartøy\n• Etablere og styre kommunikasjonen på stedet (arbeidskanal)\n• Endre søkeplanen ved behov (vær, funn, nye opplysninger)\n• Sende jevnlige situasjonsrapporter (SITREP) til HRS, og rapportere funn straks\n• Følge opp overlevende og reddede\n• Anbefale HRS å avslutte eller innstille aksjonen – men det er HRS som beslutter',
  ['koordiner', 'hrs|jrcc|smc|hovedredningssentral', 'søkeplan|søkeområde|tildele', 'sikkerhet', 'kommunikasjon|samband|kanal', 'sitrep|rapport', 'endre|tilpasse', 'avslutt|avblås'], { pts: 4, src: 'Eksamen 2019–2023' });
tx('sar', 'Hvilken internasjonal publikasjon må alle fartøy og fly forholde seg til under en SAR-operasjon, og hvorfor bruker luft- og sjøenheter den samme?',
  'IAMSAR Manual (International Aeronautical and Maritime Search and Rescue Manual) – bind III skal være om bord. Luft- og sjøenheter bruker samme publikasjon for å ha felles prosedyrer, søkemønstre, terminologi og kommunikasjon. Det er nødvendig for å samordne søket og operere trygt sammen.',
  ['iamsar', 'felles|samme', 'prosedyre|søkemønst|terminologi|samordn|koordin'], { pts: 2, src: 'Eksamen 2019–2023' });
tx('sar', 'Alle savnede er funnet i god behold. Kan sjefen som OSC nå avblåse redningsaksjonen? Begrunn.',
  'Nei. Det er HRS (SMC) som leder og avslutter redningsaksjonen. OSC rapporterer funnet til HRS og anbefaler avslutning, og HRS beslutter. HRS kan ha opplysninger OSC ikke har (f.eks. at flere personer var om bord), og alle enheter må få beskjed samtidig.',
  ['=nei', 'hrs|smc|hovedredningssentral|jrcc', 'rapport|anbefal|informer', 'beslutt|avslutt|avblås'], { pts: 2, src: 'Eksamen 2019–2023' });
tx('sar', 'Formelen for track spacing er S = Wu × fw × fv × ff. Hva betyr leddene, og hvorfor brukes korreksjonsfaktorene?',
  '• S – track spacing: avstanden mellom søkesporene.\n• Wu – ukorrigert sveipebredde (sweep width) fra IAMSAR-tabeller. Den avhenger av søkeobjekt (person i vannet, flåte, båt), sikt og søkehøyde.\n• fw – værkorreksjon (vind/sjø gjør objektet vanskeligere å se).\n• fv (eksamen 2022 kaller den Fs) – fartskorreksjon for luftfartøy (høy fart gir kortere tid til å oppdage).\n• ff – utmattelsesfaktor (fatigue, ofte 0,9) når mannskapet er slitent.\nKorreksjonene tilpasser den teoretiske sveipebredden til de faktiske forholdene, så søket får ønsket dekning og sannsynlighet for funn.',
  ['sweep width|sveipebredde|søkebredde', 'vær|weather', 'fart|speed|hastighet', 'fatigue|utmatt|tretthet|slit', 'track spacing|avstand mellom|spor', 'forhold|tilpass|dekning|sannsynlighet'], { pts: 4, src: 'Eksamen 2022', sup: true });
mc('sar', 'Hvem avgjør at en redningsaksjon avsluttes?',
  ['HRS (SMC)', 'OSC', 'Den første enheten som gjør funn', 'Kystradio'], 0, 'OSC anbefaler, HRS beslutter.');
mc('sar', 'Hvilket bind av IAMSAR skal være om bord på fartøy?',
  ['Bind III – Mobile facilities', 'Bind I – Organisation and management', 'Bind II – Mission co-ordination', 'Alle tre'], 0, '', { sup: true });

/* ─── Hardt vær / ytre påvirkninger ─── */
tx('vaer', 'Du er vaktsjef, og det blåser uventet opp til sterk storm med kraftig økende bølgehøyde. Hvilke tiltak kan du iverksette for å redusere værets påvirkning på fartøyet?',
  '• Varsle sjefen; vurder ny rute, le eller nødhavn\n• Reduser farten for å unngå slamming og store bevegelser\n• Legg sjøen inn ca. 20–30° på baugen. Unngå sjøen rett tvers (synkron rulling) og akterlig sjø med fare for broaching/surfing\n• Sikre løse gjenstander og utstyr på dekk og innvendig; lukk vanntette dører, luker og ventiler\n• Begrens og kontroller ferdsel på dekk (sikkerhetsliner, redningsvester)\n• Bruk stabilisatorer; vurder ballast/stabilitet\n• Informer besetningen; øk vakthold og maskinberedskap\n• Følg nøye med på værmelding, posisjon og marginer til land',
  ['sjef|varsle', 'fart|redus', 'baug|kurs|sjøen inn', 'tvers|rulling|akterlig|broach', 'sikre|surr|løse', 'vanntett|luker|dører', 'dekk|ferdsel', 'stabilisator|ballast|stabilitet', 'rute|le|havn'], { pts: 3, src: 'Eksamen 2022/2023' });
tx('vaer', 'Hvilke problemer kan nedising av et fartøy skape?',
  '• Redusert stabilitet: isen gir ekstra vekt høyt oppe → høyere tyngdepunkt og fare for kantring\n• Slagside ved ujevn ising\n• Antenner, radar og sensorer kan falle ut eller gi dårligere ytelse; frosne vinduer gir dårlig sikt\n• Dekksutstyr, ankerspill, livbåter/flåter og våpen kan fryse fast\n• Glatte dekk gir fare for personskader\n• Økt vindfang og vekt gir dårligere manøvrering',
  ['stabilitet|tyngdepunkt|kantr', 'vekt', 'antenne|radar|sensor', 'utstyr|livbåt|flåte|fryser', 'glatt|person'], { pts: 3, src: 'Eksamen 2020' });
tx('vaer', 'Nevn fem områder langs norskekysten som regnes som spesielt værutsatte.',
  'F.eks.: Stad (Stadhavet), Hustadvika, Folda, Frohavet, Vestfjorden, Lopphavet, Jærkysten, Lista, Sklinna/Vikna, Gamvik/Nordkyn, Varangerfjorden og Skagerrak-kysten.',
  ['stad', 'hustadvika', 'folda', 'lopphavet|loppa', 'vestfjorden', 'lista|jæren|jær', 'frohavet'], { pts: 2, src: 'Eksamen 2020' });
tx('vaer', 'Hvilke ulemper har et fartøy med isklasse sammenlignet med et konvensjonelt fartøy?',
  'Kraftigere, tyngre skrog og større maskinkraft gir høyere byggekostnad, høyere vekt og deplasement, og større drivstofforbruk. Skrogformen (rund/isbryterbaug) gir ofte dårligere sjøegenskaper i åpent farvann (kraftig rulling, slamming) og lavere fart.',
  ['vekt|tyngre', 'kostnad|dyrere|pris', 'drivstoff|forbruk', 'rull|sjøegenskap|skrogform'], { pts: 3, src: 'Eksamen 2020', sup: true });
mc('vaer', 'I storm: hvordan bør sjøen normalt komme inn mot fartøyet?',
  ['Ca. 20–30° på baugen med redusert fart', 'Rett tvers', 'Rett akterfra med full fart', 'Rett forfra med full fart'], 0, 'Tvers gir kraftig rulling. Akterlig sjø gir fare for broaching. Rett forfra i høy fart gir slamming.');
mc('vaer', 'Hva er den største faren ved nedising?',
  ['Redusert stabilitet fordi vekten havner høyt oppe', 'Økt fart', 'Mindre vindfang', 'Bedre radarbilde'], 0, '');

/* ═════════════ SCENARIOER – «TENK SELV» ═════════════ */

const c_ankr = kase('ankring', 'Scenario: Ankring i Ofotfjorden over natten',
  'Du er vaktsjef på et marinefartøy (lengde 85 m, dypgang 4,5 m, 9 sjakler kjetting på hvert anker). Klokken er 1600. Sjefen vil at fartøyet skal ligge til ankers i Ofotfjorden til kl. 0800. Vinden er nordøst 10 knop, meldt økende til 20–25 knop fra nordøst i natt.\n\nKartet viser to alternativer:\n• Plass A: 22 m dyp, mudderbunn, godt i le for nordøstlig vind. En sjøkabel går 250 m nord for plassen.\n• Plass B: 30 m dyp, sand/leire, delvis le. Nærmeste grunne og land er 0,5 nm unna, og det er ingen kabler.\nSjefens margin: minst 0,1 nm til nærmeste fare.',
  [
    P_tx('Hvilken ankringsplass velger du? Regn ut hvor mye kjetting du stikker og hvor stor svairadius du trenger, og begrunn valget.',
      'Plass B.\n• Kjetting: Det er meldt økende vind, så jeg bruker ca. 7 × dybden: 7 × 30 m = 210 m ≈ 8 sjakler (8 × 27,5 = 220 m). Det er innenfor 9 sjakler.\n• Svairadius ≈ kjetting + skipslengde = 220 + 85 = 305 m ≈ 0,16 nm. Med 0,1 nm margin trengs ca. 0,26 nm fritt – B har 0,5 nm. OK.\n• Plass A: 22 m × 7 = 154 m → 6 sjakler (165 m). Svairadius 165 + 85 = 250 m – altså helt opp til kabelen, og uten sjefens margin. Man skal aldri ankre slik at ankeret eller kjettingen kan komme i kontakt med sjøkabler (skade på kabel, ankeret kan hekte seg fast). Le og mudderbunn hjelper ikke når kabelen er innenfor svairadiusen.\n• B har god holdebunn (sand/leire) og nok svingrom, selv om den bare gir delvis le.',
      ['=b|plass b', '7 ×|7x|7 x|6 ×|5 ×|dybden', 'sjakl|210|220', 'svai|radius', '305|0,16|0,26|skipslengde', 'kabel', 'margin|0,1'], 4),
    P_tx('Hva gjør du av forberedelser før du går inn mot plass B?',
      '• Lag en ankringsplan i ECDIS/kart: oppløp opp mot vinden (fra sørvest mot nordøst), droppunkt, hjelpelinjer (parallell index, peilinger/overett), «wheel over»/stoppunkter\n• Planlegg 8 sjakler og sjekk svaisirkelen mot marginene\n• Briefe sjefen, ankerlaget på bakken og maskin; risikovurdering/SJA\n• Samband bro–bakk (UHF); klargjør ankeret på lo side og låre det til ca. 1 m over vannet\n• Melde til VTS/havnemyndighet om ankringen\n• Ankerkule/-lanterner klare; ekkolodd og radar i bruk; redusere fart i god tid',
      ['plan|oppløp', 'mot vind|opp mot|vinden', 'parallell|peiling|overett|hjelpelinje', 'brief|sja|risikovurdering', 'uhf|samband', 'lo side|låre|klargjør', 'vts|meld', 'ekkolodd|radar|fart'], 3),
    P_tx('Beskriv hvordan du gjennomfører ankringen fra oppløpet til ankeret sitter.',
      '1. Kom inn på oppløpet opp mot vinden med gradvis lavere fart, og følg hjelpelinjene.\n2. Stopp fartøyet ved droppunktet og gi litt fart akterover.\n3. Dropp ankeret (lo side) når fartøyet begynner å sige akterover. Noter tid og posisjon.\n4. Stikk kjetting gradvis i takt med at fartøyet driver akterover (bakken melder antall sjakler og hvordan kjettingen «står»), så den legger seg utover bunnen.\n5. Ved 8 sjakler: sett bremsen og la kjettingen ta – bruk evt. litt bakk for å få ankeret til å grave seg ned.\n6. Ankeret sitter når kjettingen strammes og så slakker, og fartøyet ligger fast i forhold til faste merker.\n7. Skift signaler, plott ankerposisjon, sett alarmer og ankervakt, og meld til sjefen og VTS.',
      ['mot vind|opp mot|oppløp', 'redus|lav fart|fart', 'stopp|akterover|sige', 'dropp', 'gradvis|i takt|stikk', 'sjakl|8', 'brems', 'sitter|holder|slakker', 'signal|kule|lantern', 'alarm|ankervakt'], 3),
    P_tx('Hvilke oppgaver og hvilket ansvar har ankervakten?',
      '• Kontrollere jevnlig at fartøyet ikke drifter: posisjon mot svaisirkel (ECDIS/GPS-alarm), peilinger og radaravstander til faste punkter\n• Holde utkikk (trafikk, andre fartøy som ankrer, småbåter) og lyttevakt på VHF\n• Følge med på vær, vind, sikt og tidevann\n• Kontrollere signalføring og at kjettingen står riktig\n• Føre logg\n• Varsle vaktsjef/sjef straks ved endringer: drift, økende vind, trafikk som kommer nær, nedsatt sikt\n• Ved nedsatt sikt: gi lydsignaler for fartøy til ankers (regel 35 g)',
      ['drift|dregg', 'posisjon|peiling|radar|alarm', 'utkikk', 'vær|vind|sikt', 'signal|lantern|kule', 'varsle|melde|tilkalle', 'logg', 'lydsignal|vhf'], 2),
    P_tx('Kl. 0130 blåser det 30 knop – mer enn meldt. Ankervakten melder at peilingen til et fyr har endret seg 3° siste halvtime, og at kjettingen rykker. Hvilke indikasjoner på drift kjenner du til, hvilken er den første sikre, og hva gjør du nå?',
      'Indikasjoner på drift:\n• Posisjonen havner utenfor svaisirkelen (GPS/ECDIS-alarm)\n• Peilinger og avstander til faste punkter endres jevnt i én retning (ikke frem og tilbake som ved svai)\n• Kjettingen rykker/vibrerer, eller den står stramt hele tiden uten å slakke\n• Fartøyet ligger ikke lenger opp mot vinden, men faller av og ligger tverrs\n• Endret dybde på ekkoloddet\nFørste sikre indikasjon: posisjonen beveger seg vedvarende ut av svaisirkelen, bekreftet med uavhengige metoder (GPS og peiling/radaravstand). Én enkel peilingsendring kan skyldes svai.\nTiltak nå:\n• Varsle sjefen; kall ut ankerlag og få maskin klar straks\n• Stikk mer kjetting (9 sjakler) for bedre holdekraft\n• Bruk maskin for å avlaste kjettingen (kjør sakte forover mot vinden)\n• Vurder å droppe anker nr. 2\n• Holder det ikke: hiv og ankre på nytt på en bedre plass, eller gå til sjøs/dampe opp mot været\n• Meld til VTS; hold utkikk på trafikk og grunner i drivretningen',
      ['svaisirkel|svai', 'peiling|avstand|radar', 'rykk|vibrer|stram', 'tverrs|faller av|vind', 'gps|ecdis|posisjon', 'sjef|varsle', 'maskin', 'mer kjetting|stikk|9 sjakler', 'anker nr|andre anker|to anker|anker 2', 'hiv|ankre på nytt|til sjøs|ny plass'], 4),
  ], { src: 'Scenario', pts: 16 });

kase('ankring', 'Scenario: Ankring av fregatt i Bjørnafjorden (regneoppgave)',
  'Du er vaktsjef på KNM Fridtjof Nansen (lengde 133 m, dypgang 7,65 m med baugthruster ute). Fartøyet skal ligge til ankers fra kl. 1700 til 0800. Vinden er øst 15 knop, meldt å dreie til vest 10 knop i løpet av kvelden. Sjefens margin: minst 0,1 nm til nærmeste fare og minst 10 m dybde. Kjetting: 9 sjakler på styrbord anker.',
  [
    P_mc('Ankringsposisjonen har 40 m dybde. Du vil bruke 5 × dybden. Hvor mange sjakler stikker du?',
      ['8 sjakler (220 m)', '5 sjakler (137,5 m)', '7 sjakler (192,5 m)', '9 sjakler (247,5 m)'], 0,
      '5 × 40 m = 200 m. 200 / 27,5 = 7,3 → rund opp til 8 sjakler (220 m).', 2),
    P_mc('Omtrent hvor stor svairadius får du med 8 sjakler?',
      ['Ca. 350 m (≈ 0,19 nm)', 'Ca. 220 m (≈ 0,12 nm)', 'Ca. 133 m (≈ 0,07 nm)', 'Ca. 700 m (≈ 0,38 nm)'], 0,
      'Svairadius ≈ kjetting + skipslengde = 220 + 133 = 353 m ≈ 0,19 nm (kjettingens horisontale lengde er litt kortere – dette er konservativt).', 2),
    P_mc('Hvor stort fritt område trenger du da rundt ankerposisjonen for å holde sjefens margin?',
      ['Ca. 0,29 nm radius fritt for fare', 'Ca. 0,1 nm', 'Ca. 0,19 nm', 'Ca. 1 nm'], 0,
      '0,19 nm svairadius + 0,1 nm margin ≈ 0,29 nm. Husk også dybdekravet (min 10 m) inne i hele svaisirkelen.', 2),
    P_tx('Vinden skal dreie fra øst til vest i løpet av kvelden. Hva betyr det for valget av ankringsplass og planen?',
      '• Fartøyet svinger rundt ankeret fra å ligge vest for det til å ligge øst for det – hele svaisirkelen må være fri for fare og ha nok dybde.\n• Velg en plass som gir le for vestlig vind (den som skal blåse gjennom natten), ikke bare for vinden nå.\n• Ved vinddreiningen kan kjettingen bli liggende rundt ankeret/vri ankeret løs – ankervakten må følge spesielt med da.\n• Oppløpet legges opp mot vinden som blåser når du ankrer (østlig).',
      ['svai|svinger|svingrom', 'hele sirkelen|fri|dybde', 'vest|vestlig', 'le', 'løs|vri|følge med|ankervakt', 'oppløp|mot vinden'], 3),
  ], { src: 'Scenario (eksamen 2019)', pts: 9 });

const c_skorpo = kase('sjovei', 'Scenario: «Peak Skorpo» møter et stort fartøy i Fedje syd',
  'Du er vaktsjef på lasteskipet «Peak Skorpo» (110 m, dypgang 6,5 m), underveis inn mot Fedje i VTS-området, 12 knop. Det er natt. Et fartøy nærmer seg rett forut på motsatt kurs. Du ser to topplanterner nesten overett og begge sidelanternene. AIS: lengde 82 m, bredde 16 m, dypgang 7,5 m. Sikten er noe redusert av lett tåke, det er moderat trafikk, og det er et grunt område like på din styrbord side.',
  [
    P_tx('Hva slags situasjon er dette, og hva forteller lanternene og AIS deg?',
      '• Møtende situasjon, regel 14: topplanternene (nesten) overett og begge sidelanternene → motsatte eller nesten motsatte kurser. Ved tvil: anta at det er slik (14 c).\n• To topplanterner → fartøyet er 50 m eller mer (regel 23). AIS bekrefter 82 m.\n• Dypgang 7,5 m: et dyptgående fartøy som trenger leden. Det er ikke signalisert «hemmet av sin dypgang» (tre røde), så vanlige regler gjelder.\n• Vi ser hverandre visuelt → «i sikte av hverandre» (regel 3 k). Del B avsnitt II gjelder.',
      ['regel 14|=14|møtende', 'overett|begge sidelantern', '50|regel 23|to topplanterner', 'dypgang|dyp', 'i sikte|regel 3|visuelt'], 2),
    P_tx('Hvilke regler gjelder, og hva gjør du? Husk grunnen på styrbord side.',
      '• Regel 14: begge skal dreie til styrbord og passere babord mot babord.\n• Grunnen på styrbord side begrenser manøveren – regel 2(b) (særlige omstendigheter) og regel 8 (manøveren skal være trygg og gi passering på trygg avstand).\n• Regel 6 og 8(e): reduser farten. Det gir mer tid, mindre squat og mindre interaksjon nær grunnen.\n• Vik tidlig og tydelig til styrbord så langt det er trygt. Gi ett kort støt (regel 34 a).\n• Regel 9: hold deg på styrbord side av leden.\n• Regel 5 og 7: ekstra utkikk; radar/ARPA for CPA/TCPA.\n• Sjøtrafikkforskriften: avklar passeringen på VTS-kanalen med SMCP-fraser («I am altering course to starboard»), så VTS og andre hører.\n• Ikke vik til babord.',
      ['regel 14|styrbord', 'grunt|grunne|regel 2|særlige', 'redus|fart|regel 6', 'tidlig|tydelig|regel 8', 'kort støt|regel 34', 'regel 9|leden|trangt', 'utkikk|radar|cpa|regel 5|regel 7', 'vts|vhf', 'ikke babord|aldri babord|ikke til babord'], 5),
    P_tx('Det motgående fartøyet svarer ikke på VHF og ser ikke ut til å dreie. Avstanden er 1,2 nm og minker. Hva gjør du nå?',
      '• Gi minst fem korte og raske støt (regel 34 d), gjerne supplert med lyssignal.\n• Kall opp fartøyet på nytt (VTS-kanal og kanal 16), og be VTS om hjelp (navigasjonsassistanse eller trafikkorganisering).\n• Reduser farten kraftig – stopp eller bakk om nødvendig (regel 8 e). Lav fart gir tid og reduserer konsekvensen.\n• Dreie så langt til styrbord som dybden tillater. Ikke til babord.\n• Varsle sjefen og hold maskin og ankerberedskap klar.\n• Følg med på CPA til fartøyene er passert og klare (regel 8 d).',
      ['fem korte|5 korte|regel 34', 'vhf|kall opp|vts', 'stopp|bakk|reduser|regel 8', 'styrbord', 'ikke babord|unngå babord', 'sjef|varsle', 'cpa|følge med|passert'], 3),
    P_tx('Tåken tetner og dere mister hverandre av syne – dere ser hverandre bare på radar. Hvilke regler gjelder nå, og hva endres?',
      '• Fartøyene er ikke lenger i sikte av hverandre → regel 19 (nedsatt sikt) gjelder i stedet for regel 14.\n• Det er ingen kursholder eller vikeplikt – begge skal manøvrere hvis det er fare for sammenstøt (19 d).\n• 19 d: unngå kursendring til babord for et fartøy forut for tvers; unngå å dreie mot fartøy tvers eller aktenfor tvers.\n• 19 e: hører du tåkesignal forut for tvers, reduser til minste styrefart – eventuelt stopp.\n• Sikker fart tilpasset sikten, maskin klar for umiddelbar manøver (19 b).\n• Lydsignaler etter regel 35: ett langt støt minst hvert 2. minutt.\n• Bruk radar systematisk (regel 7) og VTS.',
      ['regel 19|=19', 'ikke i sikte|nedsatt sikt', 'begge|ingen vikeplikt|ingen kursholder', 'babord', 'minste styrefart|stopp|redus', 'regel 35|langt støt|lydsignal', 'radar|regel 7', 'maskin klar|sikker fart'], 3),
  ], { src: 'Scenario (eksamen 2024/2025)', pts: 13 });

kase('sjovei', 'Scenario: Kryssende kurs med en kursholder som gjør feil',
  'Du er vaktsjef på en korvett i 18 knop med kurs nord, i klart vær på dagtid i åpent farvann. Et stort lasteskip ses 30° på styrbord baug, ca. 4 nm unna. Det styrer vest. Peilingen er konstant og avstanden minker.',
  [
    P_tx('Vurder situasjonen. Hvem har vikeplikt, og hva gjør du?',
      '• Konstant peiling og minkende avstand → fare for sammenstøt (regel 7).\n• Kryssende kurser (regel 15): jeg har fartøyet på min styrbord side → jeg har vikeplikt og skal om mulig unngå å gå forenom det.\n• Regel 16: handle tidlig og vesentlig.\n• Tiltak: legg kraftig om til styrbord (f.eks. 40–60°) slik at jeg går aktenom, og/eller reduser farten. Ett kort støt når jeg dreier (regel 34 a).\n• Kontroller at manøveren virker – peilingen skal begynne å endre seg (regel 8 d).',
      ['konstant peiling|fare for sammenstøt|regel 7', 'regel 15|styrbord side', 'vikeplikt|holde av veien|vike', 'tidlig|vesentlig|regel 16', 'styrbord', 'aktenom|bak', 'fart', 'kort støt|regel 34'], 3),
    P_tx('Du har lagt om 50° til styrbord. Etter 3 minutter ser du at lasteskipet også har lagt om – til babord, mot deg. Hva gjør du nå?',
      '• Gi minst fem korte støt (regel 34 d) og kall opp fartøyet på VHF for å klargjøre intensjonene.\n• Reduser farten kraftig – stopp eller bakk om nødvendig (regel 8 e). Det tar fart av situasjonen.\n• Fortsett ev. dreiningen til styrbord (rundtørn) bort fra det andre fartøyet. Ikke dreie til babord, da kan dere dreie inn i hverandre.\n• Varsle sjefen. Overvåk CPA kontinuerlig.',
      ['fem korte|5 korte|regel 34', 'vhf|kall opp', 'redus|stopp|bakk|regel 8', 'styrbord|rundtørn', 'ikke babord|unngå babord', 'sjef', 'cpa|overvåk'], 3),
    P_mc('Hvilken regel brøt lasteskipet?',
      ['Regel 17 – som kursholder skal det holde kurs og fart, og ikke dreie til babord for et fartøy på sin babord side', 'Regel 13 – innhenting', 'Regel 14 – møtende', 'Regel 19 – nedsatt sikt'], 0,
      'Regel 17(a)(i) og 17(c). Kursholderen kan manøvrere når det er klart at vikepliktig ikke gjør nok (17 a ii), men skal da ikke dreie til babord for et fartøy på sin babord side.', 1),
  ], { src: 'Scenario', pts: 7 });

const c_vts = kase('vts', 'Scenario: Fra Bergen mot Florø – VTS, endret plan og storm',
  'Du er vaktsjef på et marinefartøy (55 m) som går fra Bergen havn. Det er planlagt seilas nordover mot Florø. Fedje VTS-område starter ved Kvarven.',
  [
    P_tx('Hva må du gjøre før du begynner å bruke VTS-området, og hvordan skal du kommunisere? Henvis til regelverk.',
      '• Søke om tillatelse/melde inn FØR innseiling (og før avgang fra kai i området): på VTS-ens VHF-kanal eller via SafeSeaNet Norway. Militære fartøy kan, etter avtalen mellom Sjøforsvaret og Kystverket, bruke telefon.\n• Oppgi kjennesignal, navn og planlagt seilingsrute. Opplys også om AIS er avslått eller WAIS brukes.\n• Hold lyttevakt på VTS-kanalen under hele seilasen.\n• Hjemmel: sjøtrafikkforskriften (kap. 1 og 2, og kap. 3 for området) og avtalen Sjøforsvaret–Kystverket.',
      ['før', 'søk|melde|tillatelse', 'vhf|safeseanet|telefon', 'kjennesignal|kallesignal|navn', 'rute', '=ais|wais', 'lyttevakt|vts-kanal|lytte', 'sjøtrafikkforskrift|avtale'], 3),
    P_tx('Du velger å kommunisere med sjøtrafikksentralen på telefon. Hvilke retningslinjer gjelder da?',
      '• Brobesetningen skal kunne nås direkte (ikke via sentralbord).\n• «Anonymt» kallesignal kan brukes.\n• I tidskritiske situasjoner brukes ikke telefon – da brukes VHF (med fartøysnavn).\n• Lyttevakt på VHF opprettholdes, og informasjon som angår andre fartøy går på VHF.',
      ['direkte|brobesetning|bro', 'anonym|kallesignal', 'tidskritisk|vhf', 'lyttevakt|andre fartøy'], 2),
    P_tx('Nord for Hjeltaskjeret møter du «Braut», som AIS viser er 22 m lang. Du vil avklare passeringen. Hvilken kanal kaller du opp på, og hvorfor?',
      '«Braut» er under 24 m og har ikke plikt til å lytte på VTS-kanalen. Kall derfor opp på VHF kanal 16 (anrop) og avtal eventuelt en arbeidskanal. Informer gjerne VTS om avtalen.\nHadde fartøyet vært 24 m eller mer, skulle passeringen vært avklart på VTS-kanalen.\n(Sjekk mot PP – svaret er utledet fra lengdegrensen.)',
      ['22|under 24|24', 'ikke plikt|lytter ikke|ikke lyttevakt', '=16|kanal 16', 'arbeidskanal|bytte kanal', 'vts'], 2, { sup: true }),
    P_tx('Ved Fedje melder maskinisten om en oljelekkasje. Fremdriftsmaskineriet må stoppes for reparasjon, og sjefen vil ankre i Fensfjorden i stedet for å gå til Florø. Hva må du gjøre før du endrer kurs og avviker fra den innmeldte ruten?',
      '• Melde endringen til VTS før du avviker fra ruten (opplysningsplikt, sjøtrafikkforskriften) og få ny klarering. Det kan komme vilkår, f.eks. maskineri klart ved ankring.\n• Oppdatere ruteplanen (ECDIS) og sjekke den nye ruten for farer, dybder og marginer.\n• Avklare med sjefen og maskin hvor lenge fremdriften er tilgjengelig og hvilken redusert kapasitet du har.\n• Begynne ankringsforberedelsene.',
      ['vts|melde', 'før', 'opplysningsplikt|endring', 'klarering|tillatelse|vilkår', 'ruteplan|ecdis|rute', 'maskin|sjef'], 2),
    P_tx('Vinden er SSØ 15 m/s og meldt økende fra samme retning gjennom natten. Ankringsplass 1 ligger på sørsiden av fjorden, rett under høye fjell (le for sørlig vind), 35 m dyp. Ankringsplass 2 ligger midtfjords, åpen mot sørøst, 25 m dyp og nær farleden. Begge har sandbunn. Hvilken velger du, og hvorfor? Hvor mye kjetting trenger du?',
      'Plass 1.\n• Den gir le for vinden som skal øke gjennom natten. Mindre sjø og mindre belastning på ankeret gir mindre fare for drift.\n• Plass 2 er åpen mot vinden, og ved drift havner du i farleden – det er farlig for deg og andre. Dessuten er det mer trafikk nær ankeret.\n• Dybden på plass 1 krever mer kjetting: i sterk vind 6–8 × 35 m ≈ 210–280 m ≈ 8–10 sjakler. Sjekk at du har nok kjetting, og at svaisirkelen (kjetting + skipslengde + margin) er fri.\n• Vær oppmerksom på fallvinder ned fra fjellene.',
      ['plass 1|=1', 'le|ly', 'økende|natt|vind', 'farled|trafikk', 'drift', 'kjetting|sjakl', '6|7|8|×', 'svai|svaisirkel'], 3),
    P_tx('Hvilke tiltak kan du gjøre for at fartøyet skal ligge best mulig på ankeret i denne vinden?',
      '• Stikke rikelig kjetting (6–10 × dybden)\n• Bruke ankeret på lo side\n• Vurdere å droppe anker nr. 2 (to anker reduserer giring og øker holdekraften)\n• Ha maskin klar og eventuelt bruke maskin for å avlaste ankeret i kastene\n• Følge tett med (ankervakt, alarmer) og ha plan for å gå til sjøs om ankeret ikke holder',
      ['kjetting|stikk', 'lo side|=lo', 'to anker|anker nr|andre anker', 'maskin', 'ankervakt|alarm|følge med', 'plan|til sjøs'], 2),
    P_tx('Rett før dropp avbryter sjefen ankringen: fartøyet skal til kai på Haakonsvern og ligge over helgen, og det er meldt mye vind fra lørdag. Hvilke tiltak gjør du ved fortøyningen?',
      '• Doble trossene og legg ut ekstra spring og brest\n• Sørg for jevn lengde, vinkel og elastisitet på trosser som virker i samme retning\n• Sy trossene på pullertene\n• Smerting der trossene går gjennom gatt\n• Ekstra og kraftige fendere\n• Juster for tidevann, og gi vaktlaget instruks om å sjekke og justere trossene\n• Sjekk vinsjer/automatisk tension\n• Rottesperrer\n• Sikre landgang og dekk; ha en plan for vaktlaget (tilsynsrunder, hvem som tilkalles)',
      ['doble', 'ekstra|flere trosser|spring|brest', 'lengde|vinkel|elastisitet', 'sy', 'smerting|gnag', 'fender|fendr', 'tidevann|juster', 'vaktlag|tilsyn|sjekk'], 3),
  ], { src: 'Scenario (eksamen 2020)', pts: 17 });

const c_sar = kase('sar', 'Scenario: Savnet fiskebåt i Vestfjorden',
  'Du er vaktsjef på KNM Skudd sør av Lødingen i Vestfjorden kl. 1300 i mars. Sikten er god, vinden 15 knop fra 200°, bølgehøyden 1–2 m. Kystradio sender en MAYDAY RELAY: fiskebåten «Argo» (50 fot, 2 personer) gikk fra Stamsund kl. 0200 og skulle være i Lødingen kl. 1000. Siste kontakt var kl. 0500, da båten nettopp hadde passert Svelleia nord av Skrova. Den hadde motorproblemer og redusert fart. Båten svarer ikke på telefon eller VHF.',
  [
    P_tx('Skal du svare Kystradio umiddelbart? Hva må du gjøre før du stiller fartøyet til disposisjon?',
      '• Ikke avbryt sendingen – lytt og noter alle opplysningene. Svar når relayen er ferdig og kanalen er ledig.\n• Varsle sjefen straks. Et marinefartøy er i oppdrag: sjefen må klarere med operativt hovedkvarter (FOH) før fartøyet stilles til disposisjon for en SAR-aksjon. Plikten til å yte assistanse gjelder likevel.\n• Kontakt så Kystradio/HRS: oppgi posisjon, ETA, kapasiteter (helikopterdekk, MOB-båt, sanitet) og at fartøyet stiller.',
      ['ikke avbryt|lytt|noter', 'sjef', 'foh|hovedkvarter|klarere|tillatelse', 'plikt|assistanse', 'posisjon|eta|kapasitet'], 3),
    P_tx('Kystradio gir KNM Skudd rollen som OSC. Hvilket ansvar har OSC?',
      'Koordinere alle enheter på stedet etter oppdrag fra HRS. OSC mottar eller lager søkeplan, tildeler søkeområder og -mønstre, holder oversikt over enhetene og deres sikkerhet, etablerer kommunikasjon (arbeidskanal), endrer planen ved behov, sender SITREP til HRS jevnlig og rapporterer funn. OSC kan anbefale å avslutte, men det er HRS som beslutter.',
      ['koordiner', 'hrs', 'søkeplan|søkeområde|tildel', 'sikkerhet', 'kommunikasjon|kanal', 'sitrep|rapport', 'avslutt'], 4),
    P_tx('Hvordan definerer du søkeområdet og datum ut fra opplysningene?',
      '• Siste kjente posisjon (LKP): Svelleia nord av Skrova kl. 0500. Planlagt rute derfra mot Lødingen.\n• Motorproblemer og redusert fart → båten kan ha kommet alt fra noen få nm til langt inn mot Lødingen. Søkeområdet blir et belte langs ruten («track line»), fra LKP mot destinasjonen, med bredde for navigasjonsfeil.\n• Drift: Er båten uten fremdrift, driver den med vind (fra 200° → mot nordøst) og strøm. Datum forskyves mot nordøst og mot land/skjær på le side.\n• Prioriter de mest sannsynlige områdene: ruten nær LKP og le kyst nordøst for ruten.\n• Del området i delområder for tildeling.',
      ['lkp|siste kjente|svelleia|skrova', 'rute|track', 'fart|motor', 'drift|vind', 'nordøst|le|land', 'sannsynlig|prioriter', 'delområde|del opp'], 4),
    P_tx('Tre fartøyer melder seg: «Taresund» (taretråler, 15,5 m), MS «Midnatsol» (hurtigrute, 136 m) og «Haugagut» (fiskebåt, 70 m). Hvordan tasker du dem og deg selv? Senere melder et redningshelikopter seg – hvordan tasker du det?',
      'Prinsipper:\n• Små, manøvrerbare fartøy med lite dypgang → nær land, i skjærgård og grunt farvann på le side, der et fartøy uten fremdrift kan ha drevet.\n• Store fartøy med høy øyehøyde (god utkikk) men dårlig manøvrerbarhet → åpent, dypt farvann. Hurtigruten kan søke langs sin egen rute/ruten til «Argo» (track line), «Haugagut» parallellsøk i åpent farvann.\n• Eget fartøy: mest sannsynlige område nær ruten, med radar og god utkikk, og som koordinator.\n• Helikopteret: rask og har stor dekningsevne – gi det det mest sannsynlige området eller strandlinjen/skjærene, der overflatefartøy kommer sakte frem. Avklar separasjon og kommunikasjon. Det kan også heise opp personer.',
      ['små|liten|taresund', 'land|skjær|grunt|le', 'stor|hurtigrute|midnatsol|haugagut', 'åpent|dypt', 'øyehøyde|utkikk', 'rute|track|parallell', 'helikopter', 'rask|sannsynlig|strand'], 4),
    P_tx('Kl. 1430 finnes vraket av «Argo» ved Brødrene varde. Ingen personer er observert. Hvordan endrer dette situasjonen, og hva ber du HRS om?',
      '• Nytt datum: vrakposisjonen. Søket konsentreres om personer i vannet/flåte rundt vraket og nedover i drivretningen (vind og strøm), samt land og skjær i nærheten.\n• Kort overlevelsestid i kaldt vann i mars – det haster.\n• Be HRS om: flere helikoptre/fly, driftberegning (SAR-modell for personer i vannet), redningsskøyte, info om personene (overlevelsesdrakt, flytevest), værprognose, og eventuelt å varsle land-/politiressurser for strandsøk.\n• Tildel nye søkeområder, med de raskeste enhetene nærmest vraket.',
      ['datum|vrak', 'drift|vind|strøm', 'personer i vannet|piw|flåte', 'kaldt|overlevelse|haster', 'helikopter|fly|ressurser', 'driftberegning|beregn|modell', 'redningsskøyte', 'nye område|tildel'], 3),
    P_tx('Kl. 1900 er det mørkt og ingen funn. En redningsskøyte, tre små fiskebåter og to lystbåter er med. Beholder du alle ressursene? Hvem dimitterer du?',
      'Nei, ikke nødvendigvis. I mørket har lystbåter og små fiskebåter lav søkeeffekt (lite lys, lav øyehøyde, ingen FLIR) og selv økt risiko. Dimitter dem (lystbåtene først) etter avtale med HRS. Behold enheter med søkelys, radar og nattsikt: redningsskøyta, marinefartøy og helikopter. Takk dem og registrer at de forlater søket.',
      ['lystbåt', 'mørk|natt', 'sikkerhet|risiko', 'søkelys|radar|nattsikt|flir|lys', 'hrs|avtale|informer', 'beholde|redningsskøyte'], 3),
    P_tx('Alle personer er funnet. Kan du som OSC avblåse redningsaksjonen?',
      'Nei. OSC rapporterer funnet til HRS og anbefaler avslutning. Det er HRS (SMC) som avslutter aksjonen og gir beskjed til alle enheter.',
      ['=nei', 'hrs|smc', 'rapport|anbefal', 'avslutt|beslutt'], 1),
  ], { src: 'Scenario (eksamen 2019/2020)', pts: 22 });

const c_kai = kase('rorprop', 'Scenario: Til kai i trangt havnebasseng',
  'Du skal legge et fartøy (75 m) med én høyregjenget fast propell, ett ror og baugthruster til kai i et trangt havnebasseng. Kaien ligger nord–sør langs havnens østside. Det blåser 12 knop fra øst (fralandsvind – vinden blåser fra kaien og ut). Innseilingen til bassenget går over et område med 6 m dybde, og fartøyets dypgang er 4,5 m.',
  [
    P_tx('Hvilken side legger du til med, og hvorfor?',
      'Babord side mot kai (fartøyet ligger med baugen nordover og babord mot østkaien – eller tilsvarende). Med høyregjenget fast propell trekkes hekken mot babord når du bakker for å stoppe – altså inn mot kaien – og fartøyet legger seg parallelt.',
      ['babord', 'høyregjenget|right|propell', 'bakk|akterover|stopp', 'hekk|hekken', 'inn mot kai|mot kaien|parallell'], 2),
    P_tx('Hvordan påvirker fralandsvinden planen din?',
      '• Vinden presser fartøyet ut fra kaien, så du må komme inn med noe større vinkel og være bestemt helt inn.\n• Få en trosse i land tidlig (forspring/baugtrosse forut), og arbeid deretter inn hekken på springen («springe inn» med ror og maskin forover mot spring).\n• Baugthrusteren holder baugen inn mot kaien (den virker best ved lav fart).\n• Baugen faller lettest av for vind (pivotpunktet ligger forut ved fart forover) – vær klar med thrusteren.\n• Vurder taubåt hvis vinden øker.',
      ['presser|ut fra kai|driver', 'vinkel', 'trosse|spring|tidlig', 'springe|ror og maskin', 'thruster', 'taubåt'], 3),
    P_tx('Hva må du være oppmerksom på når du går over området med 6 m dybde?',
      'H/T = 6 / 4,5 ≈ 1,33 → under 1,5, så gruntvannseffekten er betydelig. Squat øker – særlig med fart – og under-keel clearance krymper. Fartøyet blir trått: større dreiesirkel og dårligere ror- og propellrespons. Gå over med lav fart, og følg med på ekkoloddet og tidevannet. Interaksjon med kanten/banken kan også trekke hekken.',
      ['1,33|1,3|h/t', '1,5|betydelig', 'squat', 'fart|redus|lav', 'dreiesirkel|respons|trått|treg', 'ukc|under-keel|ekkolodd|tidevann'], 2),
    P_mc('Du bakker for å stoppe ved kaien. Hvor ligger pivotpunktet nå, og hva betyr det for baugthrusteren?',
      ['Langt akter – baugthrusteren får lang arm og god virkning', 'Langt forut – baugthrusteren virker dårlig', 'Midtskips – ingen betydning', 'Utenfor skroget – thrusteren virker ikke'], 0,
      'Akterover flytter pivotpunktet seg akter (ca. 1/4 L fra hekken). Baugthrusteren får lang momentarm og flytter baugen effektivt.', 1),
  ], { src: 'Scenario', pts: 8 });

kase('vaer', 'Scenario: Storm på vei over Stad',
  'Du har kvelds- og nattevakt på en fregatt som går nordover forbi Stad. Værmeldingen sa liten kuling, men vinden har økt til sterk storm fra sørvest, og bølgehøyden er 7–8 m og økende. Fartøyet går 16 knop med sjøen inn akterlig fra babord.',
  [
    P_tx('Hvilke umiddelbare tiltak gjør du?',
      '• Varsle sjefen\n• Vurder kurs og fart: med akterlig sjø er det fare for surfing og broaching. Reduser farten, og vurder å legge sjøen inn ca. 20–30° på baugen (vende og dampe opp mot sjøen) eller søke le\n• Sikre løse gjenstander; lukk vanntette dører og luker; stans arbeid og ferdsel på dekk\n• Informer besetningen; bruk stabilisatorer; maskin i beredskap\n• Følg med på posisjon, marginer til land og værutviklingen; vurder nødhavn',
      ['sjef', 'fart|redus', 'broach|surf|akterlig', 'baugen|20|30|opp mot', 'sikre|løse', 'vanntett|luker|dører', 'dekk|ferdsel', 'le|nødhavn|rute'], 3),
    P_tx('Utpå natten faller temperaturen kraftig, og det begynner å ise på overbygningen. Hva betyr det, og hva gjør du?',
      'Ising legger vekt høyt oppe → høyere tyngdepunkt og redusert stabilitet (fare for slagside eller kantring). Antenner og sensorer kan falle ut, og dekk og utstyr fryser.\nTiltak: reduser farten og legg om kurs for å få mindre sjøsprøyt over fartøyet, søk le/varmere farvann, sett i gang isbanking/fjerning når det er trygt, overvåk stabiliteten og varsle sjefen.',
      ['stabilitet|tyngdepunkt|kantr', 'vekt', 'antenne|sensor|radar', 'fart|kurs|sprøyt', 'le|varmere', 'fjerne|bank|isfjerning'], 2),
  ], { src: 'Scenario', pts: 5 });

kase('los', 'Scenario: Uenig med losen',
  'Du er vaktsjef på et fartøy med los om bord på vei inn en trang led i mørket. Sjefen har stående ordre om minst 0,1 nm avstand til grunner. Losen ber om en kursendring som ifølge ECDIS vil føre fartøyet 0,05 nm fra en grunne.',
  [
    P_tx('Hva gjør du?',
      'Losen er rådgiver – ansvaret ligger fortsatt hos sjefen/skipsføreren, og vaktsjefen skal overvåke losen. Si fra til losen straks og spør om hensikten (kanskje vet han noe om strøm eller trafikk). Kryssjekk med ECDIS, radar og visuelt. Er dere fortsatt uenige, eller er du i tvil: tilkall sjefen umiddelbart, siden sjefens stående ordre blir brutt. Ved umiddelbar fare: grip inn (endre kurs/fart) og forklar etterpå. Loggfør hendelsen.',
      ['rådgiver|råd', 'ansvar|sjef', 'si fra|spør|kommuniser', 'ecdis|radar|krysssjekk|kryssjekk|kontroller', 'tilkall|varsle sjef', 'stående ordre|margin', 'grip inn|umiddelbar fare', 'logg'], 3),
  ], { src: 'Scenario', pts: 3 });

kase('tidevann', 'Scenario: Under brua og over grunna',
  'Du er vaktsjef på KNM Fridtjof Nansen (mast 32,25 m over vannlinjen, dypgang 7,65 m med baugthruster ute). Det er meldt kraftig lavtrykk (980 hPa) og pålandsvind.',
  [
    P_mc('Ruten går under en bru med seilingshøyde 40 m i sjøkartet. Er det trygt, og hva må du tenke på?',
      ['Normalt ja – seilingshøyden gjelder fra HAT – men lavtrykk/stormflo kan heve vannet over HAT, så klaringen kan bli mindre', 'Nei, seilingshøyden gjelder fra LAT, så ved høyvann er det for lavt', 'Ja, alltid, for høyden er oppgitt med 10 m margin', 'Nei, seilingshøyden gjelder bare ved middelvann'], 0,
      'Seilingshøyden regnes fra HAT. 40 − 32,25 ≈ 7,75 m klaring ved HAT. Ekstrem vannstand (lavtrykk og pålandsvind) kan likevel gi vann over HAT. Sjekk vannstandsvarselet.', 2),
    P_mc('Et sund har kartdybde 6,8 m (fra sjøkartnull/LAT). Tidevannet er +0,6 m, og lavtrykket gir ca. +0,3 m. Kan du passere?',
      ['Nei – ca. 7,7 m dybde gir nesten ingen klaring for 7,65 m dypgang, og squat kommer i tillegg', 'Ja, med god margin', 'Ja, fordi lavtrykk senker vannstanden', 'Ja, kartdybden er minste dybde ved høyvann'], 0,
      '6,8 + 0,6 + 0,3 = 7,7 m. Med 7,65 m dypgang er det ingen reell UKC, og squat (H/T ≈ 1) kommer i tillegg. Finn en annen rute.', 2),
    P_mc('Lavtrykket på 980 hPa er ca. 33 hPa under normalt (1013 hPa). Omtrent hvor mye påvirker det vannstanden?',
      ['Ca. +33 cm (høyere vannstand)', 'Ca. −33 cm (lavere vannstand)', 'Ca. +3 cm', 'Ingen effekt'], 0, 'Omvendt barometereffekt: ca. 1 cm per hPa.', 1),
  ], { src: 'Scenario', pts: 5, sup: true });

/* ═════════════ PRØVEEKSAMENER ═════════════ */

const EXAMS = [
  {
    id: 'A', name: 'Prøveeksamen – 2024/2025-format',
    desc: 'Samme oppgaver og poeng som de siste eksamenene: 7 seksjoner med dra-og-slipp-, sant/usant- og tekstoppgaver.',
    sections: [
      { name: 'Seksjon 1 – Krefter som virker på fartøy', items: [e1_1, e1_2, e1_3, e1_4, e1_5, e1_6, e1_7, e1_8, e1_9, e1_10, e1_11, e1_12, e1_14, e1_15, e1_16, e1_17, e1_18, e1_19] },
      { name: 'Seksjon 2 – Regelverk', items: [e2_1, e2_2, e2_3, e2_4, e2_5, e2_6, e2_7, e2_8] },
      { name: 'Seksjon 3 – Ankring', items: [e3_1, e3_2, e3_3, e3_4, e3_5, e3_6, e3_7] },
      { name: 'Seksjon 4 – Fortøyning', items: [e4_1, e4_2, e4_3, e4_4, e4_5, e4_6] },
      { name: 'Seksjon 5 – Sjøveisreglene', items: [e5_1, e5_2, e5_3, e5_4, e5_5, e5_6, e5_7, e5_8, e5_9, e5_10, e5_11] },
      { name: 'Seksjon 6 – IALA merkesystem', items: [e6_1, e6_2, e6_3] },
      { name: 'Seksjon 7 – Tidevann', items: [e7_1, e7_2] },
    ],
  },
  {
    id: 'B', name: 'Prøveeksamen – «tenk selv»',
    desc: 'Samme tema, men med flere situasjonsoppgaver der du må vurdere og begrunne selv – slik sensor varslet.',
    sections: [
      { name: 'Seksjon 1 – Krefter og manøvrering', items: [e1_2, e1_3, e1_12, e1_13, e1_17, c_kai] },
      { name: 'Seksjon 2 – Regelverk og VTS', items: [e2_2, e2_3, e2_5, e2_8, c_vts] },
      { name: 'Seksjon 3 – Ankring', items: [e3_5, c_ankr] },
      { name: 'Seksjon 4 – Fortøyning', items: [e4_1, e4_4, e4_5] },
      { name: 'Seksjon 5 – Sjøveisreglene', items: [e5_3, e5_4, e5_10, c_skorpo] },
      { name: 'Seksjon 6 – IALA merkesystem', items: [e6_1, e6_2, e6_3] },
      { name: 'Seksjon 7 – Tidevann', items: [e7_1, e7_2] },
      { name: 'Seksjon 8 – Søk og redning (eldre eksamener)', items: [c_sar] },
    ],
  },
];
