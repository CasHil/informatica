"""Kanaal-simulator voor les L1.5: een eigen protocol.

Jij schrijft twee functies in je eigen bestand (protocol.py):

    zender(staat, ronde, bevestigd)   ->  lijst van (nummer, tekst)
    ontvanger(staat, aangekomen)      ->  lijst van nummers

De zender zet staat["klaar"] = True zodra hij vindt dat het bericht binnen is.
De test is gelukt als de ontvanger dan echt alle woorden heeft.

Het kanaal ertussen is onbetrouwbaar. Dit bestand verandert je niet.
"""
import random

ZIN = ["Yara,", "kom", "vanavond", "om", "zeven", "uur", "eten", "bij", "mij,",
       "ik", "kook", "pasta"]

KANALEN = {
    #  naam            verlies  capaciteit  vertraging
    "rustig":        (0.0, 99, 0),
    "wisselvallig":  (0.3, 99, 0),
    "druk":          (0.2, 4, 0),
    "ver weg":       (0.2, 99, 1),
}


def een_run(zender, ontvanger, kanaal, zaad, instellingen=None, stukken=ZIN, max_rondes=60):
    verlies, capaciteit, vertraging = KANALEN[kanaal]
    dobbel = random.Random(zaad)
    staat_z = {"stukken": list(stukken)}
    staat_z.update(instellingen or {})   # bijvoorbeeld venster=3 uit test(...)
    staat_o = {"binnen": {}}
    onderweg_heen = {}      # ronde van aankomst -> lijst pakketjes
    onderweg_terug = {}     # ronde van aankomst -> lijst nummers
    pakketjes = 0
    bevestigingen = 0
    for ronde in range(1, max_rondes + 1):
        bevestigd = onderweg_terug.pop(ronde, [])
        verstuurd = list(zender(staat_z, ronde, list(bevestigd)))
        pakketjes += len(verstuurd)
        # het kanaal laat alleen de eerste `capaciteit` pakketjes door
        for p in verstuurd[:capaciteit]:
            if dobbel.random() >= verlies:
                onderweg_heen.setdefault(ronde + vertraging, []).append(p)
        aangekomen = onderweg_heen.pop(ronde, [])
        bevestiging = list(ontvanger(staat_o, list(aangekomen)))
        bevestigingen += len(bevestiging)
        for nr in bevestiging:
            if dobbel.random() >= verlies:
                onderweg_terug.setdefault(ronde + 1 + vertraging, []).append(nr)
        if staat_z.get("klaar"):
            # De zender zegt: ik ben klaar. Is het bericht dan echt compleet?
            binnen = staat_o["binnen"]
            compleet = [binnen.get(i) for i in range(len(stukken))] == list(stukken)
            return compleet, ronde, pakketjes + bevestigingen
    return False, max_rondes, pakketjes + bevestigingen


def test(zender, ontvanger, kanaal, keer=20, **instellingen):
    """Draai het protocol `keer` keer met telkens ander geluk en vat samen.

    Extra instellingen, bijvoorbeeld venster=3, komen in `staat` van de zender te staan.
    """
    goed, rondes, kosten = 0, [], []
    for zaad in range(1, keer + 1):
        gelukt, r, k = een_run(zender, ontvanger, kanaal, zaad, instellingen)
        if gelukt:
            goed += 1
            rondes.append(r)
            kosten.append(k)
    extra = "   " + ", ".join(f"{k}={v}" for k, v in instellingen.items()) if instellingen else ""
    if goed:
        print(f"{kanaal:13} goed aangekomen: {goed} van {keer}   "
              f"rondes: {sum(rondes)/goed:.1f}   verstuurd: {sum(kosten)/goed:.1f}{extra}")
    else:
        print(f"{kanaal:13} goed aangekomen: 0 van {keer}{extra}")
    return goed


def test_alles(zender, ontvanger, **instellingen):
    for kanaal in KANALEN:
        test(zender, ontvanger, kanaal, **instellingen)


if __name__ == "__main__":
    print("Importeer dit bestand in protocol.py; draai dit niet zelf.")
