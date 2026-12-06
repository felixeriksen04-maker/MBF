// Akronymer – egne huskeregler (fra notatene dine).
// Når du øver, viser appen bare «gruppe» og «tema». Du skriver selv akronymet og hva bokstavene står for,
// kan be om hint, og sjekker mot fasiten.
//
// Format:
//   id:     fast nøkkel som fremgangen lagres under (ikke endre den)
//   gruppe: brukes til å velge tema på startsiden
//   tema:   det du får se når du øver
//   ord:    akronymet (mellomrom skiller ord)
//   deler:  [bokstav(er), betydning] i rekkefølge. Tom betydning ('') = fyllbokstav som bare gjør ordet lettere å huske.
//           Bokstavene i «deler» satt sammen skal gi «ord» (uten mellomrom).
//   merk:   valgfri merknad under fasiten
//   hint:   valgfri tekst som erstatter den automatiske beskrivelsen i hintene
const AKRONYMER = [
  /* ───────── Ankring ───────── */
  { id: 'buldra', gruppe: 'Ankring', tema: 'Fase 1: Valg av ankringsplass', ord: 'BULDRA', deler: [
    ['B', 'Bunnforhold'],
    ['U', 'Undersjøiske kabler og rørledninger'],
    ['L', 'Le for vind, sjø, strøm og tidevann'],
    ['D', 'Dybde'],
    ['R', 'Radius – svairadius'],
    ['A', 'Anvist ankringsplass – rosa anker i kartet'],
  ] },
  { id: 'biskop', gruppe: 'Ankring', tema: 'Fase 1: Forberedelser før ankring', ord: 'BISKOP', deler: [
    ['B', 'Brief dekk og maskin – SJA'],
    ['I', 'Informer sjefen, meld til VTS/havnemyndighet'],
    ['S', 'Signaler klare'],
    ['K', 'Klargjør ankeret – låres til ca. 1 m over vannet'],
    ['O', 'Opprett samband (UHF)'],
    ['P', 'Plan: oppløp, ankringsposisjon og sjakler'],
  ] },
  { id: 'maskin', gruppe: 'Ankring', tema: 'Fase 2: Selve ankringen', ord: 'MASKIN', deler: [
    ['M', 'Mot vind eller strøm – oppløpet'],
    ['A', 'Avtakende fart – ta farten ned gradvis'],
    ['S', 'Stopp i ankringsposisjonen og gi fart akterover'],
    ['K', 'Kast ankeret på lo side'],
    ['I', 'Ingen drift: stikk planlagt antall sjakler'],
    ['N', 'Ny signalføring'],
  ] },
  { id: 'snaumat', gruppe: 'Ankring', tema: 'Fase 3: Til ankers', ord: 'SNAU MAT', deler: [
    ['S', 'Skift signalføring'],
    ['N', 'Noter ankerposisjon og tid – plott ankerposisjon og svairadius i ECDIS'],
    ['A', 'Alarmgrenser – sett ankervaktalarm i ECDIS og radaravstander til faste punkter'],
    ['U', 'Utkikk og ankervakt med tydelige instrukser'],
    ['M', 'Meld fra til VTS/havn om at fartøyet er til ankers'],
    ['A', 'Avklar maskinberedskap'],
    ['T', 'Tidevann og værmelding'],
  ] },
  { id: 'ankring-alle', gruppe: 'Ankring', tema: 'Hele ankringen: alle akronymene i riktig rekkefølge', ord: 'BULDRA BISKOP MASKIN SNAU MAT',
    hint: 'Fire akronymer – ett for hver del av ankringen, i rekkefølge.', deler: [
    ['BULDRA', 'Fase 1 – valg av ankringsplass'],
    ['BISKOP', 'Fase 1 – forberedelser'],
    ['MASKIN', 'Fase 2 – selve ankringen'],
    ['SNAU MAT', 'Fase 3 – til ankers'],
  ] },

  /* ───────── Fortøyning ───────── */
  { id: 'dsvaffel', gruppe: 'Fortøyning', tema: 'Forberedelser før fortøyning', ord: 'DS VAFFEL', deler: [
    ['D', 'Dybde'],
    ['S', 'Side til kai'],
    ['V', 'Værmelding'],
    ['A', 'Avklar og bekreft kaiplass'],
    ['F', 'Fendring'],
    ['F', 'Fasiliteter'],
    ['E', 'Ebbe og flo'],
    ['L', 'Lengde og retning på kaien'],
  ] },
  { id: 'holster', gruppe: 'Fortøyning', tema: 'Trossene mens fartøyet ligger til kai', ord: 'HOLSTER', deler: [
    ['H', 'Hele trosser'],
    ['O', 'Optimale vinkler'],
    ['L', 'Lik lengde på trossene i samme retning'],
    ['S', 'Smerting i gatt'],
    ['T', 'Tension – automatisk tension skal være avpasset'],
    ['E', 'Elastisitet – lik elastisitet på trossene i samme retning'],
    ['R', 'Regelmessig inspeksjon'],
  ] },

  /* ───────── Slep ───────── */
  { id: 'flest', gruppe: 'Slep', tema: 'Slepeprosedyre', ord: 'FLEST', deler: [
    ['F', 'Fart'],
    ['L', 'Lengde på slepelinen'],
    ['e', ''],
    ['S', 'Sikkerhet – slepebåter'],
    ['T', 'Tiltak – koms, prosedyrer, overvåkning og vurdering'],
  ] },
  { id: 'slev', gruppe: 'Slep', tema: 'Slepelinen', ord: 'SLEV', deler: [
    ['S', 'Styrke'],
    ['L', 'Lengde'],
    ['E', 'Elastisitet'],
    ['V', 'Vekt'],
  ] },

  /* ───────── Regelverk ───────── */
  { id: 'diduknow', gruppe: 'Regelverk', tema: 'Sjøtrafikkforskriften kap.\u00a01 (§§\u00a01–5)', ord: 'DIDUKNOW', merk: '«Did U know»', deler: [
    ['D', 'Definisjoner (farlig last, rutefart, gjennomseiling, dagslys, eskortefartøy)'],
    ['I', ''],
    ['D', 'Dispensasjon – Kystverket kan gi dispensasjon fra kap. 3 etter søknad fra skipsføreren'],
    ['U', 'Unntak fra forvaltningsloven – krav om begrunnelse og klagerett gjelder ikke for VTS-vedtak som ikke er særskilt byrdefulle'],
    ['K', 'Kommunale forskrifter – denne forskriften går foran kommunale regler om fritidsfartøy'],
    ['N', 'Navigasjonsvarsler – farer meldes til Kystverket, som er nasjonal koordinator'],
    ['O', ''],
    ['W', ''],
  ] },
  { id: 'tosketsvale', gruppe: 'Regelverk', tema: 'Sjøtrafikkforskriften kap.\u00a02 (§§\u00a06–12)', ord: 'TOSKET SVALE', deler: [
    ['T', 'Tjenesteområder: Horten, Kvitsøy, Brevik, Fedje, Kinn, Melkøya'],
    ['o', ''],
    ['S', 'Saklig virkeområde – gjelder fartøy på 24 m eller mer, og slep og skyv over grensene'],
    ['K', 'Kommunikasjon på VTS-kanalene, også mellom fartøy. Uten los må det skje på skandinavisk eller engelsk. Militære fartøy kan bruke mobil'],
    ['e', ''],
    ['T', 'Tillatelse kreves – Kvitsøy og Melkøya har egne unntak'],
    ['S', 'Søknad på VHF eller SafeSeaNet med callsign, navn og rute. Fartøy over 100 m eller med farlig last må søke minst 1 time før avgang'],
    ['V', 'Vilkår kan være tidspunkt, rute, rekkefølge for passering, avstand, taubåt, maskin klar ved ankring og å forlate ankerplassen ved sterk vind'],
    ['a', ''],
    ['L', 'Lytteplikt og opplysningsplikt – lytt på VHF, og meld avgang fra kai eller ankerplass og endringer i seilasen'],
    ['e', ''],
  ] },
  { id: 'brohus', gruppe: 'Regelverk', tema: 'Brovaktsforskriften', ord: 'BROHUS', deler: [
    ['B', 'Bemanning og organisering av brovakten'],
    ['R', 'Rutiner og prosedyrer – slik at ansvar og oppgaver på broen er tydelige'],
    ['O', 'Overlevering av vakt'],
    ['H', 'Hvile og arbeidstid'],
    ['U', 'Utkikk'],
    ['S', 'Sertifisering og kompetanse'],
  ] },
  { id: 'svommebadet', gruppe: 'Regelverk', tema: 'Sikker fart (sjøveisregel\u00a06)', ord: 'SVØMMEBADET', deler: [
    ['S', 'Sikt'],
    ['Vø', 'Vind, sjø og strøm – og nærliggende farer'],
    ['Mme', 'Manøvreringsevne – stoppedistanse og turn radius'],
    ['Ba', 'Bakgrunnsbelysning'],
    ['De', 'Dypgående og dybde'],
    ['T', 'Trafikktetthet'],
  ] },

  /* ───────── Manøvrering ───────── */
  { id: 'vimyl', gruppe: 'Manøvrering', tema: 'Skipperskjønn', ord: 'VIMYL', deler: [
    ['V', 'Visuelle observasjoner'],
    ['I', 'Instrumentelle observasjoner'],
    ['M', 'Manøveregenskaper'],
    ['Y', 'Ytre krefter'],
    ['L', 'Lokale forhold'],
  ] },
  { id: 'sushiropey', gruppe: 'Manøvrering', tema: 'Frihetsgradene', ord: 'SUSHI ROPEY', deler: [
    ['Su', 'Surge (jaging) – langs x-aksen'],
    ['S', 'Sway (svaiing) – langs y-aksen'],
    ['Hi', 'Heave (hiving) – langs z-aksen'],
    ['Ro', 'Roll (rulling) – rundt x-aksen'],
    ['Pe', 'Pitch (stamp) – rundt y-aksen'],
    ['Y', 'Yaw (giring) – rundt z-aksen'],
  ] },
  { id: 'krafta', gruppe: 'Manøvrering', tema: 'Løftet til et ror', ord: 'KRAFTA', deler: [
    ['K', 'Kvadratet av vannhastigheten over roret'],
    ['R', 'Rorvinkel'],
    ['A', 'Arealet til roret'],
    ['F', 'Formen på tverrsnittet'],
    ['T', 'Tettheten til vannet'],
    ['A', 'Aspektet – forholdet mellom høyde og bredde'],
  ] },
];
