"""Lager «Sjøveisvisa»: lydfil (sjoveisvisa.mp3) og tekst med tidskoder (visa.js) til appen.

Visa går gjennom pensumreglene én for én, i rekkefølge, og forteller kort hva hver regel sier.
Melodien er «Blinke, blinke, lille stjerne» (fransk folketone fra 1700-tallet), spilt rolig på et
dempet piano. Lydfilen har ingen vokal – den er til å synge med. I appen kan teksten også leses opp.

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
BPM = 96
SLAG = 60 / BPM

# ───────────────────────── Tekst ─────────────────────────
# Én regel per vers, i rekkefølge. Vers med 4 linjer synges på frasene A B C B, vers med 2 linjer på A B.

VERS = [
    ('Regel 1 – hvor reglene gjelder', [
        'Re-gel én: der skip kan gå,',
        'på hav og fjord, for sto-re og små.',
        'I havn kan eg-ne reg-ler stå,',
        'men de skal lig-ne mest mu-lig på.',
    ]),
    ('Regel 2 – ansvar', [
        'Re-gel to er an-svar, ja:',
        'godt sjø-mann-skap må du ha.',
        'Er fa-ren u-mid-del-bar og nær,',
        'kan du av-vi-ke fra reg-le-ne der.',
    ]),
    ('Regel 3 – definisjoner', [
        'Re-gel tre for-kla-rer ord:',
        'seil-far-tøy har mo-tor av om bord,',
        'ma-skin-dre-vet går for mo-tor-kraft,',
        'un-der-veis: ik-ke an-kret, ik-ke fast.',
    ]),
    ('Regel 3 – definisjoner (forts.)', [
        'Ik-ke un-der kom-man-do: no-e er galt,',
        'be-gren-set: ar-bei-det sty-rer alt;',
        'i sik-te: når du ser det med ditt øy-e,',
        'ned-satt sikt: tå-ke, snø og regn – vær nøy-e!',
    ]),
    ('Regel 4 – alle siktforhold', [
        'Re-gel fi-re si-er: u-an-sett sikt',
        'er ut-kikk og sik-ker fart din plikt.',
    ]),
    ('Regel 5 – utkikk', [
        'Re-gel fem: hold ut-kikk all tid,',
        'med syn og hør-sel, og med flid;',
        'bruk al-le mid-ler du har om bord,',
        'så du ser fa-ren før den blir stor.',
    ]),
    ('Regel 6 – sikker fart', [
        'Re-gel seks: hold sik-ker fart,',
        'så du kan stop-pe og vi-ke klart.',
        'Tenk på sikt, tra-fikk, vind og strøm på tur,',
        'dyp-gang, lys fra land og hvor-dan du snur.',
    ]),
    ('Regel 13 – innhenting', [
        'Re-gel tret-ten: hen-ter du inn,',
        'så er det du som vi-ker, min venn.',
        'Ser du ba-re ak-ter-lys, el-ler er i tvil,',
        'så vik til du er klar – om så det tar en mil!',
    ]),
    ('Regel 14 – møtende kurser', [
        'Re-gel fjor-ten: to ma-skin-skip for-an,',
        'beg-ge drei-er styr-bord – så godt de kan.',
        'Ser du beg-ge si-de-lys, grønt og rødt,',
        'el-ler er i tvil – da er de-re møtt!',
    ]),
    ('Regel 15 – kryssende kurser', [
        'Re-gel fem-ten: har du den på styr-bord',
        'når kur-se-ne krys-ses – så vik, ta mitt ord!',
        'Gå ak-ten-om, helst ik-ke for-e-nom –',
        'to ma-skin-skip, det er hva det hand-ler om.',
    ]),
    ('Regel 18 – hvem viker for hvem', [
        'Re-gel at-ten: hvem vi-ker for hvem?',
        'Ma-skin vi-ker for seil og fis-ke og dem',
        'som ik-ke kan ma-nø-vre-re fritt;',
        'seil for fis-ke, fis-ke for dem – det er gitt.',
    ]),
    ('Regel 20 – når lanterner og signalfigurer vises', [
        'Re-gel tju-e: lan-ter-ner skal på',
        'fra sol går ned til sol går opp – og så',
        'om da-gen òg, når sik-ten er ned-satt;',
        'fi-gu-rer om da-gen – all slags vær, dag og natt.',
    ]),
    ('Regel 21 – lanterner', [
        'Re-gel tju-e-én: topp-lys hvitt for-an,',
        'si-de-lys: grønt på styr-bord, rødt på ba-bord, mann!',
        'Ak-ter-lys er hvitt og ly-ser bak,',
        'og sle-pe-lys er gult – sånn er den sak.',
    ]),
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
REKKE = {4: ['A', 'B', 'C', 'B'], 2: ['A', 'B']}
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
    lyd = sum((1 / k ** 1.6) * np.sin(2 * np.pi * f * k * t) * np.exp(-t * (1.4 + 0.8 * k)) for k in range(1, 6))
    env = np.minimum(1, t / 0.006)
    slipp = int(dur * SR)
    env[slipp:] *= np.exp(-(t[slipp:] - dur) / 0.12)
    return lyd * env


def flate(noter, dur):
    n = int((dur + 0.3) * SR)
    t = np.arange(n) / SR
    lyd = sum(np.sin(2 * np.pi * mtof(m) * t) for m in noter)
    env = np.minimum(1, t / 0.15)
    slipp = int(dur * SR)
    env[slipp:] *= np.exp(-(t[slipp:] - dur) / 0.15)
    return lyd * env / len(noter)


def bass(m, dur):
    n = int((dur + 0.3) * SR)
    t = np.arange(n) / SR
    lyd = np.sin(2 * np.pi * mtof(m) * t) * np.exp(-t * 2.5)
    env = np.minimum(1, t / 0.01)
    slipp = int(dur * SR)
    env[slipp:] *= np.exp(-(t[slipp:] - dur) / 0.08)
    return lyd * env


# ───────────────────────── Sett sammen ─────────────────────────

def lag():
    hendelser = []  # (start_sek, lyd, volum)

    def legg(start_slag, lyd, vol):
        hendelser.append((start_slag * SLAG, lyd, vol))

    def akkord(navn, start, slag):  # dempet akkompagnement
        noter, b = GREP[navn]
        legg(start, flate(noter, slag * SLAG), 0.06)
        legg(start, bass(b, slag * SLAG), 0.12)

    # Kort intro: én takt C
    akkord('C', 0, 4)
    slag = 4.0

    data = []
    for vi, (tittel, linjer) in enumerate(VERS):
        vers = {'tittel': tittel, 'linjer': []}
        for li, linje in enumerate(linjer):
            frase = REKKE[len(linjer)][li]
            ord_ = stavelser(linje)
            n = sum(k for _, k in ord_)
            toner = toner_for_linje(frase, n)
            for p, s, d, _ in toner:
                legg(slag + s, piano(p, d * SLAG), 0.32)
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
        if vi < len(VERS) - 1:  # pust mellom versene: C og G7
            akkord('C', slag, 2)
            akkord('G7', slag + 2, 2)
            slag += 4

    akkord('C', slag, 4)  # avslutning
    slutt_sek = (slag + 4) * SLAG + 1.5

    buf = np.zeros(int(slutt_sek * SR) + SR)
    for start, lyd, vol in hendelser:
        i = int(start * SR)
        buf[i:i + len(lyd)] += vol * lyd[: max(0, len(buf) - i)]
    buf /= np.max(np.abs(buf)) / 0.85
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
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', wav, '-codec:a', 'libmp3lame', '-b:a', '64k',
                        '-metadata', 'title=Sjøveisvisa', '-metadata', 'album=MBF eksamensøving', mp3], check=True)
    visa = {
        'tittel': 'Sjøveisvisa',
        'melodi': 'Blinke, blinke, lille stjerne',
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
