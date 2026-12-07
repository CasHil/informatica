"""Berichten omzetten in getallen voor het model.

Een bestand met berichten heeft per regel: label|bericht. Bijvoorbeeld:
sport|wie komt er zaterdag voetballen
school|ik ben mijn boek vergeten
"""

LEESTEKENS = ".,?!:;()\"'"


def woorden_van(tekst):
    """Geeft de woorden van een tekst, in kleine letters en zonder leestekens."""
    tekst = tekst.lower()
    for teken in LEESTEKENS:
        tekst = tekst.replace(teken, " ")
    return tekst.split()


def lees_berichten(bestand):
    """Geeft een lijst van (label, bericht)."""
    berichten = []
    with open(bestand, encoding="utf-8") as f:
        for regel in f:
            regel = regel.strip()
            if regel != "" and "|" in regel:
                label, bericht = regel.split("|", 1)
                berichten.append((label, bericht))
    return berichten


def kies_woorden(berichten, hoeveel):
    """Kiest de woorden die het vaakst voorkomen in de berichten (elk bericht telt een woord één keer)."""
    teller = {}
    for _, bericht in berichten:
        for woord in set(woorden_van(bericht)):
            if woord not in teller:
                teller[woord] = 0
            teller[woord] = teller[woord] + 1
    gesorteerd = sorted(teller, key=lambda w: (-teller[w], w))
    return gesorteerd[:hoeveel]


def kenmerken_van(bericht, woordenlijst):
    """Geeft een lijst van 0 en 1: 1 als het woord uit de woordenlijst in het bericht staat."""
    aanwezig = set(woorden_van(bericht))
    uit = []
    for woord in woordenlijst:
        uit.append(1 if woord in aanwezig else 0)
    return uit
