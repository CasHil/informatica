"""Simulaties voor les L3.2: het eens worden zonder baas. Dit bestand verander je niet.

proef(n, drempel, uitval=0)        Sam en Noor vragen allebei alle knopen om de laatste kaart.
pat_kans(n, kandidaten, uitval=0)  Meerdere knopen willen tegelijk de leider zijn.
"""
import random


def proef(n, drempel, uitval=0, keer=10000, zaad=1):
    """Sam en Noor vragen tegelijk alle knopen om de laatste kaart.

    Elke knoop die nog werkt zegt ja tegen de eerste die vraagt (een muntworp), en ja
    tegen niemand anders. Wie minstens `drempel` keer ja hoort, denkt dat hij de kaart heeft.
    Draait `keer` keer en print hoe vaak: dubbel verkocht, een koper, niemand.
    """
    kans = random.Random(zaad)
    levend = n - uitval
    dubbel = een = niemand = 0
    for _ in range(keer):
        sam = sum(1 for _ in range(levend) if kans.random() < 0.5)
        noor = levend - sam
        winnaars = (sam >= drempel) + (noor >= drempel)
        if winnaars == 2:
            dubbel += 1
        elif winnaars == 1:
            een += 1
        else:
            niemand += 1
    d, e, nm = (100 * x / keer for x in (dubbel, een, niemand))
    print(f"n={n}, drempel={drempel}, uitval={uitval}:  "
          f"dubbel verkocht {d:.1f}%   een koper {e:.1f}%   niemand {nm:.1f}%")
    return d, e, nm


def pat_kans(n, kandidaten, uitval=0, keer=10000, zaad=1):
    """Meerdere knopen vragen tegelijk om de leider te mogen zijn.

    Elke kandidaat stemt op zichzelf. Elke andere knoop die werkt stemt op een willekeurige
    kandidaat. Een kandidaat wint met een meerderheid van alle n knopen. Zo niet: patstelling,
    en er komt een nieuwe ronde. Print hoe vaak er patstelling is en hoeveel rondes het
    gemiddeld duurt voor iemand wint (maximaal 200 rondes).
    """
    kans = random.Random(zaad)
    levend = n - uitval
    nodig = n // 2 + 1
    if kandidaten > levend:
        raise ValueError("meer kandidaten dan knopen die werken")
    pat = 0
    rondes_totaal = 0
    for _ in range(keer):
        rondes = 0
        while rondes < 200:
            rondes += 1
            stemmen = [1] * kandidaten
            for _ in range(levend - kandidaten):
                stemmen[kans.randrange(kandidaten)] += 1
            if max(stemmen) >= nodig:
                break
            if rondes == 1:
                pat += 1
        rondes_totaal += rondes
    print(f"n={n}, kandidaten={kandidaten}, uitval={uitval}:  "
          f"patstelling {100 * pat / keer:.1f}%   gemiddeld {rondes_totaal / keer:.2f} rondes")
    return 100 * pat / keer, rondes_totaal / keer


if __name__ == "__main__":
    print("Importeer dit bestand in knopen.py; draai dit niet zelf.")
