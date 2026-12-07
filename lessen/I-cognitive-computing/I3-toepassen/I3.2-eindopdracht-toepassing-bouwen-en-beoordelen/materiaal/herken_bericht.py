"""Voorbeeld van een toepassing (route B): typ een bericht en het model zegt bij welk label het hoort.

Gebruikt berichten_voorbeeld.txt (trainingsdata) en berichten_test.txt (testdata) in dezelfde map.
"""
import model
import tekst

AANTAL_WOORDEN = 40
DREMPEL_ONZEKER = 0.3        # tussen 0,3 en 0,7 zegt het programma: weet ik niet


def maak_voorbeelden(berichten, woordenlijst, labels):
    """Zet (label, bericht) om in (kenmerken, doel). Label labels[1] wordt doel 1."""
    uit = []
    for label, bericht in berichten:
        doel = 1 if label == labels[1] else 0
        uit.append((tekst.kenmerken_van(bericht, woordenlijst), doel))
    return uit


if __name__ == "__main__":
    oefen = tekst.lees_berichten("berichten_voorbeeld.txt")
    test = tekst.lees_berichten("berichten_test.txt")
    labels = sorted(set(label for label, _ in oefen))
    woordenlijst = tekst.kies_woorden(oefen, AANTAL_WOORDEN)
    gewichten, bias = model.train(maak_voorbeelden(oefen, woordenlijst, labels))

    goed, totaal = model.score(gewichten, bias, maak_voorbeelden(oefen, woordenlijst, labels))
    print(f"trainingsdata: {goed} van {totaal} goed")
    goed, totaal = model.score(gewichten, bias, maak_voorbeelden(test, woordenlijst, labels))
    print(f"testdata: {goed} van {totaal} goed")

    while True:
        bericht = input("Typ een bericht (leeg is stoppen): ")
        if bericht == "":
            break
        p = model.voorspel(gewichten, bias, tekst.kenmerken_van(bericht, woordenlijst))
        if DREMPEL_ONZEKER < p < 1 - DREMPEL_ONZEKER:
            print(f"Weet ik niet zeker (zekerheid {p:.2f} voor {labels[1]}).")
        elif p >= 1 - DREMPEL_ONZEKER:
            print(f"{labels[1]}, zekerheid {100 * p:.0f}%")
        else:
            print(f"{labels[0]}, zekerheid {100 * (1 - p):.0f}%")
