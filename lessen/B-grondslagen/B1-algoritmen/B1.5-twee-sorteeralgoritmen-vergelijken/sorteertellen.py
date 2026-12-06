# B1.5 Twee sorteeralgoritmen vergelijken
# Dit programma telt hoeveel vergelijkingen en wissels selection sort en
# insertion sort doen op dezelfde rij. Net als random.shuffle veranderen
# de twee sorteerfuncties de lijst zelf. Daarom krijgt elk een kopie.

import random


def selectie_sorteer(rij):
    vergelijkingen = 0
    wissels = 0
    for i in range(len(rij) - 1):
        kleinste = i
        for j in range(i + 1, len(rij)):
            vergelijkingen = vergelijkingen + 1
            if rij[j] < rij[kleinste]:
                kleinste = j
        if kleinste != i:
            hulp = rij[i]
            rij[i] = rij[kleinste]
            rij[kleinste] = hulp
            wissels = wissels + 1
    return vergelijkingen, wissels


def invoeg_sorteer(rij):
    vergelijkingen = 0
    wissels = 0
    for i in range(1, len(rij)):
        j = i
        klaar = False
        while j > 0 and not klaar:
            vergelijkingen = vergelijkingen + 1
            if rij[j - 1] > rij[j]:
                hulp = rij[j - 1]
                rij[j - 1] = rij[j]
                rij[j] = hulp
                wissels = wissels + 1
                j = j - 1
            else:
                klaar = True
    return vergelijkingen, wissels


def maak_rij(soort, n):
    rij = []
    if soort == "omgekeerd":
        for getal in range(n, 0, -1):
            rij.append(getal)
    else:
        for getal in range(1, n + 1):
            rij.append(getal)
        if soort == "door elkaar":
            random.shuffle(rij)
    return rij


def kopie(rij):
    nieuw = []
    for getal in rij:
        nieuw.append(getal)
    return nieuw


# Beide algoritmen krijgen een eigen kopie van precies dezelfde rij.
n = 100
for soort in ["gesorteerd", "omgekeerd", "door elkaar"]:
    rij = maak_rij(soort, n)
    print(soort)
    print("  selection sort:", selectie_sorteer(kopie(rij)))
    print("  insertion sort:", invoeg_sorteer(kopie(rij)))
