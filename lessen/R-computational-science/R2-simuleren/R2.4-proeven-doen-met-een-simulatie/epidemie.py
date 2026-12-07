import random

AANTAL = 100      # aantal mensen
CONTACTEN = 4     # ontmoetingen per besmette persoon per dag
KANS = 0.15       # kans op besmetting bij een ontmoeting met een gezond persoon
HERSTEL = 0.2     # kans per dag dat een besmette persoon herstelt
DAGEN = 50
OP_GANG = 10      # een epidemie is op gang gekomen als zoveel mensen of meer ziek zijn geweest


def dag(toestand, contacten, kans, herstel):
    """Eén dag: iedereen verandert tegelijk, daarom schrijven we in een kopie."""
    nieuw = toestand.copy()
    for i in range(AANTAL):
        if toestand[i] == "B":
            for ontmoeting in range(contacten):
                ander = random.randrange(AANTAL)
                if toestand[ander] == "V" and random.random() < kans:
                    nieuw[ander] = "B"
            if random.random() < herstel:
                nieuw[i] = "H"
    return nieuw


def een_run(gevaccineerd=0, contacten=CONTACTEN, kans=KANS, herstel=HERSTEL):
    """Eén run. Geeft terug hoeveel mensen ziek zijn geweest (de eerste zieke meegeteld)."""
    toestand = ["V"] * AANTAL
    toestand[0] = "B"
    for i in range(1, gevaccineerd + 1):
        toestand[i] = "H"                  # gevaccineerd: meteen immuun, net als hersteld
    for nr in range(DAGEN):
        toestand = dag(toestand, contacten, kans, herstel)
    return AANTAL - toestand.count("V") - gevaccineerd


def proef(gevaccineerd, herhalingen=100, contacten=CONTACTEN, kans=KANS, herstel=HERSTEL, seed=None):
    """Draai een_run vaak met dezelfde instellingen.
    Geeft terug: gemiddelde, kleinste, grootste, en in hoeveel runs de epidemie op gang kwam."""
    if seed is not None:
        random.seed(seed)
    uitkomsten = []
    for run in range(herhalingen):
        uitkomsten.append(een_run(gevaccineerd, contacten, kans, herstel))
    op_gang = 0
    for u in uitkomsten:
        if u >= OP_GANG:
            op_gang = op_gang + 1
    return sum(uitkomsten) / len(uitkomsten), min(uitkomsten), max(uitkomsten), op_gang


# ---- Hier begint jouw proef ----
