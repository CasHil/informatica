RIJEN = 10
KOLOMMEN = 10
GENERATIES = 8
START = "zweefvliegtuig"   # kies: zweefvliegtuig, knipper, blok, r-pentomino
BEGIN_RIJ = 1              # waar het patroon begint
BEGIN_KOLOM = 1
TOON_ROOSTER = True

PATRONEN = {
    "zweefvliegtuig": [[0, 1], [1, 2], [2, 0], [2, 1], [2, 2]],
    "knipper": [[0, 0], [0, 1], [0, 2]],
    "blok": [[0, 0], [0, 1], [1, 0], [1, 1]],
    "r-pentomino": [[0, 1], [0, 2], [1, 0], [1, 1], [2, 1]],
}


def leeg_rooster():
    rooster = []
    for r in range(RIJEN):
        rooster.append([0] * KOLOMMEN)
    return rooster


def maak_start():
    rooster = leeg_rooster()
    for cel in PATRONEN[START]:
        rooster[cel[0] + BEGIN_RIJ][cel[1] + BEGIN_KOLOM] = 1
    return rooster


def buren(rooster, r, k):
    totaal = 0
    for dr in range(-1, 2):
        for dk in range(-1, 2):
            rij = r + dr
            kol = k + dk
            if 0 <= rij < RIJEN and 0 <= kol < KOLOMMEN and (dr != 0 or dk != 0):
                totaal = totaal + rooster[rij][kol]
    return totaal


def volgende(rooster):
    nieuw = leeg_rooster()
    for r in range(RIJEN):
        for k in range(KOLOMMEN):
            n = buren(rooster, r, k)
            if rooster[r][k] == 1 and (n == 2 or n == 3):
                nieuw[r][k] = 1
            elif rooster[r][k] == 0 and n == 3:
                nieuw[r][k] = 1
    return nieuw


def tel(rooster):
    totaal = 0
    for rij in rooster:
        for cel in rij:
            totaal = totaal + cel
    return totaal


def toon(rooster):
    for rij in rooster:
        tekst = ""
        for cel in rij:
            if cel == 1:
                tekst = tekst + "#"
            else:
                tekst = tekst + "."
        print(tekst)


rooster = maak_start()
for generatie in range(GENERATIES + 1):
    print("generatie", generatie, "levend:", tel(rooster))
    if TOON_ROOSTER:
        toon(rooster)
    rooster = volgende(rooster)
