"""Een eigen model trainen: één neuron dat twee letters op een raster van 5 bij 5 onderscheidt.

Gebruik: zet voorbeelden.txt naast dit bestand en draai: python3 leer.py
"""
import math
import random
import sys

OEFENBESTAND = "voorbeelden.txt"
TESTBESTAND = "test.txt"      # de tekeningen van een ander tweetal
RONDES = 200                  # hoe vaak het model alle voorbeelden langs ziet
LEERSNELHEID = 0.1            # hoe groot elke aanpassing is
AANTAL = 25                   # 5 x 5 vakjes


def lees_voorbeelden(bestand):
    """Geeft een lijst van (pixels, letter). pixels is een lijst van 25 getallen: 1 is zwart, 0 is wit."""
    with open(bestand, encoding="utf-8") as f:
        regels = [r.strip() for r in f.read().splitlines()]
    voorbeelden = []
    blok = []
    for regel in regels + [""]:
        if regel != "":
            blok.append(regel)
        elif blok:
            letter = blok[0]
            rijen = blok[1:]
            if len(rijen) != 5 or any(len(r) != 5 for r in rijen):
                sys.exit(f"Fout bij letter {letter}: elk voorbeeld heeft 5 regels van 5 tekens.")
            pixels = []
            for rij in rijen:
                for teken in rij:
                    pixels.append(1 if teken == "#" else 0)
            voorbeelden.append((pixels, letter))
            blok = []
    return voorbeelden


def voorspel(gewichten, bias, pixels):
    """Geeft een getal tussen 0 en 1: hoe zeker het model is dat het de tweede letter is."""
    som = bias
    # Opdracht: tel bij som voor elk vakje het gewicht maal het vakje op (1 is zwart, 0 is wit).
    # Doe dat voor alle 25 vakjes met een for-lus. Zie de uitleg op het werkblad.
    return 1 / (1 + math.exp(-som))


def train(voorbeelden, letters):
    """Laat het model leren. letters[1] hoort bij uitkomst 1, letters[0] bij uitkomst 0."""
    random.seed(1)
    gewichten = [0.0] * AANTAL
    bias = 0.0
    rij = list(voorbeelden)
    for ronde in range(1, RONDES + 1):
        random.shuffle(rij)
        fout_totaal = 0
        for pixels, letter in rij:
            doel = 1 if letter == letters[1] else 0
            p = voorspel(gewichten, bias, pixels)
            fout = p - doel
            fout_totaal = fout_totaal + abs(fout)
            for i in range(AANTAL):
                gewichten[i] = gewichten[i] - LEERSNELHEID * fout * pixels[i]
            bias = bias - LEERSNELHEID * fout
        if ronde == 1 or ronde % 50 == 0:
            print(f"ronde {ronde:3d}: gemiddelde fout {fout_totaal / len(rij):.3f}")
    return gewichten, bias


def beoordeel(gewichten, bias, voorbeelden, letters, naam):
    """Telt hoeveel voorbeelden goed gaan en toont de fouten."""
    goed = 0
    for pixels, letter in voorbeelden:
        p = voorspel(gewichten, bias, pixels)
        gok = letters[1] if p > 0.5 else letters[0]
        if gok == letter:
            goed = goed + 1
        else:
            print(f"  fout: dit was een {letter}, het model zegt {gok} (zekerheid {p:.2f})")
            for r in range(5):
                print("    " + "".join("#" if pixels[r * 5 + c] else "." for c in range(5)))
    print(f"{naam}: {goed} van {len(voorbeelden)} goed ({100 * goed / len(voorbeelden):.0f}%)")


def toon_gewichten(gewichten, bias):
    """Toont wat het model belangrijk vindt: positief trekt naar de tweede letter, negatief naar de eerste."""
    print("gewichten per vakje:")
    for r in range(5):
        print("  " + " ".join(f"{gewichten[r * 5 + c]:6.2f}" for c in range(5)))
    print(f"bias: {bias:.2f}")


if __name__ == "__main__":
    oefen = lees_voorbeelden(OEFENBESTAND)
    letters = sorted(set(letter for _, letter in oefen))
    if len(letters) != 2:
        sys.exit(f"Er moeten precies twee verschillende letters in {OEFENBESTAND} staan, nu: {letters}")
    print(f"trainingsdata: {len(oefen)} voorbeelden, letters {letters}")
    gewichten, bias = train(oefen, letters)
    toon_gewichten(gewichten, bias)
    beoordeel(gewichten, bias, oefen, letters, "trainingsdata")
    try:
        test = lees_voorbeelden(TESTBESTAND)
    except FileNotFoundError:
        print(f"({TESTBESTAND} niet gevonden: nog niet getest op testdata)")
    else:
        beoordeel(gewichten, bias, test, letters, "testdata")
