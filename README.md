# MBF eksamensøving

Øvingsapp til eksamen i Militær brovakt og fartøyskontroll (NAV2301). Appen har:

- Prøveeksamener i 2024/2025-format og i «tenk selv»-format, med poeng og retting
- Scenariooppgaver, flervalg, plasseringsoppgaver, sant/usant og tekstoppgaver med fasit
- Øving på egne akronymer (huskeregler): du får temaet, skriver akronymet og innholdet selv og sjekker mot fasiten
- «Skriv regelen»: du ser bare regelnummeret, skriver tema og hovedpunktene i sjøveisregelen med egne ord og sjekker mot fasiten
- Fremgang som lagres på enheten

Appen er bare statiske filer (HTML, JavaScript og bilder), så den trenger ingen server eller installasjon.

## Viktig før du publiserer

Øvingsarket er merket «Ugradert – kan deles eksternt med godkjenning fra informasjonseier. Skal ikke publiseres åpent.»

En nettside på GitHub Pages er **åpen for alle som har adressen**, også når repoet er privat (unntaket er GitHub Enterprise Cloud). Siden er satt opp så søkemotorer ikke skal indeksere den (`robots.txt` og `noindex`), men den er likevel tilgjengelig for alle med lenken. Avklar med faglærer før du publiserer, eller bruk alternativet uten publisering nederst.

## Publiser med GitHub Pages

1. Logg inn på github.com og velg **New repository**.
   - Navn, f.eks. `mbf-eksamensovelse`.
   - Gratiskontoer kan bare bruke Pages fra **offentlige** repoer. Med GitHub Pro kan repoet være privat (studenter får Pro gratis via GitHub Education), men selve siden blir fortsatt åpen.
2. Velg **uploading an existing file** (eller **Add file → Upload files**).
3. Dra inn **alle filene** (marker alt med Ctrl+A): `index.html`, `questions.js`, `questions2.js`, `regler.js`, `visa.js`, `akronymer.js`, `sjoveisvisa.mp3`, `manifest.webmanifest`, `sw.js`, `robots.txt`, `README.md`, de tre ikonene (`icon-192.png`, `icon-512.png`, `apple-touch-icon.png`) og alle bildene (`.jpg`). Trykk **Commit changes**.
   - Alle filene skal ligge direkte i repoet, uten undermapper. `index.html` skal stå i fillisten på forsiden av repoet.
4. Gå til **Settings → Pages**. Under **Build and deployment** velger du **Source: Deploy from a branch**, **Branch: main** og mappen **/ (root)**. Trykk **Save**.
5. Etter et par minutter vises adressen øverst på samme side, f.eks. `https://brukernavn.github.io/mbf-eksamensovelse/`.

## Installer på mobilen

- **iPhone (Safari):** Åpne adressen → trykk **Del** → **Legg til på Hjem-skjerm**.
- **Android (Chrome):** Åpne adressen → menyen (⋮) → **Installer app** / **Legg til på startskjermen**.

Etter første besøk virker appen også uten nett.

## Endre eller legge til spørsmål

Alle spørsmål ligger i `questions.js` (øvingsarket) og `questions2.js` (eksamensoppgaver, scenarier og prøveeksamener). Kategorien «Pugg: sjøveisreglene» lages automatisk fra regelteksten i `regler.js` – endrer du en regel der, oppdateres oversikten og alle puggeoppgavene. Du kan redigere dem direkte på GitHub: åpne filen → blyanten → **Commit changes**. Siden oppdateres etter et minutt.

Eksempler på formatet:

```js
// Flervalg: tema, spørsmål, alternativer, indeks til riktig svar, forklaring
mc('ankring', 'Hvor lang er en sjakkel?', ['27,5 m', '15 m', '30 m', '18,3 m'], 0, '15 favner à 1,83 m.');

// Tekstoppgave: tema, spørsmål, fasit, nøkkelord ("a|b" = alternativer)
tx('fort', 'Hva er en rottesperre?', 'En skive på trossen som hindrer rotter i å komme om bord.', ['rotte', 'trosse|om bord']);
```

Temaene står øverst i `questions.js` (`krefter`, `rorprop`, `grunt`, `pivot`, `vts`, `ankring`, `fort`, `sjovei`, `pugg`, `iala`, `tidevann`, `sar`, `los`, `vaer`).

Når du har endret filer, bør du også øke versjonen øverst i `sw.js` (f.eks. `mbf-v2` → `mbf-v3`), så installerte apper henter de nye filene.

## Sjøveisvisa

«Sjøveisvisa» går gjennom pensumreglene én for én, i rekkefølge. `sjoveisvisa.mp3` er en rolig syng-med-versjon (dempet piano, uten vokal) på melodien «Blinke, blinke, lille stjerne», og i appen kan teksten også leses opp med enhetens innebygde stemme. Teksten og tidskodene som får ordene til å lyse opp, ligger i `visa.js`. Begge lages av `verktoy/lag_visa.py` – endre teksten der og kjør `python3 verktoy/lag_visa.py` (krever numpy og ffmpeg). Sangen strømmes fra nettet og lagres ikke for bruk uten nett.

## Skriv regelen (sjøveisreglene med egne ord)

Øvingen bruker hovedpunktene som står på hver regel i `regler.js` – uten bokstaver:

```js
{ nr: 15, tema: 'Kryssende kurser',
  kjerne: 'Har du det andre maskindrevne fartøyet på din styrbord side, er det du som viker …',
  hovedpunkter: [
    ['Vikeplikt', 'Når to maskindrevne fartøy krysser …'],
    ['Ikke foran', 'Den som viker, skal om mulig unngå å gå forenom …'],
  ],
  merk: 'Huskeregel: Ser du det andre fartøyets røde sidelanterne, er det du som viker.',
  ledd: [ … ] },
```

`kjerne` er regelen kort sagt, `hovedpunkter` er det du skal huske (stikkord og tekst), og `merk` er en valgfri huskeregel. Stikkordene brukes også som hint. Regeloversikten viser hovedpunktene eller detaljene med bokstaver (`ledd`).

## Akronymer

Akronymene ligger i `akronymer.js`. Hvert akronym har et tema (det eneste du ser når du øver), selve akronymet og en liste med bokstav og betydning:

```js
{ id: 'slev', gruppe: 'Slep', tema: 'Slepelinen', ord: 'SLEV', deler: [
  ['S', 'Styrke'], ['L', 'Lengde'], ['E', 'Elastisitet'], ['V', 'Vekt'],
] },
```

En bokstav med tom betydning (`['e', '']`) er en fyllbokstav som bare gjør ordet lettere å huske. Et punkt kan ha flere bokstaver (`['Vø', 'Vind, sjø og strøm']`). Bokstavene satt sammen skal gi `ord`. `id` er nøkkelen fremgangen lagres under, så den bør ikke endres.

## Bruk uten å publisere

Vil du ikke publisere, kan du laste ned repoet og åpne `index.html` i nettleseren. Alle filene må ligge i samme mappe. Da virker alt bortsett fra installasjon som app.
