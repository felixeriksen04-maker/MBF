// Pugg: sjøveisreglene i pensum – regel 1, 2, 3, 4, 5, 6a, 13, 14, 15, 18, 20 og 21.
// Teksten er forenklet for pugging. Sjekk ordlyden i sjøveisreglene.
// Oppgavene i kategorien «Pugg: sjøveisreglene» lages automatisk fra REGLER nederst i filen.
//
// Hvert ledd: l = bokstav (tom for regler uten bokstaver), ref = egen visning av henvisningen (regel 6),
// term = begrepet som defineres, t = innholdet, kort = kort tekst til plasseringsoppgavene.
//
// Øvingen «Skriv regelen» bruker de generelle feltene (uten bokstaver):
// kjerne = regelen kort sagt, hovedpunkter = [stikkord, tekst] – det du skal huske, merk = huskeregel eller tillegg (valgfri).

const REGLER = [
  { nr: 1, tema: 'Anvendelse – hvor og for hvem reglene gjelder',
    kjerne: 'Reglene gjelder alle fartøy på sjøen. Myndighetene kan gi særregler, f.eks. for havner og elver, men de skal ligge så nær sjøveisreglene som mulig.',
    hovedpunkter: [
      ['Hvem og hvor', 'Alle fartøy i rom sjø og i farvann i forbindelse med rom sjø som kan befares av sjøgående fartøy.'],
      ['Særregler', 'Myndighetene kan gi særregler for havner, elver, innsjøer og indre farvann, og ekstra lanterner og signaler for krigsskip, konvoier og fiskeflåter. IMO kan vedta trafikkseparasjonssystemer.'],
      ['Spesielle fartøy', 'Kan et fartøy på grunn av konstruksjon eller formål ikke oppfylle kravene til lanterner, signalfigurer og lydsignaler fullt ut, skal det komme så nær som mulig.'],
    ],
    ledd: [
    { l: 'a', t: 'Reglene gjelder for alle fartøy i rom sjø og i alle farvann i forbindelse med rom sjø som kan befares av sjøgående fartøy.', kort: 'Gjelder alle fartøy i rom sjø og farvann i forbindelse med rom sjø' },
    { l: 'b', t: 'Reglene er ikke til hinder for særregler som myndighetene fastsetter for reder, havner, elver, innsjøer og indre farvann. Særreglene skal ligge så nær sjøveisreglene som mulig.', kort: 'Særregler for havner, elver og innsjøer' },
    { l: 'c', t: 'Reglene er ikke til hinder for at en stat fastsetter særregler om ekstra lanterner, signalfigurer eller lydsignaler for krigsskip og fartøy i konvoi, og for fiskefartøy som fisker i flåte.', kort: 'Særregler for krigsskip, konvoier og fiskeflåter' },
    { l: 'd', t: 'IMO kan vedta trafikkseparasjonssystemer for disse reglene.', kort: 'Trafikkseparasjonssystemer (IMO)' },
    { l: 'e', t: 'Fartøy med spesiell konstruksjon eller spesielt formål som ikke fullt ut kan oppfylle kravene til lanterner, signalfigurer og lydsignaler, skal oppfylle dem så nær som mulig, slik myndighetene bestemmer.', kort: 'Fartøy med spesiell konstruksjon eller spesielt formål' },
  ] },
  { nr: 2, tema: 'Ansvar – godt sjømannskap og særlige omstendigheter',
    kjerne: 'Reglene fritar ingen for ansvar. Godt sjømannskap gjelder alltid, og du skal avvike fra reglene hvis det er nødvendig for å unngå umiddelbar fare.',
    hovedpunkter: [
      ['Ingen fritas', 'Fartøyet, rederen, føreren og mannskapet er ansvarlige for følgene av å forsømme reglene.'],
      ['Godt sjømannskap', 'Du skal også ta de forholdsreglene som godt sjømannskap og de særlige omstendighetene krever.'],
      ['Avvik ved fare', 'Ta hensyn til alle farer for navigering og sammenstøt og til særlige omstendigheter – også fartøyenes begrensninger. Det kan gjøre det nødvendig å avvike fra reglene for å unngå umiddelbar fare.'],
    ],
    ledd: [
    { l: 'a', t: 'Ingenting i reglene fritar et fartøy, dets reder, fører eller mannskap for følgene av å forsømme reglene, eller å forsømme forholdsregler som godt sjømannskap eller de særlige omstendighetene krever.', kort: 'Ingen fritas for ansvar – godt sjømannskap kreves' },
    { l: 'b', t: 'Ved tolking og etterlevelse skal det tas hensyn til alle farer for navigeringen og for sammenstøt, og til særlige omstendigheter – også fartøyenes begrensninger – som kan gjøre det nødvendig å avvike fra reglene for å unngå umiddelbar fare.', kort: 'Avvik fra reglene for å unngå umiddelbar fare' },
  ] },
  { nr: 3, tema: 'Alminnelige definisjoner',
    kjerne: 'Definerer begrepene som brukes i reglene: typer fartøy, fartøy med særstatus, og situasjoner som underveis, i sikte og nedsatt sikt.',
    hovedpunkter: [
      ['Typer fartøy', 'Fartøy (alt som brukes eller kan brukes til transport på vannet – også farkoster uten deplasement, WIG og sjøfly), maskindrevet fartøy, seilfartøy (under seil og uten bruk av maskin), sjøfly og WIG-fartøy.'],
      ['Fartøy med særstatus', 'Fartøy som fisker (med redskap som begrenser manøvreringsevnen), ikke under kommando (kan ikke manøvrere som reglene krever, f.eks. ved maskin- eller rorfeil), med begrenset evne til å manøvrere (på grunn av arbeidet det gjør) og hemmet av sin dypgang.'],
      ['Situasjoner og mål', 'Underveis (ikke til ankers, fortøyd eller på grunn), i sikte av hverandre (kan ses visuelt), nedsatt sikt (tåke, snøfall, kraftige regnskyll, sandstorm o.l.) og lengde og bredde (største lengde og bredde).'],
    ],
    ledd: [
    { l: 'a', term: 'Fartøy', t: 'enhver farkost som brukes eller kan brukes til transport på vannet – også farkoster uten deplasement, WIG-fartøy og sjøfly.' },
    { l: 'b', term: 'Maskindrevet fartøy', t: 'ethvert fartøy som drives fram av maskineri.' },
    { l: 'c', term: 'Seilfartøy', t: 'ethvert fartøy under seil, så lenge eventuelt fremdriftsmaskineri ikke brukes.' },
    { l: 'd', term: 'Fartøy som holder på med å fiske', t: 'fisker med garn, liner, trål eller annet redskap som begrenser manøvreringsevnen – ikke dorg/liner på slep eller redskap som ikke begrenser manøvreringsevnen.' },
    { l: 'e', term: 'Sjøfly', t: 'ethvert luftfartøy som er konstruert for å manøvrere på vannet.' },
    { l: 'f', term: 'Fartøy som ikke er under kommando', t: 'kan på grunn av en særlig omstendighet ikke manøvrere slik reglene krever, og kan derfor ikke holde av veien for andre fartøy (f.eks. maskinstopp eller rorfeil).' },
    { l: 'g', term: 'Fartøy med begrenset evne til å manøvrere', t: 'er på grunn av arbeidet det utfører begrenset i evnen til å manøvrere, og kan derfor ikke holde av veien – f.eks. kabel- og rørlegging, mudring, sjømåling, undervannsarbeid, forsyning underveis, fly- og helikopteroperasjoner, minerydding og slep som begrenser kursendring.' },
    { l: 'h', term: 'Fartøy hemmet av sin dypgang', t: 'maskindrevet fartøy som på grunn av dypgangen i forhold til tilgjengelig dybde og bredde er sterkt begrenset i å avvike fra kursen.' },
    { l: 'i', term: 'Underveis', t: 'fartøyet er ikke til ankers, fortøyd til land eller på grunn.' },
    { l: 'j', term: 'Lengde og bredde', t: 'fartøyets største lengde og største bredde.' },
    { l: 'k', term: 'I sikte av hverandre', t: 'bare når det ene fartøyet kan ses visuelt fra det andre.' },
    { l: 'l', term: 'Nedsatt sikt', t: 'sikten er begrenset av tåke, skodde, snøfall, kraftige regnskyll, sandstorm eller lignende årsaker.' },
    { l: 'm', term: 'WIG-fartøy', t: 'fartøy som flyr like over overflaten ved hjelp av bakkeeffekt (Wing-In-Ground).' },
  ] },
  { nr: 4, tema: 'Anvendelse av avsnitt I – alle siktforhold',
    kjerne: 'Reglene i avsnitt I (regel 4–10) gjelder under alle siktforhold.',
    hovedpunkter: [
      ['Alle siktforhold', 'Reglene i avsnitt I – blant annet utkikk (regel 5) og sikker fart (regel 6) – gjelder i all slags sikt, både når fartøyene ser hverandre og når de ikke gjør det.'],
    ],
    merk: 'Til sammenligning: avsnitt II (regel 11–18) gjelder bare når fartøyene er i sikte av hverandre, og avsnitt III (regel 19) når de ikke er i sikte av hverandre i nedsatt sikt.',
    ledd: [
    { l: '', t: 'Reglene i dette avsnittet – blant annet utkikk (regel 5) og sikker fart (regel 6) – gjelder under alle siktforhold.' },
  ] },
  { nr: 5, tema: 'Utkikk',
    kjerne: 'Hold alltid ordentlig utkikk – med syn, hørsel og alle tilgjengelige midler – så du kan vurdere situasjonen og faren for sammenstøt.',
    hovedpunkter: [
      ['Alltid', 'Alle fartøy skal til enhver tid holde ordentlig utkikk.'],
      ['Med alle midler', 'Ved syn og hørsel og alle tilgjengelige midler som passer under forholdene – f.eks. radar, AIS og VHF.'],
      ['Hvorfor', 'For å kunne vurdere situasjonen og faren for sammenstøt fullt ut.'],
    ],
    ledd: [
    { l: '', t: 'Alle fartøy skal alltid holde ordentlig utkikk ved syn og hørsel og ved alle tilgjengelige midler som passer under forholdene, slik at situasjonen og faren for sammenstøt kan vurderes fullt ut.' },
  ] },
  { nr: 6, tema: 'Sikker fart',
    kjerne: 'Gå alltid med en fart som lar deg unngå sammenstøt og stoppe i tide – tilpasset sikt, trafikk, manøvreringsevne og forholdene ellers.',
    hovedpunkter: [
      ['Alltid sikker fart', 'Alle fartøy skal alltid gå med sikker fart.'],
      ['Hvorfor', 'Så du kan manøvrere riktig og effektivt for å unngå sammenstøt, og stoppe på en distanse som passer forholdene.'],
      ['Faktorene', 'Sikt · trafikktetthet, også fiskefartøy · egen manøvreringsevne, særlig stoppedistanse og dreieevne · bakgrunnslys om natten · vind, sjø, strøm og nærhet til navigasjonsfarer · dypgående i forhold til vanndybden.'],
    ],
    merk: 'Huskeregel for faktorene: SVØMMEBADET.',
    ledd: [
    { l: '', spm: 'Hva sier regel 6 (innledningen)?', t: 'Alle fartøy skal alltid gå med sikker fart, slik at de kan manøvrere riktig og effektivt for å unngå sammenstøt og kan stoppes på en distanse som passer til forholdene. Regel 6 (a) lister faktorene alle fartøy skal ta hensyn til.' },
    { l: 'a', ref: '6 (a)(i)', term: 'Sikt', t: 'siktforholdene.' },
    { l: 'a', ref: '6 (a)(ii)', term: 'Trafikktetthet', t: 'trafikktettheten – også konsentrasjoner av fiskefartøy eller andre fartøy.' },
    { l: 'a', ref: '6 (a)(iii)', term: 'Manøvreringsevne', t: 'fartøyets manøvreringsevne – særlig stoppedistanse og dreieevne under forholdene.' },
    { l: 'a', ref: '6 (a)(iv)', term: 'Bakgrunnslys om natten', t: 'om natten: bakgrunnslys, f.eks. lys fra land eller tilbakekastet lys fra egne lanterner.' },
    { l: 'a', ref: '6 (a)(v)', term: 'Vind, sjø, strøm og navigasjonsfarer', t: 'vind, sjø og strøm, og nærhet til navigasjonsfarer.' },
    { l: 'a', ref: '6 (a)(vi)', term: 'Dypgående i forhold til vanndybde', t: 'dypgående i forhold til tilgjengelig vanndybde.' },
  ] },
  { nr: 13, tema: 'Innhenting',
    kjerne: 'Den som innhenter, holder av veien – helt til den er forbi og klar.',
    hovedpunkter: [
      ['Vikeplikt', 'Et fartøy som innhenter et annet, skal holde av veien – uansett hva de andre reglene i avsnitt I og II sier.'],
      ['Når du innhenter', 'Du kommer fra mer enn 22,5° aktenfor tvers. Om natten ser du da bare akterlanternen, ingen sidelanterner.'],
      ['I tvil', 'Er du i tvil om du innhenter, skal du gå ut fra at du gjør det.'],
      ['Til forbi og klar', 'Endrer peilingen seg senere, blir du ikke kryssende fartøy – vikeplikten varer til du er endelig forbi og klar.'],
    ],
    merk: 'Gjelder alle – også seilfartøy og fartøy som fisker, når de innhenter et maskindrevet fartøy.',
    ledd: [
    { l: 'a', t: 'Et fartøy som innhenter et annet, skal holde av veien for fartøyet som blir innhentet – uansett hva reglene i del B avsnitt I og II ellers sier.', kort: 'Den som innhenter, holder av veien' },
    { l: 'b', t: 'Et fartøy regnes som innhentende når det kommer fra en retning mer enn 22,5° aktenfor tvers av det andre – om natten ser det da bare akterlanternen, ingen sidelanterner.', kort: 'Mer enn 22,5° aktenfor tvers – ser bare akterlanternen' },
    { l: 'c', t: 'Er et fartøy i tvil om det innhenter et annet, skal det gå ut fra at det gjør det, og handle deretter.', kort: 'I tvil: gå ut fra at du innhenter' },
    { l: 'd', t: 'En senere peilingsendring gjør ikke det innhentende fartøyet til et kryssende fartøy, og fritar det ikke fra å holde av veien før det er endelig passert og klar.', kort: 'Peilingsendring endrer ikke plikten – til endelig passert og klar' },
  ] },
  { nr: 14, tema: 'Møtende kurser',
    kjerne: 'Møtes to maskindrevne fartøy rett mot hverandre, dreier begge til styrbord og passerer babord mot babord.',
    hovedpunkter: [
      ['Begge viker', 'Når to maskindrevne fartøy møtes på motsatte eller nesten motsatte kurser med fare for sammenstøt, skal begge dreie til styrbord og passere babord mot babord.'],
      ['Slik ser det ut', 'Du ser det andre fartøyet rett eller nesten rett forut – om natten med topplanternene overett eller nesten overett og/eller begge sidelanternene, om dagen tilsvarende.'],
      ['I tvil', 'Er du i tvil om det er møtende kurser, skal du gå ut fra at det er det.'],
    ],
    ledd: [
    { l: 'a', t: 'Når to maskindrevne fartøy møtes på motsatte eller nesten motsatte kurser med fare for sammenstøt, skal begge dreie til styrbord og passere hverandre babord mot babord.', kort: 'Begge dreier til styrbord – babord mot babord' },
    { l: 'b', t: 'Situasjonen foreligger når et fartøy ser det andre forut eller nesten forut – om natten med topplanternene overett eller nesten overett og/eller begge sidelanternene, om dagen tilsvarende.', kort: 'Topplanternene overett og/eller begge sidelanternene' },
    { l: 'c', t: 'Er et fartøy i tvil om situasjonen foreligger, skal det gå ut fra at den gjør det, og handle deretter.', kort: 'I tvil: gå ut fra at dere møtes' },
  ] },
  { nr: 15, tema: 'Kryssende kurser',
    kjerne: 'Har du det andre maskindrevne fartøyet på din styrbord side, er det du som viker – og du går om mulig ikke foran det.',
    hovedpunkter: [
      ['Vikeplikt', 'Når to maskindrevne fartøy krysser hverandres kurs med fare for sammenstøt, skal det som har det andre på sin styrbord side holde av veien.'],
      ['Ikke foran', 'Den som viker, skal om mulig unngå å gå forenom – altså foran baugen på – det andre fartøyet.'],
    ],
    merk: 'Huskeregel: Ser du det andre fartøyets røde sidelanterne, er det du som viker.',
    ledd: [
    { l: '', t: 'Når to maskindrevne fartøy har kryssende kurser med fare for sammenstøt, skal det som har det andre på sin styrbord side holde av veien, og om mulig unngå å gå forenom det andre.' },
  ] },
  { nr: 18, tema: 'Ansvar mellom fartøy – hvem viker for hvem',
    kjerne: 'Den som har best evne til å manøvrere, viker: maskindrevet viker for seil, seil for fiske, og fiske for fartøy med begrenset manøvreringsevne og ikke under kommando.',
    hovedpunkter: [
      ['Vikerekkefølgen', 'Maskindrevet fartøy viker for seilfartøy, fartøy som fisker, fartøy med begrenset evne til å manøvrere og fartøy ikke under kommando. Seilfartøy viker for de tre siste, og fartøy som fisker viker så langt mulig for de to siste.'],
      ['Hemmet av dypgang', 'Alle andre enn fartøy ikke under kommando og med begrenset manøvreringsevne skal om mulig unngå å hindre et fartøy hemmet av sin dypgang. Det skal selv navigere særlig forsiktig.'],
      ['Sjøfly og WIG', 'Sjøfly på vannet og WIG-fartøy som tar av, lander eller flyr nær overflaten, skal holde godt klar av alle fartøy og unngå å hindre dem.'],
      ['Unntak', 'Gjelder ikke når regel 9 (trange farvann), 10 (trafikkseparasjon) eller 13 (innhenting) sier noe annet – den som innhenter, viker alltid.'],
    ],
    ledd: [
    { l: 'a', t: 'Et maskindrevet fartøy underveis skal holde av veien for: fartøy som ikke er under kommando, fartøy med begrenset evne til å manøvrere, fartøy som fisker og seilfartøy.', kort: 'Maskindrevet fartøy viker for: ikke under kommando, begrenset manøvreringsevne, fiske og seil' },
    { l: 'b', t: 'Et seilfartøy underveis skal holde av veien for: fartøy som ikke er under kommando, fartøy med begrenset evne til å manøvrere og fartøy som fisker.', kort: 'Seilfartøy viker for: ikke under kommando, begrenset manøvreringsevne og fiske' },
    { l: 'c', t: 'Et fartøy som fisker skal, når det er underveis, så langt mulig holde av veien for: fartøy som ikke er under kommando og fartøy med begrenset evne til å manøvrere.', kort: 'Fartøy som fisker viker for: ikke under kommando og begrenset manøvreringsevne' },
    { l: 'd', t: 'Alle fartøy unntatt de som ikke er under kommando eller har begrenset evne til å manøvrere, skal om mulig unngå å hindre et fartøy hemmet av sin dypgang. Det dyptgående fartøyet skal navigere særlig forsiktig.', kort: 'Ikke hindre fartøy hemmet av sin dypgang' },
    { l: 'e', t: 'Et sjøfly på vannet skal holde godt klar av alle fartøy og unngå å hindre dem. Er det fare for sammenstøt, skal det følge reglene i denne delen.', kort: 'Sjøfly på vannet holder godt klar' },
    { l: 'f', t: 'Et WIG-fartøy skal holde godt klar av andre fartøy når det tar av, lander og flyr nær overflaten. På vannet skal det følge reglene for maskindrevne fartøy.', kort: 'WIG-fartøy holder godt klar' },
  ] },
  { nr: 20, tema: 'Anvendelse av del C – når lanterner og signalfigurer skal vises',
    kjerne: 'Lanterner vises fra solnedgang til soloppgang og ved nedsatt sikt, signalfigurer om dagen – i all slags vær.',
    hovedpunkter: [
      ['All slags vær', 'Reglene om lanterner og signalfigurer gjelder i all slags vær.'],
      ['Lanterner', 'Vises fra solnedgang til soloppgang, og også om dagen ved nedsatt sikt. De kan vises ellers når det anses nødvendig.'],
      ['Ingen forstyrrende lys', 'Når lanternene vises, skal du ikke vise andre lys som kan forveksles med dem, svekke synligheten deres eller hindre utkikken.'],
      ['Signalfigurer', 'Vises om dagen.'],
    ],
    merk: 'Lanterner og signalfigurer skal oppfylle de tekniske kravene i vedlegg I.',
    ledd: [
    { l: 'a', t: 'Reglene om lanterner og signalfigurer skal følges i all slags vær.', kort: 'Gjelder i all slags vær' },
    { l: 'b', t: 'Lanterner skal vises fra solnedgang til soloppgang. Da skal det ikke vises andre lys som kan forveksles med lanternene, svekke dem eller hindre utkikken.', kort: 'Lanterner fra solnedgang til soloppgang – ingen forvekslende lys' },
    { l: 'c', t: 'Lanterner skal også vises fra soloppgang til solnedgang ved nedsatt sikt, og kan vises ellers når det anses nødvendig.', kort: 'Lanterner også om dagen ved nedsatt sikt' },
    { l: 'd', t: 'Reglene om signalfigurer skal følges om dagen.', kort: 'Signalfigurer om dagen' },
    { l: 'e', t: 'Lanterner og signalfigurer skal oppfylle kravene i vedlegg I.', kort: 'Tekniske krav i vedlegg I' },
  ] },
  { nr: 21, tema: 'Definisjoner av lanterner – farger og sektorer',
    kjerne: 'Definerer lanternene med farge og sektor: topplanterne, sidelanterner, akterlanterne, slepelanterne, rundtlysende og blinkende lys.',
    hovedpunkter: [
      ['Topplanterne', 'Hvit, i senterlinjen, 225° – fra rett forut til 22,5° aktenfor tvers på hver side.'],
      ['Sidelanterner', 'Grønn til styrbord og rød til babord, 112,5° hver – fra rett forut til 22,5° aktenfor tvers på sin side. Under 20 m kan de være samlet i én lanterne.'],
      ['Akterlanterne', 'Hvit, så nær akterenden som mulig, 135° – 67,5° til hver side fra rett akterut.'],
      ['Slepelanterne', 'Gul, med samme sektor som akterlanternen (135°).'],
      ['Rundtlysende og blinkende', 'Rundtlysende lys er synlig hele horisonten rundt (360°). Blinkende lys blinker 120 ganger eller mer i minuttet.'],
    ],
    merk: 'Huskeregel: topplanterne 225° + akterlanterne 135° = 360°. To sidelanterner à 112,5° = 225°.',
    ledd: [
    { l: 'a', term: 'Topplanterne', t: 'hvitt lys i senterlinjen, 225° – fra rett forut til 22,5° aktenfor tvers på hver side.' },
    { l: 'b', term: 'Sidelanterner', t: 'grønt lys til styrbord og rødt lys til babord, 112,5° hver – fra rett forut til 22,5° aktenfor tvers på sin side. Fartøy under 20 m kan ha dem samlet i én lanterne i senterlinjen.' },
    { l: 'c', term: 'Akterlanterne', t: 'hvitt lys så nær akterenden som mulig, 135° – 67,5° til hver side fra rett akterut.' },
    { l: 'd', term: 'Slepelanterne', t: 'gult lys med samme sektor som akterlanternen (135°).' },
    { l: 'e', term: 'Rundtlysende lanterne', t: 'lys over hele horisonten, 360°.' },
    { l: 'f', term: 'Blinkende lys', t: 'lys som blinker med jevne mellomrom, 120 blink eller mer i minuttet.' },
  ] },
];

// Hvor i sjøveisreglene en regel står (første hint i «Skriv regelen»)
const regelDel = nr => nr <= 3 ? 'Del A – alminnelige bestemmelser (regel 1–3)'
  : nr <= 10 ? 'Del B – styring og seilas, avsnitt I (regel 4–10)'
  : nr <= 18 ? 'Del B – styring og seilas, avsnitt II: fartøy i sikte av hverandre (regel 11–18)'
  : nr === 19 ? 'Del B – styring og seilas, avsnitt III: nedsatt sikt (regel 19)'
  : 'Del C – lanterner og signalfigurer (regel 20–31)';

/* ───────── Oppgaver laget fra REGLER ───────── */

const PUGG = 'pugg';
const LEDD = REGLER.flatMap(r => r.ledd.map((x, i) => ({ ...x, nr: r.nr, regel: r, i, ref: x.ref || (x.l ? `${r.nr} (${x.l})` : `${r.nr}`) })));
const R = ref => `Regel ${ref}`;
const innhold = x => (x.term ? `«${x.term}»: ` : '') + x.t.charAt(0).toUpperCase() + x.t.slice(1);

// Tre andre henvisninger som lett forveksles: nabobokstaver i samme regel,
// deretter samme bokstav i regler med nærmest nummer (f.eks. 13 (c) og 14 (c)), deretter andre regler.
function forvekslinger(x) {
  const ut = [];
  const legg = ref => { if (ref !== x.ref && !ut.includes(ref) && ut.length < 3) ut.push(ref); };
  const søsken = x.regel.ledd.map((y, i) => ({ ...y, i, ref: y.ref || (y.l ? `${x.nr} (${y.l})` : `${x.nr}`) })).filter(y => !!y.l === !!x.l);
  const pos = søsken.findIndex(y => y.ref === x.ref), n = søsken.length;
  [1, 2, n - 1, n - 2].forEach(k => n > 1 && legg(søsken[(pos + k) % n].ref));
  LEDD.filter(y => y.nr !== x.nr && (x.l ? y.l === x.l : !y.l))
    .sort((a, b) => Math.abs(a.nr - x.nr) - Math.abs(b.nr - x.nr))
    .forEach(y => legg(y.ref));
  LEDD.filter(y => y.nr !== x.nr).forEach(y => legg(y.ref));
  return ut;
}

// Kronologisk rekkefølge: hver oppgave får nr (regel) og pos (plass innenfor regelen),
// så pugging kan gå 1 (a), 1 (b) … 21 (f). Svaralternativene vises også i regelrekkefølge.
const rekkefølge = ref => {
  const i = LEDD.findIndex(x => x.ref === ref);
  return i >= 0 ? i : LEDD.findIndex(x => x.nr === Number(ref)) - 0.5;
};
const sortertMc = (q, riktig, andre, ex, x) => {
  const refs = [riktig, ...andre].sort((a, b) => rekkefølge(a) - rekkefølge(b));
  mc(PUGG, q, refs.map(R), refs.indexOf(riktig), ex, { ns: true, ...x });
};

// 1) Tema → regelnummer (først i hver regel)
REGLER.forEach((r, i) => {
  const andre = [1, 2, REGLER.length - 1].map(k => String(REGLER[(i + k) % REGLER.length].nr));
  sortertMc(`Hvilken regel handler om: ${r.tema}?`, String(r.nr), andre, `Regel ${r.nr} – ${r.tema}.`, { nr: r.nr, pos: -1 });
});

// 2) Regelnummer → tema (etter regel 6 og etter regel 21)
[[1, 2, 3, 4, 5, 6], [13, 14, 15, 18, 20, 21]].forEach(nrs => {
  const rr = REGLER.filter(r => nrs.includes(r.nr));
  match(PUGG, `Hva handler reglene om? Sett riktig tema på regel ${nrs[0]}–${nrs[nrs.length - 1]}.`,
    rr.map(r => [R(r.nr), r.tema]), rr.map(r => r.tema), '', { nr: nrs[nrs.length - 1], pos: 1000 });
});

// 3) Plasser bokstavene innenfor hver regel (etter leddene). Linjene blandes, bokstavene står i rekkefølge.
const bokstavMatch = (nr, filter, tittel, pos = 500) => {
  const alle = LEDD.filter(x => x.nr === nr && x.l);
  const valgt = alle.filter(filter);
  match(PUGG, tittel, valgt.map(x => [x.kort || x.term || x.t, R(x.ref)]), alle.map(x => R(x.ref)), '', { nr, pos, ns: true, mix: true });
};
bokstavMatch(1, () => true, 'Regel 1 – anvendelse: sett riktig bokstav på hvert ledd.');
bokstavMatch(3, x => 'abcdefg'.includes(x.l), 'Regel 3 – definisjoner (del 1): hvilken bokstav definerer hvert begrep?', 6.5);
bokstavMatch(3, x => 'hijklm'.includes(x.l), 'Regel 3 – definisjoner (del 2): hvilken bokstav definerer hvert begrep?', 12.5);
bokstavMatch(6, () => true, 'Regel 6 (a) – sikker fart: sett riktig punkt (i–vi) på hver faktor.');
bokstavMatch(13, () => true, 'Regel 13 – innhenting: sett riktig bokstav på hvert ledd.');
bokstavMatch(14, () => true, 'Regel 14 – møtende kurser: sett riktig bokstav på hvert ledd.');
bokstavMatch(18, () => true, 'Regel 18 – hvem viker for hvem: sett riktig bokstav på hvert ledd.');
bokstavMatch(20, () => true, 'Regel 20 – når lanterner og signalfigurer skal vises: sett riktig bokstav.');
bokstavMatch(21, () => true, 'Regel 21 – lanterner: hvilken bokstav definerer hver lanterne?');

// 4) Innhold → regel og bokstav
LEDD.forEach(x => {
  const q = x.nr === 6 && x.term ? `Hvilket punkt i regel 6 (a) handler om «${x.term.toLowerCase()}»?`
    : x.term ? `Hvilken bokstav i regel ${x.nr} definerer «${x.term}»?`
    : `Hvilken regel sier: «${x.t}»`;
  sortertMc(q, x.ref, forvekslinger(x), `${R(x.ref)}: ${innhold(x)}`, { nr: x.nr, pos: x.i });
});

// 5) Flashcards: regel og bokstav → innhold
LEDD.forEach(x => {
  const q = x.spm || (x.nr === 6 && x.term ? `Hvilken faktor står i regel ${x.ref}?`
    : x.term ? `Hva defineres i regel ${x.ref}?` : `Hva sier regel ${x.ref}?`);
  tx(PUGG, q, innhold(x), [], { nr: x.nr, pos: x.i });
});
