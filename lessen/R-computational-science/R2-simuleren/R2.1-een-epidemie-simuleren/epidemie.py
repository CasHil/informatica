import random

AANTAL = 100      # aantal mensen
CONTACTEN = 4     # ontmoetingen per besmette persoon per dag
KANS = 0.15       # kans op besmetting bij een ontmoeting met een gezond persoon
HERSTEL = 0.2     # kans per dag dat een besmette persoon herstelt
DAGEN = 50


def dag(toestand):
    nieuw = toestand.copy()
    for i in range(AANTAL):
        if toestand[i] == "B":
            for ontmoeting in range(CONTACTEN):
                ander = random.randrange(AANTAL)
                if toestand[ander] == "V" and random.random() < KANS:
                    nieuw[ander] = "B"
            if random.random() < HERSTEL:
                nieuw[i] = "H"
    return nieuw


def een_run(seed_nummer):
    random.seed(seed_nummer)
    toestand = ["V"] * AANTAL
    toestand[0] = "B"
    piek = 0
    for nr in range(DAGEN):
        besmet = toestand.count("B")
        if besmet > piek:
            piek = besmet
        toestand = dag(toestand)
    getroffen = AANTAL - toestand.count("V")
    return piek, getroffen


for seed_nummer in range(1, 11):
    piek, getroffen = een_run(seed_nummer)
    print(seed_nummer, piek, getroffen)
