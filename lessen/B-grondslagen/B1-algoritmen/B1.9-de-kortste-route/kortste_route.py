# Het algoritme van Dijkstra in Python (werkblad B1.9, opdracht 6, extra).
# De graaf is hier een dictionary van dictionaries: per knoop zijn de buren met het gewicht.
# Hoe je een graaf netjes opslaat, leer je in B2.4; hier gebruik je hem alleen.

graaf = {
    "A": {"B": 3, "C": 6},
    "B": {"A": 3, "C": 2, "D": 7},
    "C": {"A": 6, "B": 2, "D": 3, "E": 4},
    "D": {"B": 7, "C": 3, "F": 6},
    "E": {"C": 4, "F": 2},
    "F": {"D": 6, "E": 2},
}


def kortste_afstanden(graaf, start):
    afstand = {}
    via = {}
    for knoop in graaf:
        afstand[knoop] = 999      # 999 betekent: nog onbekend (groter dan elke route op deze kaart)
    afstand[start] = 0
    klaar = []
    while len(klaar) < len(graaf):
        nu = None
        for knoop in graaf:
            if knoop not in klaar:
                if nu is None or afstand[knoop] < afstand[nu]:
                    nu = knoop
        klaar.append(nu)
        for buur in graaf[nu]:
            nieuw = afstand[nu] + graaf[nu][buur]
            if nieuw < afstand[buur]:
                afstand[buur] = nieuw
                via[buur] = nu
    return afstand, via


def route(via, einde):
    pad = [einde]
    while pad[0] in via:
        pad.insert(0, via[pad[0]])
    return pad


afstand, via = kortste_afstanden(graaf, "A")
print(afstand)
print(route(via, "F"), afstand["F"])
