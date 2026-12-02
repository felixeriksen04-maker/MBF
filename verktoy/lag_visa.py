"""Lager «Sjøveisvisa»: lydfil (sjoveisvisa.mp3) og tekst med tidskoder (visa.js) til appen.

Melodien er «Blinke, blinke, lille stjerne» (samme som ABC-sangen, fransk folketone fra 1700-tallet).
Lyden lages her med enkle syntetiske instrumenter – det er en syng-med-versjon uten vokal.

Kjør fra repoets rot:  python3 verktoy/lag_visa.py
Krever numpy og ffmpeg (med libmp3lame).

Teksten skrives med bindestrek mellom stavelsene, slik at melodien kan få én tone per stavelse.
"""
import json
import os
import subprocess
import sys
import tempfile
import wave

import numpy as np

ROT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SR = 44100
BPM = 120
SLAG = 60 / BPM

# ───────────────────────── Tekst ─────────────────────────
# Hvert vers har 6 linjer, én per frase i melodien (A B C C A B).

REFRENG = ('Reglene du skal kunne', [
    'En, to, tre og fi-re, fem,',
    'seks og tret-ten, fjor-ten, fem-ten,',
    'at-ten, tju-e, tju-e-én –',
    'lær dem al-le, hver og én!',
    'Num-mer først og bok-stav så,',
    "syng med oss, så sit-ter'n på!",
])

VERS = [
    REFRENG,
    ('Regel 1 – anvendelse', [
        'Re-gel én – nå skal du få:',
        'a: alt hav der skip kan gå,',
        'b: i havn kan sær-reg-ler stå,',
        'c: for krigs-skip og kon-voi,',
        'd: tra-fikk-se-pa-re-ring – o-hoi!',
        'e: spe-si-al-skip, så godt det går.',
    ]),
    ('Regel 2 – ansvar', [
        'Re-gel to er an-svar, ja:',
        'a: godt sjø-mann-skap må du ha,',
        'in-gen fri-tas, stor og små –',
        're-der, fø-rer, mann-skap må.',
        'b: står fa-ren rett for-an,',
        'av-vik fra reg-le-ne du kan.',
    ]),
    ('Regel 3 – definisjoner (a–e)', [
        'Tre er de-fi-ni-sjo-ner:',
        'a: far-tøy – all slags far-kost,',
        'b: ma-skin-dre-vet, mo-tor-kraft,',
        'c: seil-far-tøy – mo-tor av,',
        'd: fis-ker, red-skap hol-der fast,',
        'e: sjø-fly som kan lan-de på.',
    ]),
    ('Regel 3 – definisjoner (f–k)', [
        'f: ik-ke un-der kom-man-do,',
        'g: be-gren-set av job-ben, jo,',
        'h: hem-met av dyp-gang, ik-ke fri,',
        'i: un-der-veis – løs og fri,',
        'j: størs-te leng-de, bred-de òg,',
        'k: i sik-te – kun når du ser.',
    ]),
    ('Regel 3 (l–m), regel 4 og regel 5', [
        'l: ned-satt sikt – tå-ke, snø, regn,',
        'm: WIG flyr lavt på bak-ke-ef-fekt.',
        'Fi-re: al-le sikt-for-hold',
        'gjel-der det, så hold det godt!',
        'Fem: ut-kikk – syn og hør-sel,',
        'og med al-le mid-ler, all tid!',
    ]),
    ('Regel 6 – sikker fart', [
        'Seks er sik-ker fart – kan stop-pe:',
        'a en: sikt, og a to: tra-fikk,',
        'a tre: stopp og sving-ev-ne,',
        'a fi-re: lys fra land om nat-ta,',
        'a fem: vind, sjø, strøm og fa-rer,',
        'a seks: dyp-gang mot vann-dyb-den.',
    ]),
    ('Regel 13 – innhenting', [
        'Tret-ten: når du hen-ter inn,',
        'a: da vi-ker du, min venn!',
        'b: tju-e-to kom-ma fem bak tvers,',
        'ser du ba-re ak-ter-lys;',
        'c: i tvil? Du hen-ter inn!',
        'd: til du er pas-sert og klar.',
    ]),
    ('Regel 14 og 15 – møtende og kryssende kurser', [
        'Fjor-ten: mø-tes rett for-an,',
        'a: styr-bord beg-ge, så godt de kan,',
        'b: topp-lys o-ver-ett, rødt og grønt,',
        'c: i tvil? Da mø-tes du.',
        'Fem-ten: har du den på styr-bord,',
        'vik – og helst ik-ke for-e-nom!',
    ]),
    ('Regel 18 – hvem viker for hvem', [
        'At-ten a: ma-skin vi-ker for',
        'kom-man-do-løs, be-gren-set, fis-ke, seil;',
        'b: seil vi-ker for de tre,',
        'c: fis-ke vi-ker for de to,',
        'd: ik-ke hind-re dyp-gangs-skip,',
        'e: sjø-fly, f: WIG – hold deg klar!',
    ]),
    ('Regel 20 – når lanterner og signalfigurer vises', [
        'Tju-e: når skal ly-se-ne vi-ses?',
        'a: i all slags vær og vind,',
        'b: sol-ned-gang til sol-opp-gang,',
        'c: ned-satt sikt – om da-gen òg,',
        'd: sig-nal-fi-gu-rer om da-gen,',
        'e: krav i ved-legg én, så klart!',
    ]),
    ('Regel 21 – lanterner', [
        'Tju-e-én, a: topp-lys, hvitt,',
        'to-hun-dre og tju-e-fem;',
        'b: si-de-lys, grønt og rødt,',
        'hund-re-tolv og en halv hver;',
        'c: ak-ter-lys, hund-re-tret-ti-fem,',
        'd: gult slep, e: rundt, f: blink!',
    ]),
    REFRENG,
]

# ───────────────────────── Melodi og akkorder ─────────────────────────
# Tonehøyder som MIDI-nummer (60 = C4). Hver frase: 6 fjerdedeler + 1 halvnote = 8 slag.
C4, D4, E4, F4, G4, A4 = 60, 62, 64, 65, 67, 69
FRASER = {
    'A': [C4, C4, G4, G4, A4, A4, G4],
    'B': [F4, F4, E4, E4, D4, D4, C4],
    'C': [G4, G4, F4, F4, E4, E4, D4],
}
VARIGHET = [1, 1, 1, 1, 1, 1, 2]
REKKE = ['A', 'B', 'C', 'C', 'A', 'B']
AKKORDER = {  # én akkord per to slag
    'A': ['C', 'C', 'F', 'C'],
    'B': ['F', 'C', 'G', 'C'],
    'C': ['C', 'F', 'C', 'G'],
}
GREP = {  # flate (lav) og bass
    'C': ([52, 55, 60], 36),
    'F': ([53, 57, 60], 41),
    'G': ([50, 55, 59], 43),
    'G7': ([50, 53, 55, 59], 43),
}
DEL_REKKE = [0, 2, 4, 1, 3, 5, 6]  # hvilke toner som deles når en linje har mer enn 7 stavelser


def stavelser(linje):
    """Ord med sine stavelser. Rene tegn (f.eks. «–») blir ord uten stavelser."""
    ord_ = []
    for tok in linje.split():
        deler = [d for d in tok.split('-') if d]
        teller = [d for d in deler if any(ch.isalnum() for ch in d)]
        ord_.append((tok.replace('-', ''), len(teller)))
    return ord_


def toner_for_linje(frase, n):
    """Fordeler n stavelser på frasens toner. Returnerer (tonehøyde, start, lengde, ny_stavelse)."""
    toner = [[p, d] for p, d in zip(FRASER[frase], VARIGHET)]
    ekstra = max(0, n - 7)
    delt = set(DEL_REKKE[:ekstra])
    ut, t = [], 0.0
    for i, (p, d) in enumerate(toner):
        if i in delt:
            ut += [(p, t, d / 2, True), (p, t + d / 2, d / 2, True)]
        else:
            ut.append((p, t, d, True))
        t += d
    if n < 7:  # færre stavelser: de siste tonene bindes til siste stavelse
        for k in range(n, len(ut)):
            p, s, d, _ = ut[k]
            ut[k] = (p, s, d, False)
    return ut


# ───────────────────────── Instrumenter ─────────────────────────

def mtof(m):
    return 440.0 * 2 ** ((m - 69) / 12)


def piano(m, dur):
    n = int((dur + 0.6) * SR)
    t = np.arange(n) / SR
    f = mtof(m)
    lyd = sum((1 / k ** 1.4) * np.sin(2 * np.pi * f * k * t) * np.exp(-t * (1.2 + 0.7 * k)) for k in range(1, 7))
    env = np.minimum(1, t / 0.004)
    slipp = int(dur * SR)
    env[slipp:] *= np.exp(-(t[slipp:] - dur) / 0.12)
    return lyd * env


def floyte(m, dur):
    n = int((dur + 0.15) * SR)
    t = np.arange(n) / SR
    f = mtof(m)
    vib = 1 + 0.004 * np.sin(2 * np.pi * 5.2 * t) * np.minimum(1, t / 0.3)
    fase = 2 * np.pi * f * np.cumsum(vib) / SR
    lyd = np.sin(fase) + 0.25 * np.sin(2 * fase) + 0.08 * np.sin(3 * fase)
    env = np.minimum(1, t / 0.03)
    slipp = int(max(dur - 0.04, 0.02) * SR)
    env[slipp:] *= np.exp(-(t[slipp:] - t[slipp]) / 0.05)
    return lyd * env


def flate(noter, dur):
    n = int((dur + 0.3) * SR)
    t = np.arange(n) / SR
    lyd = sum(np.sin(2 * np.pi * mtof(m) * t) + 0.3 * np.sin(4 * np.pi * mtof(m) * t) for m in noter)
    env = np.minimum(1, t / 0.08)
    slipp = int(dur * SR)
    env[slipp:] *= np.exp(-(t[slipp:] - dur) / 0.12)
    return lyd * env / len(noter)


def bass(m, dur):
    n = int((dur + 0.3) * SR)
    t = np.arange(n) / SR
    f = mtof(m)
    lyd = (np.sin(2 * np.pi * f * t) + 0.4 * np.sin(4 * np.pi * f * t)) * np.exp(-t * 2.2)
    env = np.minimum(1, t / 0.006)
    slipp = int(dur * SR)
    env[slipp:] *= np.exp(-(t[slipp:] - dur) / 0.08)
    return lyd * env


def tromme():
    n = int(0.22 * SR)
    t = np.arange(n) / SR
    f = 45 + 70 * np.exp(-t * 30)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 18)


RNG = np.random.default_rng(7)


def shaker():
    n = int(0.08 * SR)
    t = np.arange(n) / SR
    s = RNG.standard_normal(n)
    s = np.diff(s, prepend=0)  # enkel diskantfilter
    return s * np.exp(-t * 60)


def klokke(m=79):
    n = int(3.5 * SR)
    t = np.arange(n) / SR
    f = mtof(m)
    lyd = sum(a * np.sin(2 * np.pi * f * r * t) * np.exp(-t * d)
              for r, a, d in [(1, 1, 1.1), (2.0, 0.45, 1.6), (2.76, 0.6, 1.9), (4.07, 0.3, 2.6), (5.4, 0.2, 3.2)])
    return lyd * np.minimum(1, t / 0.002)


# ───────────────────────── Sett sammen ─────────────────────────

def lag():
    hendelser = []  # (start_sek, lyd, volum)

    def legg(start_slag, lyd, vol):
        hendelser.append((start_slag * SLAG, lyd, vol))

    def akkord(navn, start, slag, perk=True):
        noter, b = GREP[navn]
        legg(start, flate(noter, slag * SLAG), 0.16)
        legg(start, bass(b, slag * SLAG), 0.34)
        if perk:
            for k in range(int(slag)):
                s = start + k
                if int(s) % 2 == 0:
                    legg(s, tromme(), 0.30)
                else:
                    legg(s, shaker(), 0.07)

    # Intro: to klokkeslag og to takter
    legg(0, klokke(), 0.22)
    legg(1, klokke(), 0.18)
    akkord('C', 0, 4, perk=False)
    akkord('G', 4, 4)
    slag = 8.0

    data = []
    for vi, (tittel, linjer) in enumerate(VERS):
        vers = {'tittel': tittel, 'linjer': []}
        for li, linje in enumerate(linjer):
            frase = REKKE[li]
            ord_ = stavelser(linje)
            n = sum(k for _, k in ord_)
            toner = toner_for_linje(frase, n)
            for p, s, d, _ in toner:
                legg(slag + s, piano(p, d * SLAG), 0.30)
                legg(slag + s, floyte(p, d * SLAG), 0.16)
            for k, navn in enumerate(AKKORDER[frase]):
                akkord(navn, slag + 2 * k, 2)
            # Tidskoder: hvert ord starter på sin første stavelse
            starter = [slag + s for p, s, d, ny in toner if ny]
            ord_tid, i = [], 0
            for tekst, k in ord_:
                tid = starter[min(i, len(starter) - 1)]
                ord_tid.append([tekst, round(tid * SLAG, 2)])
                i += k
            vers['linjer'].append({'t': round(slag * SLAG, 2), 'slutt': round((slag + 8) * SLAG, 2), 'ord': ord_tid})
            slag += 8
        data.append(vers)
        if vi < len(VERS) - 1:  # mellomspill: C og G7
            akkord('C', slag, 2)
            akkord('G7', slag + 2, 2)
            slag += 4

    # Avslutning
    akkord('C', slag, 4, perk=False)
    legg(slag, klokke(), 0.2)
    slutt_sek = (slag + 4) * SLAG + 2.0

    buf = np.zeros(int(slutt_sek * SR) + SR)
    for start, lyd, vol in hendelser:
        i = int(start * SR)
        buf[i:i + len(lyd)] += vol * lyd[: max(0, len(buf) - i)]
    buf /= np.max(np.abs(buf)) / 0.89
    fade = int(1.5 * SR)
    buf[-fade:] *= np.linspace(1, 0, fade)
    return buf, data, slutt_sek


def skriv(buf, data, varighet):
    with tempfile.TemporaryDirectory() as tmp:
        wav = os.path.join(tmp, 'visa.wav')
        with wave.open(wav, 'wb') as w:
            w.setnchannels(1)
            w.setsampwidth(2)
            w.setframerate(SR)
            w.writeframes((buf * 32767).astype(np.int16).tobytes())
        mp3 = os.path.join(ROT, 'sjoveisvisa.mp3')
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', wav, '-codec:a', 'libmp3lame', '-b:a', '80k',
                        '-metadata', 'title=Sjøveisvisa', '-metadata', 'album=MBF eksamensøving', mp3], check=True)
    visa = {
        'tittel': 'Sjøveisvisa',
        'melodi': 'Blinke, blinke, lille stjerne (samme melodi som ABC-sangen)',
        'fil': 'sjoveisvisa.mp3',
        'varighet': round(varighet, 1),
        'vers': data,
    }
    with open(os.path.join(ROT, 'visa.js'), 'w', encoding='utf-8') as f:
        f.write('// Sjøveisvisa: tekst og tidskoder til avspilleren i appen. Lages av verktoy/lag_visa.py – ikke rediger for hånd.\n')
        f.write('const VISA = ' + json.dumps(visa, ensure_ascii=False, indent=1) + ';\n')


if __name__ == '__main__':
    lyd, tekst, varighet = lag()
    skriv(lyd, tekst, varighet)
    linjer = sum(len(v['linjer']) for v in tekst)
    print(f'Laget sjoveisvisa.mp3 og visa.js: {len(tekst)} vers, {linjer} linjer, {varighet / 60:.1f} min')
    sys.exit(0)
