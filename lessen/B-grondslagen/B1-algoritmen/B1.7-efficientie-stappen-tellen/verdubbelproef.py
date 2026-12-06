# B1.7 Efficiëntie: stappen tellen
# Een verdubbelproef: tel de vergelijkingen van drie algoritmen bij
# n = 500, 1000, 2000 en 4000 getallen. Kijk wat er gebeurt als n verdubbelt.
# Het programma is binnen een paar seconden klaar.

import random


def lineair_zoeken(lijst, doel):
    vergelijkingen = 0
    for getal in lijst:
        vergelijkingen = vergelijkingen + 1
        if getal == doel:
            return vergelijkingen
    return vergelijkingen


def binair_zoeken(lijst, doel):
    vergelijkingen = 0
    laag = 0
    hoog = len(lijst) - 1
    while laag <= hoog:
        midden = (laag + hoog) // 2
        vergelijkingen = vergelijkingen + 1
        if lijst[midden] == doel:
            return vergelijkingen
        elif lijst[midden] < doel:
            laag = midden + 1
        else:
            hoog = midden - 1
    return vergelijkingen


def selectie_sorteer(rij):
    vergelijkingen = 0
    for i in range(len(rij) - 1):
        kleinste = i
        for j in range(i + 1, len(rij)):
            vergelijkingen = vergelijkingen + 1
            if rij[j] < rij[kleinste]:
                kleinste = j
        hulp = rij[i]
        rij[i] = rij[kleinste]
        rij[kleinste] = hulp
    return vergelijkingen


def gesorteerde_rij(n):
    rij = []
    for getal in range(1, n + 1):
        rij.append(getal)
    return rij


print("n", "lineair", "binair", "selection", sep="\t")
for n in [500, 1000, 2000, 4000]:
    rij = gesorteerde_rij(n)
    lineair = lineair_zoeken(rij, n + 1)    # zit er niet in: ergste geval
    binair = binair_zoeken(rij, n + 1)      # zit er niet in: ergste geval
    random.shuffle(rij)
    selectie = selectie_sorteer(rij)
    print(n, lineair, binair, selectie, sep="\t")
