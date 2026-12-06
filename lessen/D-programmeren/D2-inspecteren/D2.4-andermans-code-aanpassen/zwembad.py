# Kassa van zwembad De Plons. Gemaakt door Sam.

def prijs(leeftijd, heeft_pas):
    bedrag = 6
    if leeftijd < 12:
        bedrag = 4
    if heeft_pas:
        bedrag = bedrag - 1
    if leeftijd < 4:
        bedrag = 0
    return bedrag

def totaal(groep):
    som = 0
    for persoon in groep:
        som = som + prijs(persoon["leeftijd"], persoon["pas"])
    return som

def bon(groep):
    print("Zwembad De Plons")
    for persoon in groep:
        if persoon["leeftijd"] < 12:
            soort = "kind"
        else:
            soort = "volwassene"
        print(persoon["naam"], soort, prijs(persoon["leeftijd"], persoon["pas"]))
    print("Totaal:", totaal(groep))

familie = [
    {"naam": "Noor", "leeftijd": 41, "pas": True},
    {"naam": "Daan", "leeftijd": 9, "pas": False},
    {"naam": "Yara", "leeftijd": 2, "pas": False},
]

# De tests van Sam
assert prijs(30, False) == 6
assert prijs(8, False) == 4
assert prijs(12, False) == 6
assert prijs(8, True) == 3
assert prijs(3, True) == 0
assert totaal([]) == 0
assert totaal(familie) == 9
print("Alle tests geslaagd")

# Hoofdprogramma
bon(familie)
