# Een Turingmachine in Python (opdracht 7 van het werkblad).
# Een regel staat in een dictionary in een dictionary:
#   regels[toestand][symbool] = [wat de kop schrijft, "rechts" of "links", nieuwe toestand]
# Een leeg vakje is "_". De machine stopt in de toestand "stop".

regels = {
    "q0": {"1": ["1", "rechts", "q0"], "+": ["1", "rechts", "q1"]},
    "q1": {"1": ["1", "rechts", "q1"], "_": ["_", "links", "q2"]},
    "q2": {"1": ["_", "rechts", "stop"]},
}


def draai(regels, band):
    toestand = "q0"
    kop = 0
    stappen = 0
    while toestand != "stop":
        if kop < 0:
            print("De kop is links van de band gelopen: dat kan deze versie niet.")
            return band, stappen
        if kop >= len(band):
            band.append("_")                      # rechts van de band is alles leeg
        symbool = band[kop]
        if symbool not in regels[toestand]:
            print("Vast: geen regel voor", toestand, "en", symbool)
            return band, stappen
        regel = regels[toestand][symbool]
        band[kop] = regel[0]
        if regel[1] == "rechts":
            kop = kop + 1
        else:
            kop = kop - 1
        toestand = regel[2]
        stappen = stappen + 1
    return band, stappen


def als_tekst(band):
    tekst = ""
    for vakje in band:
        tekst = tekst + vakje
    return tekst


band, stappen = draai(regels, ["1", "1", "1", "+", "1", "1"])
print("band na afloop:", als_tekst(band), "na", stappen, "stappen")
