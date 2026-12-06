# Kassa van zwembad De Plons. Gemaakt door Sam, uitgebreid door Daan.

def prijs(leeftijd, heeft_pas):
    bedrag = 6
    if leeftijd < 12:
        bedrag = 4
    if leeftijd >= 65:
        bedrag = 5
    if heeft_pas:
        bedrag = bedrag - 1
    if leeftijd < 4:
        bedrag = 0
    return bedrag

def totaal(groep):
    som = 0
    for persoon in groep:
        som = som + prijs(persoon["leeftijd"], persoon["pas"])
    if len(groep) >= 5:
        som = som - 3
    return som

def tk(groep):
    n = 0
    for p in groep:
        if p["leeftijd"] < 12:
            n = n + 1
    return n

def bon(groep):
    print("Zwembad De Plons")
    if len(groep) > 12:
        print("Grote groep: meld je bij de balie")
    for persoon in groep:
        if persoon["leeftijd"] < 12:
            soort = "kind"
        elif persoon["leeftijd"] >= 65:
            soort = "senior"
        else:
            soort = "volwassene"
        print(persoon["naam"], soort, prijs(persoon["leeftijd"], persoon["pas"]))
    print("Aantal kinderen:", tk(groep))
    print("Totaal:", totaal(groep))

familie = [
    {"naam": "Noor", "leeftijd": 41, "pas": True},
    {"naam": "Daan", "leeftijd": 9, "pas": False},
    {"naam": "Yara", "leeftijd": 2, "pas": False},
    {"naam": "Lies", "leeftijd": 70, "pas": False},
]

# De tests
assert prijs(30, False) == 6
assert prijs(8, False) == 4
assert prijs(12, False) == 6
assert prijs(8, True) == 3
assert prijs(3, True) == 0
assert prijs(64, False) == 6
assert prijs(65, False) == 5
assert prijs(70, True) == 4
assert totaal([]) == 0
assert totaal(familie) == 14
assert tk(familie) == 2
print("Alle tests geslaagd")

# Hoofdprogramma
bon(familie)
