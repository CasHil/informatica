r"""Tekstprototype van een interface. Pas alleen het blok SCHERMEN aan (en START).

Elk scherm heeft:
  "tekst":  wat de gebruiker ziet (meer regels mogen, met \n)
  "keuzes": welke toets naar welk scherm leidt, bijvoorbeeld {"1": "vraag"}
Een scherm zonder keuzes is het einde van de taak.
Het programma telt tikken, tikken zonder scherm en seconden, zodat je bij de test
iets kunt tellen. Op papier kon dat niet: daar bepaal jij hoe snel de schermen wisselen.
"""
import time

SCHERMEN = {
    "lijst": {
        "tekst": "MIJN LENINGEN\n"
                 "1  Oplader USB-C, tot 14 dec   [Verleng]\n"
                 "2  HDMI-kabel, tot 17 dec      [Verleng]",
        "keuzes": {"1": "vraag", "2": "vraag"},
    },
    "vraag": {
        "tekst": "VERLENG OPLADER\n"
                 "Nieuwe datum: 21 dec\n"
                 "b  Bevestig\n"
                 "a  Annuleer",
        "keuzes": {"b": "klaar", "a": "lijst"},
    },
    "klaar": {
        "tekst": "GELUKT\nVerlengd tot 21 dec.",
        "keuzes": {},
    },
}
START = "lijst"


def draai(schermen, start):
    """Laat de tester het prototype gebruiken. Geeft (tikken, tikken zonder scherm, seconden)."""
    huidig = start
    tikken = 0
    leeg = 0
    begin = time.time()
    while schermen[huidig]["keuzes"]:
        print()
        print(schermen[huidig]["tekst"])
        keuze = input("Tik op: ").strip().lower()
        tikken += 1
        if keuze in schermen[huidig]["keuzes"]:
            huidig = schermen[huidig]["keuzes"][keuze]
        else:
            leeg += 1
            print("(er gebeurt niets)")
    print()
    print(schermen[huidig]["tekst"])
    return tikken, leeg, round(time.time() - begin)


if __name__ == "__main__":
    tikken, leeg, seconden = draai(SCHERMEN, START)
    print()
    print(f"Tikken: {tikken}, daarvan zonder scherm: {leeg}, tijd: {seconden} seconden")
