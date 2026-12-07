"""Voorbeeld van een toepassing (route A): typ een tekening van 5 bij 5 en het model zegt welke letter het is.

Werkt met je eigen leer.py en voorbeelden.txt uit les I3.1 (zelfde map).
"""
from leer import lees_voorbeelden, train, voorspel

DREMPEL_ONZEKER = 0.3        # tussen 0,3 en 0,7 zegt het programma: weet ik niet


def vraag_tekening():
    """Vraagt vijf regels van vijf tekens. Geeft een lijst van 25 getallen."""
    print("Typ je tekening: 5 regels van 5 tekens, # is zwart en . is wit")
    pixels = []
    for nr in range(5):
        regel = input(f"regel {nr + 1}: ")
        while len(regel) != 5:
            regel = input("  precies 5 tekens graag: ")
        for teken in regel:
            pixels.append(1 if teken == "#" else 0)
    return pixels


def zeg_wat_het_is(gewichten, bias, pixels, letters):
    p = voorspel(gewichten, bias, pixels)
    if DREMPEL_ONZEKER < p < 1 - DREMPEL_ONZEKER:
        print(f"Weet ik niet zeker (zekerheid {p:.2f} voor {letters[1]}). Een mens moet kijken.")
    elif p >= 1 - DREMPEL_ONZEKER:
        print(f"Ik denk een {letters[1]}, zekerheid {100 * p:.0f}%")
    else:
        print(f"Ik denk een {letters[0]}, zekerheid {100 * (1 - p):.0f}%")


if __name__ == "__main__":
    oefen = lees_voorbeelden("voorbeelden.txt")
    letters = sorted(set(letter for _, letter in oefen))
    print("Het model leert...")
    gewichten, bias = train(oefen, letters)
    while True:
        pixels = vraag_tekening()
        zeg_wat_het_is(gewichten, bias, pixels, letters)
        if input("Nog een? (j/n) ") != "j":
            break
