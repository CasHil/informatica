# Je protocol voor les L1.5. Draai dit bestand (Run in Thonny).
# Zet kanaal.py in dezelfde map.
from kanaal import test, test_alles


def zender(staat, ronde, bevestigd):
    """Wordt elke ronde aangeroepen. Geef een lijst (nummer, tekst) terug: wat je nu verstuurt.

    staat      een dictionary die je zelf bijhoudt. Er staat al "stukken" in: de lijst woorden.
    ronde      1, 2, 3, ...
    bevestigd  de nummers waarvan de ontvanger zei: binnen. Alleen die van deze ronde.

    Vind je dat het bericht binnen is? Zet dan staat["klaar"] = True.
    """
    if ronde == 1:
        staat["klaar"] = True
        return [(nummer, tekst) for nummer, tekst in enumerate(staat["stukken"])]
    return []


def ontvanger(staat, aangekomen):
    """Wordt elke ronde aangeroepen. Geef een lijst nummers terug: wat je bevestigt.

    staat       een dictionary met "binnen": nummer -> tekst. Wat hier staat, telt als aangekomen.
    aangekomen  de pakketjes (nummer, tekst) van deze ronde.
    """
    for nummer, tekst in aangekomen:
        staat["binnen"][nummer] = tekst
    return []


test_alles(zender, ontvanger)
