# Practicum G2.4, spoor B: de rugzak.
# Draai dit bestand en vul daarna de meetkaart op je werkblad in.
import random
import time

MAXIMUM = 20          # de rugzak mag hoogstens 20 kilo wegen


def maak_voorwerpen(n, zaad):
    """Maakt n voorwerpen als [kilo, punten]. Hetzelfde zaad geeft dezelfde voorwerpen."""
    kans = random.Random(zaad)
    voorwerpen = []
    for i in range(n):
        voorwerpen.append([kans.randint(1, 9), kans.randint(1, 20)])
    return voorwerpen


def waarde(voorwerpen, keuze):
    """Het aantal punten van een rugzak, of -1 als hij te zwaar is. keuze[i] is 1 (mee) of 0 (niet mee)."""
    gewicht = 0
    punten = 0
    for i in range(len(keuze)):
        if keuze[i] == 1:
            gewicht = gewicht + voorwerpen[i][0]
            punten = punten + voorwerpen[i][1]
    if gewicht > MAXIMUM:
        return -1
    return punten


def beste_rugzak(voorwerpen):
    """Alle rugzakken proberen: elk getal van 0 tot 2 ** n is een andere keuze."""
    n = len(voorwerpen)
    beste = 0
    for getal in range(2 ** n):
        keuze = []
        for i in range(n):
            keuze.append(getal // 2 ** i % 2)
        punten = waarde(voorwerpen, keuze)
        if punten > beste:
            beste = punten
    return beste


def gulzige_rugzak(voorwerpen):
    """Steeds het voorwerp met de meeste punten per kilo dat nog past."""
    over = list(range(len(voorwerpen)))
    gewicht = 0
    punten = 0
    while len(over) > 0:
        beste = over[0]
        for i in over:
            if voorwerpen[i][1] / voorwerpen[i][0] > voorwerpen[beste][1] / voorwerpen[beste][0]:
                beste = i
        if gewicht + voorwerpen[beste][0] <= MAXIMUM:
            gewicht = gewicht + voorwerpen[beste][0]
            punten = punten + voorwerpen[beste][1]
        over.remove(beste)
    return punten


# Stap 1 en 2: meten. Hoe lang duurt alles proberen?
# Probeer eerst 10 tot en met 18 voorwerpen. Pas de lijst aan om er meer te meten.
print("voorwerpen  rugzakken  seconden")
for n in [10, 12, 14, 16, 18]:
    voorwerpen = maak_voorwerpen(n, 1)
    begin = time.perf_counter()
    beste = beste_rugzak(voorwerpen)
    duur = time.perf_counter() - begin
    print(n, "        ", 2 ** n, "    ", round(duur, 3))

# Stap 3: de gulzige regel tegenover de beste rugzak, op drie verschillende sets van 16 voorwerpen.
print()
for zaad in [1, 3, 15]:
    voorwerpen = maak_voorwerpen(16, zaad)
    print("set", zaad, " beste:", beste_rugzak(voorwerpen), "punten  gulzig:", gulzige_rugzak(voorwerpen), "punten")
